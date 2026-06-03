import { z } from "zod";

export const categoryQueryPaginationSchema = z.object({
    page: z.coerce.number({
        invalid_type_error: "Page must be a number"
    }).int().positive({ message: "Page must be greater than 0" }).default(1),
    size: z.coerce.number({
        invalid_type_error: "Size must be a number"
    }).int().positive({ message: "Size must be greater than 0" }).default(10)
});

export const categoryParamsSchema = z.object({
    id: z.string().uuid({ message: "ID must be a valid UUID" })
});

export const createCategorySchema = z.object({
    title: z.string({
        required_error: "Title is required"
    }).min(3, { message: "Title must be at least 3 characters long" })
});

export const updateCategorySchema = z.object({
    title: z.string({
        required_error: "Title is required"
    }).min(3, { message: "Title must be at least 3 characters long" })
});
