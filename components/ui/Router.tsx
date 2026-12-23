"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };
type Move = Point & { cut: boolean };

/* The machine is drawn in isometric projection: x runs down to
   the right, y down to the left, z straight up. One unit reads as one millimetre
   and z = 0 is the top of the block. */
const PX = 0.866;
const PY = 0.433;
const project = (x: number, y: number, z = 0) =>
  `${((x - y) * PX).toFixed(1)} ${((x + y) * PY - z).toFixed(1)}`;

const BLOCK = { w: 320, d: 240, h: 70 };
const MARGIN = 12;
const SPEED = 340;
const PARKED: Point = { x: 300, y: 12 };

/** The program the machine runs first: a capital M and a raised 2, then it parks. */
const PROGRAM: Move[] = (() => {
  const m: Point[] = [
    { x: 35, y: 200 },
    { x: 35, y: 48 },
    { x: 105, y: 142 },
    { x: 175, y: 48 },
    { x: 175, y: 200 },
  ];
  const two: Point[] = [];
  for (let a = 170; a <= 395; a += 15) {
    const r = (a * Math.PI) / 180;
    two.push({ x: 246 + 28 * Math.cos(r), y: 64 + 25 * Math.sin(r) });
  }
  two.push({ x: 218, y: 126 }, { x: 278, y: 126 });
  const cuts = [m, two].flatMap((line) => line.map((p, i) => ({ ...p, cut: i > 0 })));
  return [...cuts, { ...PARKED, cut: false }];
})();

const clamp = (v: number, max: number) => Math.min(max - MARGIN, Math.max(MARGIN, v));
const toPath = (d: string, p: Point, cut: boolean) =>
  `${d}${cut ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
const mm = (v: number) => v.toFixed(1).replace(".", ",");

const METAL = ["#F3F5F9", "#8E95A3", "#C3C9D4"] as const;
const STEEL = ["#2B2F3A", "#14171E", "#1E222B"] as const;

type BoxProps = {
  x: [number, number];
  y: [number, number];
  z: [number, number];
  /** Top, left and right face. */
  colors: readonly [string, string, string];
};

function Box({ x: [x0, x1], y: [y0, y1], z: [z0, z1], colors }: BoxProps) {
  const face = (...points: [number, number, number][]) =>
    `M${points.map((p) => project(...p)).join("L")}Z`;
  return (
    <>
      <path fill={colors[1]} d={face([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0])} />
      <path fill={colors[2]} d={face([x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0])} />
      <path fill={colors[0]} d={face([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} />
    </>
  );
}

/** A CNC router milling a block. Click the block and the spindle cuts its way there. */
export default function Router() {
  const root = useRef<HTMLDivElement>(null);
  const farLeg = useRef<SVGGElement>(null);
  const gantry = useRef<SVGGElement>(null);
  const head = useRef<SVGGElement>(null);
  const groove = useRef<SVGPathElement>(null);
  const readout = useRef<HTMLSpanElement>(null);

  const pos = useRef<Point>({ ...PARKED });
  const done = useRef("");
  const queue = useRef<Move[]>([]);
  const frame = useRef(0);
  const [touched, setTouched] = useState(false);

  const paint = useCallback(() => {
    const { x, y } = pos.current;
    farLeg.current?.setAttribute("transform", `translate(${project(0, y)})`);
    gantry.current?.setAttribute("transform", `translate(${project(0, y)})`);
    head.current?.setAttribute("transform", `translate(${project(x, 0)})`);
    const live = queue.current[0]?.cut ? toPath(done.current, pos.current, true) : done.current;
    groove.current?.setAttribute("d", live || "M0 0");
    if (readout.current) readout.current.textContent = `X ${mm(x)} mm, Y ${mm(y)} mm`;
  }, []);

  const run = useCallback(
    (moves: Move[]) => {
      queue.current.push(...moves);
      if (frame.current) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let last = performance.now();

      const tick = (now: number) => {
        let travel = reduced ? Infinity : (Math.min(Math.max(now - last, 0), 50) / 1000) * SPEED;
        last = now;

        while (queue.current.length && travel > 0) {
          const next = queue.current[0];
          const dx = next.x - pos.current.x;
          const dy = next.y - pos.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist <= travel) {
            travel -= dist;
            pos.current = { x: next.x, y: next.y };
            done.current = toPath(done.current, next, next.cut);
            queue.current.shift();
          } else {
            pos.current = {
              x: pos.current.x + (dx / dist) * travel,
              y: pos.current.y + (dy / dist) * travel,
            };
            travel = 0;
          }
        }

        paint();
        frame.current = queue.current.length ? requestAnimationFrame(tick) : 0;
      };
      frame.current = requestAnimationFrame(tick);
    },
    [paint]
  );

  /* The first program runs once, when the machine comes into view. */
  useEffect(() => {
    paint();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run(PROGRAM);
      },
      { threshold: 0.45 }
    );
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [paint, run]);

  const cutTo = (target: Point) => {
    setTouched(true);
    run([{ x: clamp(target.x, BLOCK.w), y: clamp(target.y, BLOCK.d), cut: true }]);
  };

  /* The browser undoes the projection: the rect lives in block coordinates. */
  const onClick = (e: React.MouseEvent<SVGRectElement>) => {
    const matrix = e.currentTarget.getScreenCTM();
    if (matrix) cutTo(new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse()));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    const from = queue.current[queue.current.length - 1] ?? pos.current;
    cutTo({ x: from.x + step[0], y: from.y + step[1] });
  };

  const newBlock = () => {
    queue.current = [];
    done.current = toPath("", pos.current, false);
    setTouched(true);
    paint();
  };

  return (
    <div
      ref={root}
      className="on-dark relative aspect-[4/5] w-full rounded-[1.75rem] bg-night text-chalk max-lg:aspect-square"
    >
      <svg
        viewBox="-322 -152 712 540"
        role="application"
        aria-label="CNC frézka. Šipkami posouváš vřeteno a frézuješ do kvádru."
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="absolute inset-x-0 top-[46%] w-full -translate-y-1/2 select-none"
      >
        <Box x={[-55, 375]} y={[-50, 290]} z={[-BLOCK.h - 16, -BLOCK.h]} colors={STEEL} />
        <Box x={[-48, -30]} y={[-50, 290]} z={[-BLOCK.h, -BLOCK.h + 8]} colors={METAL} />
        <Box x={[350, 368]} y={[-50, 290]} z={[-BLOCK.h, -BLOCK.h + 8]} colors={METAL} />

        <g ref={farLeg}>
          <Box x={[-48, -30]} y={[-40, -12]} z={[-BLOCK.h + 8, 78]} colors={METAL} />
        </g>

        <Box
          x={[0, BLOCK.w]}
          y={[0, BLOCK.d]}
          z={[-BLOCK.h, 0]}
          colors={["#FFFFFF", "#0057FF", "#00A3FF"]}
        />
        <g transform={`matrix(${PX} ${PY} ${-PX} ${PY} 0 0)`}>
          <rect
            width={BLOCK.w}
            height={BLOCK.d}
            fill="transparent"
            className="cursor-crosshair"
            onClick={onClick}
          />
          <path
            ref={groove}
            d="M0 0"
            fill="none"
            stroke="#08090C"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
            pointerEvents="none"
          />
        </g>

        <g ref={gantry} pointerEvents="none">
          <Box x={[-30, 350]} y={[-36, -16]} z={[48, 74]} colors={METAL} />
          <g ref={head}>
            <Box x={[-3, 3]} y={[-3, 3]} z={[0, 18]} colors={METAL} />
            <Box x={[-10, 10]} y={[-10, 10]} z={[18, 38]} colors={STEEL} />
            <Box x={[-20, 20]} y={[-16, 14]} z={[38, 88]} colors={METAL} />
          </g>
          <Box x={[350, 368]} y={[-40, -12]} z={[-BLOCK.h + 8, 78]} colors={METAL} />
        </g>
      </svg>

      <button
        type="button"
        onClick={newBlock}
        className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2.5 text-[15px] font-medium transition-colors hover:bg-white/20"
      >
        Nový kvádr
      </button>

      <p className="absolute -left-3 bottom-8 rounded-full bg-white px-5 py-3 text-[15px] font-medium text-night shadow-float sm:-left-6">
        <span hidden={touched}>Klepni na kvádr, fréza dojede</span>
        <span ref={readout} hidden={!touched} className="tabular-nums" />
      </p>
    </div>
  );
}
