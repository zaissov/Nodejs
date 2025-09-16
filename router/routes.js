const express = require("express");
const router = express.Router();

// Importa o controller
const homeController = require("./controllers/homeController");
const contatoController = require("./controllers/contatoController");

// Define a rota e chama a função (sem parênteses aqui, apenas referência)
router.get("/", homeController.paginaInicial);
router.post("/",homeController.trataPosts);

//contacto
router.get("/contacto",contatoController.paginaInicial);


module.exports = router;