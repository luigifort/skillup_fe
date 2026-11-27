import LearningHeader from "@/components/layout/LearningHeader";
import styles from "./layout.module.css";
import LearningFooter from "@/components/layout/LearningFooter";

export default function LearningLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className={styles.layout}>
            <LearningHeader />

            <main className={styles.main}>
                {children}
            </main>
            <LearningFooter />
        </div>
    );
}