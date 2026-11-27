
import Link from "next/link";
import styles from "./HomeHero.module.css";

export default function HomeHero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.eyebrow}>
                        LA TUA FORMAZIONE, IL TUO FUTURO
                    </span>

                    <h1 className={styles.title}>
                        Impara oggi.
                        <br />
                        <span>Cresci domani.</span>
                    </h1>

                    <p className={styles.description}>
                        Sviluppa nuove competenze attraverso percorsi formativi
                        pratici e strutturati. Impara al tuo ritmo e costruisci
                        il tuo futuro professionale.
                    </p>

                    <div className={styles.actions}>
                        <Link href="/courses" className={styles.primaryButton}>
                            Esplora i corsi
                        </Link>

                        <Link href="/about" className={styles.secondaryButton}>
                            Scopri SkillUp
                        </Link>
                    </div>

                    <p className={styles.note}>
                        Formazione accessibile. Competenze concrete.
                    </p>
                </div>

                <div className={styles.visual} aria-hidden="true">
                    <div className={styles.visualCard}>
                        <div className={styles.visualHeader}>
                            <span className={styles.visualLabel}>IL TUO PERCORSO</span>
                            <span className={styles.status}>In corso</span>
                        </div>

                        <div className={styles.courseIcon}>✦</div>

                        <h2 className={styles.courseTitle}>
                            Frontend Development
                        </h2>

                        <p className={styles.courseDescription}>
                            Costruisci le tue competenze, un passo alla volta.
                        </p>

                        <div className={styles.progressHeader}>
                            <span>Progresso del corso</span>
                            <strong>65%</strong>
                        </div>

                        <div className={styles.progressTrack}>
                            <div className={styles.progressBar} />
                        </div>

                        <div className={styles.visualFooter}>
                            <span>12 lezioni</span>
                            <span>8 completate</span>
                        </div>
                    </div>

                    <div className={styles.floatingCard}>
                        <span className={styles.checkIcon}>✓</span>
                        <div>
                            <strong>Ottimo lavoro!</strong>
                            <p>Continua così</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
