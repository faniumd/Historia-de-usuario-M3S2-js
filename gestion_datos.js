const Ojbsproductos = [ {id: 20, nombre: 'tv', precio: 3000000},
                    { id: 30, nombre: 'cama',  precio: 2000000},
                    { id: 50, nombre: 'meza',  precio: 1000000}


];

const Setnums=[1,2,3,4,5,6,7,8,9,1,10,9]

const SetnumsUnicos = new Set(Setnums)


console.log("Set de numeros sin duplicados:", SetnumsUnicos)

SetnumsUnicos.add(55)
console.log("Despues de agregar el numero 55 al set:", SetnumsUnicos)

console.log("Existe el numero 4 en el set de numeros?:", SetnumsUnicos.has(4))

SetnumsUnicos.delete(2)

console.log("Despues de eliminar el numero 2 del set de numeros:", SetnumsUnicos)


//for set:

console.log("Recorriedno el set:")
for(const n of SetnumsUnicos){
    console.log(n)
}



//for objetos:
console.log("Recorriendo los objetos:")
for(const ojp  in Ojbsproductos[0]){
    console.log(`${ojp}: ${Ojbsproductos[0][ojp]}`)

}

//map:

const MapCategoryProductos= new Map();

MapCategoryProductos.set("Sala", "tv")
MapCategoryProductos.set("Cuarto", "cama")
MapCategoryProductos.set("Sala", "meza")

console.log("Map de categorias y productos:", MapCategoryProductos)


const MapCategoryProductosDos = new Map();
MapCategoryProductosDos.set("Sala", ["tv", "meza"])
MapCategoryProductosDos.set("cuarto", ["cama"])


console.log("Categorias con varios productos:", MapCategoryProductosDos)



//for map:
console.log("Recorriendo Map:");
MapCategoryProductosDos.forEach((valor, clave) => {
    console.log(`Categoria: ${clave}, Productos: ${valor.join(", ")}`);

});


function ValidarProductos(Ojbsproductos){
    if(Ojbsproductos.id && typeof Ojbsproductos.id === "number" &&
        Ojbsproductos.nombre && typeof Ojbsproductos.nombre === "string" &&
        Ojbsproductos.precio && typeof Ojbsproductos.precio === "number"
    ){
        return true;
    }else{
        console.error("Producto invalido:", Ojbsproductos)
        return false;
    }
}

const productosValidos = Ojbsproductos.filter(ValidarProductos);
console.log("Productos validos:", productosValidos)