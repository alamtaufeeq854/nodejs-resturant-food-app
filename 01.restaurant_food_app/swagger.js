const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Restaurant Food API",
      version: "1.0.0",
      description: "API documentation for Restaurant Food App",
    },
    servers: [
      {
        url: "http://localhost:8080", // My PORT
      },
    ],
  },
  apis: ["./routes/*.js"],
};

module.exports = swaggerJsdoc(options);
