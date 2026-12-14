import { gsap } from 'gsap';
import type { GameMechanic, MechanicController } from './types';

export const sequenceMechanic: GameMechanic = {
  mount(root) {
    const deck = root.querySelector<SVGGElement>('[data-bridge-deck]');
    const pieces = gsap.utils.toArray<SVGRectElement>('[data-bridge-piece]', root);
    const figures = gsap.utils.toArray<SVGGElement>('[data-team-figure]', root);
    const figureTransforms = figures.map((figure) => figure.getAttribute('transform'));
    if (!deck || pieces.length !== 5 || figures.length !== 3) {
      throw new Error('Build the bridge SVG is missing required game elements.');
    }

    let running = false;
    let finished = false;
    let choice: 'plan' | 'start-now' | null = null;
    let placed = 0;
    let finishCallback = () => {};
    const idle = gsap.to(figures, {
      y: -2,
      duration: 1.1,
      stagger: 0.12,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    });

    const controller: MechanicController = {
      start() {
        if (finished || running) return;
        running = true;
        idle.play();
      },
      pause() {
        running = false;
        idle.pause();
      },
      reset() {
        this.pause();
        finished = false;
        choice = null;
        placed = 0;
        root.dataset.strategy = '';
        root.dataset.call = 'false';
        delete root.dataset.finished;
        pieces.forEach((piece) => {
          piece.style.visibility = 'hidden';
          gsap.set(piece, { clearProps: 'transform' });
        });
        gsap.set(deck, { clearProps: 'transform' });
        gsap.set(figures, { clearProps: 'transform' });
        figures.forEach((figure, index) => {
          const transform = figureTransforms[index];
          if (transform) figure.setAttribute('transform', transform);
        });
        idle.pause(0);
      },
      move() {},
      act(action) {
        if (!running || finished) return;
        if (choice === null && (action === 'plan' || action === 'start-now')) {
          choice = action;
          root.dataset.strategy = choice;
          if (choice === 'start-now') {
            gsap.to(deck, { rotation: 4, transformOrigin: '50% 50%', duration: 0.35 });
            gsap.to(figures[1], { rotation: -5, transformOrigin: '50% 50%', duration: 0.3 });
          } else {
            gsap.to(deck, { rotation: 0, transformOrigin: '50% 50%', duration: 0.35 });
          }
          return;
        }
        if (action !== 'place' || choice === null) return;
        const piece = pieces[placed];
        if (!piece) return;
        piece.style.visibility = 'visible';
        gsap.fromTo(piece, { scaleY: 0.2, transformOrigin: '50% 50%' }, { scaleY: 1, duration: 0.28, ease: 'back.out(1.7)' });
        const carrier = figures[placed % figures.length];
        gsap.fromTo(carrier, { x: 0 }, { x: choice === 'plan' ? 10 : -10, duration: 0.2, yoyo: true, repeat: 1, overwrite: 'auto' });
        if (choice === 'start-now' && placed > 0) {
          gsap.to(deck, {
            rotation: placed % 2 === 0 ? 5 : -4,
            transformOrigin: '50% 50%',
            duration: 0.22,
            yoyo: true,
            repeat: 1,
          });
          gsap.to(figures[placed % figures.length], { rotation: placed % 2 === 0 ? 8 : -8, duration: 0.18, yoyo: true, repeat: 1 });
        } else {
          gsap.to(deck, { rotation: 0, transformOrigin: '50% 50%', duration: 0.25 });
        }
        placed += 1;
        root.dataset.piecesPlaced = String(placed);
        if (placed === pieces.length) this.finish();
      },
      setCall(active) {
        root.dataset.call = String(active);
      },
      finish() {
        if (finished) return;
        finished = true;
        this.pause();
        root.dataset.finished = 'true';
        gsap.timeline({ onComplete: () => finishCallback() })
          .to(figures, { y: -8, duration: 0.22, stagger: 0.06, yoyo: true, repeat: 1, ease: 'power2.out' });
      },
      destroy() {
        this.pause();
        idle.kill();
        gsap.killTweensOf([...figures, deck, ...pieces]);
      },
      onFinish(callback) {
        finishCallback = callback;
      },
    };

    pieces.forEach((piece) => { piece.style.visibility = 'hidden'; });
    root.dataset.strategy = '';
    root.dataset.piecesPlaced = '0';
    return controller;
  },
};
