const express=require("express");
const routes=express.Router();
const homeController=require("./src/controller/homeController");
const contactController=require("./src/controller/contactController")
const aboutControler= require("./src/controller/aboutController")
const serviceController=require("./src/controller/serviceController")

routes.get("/",homeController.home)
routes.get("/about",aboutControler.about)
routes.get("/contact",contactController.contact)
routes.get("/service",serviceController.service)

module.exports=routes