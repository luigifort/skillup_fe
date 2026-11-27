
"use client";

import { useMemo, useState } from "react";
import { courses } from "@/mock/courses";
import CourseCard from "./CourseCard";
import styles from "./CourseCatalog.module.css";

export default function CourseCatalog() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Tutte");

    const categories = [
        "Tutte",
        ...new Set(courses.map((course) => course.category)),
    ];

    const filteredCourses = useMemo(() => {
        return courses
            .filter((course) => {
                const matchesSearch = course.title
                    .toLowerCase()
                    .includes(search.trim().toLowerCase());

                const matchesCategory =
                    category === "Tutte" || course.category === category;

                return matchesSearch && matchesCategory;
            })
            .sort((a, b) => a.title.localeCompare(b.title, "it"));
    }, [search, category]);

    return (
        <div className={styles.catalog}>
            <div className={styles.filters}>
                <div className={styles.searchWrapper}>
                    <label htmlFor="course-search">Cerca un corso</label>
                    <input
                        id="course-search"
                        type="search"
                        placeholder="Es. React, JavaScript..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div className={styles.categoryWrapper}>
                    <label htmlFor="course-category">Categoria</label>
                    <select
                        id="course-category"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <p className={styles.resultsCount} aria-live="polite">
                {filteredCourses.length}{" "}
                {filteredCourses.length === 1 ? "corso trovato" : "corsi trovati"}
            </p>

            {filteredCourses.length > 0 ? (
                <div className={styles.grid}>
                    {filteredCourses.map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <h2>Nessun corso trovato</h2>
                    <p>
                        Prova a modificare la ricerca o selezionare un'altra categoria.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setSearch("");
                            setCategory("Tutte");
                        }}
                    >
                        Azzera filtri
                    </button>
                </div>
            )}
        </div>
    );
}
