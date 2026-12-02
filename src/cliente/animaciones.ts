// ANIMACIONES con GSAP (se compila a public/js/animaciones.js)
//   · Entrada de la portada
//   · Elementos que flotan
//   · Aparición al hacer scroll (todo lo que lleve data-aparece)
//   · Dibujo de la curva de "Nosotros"
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Si el visitante prefiere menos movimiento, no animamos nada
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);

  // 1) Entrada de la portada: las líneas del lema suben y el resto aparece
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from('.linea-lema', { yPercent: 110, duration: 0.9, stagger: 0.14 })
    .from('.entra', { y: 22, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=.6')
    .from('.bateria', { y: 70, scale: 0.92, opacity: 0, duration: 1.5 }, '-=1.1')
    .from('.cristal.flota', { opacity: 0, y: 16, duration: 0.9, stagger: 0.12 }, '-=.9')
    .from('.fantasma', { x: 80, opacity: 0, duration: 1.2 }, '-=1.2');

  // 2) Flotar: cada elemento sube y baja despacio, con un ritmo distinto
  gsap.utils.toArray<HTMLElement>('.flota').forEach((elemento, i) => {
    gsap.to(elemento, {
      y: i % 2 ? -9 : 9,
      duration: 4.2 + i * 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  });

  // 3) Aparecer al hacer scroll
  gsap.set('[data-aparece]', { opacity: 0, y: 34 });
  ScrollTrigger.batch('[data-aparece]', {
    start: 'top 90%',
    once: true,
    onEnter: (elementos) => gsap.to(elementos, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }),
  });

  // 4) La curva de "Nosotros" se dibuja y las monedas aparecen
  const curva = document.querySelector<SVGPathElement>('#curva');
  if (curva) {
    const largo = curva.getTotalLength();
    gsap.set(curva, { strokeDasharray: largo, strokeDashoffset: largo });
    const disparador = { trigger: '#nosotros', start: 'top 65%', once: true };
    gsap.to(curva, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: disparador });
    gsap.from('.moneda', { scale: 0, duration: 0.6, stagger: 0.45, delay: 0.4, ease: 'back.out(2)', scrollTrigger: disparador });
  }
}
