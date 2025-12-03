const {validateRegistration, validateLogin} = require('./user.dto') //validateLogin
const UserService = require('./user.service')
const HttpError = require('../errors/HttpError')

class userController {
    constructor(){
        this.userService = new UserService();
        this.register = this.register.bind(this);
        this.login = this.login.bind(this);
        
    }
    register = async (req, res, next) => {
        try {
            const data = validateRegistration(req.body);
            const newUser = await this.userService.createUser(data);
            res.status(201).json({
                success: true,
                message: "User registered successfully",
                data: newUser
            });
        } catch (err) {
            next(err);
        }
    }
    login = async (req, res, next) => {
        try {
            const data = validateLogin(req.body);
            console.log("Login data validated:123", data);
            const user = await this.userService.loginUser(data);
            console.log("User logged in:", user);
            if (req.session) {
                req.session.userId = user.id;
            }
            res.status(200).json({
                success: true,
                message: "User logged in successfully",
                data: user
            });
        } catch (err) {
            next(err);
        }
    }

    profile = async (req, res, next) => {
        try {
            if (!req.session || !req.session.userId) {
                throw new HttpError(401, "Unauthorized");
            }
            const userId = req.session.userId;
            const user = await this.userService.getUserById(userId);
            console.log("Fetched user profile:", user);
            res.status(200).json({
                success: true,
                message: "User profile fetched successfully",
                data: user
            });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = userController