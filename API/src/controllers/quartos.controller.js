const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function listarQuartos(req, res) {
  try {
    const quartos = await prisma.quartos.findMany()

    res.json(quartos)
  } catch (error) {

    res.status(500).json({ error: 'Não encontramos nenhum quarto!' })
  }
}

async function cadastrarQuarto(req, res) {
  const { numero, tipo } = req.body

  if (!numero || !tipo) {
    return res.status(400).json({ error: 'É necessário preencher todas as informações!' })
  }

  try {
    const quarto = await prisma.quartos.create({

      data: { numero, tipo }
    })
    res.status(201).json(quarto)
  } catch (error) {
    res.status(500).json({ error: 'Não é possível cadastrar um quarto!' })
  }
}

async function excluirQuarto(req, res) {
  const { id } = req.params

  try {
    await prisma.reservas.deleteMany({ where: { quarto_id: Number(id) } })
    
    await prisma.quartos.delete({ where: { id: Number(id) } })

    return res.status(200).json({ message: "Quarto excluido!" })
  } catch (err) {
    return res.status(500).json({ error: "Não foi possível excluir o quarto!" })
  }
}

module.exports = {
  listarQuartos,
  cadastrarQuarto,
  excluirQuarto
}