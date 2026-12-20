const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const reservationRoutes = require('./routes/reservationRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set('layout', 'layouts/main');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
  secret: 'tajny-klucz-sesji',
  resave: false,
  saveUninitialized: false
}));

app.use((req, res, next) => {
  res.locals.theme = req.cookies.theme || 'light';
  res.locals.user = req.session.user || null;
  next();
});

app.use('/', authRoutes);
app.use('/', reservationRoutes);

module.exports = app;
