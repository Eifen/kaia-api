import fastifyJwt from '@fastify/jwt'
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import fp from 'fastify-plugin'
import { ErrorMessages } from '../../utils/enums/errorMessage.js'

declare module 'fastify' {
    interface FastifyInstance {
        jwtAuth: (req: FastifyRequest, rep: FastifyReply) => Promise<void>
    }
}

const authPlugin = fp(async function (fastify: FastifyInstance, opts: any) {
    fastify.register(fastifyJwt, {
        secret: process.env['JWT_SECRET']!,
        sign: {
            expiresIn: '1h'
        }
    })

    fastify.decorate('jwtAuth', async function (req: FastifyRequest, rep: FastifyReply) {
        try {
            await req.jwtVerify()
        } catch (error) {
            return rep.status(401).send(ErrorMessages.INVALID_TOKEN)
        }
    })
})

export default authPlugin