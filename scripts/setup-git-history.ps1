# Crea historial progresivo (5 commits + ramas por etapa) y empuja a GitHub.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

if (Test-Path .git) { Remove-Item -Recurse -Force .git }

git init
git checkout -b main
git remote add origin https://github.com/JuanTabares15/Canchas-tabares.git

New-Item -ItemType Directory -Force -Path .git-backup | Out-Null
Copy-Item src/app/layout.tsx .git-backup/layout.tsx
Copy-Item src/app/page.tsx .git-backup/page.tsx

# --- Etapa 1: chore/inicializar-proyecto ---
git checkout -b chore/inicializar-proyecto

@'
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Canchas Tabares",
  description: "Alquiler de canchas sintéticas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
'@ | Set-Content -Encoding utf8 src/app/layout.tsx

@'
export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold text-green-800">Canchas Tabares</h1>
      <p className="mt-2 text-green-700">Proyecto inicializado.</p>
    </main>
  );
}
'@ | Set-Content -Encoding utf8 src/app/page.tsx

git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs .gitignore src/app/globals.css src/app/layout.tsx src/app/page.tsx
git commit -m "chore: inicializar proyecto Next.js y Prisma"

git checkout main
git merge chore/inicializar-proyecto --no-ff -m "merge: etapa 1 - inicializar proyecto"
git branch -d chore/inicializar-proyecto 2>$null

# --- Etapa 2: feat/db-modelo-seed ---
git checkout -b feat/db-modelo-seed main

git add prisma/schema.prisma prisma/seed.ts src/lib/prisma.ts .env.example
git commit -m "feat(db): modelo Cancha y Reserva con seed"

git checkout main
git merge feat/db-modelo-seed --no-ff -m "merge: etapa 2 - modelo y seed"

# --- Etapa 3: feat/api-canchas ---
git checkout -b feat/api-canchas main

git add src/lib/reservas.ts src/app/api/canchas/
git commit -m "feat(api): endpoints de canchas y disponibilidad"

git checkout main
git merge feat/api-canchas --no-ff -m "merge: etapa 3 - API canchas"

# --- Etapa 4: feat/api-reservas ---
git checkout -b feat/api-reservas main

git add src/app/api/reservas/
git commit -m "feat(api): crear y cancelar reservas"

git checkout main
git merge feat/api-reservas --no-ff -m "merge: etapa 4 - API reservas"

# --- Etapa 5: feat/ui (restaurar UI completa) ---
git checkout -b feat/ui main

Copy-Item .git-backup/layout.tsx src/app/layout.tsx -Force
Copy-Item .git-backup/page.tsx src/app/page.tsx -Force
Remove-Item -Recurse -Force .git-backup

git add src/app/layout.tsx src/app/page.tsx src/app/canchas/ src/app/mis-reservas/ src/components/ src/lib/format.ts README.md
git commit -m "feat(ui): listado, formulario de reserva y mis reservas"

git checkout main
git merge feat/ui --no-ff -m "merge: etapa 5 - interfaz de usuario"

Write-Host "`nHistorial creado. Ramas de etapa:"
git branch -a
Write-Host "`nLog:"
git log --oneline --graph -15
