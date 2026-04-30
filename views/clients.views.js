import { createPage } from "../page/utils.js";

export function createClientList(clientes){
    let html = ""
    html += "<nav style='padding:10px; background:#333; color:white;'>";
    html += "<a href='/' style='color:white; margin-right:15px;'>Inicio</a>";
    html += "<a href='/productos' style='color:white; margin-right:15px;'>Productos</a>";
    html += "<a href='/clientes' style='color:white;'>Clientes</a>";
    html += "<a href='/contacto' style='color:white; margin-right:15px;'>Contacto</a>";
    html += "</nav>";
    html += "<h1>Listado de clientes</h1>"
    html += "<a href='/clientes/agregar'>Agregar cliente</a>"
    html += "<ul>"
    clientes.forEach(cliente => {
        html += `
            <li>
                ${cliente.name} - ${cliente.email}
                <a href="/clientes/${cliente._id}">Ver</a> |
                <a href="/clientes/editar/${cliente._id}">Editar</a> |
                <a href="/clientes/borrar/${cliente._id}">Borrar</a>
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
    html += "<a href='/clientes' style='color:white;'>Clientes</a>";
    html += "<a href='/contacto' style='color:white; margin-right:15px;'>Contacto</a>";
    html += "</nav>";
    html += "<main style='padding:20px;'>";
    html += "<h1>Bienvenido a nuestra tienda</h1>";
    html += "<p>Explorá nuestros productos de librería con estilo japonés ✨</p>";
    html += "<section>";
    html += "<h2>Secciones</h2>";
    html += "<ul>";
    html += "<li><a href='/clientes'>Ver clientes</a></li>";
    html += "</ul>";
    html += "</section>";
    html += "</main>";
    return createPage(html);
}

export function createClientPage(cliente){
    let html = ""
    html += "<nav style='padding:10px; background:#333; color:white;'>";
    html += "<a href='/' style='color:white; margin-right:15px;'>Inicio</a>";
    html += "<a href='/productos' style='color:white; margin-right:15px;'>Productos</a>";
    html += "<a href='/clientes' style='color:white; margin-right:15px;'>Clientes</a>";
    html += "<a href='/contacto' style='color:white; margin-right:15px;'>Contacto</a>";
    html += "</nav>";
    html += "<h1>Cliente</h1>"
    html += "<h2>" + cliente.nombre + "</h2>"
    html += "<p>" + cliente.email + "</p>"
    html += `<a href="/clientes">Volver</a>`
    return createPage(html);
}

export function createErrorPage(error){
    let html = ""
    html += "<h1>Error</h1>"
    html += "<p>" + error + "</p>"
    html += `<a href="/clientes">Volver</a>`
    return createPage(html);
}

export function createClientForm(){
    let html = ""
    html += "<h1>Agregar nuevo cliente</h1>"
    html += "<form action='/clientes/agregar' method='post'>"
    html += "<div>"
    html += "<label>Nombre</label>"
    html += "<input type='text' name='nombre' />"
    html += "</div>"
    html += "<div>"
    html += "<label>Email</label>"
    html += "<input type='email' name='email' />"
    html += "</div>"
    html += "<input type='submit' value='Agregar' />"
    html += "</form>"
    html += `<a href="/clientes">Volver</a>`
    return createPage(html);
}

export function createEditForm(cliente){
    console.log(cliente);
    let html = ""
    html += "<h1>Editar cliente</h1>"
    html += `<form action='/clientes/editar/${cliente._id}' method='post'>`
    html += "<div class='mb-3'>"
    html += "<label class='form-label'>Nombre</label>"
    html += `<input class='form-control' type='text' name='nombre' value='${cliente.nombre}' />`
    html += "</div>"
    html += "<div class='mb-3'>"
    html += "<label class='form-label'>Email</label>"
    html += `<input class='form-control' type='email' name='email' value='${cliente.email}' />`
    html += "</div>"
    html += "<button type='submit' class='btn btn-primary'>Guardar cambios</button>"
    html += "</form>"
    html += `<a href="/clientes">Volver</a>`
    return createPage(html);
}

export function deleteClient(cliente){
    let html = ""
    html += "<h1>Eliminar cliente</h1>"
    html += `<form action='/clientes/borrar/${cliente._id}' method='post'>`
    html += `<p>¿Estas seguro que deseas eliminar el cliente ${cliente.nombre}?</p>`
    html += `<p>` + cliente._id + `?</p>`    
    html += `<p>` + cliente.nombre + `?</p>`
    html += `<p>` + cliente.email + `?</p>`    
    html += `<input type='submit' value='Eliminar' />`
    html += "</form>"
    html += `<a href="/clientes"> Volver</a>`
    return createPage(html);
}