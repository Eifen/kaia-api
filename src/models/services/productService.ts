import type { FastifyReply } from "fastify";
import { Products } from "../entities/products.entity.js";
import type IHttpResponse from "../../utils/interfaces/httpResponse.js";
import type { DataSource } from "typeorm";
import { ErrorMessages } from "../../utils/enums/errorMessage.js";
import { InfoMessages } from "../../utils/enums/infoMessage.js";
import type IProducts from "../../utils/interfaces/products.js";

export default class ProductService {
    constructor(private productsEntity: Products, private dataBase: DataSource) { }

    async get(rep: FastifyReply<{ Reply: IHttpResponse<IProducts | IProducts[]> }>) {
        try {
            const products = await this.dataBase.getRepository(Products).find()
            const formatProducts = products.map((product) => {
                return {
                    ...product,
                    product_image: product.product_image ? `data:image/jpeg;base64,${product.product_image.toString('base64')}` : null
                }
            })
            return rep.send({ body: formatProducts, message: InfoMessages.PRODUCTS_TABLE })
        } catch (error) {
            return rep.status(500).send({ message: ErrorMessages.SERVER_ERROR })
        }
    }
}