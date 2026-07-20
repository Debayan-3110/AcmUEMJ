export interface EventItem {
    id: string;
    title: string;
    category: "Hackathon" | "Bootcamp" | "Competition" | "Workshop" | "Seminar";
    date: string;
    shortDesc: string;
    longDesc: string;
    image: string; // Will use high-quality Unsplash tech imagery as default placeholders
    stats?: { label: string; value: string }[];
    speaker?: { name: string; designation: string; image: string };
    isUpcoming?: boolean;
}

export const eventsData: EventItem[] = [
    {
        id: "dsp-2025",
        title: "Distinguished Speaker Program (DSP) 2025",
        category: "Seminar",
        date: "February 23, 2026",
        shortDesc: "Join us for an insightful ACM DSP Seminar exploring 'Journey from Data to Data Product' with Dr. Neha Sharma.",
        longDesc: "The session highlights the path from raw data to impactful data products, blending academic perspective with real-world industry experience. Gain valuable insights into data-driven innovation, career pathways, and emerging trends while interacting with an accomplished professional shaping the future of data science.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
        isUpcoming: true,
        speaker: {
            name: "Dr. Neha Sharma",
            designation: "Data Science Leader, Tata Consultancy Services (TCS) / Founder Secretary, Society for Data Science",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
        },
        stats: [
            { label: "Expected Attendance", value: "200+" },
            { label: "Date", value: "Feb 23, 2026" }
        ]
    },
    {
        id: "acehack-4",
        title: "AceHack 4.0",
        category: "Hackathon",
        date: "Annual Flagship",
        shortDesc: "Flagship 36-hour hackathon bringing together creators to build solutions for real-world problems.",
        longDesc: "Our premier hackathon attracts some of the best minds across India. It serves as a hotbed of innovation with 36 hours of non-stop hacking, mentoring modules, sponsor challenges, and exciting hardware/software project build tracks.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop",
        stats: [
            { label: "Registrations", value: "5000+" },
            { label: "In-Person Hackers", value: "800+" },
            { label: "Cities Represented", value: "50+" },
            { label: "Duration", value: "36 Hours" }
        ]
    },
    {
        id: "hackuem-4",
        title: "HackUEM 4.0",
        category: "Hackathon",
        date: "Past Event",
        shortDesc: "A 12-hour blockchain-focused hackathon powered by Algorand to learn and build Web3 solutions.",
        longDesc: "Designed to help students dip their toes into blockchain, HackUEM 4.0 featured a fast-paced 12-hour design and coding challenge powered by the Algorand blockchain. Mentors walked participants through smart contract development and decentralized application (dApp) deployment.",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop",
        stats: [
            { label: "Participants", value: "350+" },
            { label: "Duration", value: "12 Hours" },
            { label: "Sponsor", value: "Algorand" }
        ]
    },
    {
        id: "stacks-bootcamp",
        title: "Stacks Fullstack Bootcamp",
        category: "Bootcamp",
        date: "Past Event",
        shortDesc: "A comprehensive bootcamp designed to train developers to build full-stack Bitcoin applications.",
        longDesc: "In partnership with the Stacks community, this bootcamp provided students with hands-on training to build decentralized apps on Bitcoin using the Clarity smart contract language and modern web frameworks.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
        stats: [
            { label: "Learners Trained", value: "150+" },
            { label: "Project Builds", value: "30+" },
            { label: "Focus", value: "Bitcoin Web3" }
        ]
    },
    {
        id: "logic-ladder",
        title: "Logic Ladder Coding Competition",
        category: "Competition",
        date: "Past Event",
        shortDesc: "High-octane competitive programming contest testing algorithms, data structures, and speed.",
        longDesc: "Organized during TechUtopia 2025, Logic Ladder testbed students' DSA prowess and problem-solving speeds. Featuring algorithmic challenges across multiple difficulties, it attracted top-tier coders competing for glory and prizes.",
        image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop",
        stats: [
            { label: "Participants", value: "200+" },
            { label: "Event Partner", value: "TechUtopia" }
        ]
    },
    {
        id: "git-github-workshops",
        title: "Git & GitHub Workshops",
        category: "Workshop",
        date: "Ongoing Series",
        shortDesc: "Essential version control and collaboration workshops for computer science builders.",
        longDesc: "A hands-on, high-engagement workshop detailing Git commands, repository structures, branching, merging, and pull request workflows on GitHub. The program provides immediate context for contributing to open source.",
        image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=800&auto=format&fit=crop",
        stats: [
            { label: "Students Trained", value: "250+" },
            { label: "Hands-on Projects", value: "100%" }
        ]
    },
    {
        id: "flutter-ml-workshop",
        title: "Flutter & ML Workshop",
        category: "Workshop",
        date: "Past Event",
        shortDesc: "Applying machine learning models locally inside cross-platform mobile apps with Flutter.",
        longDesc: "A practice-driven session showing developers how to load custom machine learning libraries (TensorFlow Lite) within mobile applications. Participants designed responsive cross-platform apps and wired them with real-time prediction capabilities.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
        stats: [
            { label: "Focus", value: "Flutter + On-Device ML" },
            { label: "Internships Offered", value: "Yes" }
        ]
    }
];
