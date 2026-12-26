$('div.module'); //Selecciono los elementos div con clase module

//Selección del 3º elemento de la lista
$('#myList li:nth-child(3)'); //Forma 1
$('#myList li:eq(2)'); //Forma 2
$('#myList li').eq(2); //Forma 3

$('label=[for=q]'); //Seleccionar el label del formulario

$('hidden').length; //Averiguar cuantos elementos están ocultos

$('img:alt').length; //Imagenes con alt

$('tr:odd'); //Todas las filas