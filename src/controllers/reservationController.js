const resourceModel = require('../models/Resource');
const reservationModel = require('../models/Reservation');

function formatDate(date) {
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

async function getHome(req, res) {
  const resources = await resourceModel.getAllResources();
  const reservations = await reservationModel.getAllReservations();

  let draft = {};
  if (req.cookies.reservationDraft) {
    try {
      draft = JSON.parse(req.cookies.reservationDraft);
    } catch {}
  }

  res.render('index', {
    title: 'Rezerwacje zasobów',
    resources,
    reservations,
    draft,
    error: req.query.error || null,
    msg: req.query.msg || null,
    formatDate
  });
}

async function postReserve(req, res) {
  const { resourceId, startDate, endDate } = req.body;

  if (!req.session.user) {
    res.cookie('reservationDraft', JSON.stringify({ resourceId, startDate, endDate }));
    return res.redirect('/login?msg=' + encodeURIComponent('Zaloguj się, aby dokończyć rezerwację. Dane formularza zapisano w ciasteczku.'));
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (end <= start) {
    return res.redirect('/?error=' + encodeURIComponent('Data zakończenia musi być późniejsza niż data rozpoczęcia.'));
  }

  const conflict = await reservationModel.findConflict(resourceId, start, end);

  if (conflict) {
    return res.redirect('/?error=' + encodeURIComponent('Ten zasób jest już zarezerwowany w wybranym terminie.'));
  }

  await reservationModel.createReservation(resourceId, req.session.user, start, end);

  res.clearCookie('reservationDraft');
  res.redirect('/');
}

async function deleteReservation(req, res) {
  if (req.session.user) {
    await reservationModel.deleteReservation(req.params.id, req.session.user);
  }
  res.redirect('/');
}

function postTheme(req, res) {
  const theme = req.body.theme === 'dark' ? 'dark' : 'light';
  res.cookie('theme', theme);
  res.redirect(req.get('Referer') || '/');
}

module.exports = { getHome, postReserve, deleteReservation, postTheme };
