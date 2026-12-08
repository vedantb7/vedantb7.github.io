export const SITE = {
  name: "Vedant Bondekar",
  initials: "VB",
  url: "https://vedantb7.github.io",
  line: "Builds things out of curiosity, and keeps poking at them.",
  study: "CSE undergrad, IIT Gandhinagar",
  email: "vedantbondekar@gmail.com",
  github: "https://github.com/vedantb7",
  linkedin: "https://www.linkedin.com/in/vedant-bondekar-937808322/",
  bio: [
    "I'm Vedant, a computer science student at IIT Gandhinagar who likes working where engineering meets creativity. I keep learning and keep up with new technology, and every new thing I pick up makes the work more exciting.",
    "My main interests are programming and cybersecurity, and I have also explored web development.",
    "Outside coursework, I take part in social, cultural and technical activities on campus.",
  ],
  quote: "Our lives are not defined by any one action. Our lives are the sum of our choices.",
  /** The four layers of the hero drawing, top to bottom. */
  layers: [
    {
      name: "Development",
      detail: "React, Node.js, Next.js",
      skills: ["React", "Node.js", "Next.js", "JavaScript", "HTML", "CSS", "MongoDB", "Vercel"],
      projects: ["trado", "urlx", "passop", "urtodo"],
    },
    {
      name: "Security",
      detail: "Burp Suite, Ghidra, Nmap",
      skills: ["Burp Suite", "Ghidra", "Nmap", "Wireshark", "Metasploit", "Kali Linux"],
      projects: ["phishingshield", "zerovpn", "kyt"],
    },
    {
      name: "Network",
      detail: "TUN, NAT, Socket.io",
      skills: ["TUN interfaces", "NAT", "Packet forwarding", "Socket.io", "Wireshark"],
      projects: ["zerovpn", "trado"],
    },
    {
      name: "Artificial Intelligence",
      detail: "C/C++, Rust, Linux",
      skills: ["C/C++", "Rust", "Linux", "SQL"],
      projects: ["zerovpn", "kyt", "freshwash"],
    },
  ],
} as const;
