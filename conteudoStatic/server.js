const express=require("express")
const path=require("path")
const app =express()
const PORT=3000
const routes=require("./routes");
app.use(express.static(path.resolve(__dirname,"public")));
app.set("view engine","ejs")
app.set("views",path.resolve(__dirname,"src",'views'))
app.use(routes);
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})
