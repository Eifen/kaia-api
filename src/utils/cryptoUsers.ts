import dotenv from 'dotenv'
import crypto from 'node:crypto'
import { ErrorMessages } from './enums/errorMessage.js';

dotenv.config()

export default class CryptoUsers {
    private static algorithm: string = 'aes-256-gcm';

    private static getKey() {
        const hex = process.env['ENCRYPT_KEY']
        if (!hex || hex.length !== 64) throw new Error(ErrorMessages.KEY_ERROR)
        return Buffer.from(hex, 'hex')
    }

    /**
     * Encripta un dato
     * @param payload Texto a encriptar
     * @returns Texto encriptado
     */
    static encrypt(payload: string) {
        const iv = crypto.randomBytes(12)
        const cipher = crypto.createCipheriv(this.algorithm, this.getKey(), iv) as crypto.CipherGCM
        let encypted = cipher.update(payload, 'utf-8', 'hex')
        encypted += cipher.final('hex')

        const authTag = cipher.getAuthTag().toString('hex')
        return `${iv.toString('hex')}:${authTag}:${encypted}`
    }

    /**
     * Desencripta un encriptado
     * @param payload Texto encriptado a desencriptar
     */
    static descrypt(payload: string) {
        try {
            const split = payload.split(":")
            if (split.length !== 3) throw new Error(ErrorMessages.ENCRYPTED_ERROR)
            const [ivHex, authTagHex, encryptedHex] = split
            if (!ivHex || !authTagHex || !encryptedHex) throw new Error(ErrorMessages.ENCRYPTED_ERROR)
            const decipher = crypto.createDecipheriv(this.algorithm, this.getKey(), Buffer.from(ivHex, 'hex')) as crypto.DecipherGCM
            decipher.setAuthTag(Buffer.from(authTagHex, 'hex'))
            let decrypted = decipher.update(encryptedHex, 'hex', 'utf-8')
            decrypted += decipher.final('utf-8')
            return decrypted
        } catch (error) {
            console.error(error)
            return null
        }
    }
}