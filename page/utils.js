//? Creacion de paginas
function createPage(content){
    let html = "";
    html += "<!DOCTYPE html>";
    html += "<html lang=\"es\">";
    html += "<head>";
    html += "<meta charset=\"UTF-8\">";
    html += "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">";
    html += "<title>Productos</title>";
    html += "<link href=https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css rel=stylesheet integrity=sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB crossorigin=anonymous>";
    html += "</head>";
    html += "<body>";
    html += `<div class="container">` + content + `</div>`;
    html += "</body></html>";
    return html;
}

export   {createPage};
