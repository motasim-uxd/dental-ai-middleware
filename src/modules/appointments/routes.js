const router = require('express').Router();
const controller = require('./controller');

router.post('/book', controller.bookAppointment);

module.exports = router;
