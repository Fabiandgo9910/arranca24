import { h } from '../jsx';
import type { Textos } from '../textos';
import { TitularA, LlamarAhora } from '../componentes/comunes';

/** "Tres razones para elegirnos": 3 columnas en una tarjeta de cristal */
export const Porque = ({ t }: { t: Textos }) => (
  <section id="porque" class="mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-20">
    <div class="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
      <h2 data-aparece class="text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.12]">
        <TitularA texto={t.porQueTitulo} />
      </h2>
      <p data-aparece class="texto-suave max-w-sm text-sm leading-relaxed">{t.misionTexto}</p>
    </div>

    <div class="cristal relative mt-16 grid md:grid-cols-3">
      {t.porQue.map(([titulo, texto], i) => {
        const centro = i === 1; // la columna del medio va destacada en verde
        
        return (
          <div data-aparece class={`relative text-center p-7 md:p-9 ${centro ? 'columna-central z-10 md:-my-7 md:py-16' : 'md:py-12'}`}>
            <p class={`font-display text-lg font-black ${centro ? '' : 'text-lime'}`}>{i + 1}</p>
            <h3 class="mt-5 text-lg leading-snug">{titulo}</h3>
            <p class={`mt-3 text-sm leading-relaxed ${centro ? 'opacity-80' : 'texto-suave'}`}>{texto}</p>
            {centro && (
              <div class="mt-8 border-2 rounded-2xl bg-lime/5 p-4 text-sm leading-relaxed">
                <LlamarAhora t={t} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  </section>
);
