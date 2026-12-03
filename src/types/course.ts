type Course = {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: string;
    level: "Principiante" | "Intermedio" | "Avanzato";
    duration: string;
    lessonsCount: number;
};

type CourseDetailProps = {
    course: Course;
    lessons: Lesson[];
};
