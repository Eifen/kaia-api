import type { FastifyInstance } from "fastify"
import { AppDataSource } from "../../models/dataSource.js"
import { Users } from "../../models/entities/users.entity.js"
import UserService from "../../models/services/userService.js"
import createUserSchema from "../validations/users.schema.js"
import type ICreateUsers from "../../utils/interfaces/users.js"
import type IHttpResponse from "../../utils/interfaces/httpResponse.js"
import authFastify from "../validations/auth.validation.js"

const users = new UserService(new Users(), AppDataSource)
const userRoutes = async (fastify: FastifyInstance) => {
    fastify.addSchema(createUserSchema)

    fastify.post<{ Body: ICreateUsers, Reply: IHttpResponse<boolean> }>('/create', {
        schema: {
            body: { $ref: "createUserSchema" }
        },
        preHandler: authFastify
    }, async (req, rep) => {
        return users.create(req, rep)
    })

    fastify.post<{ Body: ICreateUsers, Reply: IHttpResponse<boolean> }>('/login', {
        schema: {
            body: { $ref: "createUserSchema" }
        },
        preHandler: authFastify
    }, async (req, rep) => {
        return users.login(req, rep)
    })
}

export default userRoutes