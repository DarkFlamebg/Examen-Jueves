export interface Categoria {
  id: number;
  name: string;
  active: boolean;
}

export interface Producto {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_path: string | null;
  active: boolean;
}
