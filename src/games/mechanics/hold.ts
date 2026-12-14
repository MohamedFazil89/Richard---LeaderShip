import { gsap } from 'gsap';
import type { GameMechanic, MechanicController } from './types';

const HOLD_TO_FINISH = 4.5;

export const holdMechanic: GameMechanic = {
  mount(root) {
    const pole = root.querySelector<SVGGElement>('[data-lift-pole]');
    const meter = root.querySelector<SVGRectElement>('[data-lift-meter]');
    const figures = gsap.utils.toArray<SVGGElement>('[data-lift-figure]', root);
    const figureTransforms = figures.map((figure) => figure.getAttribute('transform'));
    if (!pole || !meter || figures.length !== 4) {
      throw new Error('Lift level SVG is missing required game elements.');
    }

    let held = false;
    let heldSeconds = 0;
    let poleAngle = 0;
    let running = false;
    let finished = false;
    let coordinated = false;
    let finishCallback = () => {};
    const idle = gsap.to(figures, {
      y: -2,
      duration: 1,
      stagger: 0.1,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    });

    const setHolding = (active: boolean) => {
      if (!running || finished) return;
      held = active;
      root.dataset.holding = String(active);
      gsap.to(figures[3], { y: active ? -4 : 0, duration: 0.16, overwrite: 'auto' });
    };

    const updateFrame = () => {
      if (!running || finished) return;
      const frame = Math.min(gsap.ticker.deltaRatio(), 2);
      if (held) heldSeconds = Math.min(HOLD_TO_FINISH, heldSeconds + frame / 60);
      const targetAngle = held ? (coordinated ? 3 : 12) : 0;
      poleAngle += (targetAngle - poleAngle) * (coordinated ? 0.11 : 0.055) * frame;
      pole.setAttribute('transform', `rotate(${poleAngle.toFixed(2)} 460 300)`);
      meter.setAttribute('width', String((heldSeconds / HOLD_TO_FINISH) * 260));
      root.dataset.liftProgress = String(Math.round((heldSeconds / HOLD_TO_FINISH) * 100));
      figures.slice(0, 3).forEach((figure, index) => {
        gsap.set(figure, { rotation: poleAngle * (index % 2 === 0 ? 0.35 : -0.35) });
      });
      if (heldSeconds >= HOLD_TO_FINISH) controller.finish();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.code === 'Space' || event.key === ' ') && !event.repeat) {
        event.preventDefault();
        setHolding(true);
      }
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.code === 'Space' || event.key === ' ') {
        event.preventDefault();
        setHolding(false);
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
        held = false;
        root.dataset.holding = 'false';
        idle.pause();
        gsap.ticker.remove(updateFrame);
      },
      reset() {
        this.pause();
        heldSeconds = 0;
        poleAngle = 0;
        finished = false;
        coordinated = false;
        root.dataset.call = 'false';
        root.dataset.holding = 'false';
        root.dataset.liftProgress = '0';
        delete root.dataset.finished;
        meter.setAttribute('width', '0');
        pole.removeAttribute('transform');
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
        if (action === 'hold') setHolding(true);
        if (action === 'release') setHolding(false);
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
          .to(figures, { y: -8, duration: 0.22, stagger: 0.06, yoyo: true, repeat: 1, ease: 'power2.out' });
      },
      destroy() {
        this.pause();
        root.removeEventListener('keydown', onKeyDown);
        root.removeEventListener('keyup', onKeyUp);
        idle.kill();
        gsap.killTweensOf(figures);
      },
      onFinish(callback) {
        finishCallback = callback;
      },
    };

    root.addEventListener('keydown', onKeyDown);
    root.addEventListener('keyup', onKeyUp);
    controller.reset();
    return controller;
  },
};
