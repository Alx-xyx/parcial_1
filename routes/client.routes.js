import express from "express";
import * as clientsControllers from "../controllers/clients.controller.js";
const route = express.Router();

//^ Read
route.get("/", clientsControllers.getHome)
route.get("/clientes", clientsControllers.getClients)
//^ Create
// route.get("/clientes/add", clientsControllers.clientForm)
// route.post("/clientes/add", clientsControllers.clientSave)
//^ Update
//^ Delete

export default route;
