import styles from "./LearningFooter.module.css"

export default function LearningFooter() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p>
                    © {new Date().getFullYear()} SkillUp.
                    Tutti i diritti riservati.
                </p>

                <p>
                    Progetto dimostrativo per portfolio frontend.
                </p>
            </div>
        </footer>
    );
}
