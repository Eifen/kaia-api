export default interface IHttpResponse<T> {
    body?: T
    message: string
}