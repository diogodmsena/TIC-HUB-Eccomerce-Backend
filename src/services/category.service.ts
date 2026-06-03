import { Category } from "../entities/category.entity.js";
import { CategoryRepository } from "../repositories/category.repository.js";
import { AppError } from "../middlewares/error.middleware.js";

export class CategoryService {
    constructor(private readonly categoryRepository: CategoryRepository) {}

    async getAll(page: number, size: number) {
        return this.categoryRepository.getAllCategories(page, size);
    }

    async getById(id: string) {
        const category = await this.categoryRepository.getCategoryById(id);
        if (!category) {
            throw new AppError(404, "Category not found");
        }
        return category;
    }

    async create(title: string) {
        const newCategory = Category.create(title);
        return this.categoryRepository.createCategory(newCategory);
    }

    async update(id: string, newTitle: string) {
        const category = await this.getById(id);
        category.rename(newTitle);
        return this.categoryRepository.updateCategory(category);
    }

    async delete(id: string) {
        const category = await this.getById(id); // Ensures it exists
        const deleted = await this.categoryRepository.deleteCategory(id);
        if (!deleted) {
            throw new AppError(500, "Failed to delete category");
        }
    }
}
