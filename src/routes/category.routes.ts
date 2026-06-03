import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.js";
import { CategoryService } from "../services/category.service.js";
import { CategoryRepository } from "../repositories/category.repository.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const categoryRouter = Router();

// Injeção de dependências
const categoryRepository = new CategoryRepository();
const categoryService = new CategoryService(categoryRepository);
const categoryController = new CategoryController(categoryService);

// Rotas públicas (GET)
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);

// Rotas protegidas (POST, PUT, DELETE) - exigem autenticação e autorização de admin
categoryRouter.post("/", authMiddleware, authorize("admin"), categoryController.createCategory);
categoryRouter.put("/:id", authMiddleware, authorize("admin"), categoryController.updateCategory);
categoryRouter.delete("/:id", authMiddleware, authorize("admin"), categoryController.deleteCategory);

export default categoryRouter;
export { categoryRepository }; // Para reuso na injeção do Product
