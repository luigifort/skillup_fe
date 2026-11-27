
import type { Course } from "@/mock/courses";
import type { Lesson } from "@/mock/lessons";
import styles from "./CourseDetail.module.css";

type CourseDetailProps = {
    course: Course;
    lessons: Lesson[];
};

export default function CourseDetail({
    course,
    lessons,
}: CourseDetailProps) {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.hero}>
                    <span className={styles.category}>
                        {course.category}
                    </span>

                    <h1>{course.title}</h1>

                    <p className={styles.description}>
                        {course.description}
                    </p>

                    <div className={styles.metadata}>
                        <span>{course.level}</span>
                        <span>{course.duration}</span>
                        <span>{lessons.length} lezioni disponibili</span>
                    </div>
                </div>

                <section className={styles.lessonsSection}>
                    <div className={styles.sectionHeader}>
                        <h2>Contenuti del corso</h2>
                        <span>{lessons.length} lezioni</span>
                    </div>

                    <div className={styles.lessonList}>
                        {lessons.map((lesson) => (
                            <article key={lesson.id} className={styles.lesson}>
                                <div className={styles.lessonNumber}>
                                    {lesson.order}
                                </div>

                                <div className={styles.lessonContent}>
                                    <h3>{lesson.title}</h3>
                                    <p>{lesson.description}</p>
                                </div>

                                <span className={styles.duration}>
                                    {lesson.duration}
                                </span>
                            </article>
                        ))}

                        {lessons.length === 0 && (
                            <p className={styles.empty}>
                                Non ci sono ancora lezioni disponibili.
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
