import type { FastifyReply, FastifyRequest } from "fastify"
import { ErrorMessages } from "../../utils/enums/errorMessage.js"

const authFastify = async (req: FastifyRequest, rep: FastifyReply) => {
    const apyKey = req.headers['x-api-key']
    if (apyKey !== process.env.API_KEY && typeof apyKey !== 'undefined') return rep.code(401).send({ message: ErrorMessages.INVALID_TOKEN })
    else if (typeof apyKey === 'undefined') return rep.code(401).send({ message: ErrorMessages.EMPTY_HEADER })
}

export default authFastify