/*
Can you create a constructor for an object that can describe the registers of a student
Think about the data the object shoud have, how you would collect this data from the user and how you store it?
1.Nombre del estudiante 
2.Carrera
3.Ciclo escolar
4.Materia
5.Calificación
*/

// Type your code below this line

function record(){
    this.records = []; //definimos la lista que guardara la informacion del alumno
    this.addRecords = function(Name,Bachelors,Cycle,Class,Grade){
        this.records.push({
            Name:Name,
            Bachelors:Bachelors,
            Cycle:Cycle,
            Class:Class,
            Grade:Grade
        })
    };
    this.printList = function(){
        console.log(this.records)
    };
}

// para obtener el numero de productos
const totalRecords = parseInt(process.argv[3]);

// creamos la instancia de la lista de registros
const listNewRecords = new record();

let index = 4; 

for(let i = 0 ; i < totalRecords ; i++){
    const Name = process.argv[index];
    const Bachelors = process.argv[index + 1];
    const Cycle = parseInt(process.argv[index + 2]);
    const Class = process.argv[index + 3];
    const Grade = parseInt(process.argv[index + 4]);
    listNewRecords.addRecords(Name,Bachelors,Cycle,Class,Grade);
    index += 5;
}

listNewRecords.printList() //imprimimos los registros añadidos

