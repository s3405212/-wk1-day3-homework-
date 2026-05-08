const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function(req, res) {
  res.render('content');
});

app.get('/components', function(req, res) {
  res.render('content');
});

app.listen(PORT, function() {
  console.log(`Food Blog server running on port ${PORT}`);
});
