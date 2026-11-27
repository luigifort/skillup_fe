
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "Chi siamo",
    description:
        "Scopri la filosofia di SkillUp: formazione accessibile, pratica e orientata alla crescita professionale.",
};

const values = [
    {
        number: "01",
        title: "Accessibilità",
        description:
            "Crediamo che la formazione debba essere accessibile a tutti, con percorsi chiari e contenuti organizzati.",
    },
    {
        number: "02",
        title: "Concretezza",
        description:
            "Privilegiamo conoscenze pratiche e competenze che possano essere applicate in contesti reali.",
    },
    {
        number: "03",
        title: "Crescita continua",
        description:
            "Imparare è un processo costante. Ogni nuovo concetto rappresenta un'opportunità per migliorarsi.",
    },
];

export default function AboutPage() {
    return (
        <main className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <span className={styles.eyebrow}>CHI SIAMO</span>

                    <h1>
                        La conoscenza è il primo passo
                        <span> verso il cambiamento.</span>
                    </h1>

                    <p>
                        SkillUp nasce con un'idea semplice: rendere
                        l'apprendimento un'esperienza accessibile,
                        concreta e orientata alla crescita personale
                        e professionale.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className={styles.mission}>
                <div className={styles.container}>
                    <div className={styles.missionContent}>
                        <span className={styles.eyebrow}>LA NOSTRA MISSIONE</span>

                        <h2>
                            Imparare deve essere un percorso,
                            non un ostacolo.
                        </h2>

                        <p>
                            Acquisire nuove competenze richiede tempo,
                            metodo e contenuti di qualità. Per questo
                            SkillUp organizza la formazione in percorsi
                            strutturati, suddivisi in lezioni e pensati
                            per accompagnare ogni persona nel proprio
                            processo di apprendimento.
                        </p>

                        <p>
                            Vogliamo offrire un ambiente semplice da
                            utilizzare, nel quale trovare le risorse
                            necessarie per esplorare nuovi argomenti
                            e sviluppare competenze.
                        </p>
                    </div>

                    <div className={styles.missionVisual} aria-hidden="true">
                        <div className={styles.visualCircle}>
                            <span>S</span>
                        </div>

                        <div className={styles.visualLabel}>
                            <strong>Learn.</strong>
                            <strong>Grow.</strong>
                            <strong>Achieve.</strong>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className={styles.values}>
                <div className={styles.container}>
                    <div className={styles.valuesHeader}>
                        <span className={styles.eyebrow}>I NOSTRI VALORI</span>

                        <h2>
                            Il nostro modo di vedere la formazione.
                        </h2>

                        <p>
                            Tre principi guidano l'esperienza formativa
                            che vogliamo costruire.
                        </p>
                    </div>

                    <div className={styles.valuesGrid}>
                        {values.map((value) => (
                            <article
                                key={value.number}
                                className={styles.valueCard}
                            >
                                <span className={styles.valueNumber}>
                                    {value.number}
                                </span>

                                <h3>{value.title}</h3>

                                <p>{value.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <h2>Il prossimo passo inizia da qui.</h2>

                    <p>
                        Esplora i percorsi formativi e trova nuove
                        opportunità per sviluppare le tue competenze.
                    </p>

                    <Link href="/courses" className={styles.ctaButton}>
                        Esplora i corsi
                    </Link>
                </div>
            </section>
        </main>
    );
}
