const express = require('express');
const valuesController = require('../controllers/valuesController');

const router = express.Router();

router.get('/Get', valuesController.getAll);
router.get('/Get/:id', valuesController.getOne);
router.post('/Post', valuesController.create);
router.put('/Put/:id', valuesController.update);
router.delete('/Delete/:id', valuesController.remove);

module.exports = router;
