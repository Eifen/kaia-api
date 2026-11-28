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
        onRequest: [fastify.jwtAuth]
    }, async (req, rep) => {
        return users.create(req, rep)
    })

    fastify.post<{ Body: ICreateUsers, Reply: IHttpResponse<string> }>('/login', {
        schema: {
            body: { $ref: "createUserSchema" }
        },
        preHandler: authFastify
    }, async (req, rep) => {
        const login = await users.login(req, rep)
        if (login.body === 401) return rep.code(401).send({ body: '', message: login.message });
        const token = fastify.jwt.sign({ username: req.body.username })

        // rep.setCookie('token', token, {
        //     httpOnly: true,
        //     sameSite: 'lax',
        //     path: '/',
        //     maxAge: 60 * 60
        // }) Usar en otra ocasion

        return rep.send({ body: token, message: login.message })
    })
}

export default userRoutes