const express = require('express')

const router = express.Router()

const reservasController = require('../controllers/reservas.controller')

router.get('/quarto/:quarto_id', reservasController.listarReservasPorQuarto)
router.post('/', reservasController.cadastrarReserva)
router.delete('/:id', reservasController.excluirReserva)
router.get('/', reservasController.listarReservas)

module.exports = router