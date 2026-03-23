const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Use body-parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));


// HTML form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// To Handle form submission
app.post('/submit', (req, res) => {
    const data = req.body;
    console.log(data);
    res.send(`<h1 style="text-align: center; 
    margin-top: 50vh; transform: translateY(-50%);">
    Form submitted successfully!</h1>`);
});


let mysql = require('mysql');

let con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "20081215Aa$"
  port : '3000'
});

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
});




// Server Listen to this PORT
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


/*Colonnes : Nom(str), Photo, Type (str), Temps de cuisine (int), difficulte, (int), description (str)
Opt : Tri pour le temps : croissant et decroissant
Barre de recherche pour le nom (inclure la transformation des accents en mettamt 2 noms, un avec accent et un sans)
Recette : 1hachi parmentier, 2quiche lorraine, 3tartiflette, 4canneles bordelais, 5raclette, 6omelette, 7madeleines, 8profiteroles, 9mayo, 10ratatouille
11creme brulee, 12moules frites, 13croque Mr et Mme, 14banane flambee, 15fois gras, 16 choucroute, 17oeuf poche, 18gaufre, 19mousse au chocolat
20flan, 21galette des rois, 22meringues, 23pain perdu, 24oeuf mimosa, 25tarte aux pommes, 26gratin dauphinois, 27financiers, 28Charlotte aux fraises, 29magret de canard, 30confit de canard
31chouquette, 32macedoine, 33carbonades flamandes, 34tomates farcies, 35filet mignon, 36croziflette, 37croissant, 38pain au chocolat, 39chausson aux pommes, 40crepes */