
export type Course = {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: string;
    level: "Principiante" | "Intermedio" | "Avanzato";
    duration: string;
    lessonsCount: number;
};

export const featuredCourses: Course[] = [
    {
        id: "1",
        slug: "frontend-development",
        title: "Frontend Development",
        description:
            "Impara a costruire interfacce web moderne utilizzando HTML, CSS e JavaScript.",
        category: "Sviluppo web",
        level: "Principiante",
        duration: "12 ore",
        lessonsCount: 12,
    },
    {
        id: "2",
        slug: "react-fundamentals",
        title: "React Fundamentals",
        description:
            "Scopri i concetti fondamentali di React e impara a sviluppare applicazioni component-based.",
        category: "Sviluppo web",
        level: "Intermedio",
        duration: "16 ore",
        lessonsCount: 15,
    },
    {
        id: "3",
        slug: "typescript-practical",
        title: "TypeScript pratico",
        description:
            "Rendi il tuo codice JavaScript più robusto attraverso il sistema di tipi di TypeScript.",
        category: "Programmazione",
        level: "Intermedio",
        duration: "10 ore",
        lessonsCount: 10,
    },
];
