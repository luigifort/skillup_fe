export function getLearningProgressKey(courseSlug: string) {
    return `skillup:progress:${courseSlug}`;
}

export function parseLearningProgress(
    savedProgress: string | null
): string[] {
    if (!savedProgress) {
        return [];
    }

    try {
        const parsed: unknown = JSON.parse(savedProgress);

        if (
            Array.isArray(parsed) &&
            parsed.every((id) => typeof id === "string")
        ) {
            return [...new Set(parsed)];
        }

        return [];
    } catch {
        return [];
    }
}