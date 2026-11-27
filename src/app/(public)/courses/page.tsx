
import type { Metadata } from "next";
import CourseCatalog from "@/components/courses/CoursesCatalog";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "Catalogo corsi",
    description: "Esplora i percorsi formativi disponibili su SkillUp.",
};

export default function CoursesPage() {
    return (
        <section className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>CATALOGO FORMATIVO</span>
                    <h1>Tutti i corsi</h1>
                    <p>
                        Trova il percorso formativo più adatto ai tuoi obiettivi
                        e sviluppa nuove competenze.
                    </p>
                </div>

                <CourseCatalog />
            </div>
        </section>
    );
}
