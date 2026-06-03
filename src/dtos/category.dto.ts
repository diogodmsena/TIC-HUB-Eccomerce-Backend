import type { Category } from "../entities/category.entity.js";

export class CategoryResponseDto {
    private constructor(
        public readonly id: string,
        public readonly title: string
    ) {}

    static create(category: Category): CategoryResponseDto {
        return new CategoryResponseDto(category.id, category.title);
    }
}
