const HttpError = require('../errors/HttpError');
const bcrypt = require('bcrypt');

class UserService {
    constructor() {
        this.users = [];
        this.currentId = 1;
    }
    
    createUser({ name, email, password }) {
        // check exit or not
        const exist = this.users.find(u => u.email === email);
        if (exist) {
            throw new HttpError(400, 'User already exists with this email');
        }
        const newUser = {
            id : this.currentId++,
            name,
            email,
            password : bcrypt.hashSync(password, 10)
        };
        this.users.push(newUser);
        return ({id: newUser.id, name: newUser.name, email: newUser.email});
    }

    loginUser({ email, password }) {
        const user = this.users.find(u => u.email === email);
        if (!user) {
            throw new HttpError(400, 'Invalid email or password');
        }
        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if (!isPasswordValid) {
            throw new HttpError(400, 'Invalid email or password');
        }
        return ({id: user.id, name: user.name, email: user.email});
    }
    getUserById(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            throw new HttpError(404, 'User not found');
        }
        return ({id: user.id, name: user.name, email: user.email});
    }
}

module.exports = UserService;