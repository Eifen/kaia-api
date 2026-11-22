const createProductSchema = {
    $id: 'createProductSchema',
    type: 'object',
    properties: {
        product_name: { type: 'string', minLength: 17 },
        product_description: { type: 'string', minLength: 17 },
        product_price: { type: 'number', multipleOf: 0.01 },
        product_image: { instanceof: 'Buffer' }
    }
}

export default createProductSchema