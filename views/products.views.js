import { createPage } from "../page/utils.js";

export function createProductList(productos){
    let html = ""
    html += "<nav style='padding:10px; background:#333; color:white;'>";
    html += "<a href='/' style='color:white; margin-right:15px;'>Inicio</a>";
    html += "<a href='/productos' style='color:white; margin-right:15px;'>Productos</a>";
    html += "<a href='/clientes' style='color:white; margin-right:15px;'>Clientes</a>";
    html += "<a href='/contacto' style='color:white; margin-right:15px;'>Contacto</a>";
    html += "</nav>";
    html += "<h1>Listado de productos</h1>"
    html += "<a href='/productos/agregar'>Agregar producto</a>"
    html += "<ul>"
    productos.forEach(producto => {
        html += `
            <li>
                ${producto.name} - $${producto.precio}
                <a href="/productos/${producto._id}">Ver</a> |
                <a href="/productos/editar/${producto._id}">Editar</a> |
                <a href="/productos/borrar/${producto._id}">Borrar</a>
            </li>
        `;
    });
    html += "</ul>"
    return createPage(html);
}

export function createHomePage(){
    let html = "";
    html += "<nav style='padding:10px; background:#333; color:white;'>";
    html += "<a href='/' style='color:white; margin-right:15px;'>Inicio</a>";
    html += "<a href='/productos' style='color:white; margin-right:15px;'>Productos</a>";
    html += "<a href='/clientes' style='color:white; margin-right:15px;'>Clientes</a>";
    html += "<a href='/contacto' style='color:white; margin-right:15px;'>Contacto</a>";
    html += "</nav>";
    html += "<main style='padding:20px;'>";
    html += "<h1>Bienvenido a nuestra tienda</h1>";
    html += "<p>Explorá nuestros productos de librería con estilo japonés ✨</p>";
    html += "<section>";
    html += "<h2>Secciones</h2>";
    html += "<ul>";
    html += "<li><a href='/productos'>Ver productos</a></li>";
    html += "<li><a href='/clientes'>Ver clientes</a></li>";
    html += "<li><a href='/nosotros'>Sobre nosotros</a></li>";
    html += "</ul>";
    html += "</section>";
    html += "</main>";
    return createPage(html);
}

export function createProductPage(producto){
    let html = ""
    html += "<nav style='padding:10px; background:#333; color:white;'>";
    html += "<a href='/' style='color:white; margin-right:15px;'>Inicio</a>";
    html += "<a href='/productos' style='color:white; margin-right:15px;'>Productos</a>";
    html += "<a href='/clientes' style='color:white; margin-right:15px;'>Clientes</a>";
    html += "<a href='/contacto' style='color:white; margin-right:15px;'>Contacto</a>";
    html += "</nav>";
    html += "<h1>Producto</h1>"
    html += "<h2>" + producto.name + "</h2>"
    html += `<img src="/${producto.img}" alt="${producto.name}" width="300">`;
    html += "<p>" + producto.description + "</p>"
    html += "<p>Categoria: " + producto.categoria  +  "</p>"
    html += "<p>Color: " + producto.color  + "</p>"
    html += "<p>$" + producto.precio + "</p>"
    html += "<p>Link del producto: <a href='" + producto.link + "' target='_blank'>Ver más</a></p>"
    html += `<a href="/productos">Volver</a>`
    return createPage(html);
}

export function createErrorPage(error){
    let html = ""
    html += "<h1>Error</h1>"
    html += "<p>" + error + "</p>"
    html += `<a href="/productos">Volver</a>`
    return createPage(html);
}

export function createProductForm(){
    let html = ""
    html += "<h1>Agregar nuevo producto</h1>"
    html += "<form action='/productos/agregar' method='post'>"
    html += "<div>"
    html += "<label>Nombre</label>"
    html += "<input type='text' name='nombre' />"
    html += "</div>"
    html += "<div>"
    html += "<label>Precio</label>"
    html += "<input type='text' name='precio' />"
    html += "</div>"
    html += "<input type='submit' value='Agregar' />"
    html += "</form>"
    html += `<a href="/productos">Volver</a>`
    return createPage(html);
}
export function createEditForm(producto){
    console.log(producto);
    let html = ""
    html += "<h1>Editar producto</h1>"
    html += `<form action='/productos/editar/${producto._id}' method='post'>`
    html += "<div class='mb-3'>"
    html += "<label class='form-label'>Nombre</label>"
    html += `<input class='form-control' type='text' name='nombre' value='${producto.name}' />`
    html += "</div>"
    html += "<div class='mb-3'>"
    html += "<label class='form-label'>Precio</label>"
    html += `<input class='form-control' type='text' name='precio' value='${producto.precio}' />`
    html += "</div>"
    html += "<button type='submit' class='btn btn-primary'>Guardar cambios</button>"
    html += "</form>"
    html += `<a href="/productos">Volver</a>`
    return createPage(html);
}

export function deleteProduct(producto){
    let html = ""
    html += "<h1>Eliminar producto</h1>"
    html += `<form action='/productos/borrar/${producto._id}' method='post'>`
    html += `<p>¿Estas seguro que deseas eliminar el producto ${producto.name}?</p>`
    html += `<p>` + producto._id + `?</p>`    
    html += `<p>` + producto.name + `?</p>`
    html += `<p>` + producto.precio + `?</p>`    
    html += `<input type='submit' value='Eliminar' />`
    html += "</form>"
    html += `<a href="/productos"> Volver</a>`
    return createPage(html);
}