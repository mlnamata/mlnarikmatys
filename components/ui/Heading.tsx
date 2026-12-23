type Props = {
  children: React.ReactNode;
  id?: string;
  /** How many items the section holds — set as an exponent, like the 2 in the logo. */
  count?: number;
  as?: "h1" | "h2";
  className?: string;
};

export default function Heading({ children, id, count, as: Tag = "h2", className = "" }: Props) {
  return (
    <Tag id={id} className={`title text-[clamp(2.6rem,6.2vw,5.25rem)] ${className}`}>
      {children}
      {count ? (
        <span
          aria-hidden
          className="ml-[0.12em] inline-flex h-[1.7em] w-[1.7em] items-center justify-center bg-neon align-[1.55em] text-[0.26em] leading-none tracking-normal text-night"
        >
          {count}
        </span>
      ) : null}
    </Tag>
  );
}
