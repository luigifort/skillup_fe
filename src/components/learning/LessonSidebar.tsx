
import Link from "next/link";

import type { Course } from "@/mock/courses";
import type { Lesson } from "@/mock/lessons";

import styles from "./LessonSidebar.module.css";

type LessonSidebarProps = {
    course: Course;
    lessons: Lesson[];
    currentLessonId: string;
    completedLessonIds: string[];
};

export default function LessonSidebar({
    course,
    lessons,
    currentLessonId,
    completedLessonIds,
}: LessonSidebarProps) {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.header}>
                <span className={styles.eyebrow}>
                    Programma del corso
                </span>

                <h2>{course.title}</h2>

                <p>
                    {lessons.length} lezioni disponibili
                </p>
            </div>

            <nav aria-label="Lezioni del corso">
                <ol className={styles.lessonList}>
                    {lessons.map((lesson) => {
                        const isActive =
                            lesson.id === currentLessonId;
                        const isCompleted = completedLessonIds?.includes(lesson.id);

                        return (
                            <li
                                key={lesson.id}
                                className={styles.lessonItem}
                            >
                                <Link
                                    href={`/courses/${course.slug}/lessons/${lesson.id}`}
                                    className={`${styles.lessonLink} ${isActive ? styles.active : ""
                                        }`}
                                    aria-current={
                                        isActive ? "page" : undefined
                                    }
                                >
                                    <span className={styles.lessonNumber}>
                                        {String(lesson.order).padStart(2, "0")}
                                    </span>

                                    <span className={styles.lessonInfo}>
                                        <span className={styles.lessonTitle}>
                                            {lesson.title}
                                        </span>

                                        <span className={styles.lessonDuration}>
                                            {lesson.duration}
                                        </span>
                                    </span>
                                    {isCompleted && (
                                        <span
                                            className={styles.completedMark}
                                            aria-label="Lezione completata"
                                        >
                                            ✓
                                        </span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ol>
            </nav>
        </aside>
    );
}
