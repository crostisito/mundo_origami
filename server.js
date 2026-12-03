import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Obtener todas las figuras (con conteo de pasos)
app.get("/api/figuras", async (req, res) => {
  try {
    const figuras = await prisma.figura.findMany({
      orderBy: { id: "asc" },
      include: {
        _count: {
          select: { pasos: true },
        },
      },
    });
    res.json(figuras);
  } catch (error) {
    console.error("Error al obtener figuras:", error);
    res.status(500).json({ error: "Error interno al consultar las figuras." });
  }
});

// Obtener una figura específica con sus pasos ordenados secuencialmente
app.get("/api/figuras/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "El ID de la figura debe ser un número válido." });
  }

  try {
    const figura = await prisma.figura.findUnique({
      where: { id },
      include: {
        pasos: {
          orderBy: { numero_paso: "asc" },
        },
      },
    });

    if (!figura) {
      return res.status(404).json({ error: "Figura no encontrada." });
    }

    res.json(figura);
  } catch (error) {
    console.error("Error al obtener detalle de figura:", error);
    res.status(500).json({ error: "Error interno al consultar la figura." });
  }
});

app.listen(PORT, () => {
  console.log(`Mundo Origami ejecutándose en http://localhost:${PORT}`);
});