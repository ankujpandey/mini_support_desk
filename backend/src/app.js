const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const ticketRoutes = require('./routes/ticket.routes');
const commentRoutes = require('./routes/comment.routes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const { ZodError } = require('zod');


if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}

const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map(origin => origin.trim())
    : [];

const app = express();

app.use(helmet());
app.use(morgan('dev'));

// basic request logging
app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.originalUrl}`);
    next();
});

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like curl or mobile apps and postman)
        if (!origin) return callback(null, true);

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        } else {
            return callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['*']
}));

app.use(express.json());

// Swagger route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Route for the app.
app.use('/tickets', ticketRoutes);
app.use('/tickets', commentRoutes);


// To check whether server is running or not.
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        service: 'Payment Gateway Service',
    });
});

// TO seed on rendor
app.get('/_seed', async (req, res) => {
    try {
        await require('../prisma/seed/seed');
        res.send('Seed completed');
    } catch (err) {
        console.error(err);
        res.status(500).send('Seed failed');
    }
});

// For Not existing Routs return response.
app.use('/{*any}', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        message: `${req.method} ${req.originalUrl} not found`,
    });
});

 // Error handler.
app.use((err, req, res, next) => {
    console.error(err.stack);

    if (err instanceof ZodError) {
        console.log("in error handler------------", err.issues);
        return res.status(400).json({
            message: 'Validation failed',
            errors: err.issues
        });
    }

    res.status(500).json({
        success: false,
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
    });
});


module.exports = app;
