const Joi = require("joi");

const validateTodo =(req, res, next) => {
    const schema = Joi.object({
        task: Joi.string().min(3).max(100).required(),  //Rules: 3-100 chars
        completed: Joi.boolean().default(false)         // Optional bool
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    next(); //Valid - Proceed
};

module.exports = validateTodo;