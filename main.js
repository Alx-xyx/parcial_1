import express from 'express';
import * as productsController from "./controllers/products.controller.js"
import productRoutes from "./routes/product.routes.js";
import productRoutesApi from "./api/routes/products.api.routes.js"
import * as productoService from "./services/products.services.js"
import clientRoutes from "./routes/client.routes.js";
import clientRoutesApi from "./api/routes/clients.api.routes.js"

const app = express();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));
app.use(express.static("public"));

//? Uso de rutas
app.use(productRoutes, clientRoutes)
app.use("/api", productRoutesApi)
app.use("/api", clientRoutesApi)

app.listen(3333, () => console.info("Servidor corriendo en http://localhost:3333"));