import { z } from "zod";

export const productQueryPaginationSchema = z.object({
    page: z.coerce.number({
        invalid_type_error: "Page must be a number"
    }).int().positive({ message: "Page must be greater than 0" }).default(1),
    size: z.coerce.number({
        invalid_type_error: "Size must be a number"
    }).int().positive({ message: "Size must be greater than 0" }).default(10)
});

export const productParamsSchema = z.object({
    id: z.string().uuid({ message: "ID must be a valid UUID" })
});

export const createProductSchema = z.object({
    name: z.string({
        required_error: "Product name is required"
    }).min(3, { message: "Product name must be at least 3 characters long" }),
    price: z.number({
        required_error: "Price is required",
        invalid_type_error: "Price must be a number"
    }).positive({ message: "Price must be a positive number" }),
    stock: z.number({
        required_error: "Stock is required",
        invalid_type_error: "Stock must be a number"
    }).int().nonnegative({ message: "Stock cannot be negative" }),
    categoryId: z.string({
        required_error: "Category ID is required"
    }).uuid({ message: "Category ID must be a valid UUID" })
});

export const updateProductSchema = z.object({
    name: z.string().min(3, { message: "Product name must be at least 3 characters long" }).optional(),
    price: z.number().positive({ message: "Price must be a positive number" }).optional(),
    stock: z.number().int().nonnegative({ message: "Stock cannot be negative" }).optional(),
    categoryId: z.string().uuid({ message: "Category ID must be a valid UUID" }).optional()
});
