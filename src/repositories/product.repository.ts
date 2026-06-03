import type { Product } from "../entities/product.entity.js";

// In-memory mock database
const productsDB: Product[] = [];

export class ProductRepository {
    async createProduct(product: Product): Promise<Product> {
        productsDB.push(product);
        return product;
    }

    async getAllProducts(page: number, size: number): Promise<{ data: Product[]; total: number }> {
        const offset = (page - 1) * size;
        const data = productsDB.slice(offset, offset + size);
        return { data, total: productsDB.length };
    }

    async getProductById(id: string): Promise<Product | null> {
        const product = productsDB.find((p) => p.id === id);
        return product || null;
    }

    async updateProduct(product: Product): Promise<Product> {
        const index = productsDB.findIndex((p) => p.id === product.id);
        if (index !== -1) {
            productsDB[index] = product;
        }
        return product;
    }

    async deleteProduct(id: string): Promise<boolean> {
        const index = productsDB.findIndex((p) => p.id === id);
        if (index !== -1) {
            productsDB.splice(index, 1);
            return true;
        }
        return false;
    }
}
