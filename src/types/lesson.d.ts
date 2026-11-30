type LessonContentBlock =
    | {
        type: "heading";
        content: string;
    }
    | {
        type: "paragraph";
        content: string;
    }
    | {
        type: "code";
        language: string;
        content: string;
    }
    | {
        type: "list";
        items: string[];
    };

type Lesson = {
    id: string;
    courseSlug: string;
    title: string;
    description: string;
    duration: string;
    order: number;
    content: LessonContentBlock[];
};

type LessonNavigationProps = {
    courseSlug: string;
    previousLesson: Lesson | null;
    nextLesson: Lesson | null;
};