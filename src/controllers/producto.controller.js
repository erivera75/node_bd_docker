
const Producto = require("./../models/productos")

async function listar(req, res){
    try {
        const productos = await Producto.findAll(); // select * from productos
        return res.status(200).json(productos);
    } catch (error) {
        console.log(error);

    }
}
async function guardar(req, res){
    try {
        await Producto.create(req.body);
        return res.status(201). json({mensaje: "Producto registrado."})
    } catch (error) {
        console.log(error);
        return res.status(500).json({mensaje: "error al obtener los productos"})        
    }
}
async function mostrar(req, res){
    try {
        const {id} = req.params;
        const producto = await Producto.findByPk(id);
        return res.estatus(200).json(producto);     
    } catch (error) {
        console.log(error);
        return res.status(500).json({mensaje: "error al obtener los productos"})   
    }
}
async function modificar(req, res){
    try {
        const {id} = req.params;
        const producto = await Producto.findByPk(id);
        await producto.update(req.body)
        return res.estatus(200).json(producto);    
    } catch (error) {
        console.log(error);
        return res.status(500).json({mensaje: "error al obtener los productos"})   
    }
}
async function eliminar(req, res){
    try {
        const {id} = req.params;
        const producto = await Producto.findByPk(id);
        producto.destroy();
        return res.status(201). json({mensaje: "Producto eliminado."})
    } catch (error) {
        return res.status(500).json({mensaje: "error al eliminar el producto"})   
    }
}

module.exports = {
    listar,
    guardar,
    mostrar,
    modificar,
    eliminar
}