
import Link from "next/link";
import { featuredCourses } from "@/mock/courses";
import styles from "./FeaturedCourses.module.css";

export default function FeaturedCourses() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.sectionHeader}>
                    <div>
                        <span className={styles.eyebrow}>
                            IMPARA CON SKILLUP
                        </span>

                        <h2 className={styles.title}>
                            Esplora i nostri corsi
                        </h2>

                        <p className={styles.description}>
                            Percorsi formativi pensati per sviluppare competenze
                            concrete e applicabili.
                        </p>
                    </div>

                    <Link href="/courses" className={styles.viewAll}>
                        Tutti i corsi →
                    </Link>
                </div>

                <div className={styles.grid}>
                    {featuredCourses.map((course) => (
                        <article key={course.id} className={styles.card}>
                            <div className={styles.cardVisual}>
                                <span className={styles.category}>
                                    {course.category}
                                </span>
                                <span className={styles.visualIcon}>✦</span>
                            </div>

                            <div className={styles.cardContent}>
                                <span className={styles.level}>
                                    {course.level}
                                </span>

                                <h3 className={styles.courseTitle}>
                                    {course.title}
                                </h3>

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
                    ))}
                </div>
            </div>
        </section>
    );
}
