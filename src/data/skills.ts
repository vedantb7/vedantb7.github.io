/**
 * Skills, shown as a bill of materials. `usedIn` lists project slugs from projects.ts.
 */
export type Skill = { name: string; usedIn?: string[] };
export type SkillGroup = { name: string; skills: Skill[] };

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Programming",
    skills: [
      { name: "Python", usedIn: ["phishingshield", "freshwash"] },
      { name: "C/C++", usedIn: ["zerovpn", "freshwash"] },
      { name: "JavaScript", usedIn: ["trado", "urlx", "passop", "urtodo"] },
      { name: "SQL", usedIn: ["freshwash"] },
      { name: "HTML", usedIn: ["trado", "urlx", "passop", "urtodo"] },
      { name: "CSS", usedIn: ["passop", "urtodo"] },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git/GitHub" },
      { name: "Docker" },
      { name: "Vercel", usedIn: ["urlx", "passop", "urtodo"] },
      { name: "Render", usedIn: ["trado"] },
      { name: "MongoDB", usedIn: ["trado", "urlx"] },
      { name: "Postman" },
      { name: "MySQL" },
    ],
  },
  {
    name: "Security",
    skills: [
      { name: "Kali Linux" },
      { name: "Burp Suite" },
      { name: "Metasploit" },
      { name: "Ghidra" },
      { name: "Wireshark" },
      { name: "Nmap" },
      { name: "John the Ripper" },
    ],
  },
];
