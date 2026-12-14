import { gsap } from 'gsap';
import type { GameMechanic, MechanicController } from './types';

const START = { x: 350, y: 340 };
const HANDLE = { x: 660, y: 420 };
const TARGET = { x: 610, y: 245 };
const BOUNDS = { left: 280, right: 640, top: 195, bottom: 405 };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const balanceMechanic: GameMechanic = {
  mount(root) {
    const ball = root.querySelector<SVGCircleElement>('[data-game-ball]');
    const handle = root.querySelector<SVGCircleElement>('[data-control-handle]');
    const controlHit = root.querySelector<SVGCircleElement>('[data-control-hit]');
    const sheet = root.querySelector<SVGGElement>('[data-game-sheet]');
    const player = root.querySelector<SVGGElement>('[data-player-figure]');
    const teamFigures = gsap.utils.toArray<SVGGElement>('[data-team-figure]', root);
    const teamArms = gsap.utils.toArray<SVGGElement>('[data-team-arms]', root);
    const teamFigureTransforms = teamFigures.map((figure) => figure.getAttribute('transform'));

    if (!ball || !handle || !controlHit || !sheet || !player || teamFigures.length !== 3) {
      throw new Error('Tilt together SVG is missing required game elements.');
    }

    let ballX = START.x;
    let ballY = START.y;
    let velocityX = 0;
    let velocityY = 0;
    let controlX = HANDLE.x;
    let controlY = HANDLE.y;
    let teamTiltX = 0;
    let teamTiltY = 0;
    let elapsed = 0;
    let running = false;
    let finished = false;
    let activePointer: number | null = null;
    let finishCallback = () => {};

    const idle = gsap.to(teamFigures, {
      y: -2,
      duration: 1.1,
      stagger: 0.12,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    });
    const lean = teamFigures.map((figure) =>
      gsap.quickTo(figure, 'rotation', {
        duration: 0.2,
        ease: 'power2.out',
        overwrite: true,
      })
    );

    const updateHandle = () => {
      handle.setAttribute('cx', String(controlX));
      handle.setAttribute('cy', String(controlY));
      controlHit.setAttribute('cx', String(controlX));
      controlHit.setAttribute('cy', String(controlY));
      player.setAttribute('transform', `translate(${controlX} ${controlY + 68})`);
    };

    const move = (dx: number, dy: number) => {
      if (finished) return;
      controlX = clamp(controlX + dx, 590, 720);
      controlY = clamp(controlY + dy, 370, 480);
      updateHandle();
    };

    const pointFromPointer = (event: PointerEvent) => {
      const matrix = root.getScreenCTM();
      if (!matrix) return null;
      const point = root.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      return point.matrixTransform(matrix.inverse());
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!running || !(target instanceof Element) || !target.closest('[data-control-hit]')) return;
      event.preventDefault();
      activePointer = event.pointerId;
      root.setPointerCapture(event.pointerId);
      const point = pointFromPointer(event);
      if (point) {
        controlX = clamp(point.x, 590, 720);
        controlY = clamp(point.y, 370, 480);
        updateHandle();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!running || activePointer !== event.pointerId) return;
      const point = pointFromPointer(event);
      if (!point) return;
      controlX = clamp(point.x, 590, 720);
      controlY = clamp(point.y, 370, 480);
      updateHandle();
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (activePointer !== event.pointerId) return;
      activePointer = null;
      if (root.hasPointerCapture(event.pointerId)) root.releasePointerCapture(event.pointerId);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!running) return;
      const amount = event.shiftKey ? 24 : 14;
      const moves: Record<string, [number, number]> = {
        ArrowUp: [0, -amount],
        ArrowDown: [0, amount],
        ArrowLeft: [-amount, 0],
        ArrowRight: [amount, 0],
      };
      const direction = moves[event.key];
      if (!direction) return;
      event.preventDefault();
      move(direction[0], direction[1]);
    };

    const updateFrame = () => {
      if (!running || finished) return;
      const frame = Math.min(gsap.ticker.deltaRatio(), 2);
      elapsed += frame / 60;

      const targetTiltX = clamp((HANDLE.x - controlX) / 70, -1, 1);
      const targetTiltY = clamp((controlY - HANDLE.y) / 62, -1, 1);
      const teamResponse = root.dataset.call === 'true' ? 0.32 : 0.085;
      teamTiltX += (targetTiltX - teamTiltX) * teamResponse * frame;
      teamTiltY += (targetTiltY - teamTiltY) * teamResponse * frame;

      const coordinated = root.dataset.call === 'true';
      const disturbance = coordinated ? 0.0015 : 0.013;
      const boost = coordinated ? 1.1 : 0.66;
      velocityX += (teamTiltX * 0.014 * boost + Math.sin(elapsed * 2.7) * disturbance) * frame;
      velocityY += (teamTiltY * 0.014 * boost + Math.cos(elapsed * 2.1) * disturbance) * frame;
      const damping = coordinated ? 0.94 : 0.91;
      velocityX *= Math.pow(damping, frame);
      velocityY *= Math.pow(damping, frame);
      ballX += velocityX * frame;
      ballY += velocityY * frame;

      if (ballX < BOUNDS.left || ballX > BOUNDS.right) {
        ballX = clamp(ballX, BOUNDS.left, BOUNDS.right);
        velocityX *= -0.42;
      }
      if (ballY < BOUNDS.top || ballY > BOUNDS.bottom) {
        ballY = clamp(ballY, BOUNDS.top, BOUNDS.bottom);
        velocityY *= -0.42;
      }

      const holes = [
        [360, 240],
        [500, 385],
        [430, 330],
      ];
      for (const [holeX, holeY] of holes) {
        if (Math.hypot(ballX - holeX, ballY - holeY) < 23) {
          velocityX *= 0.78;
          velocityY *= 0.78;
        }
      }

      ball.setAttribute('cx', ballX.toFixed(2));
      ball.setAttribute('cy', ballY.toFixed(2));
      sheet.setAttribute('transform', `rotate(${((teamTiltX - teamTiltY) * 2.8).toFixed(2)} 460 300)`);

      const leanAmount = coordinated ? 3 : 7;
      lean.forEach((setLean, index) => {
        const delay = index * 0.9;
        setLean(Math.sin(elapsed * 1.7 + delay) * leanAmount + teamTiltX * 5);
      });

      if (Math.hypot(ballX - TARGET.x, ballY - TARGET.y) < 24) controller.finish();
    };

    root.addEventListener('pointerdown', onPointerDown);
    root.addEventListener('pointermove', onPointerMove);
    root.addEventListener('pointerup', onPointerEnd);
    root.addEventListener('pointercancel', onPointerEnd);
    root.addEventListener('keydown', onKeyDown);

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
        activePointer = null;
        idle.pause();
        gsap.ticker.remove(updateFrame);
      },
      reset() {
        this.pause();
        finished = false;
        elapsed = 0;
        ballX = START.x;
        ballY = START.y;
        velocityX = 0;
        velocityY = 0;
        teamTiltX = 0;
        teamTiltY = 0;
        controlX = HANDLE.x;
        controlY = HANDLE.y;
        root.dataset.call = 'false';
        delete root.dataset.finished;
        gsap.killTweensOf(teamFigures);
        gsap.set(teamFigures, { clearProps: 'transform' });
        teamFigures.forEach((figure, index) => {
          const transform = teamFigureTransforms[index];
          if (transform) figure.setAttribute('transform', transform);
        });
        idle.pause(0);
        ball.setAttribute('cx', String(ballX));
        ball.setAttribute('cy', String(ballY));
        sheet.removeAttribute('transform');
        updateHandle();
      },
      move,
      act() {},
      setCall(active) {
        if (finished) return;
        root.dataset.call = String(active);
        gsap.to(teamArms, {
          rotation: active ? -22 : 0,
          transformOrigin: '50% 50%',
          duration: 0.28,
          stagger: 0.045,
          overwrite: 'auto',
        });
      },
      finish() {
        if (finished) return;
        finished = true;
        this.pause();
        root.dataset.finished = 'true';
        gsap.timeline({
          onComplete: () => finishCallback(),
        })
          .to(teamFigures, { y: -9, duration: 0.22, stagger: 0.06, yoyo: true, repeat: 1, ease: 'power2.out' })
          .to(teamArms, { rotation: -42, transformOrigin: '50% 50%', duration: 0.2, stagger: 0.04 }, 0);
      },
      destroy() {
        this.pause();
        root.removeEventListener('pointerdown', onPointerDown);
        root.removeEventListener('pointermove', onPointerMove);
        root.removeEventListener('pointerup', onPointerEnd);
        root.removeEventListener('pointercancel', onPointerEnd);
        root.removeEventListener('keydown', onKeyDown);
        idle.kill();
        gsap.killTweensOf([...teamFigures, ...teamArms]);
      },
      onFinish(callback) {
        finishCallback = callback;
      },
    };

    updateHandle();
    return controller;
  },
};
