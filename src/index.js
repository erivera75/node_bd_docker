const express = require("express")
const User = require("./models/user");
const Producto = require("./models/productos");
const Cliente = require("./models/clientes");

// inicializando una app de express
const app = express();

app.get("/", function(req, res){
    return res.json({mensaje: "Saludos dede mi App de Node integrando clientes"});
});

app.listen(3000, function(){
    console.log("Servidor funcionando en 3000 (última modificación)");
})