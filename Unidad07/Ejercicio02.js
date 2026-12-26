// Imprimir por consola los atributos alt de cada imagen
$('img').each(function() {
    console.log($(this).attr('alt'));
});

$('input').parent().addClass('myClass'); //Acceder al input, y añadir al formulario una clase

// Eliminar la clase current del elemento que la contiene y añadirla al siguiente.
$('#myList .current')
    .removeClass('current')
    .next()
    .addClase('current');

//Acceder al select de specials y luego al botón submit
$('#specials')
    .find('select')
    .next('button[type="submit"]');

// Seleccionar el primer elemento añadirle la clase current y al resto disabled
$('#slideshow li').first()
    .addClass('current')
    .siblings()
    .addClass('disabled');