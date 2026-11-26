import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Dumbbell } from "lucide-react";
import { workouts } from "./data/workouts";

const currentTrainingDay = () => {
  const day = new Date().getDay();
  return ({ 1: 0, 2: 1, 4: 2, 5: 3 } as Record<number, number>)[day] ?? 0;
};

function restLabel(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return remainder ? minutes + " min " + remainder + " s" : minutes + (minutes === 1 ? " minuto" : " minutos");
}

function App() {
  const [selected, setSelected] = useState(currentTrainingDay);
  const listRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const workout = workouts[selected];

  const chooseDay = (index: number) => {
    setSelected(index);
    requestAnimationFrame(() => listRef.current?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    }));
  };

  return (
    <>
      <main>
        <section className="hero wrap" aria-labelledby="site-title">
          <h1 id="site-title" className="sr-only">FORJA — STRENGTH TRAINING. FORÇA. DISCIPLINA. PROGRESSÃO.</h1>
          <div className="hero-visual">
            <img
              className="hero-image"
              src="/forja-reference.png"
              alt="FORJA — STRENGTH TRAINING. FORÇA. DISCIPLINA. PROGRESSÃO. Treine pesado. Evolua com consistência."
              fetchPriority="high"
            />
          </div>
        </section>

        <section className="training wrap" aria-label="Dias de treinamento">
          <div className="days" role="group" aria-label="Selecione o dia">
            {workouts.map((day, index) => (
              <button
                className={"day-button" + (selected === index ? " selected" : "")}
                key={day.day}
                type="button"
                aria-pressed={selected === index}
                onClick={() => chooseDay(index)}
              >
                <Dumbbell aria-hidden="true" size={27} strokeWidth={2.6} />
                <span>{day.day.replace("-feira", "").toUpperCase()}</span>
                <strong>{day.title.split(" — ")[0].toUpperCase()}</strong>
              </button>
            ))}
          </div>

          <div className="workout" ref={listRef}>
            <div className="workout-heading">
              <p>{workout.day.toUpperCase()}</p>
              <h2>{workout.title}</h2>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={workout.day}
                className="exercise-list"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {workout.exercises.map((exercise) => (
                  <article className="exercise-card" key={exercise.id}>
                    <h3>{exercise.name}</h3>
                    <p className="prescription">{exercise.sets} séries × {exercise.reps} {exercise.reps.includes("segundos") ? "" : "repetições"}</p>
                    <div className="exercise-meta">
                      <p><span>Carga sugerida</span><strong>{exercise.load}</strong></p>
                      <p><span>Descanso</span><strong>{restLabel(exercise.rest)}</strong></p>
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
      <footer>FORJA — STRENGTH TRAINING</footer>
    </>
  );
}

export default App;
