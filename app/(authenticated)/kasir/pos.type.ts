import { Product } from "../../_types/tokoku/product.type";

export type CartItem = {
  product: Product;
  qty: number;
  discount: number;
};
