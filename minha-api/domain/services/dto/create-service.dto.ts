export class CreateSaleItemDto {
  product_id: number;
  quantity: number;
  unit_price: number;
}

export class CreateServiceDto {
  user_id: number;
  items: CreateSaleItemDto[];
  total_quantity: number;
  total_price: number;
}
