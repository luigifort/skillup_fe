
import Link from "next/link";
import styles from "./PublicFooter.module.css";

export default function PublicFooter() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.main}>
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <span className={styles.logoIcon}>S</span>
                            <span>SkillUp</span>
                        </Link>

                        <p>
                            Una piattaforma dedicata alla formazione,
                            alla crescita personale e allo sviluppo
                            di nuove competenze.
                        </p>
                    </div>

                    <nav className={styles.navigation} aria-label="Navigazione footer">
                        <div className={styles.column}>
                            <h2>Piattaforma</h2>

                            <Link href="/">Home</Link>
                            <Link href="/courses">Tutti i corsi</Link>
                            <Link href="/about">Chi siamo</Link>
                        </div>

                        <div className={styles.column}>
                            <h2>Formazione</h2>

                            <Link href="/courses">Sviluppo web</Link>
                            <Link href="/courses">Programmazione</Link>
                            <Link href="/courses">Design</Link>
                        </div>

                        <div className={styles.column}>
                            <h2>Account</h2>

                            <Link href="/login">Accedi</Link>
                            <Link href="/register">Registrati</Link>
                        </div>
                    </nav>
                </div>

                <div className={styles.bottom}>
                    <p>© {new Date().getFullYear()} SkillUp. Tutti i diritti riservati.</p>

                    <p>Progetto dimostrativo per portfolio frontend.</p>
                </div>
            </div>
        </footer>
    );
}
