const express = require('express')

const router = express.Router()

const quartosController = require('../controllers/quartos.controller')

router.get('/', quartosController.listarQuartos)
router.post('/', quartosController.cadastrarQuarto)
router.delete('/:id', quartosController.excluirQuarto)

module.exports = router