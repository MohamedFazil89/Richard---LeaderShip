import { gsap } from 'gsap';
import type { GameMechanic, MechanicController } from './types';

const BEAT_SECONDS = 0.9;
const TOTAL_STEPS = 8;

export const rhythmMechanic: GameMechanic = {
  mount(root) {
    const marker = root.querySelector<SVGCircleElement>('[data-beat-marker]');
    const figures = gsap.utils.toArray<SVGGElement>('[data-team-figure]', root);
    const figureTransforms = figures.map((figure) => figure.getAttribute('transform'));
    if (!marker || figures.length !== 5) {
      throw new Error('Walk as one SVG is missing required game elements.');
    }

    let elapsed = 0;
    let steps = 0;
    let running = false;
    let finished = false;
    let coordinated = false;
    let finishCallback = () => {};
    const idle = gsap.to(figures, {
      y: -3,
      duration: 0.6,
      stagger: 0.08,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    });

    const updateFrame = () => {
      if (!running || finished) return;
      const frame = Math.min(gsap.ticker.deltaRatio(), 2);
      elapsed += frame / 60;
      const angle = (elapsed / BEAT_SECONDS) * Math.PI * 2 - Math.PI / 2;
      marker.setAttribute('cx', String(460 + Math.cos(angle) * 220));
      marker.setAttribute('cy', String(300 + Math.sin(angle) * 145));
    };

    const step = () => {
      if (!running || finished) return;
      const position = elapsed % BEAT_SECONDS;
      const distanceFromBeat = Math.min(position, BEAT_SECONDS - position);
      const inTime = distanceFromBeat <= (coordinated ? 0.34 : 0.2);
      steps += 1;
      root.dataset.steps = String(steps);
      root.dataset.beat = inTime ? 'in-time' : 'off-beat';
      if (inTime) {
        gsap.to(figures, { y: -7, duration: 0.16, stagger: 0.04, yoyo: true, repeat: 1, ease: 'power1.out' });
      } else {
        const figure = figures[(steps - 1) % figures.length];
        gsap.to(figure, { rotation: -12, transformOrigin: '50% 50%', duration: 0.14, yoyo: true, repeat: 1 });
      }
      if (steps >= TOTAL_STEPS) controller.finish();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.code === 'Space' || event.key === ' ') && !event.repeat) {
        event.preventDefault();
        step();
      }
    };

    const controller: MechanicController = {
      start() {
        if (finished || running) return;
        running = true;
        idle.play();
        gsap.ticker.add(updateFrame);
      },
      pause() {
        if (!running) return;
        running = false;
        idle.pause();
        gsap.ticker.remove(updateFrame);
      },
      reset() {
        this.pause();
        elapsed = 0;
        steps = 0;
        running = false;
        finished = false;
        coordinated = false;
        root.dataset.call = 'false';
        root.dataset.steps = '0';
        root.dataset.beat = '';
        delete root.dataset.finished;
        marker.setAttribute('cx', '460');
        marker.setAttribute('cy', '155');
        gsap.killTweensOf(figures);
        gsap.set(figures, { clearProps: 'transform' });
        figures.forEach((figure, index) => {
          const transform = figureTransforms[index];
          if (transform) figure.setAttribute('transform', transform);
        });
        idle.pause(0);
      },
      move() {},
      act(action) {
        if (action === 'tap') step();
      },
      setCall(active) {
        coordinated = active;
        root.dataset.call = String(active);
      },
      finish() {
        if (finished) return;
        finished = true;
        this.pause();
        root.dataset.finished = 'true';
        gsap.timeline({ onComplete: () => finishCallback() })
          .to(figures, { y: -10, duration: 0.2, stagger: 0.05, yoyo: true, repeat: 1, ease: 'power2.out' });
      },
      destroy() {
        this.pause();
        root.removeEventListener('keydown', onKeyDown);
        idle.kill();
        gsap.killTweensOf(figures);
      },
      onFinish(callback) {
        finishCallback = callback;
      },
    };

    root.addEventListener('keydown', onKeyDown);
    controller.reset();
    return controller;
  },
};
