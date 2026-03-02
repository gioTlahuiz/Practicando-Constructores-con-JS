/*
7. Can you create a constructor for an object that can describe a car? Use this task to experiment with constructors!
    * Think about what data the object should have, how you would collect that data from the user, and how you would store it.
        * The make, model, and year?
        * The colour?
        * The number of doors?
        * The mileage?
        * Whether it's a combustion engine or electric?
        * Anything else?
*/

// Type your code below this line!

function car(){
    this.elements = []; //esta lista va a guardar los elementos que describen el carro
    this.agregarElementos = function(model,year,color,doors,miles,motor){
        this.elements.push({
            name:model,
            year:year,
            color:color,
            doors:doors,
            millas:miles,
            motor:motor
        })
    } 
    this.printList = function(){
        console.log(this.elements);
    };
};

// para obtener el numero de productos
const totalElementos = parseInt(process.argv[3]);

// creamos la instancia de la lista de compras
const listaElementosNuevos = new car();

let index = 4;

// guardamos la informacion en el arreglo
for (let i = 0; i < totalElementos; i++) {
    const model = process.argv[index];
    const year = parseInt(process.argv[index + 1]);
    const  color = process.argv[index + 2];
    const doors = parseInt(process.argv[index + 3]);
    const miles = parseInt(process.argv[index + 4]);
    const motor = process.argv[index + 5];
    listaElementosNuevos.agregarElementos(model,year,color,doors,miles,motor);
    index += 6;
}
listaElementosNuevos.printList();
// Type your code above this line!

