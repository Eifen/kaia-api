const createUserSchema = {
    $id: 'createUserSchema',
    type: 'object',
    properties: {
        username: { type: 'string' },
        password: { type: 'string' },
    }
}

export default createUserSchema