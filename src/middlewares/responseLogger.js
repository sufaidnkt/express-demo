// interceptor

function responseLogger(req, res, next) {
    const originalJson = res.json;
    res.json = function (body){
        console.log(`[RES] ${req.method} ${req.originalUrl} ->`, body);
        return originalJson.call(this,body)
    };
    next();
}

module.exports = responseLogger;