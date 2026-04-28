import express from 'express';
import * as productsController from "../controllers/products.controller.js"

const route = express.Router();
//^ Read
route.get('/', productsController.getHome)
route.get('/productos', productsController.getProducts)

//^ Create
route.get('/productos/add', productsController.productForm)
route.post('/productos/add', productsController.productSave)

//^ Update
route.get('/productos/editar/:id', productsController.editProductForm)
route.post('/productos/editar/:id', productsController.productEdit)

//^ Delete
route.get('/productos/borrar/:id', productsController.deleteProductForm)
route.post('/productos/borrar/:id', productsController.deleteProduct)
route.get('/productos/:id', productsController.getProductsById)

export default route;