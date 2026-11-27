
import type { Lesson, LessonContentBlock } from "@/mock/lessons";

import styles from "./LessonContent.module.css";

type LessonContentProps = {
    lesson: Lesson;
    isCompleted: boolean;
    onToggleCompletion: () => void;
};

function renderContentBlock(block: LessonContentBlock, index: number) {
    switch (block.type) {
        case "heading":
            return (
                <h2 key={index} className={styles.heading}>
                    {block.content}
                </h2>
            );

        case "paragraph":
            return (
                <p key={index} className={styles.paragraph}>
                    {block.content}
                </p>
            );

        case "code":
            return (
                <div key={index} className={styles.codeBlock}>
                    <div className={styles.codeHeader}>
                        <span>{block.language}</span>
                    </div>

                    <pre>
                        <code>{block.content}</code>
                    </pre>
                </div>
            );

        case "list":
            return (
                <ul key={index} className={styles.list}>
                    {block.items.map((item, itemIndex) => (
                        <li key={itemIndex}>
                            {item}
                        </li>
                    ))}
                </ul>
            );

        default: {
            const exhaustiveCheck: never = block;
            return exhaustiveCheck;
        }
    }
}

export default function LessonContent({
    lesson,
    isCompleted,
    onToggleCompletion,
}: LessonContentProps) {
    return (
        <article className={styles.content}>
            <header className={styles.header}>
                <span className={styles.duration}>
                    {lesson.duration} di studio
                </span>

                <h1 className={styles.title}>
                    {lesson.title}
                </h1>

                <p className={styles.description}>
                    {lesson.description}
                </p>
            </header>

            <div className={styles.body}>
                {lesson.content.length > 0 ? (
                    lesson.content.map((block, index) =>
                        renderContentBlock(block, index)
                    )
                ) : (
                    <p className={styles.empty}>
                        Il contenuto di questa lezione sarà disponibile prossimamente.
                    </p>
                )}
            </div>
            <div className={styles.completion}>
                <button
                    type="button"
                    className={styles.completionButton}
                    onClick={onToggleCompletion}
                    aria-pressed={isCompleted}
                >
                    {isCompleted
                        ? "✓ Lezione completata"
                        : "Segna come completata"}
                </button>
            </div>
        </article>
    );
}
