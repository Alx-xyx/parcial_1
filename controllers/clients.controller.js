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

export function getClientById (req, res){
    const id = (req.params.id)
    clientServices.getClientById(id)
        .then(client => res.send(clientView.createClientPage(client)))
        .catch(err => res.send("No se ha obtenido el cliente"));
}

export function clientForm(req,res){
    res.send(clientView.createClientForm())
}

export function clientSave(req,res){
    const client = req.body;
    console.log('Cliente recibido:', client);
    clientServices.clientSave(client)
        .then((clientGuardado) => {
            console.log('Cliente guardado:', clientGuardado);
            res.send(clientView.createClientPage(clientGuardado))
        })
        .catch((err) => {
            console.log('Error guardando cliente:', err);
            res.send(clientView.createErrorPage('No se agrego el cliente'))
        })
}

export function editClientForm(req, res){
    console.log(req.params.id);
    const id = req.params.id;
    clientServices.getClientById(id)
        .then(client => res.send(clientView.createEditForm(client)))
        .catch((err) =>{
            console.log(err);
            res.send("No se puede editar el cliente")
        })
}

export function clientEdit(req, res){
    const id = req.params.id;
    const client = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion
    }
    console.log("Cliente a editar: ", client);
    clientServices.editClientById(id, client)
        .then(client => res.send(clientView.createClientPage(client)))
        .catch(err => res.send("No se ha podido editar el cliente"))
} 

export function deleteClientForm(req, res){ 
    const id = req.params.id;
    clientServices.getClientById(id)
        .then(client => res.send(clientView.deleteClient(client)))
        .catch(err => res.send("No se ha podido eliminar el cliente"))
}  

export function deleteClient(req, res){
    const id = req.params.id;
    clientServices.deleteClientById(id)
        .then(client => res.send(clientView.createClientPage(client)))
        .catch(err => res.send('No se pudo eliminar el clientes'))
}