import { createPage } from "../page/utils.js";

//? Services 
import * as clientServices from "../services/clients.services.js"

//? Views
import * as clientView from "../views/clients.views.js"

export function getHome(req, res){
    res.send(clientView.createHomePage())
}

export function getClients (req, res){
    clientServices.getClients()
        .then(data => res.send((clientView.createClientList(data))))
        .catch(err => res.send("No se ha podido leer los clientes"))
}
