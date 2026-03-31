const router = require('express').Router();
const controller = require('./controller');

router.post('/queue', controller.queue);

module.exports = router;
