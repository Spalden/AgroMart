import * as z from "zod"

const categoryEnum = ["VEGETABLE"]
const productSchema = z.object({
    name: z.string(), 
    image: z.string(),
    description :z.string(), 
    price :z.string(),
    stock :z.string(), 
    farmerId: z.string(), 
    category:z.enum(categoryEnum)
});