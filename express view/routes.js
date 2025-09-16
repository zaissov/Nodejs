const express = require("express");
const routes=express.Router();
const controllerAbout=require("./src/controller/controllerAbout")

routes.get("/",controllerAbout.PaginaIncial)

module.exports=routes;