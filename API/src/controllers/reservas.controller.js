const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function listarReservasPorQuarto(req, res) {
    const quarto_id = parseInt(req.params.quarto_id)

    try {
        const reservas = await prisma.reservas.findMany({
            where: { quarto_id }
        })
        res.json(reservas)
    } catch (error) {
        res.status(500).json({ error: 'Não foi possível encontrar a reserva!' })
    }
}

async function cadastrarReserva(req, res) {
    const { hospede, data_entrada, data_saida, quarto_id } = req.body

    if (!hospede || !data_entrada || !data_saida || !quarto_id) {
        return res.status(400).json({ error: "Campos obrigatórios incompletos" })
    }

    try {
        const reserva = await prisma.reservas.create({
            data: {
                hospede,
                data_entrada: new Date(data_entrada),
                data_saida: new Date(data_saida),
                quarto_id: Number(quarto_id)
            }
        })

        return res.status(201).json(reserva)
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: "Erro ao criar reserva" })
    }
}

async function excluirReserva(req, res) {
    const id = parseInt(req.params.id)

    try {
        await prisma.reservas.delete({ where: { id } })
        res.json({ message: 'Reserva excluída!' })
    } catch (error) {
        res.status(500).json({ error: 'Erro ao excluir!' })
    }
}

async function listarReservas(req, res) {
    try {
        const reservas = await prisma.reservas.findMany({
            include: {
                quarto: true
            }
        })

        res.json(reservas)
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar reservas' })
    }
}

module.exports = {
  listarReservas,
  listarReservasPorQuarto,
  cadastrarReserva,
  excluirReserva
}