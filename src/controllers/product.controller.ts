import type { Request, Response, NextFunction } from "express";
import type { ProductService } from "../services/product.service.js";
import {
    productQueryPaginationSchema,
    productParamsSchema,
    createProductSchema,
    updateProductSchema
} from "../schemas/product.schema.js";
import { ProductListDto, ProductResponseDto } from "../dtos/product.dto.js";

export class ProductController {
    constructor(private readonly productService: ProductService) {}

    getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const query = productQueryPaginationSchema.parse(req.query);
            const result = await this.productService.getAll(query.page, query.size);
            
            // "data, total, page, size soltos" ou via DTO conforme solicitado
            const response = ProductListDto.create(result.data, result.total, query.page, query.size);
            res.json(response);
        } catch (error) {
            next(error);
        }
    };

    getProductById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const params = productParamsSchema.parse(req.params);
            const product = await this.productService.getById(params.id);
            res.json(ProductResponseDto.create(product));
        } catch (error) {
            next(error);
        }
    };

    createProduct = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const body = createProductSchema.parse(req.body);
            const newProduct = await this.productService.create(
                body.name,
                body.price,
                body.stock,
                body.categoryId
            );
            res.status(201).json(ProductResponseDto.create(newProduct));
        } catch (error) {
            next(error);
        }
    };

    updateProduct = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const params = productParamsSchema.parse(req.params);
            const body = updateProductSchema.parse(req.body);
            const updatedProduct = await this.productService.update(
                params.id,
                body.name,
                body.price,
                body.stock,
                body.categoryId
            );
            res.json(ProductResponseDto.create(updatedProduct));
        } catch (error) {
            next(error);
        }
    };

    deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const params = productParamsSchema.parse(req.params);
            await this.productService.delete(params.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    };
}
