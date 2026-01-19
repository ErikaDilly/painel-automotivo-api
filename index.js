const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const painelRoutes = require("./painel/painel.routes");

const app = express();
app.use(express.json());

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas
app.use("/painel", painelRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚗 API rodando em http://localhost:${PORT}`);
  console.log(`📘 Swagger em http://localhost:${PORT}/api-docs`);
});
