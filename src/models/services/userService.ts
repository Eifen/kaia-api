import type { DataSource } from "typeorm";
import { Users } from "../entities/users.entity.js";
import crypto from "node:crypto"
import dotenv from 'dotenv'
import type ICreateUsers from "../../utils/interfaces/users.js";
import type { FastifyReply, FastifyRequest } from "fastify";
import type IHttpResponse from "../../utils/interfaces/httpResponse.js";
import CryptoUsers from "../../utils/cryptoUsers.js";
import { InfoMessages } from "../../utils/enums/infoMessage.js";
import type { ILogin } from "../../utils/interfaces/users.js";
import { ErrorMessages } from "../../utils/enums/errorMessage.js";

dotenv.config()

export default class UserService {
    constructor(private usersEntity: Users, private database: DataSource) { }

    async create(req: FastifyRequest<{ Body: ICreateUsers }>, rep: FastifyReply<{ Reply: IHttpResponse<boolean> }>) {
        try {
            const user = await this.database.getRepository(Users).findOne({
                where: { "user_name": req.body.username }
            })
            if (user) throw new Error(ErrorMessages.USER_EXIST)
            this.usersEntity.user_name = req.body.username
            this.usersEntity.user_password = CryptoUsers.encrypt(req.body.password)
            await this.database.manager.save(this.usersEntity)
            return rep.send({ body: true, message: InfoMessages.USERS })
        } catch (error) {
            return rep.code(401).send({ message: (error as Error).message })
        }
    }

    async login(req: FastifyRequest<{ Body: ILogin }>, rep: FastifyReply<{ Reply: IHttpResponse<boolean> }>) {
        try {
            const user = await this.database.getRepository(Users).findOne({
                where: { 'user_name': req.body.username }
            })
            //Si no existe devolvemos
            if (!user) throw new Error(ErrorMessages.NO_ADMIN)
            //Si existe, desencriptado el password
            const decrypt = CryptoUsers.descrypt(user.user_password)
            //Validamos el password
            if (!decrypt || req.body.password !== decrypt) throw new Error(ErrorMessages.NO_ADMIN)
            return rep.send({ body: true, message: InfoMessages.LOGIN })
        } catch (error) {
            return rep.code(401).send({ body: false, message: (error as Error).message })
        }
    }
}