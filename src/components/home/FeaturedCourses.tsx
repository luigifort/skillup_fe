
import Link from "next/link";
import { featuredCourses } from "@/mock/courses";
import CourseCard from "@/components/courses/CourseCard";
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
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </div>
        </section>
    );
}
