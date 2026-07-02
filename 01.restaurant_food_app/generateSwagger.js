const fs = require("fs");
const swaggerSpec = require("./swagger");

fs.writeFileSync("openapi.json", JSON.stringify(swaggerSpec, null, 2));

console.log(" openapi.json generated successfully!");
