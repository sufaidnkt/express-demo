const express = require('express');
const session = require('express-session')
const cors = require('cors')
const swaggerUi = require('swagger-ui-express');



const logger = require('./middlewares/logger');
const responseLogger = require('./middlewares/responseLogger')

const errorHandler = require('./errors/errorHandler');
const swaggerDocument = require('./config/swagger');
const userRoutes = require('./users/user.routes');

const app = express();

app.use(express.json());
app.use(cors({
    origin : true,
    credentials : true
}));

app.use(logger);

app.use(responseLogger);

app.use(session({
    secret : 'your-secret-key',
    resave : false,
    saveUninitialized : true,
    cookie : { httpOnly : true , maxAge : 1000 * 60 * 60  }

}));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/users', userRoutes);

app.get('/', (req, res) => {
    res.json({
        message : "Welcome to the Express Demo API"
    });
});
app.use(errorHandler);

module.exports = app;