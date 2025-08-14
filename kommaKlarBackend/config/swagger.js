const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");



const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "KommaKlar",
            version: "1.0.0",
            description: "Documentation of kommaKlar-API",
        },
        servers: [
            {
                url: "https://localhost:3000",
            },
        ],
    },
    // path for API routes
    apis: ["../app/routes/*.js"],
}

exports.swaggerDocs = swaggerJsdoc(swaggerOptions);
exports.swaggerUI = swaggerUi;


