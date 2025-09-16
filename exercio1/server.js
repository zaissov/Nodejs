const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const router = require("./routes");

const app = express();
const PORT = 3000;

// Middleware
app.use(expressLayouts);
app.use(express.urlencoded({ extended: true })); // para formulários
app.use(express.json()); // para JSON
app.use(express.static(path.join(__dirname, "public"))); // arquivos estáticos

// View engine
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("layout", "layout"); // arquivo layout.ejs

// Rotas
app.use(router);

// Servidor
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});