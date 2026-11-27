
import Link from "next/link";

import type { Lesson } from "@/mock/lessons";

import styles from "./LessonNavigation.module.css";

type LessonNavigationProps = {
    courseSlug: string;
    previousLesson: Lesson | null;
    nextLesson: Lesson | null;
};

export default function LessonNavigation({
    courseSlug,
    previousLesson,
    nextLesson,
}: LessonNavigationProps) {
    return (
        <nav
            className={styles.navigation}
            aria-label="Navigazione tra le lezioni"
        >
            <div className={styles.previous}>
                {previousLesson && (
                    <Link
                        href={`/courses/${courseSlug}/lessons/${previousLesson.id}`}
                        className={styles.link}
                    >
                        <span className={styles.direction}>
                            ← Lezione precedente
                        </span>

                        <span className={styles.lessonTitle}>
                            {previousLesson.title}
                        </span>
                    </Link>
                )}
            </div>

            <div className={styles.next}>
                {nextLesson && (
                    <Link
                        href={`/courses/${courseSlug}/lessons/${nextLesson.id}`}
                        className={`${styles.link} ${styles.nextLink}`}
                    >
                        <span className={styles.direction}>
                            Lezione successiva →
                        </span>

                        <span className={styles.lessonTitle}>
                            {nextLesson.title}
                        </span>
                    </Link>
                )}
            </div>
        </nav>
    );
}
