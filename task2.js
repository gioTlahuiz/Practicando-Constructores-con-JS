//

function Mail(subj, msg) {
    this.subject = subj
    this.message = msg
  }
  
  // Type your code below this line!
  
 // Obtener subject y message desde execution parameters
const subject = process.argv[3];
const message = process.argv[4];

// Validación básica
if (!subject || !message) {
  console.log("Usage: node index.js <task> <subject> <message>");
  process.exit(1);
}

const newMail = new Mail(subject, message);

// Type your code above this line!

console.log(newMail.subject + ": " + newMail.message);
  
