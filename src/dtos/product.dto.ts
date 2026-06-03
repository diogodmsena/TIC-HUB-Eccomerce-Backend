import type { Product } from "../entities/product.entity.js";

export class ProductResponseDto {
    private constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly price: number,
        public readonly stock: number,
        public readonly categoryId: string
    ) {}

    static create(product: Product): ProductResponseDto {
        return new ProductResponseDto(
            product.id,
            product.name,
            product.price,
            product.stock,
            product.categoryId
        );
    }
}

export class ProductListDto {
    private constructor(
        public readonly data: ProductResponseDto[],
        public readonly total: number,
        public readonly page: number,
        public readonly size: number
    ) {}

    static create(products: Product[], total: number, page: number, size: number): ProductListDto {
        const data = products.map(ProductResponseDto.create);
        return new ProductListDto(data, total, page, size);
    }
}
