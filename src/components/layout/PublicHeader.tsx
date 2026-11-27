
import Link from "next/link";
import styles from "./PublicHeader.module.css";

export default function PublicHeader() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>S</span>
                    <span>SkillUp</span>
                </Link>

                <nav
                    className={styles.navigation}
                    aria-label="Navigazione principale"
                >
                    <Link href="/" className={styles.navLink}>
                        Home
                    </Link>

                    <Link href="/courses" className={styles.navLink}>
                        Corsi
                    </Link>

                    <Link href="/about" className={styles.navLink}>
                        Chi siamo
                    </Link>
                </nav>

                <div className={styles.actions}>
                    <Link href="/login" className={styles.login}>
                        Accedi
                    </Link>

                    <Link href="/register" className={styles.register}>
                        Registrati
                    </Link>
                </div>
            </div>
        </header>
    );
}
