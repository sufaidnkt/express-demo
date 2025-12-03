const HttpError = require('./HttpError')


function errorHandler(err, req, res, next){
    console.error('Error', err.message);

    const status = err instanceof HttpError ? err.statusCode : 500;
    res.status(status).json({
        success : false,
        statusCode : status,
        message : err.message || "Internal Server Error",
        path : req.originalUrl,
        timeStamp : new Date ().toISOString()
    });


    //   const status = err instanceof HttpError ? err.statusCode : 500;


}

module.exports = errorHandler