const Joi = require('joi');

const signupValidation = (req, res, next) => {
    // Define the schema with conditional requirements
    const schema = Joi.object({
        name: Joi.string().min(3).max(30).required(),
        email: Joi.string().email().required(),
        role: Joi.string().valid('student', 'teacher').required(),
        password: Joi.string().min(4).max(50).required(),
        batch: Joi.string().when('role', {
            is: 'student',
            then: Joi.required(),
            otherwise: Joi.optional(),
        }),
        course: Joi.string().when('role', {
            is: 'student',
            then: Joi.required(),
            otherwise: Joi.optional(),
        }),
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: "Bad request", error });
    }
    next();
};

const loginValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        role: Joi.string().valid('student', 'teacher').required(),
        password: Joi.string().min(4).max(50).required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: "Bad request", error });
    }
    next();
};

module.exports = {
    signupValidation,
    loginValidation
};
