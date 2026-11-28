import fastify from "fastify";
import postgres from '@fastify/postgres'
import cors from '@fastify/cors'
import { AppDataSource } from "./models/dataSource.js";
import ajvKeywords from "ajv-keywords";
import dotenv from 'dotenv'
import multipart from '@fastify/multipart'
import productRoutes from "./controllers/routes/products.routes.js";
import userRoutes from "./controllers/routes/users.routes.js";
import fastifyJwt from "@fastify/jwt";
import authPlugin from './controllers/validations/authPlugin.validation.js'
import fastifyCookie from "@fastify/cookie";

dotenv.config()

//Resolvemos exportacion
const keywordsPlugin = (ajvKeywords as unknown as { default?: any }).default ?? ajvKeywords;

export const config = fastify({
    logger: false, //Referencia al sistema de registro, mensajes de . Colocar en false
    ajv: {
        plugins: [[keywordsPlugin, ['instanceof']]]
    }
})
const port = process.env.PORT || '5000'
const database = process.env['DATABASE_URL'] || ''

//Postgresss register
config.register(postgres, {
    connectionString: database
})

//Registramos el multipart
config.register(multipart, {
    attachFieldsToBody: 'keyValues',
    limits: {
        fileSize: 10 * 1024 * 1024, //10 MB maximo de imagen
        files: 1
    }
})

//Registramos el jwt
config.register(authPlugin)

//Registramos las cookies
// config.register(fastifyCookie, {
//     secret: process.env['COOKIE_SECRET']!,
//     hook: "onRequest",
//     parseOptions: {}
// })

//Cors y rutas
config.register(cors, {})
config.register(productRoutes, { prefix: '/api-kaia/products' })
config.register(userRoutes, { prefix: '/api-kaia/users' })

//Connect DATABASE
async function databaseConnect() {
    try {
        await AppDataSource.initialize()
    } catch (error) {
        console.error(error)
    }
}

//Escucha del servidor
config.listen({ port: Number(port), host: '0.0.0.0' }, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(0)
    }
    databaseConnect()
    console.info(`API Connected.`)
})