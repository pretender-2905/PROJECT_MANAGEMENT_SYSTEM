import { Schema } from "mongoose";
import sendResponse from "../helpers/sendResponse.js";
import Joi from 'joi';


const joiWordCountValidator = (maxWords) => {
    return (value, helpers) => {
        const words = value.trim().split(/\s+/).length;
        if (words > maxWords) {
            return helpers.message(`Bio Words cannot exceed more than ${maxWords} words.`);
        }
        return value;
    };

}

//validateuser middleware
export const validateUser = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
        bio: Joi.string().custom(joiWordCountValidator(200), 'Word count validation.')
    });

    const { error } = schema.validate(req.body)
    if (error) return sendResponse(res, 422, null, true, `${error.details[0].message}`)
        next();
}



