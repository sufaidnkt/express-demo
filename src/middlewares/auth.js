const HttpError = require ('../errors/HttpError')

function auth(req, res, next){
    if (req.session && req.session.userId){
        console.log("Authenticated user with ID:", req.session.userId);
        return next();
    } 
    return next (new HttpError(401, "Unauthorized"));
}

module.exports = auth;