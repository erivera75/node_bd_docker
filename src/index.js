const express = require("express")
require("dotenv").config();
const router = require("./router");

const User = require("./models/user");
const Producto = require("./models/productos");
const Cliente = require("./models/clientes");

// inicializando una app de express
const app = express();

// Datos en formato json
app.use(express.json());

// Crear variables
const port = process.env.PORT || 3000;

app.get("/", function(req, res){
    return res.json({mensaje: "Saludos dede mi App de Node integrando clientes"});
});

app.use("/api", router)

app.listen(port, function(){
    console.log("Servidor funcionando en 3000 (última modificación)");
})