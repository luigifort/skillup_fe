
/**
 * Riferimento a un'altra risorsa Drupal.
 */
export type DrupalRelationshipReference = {
    type: string;
    id: string;
};

/**
 * Struttura di una relationship JSON:API.
 */
export type DrupalRelationship = {
    data:
    | DrupalRelationshipReference
    | DrupalRelationshipReference[]
    | null;
};

/**
 * Struttura generica di una risorsa JSON:API.
 */
export type DrupalResource<
    TAttributes,
    TRelationships = Record<string, DrupalRelationship>
> = {
    type: string;
    id: string;
    attributes: TAttributes;
    relationships?: TRelationships;
};


export type DrupalApiResponse<
    TResource extends DrupalResource<unknown>
> = {
    data: TResource[];
    included?: DrupalIncludedResource[];
};

export type DrupalCourseAttributes = {
    title: string;
    field_descrizione: string | null;
    field_livello: string;
    path: {
        alias: string | null;
    };
};

export type DrupalLessonAttributes = {
    title: string;
    field_descrizione: string | null;
};

export type DrupalTaxonomyAttributes = {
    name: string;
};

export type DrupalParagraphAttributes = {
    field_titolo?: string | null;
    field_testo?: string | null;
    field_linguaggio?: string | null;
    field_codice?: string | null;
    field_elenco?: "unordered" | "ordered" | null;
    field_items?: string[] | null;
};


export type DrupalCourseRelationships = {
    field_categoria: DrupalRelationship;
    field_lezioni: DrupalRelationship;
};

export type DrupalLessonRelationships = {
    field_content: DrupalRelationship;
};


export type DrupalCourse = DrupalResource<
    DrupalCourseAttributes,
    DrupalCourseRelationships
>;

export type DrupalLesson = DrupalResource<
    DrupalLessonAttributes,
    DrupalLessonRelationships
>;

export type DrupalTaxonomyTerm = DrupalResource<
    DrupalTaxonomyAttributes
>;

export type DrupalParagraph = DrupalResource<
    DrupalParagraphAttributes
>;

export type DrupalIncludedResource =
    | DrupalLesson
    | DrupalTaxonomyTerm
    | DrupalParagraph;

