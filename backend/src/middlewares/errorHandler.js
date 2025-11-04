import config from "../config/config.js";

const NODE_ENV = config.NODE_ENV;

export default function errorHandler(err,req,res,next){
    if( res.headerSent){
        return next(err)
    }

    const statusCode = err.statusCode || 500;

    console.error(err);

    const responsePayload = {
        message:err.message || 'internal server error',
    }

    if( NODE_ENV === 'development'){
        responsePayload.stack = err.stack;
    }

    res.status(statusCode).json(responsePayload)
}