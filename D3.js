const starWarChar = [
  {
    name: "Luke Skywalker",
    height: 172,
    mass: 2,
    hair_color: "blond",
    skin_color: "fair",
    eye_color: "blue",
    birth_year: "19BBY",
    gender: "male",
  },
  {
    name: "C-3PO",
    height: 167,
    mass: 5,
    hair_color: "n/a",
    skin_color: "gold",
    eye_color: "yellow",
    birth_year: "112BBY",
    gender: "n/a",
  },
  {
    name: "R2-D2",
    height: 96,
    mass: 32,
    hair_color: "n/a",
    skin_color: "white, blue",
    eye_color: "red",
    birth_year: "33BBY",
    gender: "n/a",
  },
  {
    name: "Darth Vader",
    height: 22,
    mass: 136,
    hair_color: "none",
    skin_color: "white",
    eye_color: "yellow",
    birth_year: "41.9BBY",
    gender: "male",
  },
  {
    name: "Leia Organa",
    height: 150,
    mass: 49,
    hair_color: "brown",
    skin_color: "light",
    eye_color: "brown",
    birth_year: "19BBY",
    gender: "female",
  },
  {
    name: "Owen Lars",
    height: 178,
    mass: 10,
    hair_color: "brown, grey",
    skin_color: "light",
    eye_color: "blue",
    birth_year: "52BBY",
    gender: "male",
  },
  {
    name: "Beru Whitesun lars",
    height: 165,
    mass: 7,
    hair_color: "brown",
    skin_color: "light",
    eye_color: "blue",
    birth_year: "47BBY",
    gender: "female",
  },
  {
    name: "R5-D4",
    height: 97,
    mass: 32,
    hair_color: "n/a",
    skin_color: "white, red",
    eye_color: "red",
    birth_year: "unknown",
    gender: "n/a",
  },
  {
    name: "Biggs Darklighter",
    height: 183,
    mass: 84,
    hair_color: "black",
    skin_color: "light",
    eye_color: "brown",
    birth_year: "24BBY",
    gender: "male",
  },
  {
    name: "Obi-Wan Kenobi",
    height: 182,
    mass: 77,
    hair_color: "auburn, white",
    skin_color: "fair",
    eye_color: "blue-gray",
    birth_year: "57BBY",
    gender: "male",
  },
];

/* ESERCIZIO 1
  Crea una variabile chiamata "charactersNames" e assegnale un array vuoto
*/

const charNames = [];

/* ESERCIZIO 2
  Utilizzando un ciclo for, cicla l'array "starWarsCharacters".
  Dovrai accedere alla proprietà "name" di ogni oggetto in esso contenuto, e inserirla nell'array "charactersNames" creato precedentemente.
  Come risultato dovresti ottenere qualcosa di simile: ["Luke Skywalker", "C-3PO", "R2-D2", etc..]
*/

for (let i = 0; i < starWarChar.length; i++) {
  charNames.push(starWarChar[i].name);
}

console.log(charNames);

/* ESERCIZIO 3
  Seguendo i passaggi precedenti crea un nuovo array chiamato "femaleCharacters" e inserisci al suo interno tutti gli oggetti femminili.
*/

const femChar = [];

for (let i = 0; i < starWarChar.length; i++) {
  if (starWarChar[i].gender === "female") {
    femChar.push(starWarChar[i]);
  }
}

console.log(femChar);

/* ESERCIZIO 4
  Crea un oggetto "eyeColor" che abbia le seguenti proprietà: blue, yellow, brown, red, blue-gray.
  Ad ognuna di queste proprietà assegna come valore un array vuoto.
*/

const eyeColor = {
  blue: [],
  yellow: [],
  brown: [],
  red: [],
  "blue-gray": [],
  yellow: [],
};

/* ESERCIZIO 5
  Utilizza uno switch statement per inserire uno ad uno gli oggetti dei personaggi di "starWarsCharacters" negli array relativi al colore degli occhi precedentemente creati.
  Ogni personaggio dovrà finire nell'array corrispondente al suo colore degli occhi (al valore della sua proprietà "eye_color").
*/

for (let i = 0; i < starWarChar.length; i++) {
  switch (starWarChar[i].eye_color) {
    case "blue":
      eyeColor.blue = starWarChar[i].eye_color;
      break;
    case "yellow":
      eyeColor.yellow = starWarChar[i].eye_color;
      break;
    case "brown":
      eyeColor.brown = starWarChar[i].eye_color;
      break;
    case "red":
      eyeColor.red = starWarChar[i].eye_color;
      break;
    case "blue-gray":
      eyeColor["blue-gray"] = starWarChar[i].eye_color;
      break;
    case "yellow":
      eyeColor.yellow = starWarChar[i].eye_color;
      break;
  }
}
console.log(eyeColor);

/* ESERCIZIO 6
  Usa un while loop per calcolare la massa totale dell'equipaggio. Salvala in una variabile chiamata "crewMass".
*/

let crewMass = 0;
let i = 0;

while (i < starWarChar.length) {
  crewMass += starWarChar[i].mass;
  i++;
}

console.log(crewMass);

/* ESERCIZIO 7
  Crea uno if/else statement per rivelare la tipologia di carico, utilizzando la massa totale, di un'ipotetica astronave contenente i personaggi dell'array "starWarsCharacters".

  Se la massa è inferiore a 500 stampa in console: "Ship is under loaded"
  Se la massa è superiore a 500 e inferiore a 700 stampa in console: "Ship is half loaded"
  Se la massa è superiore a 700 e inferiore a 900 stampa in console: "Warning: Load is over 700"
  Se la massa è superiore a 900 e inferiore a 1000 stampa in console: "Critical Load: Over 900"
  Se la massa è superiore a 1000 stampa in console: "DANGER! OVERLOAD ALERT: escape from ship now!"

  Una volta fatto, modifica la massa di qualche elemento dell'equipaggio e vedi se riesci ad ottenere un messaggio diverso.
*/

for (let i = 0; i < starWarChar.length; i++) {
  if (crewMass < 500) {
    console.log("Ship is under loaded");
  } else if (crewMass <= 700) {
    console.log("Ship is half loaded");
  } else if (crewMass <= 900) {
    console.log("Warning: Load is over 700");
  } else if (crewMass < 1000) {
    console.log("Critical Load: over 900");
  } else {
    console.log("DANGER! OVERLOAD ALERT: escape from this ship NOW!");
  }
}

console.log(crewMass);

/* ESERCIZIO 8
  Usa un for loop per cambiare il valore della proprietà "gender" di alcuni personaggi dal valore "n/a" a "robot" (Tip: puoi effettuare la riassegnazione del valore corrispondente o creare un nuovo array)
*/

for (let i = 0; i < starWarChar.length; i++) {
  if (starWarChar[i].gender === "n/a") {
    starWarChar[i].gender = "robot";
  }
}
console.log(starWarChar[2].gender);

/* --EXTRA-- ESERCIZIO 9
  Utilizzando gli elementi presenti nell'array "femaleCharacters" rimuovi dall'array "charactersNames" le stringhe corrispondenti a personaggi con lo stesso nome.
  Una volta fatto crea un console.log per controllare la proprietà length di "charactersNames" prima e dopo l'operazione.
*/

for (let i = 0; i < femChar.length; i++) {
  //le cose che facciamo qui dentro verranno eseguite due volte, la prima per la prima female e la seconda per la seconda female
  //per ogni femmina dobbiamo Scorrere tutto l'arrey charname
  for (let k = 0; k < charNames.length; k++) {
    //per ogni femmina dobbiamo scorrere tutto l'array charname
    //e cerchiamo il suo match nell'array dei nome
    if (femChar[i].name === charNames[k]) {
      //se entriamo qui dentro abbiamo trovato il riferimento del nme
      //femminile nell'array dei nomi
      charNames.splice(k, 1);
    }
  }
}
console.log(charNames);

/* --EXTRA-- ESERCIZIO 10
  Crea una funzionalità che selezioni un elemento casuale dall'array "starWarsCharacters" e ne stampi in console le proprietà in modo discorsivo (a tuo piacimento).
*/

//come si estrae un elemento casuale da un array?
//bisogna trovare il modo di estrarre casualmente un indice valido!
// 0 - 9

let randomIndex = Math.floor(Math.random() * 10); // numero da 0 a 9

let randomChar = starWarChar[randomIndex];

console.log(randomChar);
