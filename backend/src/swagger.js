const swaggerJSDoc = require('swagger-jsdoc');
require('dotenv').config();

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:4000';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Mini Support Desk API',
            version: '1.0.0',
            description: 'API documentation for Mini Support Desk'
        },
        servers: [
            {
                url: API_BASE_URL,
                description: 'Current environment server'
            }
        ]
    },
  apis: ['./src/routes/*.js'] // yahin se docs read honge
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
