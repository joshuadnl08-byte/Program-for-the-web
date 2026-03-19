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
  port : '3306'
});

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
});











// Server Listen to this PORT
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
