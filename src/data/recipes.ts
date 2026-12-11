export type Difficulty = 'facile' | 'media' | 'difficile';

export type Recipe = {
    id: string;
    title: string;
    minutes: number;
    servings: number;
    difficulty: Difficulty;
    vegetarian: boolean;
    categoryId: string;
}

export type Category = {
    id: string;
    name: string;
}

export const difficulties: Difficulty[] = ['facile', 'media', 'difficile'];
