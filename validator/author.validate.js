const Joi = require("joi")

const authorValidation = (data) => {
    const schema = Joi.object({
        full_name: Joi.string().min(3).max(100).required(),
        date_of_birth: Joi.date().required(),
        date_of_death: Joi.date().allow(null),
        period: Joi.string().required(),
        creativity: Joi.string().min(25).max(5000).required(),
        bio: Joi.string().min(25).max(5000).required(),
        photo: Joi.string().required()
    })

    return schema.validate(data)
}

module.exports = authorValidation
