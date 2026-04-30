//* Conexion con BBDD: productos
import {MongoClient, ObjectId} from "mongodb";

const URI = "mongodb://admin:aplicacionesHibridas@ac-ddijjsn-shard-00-00.ecihoe2.mongodb.net:27017,ac-ddijjsn-shard-00-01.ecihoe2.mongodb.net:27017,ac-ddijjsn-shard-00-02.ecihoe2.mongodb.net:27017/?ssl=true&replicaSet=atlas-jwsuzw-shard-0&authSource=admin&appName=AH20232CP1";
const client = new MongoClient (URI);

try {
    await client.connect();
    console.info("Conexion exitosa a MongoDB! Bienvenido Usuario");
} catch (error) {
    console.error("Error al conectar a MongoDB :(", error);
}

const db = client.db("AH20232CP1")

export async function getProducts(filter = {}) {
    try {
        await client.connect();
        const filterMongo = {
            borrado: { $ne: true }
        };

        if (filter?.precio_min || filter?.precio_max) {
            filterMongo.precio = {};

            if (filter.precio_min) {
                filterMongo.precio.$gte = parseInt(filter.precio_min);
            }

            if (filter.precio_max) {
                filterMongo.precio.$lte = parseInt(filter.precio_max);
            }
        }

        console.log('Filtro actual', filterMongo );
        const products = await db.collection("productos").find(filterMongo).toArray();
        return products;
    } catch (error) {
        console.error('Error al obtener tus productos', error);
        throw error
    }
}

export async function getProductById(id){
    try {
        if(!ObjectId.isValid(id)){
            throw new Error("ID no válido");
        }
        await client.connect();
        const oneProduct = await db.collection("productos").findOne({
            _id: new ObjectId(id)
        });
        console.log('Producto encontrado: ', oneProduct);
        return oneProduct;
    } catch (error) {
        console.error("Error al obtener tu producto especifico: ", error);
        throw error;
    }
}

export async function productSave(producto){
    try {
        await client.connect();
        const savedProduct = await db.collection('productos').insertOne(producto);
        console.log('Producto guardado: ', savedProduct);
        return savedProduct;
    } catch (error) {
        console.error('Error al intentar guardar un producto', error);
        throw error;
    }
}

export async function editProductById(id, producto){
    try {
        await client.connect();
        console.log('Producto a actualizar: ', producto);
        const editedProduct = await db.collection('productos').updateOne({
            _id: new ObjectId(id)
        },
        {
            $set:{
                name: producto.name,
                precio: Number(producto.precio),
                description: producto.description,
                link: producto.link,
                img: producto.img,
                categoria: producto.categoria,
                color: producto.color
            }
        })
        console.log("Producto editado exitosamente: ", editedProduct);
        return editedProduct;
    } catch (error) {
        console.error('Error al editar un producto: ', error);
        throw error;
    }
}

export async function deleteProduct(id) {
    try {
        await client.connect()
        const deletedProduct = await db.collection('productos').updateOne({
            _id: new ObjectId(id)
        }, {
            $set:{
                borrado: true
            }
        })
        console.log('Producto borrado!: ', deletedProduct);
        return deletedProduct;
    } catch (error) {
        console.log('Error al eliminar un producto: ', error);
        throw Error;
    }
}