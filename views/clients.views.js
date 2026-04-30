import { createPage } from "../page/utils.js";

export function createClientList(clientes){
    let html = ""
    html += "<nav style='padding:10px; background:#333; color:white;'>";
    html += "<a href='/' style='color:white; margin-right:15px;'>Inicio</a>";
    html += "<a href='/productos' style='color:white; margin-right:15px;'>Productos</a>";
    html += "<a href='/nosotros' style='color:white;'>Nosotros</a>";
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
    html += "<a href='/nosotros' style='color:white;'>Nosotros</a>";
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