const catalogView = document.getElementById("catalog-view");
const tutorialView = document.getElementById("tutorial-view");
const figuresGrid = document.getElementById("figures-grid");
const statusMessage = document.getElementById("status-message");
const brandHomeBtn = document.getElementById("brand-home");
const backBtn = document.getElementById("back-btn");

const tutorialTitle = document.getElementById("tutorial-title");
const tutorialDesc = document.getElementById("tutorial-desc");
const tutorialBadge = document.getElementById("tutorial-badge");
const stepCounter = document.getElementById("step-counter");
const progressBar = document.getElementById("progress-bar");
const svgStage = document.getElementById("svg-stage");
const stepLabel = document.getElementById("step-label");
const stepInstruction = document.getElementById("step-instruction");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentFigure = null;
let currentStepIndex = 0;

function getBadgeClass(dificultad) {
  const normalized = dificultad.toLowerCase();
  if (normalized.includes("fácil") || normalized.includes("facil")) {
    return "badge badge--fácil";
  }
  return "badge badge--intermedio";
}

async function loadFigures() {
  statusMessage.hidden = false;
  statusMessage.textContent = "Cargando figuras desde el servidor...";
  figuresGrid.hidden = true;

  try {
    const response = await fetch("/api/figuras");
    if (!response.ok) {
      throw new Error("No se pudieron cargar las figuras.");
    }

    const figuras = await response.json();

    if (!figuras.length) {
      statusMessage.textContent = "No hay figuras registradas aún. Ejecuta el script de seed.";
      return;
    }

    statusMessage.hidden = true;
    figuresGrid.hidden = false;
    figuresGrid.innerHTML = "";

    figuras.forEach((figura) => {
      const totalPasos = figura._count?.pasos ?? 0;
      const card = document.createElement("article");
      card.className = "figure-card";

      card.innerHTML = `
        <div>
          <div class="figure-card__top">
            <span class="figure-card__icon" aria-hidden="true">${figura.imagen_final}</span>
            <span class="${getBadgeClass(figura.dificultad)}">${figura.dificultad}</span>
          </div>
          <h2 class="figure-card__title">${figura.nombre}</h2>
          <p class="figure-card__desc">${figura.descripcion}</p>
        </div>
        <div class="figure-card__footer">
          <span>${totalPasos} ${totalPasos === 1 ? "paso" : "pasos"}</span>
          <button class="btn btn--primary" type="button" data-id="${figura.id}">Comenzar</button>
        </div>
      `;

      const startBtn = card.querySelector("button[data-id]");
      startBtn.addEventListener("click", () => openTutorial(figura.id));

      figuresGrid.appendChild(card);
    });
  } catch (error) {
    statusMessage.hidden = false;
    statusMessage.textContent = `Error: ${error.message}`;
  }
}

async function openTutorial(figuraId) {
  try {
    const response = await fetch(`/api/figuras/${figuraId}`);
    if (!response.ok) {
      throw new Error("No se pudo cargar el tutorial de esta figura.");
    }

    currentFigure = await response.json();
    currentStepIndex = 0;

    catalogView.hidden = true;
    tutorialView.hidden = false;

    renderStep();
  } catch (error) {
    alert(error.message);
  }
}

function renderStep() {
  if (!currentFigure || !currentFigure.pasos.length) return;

  const pasos = currentFigure.pasos;
  const paso = pasos[currentStepIndex];
  const total = pasos.length;

  tutorialTitle.textContent = currentFigure.nombre;
  tutorialDesc.textContent = currentFigure.descripcion;
  tutorialBadge.className = getBadgeClass(currentFigure.dificultad);
  tutorialBadge.textContent = currentFigure.dificultad;

  stepCounter.textContent = `Paso ${currentStepIndex + 1} de ${total}`;
  stepLabel.textContent = `PASO ${paso.numero_paso}`;
  stepInstruction.textContent = paso.instruccion;
  svgStage.innerHTML = paso.svg_diagrama;

  const porcentaje = ((currentStepIndex + 1) / total) * 100;
  progressBar.style.width = `${porcentaje}%`;

  prevBtn.disabled = currentStepIndex === 0;
  nextBtn.textContent = currentStepIndex === total - 1 ? "Finalizar ✓" : "Siguiente →";
}

prevBtn.addEventListener("click", () => {
  if (currentStepIndex > 0) {
    currentStepIndex -= 1;
    renderStep();
  }
});

nextBtn.addEventListener("click", () => {
  if (!currentFigure) return;
  if (currentStepIndex < currentFigure.pasos.length - 1) {
    currentStepIndex += 1;
    renderStep();
  } else {
    showCatalog();
  }
});

function showCatalog() {
  currentFigure = null;
  tutorialView.hidden = true;
  catalogView.hidden = false;
  loadFigures();
}

backBtn.addEventListener("click", showCatalog);
brandHomeBtn.addEventListener("click", showCatalog);

loadFigures();