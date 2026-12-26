//Añadir 5 elementos al final de la lista
for(let i = 1; i < 6; i++) {
    $('myList').append(`<li>Elemento nuevo ${i}</li>`);
}

//Remover los items impares de la lista
$('#myList li:odd').remove();

//Añadir un H2 y un párrafo nuevo al último div.module
$('div.module').last().append('<h2>Título 2 nuevo</h2><p>Parrafo nuevo</p>');

//Añadir la opción Wednesday
$('select').append('<option value="Wednesday">Wednesday</option>');

// Crear un nuevo div.module después del último, luego añadir una copia de una de las imágenes existentes dentro del nuevo div
$(".module").last().after('<div class="module"></div>');
$(".module").last().append($("img").first().clone());