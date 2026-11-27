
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

export const courses: Course[] = [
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
            "Scopri i concetti fondamentali di React e sviluppa applicazioni component-based.",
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
    {
        id: "4",
        slug: "html-css-fundamentals",
        title: "HTML e CSS Fundamentals",
        description:
            "Impara a strutturare pagine web accessibili e a realizzare layout responsive.",
        category: "Sviluppo web",
        level: "Principiante",
        duration: "8 ore",
        lessonsCount: 9,
    },
    {
        id: "5",
        slug: "javascript-advanced",
        title: "JavaScript avanzato",
        description:
            "Approfondisci asincronia, array methods, moduli e i principali concetti del linguaggio.",
        category: "Programmazione",
        level: "Avanzato",
        duration: "14 ore",
        lessonsCount: 13,
    },
    {
        id: "6",
        slug: "ux-ui-design",
        title: "Fondamenti di UX/UI Design",
        description:
            "Scopri i principi di progettazione delle interfacce e le basi dell'esperienza utente.",
        category: "Design",
        level: "Principiante",
        duration: "9 ore",
        lessonsCount: 8,
    },
];

export const featuredCourses = courses.slice(0, 3);
