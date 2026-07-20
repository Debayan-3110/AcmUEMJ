export interface TeamMember {
    id: string;
    name: string;
    role: string;
    category: "Leadership" | "Technical" | "Design" | "Operations";
    image: string; // High quality avatar placeholder
    github?: string;
    linkedin?: string;
    twitter?: string;
}

export const teamData: TeamMember[] = [
    {
        id: "lead-1",
        name: "Aarav Sharma",
        role: "Chapter Chairperson",
        category: "Leadership",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        twitter: "https://twitter.com"
    },
    {
        id: "lead-2",
        name: "Ishita Verma",
        role: "Vice Chairperson & Event Head",
        category: "Leadership",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    {
        id: "lead-3",
        name: "Kabir Singh",
        role: "Chapter Secretary",
        category: "Leadership",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    {
        id: "tech-1",
        name: "Rohan Das",
        role: "Technical Lead",
        category: "Technical",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    {
        id: "tech-2",
        name: "Ananya Roy",
        role: "Fullstack Developer",
        category: "Technical",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    {
        id: "design-1",
        name: "Meera Nair",
        role: "Design Lead & UI/UX Specialist",
        category: "Design",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    {
        id: "ops-1",
        name: "Vikram Malhotra",
        role: "Operations Head",
        category: "Operations",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    {
        id: "ops-2",
        name: "Sneha Patel",
        role: "Public Relations Coordinator",
        category: "Operations",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
        linkedin: "https://linkedin.com"
    }
];
