-- CreateTable
CREATE TABLE "Figura" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "dificultad" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "imagen_final" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Paso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "numero_paso" INTEGER NOT NULL,
    "instruccion" TEXT NOT NULL,
    "svg_diagrama" TEXT NOT NULL,
    "figuraId" INTEGER NOT NULL,
    CONSTRAINT "Paso_figuraId_fkey" FOREIGN KEY ("figuraId") REFERENCES "Figura" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Paso_figuraId_numero_paso_key" ON "Paso"("figuraId", "numero_paso");
