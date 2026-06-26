
interface ParentCategory {
    name: string;
    slug: string;
}

export interface CategoryT{
    _id: string;
    name: string;
    slug: string;
    parentCategory: ParentCategory | null;
    path: string[];
    createdAt: string;
    updatedAt: string;
}

export type CategoriesResponse = {
  success: boolean;
  categories: CategoryT[];
};