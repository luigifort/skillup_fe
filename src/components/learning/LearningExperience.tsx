"use client";

import { useEffect, useState } from "react";

import type { Course } from "@/mock/courses";
import type { Lesson } from "@/mock/lessons";

import LessonSidebar from "./LessonSidebar";
import LessonContent from "./LessonContent";
import LessonNavigation from "./LessonNavigation";

import styles from "./LearningExperience.module.css";

type LearningExperienceProps = {
    course: Course;
    lessons: Lesson[];
    lesson: Lesson;
    previousLesson: Lesson | null;
    nextLesson: Lesson | null;
};

export default function LearningExperience({
    course,
    lessons,
    lesson,
    previousLesson,
    nextLesson,
}: LearningExperienceProps) {
    const [completedLessonIds, setCompletedLessonIds] =
        useState<string[]>([]);

    const [isLoaded, setIsLoaded] = useState(false);

    const storageKey = `skillup:progress:${course.slug}`;

    // Recupera i progressi salvati
    useEffect(() => {
        try {
            const savedProgress = localStorage.getItem(storageKey);

            if (savedProgress) {
                const parsedProgress: unknown = JSON.parse(savedProgress);

                if (
                    Array.isArray(parsedProgress) &&
                    parsedProgress.every(
                        (id) => typeof id === "string"
                    )
                ) {
                    setCompletedLessonIds(parsedProgress);
                }
            }
        } catch {
            console.error("Impossibile recuperare i progressi del corso.");
        } finally {
            setIsLoaded(true);
        }
    }, [storageKey]);

    // Salva i progressi quando cambiano
    useEffect(() => {
        if (!isLoaded) return;

        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(completedLessonIds)
            );
        } catch {
            console.error("Impossibile salvare i progressi del corso.");
        }
    }, [completedLessonIds, isLoaded, storageKey]);

    const isCurrentLessonCompleted =
        completedLessonIds.includes(lesson.id);

    const completedCount = lessons.filter((item) =>
        completedLessonIds.includes(item.id)
    ).length;

    const progressPercentage = lessons.length > 0
        ? Math.round((completedCount / lessons.length) * 100)
        : 0;

    function toggleLessonCompletion() {
        setCompletedLessonIds((currentIds) => {
            if (currentIds.includes(lesson.id)) {
                return currentIds.filter(
                    (id) => id !== lesson.id
                );
            }

            return [...currentIds, lesson.id];
        });
    }

    return (
        <div className={styles.learningGrid}>
            <LessonSidebar
                course={course}
                lessons={lessons}
                currentLessonId={lesson.id}
                completedLessonIds={completedLessonIds}
                completedCount={completedCount}
                progressPercentage={progressPercentage}
            />

            <div className={styles.lessonArea}>
                <LessonContent
                    lesson={lesson}
                    isCompleted={isCurrentLessonCompleted}
                    onToggleCompletion={toggleLessonCompletion}
                />

                <LessonNavigation
                    courseSlug={course.slug}
                    previousLesson={previousLesson}
                    nextLesson={nextLesson}
                />
            </div>
        </div>
    );
}