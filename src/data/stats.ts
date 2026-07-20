export interface StatItem {
    id: string;
    value: number;
    suffix: string;
    label: string;
    description: string;
}

export const statsData: StatItem[] = [
    {
        id: "highest-package",
        value: 72,
        suffix: " LPA",
        label: "Highest Package",
        description: "UEM Jaipur career placement milestone"
    },
    {
        id: "average-package",
        value: 6.5,
        suffix: " LPA",
        label: "Average Package",
        description: "Consistent placement performance"
    },
    {
        id: "registrations",
        value: 5000,
        suffix: "+",
        label: "Registrations",
        description: "For flagship event AceHack 4.0"
    },
    {
        id: "hackers",
        value: 800,
        suffix: "+",
        label: "In-Person Hackers",
        description: "Vibrant community building at AceHack 4.0"
    },
    {
        id: "cities",
        value: 50,
        suffix: "+",
        label: "Cities Represented",
        description: "Hackers traveling from across the country"
    },
    {
        id: "campus-size",
        value: 32,
        suffix: " Acres",
        label: "Campus Area",
        description: "State-of-the-art campus of UEM Jaipur"
    }
];
