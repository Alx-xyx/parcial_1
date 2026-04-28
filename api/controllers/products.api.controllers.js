import * as services from '../../services/products.services.js'

export async function getProductsApi(req, res){
    const filter = req.query
    try {
        const products = await services.getProducts(filter)
        res.status(200).json(products)
        console.log("Productos obtenidos con éxito:", products);
        console.info("Cantidad de productos obtenidos:", products.length);
    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({
            error: "Error al obtener productos" 
        });
    }
}

export async function getProductByIdApi(req, res){
    const id = req.params.id;
    services.getProductById(id)
        .then(producto =>{
        if(!producto){res.status(404).json({
            message: "Producto inexistente"
        })} else {
            res.status(200).json(producto)
        }
    })
        .catch(err => res.status(500).json({
        message: "Error del servidor"
    }))
}

export async function createProductApi(req, res){
    if (!req.body?.name || !req.body?.precio) {
        res.status(400).json({
            message: "Hay campos que son requeridos: name, description, link, img, categoria, color, precio"
        })
        return
    }
    const producto = {
        name: req.body?.name,
        precio: req.body?.precio,
        description: req.body?.description,
        link: req.body?.link,
        img: req.body?.img,
        categoria: req.body?.categoria,
        color: req.body?.color
    }
    services.productSave(producto)
        .then((producto) => res.status(201).json(producto))
        .catch(err => res.status(500).json({
            message: "Error interno en el servidor"
        }))
}

export async function updateProductApi(req, res){
    if (!req.params?.id) return res.status(400).json({
        message: "El ID es requerido"
    })
    const id = req.params?.id;
    const productoAnterior = await services.getProductById(id);
    const producto = {};
    producto.id = id;
    producto.name = req.body.name ? req.body?.name : productoAnterior.name
    producto.precio = req.body.precio ? req.body?.precio : productoAnterior.precio
    producto.description = req.body.description ? req.body?.description : productoAnterior.description
    producto.link = req.body.link ? req.body?.link : productoAnterior.link
    producto.img = req.body.img ? req.body?.img : productoAnterior.img
    producto.categoria = req.body.categoria ? req.body?.categoria : productoAnterior.categoria
    producto.color = req.body.color ? req.body?.color : productoAnterior.color

    console.log("Producto actualizado!: ",producto);
    
    services.editProductById(id, producto)
        .then(producto => res.status(202).json(producto))
        .catch(err => res.status(500).json({
            message: "Error del servidor"
        }))
}

export async function deleteProductApi(req, res){
    if (!req.params?.id) return res.status(400).json({
        message: "El ID es requerido"
    })

    const id = req.params.id;
    services.deleteProduct(id)
        .then(producto =>{
            if (producto.message) {
                res.status(400).json(producto)
            } else {
                res.status(200).json(producto)
            }
        })
        .catch(err => res.status(500).json({
            message: "Error del servidor"
        }))
}

export async function replaceProductApi(req, res){
    const id = req.params.id;
    const producto = {
        id: id,
        name: req.body?.name,
        precio: req.body?.precio,
        description: req.body?.description,
        link: req.body?.link,
        img: req.body?.img,
        categoria: req.body?.categoria,
        color: req.body?.color
    }

    console.log(producto);
    
    services.editProductById(id, producto)
        .then(producto => res.status(202).json(producto))
        .catch(err => res.status(500).json({
            message: "Error del servidor"
        }))
}