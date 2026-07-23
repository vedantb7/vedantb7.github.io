/**
 * projects.js — Single source of truth for all portfolio project data.
 * To add/edit a project: update this array. The UI regenerates automatically.
 * liveLink: set to "#" if the project has no live URL.
 */
const PROJECTS = [
    {
        id: 5,
        title: "PhishingShield",
        category: "Cybersecurity & AI",
        year: "2026",
        tags: ["PyTorch", "DistilBERT", "NLP", "Machine Learning"],
        thumbnail: "./assets/img/proj-5.png",
        summary: "Context-aware phishing detection system using dual-channel NLP and URL intelligence.",
        description: `Context-Aware Phishing Detection is an AI-powered cybersecurity project that combines NLP and URL analysis to identify phishing attempts.
    
    🚀 Features
    
    🎯 DistilBERT-based message analysis \n
    🔗 URL feature extraction and modeling \n
    🧠 Multi-task classification pipeline \n
    ⚡ Ensemble scoring for improved reliability \n
    📊 Risk scoring with interpretable outputs \n
    
    📈 Results \n
    
    Achieved ~75% accuracy \n
    F1 Score ~0.76 \n
    Improved detection performance over single-modality approaches 
    
    This system captures intent, manipulation patterns, and impersonation signals commonly found in phishing campaigns.`,
        link: "./project-detail.html?id=5",
        liveLink: "https://github.com/Naveen-Pal/Phishing-detector"
    },
    {
        id: 8,
        title: "ZeroVPN",
        category: "Systems Programming",
        year: "2026",
        tags: ["C++", "Linux", "Networking", "Cybersecurity"],
        thumbnail: "./assets/img/proj-8.png",
        summary: "Custom VPN implementing encrypted tunneling, Linux TUN interfaces, and secure packet forwarding.",
        description: `ZeroVPN is a VPN-like secure tunneling system built in C++ on Linux that enables encrypted communication through virtual TUN interfaces. It evolved from an application-layer encrypted tunnel into a complete system-level VPN supporting secure internet access, multi-client communication, and flexible traffic routing.

🚀 Features

🔒 End-to-end encrypted communication using libsodium \n
🌐 Linux TUN interface integration \n
📦 Raw IP packet forwarding \n
🛰️ Dynamic VPN IP allocation \n
🔀 Split tunneling and full tunneling \n
👥 Multi-client architecture \n
🌍 Internet & DNS routing through VPN \n
📊 Traffic monitoring and connection statistics \n
💻 Interactive CLI-based management \n
⚙️ Automated setup and cleanup scripts \n

📈 Highlights

Implemented a complete VPN stack from scratch in C++
Integrated Linux networking primitives including TUN devices and NAT
Supported secure multi-client communication with encrypted packet forwarding
Designed modular client-server architecture for extensibility and performance

ZeroVPN combines systems programming, Linux networking, cryptography, and secure communication to demonstrate the core building blocks behind modern VPN technologies.`,
        link: "./project-detail.html?id=8",
        liveLink: "https://github.com/vedantb7/ZeroVPN"
    },
    {
        id: 7,
        title: "FreshWash",
        category: "Database Systems",
        year: "2026",
        tags: ["C++", "Python", "SQL", "Database Systems"],
        thumbnail: "./assets/img/proj-7.png",
        summary: "Full-stack laundry management system with a custom B+ Tree indexing engine.",
        description: `FreshWash is a scalable laundry management platform built around a custom database engine and indexing system.
    
    🚀 Features \n
    
    👥 Role-Based Access Control (RBAC) \n 
    🔌 REST API-driven architecture \n
    📦 End-to-end laundry order management \n
    🌳 Custom B+ Tree indexing engine \n
    🔄 ACID-compliant transaction support \n
    📝 Write-Ahead Logging (WAL) \n
    ⚡ Horizontal sharding and optimized indexing \n
    
    📈 Highlights \n
    
    Improved query efficiency through custom indexing \n
    Implemented rollback and recovery mechanisms \n
    Enabled scalable and concurrency-safe operations \n
    
    FreshWash combines full-stack application development with advanced database system concepts and storage engine design.`,
        link: "./project-detail.html?id=7",
        liveLink: "https://github.com/vedantb7/Database-Freshwash"
    },
    {
        id: 6,
        title: "Trado",
        category: "Full Stack",
        year: "2026",
        tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
        thumbnail: "./assets/img/proj-6.png",
        summary: "Real-time campus marketplace platform with live negotiation and trust mechanisms.",
        description: `Trado is a real-time marketplace platform designed for campus communities to buy, sell, and negotiate products securely.
        
        🚀 Features
        
        🛒 Product listing and marketplace management
        🔐 Secure authentication and role-based access control
        💬 Real-time messaging using Socket.io
        🤝 Live offer and counter-offer negotiations
        ⭐ Karma scoring and trust mechanisms
        🛡 Moderation tools for safer transactions
        
        Built during HackRush '26, Trado focuses on enabling trustworthy peer-to-peer trading through real-time interactions and community-driven reputation systems.`,
        link: "./project-detail.html?id=6",
        liveLink: "https://trado-j935.onrender.com/"
    },
    {
        id: 2,
        title: "KYT",
        category: "Generation Engine",
        year: "2026",
        tags: ["Rust", "Cargo", "CLI"],
        thumbnail: "./assets/img/proj-2.png",
        summary: "KYT (Know Your Target) is a high-performance, persona-driven password generation engine written in Rust.",
        description: `KYT (Know Your Target) is a high-performance, persona-driven password generation engine written in Rust.
        
        It is designed for: \n
        ✅ Authorized red-team simulations \n
        ✅ Enterprise IAM password policy auditing \n
        ✅ CTF challenge development\n 
        
        KYT intelligently models how humans create passwords based on personal, professional, and contextual data.`,
        link: "./project-detail.html?id=2",
        liveLink: "https://github.com/vedantb7/kyt"
    },
    {
        id: 1,
        title: "urlX",
        category: "Full Stack",
        year: "2025",
        tags: ["NextJS", "MongoDB", "Vercel"],
        thumbnail: "./assets/img/proj-1.png",
        summary: "urlX is a modern URL shortener built using Next.js App Router and MongoDB.",
        description: "urlX is a modern URL shortener built using Next.js App Router and MongoDB. It converts long URLs into short, shareable links and redirects users instantly.",
        link: "./project-detail.html?id=1",
        liveLink: "https://urlx-s.vercel.app"
    },
    {
        id: 3,
        title: "PassOP",
        category: "Web Dev",
        year: "2025",
        tags: ["React", "Tailwind", "React Router"],
        thumbnail: "./assets/img/proj-3.png",
        summary: "PassOP is a minimalist password manager.",
        description: `🔐 PassOP — Password Manager

PassOP is a modern, minimal, and secure password manager built using React, Vite, and Tailwind CSS.
It allows users to store, manage, and organize their credentials through a clean cyber-themed interface.

    🚀 This project is built as a learning-focused yet production-style React application.

✨ Features

    🏠 Home Page with animated visuals and cyber theme\n
    🔑 Password Management Dashboard \n
        Add website/app credentials
        View stored usernames
        Masked password display
        Edit & delete entries \n
    👤 User-based structure (frontend)\n
        Each user can have their own password vault \n
    🎨 Dark cyber UI
        Black & green theme
        Animated navbar
        Responsive design\n
    🌐 Client-side Routing
        Home (/home)
        Manage (/manage)\n
    ☁️ Deployed on Vercel
 `,
        link: "./project-detail.html?id=3",
        liveLink: "https://passop-manage.vercel.app/home"
    },
    {
        id: 4,
        title: "urTODO",
        category: "Web Dev",
        year: "2025",
        tags: ["React", "JavaScript", "CSS"],
        thumbnail: "./assets/img/proj-4.png",
        summary: "A Simple Todo app built using React.",
        description: `UrTODO is a simple and clean Todo application built using React.
It helps users add, manage, complete, and delete their daily tasks in an easy and intuitive way.

This project is my first complete React-based application that involves state management, component structuring, routing, responsiveness, and deployment.\n
🚀 Features

    ➕ Add new todos\n
    ✏️ Edit existing todos\n
    ✅ Mark todos as completed\n
    👀 Toggle visibility of completed todos (Show Finished)\n
    🗑 Delete todos permanently\n
    💾 Persistent storage using LocalStorage\n
    📱 Fully responsive (mobile & desktop)\n
    🎨 Clean violet–blue themed UI
`,
        link: "./project-detail.html?id=4",
        liveLink: "https://todo-57.vercel.app"
    },

]

