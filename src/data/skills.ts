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
      { name: "TypeScript" },
      { name: "Rust", usedIn: ["kyt"] },
    ],
  },
  {
    name: "Web development",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    name: "AI and machine learning",
    skills: [
      { name: "PyTorch" },
      { name: "scikit-learn" },
      { name: "XGBoost" },
      { name: "Optuna" },
      { name: "NumPy" },
      { name: "NLP (DistilBERT)" },
      { name: "Jupyter" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git/GitHub" },
      { name: "Docker" },
      { name: "Vercel", usedIn: ["urlx", "passop", "urtodo"] },
      { name: "MongoDB", usedIn: ["trado", "urlx"] },
      { name: "Postman" },
      { name: "MySQL" },
      { name: "Pytest" },
      { name: "GitHub Actions" },
      { name: "Cargo" },
    ],
  },
  {
    name: "Security",
    skills: [
      { name: "Kali Linux" },
      { name: "Burp Suite" },
      { name: "Metasploit" },
      { name: "Wireshark" },
      { name: "Nmap" },
      { name: "John the Ripper" },
    ],
  },
];
