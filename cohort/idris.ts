export interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Idris",
  location: "Nairobi, Kenya",
  goals: [
    "Build production TypeScript applications",
    "Collaborate on open-source pull requests",
  ],
  githubUrl: "https://github.com/your-github-username",
};

export function introduce(person: CohortMember): string {
  const goalSummary = person.goals.join(" and ");
  const githubPart = person.githubUrl ? ` (${person.githubUrl})` : "";
  return `Hi, I'm ${person.name} from ${person.location}${githubPart}, and my goals are to ${goalSummary}.`;
}

console.log(introduce(member));