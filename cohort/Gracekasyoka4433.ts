
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Grace Kasyoka Katui",
  location: "Garissa, Kenya",
  goals: [
    "Learn TypeScript and JavaScript",
    "Become a skilled full-stack software developer",
    "Build practical web applications",
    "Improve my problem-solving and programming skills"
  ],
  githubUrl: "https://github.com/Gracekasyoka4433"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, from ${member.location}. My goals are to ${member.goals.join(", ")}. You can find me on GitHub at ${member.githubUrl}.`;
}

console.log(introduce(member));