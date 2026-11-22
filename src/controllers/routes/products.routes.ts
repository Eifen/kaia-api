import type { FastifyInstance } from "fastify";
import { AppDataSource } from "../../models/dataSource.js";
import { Products } from "../../models/entities/products.entity.js";
import ProductService from "../../models/services/productService.js";
import createProductSchema from "../validations/products.schema.js";

const products = new ProductService(new Products(), AppDataSource)
const productRoutes = async (fastify: FastifyInstance) => {
    fastify.addSchema(createProductSchema)

    fastify.get('/products', async (req, rep) => {
        return products.get(rep)
    })
}

export default productRoutes