import { Types } from "mongoose";

interface SearchQueries{
    $regex: string | RegExp;
    $options?: string;
}


export interface FilterQueries{
    $or?: Array<{
        title?: SearchQueries;
        model?: SearchQueries;
        }>;
    category?: {
        $in: (string | Types.ObjectId)[];
    };
    minPrice?: {
        $gte: number;
        $lte: number;
    } 

} 