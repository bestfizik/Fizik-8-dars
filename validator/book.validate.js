const Joi = require("joi")

const bookValidation = (data) => {
    const schema = Joi.object({
        title: Joi.string().min(3).max(200).required(),
        pages: Joi.number().min(1).required(),
        year: Joi.number().min(0).required(),
        price: Joi.number().min(0).required(),
        author: Joi.string().required(),
        description: Joi.string().min(10).max(5000).required(),
        cover: Joi.string().allow(null)
    })

    return schema.validate(data)
}

module.exports = bookValidation
