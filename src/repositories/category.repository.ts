import type { Category } from "../entities/category.entity.js";

// In-memory mock database
const categoriesDB: Category[] = [];

export class CategoryRepository {
    async createCategory(category: Category): Promise<Category> {
        categoriesDB.push(category);
        return category;
    }

    async getAllCategories(page: number, size: number): Promise<{ data: Category[]; total: number }> {
        const offset = (page - 1) * size;
        const data = categoriesDB.slice(offset, offset + size);
        return { data, total: categoriesDB.length };
    }

    async getCategoryById(id: string): Promise<Category | null> {
        const category = categoriesDB.find((c) => c.id === id);
        return category || null;
    }

    async updateCategory(category: Category): Promise<Category> {
        const index = categoriesDB.findIndex((c) => c.id === category.id);
        if (index !== -1) {
            categoriesDB[index] = category;
        }
        return category;
    }

    async deleteCategory(id: string): Promise<boolean> {
        const index = categoriesDB.findIndex((c) => c.id === id);
        if (index !== -1) {
            categoriesDB.splice(index, 1);
            return true;
        }
        return false;
    }
}
