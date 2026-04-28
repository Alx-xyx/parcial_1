import express from 'express';
import * as productsController from "./controllers/products.controller.js"
import productRoutes from "./routes/product.routes.js";
import productRoutesApi from "./api/routes/products.api.routes.js"

const app = express();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.use(productRoutes)
app.use("/api", productRoutesApi)

app.listen(3333, () => console.info("Servidor corriendo en http://localhost:3333"));