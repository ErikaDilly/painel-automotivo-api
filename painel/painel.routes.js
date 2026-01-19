const express = require("express");
const painel = require("./painel");

const router = express.Router();

/**
 * @swagger
 * /painel/status:
 *   get:
 *     summary: Retorna o status atual do painel
 *     tags: [Painel]
 *     responses:
 *       200:
 *         description: Estado atual das luzes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 alerta:
 *                   type: string
 *                   example: ACESO
 *                 farol:
 *                   type: string
 *                   example: DESLIGADO
 *                 seta:
 *                   type: string
 *                   example: ESQUERDA
 */
router.get("/status", (req, res) => {
  res.json(painel.status());
});

/**
 * @swagger
 * /painel/alerta:
 *   post:
 *     summary: Liga ou desliga o alerta
 *     tags: [Painel]
 *     responses:
 *       200:
 *         description: Alerta alternado com sucesso
 */
router.post("/alerta", (req, res) => {
  painel.alternar("alerta");
  res.json({ mensagem: "Alerta alternado" });
});

/**
 * @swagger
 * /painel/farol:
 *   post:
 *     summary: Liga ou desliga o farol
 *     tags: [Painel]
 *     responses:
 *       200:
 *         description: Farol alternado com sucesso
 */
router.post("/farol", (req, res) => {
  painel.alternar("farol");
  res.json({ mensagem: "Farol alternado" });
});

/**
 * @swagger
 * /painel/seta:
 *   post:
 *     summary: Liga ou desliga a seta
 *     tags: [Painel]
 *     responses:
 *       200:
 *         description: Seta alternada com sucesso
 */
router.post("/seta", (req, res) => {
  painel.alternar("seta");
  res.json({ mensagem: "Seta alternada" });
});

module.exports = router;
