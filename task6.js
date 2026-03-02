/*
6. Can you create a constructor for an object to describe a shopping list? Use this task to experiment with constructors!
    * How long should the list be?
        * Not every user will want the same number of items.
    * How should you handle multiples of the same item, such as 2 bottles of milk, or a dozen eggs?
    * How would you collect this data from the user?
    * How would you store this data in an object?
    * What would the constructor function for this object look like?
*/

// Type your code below this line!

function shoppingList(){
    this.products = []; //lista vacia
    this.agregarItems = function(nombre,cantidad){
        this.products.push({
            item:nombre,
            cantidad:cantidad
        })
    }
    this.printList = function(){
        console.log(this.products);
    };
};

// para obtener el numero de productos
const totalProductos = parseInt(process.argv[3]);

// creamos la instancia de la lista de compras
const listaComprasNueva = new shoppingList();

let index = 4;

// guardamos la informacion en el arreglo
for (let i = 0; i < totalProductos; i++) {
    const cantidad = parseInt(process.argv[index]);
    const nombre = process.argv[index + 1];
    listaComprasNueva.agregarItems(nombre,cantidad);
    index += 2;
}
listaComprasNueva.printList();

// Type your code above this line!

