
import { notFound } from "next/navigation";
import Link from "next/link";

import { courses } from "@/mock/courses";
import { lessons } from "@/mock/lessons";

import LearningExperience from "@/components/learning/LearningExperience";

import styles from "./page.module.css";

type LessonPageProps = {
    params: Promise<{
        slug: string;
        lessonId: string;
    }>;
};

export default async function LessonPage({
    params,
}: LessonPageProps) {
    const { slug, lessonId } = await params;

    // Recuperiamo il corso
    const course = courses.find(
        (item) => item.slug === slug
    );

    if (!course) {
        notFound();
    }

    // Recuperiamo e ordiniamo le lezioni del corso
    const courseLessons = lessons
        .filter((lesson) => lesson.courseSlug === slug)
        .sort((a, b) => a.order - b.order);

    // Recuperiamo la lezione richiesta
    const currentLessonIndex = courseLessons.findIndex(
        (item) => item.id === lessonId
    );

    if (currentLessonIndex === -1) {
        notFound();
    }

    const currentLesson = courseLessons[currentLessonIndex];

    // Individuiamo le lezioni precedente e successiva
    const previousLesson =
        currentLessonIndex > 0
            ? courseLessons[currentLessonIndex - 1]
            : null;

    const nextLesson =
        currentLessonIndex < courseLessons.length - 1
            ? courseLessons[currentLessonIndex + 1]
            : null;

    const currentLessonNumber = currentLessonIndex + 1;

    const progress =
        (currentLessonNumber / courseLessons.length) * 100;

    return (
        <div className={styles.page}>
            <div className={styles.container}>

                <div className={styles.topbar}>
                    <Link
                        href={`/courses/${course.slug}`}
                        className={styles.backLink}
                    >
                        ← Torna al corso
                    </Link>

                    <div className={styles.position}>
                        <span>
                            Lezione {currentLessonNumber} di {courseLessons.length}
                        </span>

                        <div
                            className={styles.positionTrack}
                            aria-hidden="true"
                        >
                            <span
                                className={styles.positionFill}
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </div>

                <LearningExperience
                    course={course}
                    lessons={courseLessons}
                    lesson={currentLesson}
                    previousLesson={previousLesson}
                    nextLesson={nextLesson}
                />

            </div>
        </div>
    );
}
