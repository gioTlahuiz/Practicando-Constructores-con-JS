/*
5. Create a constructor for a FriendsList object that will store a list of names in an array.
    * Your program should prompt the user for a number, then prompt that number of times to list each name one at a time.
    * Your program should then print the array directly to the console.
        * The output should look like this: `[ 'name1', 'name2' ]`
*/

// Type your code below this line!
function FriendsList() {
  this.names = [];
}

// Obtener argumentos
const numberOfFriends = parseInt(process.argv[3]);

// Crear instancia
const friends = new FriendsList();

// Agregar nombres al arreglo
for (let i = 0; i < numberOfFriends; i++) {
  friends.names.push(process.argv[4 + i]);
}

// Imprimir el arreglo directamente
console.log(friends.names);


// Type your code above this line!

