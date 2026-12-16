
var express = require('express');
var app = express();

app.use(require('body-parser')());

//set up handlebars view engine
var handlebars = require('express-handlebars')
.create({defaultLayout: 'main'});
app.engine('handlebars',handlebars.engine);
app.set('view engine', 'handlebars');

app.use(express.static(__dirname + '/public'));

app.get('/', function(req, res){
  res.render('home');
});

app.listen(8080);