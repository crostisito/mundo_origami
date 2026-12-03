import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const figurasData = [
  {
    nombre: "Barco de Papel",
    dificultad: "Fácil",
    descripcion: "Un clásico navegante de papel hecho a partir de una hoja rectangular o cuadrada.",
    imagen_final: "⛵",
    pasos: [
      {
        numero_paso: 1,
        instruccion: "Coloca una hoja rectangular en posición horizontal y dóblala por la mitad de arriba hacia abajo. Marca bien el pliegue central.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="30" y="20" width="180" height="120" rx="3" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="30" y1="80" x2="210" y2="80" stroke="#c84b31" stroke-width="2" stroke-dasharray="6 4"/>
          <path d="M120 35 L120 68 M113 61 L120 69 L127 61" fill="none" stroke="#c84b31" stroke-width="2.2" stroke-linecap="round"/>
          <text x="120" y="154" text-anchor="middle" font-size="11" fill="#5c5652">Doblar mitad superior hacia abajo</text>
        </svg>`,
      },
      {
        numero_paso: 2,
        instruccion: "Con el doblez hacia arriba, lleva la esquina superior izquierda y la derecha hacia el centro formando dos triángulos.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="30" y="45" width="180" height="75" rx="2" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="120" y1="45" x2="120" y2="120" stroke="#8a817c" stroke-width="1.5" stroke-dasharray="4 4"/>
          <polygon points="30,45 120,45 75,95" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <polygon points="210,45 120,45 165,95" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <path d="M52 55 L95 72 M88 75 L96 72 L92 65" fill="none" stroke="#c84b31" stroke-width="2"/>
          <path d="M188 55 L145 72 M152 75 L144 72 L148 65" fill="none" stroke="#c84b31" stroke-width="2"/>
          <text x="120" y="142" text-anchor="middle" font-size="11" fill="#5c5652">Llevar esquinas superiores al centro</text>
        </svg>`,
      },
      {
        numero_paso: 3,
        instruccion: "Dobla hacia arriba la pestaña inferior frontal y repite el mismo doblez por la parte trasera para formar un gorro.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <polygon points="120,25 45,110 195,110" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <rect x="55" y="110" width="130" height="22" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <line x1="55" y1="110" x2="185" y2="110" stroke="#c84b31" stroke-width="2" stroke-dasharray="5 4"/>
          <path d="M120 128 L120 102 M114 108 L120 100 L126 108" fill="none" stroke="#c84b31" stroke-width="2"/>
          <text x="120" y="152" text-anchor="middle" font-size="11" fill="#5c5652">Subir bordes inferiores en ambos lados</text>
        </svg>`,
      },
      {
        numero_paso: 4,
        instruccion: "Abre la base del gorro y aplánala hasta formar un rombo. Luego lleva las puntas inferiores hacia arriba y vuelve a abrir para sacar el barco.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <polygon points="120,22 25,105 215,105" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <path d="M40,105 Q120,132 200,105 Z" fill="#e6dccb" stroke="#2c2a29" stroke-width="2"/>
          <path d="M85 80 Q120 65 155 80" fill="none" stroke="#c84b31" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="120" y="148" text-anchor="middle" font-size="11" fill="#5c5652">Abrir centro y separar las paredes del casco</text>
        </svg>`,
      },
    ],
  },
  {
    nombre: "Avión Clásico",
    dificultad: "Fácil",
    descripcion: "Un avión de papel aerodinámico y equilibrado, ideal para vuelos cortos en interiores.",
    imagen_final: "✈️",
    pasos: [
      {
        numero_paso: 1,
        instruccion: "Coloca una hoja tamaño carta o A4 en vertical y dóblala a lo largo por la mitad para marcar el eje central. Ábrela de nuevo.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="65" y="18" width="110" height="122" rx="3" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="120" y1="18" x2="120" y2="140" stroke="#c84b31" stroke-width="2" stroke-dasharray="6 4"/>
          <path d="M85 79 Q120 62 155 79" fill="none" stroke="#c84b31" stroke-width="2"/>
          <text x="120" y="155" text-anchor="middle" font-size="11" fill="#5c5652">Marcar línea central y desplegar</text>
        </svg>`,
      },
      {
        numero_paso: 2,
        instruccion: "Dobla las dos esquinas superiores hacia la línea central formando una punta afilada en la parte superior.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="65" y="18" width="110" height="122" rx="3" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="120" y1="18" x2="120" y2="140" stroke="#8a817c" stroke-width="1.5" stroke-dasharray="4 4"/>
          <polygon points="65,18 120,18 120,75" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <polygon points="175,18 120,18 120,75" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <path d="M80 26 L112 46 M160 26 L128 46" fill="none" stroke="#c84b31" stroke-width="2"/>
          <text x="120" y="155" text-anchor="middle" font-size="11" fill="#5c5652">Llevar esquinas superiores al centro</text>
        </svg>`,
      },
      {
        numero_paso: 3,
        instruccion: "Vuelve a plegar los nuevos bordes inclinados hacia el eje central para afinar aún más la nariz del avión.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <polygon points="120,18 65,75 65,140 175,140 175,75" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="120" y1="18" x2="120" y2="140" stroke="#8a817c" stroke-width="1.5" stroke-dasharray="4 4"/>
          <polygon points="120,18 65,75 120,95" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <polygon points="120,18 175,75 120,95" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <path d="M85 68 L112 78 M155 68 L128 78" fill="none" stroke="#c84b31" stroke-width="2"/>
          <text x="120" y="155" text-anchor="middle" font-size="11" fill="#5c5652">Segundo pliegue hacia el eje central</text>
        </svg>`,
      },
      {
        numero_paso: 4,
        instruccion: "Dobla el avión por la mitad hacia afuera y baja ambas alas alineándolas con la base inferior del fuselaje.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <polygon points="210,80 40,35 40,125" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="40" y1="80" x2="210" y2="80" stroke="#c84b31" stroke-width="2" stroke-dasharray="5 4"/>
          <path d="M110 52 L110 74 M105 68 L110 75 L115 68" fill="none" stroke="#c84b31" stroke-width="2"/>
          <text x="120" y="148" text-anchor="middle" font-size="11" fill="#5c5652">Abatir las alas hacia el cuerpo central</text>
        </svg>`,
      },
    ],
  },
  {
    nombre: "Grulla Tradicional",
    dificultad: "Intermedio",
    descripcion: "Símbolo de paz y longevidad en el origami tradicional japonés, partiendo de una base cuadrada.",
    imagen_final: "🕊️",
    pasos: [
      {
        numero_paso: 1,
        instruccion: "Parte de un cuadrado de papel y dóblalo en diagonal en ambos sentidos para marcar una 'X' bien definida en el centro.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="65" y="25" width="110" height="110" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="65" y1="25" x2="175" y2="135" stroke="#c84b31" stroke-width="1.8" stroke-dasharray="5 4"/>
          <line x1="175" y1="25" x2="65" y2="135" stroke="#c84b31" stroke-width="1.8" stroke-dasharray="5 4"/>
          <text x="120" y="152" text-anchor="middle" font-size="11" fill="#5c5652">Marcar diagonales y girar o plegar</text>
        </svg>`,
      },
      {
        numero_paso: 2,
        instruccion: "Colapsa la hoja hacia adentro para obtener una base cuadrada y lleva las esquinas laterales inferiores hacia la línea central.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <polygon points="120,22 65,80 120,138 175,80" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <line x1="120" y1="22" x2="120" y2="138" stroke="#8a817c" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M78 96 L112 84 M162 96 L128 84" fill="none" stroke="#c84b31" stroke-width="2"/>
          <text x="120" y="154" text-anchor="middle" font-size="11" fill="#5c5652">Llevar bordes inferiores al centro</text>
        </svg>`,
      },
      {
        numero_paso: 3,
        instruccion: "Levanta la punta inferior y llévala hacia arriba siguiendo los pliegues marcados (pétalo fold); repite por el otro lado.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <polygon points="120,20 82,80 120,136 158,80" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <polygon points="120,45 96,80 120,136 144,80" fill="#f3ede2" stroke="#2c2a29" stroke-width="1.8"/>
          <path d="M120 125 L120 52 M114 58 L120 50 L126 58" fill="none" stroke="#c84b31" stroke-width="2.2"/>
          <text x="120" y="154" text-anchor="middle" font-size="11" fill="#5c5652">Subir punta inferior formando los extremos</text>
        </svg>`,
      },
      {
        numero_paso: 4,
        instruccion: "Dobla un extremo hacia abajo para formar la cabeza y el otro hacia arriba para la cola; finalmente abre las alas con suavidad.",
        svg_diagrama: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <polyline points="45,55 95,85 155,85 205,40" fill="none" stroke="#2c2a29" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polygon points="95,85 125,28 155,85" fill="#fffdf9" stroke="#2c2a29" stroke-width="2"/>
          <polygon points="45,55 58,62 52,70" fill="#c84b31"/>
          <text x="120" y="148" text-anchor="middle" font-size="11" fill="#5c5652">Formar cuello, cabeza, cola y desplegar alas</text>
        </svg>`,
      },
    ],
  },
];

async function main() {
  for (const figura of figurasData) {
    const existente = await prisma.figura.findFirst({
      where: { nombre: figura.nombre },
    });

    if (!existente) {
      await prisma.figura.create({
        data: {
          nombre: figura.nombre,
          dificultad: figura.dificultad,
          descripcion: figura.descripcion,
          imagen_final: figura.imagen_final,
          pasos: {
            create: figura.pasos,
          },
        },
      });
    }
  }
  console.log("Seed completado: figuras de origami cargadas.");
}

main()
  .catch((e) => {
    console.error("Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });