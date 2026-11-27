export enum ErrorMessages {
    INVALID_TOKEN = "El header no corresponde o no esta definido",
    EMPTY_HEADER = "El header se encuentra vacio",
    USER_EXIST = "Este usuario ya existe",
    SERVER_ERROR = "Error en el servidor",
    KEY_ERROR = "Key secret debe ser un valor hexadecimal de 32 bytes",
    ENCRYPTED_ERROR = "El encrypt no es correcto",
    NO_ADMIN = "Usuario o contraseña incorrecta",
}