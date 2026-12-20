const userModel = require('../models/User');

function getLogin(req, res) {
  res.render('login', {
    title: 'Logowanie',
    layout: 'layouts/auth',
    error: null,
    msg: req.query.msg || null
  });
}

async function postLogin(req, res) {
  const { login, password } = req.body;
  const user = await userModel.findUser(login, password);

  if (!user) {
    return res.render('login', {
      title: 'Logowanie',
      layout: 'layouts/auth',
      error: 'Błędny login lub hasło',
      msg: null
    });
  }

  req.session.user = user.login;
  res.redirect('/');
}

function getRegister(req, res) {
  res.render('register', {
    title: 'Rejestracja',
    layout: 'layouts/auth',
    error: null
  });
}

async function postRegister(req, res) {
  const { login, password } = req.body;
  const existing = await userModel.findByLogin(login);

  if (existing) {
    return res.render('register', {
      title: 'Rejestracja',
      layout: 'layouts/auth',
      error: 'Użytkownik o takim loginie już istnieje'
    });
  }

  await userModel.createUser(login, password);
  req.session.user = login;
  res.redirect('/');
}

function logout(req, res) {
  req.session.destroy(() => {
    res.redirect('/');
  });
}

module.exports = { getLogin, postLogin, getRegister, postRegister, logout };
