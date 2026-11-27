
export type LessonContentBlock =
    | {
        type: "heading";
        content: string;
    }
    | {
        type: "paragraph";
        content: string;
    }
    | {
        type: "code";
        language: string;
        content: string;
    }
    | {
        type: "list";
        items: string[];
    };

export type Lesson = {
    id: string;
    courseSlug: string;
    title: string;
    description: string;
    duration: string;
    order: number;
    content: LessonContentBlock[];
};

export const lessons: Lesson[] = [
    {
        id: "lesson-1",
        courseSlug: "frontend-development",
        title: "Introduzione allo sviluppo frontend",
        description: "Scopri il ruolo del frontend e come funziona il web.",
        duration: "15 min",
        order: 1,
        content: [
            {
                type: "heading",
                content: "Che cos'è il frontend?"
            },
            {
                type: "paragraph",
                content:
                    "Il frontend rappresenta la parte di un'applicazione web con cui gli utenti interagiscono direttamente. Comprende tutti gli elementi visivi e interattivi che permettono di navigare e utilizzare un sito web."
            },
            {
                type: "heading",
                content: "Le tecnologie fondamentali"
            },
            {
                type: "paragraph",
                content:
                    "Lo sviluppo frontend si basa principalmente su tre tecnologie, ognuna con un ruolo specifico:"
            },
            {
                type: "list",
                items: [
                    "HTML: definisce la struttura e il contenuto della pagina.",
                    "CSS: gestisce l'aspetto grafico e il layout.",
                    "JavaScript: introduce interattività e comportamenti dinamici."
                ]
            },
            {
                type: "heading",
                content: "Come funziona il web?"
            },
            {
                type: "paragraph",
                content:
                    "Quando un utente visita un sito, il browser riceve le risorse necessarie dal server e le interpreta per visualizzare la pagina. HTML, CSS e JavaScript collaborano per costruire l'esperienza finale."
            }
        ]
    },
    {
        id: "lesson-2",
        courseSlug: "frontend-development",
        title: "Le fondamenta di HTML",
        description: "Impara a strutturare una pagina web.",
        duration: "25 min",
        order: 2,
        content: [
            {
                type: "heading",
                content: "Introduzione a HTML"
            },
            {
                type: "paragraph",
                content:
                    "HTML (HyperText Markup Language) è il linguaggio di markup utilizzato per definire la struttura e il significato dei contenuti di una pagina web."
            },
            {
                type: "heading",
                content: "La struttura di un documento HTML"
            },
            {
                type: "paragraph",
                content:
                    "Ogni documento HTML segue una struttura standard che permette al browser di interpretarne correttamente il contenuto."
            },
            {
                type: "code",
                language: "html",
                content:
                    "<!DOCTYPE html>\n<html lang=\"it\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>La mia pagina</title>\n</head>\n<body>\n    <h1>Hello World!</h1>\n</body>\n</html>"
            },
            {
                type: "heading",
                content: "I principali elementi HTML"
            },
            {
                type: "list",
                items: [
                    "h1-h6: definiscono i titoli.",
                    "p: rappresenta un paragrafo.",
                    "a: crea collegamenti ipertestuali.",
                    "img: inserisce immagini.",
                    "div: definisce un contenitore generico."
                ]
            }
        ]
    },
    {
        id: "lesson-3",
        courseSlug: "frontend-development",
        title: "CSS e layout responsive",
        description: "Scopri come definire lo stile e organizzare i layout.",
        duration: "30 min",
        order: 3,
        content: [
            {
                type: "heading",
                content: "Che cos'è CSS?"
            },
            {
                type: "paragraph",
                content:
                    "CSS (Cascading Style Sheets) è il linguaggio utilizzato per definire l'aspetto visivo delle pagine web. Permette di controllare colori, dimensioni, spaziature, tipografia e disposizione degli elementi."
            },
            {
                type: "heading",
                content: "Selettori e proprietà"
            },
            {
                type: "paragraph",
                content:
                    "Attraverso i selettori CSS possiamo individuare gli elementi HTML da modificare e assegnare loro specifiche proprietà."
            },
            {
                type: "code",
                language: "css",
                content:
                    ".card {\n    background: white;\n    padding: 24px;\n    border-radius: 12px;\n}"
            },
            {
                type: "heading",
                content: "Layout responsive"
            },
            {
                type: "paragraph",
                content:
                    "Un layout responsive si adatta alle dimensioni dello schermo, garantendo una buona esperienza su smartphone, tablet e desktop."
            },
            {
                type: "heading",
                content: "Media queries"
            },
            {
                type: "code",
                language: "css",
                content:
                    "@media (max-width: 768px) {\n    .container {\n        padding: 16px;\n    }\n}"
            }
        ]
    },
    {
        id: "lesson-4",
        courseSlug: "frontend-development",
        title: "JavaScript e interattività",
        description: "Introduzione alla programmazione lato browser.",
        duration: "35 min",
        order: 4,
        content: [
            {
                type: "heading",
                content: "Il ruolo di JavaScript"
            },
            {
                type: "paragraph",
                content:
                    "JavaScript è un linguaggio di programmazione che permette di aggiungere comportamenti dinamici alle pagine web, gestire eventi e manipolare i contenuti."
            },
            {
                type: "heading",
                content: "Variabili e dati"
            },
            {
                type: "paragraph",
                content:
                    "Le variabili permettono di memorizzare informazioni che possono essere utilizzate e modificate durante l'esecuzione del programma."
            },
            {
                type: "code",
                language: "javascript",
                content:
                    "const name = \"SkillUp\";\nlet lessonsCompleted = 0;\n\nconsole.log(name);"
            },
            {
                type: "heading",
                content: "Interagire con gli elementi HTML"
            },
            {
                type: "paragraph",
                content:
                    "JavaScript può selezionare gli elementi HTML e modificarne contenuti, attributi e comportamenti."
            },
            {
                type: "code",
                language: "javascript",
                content:
                    "const button = document.querySelector(\"button\");\n\nbutton.addEventListener(\"click\", () => {\n    console.log(\"Pulsante cliccato!\");\n});"
            }
        ]
    },
    {
        id: "lesson-5",
        courseSlug: "react-fundamentals",
        title: "Introduzione a React",
        description: "Comprendi il paradigma component-based.",
        duration: "20 min",
        order: 1,
        content: []
    },
    {
        id: "lesson-6",
        courseSlug: "react-fundamentals",
        title: "Componenti e props",
        description: "Impara a costruire componenti riutilizzabili.",
        duration: "30 min",
        order: 2,
        content: []
    },
    {
        id: "lesson-7",
        courseSlug: "react-fundamentals",
        title: "State e interazioni",
        description: "Gestisci lo stato e le interazioni dell'interfaccia.",
        duration: "35 min",
        order: 3,
        content: []
    },
    {
        id: "lesson-8",
        courseSlug: "typescript-practical",
        title: "Introduzione a TypeScript",
        description: "Scopri il sistema di tipi e i suoi vantaggi.",
        duration: "20 min",
        order: 1,
        content: []
    },
    {
        id: "lesson-9",
        courseSlug: "typescript-practical",
        title: "Tipi, interfacce e funzioni",
        description: "Definisci tipi e contratti per il tuo codice.",
        duration: "30 min",
        order: 2,
        content: []
    }
];
