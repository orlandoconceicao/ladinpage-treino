# FORJA — Strength Training

Site simples para consultar quatro treinos de força pelo celular: Lower A, Upper A, Lower B e Upper B. O dia de treino atual é selecionado automaticamente; nos demais dias, o site abre em Lower A.

Os exercícios, séries, repetições, cargas sugeridas e intervalos ficam em `src/data/workouts.ts`. A imagem fornecida está em `public/forja-reference.png`.

## Executar

```bash
npm install
npm run dev
```

## Validar

```bash
npm run lint
npm run build
```

Projeto em React, TypeScript, Vite, Tailwind CSS e Framer Motion. Não há conta, backend nem registro de treino.
