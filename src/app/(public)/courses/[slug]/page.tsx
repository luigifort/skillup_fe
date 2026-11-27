
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { courses } from "@/mock/courses";
import { lessons } from "@/mock/lessons";
import CourseDetail from "@/components/courses/CourseDetail";

type CoursePageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export async function generateMetadata({
    params,
}: CoursePageProps): Promise<Metadata> {
    const { slug } = await params;
    const course = courses.find((item) => item.slug === slug);

    if (!course) {
        return {
            title: "Corso non trovato",
        };
    }

    return {
        title: course.title,
        description: course.description,
    };
}

export default async function CoursePage({
    params,
}: CoursePageProps) {
    const { slug } = await params;

    const course = courses.find((item) => item.slug === slug);

    if (!course) {
        notFound();
    }

    const courseLessons = lessons
        .filter((lesson) => lesson.courseSlug === slug)
        .sort((a, b) => a.order - b.order);

    return (
        <CourseDetail
            course={course}
            lessons={courseLessons}
        />
    );
}
