const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');

router.get('/', reservationController.getHome);
router.post('/reserve', reservationController.postReserve);
router.post('/reserve/:id/delete', reservationController.deleteReservation);
router.post('/theme', reservationController.postTheme);

module.exports = router;
