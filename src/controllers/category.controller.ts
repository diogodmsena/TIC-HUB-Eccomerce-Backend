import type { Request, Response, NextFunction } from "express";
import type { CategoryService } from "../services/category.service.js";
import {
    categoryQueryPaginationSchema,
    categoryParamsSchema,
    createCategorySchema,
    updateCategorySchema
} from "../schemas/category.schema.js";
import { CategoryResponseDto } from "../dtos/category.dto.js";

export class CategoryController {
    constructor(private readonly categoryService: CategoryService) {}

    getAllCategories = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const query = categoryQueryPaginationSchema.parse(req.query);
            const result = await this.categoryService.getAll(query.page, query.size);
            
            // "data, total, page, size soltos" - Conforme solicitado
            const data = result.data.map(CategoryResponseDto.create);
            res.json({
                data,
                total: result.total,
                page: query.page,
                size: query.size
            });
        } catch (error) {
            next(error);
        }
    };

    getCategoryById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const params = categoryParamsSchema.parse(req.params);
            const category = await this.categoryService.getById(params.id);
            res.json(CategoryResponseDto.create(category));
        } catch (error) {
            next(error);
        }
    };

    createCategory = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const body = createCategorySchema.parse(req.body);
            const newCategory = await this.categoryService.create(body.title);
            res.status(201).json(CategoryResponseDto.create(newCategory));
        } catch (error) {
            next(error);
        }
    };

    updateCategory = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const params = categoryParamsSchema.parse(req.params);
            const body = updateCategorySchema.parse(req.body);
            const updatedCategory = await this.categoryService.update(params.id, body.title);
            res.json(CategoryResponseDto.create(updatedCategory));
        } catch (error) {
            next(error);
        }
    };

    deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const params = categoryParamsSchema.parse(req.params);
            await this.categoryService.delete(params.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    };
}
