import Link from "next/link";
import styles from "./LearningHeader.module.css";

export default function LearningHeader() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo} aria-label="SkillUp - Home">
                    <span className={styles.logoIcon}>S</span>
                    <span>SkillUp</span>
                </Link>

                <Link href="/courses" className={styles.backLink}>
                    <span aria-hidden="true">←</span>
                    Torna al catalogo
                </Link>
            </div>
        </header>
    );
}