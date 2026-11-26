export type Exercise = { id: string; name: string; sets: number; reps: string; load: string; rest: number };
export type Workout = { day: string; title: string; exercises: Exercise[] };
export const workouts: Workout[] = [
  { day: "Segunda-feira", title: "Lower A — Inferiores", exercises: [
    { id: "squat-a", name: "Agachamento livre", sets: 4, reps: "5", load: "30–40 kg total", rest: 240 },
    { id: "leg-press", name: "Leg press 45°", sets: 3, reps: "5–6", load: "50 kg", rest: 180 },
    { id: "extension", name: "Cadeira extensora", sets: 2, reps: "6–8", load: "40–50 kg", rest: 120 },
    { id: "leg-curl-a", name: "Mesa flexora", sets: 2, reps: "8", load: "30–40 kg", rest: 120 },
    { id: "calf-a", name: "Panturrilha em pé", sets: 3, reps: "8", load: "50 kg", rest: 120 },
    { id: "abs-a", name: "Abdominal remador", sets: 3, reps: "10", load: "Peso corporal", rest: 90 },
  ] },
  { day: "Terça-feira", title: "Upper A — Superiores", exercises: [
    { id: "bench-a", name: "Supino reto", sets: 4, reps: "5", load: "50–55 kg total", rest: 240 },
    { id: "pull-a", name: "Puxada alta com barra aberta", sets: 3, reps: "5", load: "45–50 kg ou peso corporal (barra fixa)", rest: 180 },
    { id: "row-triangle", name: "Remada baixa com triângulo", sets: 3, reps: "5–6", load: "45–50 kg", rest: 180 },
    { id: "press", name: "Desenvolvimento militar", sets: 3, reps: "5", load: "15–20 kg total", rest: 180 },
    { id: "curl-a", name: "Rosca direta com halteres", sets: 2, reps: "6–8", load: "12 kg por mão", rest: 120 },
    { id: "triceps-rope", name: "Tríceps corda", sets: 2, reps: "8", load: "15–20 kg", rest: 120 },
    { id: "lateral", name: "Elevação lateral", sets: 2, reps: "8–10", load: "4–6 kg por mão", rest: 120 },
  ] },
  { day: "Quinta-feira", title: "Lower B — Inferiores", exercises: [
    { id: "rdl", name: "Levantamento terra romeno", sets: 4, reps: "5", load: "30–40 kg total", rest: 240 },
    { id: "squat-b", name: "Agachamento livre", sets: 2, reps: "5", load: "25–35 kg total", rest: 180 },
    { id: "hip-thrust", name: "Elevação pélvica", sets: 3, reps: "6", load: "40–50 kg total", rest: 180 },
    { id: "leg-curl", name: "Mesa flexora", sets: 2, reps: "6–8", load: "30–40 kg", rest: 120 },
    { id: "abductor", name: "Cadeira abdutora", sets: 2, reps: "8", load: "30–40 kg", rest: 120 },
    { id: "calf-b", name: "Panturrilha em pé", sets: 3, reps: "8", load: "50 kg", rest: 120 },
    { id: "abs-b", name: "Abdominal remador", sets: 3, reps: "10", load: "Peso corporal", rest: 90 },
  ] },
  { day: "Sexta-feira", title: "Upper B — Superiores", exercises: [
    { id: "bench-b", name: "Supino reto", sets: 3, reps: "5", load: "45–50 kg total", rest: 180 },
    { id: "row-low", name: "Remada baixa com barra aberta", sets: 3, reps: "5–6", load: "40–45 kg", rest: 180 },
    { id: "bench-incline", name: "Supino inclinado", sets: 3, reps: "6", load: "35–40 kg total", rest: 180 },
    { id: "pull-b", name: "Puxada alta com triângulo", sets: 3, reps: "5–6", load: "45–50 kg", rest: 180 },
    { id: "hammer", name: "Rosca martelo", sets: 2, reps: "6–8", load: "10–12 kg por mão", rest: 120 },
    { id: "french", name: "Tríceps francês", sets: 2, reps: "8", load: "8–12 kg total", rest: 120 },
    { id: "reverse-fly", name: "Crucifixo invertido na máquina", sets: 2, reps: "8–10", load: "15–20 kg", rest: 120 },
    { id: "farmer-walk", name: "Caminhada do fazendeiro", sets: 2, reps: "20–30 segundos", load: "12–16 kg por mão", rest: 120 },
  ] },
];
