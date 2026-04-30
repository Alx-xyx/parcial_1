import express from "express";
import * as controllers from "../controllers/clients.api.controllers.js";

const route = express.Router();

//^ Metodos

route.get("/clientes", controllers.getClientsApi);
route.get("/clientes/:id", controllers.getClientByIdApi);
route.post("/clientes", controllers.createClientApi);
route.delete("/clientes/:id", controllers.deleteClientApi);
route.patch("/clientes/:id", controllers.updateClientApi);

export default route;