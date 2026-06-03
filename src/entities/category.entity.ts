import { randomUUID } from "crypto";

export class Category {
    constructor(
        public readonly id: string,
        public title: string,
    ) {}

    static create(title: string): Category {
        if (!title || title.trim().length === 0) {
            throw new Error("Category title is required");
        }
        return new Category(randomUUID(), title.trim());
    }

    rename(newTitle: string): void {
        if (!newTitle || newTitle.trim().length === 0) {
            throw new Error("New category title is required");
        }
        this.title = newTitle.trim();
    }
}
