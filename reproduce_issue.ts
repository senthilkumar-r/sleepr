import * as Joi from 'joi';

const schema = Joi.object({
    MONGODB_URI: Joi.string().required(), // Corrected schema
});

const config = {
    MONGODB_URI: 'mongodb://localhost:27017/test',
};

try {
    const { error, value } = schema.validate(config);
    if (error) {
        console.error('Validation error:', error);
    } else {
        console.log('Validation successful:', value);
    }
} catch (e) {
    console.error('Runtime error during validation:', e);
}
