
import { notFound } from "next/navigation";
import Link from "next/link";

import { courses } from "@/mock/courses";
import { lessons } from "@/mock/lessons";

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

    // Recuperiamo le lezioni del corso
    const courseLessons = lessons
        .filter((lesson) => lesson.courseSlug === slug)
        .sort((a, b) => a.order - b.order);

    // Recuperiamo la lezione richiesta
    const lesson = courseLessons.find(
        (item) => item.id === lessonId
    );

    if (!lesson) {
        notFound();
    }

    return (
        <div>
            <Link href={`/courses/${course.slug}`}>
                ← Torna al corso
            </Link>

            <h1>{lesson.title}</h1>

            <p>{course.title}</p>
            <p>{lesson.description}</p>
            <p>Durata: {lesson.duration}</p>
            <p>Lezione {lesson.order}</p>
        </div>
    );
}
