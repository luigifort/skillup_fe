"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { courses } from "@/mock/courses";
import { lessons } from "@/mock/lessons";

import {
    getLearningProgressKey,
    parseLearningProgress,
} from "@/lib/learning-progress";

import styles from "./Dashboard.module.css";

type CourseProgress = {
    slug: string;
    completedCount: number;
    totalLessons: number;
    percentage: number;
    nextLessonId: string | null;
};

export default function StudentDashboard() {
    const [progressData, setProgressData] = useState<CourseProgress[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const data = courses.map((course) => {
            const courseLessons = lessons
                .filter((lesson) => lesson.courseSlug === course.slug)
                .sort((a, b) => a.order - b.order);

            const savedProgress = localStorage.getItem(
                getLearningProgressKey(course.slug)
            );

            const completedIds = parseLearningProgress(savedProgress);

            const validCompletedIds = completedIds.filter((id) =>
                courseLessons.some((lesson) => lesson.id === id)
            );

            const completedCount = validCompletedIds.length;

            const nextLesson = courseLessons.find(
                (lesson) => !validCompletedIds.includes(lesson.id)
            );

            return {
                slug: course.slug,
                completedCount,
                totalLessons: courseLessons.length,
                percentage: courseLessons.length > 0
                    ? Math.round(
                        (completedCount / courseLessons.length) * 100
                    )
                    : 0,
                nextLessonId: nextLesson?.id ?? null,
            };
        });

        setProgressData(data);
        setIsLoaded(true);
    }, []);

    if (!isLoaded) {
        return (
            <div className={styles.loading}>
                Caricamento dei tuoi progressi...
            </div>
        );
    }

    const startedCourses = progressData.filter(
        (item) => item.completedCount > 0
    );

    const completedLessons = progressData.reduce(
        (total, item) => total + item.completedCount,
        0
    );

    return (
        <main className={styles.dashboard}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <span className={styles.eyebrow}>
                        La tua area personale
                    </span>

                    <h1>Bentornato su SkillUp!</h1>

                    <p>
                        Riprendi il tuo percorso di apprendimento
                        e continua a sviluppare le tue competenze.
                    </p>
                </header>

                <section className={styles.stats}>
                    <article className={styles.statCard}>
                        <span>Corsi iniziati</span>
                        <strong>{startedCourses.length}</strong>
                    </article>

                    <article className={styles.statCard}>
                        <span>Lezioni completate</span>
                        <strong>{completedLessons}</strong>
                    </article>
                </section>

                <section className={styles.coursesSection}>
                    <div className={styles.sectionHeader}>
                        <h2>I tuoi percorsi</h2>

                        <Link href="/courses">
                            Esplora i corsi →
                        </Link>
                    </div>

                    <div className={styles.courseGrid}>
                        {startedCourses.length > 0 ? (
                            startedCourses.map((progress) => {
                                const course = courses.find(
                                    (item) => item.slug === progress.slug
                                );

                                if (!course) return null;

                                return (
                                    <article
                                        key={course.slug}
                                        className={styles.courseCard}
                                    >
                                        <span className={styles.category}>
                                            {course.category}
                                        </span>

                                        <h3>{course.title}</h3>

                                        <p>{course.description}</p>

                                        <div className={styles.progressInfo}>
                                            <span>
                                                {progress.completedCount} di{" "}
                                                {progress.totalLessons} lezioni
                                            </span>

                                            <strong>
                                                {progress.percentage}%
                                            </strong>
                                        </div>

                                        <div
                                            className={styles.progressTrack}
                                            aria-hidden="true"
                                        >
                                            <span
                                                className={styles.progressFill}
                                                style={{
                                                    width: `${progress.percentage}%`,
                                                }}
                                            />
                                        </div>

                                        {progress.nextLessonId ? (
                                            <Link
                                                href={`/courses/${course.slug}/lessons/${progress.nextLessonId}`}
                                                className={styles.continueLink}
                                            >
                                                Continua a imparare →
                                            </Link>
                                        ) : (
                                            <span className={styles.completed}>
                                                ✓ Corso completato
                                            </span>
                                        )}
                                    </article>
                                );
                            })
                        ) : (
                            <div className={styles.empty}>
                                <h3>Non hai ancora iniziato un corso</h3>

                                <p>
                                    Esplora il catalogo e scegli il tuo
                                    prossimo percorso di apprendimento.
                                </p>

                                <Link
                                    href="/courses"
                                    className={styles.exploreLink}
                                >
                                    Scopri i corsi
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}