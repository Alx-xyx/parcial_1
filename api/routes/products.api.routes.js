import express from "express";
import * as controllers from "../controllers/products.api.controllers.js";

const route = express.Router();

//^ Metodos

route.get("/productos", controllers.getProductsApi);
route.get("/productos/:id", controllers.getProductByIdApi);
route.post("/productos", controllers.createProductApi);
route.delete("/productos/:id", controllers.deleteProductApi);
route.patch("/productos/:id", controllers.updateProductApi);
route.put("/productos/:id", controllers.replaceProductApi);

export default route;