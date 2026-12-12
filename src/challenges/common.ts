export type CProps<T> = {
  c: T;
  name: string; // nombre del jugador (para la regla noName)
  /** Error dentro del reto: quita un corazón y muestra la explicación. */
  onMistake: (why: string) => void;
  /** Acierto parcial: muestra la explicación en verde (sin terminar el reto). */
  onHint: (why: string) => void;
  /** Reto terminado. failed = se respondió mal (quiz): quita un corazón. */
  onSolve: (why: string, failed?: boolean) => void;
};
