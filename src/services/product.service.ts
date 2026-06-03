import { Product } from "../entities/product.entity.js";
import { ProductRepository } from "../repositories/product.repository.js";
import { CategoryRepository } from "../repositories/category.repository.js";
import { AppError } from "../middlewares/error.middleware.js";

export class ProductService {
    constructor(
        private readonly productRepository: ProductRepository,
        private readonly categoryRepository: CategoryRepository
    ) {}

    async getAll(page: number, size: number) {
        return this.productRepository.getAllProducts(page, size);
    }

    async getById(id: string) {
        const product = await this.productRepository.getProductById(id);
        if (!product) {
            throw new AppError(404, "Product not found");
        }
        return product;
    }

    async create(name: string, price: number, stock: number, categoryId: string) {
        const categoryExists = await this.categoryRepository.getCategoryById(categoryId);
        if (!categoryExists) {
            throw new AppError(400, "Invalid categoryId: Category does not exist");
        }

        const newProduct = Product.create(name, price, stock, categoryId);
        return this.productRepository.createProduct(newProduct);
    }

    async update(id: string, name?: string, price?: number, stock?: number, categoryId?: string) {
        const product = await this.getById(id);

        if (categoryId && categoryId !== product.categoryId) {
            const categoryExists = await this.categoryRepository.getCategoryById(categoryId);
            if (!categoryExists) {
                throw new AppError(400, "Invalid categoryId: Category does not exist");
            }
            product.categoryId = categoryId;
        }

        if (name !== undefined) product.name = name;
        if (price !== undefined) product.price = price;
        if (stock !== undefined) product.stock = stock;

        return this.productRepository.updateProduct(product);
    }

    async delete(id: string) {
        const product = await this.getById(id); // Ensures it exists
        const deleted = await this.productRepository.deleteProduct(id);
        if (!deleted) {
            throw new AppError(500, "Failed to delete product");
        }
    }
}
