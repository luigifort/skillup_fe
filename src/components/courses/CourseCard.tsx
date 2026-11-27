
import Link from "next/link";
import type { Course } from "@/mock/courses";
import styles from "./CourseCard.module.css";

type CourseCardProps = {
    course: Course;
};

export default function CourseCard({ course }: CourseCardProps) {
    return (
        <article className={styles.card}>
            <div className={styles.cardVisual}>
                <span className={styles.category}>{course.category}</span>
                <span className={styles.visualIcon} aria-hidden="true">✦</span>
            </div>

            <div className={styles.cardContent}>
                <span className={styles.level}>{course.level}</span>

                <h3 className={styles.courseTitle}>{course.title}</h3>

                <p className={styles.courseDescription}>
                    {course.description}
                </p>

                <div className={styles.cardFooter}>
                    <span>{course.duration}</span>
                    <span>{course.lessonsCount} lezioni</span>
                </div>

                <Link
                    href={`/courses/${course.slug}`}
                    className={styles.courseLink}
                >
                    Scopri il corso →
                </Link>
            </div>
        </article>
    );
}
