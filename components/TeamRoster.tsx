import { useState } from "react";
import { ChevronDown } from "lucide-react";
import MemberCard, { MemberCardProps } from "./MemberCard";

export interface TeamTerm {
    label: string;
    leads: MemberCardProps[];
    subteams: { name: string; members: MemberCardProps[] }[];
}

const byLastName = (a: MemberCardProps, b: MemberCardProps) =>
    a.lastName.localeCompare(b.lastName, "en") ||
    a.firstName.localeCompare(b.firstName, "en");

const isSenior = ({ position }: MemberCardProps) => /\bSenior\b/.test(position);

const bySeniorityThenLastName = (a: MemberCardProps, b: MemberCardProps) =>
    Number(isSenior(b)) - Number(isSenior(a)) || byLastName(a, b);

const MemberRow = ({ members }: { members: MemberCardProps[] }) => (
    <div className="flex flex-wrap justify-center gap-2 lg:gap-4">
        {members.map((member) => (
            <div
                key={`${member.firstName} ${member.lastName}`}
                className="w-[calc(50%-0.25rem)] lg:w-48"
            >
                <MemberCard {...member} />
            </div>
        ))}
    </div>
);

// Shows one term at a time, starting with the first entry in `terms`. Leads keep
// the order they are listed in; subteams show senior members first, then everyone
// else, each sorted by last name.
const TeamRoster = ({ terms }: { terms: TeamTerm[] }) => {
    const [selected, setSelected] = useState(0);
    const term = terms[selected];

    return (
        <div className="w-full max-w-7xl">
            <div className="relative mb-10 inline-block">
                <select
                    aria-label="Select a term"
                    value={selected}
                    onChange={(e) => setSelected(Number(e.target.value))}
                    className="cursor-pointer appearance-none rounded-md border border-wato-teal/40 bg-[#161c24] py-2 pl-4 pr-10 text-base font-bold text-white transition hover:border-wato-teal focus:outline-none focus-visible:ring-2 focus-visible:ring-wato-teal lg:text-lg"
                >
                    {terms.map(({ label }, idx) => (
                        <option key={label} value={idx}>
                            {label}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-wato-teal"
                />
            </div>
            <MemberRow members={term.leads} />
            {term.subteams.map(({ name, members }) => (
                <div key={name} className="mt-16">
                    <h3 className="mb-6 text-xl font-bold text-wato-teal lg:text-2xl">
                        {name}
                    </h3>
                    <MemberRow members={[...members].sort(bySeniorityThenLastName)} />
                </div>
            ))}
        </div>
    );
};

export default TeamRoster;
