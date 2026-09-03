import { Product } from "../../products/entities/product.entity";
import { User } from "../../users/entities/user.entity";

export class SaleItem {
    product_id: Product["id"];
    quantity: number;
    unit_price: number;
}

export class Service {
    readonly id: number;
    user_id: User["id"];
    items: SaleItem[];
    total_quantity: number;
    total_price: number;
    createdAt: Date;
}
