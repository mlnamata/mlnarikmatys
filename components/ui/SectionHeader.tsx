import FaceCube, { type Face } from "@/components/ui/FaceCube";

type Props = {
  title: string;
  lead?: string;
  /** The cube face this section belongs to. */
  face?: Face;
};

/** Section title with its opening sentence. Colours come from the section. */
export default function SectionHeader({ title, lead, face }: Props) {
  return (
    <header className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        {face ? <FaceCube face={face} className="mb-6 h-16 w-auto sm:h-20" /> : null}
        <h2 className="display text-balance text-[clamp(3.4rem,10vw,8.5rem)]">{title}</h2>
      </div>
      {lead ? <p className="lead lg:pb-3">{lead}</p> : null}
    </header>
  );
}
