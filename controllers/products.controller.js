import { createPage } from "../page/utils.js";

//? Services
import * as productServices from "../services/products.services.js"

//? Views
import * as productView from "../views/products.views.js"

export function getHome(req, res){
    res.send(productView.createHomePage())
}

export function getProducts (req, res){
    productServices.getProducts()
        .then(data => res.send((productView.createProductList(data))))
        .catch(err => res.send("No se ha podido leer los productos"))
}

export function getProductsById (req, res){
    const id = (req.params.id)
    productServices.getProductById(id)
        .then(product => res.send(productView.createProductPage(product)))
        .catch(err => res.send("No se ha obtenido el producto"));
}

export function productForm(req,res){
    res.send(productoView.createProductForm())
}

export function productSave(req,res){
    const producto = req.body;
    console.log('Producto recibido:', producto);
    productoService.productSave(producto)
        .then((productoGuardado) => {
            console.log('Producto guardado:', productoGuardado);
            res.send(productoView.createProductPage(productoGuardado))
        })
        .catch((err) => {
            console.log('Error guardando producto:', err);
            res.send(productoView.createErrorPage('No se agrego el producto'))
        })
    
}

export function editProductForm(req, res){
    console.log(req.params.id);
    const id = req.params.id;
    productoService.getProductosById(id)
        .then(producto => res.send(productoView.createEditForm(producto)))
        .catch((err) =>{
            console.log(err);
            res.send("No se puede editar el producto")
        })
}

export function productEdit(req, res){
    const id = req.params.id;
    const producto = {
        nombre: req.body.nombre,
        precio: req.body.precio
    }
    productoService.editProductosById(id, producto)
        .then(productoEditado => res.send(productoView.createProductPage(productoEditado)))
        .catch(err => res.send('No se pudo editar'))
}

export function deleteProductForm(req, res){
    const id = req.params.id;
    productoService.getProductosById(id)
        .then(producto => res.send(productoView.deleteProduct(producto)))
        .catch(err => res.send('No se pudo eliminar el producto'))
}

export function deleteProduct(req, res){
    const id = req.params.id;
    productoService.deleteProduct(id)
        .then(producto => res.send(productoView.createProductPage(producto)))
        .catch(err => res.send('No se pudo eliminar el producto'))
}