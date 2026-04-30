import * as services from "../../services/clients.services.js"

export async function getClientsApi(req, res){
    services.getClients()
        .then(client => res.status(200).json(client))
        .catch(err => res.status(500).json({
            message: "Error del servidor"
        }))
}

export async function getClientByIdApi(req, res){
    const id = (req.params.id);
    services.getClientById(id)
        .then(client => {
            if(!client){res.status(404).json({
                message: "Producto no encontrado"
            })} else {
                res.status(200).json(client)
            }
        })
        .catch(err => res.status(500).json({
            message: "Error del servidor"
        }))
}

export async function createClientApi(req, res){
    if (!req.body?.name){ return res.status(400).json({
        message: "El nombre y el email son requeridos"
        })
        return
    }
    const client = {
        name: req.body?.name,
        description: req.body?.description,
        img: req.body?.img,
    }
    services.clientSave(client)
        .then(client => res.status(201).json(client))
        .catch(err => res.status(500).json({
            message: "Error del servidor"
    }))
}

export async function updateClientApi(req, res){
    if (!req.params?.id) return res.status(400).json({
        message: "El ID es requerido"
    })
    const id = req.params?.id;
    const clientAnterior = await services.getClientById(id);
    const client = {};
    client.id = id;
    client.name = req.body.name ? req.body?.name : clientAnterior.name
    client.description = req.body.description ? req.body?.description : clientAnterior.description
    client.img = req.body.img ? req.body?.img : clientAnterior.img

    console.log("Cliente actualizado: ", client);
    
    services.editClientById(id, client)
        .then(() => res.status(200).json({
            message: "Cliente actualizado exitosamente"
        }))
        .catch(err => res.status(500).json({
            message: "Error del servidor"
        }))
}

export async function deleteClientApi(req, res){
    if (!req.params?.id) return res.status(400).json({
        message: "El ID es requerido"
    })
    const id = req.params?.id;
    services.deleteClientById(id)
        .then(() => res.status(200).json({
            message: "Cliente eliminado exitosamente"
        }))
        .catch(err => res.status(500).json({
            message: "Error del servidor"
        }))
}