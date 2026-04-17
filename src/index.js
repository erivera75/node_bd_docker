const express = require("express")

// inicializando una app de express
const app = express();

app.get("/", function(req, res){
    return res.json({mensaje: "Saludos dede mi App de Node (MODIFICADO) ultimo compartido"});
});

app.listen(3000, function(){
    console.log("Servidor funcionando en 3000 (última modificación)");
})