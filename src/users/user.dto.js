const Joi = require('joi');
const HttpError = require('../errors/HttpError')


// for registration

const createUserSchema = Joi.object({
    name : Joi.string().trim().min(3).required(),
    email : Joi.string().email().required(),
    password : Joi.string().min(6).required()
})

const loginSchema = Joi.object({
    email : Joi.string().email().required(),
    password : Joi.string().min(6).required()
})

function validateRegistration(body){
    const {error, value} = createUserSchema.validate(body, {abortEarly:false})
    if (error){
        throw new HttpError(400, error.details.map (d => d.message) .join(", "));
    }
    return value
}

function validateLogin(body){
    console.log("Validating login data:", body);
    const {error, value} = loginSchema.validate(body, {abortEarly:false})
    
    if (error) {
        throw new HttpError(400, error.details.map(d => d.message).join(', '));

    }
    return value;
}

module.exports  = {
    validateRegistration,
    validateLogin
}