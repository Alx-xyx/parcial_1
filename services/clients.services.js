//* Conexion con BBDD: clientes
import {MongoClient, ObjectId} from "mongodb";

const URI = "mongodb://admin:aplicacionesHibridas@ac-ddijjsn-shard-00-00.ecihoe2.mongodb.net:27017,ac-ddijjsn-shard-00-01.ecihoe2.mongodb.net:27017,ac-ddijjsn-shard-00-02.ecihoe2.mongodb.net:27017/?ssl=true&replicaSet=atlas-jwsuzw-shard-0&authSource=admin&appName=AH20232CP1";
const client = new MongoClient(URI);

try {
    await client.connect();
    console.info("Conexion exitosa a MongoDB! Bienvenido Usuario");
} catch (error) {
    error("Error al conectar a MongoDB :(", error);
}

const db = client.db("AH20232CP1")

export async function getClients(filter = {}){
    try {
        await client.connect();
        const filterMongo = {
            borrado: { $ne: true}
        }
        const clients = await db.collection("clientes").find(filterMongo).toArray();
        return clients;
        console.info("Clientes obtenidos con exito:", clients.length);
    } catch (error) {
        console.error("Error al obtener a los clients:", error);
        throw error;
    }
}

export async function getClientById(id){
    try {
        if (!ObjectId.isValid(id)) {
            throw new Error("ID no válido");
        }
        await client.connect();
        const oneClient = await db.collection("clientes").findOne({
            _id: new ObjectId(id)
        });
        console.log("Cliente encontrado: ", oneClient);
        return oneClient;
    } catch (error) {
        console.error("Error al obtener el cliente:", error);
        throw error;
    }
}

export async function clientSave(newclient){
    try {
        await client.connect();
        const savedClient = await db.collection("clientes").insertOne(newclient);
        console.log("Cliente guardado: ", savedClient);
        return savedClient;
    } catch (error) {
        console.error("Error al intentar un cliente", error);
        throw error;
    }
}

export async function editClientById(id, newClient){
    try {
        await client.connect();
        console.log('Cliente a actualizar: ', newClient);
        const editedProduct = await db.collection('clientes').updateOne({
            _id: new ObjectId(id)
        },
        {
            $set:{
                name: newClient.name,
                description: newClient.description,
                img: newClient.img,
            }
        })
        console.log("Cliente editado exitosamente: ", editedProduct);
        return editedProduct;
    } catch (error) {
        console.error('Error al editar un cliente: ', error);
        throw error;
    }
}
export async function deleteClientById(id){
    try{
        await client.connect();
        const deletedClient = await db.collection("clientes").updateOne({
            _id: new ObjectId(id)
        }, {
            $set:{
                borrado: true
            }
        })
        console.log("Cliente eliminado exitosamente: ", deletedClient);
        return deletedClient;
    } catch (error) {        console.error("Error al eliminar un cliente: ", error);
        throw error;
    }   
}