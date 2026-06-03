import { Router } from "express";
import { ProductController } from "../controllers/product.controller.js";
import { ProductService } from "../services/product.service.js";
import { ProductRepository } from "../repositories/product.repository.js";
import { categoryRepository } from "./category.routes.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const productRouter = Router();

// Injeção de dependências
const productRepository = new ProductRepository();
const productService = new ProductService(productRepository, categoryRepository);
const productController = new ProductController(productService);

// Rotas públicas (GET)
productRouter.get("/", productController.getAllProducts);
productRouter.get("/:id", productController.getProductById);

// Rotas protegidas (POST, PUT, DELETE) - exigem autenticação e autorização de admin
productRouter.post("/", authMiddleware, authorize("admin"), productController.createProduct);
productRouter.put("/:id", authMiddleware, authorize("admin"), productController.updateProduct);
productRouter.delete("/:id", authMiddleware, authorize("admin"), productController.deleteProduct);

export default productRouter;
