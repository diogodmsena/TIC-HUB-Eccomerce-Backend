import { randomUUID } from "crypto";

export class Product {
    constructor(
        public readonly id: string,
        public name: string,
        public price: number,
        public stock: number,
        public categoryId: string
    ) {}

    static create(name: string, price: number, stock: number, categoryId: string): Product {
        if (!name || name.trim().length === 0) {
            throw new Error("Product name is required");
        }
        if (price <= 0) {
            throw new Error("Product price must be greater than zero");
        }
        if (stock < 0) {
            throw new Error("Product stock cannot be negative");
        }
        if (!categoryId) {
            throw new Error("Category ID is required");
        }

        return new Product(randomUUID(), name.trim(), price, stock, categoryId);
    }
}
