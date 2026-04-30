import express from "express";
import * as clientsControllers from "../controllers/clients.controller.js";
const route = express.Router();

//^ Read
route.get("/", clientsControllers.getHome)
route.get("/clientes", clientsControllers.getClients)
//^ Create
route.get("/clientes/add", clientsControllers.clientForm)
route.post("/clientes/add", clientsControllers.clientSave)
//^ Update
route.get("/clientes/editar/:id", clientsControllers.editClientForm)
route.post("/clientes/editar/:id", clientsControllers.clientEdit)
//^ Delete
route.get("/clientes/borrar/:id", clientsControllers.deleteClientForm)
route.post("/clientes/borrar/:id", clientsControllers.deleteClient)
route.get("/clientes/:id", clientsControllers.getClientById)
export default route;
