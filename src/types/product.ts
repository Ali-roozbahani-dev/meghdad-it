import { Id } from "./id";

export type ProductImage = {
  id: string;
  url: string;
  _id: Id;
};

export type NewProductImage = {
  id: string;
  file: File;  
};

export type ProductColor = {
  colorName: string;
  hex: string;
  stock: number;
  price: number;
  _id: string;
};

export type SpecificationItem = {
  key: string;
  value: string;
  _id: Id;
};

export type SpecificationSection = {
  title: string;
  items: SpecificationItem[];
  _id: Id;
};

export interface ProductCategory{ 
    _id: string;  
    name: string;
    slug: string;    
    path: string[];    
}

export type ProductT = {
  _id: string;
  title: string;
  model: string;
  minPrice: number;
  category: ProductCategory;
  images: ProductImage[];
  colors: ProductColor[];
  review: string;
  fullSpecifications: SpecificationSection[];
  createdAt: string;
  updatedAt: string;  
};

export interface ProductCategoryClient extends Omit<ProductCategory,"path">{       
    path: {
      _id: string;
      name: string;
    }[];    
} 

export type ProductClientT = Omit<ProductT, "category"> & {
  category: ProductCategoryClient;   
}


export type ProductResponse = {
  product: ProductT;
};

export type AdminProductList = {
  success: boolean;
  products: ProductClientT[];
  pagination: {
    page: number;
    limit: number;
    totalProducts: number;
    totalPages: number;
  }
}