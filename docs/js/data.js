/* ===========================================================
   SITE DATA — edit everything here. Links, icons, experience and
   project pages all come from this file; no other file needs to change.
   Drop images into /assets and point to them below.
   =========================================================== */
const lorem = "WHO ARE YOU";

/* project page body. Each section = one numbered stop in the side rail.
   content: a string = text box, {img:"path", alt:"..."} = image. Add / remove / reorder freely. */
const demoSections = [
  { heading: "Heading #1", content: [lorem] },
  { label: "01 - Context", heading: "Heading #1", content: [lorem] },
  { label: "02 - Problem", heading: "Heading #2", content: [lorem, { img: "assets/project-image.jpg" }] },
  { label: "03 - Process", heading: "Heading #3", content: [lorem] },
  { label: "04 - Outcome", heading: "Heading #4", content: [lorem, { img: "assets/project-image.jpg" }] }
];
/* info box at the top of each project */
const demoInfo = [["Role", "lorem ipsum dolor sit amet"], ["Timeline", "lorem ipsum dolor sit amet"], ["Tools", "lorem ipsum dolor sit amet"], ["Team", "lorem ipsum dolor sit amet"]];

const SITE = {
  name: "Rashe M.", fullName: "Rashe Mishra", year: 2026,
  tagline: "Digital Designer + Developer. Digital Media, Arts, & Technology + Data Visualization @ Penn State",
  email: "rashemishrarm@gmail.com",
  avatar: "assets/avatar.png",

  /* sidebar links */
  links: { LinkedIn: "https://www.linkedin.com/in/raashee-mishra/", GitHub: "https://github.com/rashemish", Resume: "assets/Raashee_Mishra_Resume.pdf" },

  /* footer icons — any Bootstrap Icons class: https://icons.getbootstrap.com */
  socials: [
    { icon: "bi-linkedin", url: "https://www.linkedin.com/in/raashee-mishra/", label: "LinkedIn" },
    { icon: "bi-github", url: "https://github.com/rashemish", label: "GitHub" },
    { icon: "bi-file-earmark-person", url: "assets/Raashee_Mishra_Resume.pdf", label: "Resume" }
  ],

  /* Top nav. ORDER here = "Next page" order in the footer. */
  nav: [
    { key: "home", label: "home", href: "index.html#home" },
    { key: "work", label: "work", href: "index.html#work" },
    { key: "about", label: "about", href: "about.html" },
    { key: "construction", label: "under construction", href: "construction.html" }
  ],

  /* [title, subtitle, right-hand text] — used on About + Recruiter pages */
    tables: {
        aboutExperience: [
            ["Valley Magazine (Penn State)", "Graphic Designer", "Sept. 2025 - Dec. 2026"],
            ["South Asian Student Organization (Penn State)", "Digital Content Director", "Sept. 2025 - May. 2026"],
            ["Figma Campus Leaders (Penn State)", "Campus Ambassador", "Sept. 2025 - May. 2026"],
            ["The Rider News (Rider University)", "Graphic Designer", "Sept. - May. 2024"]
        ],
        aboutEducation: [
            ["Penn State", "Digital Media, Arts, & Technology", "2022 - 2026"]
        ],
        recruiterExperience: [
            ["Lake Erie Ballet Company", "Web Developer", "Jan. - May 2026"],
            ["Ohai.ai", "Product Designer", "Jun. - Aug. 2025"],
            ["JRH Foundation", "Graphic Designer + Social Media Marketing", "Jan. - May 2023"]
        ]
    },
  /* One entry = one card on Work, one row on Recruiter, one project page (project.html?p=slug) */
    projects: [
        {
            slug: "project-one",
            title: "OHAI: MEAL PLANNING",
            sub: "UX RESEARCH | UI INTERACTION | AI SOFTWARE INTERFACE",
            meta: "PROFESSIONAL PROJECT",
            thumb: "assets/project-1.jpg",
            info: [
                ["Role", "Product Design Intern"],
                ["Timeline", "Jun. - Aug. 2025"],
                ["Tools", "Figma, Adobe Illustrator, Miro, Git/GitHub"],
                ["Team", "Lead UX Designer, Lead Brand Designer, Design Peers, Product Manager"]
            ],
            sections: [
                { heading: "Ohai.ai - Meal Planning Feature", content: ["The Ohai.ai app is an AI-powered household/family assistant built around a chat-based AI persona called “O”. I was individually tasked with defining the meal planning feature: researching how leading meal planning applications structure user inputs, and innovate the result by incorporating the AI agent in the meal planning workflow.", { img: "assets/ohai/hero.jpg", alt: "App home screen" }] },
                { label: "01 - Context", heading: "Navigating the Alpha product", content: ["The “O” agent was in its early development phase. With no defined functions of the agent, I was working on a blank slate. The underlying AI architecture was not yet clearly defined, there were no established design standards or UI patterns for the developers and me to work from. Without a blueprint to reference, I had to build foundational interaction models from scratch while the engineering team and I simultaneously figured out what the agent could technically execute and how users would interact with it."] },
                { label: "02 - Problem", heading: "Setting transparent expectations", content: ["Users naturally expect instant answers from an AI assistant, even though household requests range from simple reminders to complex appointment bookings. The product as a whole combines automated AI with slower HITL (human-in-the-loop) support, unpredictable response times often left users wondering if their request had failed.\n Without clear visibility into what the agent could handle alone and what required manual help, users struggled to trust the system or understand its limits. We needed to design transparent feedback patterns that communicated system status and adapted to the changing complexity of every request.", { img: "assets/ohai/wireframes.jpg" }] },
                { label: "03 - Process", heading: "Two decisions, one standard", content: ["I created a service blueprint mapping every request type against its processing time. This surfaced key friction points where invisible handoffs between automated AI and human support left users uncertain. Based on these insights, I focused on two core design decisions to build clarity and trust.\n Decision 1: I replaced generic loading spinners with tiered status indicators that distinguished between instant AI actions and background human support. For complex, multi-step tasks, the interface displayed progress milestones so users knew their request was actively moving forward rather than stuck. This transparency reduced user anxiety around unpredictable wait times and prevented duplicate follow-up messages.\n Decision 2: To prevent users from hitting dead ends with vague inputs, I introduced structured prompt starters and lightweight capability tags. These elements clarified what the agent could execute instantly versus what required extra processing time, helping users frame requests the system could reliably parse. As a result, users quickly built an accurate mental model of the tool's strengths from their very first interaction.\n"] },
                { label: "04 - Outcome", heading: "Happily, fed users", content: ["The end result: I redesigned the chat box with interactive prompt chips, structured action cards, and capability badges that differentiated AI tasks from human-assisted workflows. By embedding these system affordances directly into the primary conversational UI, users understood the product's boundaries and triggered reliable actions on their first try.\n"] }
            ]
        },
        {
            slug: "project-two",
            title: "LAKE ERIE BALLET: WEBSITE REDESIGN",
            sub: "WEB DESIGN | UI INTERACTION | BRAND",
            meta: "PROFESSIONAL PROJECT",
            thumb: "assets/project-2.jpg",
            info: [
                ["Role", "Web Designer"],
                ["Timeline", "Jan. - May 2026"],
                ["Tools", "HTML | CSS | JAVASCRIPT "],
                ["Team", "Design Peers, Executive Director"]
            ],
            sections: [
                { heading: "Overview", content: ["Text about the project...", { img: "assets/ohai/hero.jpg", alt: "App home screen" }] },
                { label: "01 - Context", heading: "The problem", content: ["..."] },
                { label: "02 - Process", heading: "How I got there", content: ["...", { img: "assets/ohai/wireframes.jpg" }] },
                { label: "03 - Outcome", heading: "Results", content: ["..."] }
            ]
        },
        {
            slug: "project-three",
            title: "FASHION B2B SAAS",
            sub: "UX RESEARCH | UI INTERACTION",
            meta: "CASE STUDY",
            thumb: "assets/project-3.jpg",
            info: [
                ["Role", "Product Design"],
                ["Timeline", "March. - May 2026"],
                ["Tools", "Figma, Adobe Illustrator, Git/GitHub"],
                ["Team", "Solo"]
            ],
                sections: [
                { heading: "Overview", content: ["Text about the project...", { img: "assets/ohai/hero.jpg", alt: "App home screen" }] },
                { label: "01 - Context", heading: "The problem", content: ["..."] },
                { label: "02 - Process", heading: "How I got there", content: ["...", { img: "assets/ohai/wireframes.jpg" }] },
                { label: "03 - Outcome", heading: "Results", content: ["..."] }
                ]
        },
        {
            slug: "project-four",
            title: "SPOTIFY: EARLY RISERS",
            sub: "BRAND | DESIGN SYSTEM",
            meta: "CASE STUDY",
            thumb: "assets/project-4.jpg",
            info: [
                ["Role", "Product Design Intern"],
                ["Timeline", "24HRS"],
                ["Tools", "Figma, Adobe Illustrator, Git/GitHub"],
                ["Team", "Solo"]
            ],
            sections: [
                { heading: "Overview", content: ["Text about the project...", { img: "assets/ohai/hero.jpg", alt: "App home screen" }] },
                { label: "01 - Context", heading: "The problem", content: ["..."] },
                { label: "02 - Process", heading: "How I got there", content: ["...", { img: "assets/ohai/wireframes.jpg" }] },
                { label: "03 - Outcome", heading: "Results", content: ["..."] }
            ]
        }
    ]
};
