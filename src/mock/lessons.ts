
export type Lesson = {
    id: string;
    courseSlug: string;
    title: string;
    description: string;
    duration: string;
    order: number;
};

export const lessons: Lesson[] = [
    {
        id: "lesson-1",
        courseSlug: "frontend-development",
        title: "Introduzione allo sviluppo frontend",
        description: "Scopri il ruolo del frontend e come funziona il web.",
        duration: "15 min",
        order: 1,
    },
    {
        id: "lesson-2",
        courseSlug: "frontend-development",
        title: "Le fondamenta di HTML",
        description: "Impara a strutturare una pagina web.",
        duration: "25 min",
        order: 2,
    },
    {
        id: "lesson-3",
        courseSlug: "frontend-development",
        title: "CSS e layout responsive",
        description: "Scopri come definire lo stile e organizzare i layout.",
        duration: "30 min",
        order: 3,
    },
    {
        id: "lesson-4",
        courseSlug: "frontend-development",
        title: "JavaScript e interattività",
        description: "Introduzione alla programmazione lato browser.",
        duration: "35 min",
        order: 4,
    },
    {
        id: "lesson-5",
        courseSlug: "react-fundamentals",
        title: "Introduzione a React",
        description: "Comprendi il paradigma component-based.",
        duration: "20 min",
        order: 1,
    },
    {
        id: "lesson-6",
        courseSlug: "react-fundamentals",
        title: "Componenti e props",
        description: "Impara a costruire componenti riutilizzabili.",
        duration: "30 min",
        order: 2,
    },
    {
        id: "lesson-7",
        courseSlug: "react-fundamentals",
        title: "State e interazioni",
        description: "Gestisci lo stato e le interazioni dell'interfaccia.",
        duration: "35 min",
        order: 3,
    },
    {
        id: "lesson-8",
        courseSlug: "typescript-practical",
        title: "Introduzione a TypeScript",
        description: "Scopri il sistema di tipi e i suoi vantaggi.",
        duration: "20 min",
        order: 1,
    },
    {
        id: "lesson-9",
        courseSlug: "typescript-practical",
        title: "Tipi, interfacce e funzioni",
        description: "Definisci tipi e contratti per il tuo codice.",
        duration: "30 min",
        order: 2,
    },
];
