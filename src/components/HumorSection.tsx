import React from 'react';

export const HumorSection: React.FC = () => {
  return (
    <section
      id="que-es-esto"
      aria-labelledby="humor-section-heading"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16"
    >
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs">
        <div aria-hidden="true" className="flex h-1 w-full">
          <span className="w-1/3 bg-[#0039A6]" />
          <span className="w-1/3 bg-[#E5E3DC]" />
          <span className="w-1/3 bg-[#D52B1E]" />
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D52B1E]">
                Manifiesto original
              </p>
              <h2
                id="humor-section-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#14161B] sm:text-3xl"
              >
                ¿Y esta cuestión qué es?
              </h2>

              <blockquote className="mt-6 rounded-xl border border-neutral-200 bg-[#F4F3EF] p-6">
                <p className="font-display text-lg font-bold leading-snug text-[#14161B] sm:text-xl">
                  «el diccionario para las cuestiones que sirven para decir cuestiones que a veces en algunas reuniones nos toca defendernos ante cuestiones de idioma de los wueones»
                </p>
                <footer className="mt-4 text-xs font-semibold text-neutral-600">
                  — Batpichon, creador del proyecto
                </footer>
              </blockquote>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#111318] p-6 text-neutral-100 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Hecho para hablar y entender Chile sin laterío académico
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                Aquí reunimos palabras, modismos y frases reales del español chileno con ejemplos cotidianos, variantes regionales y la picardía propia de la calle.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-neutral-200">
                <li>
                  <strong className="text-white">Para chilenos:</strong> consultar, compartir y defender cómo hablamos.
                </li>
                <li>
                  <strong className="text-white">Para extranjeros:</strong> sobrevivir a una conversa chilena sin quedar colgado.
                </li>
                <li>
                  <strong className="text-white">Próxima etapa:</strong> registro con Google para proponer palabras nuevas con moderación comunitaria.
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 text-xs text-neutral-400">
              EN CHILENO Y QUÉ WA? · by Batpichon
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
