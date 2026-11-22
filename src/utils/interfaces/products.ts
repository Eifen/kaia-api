export default interface IProducts {
    readonly product_id: string,
    product_name: string,
    product_price: bigint,
    product_image: string | null,
    product_description: string
}