import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/game-showcase.css';
import type { GameItem } from '../lib/content';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Props {
  games: GameItem[];
  playHeading: string;
  playIntro: string;
  outcomeLabel: string;
  ctaLabel: string;
  ctaMessage: string;
}

interface FigureProps {
  x: number;
  y: number;
  highlighted?: boolean;
}

function PreviewFigure({ x, y, highlighted = false }: FigureProps) {
  return (
    <g
      className={`game-preview-figure${highlighted ? ' game-preview-figure-active' : ''}`}
      transform={`translate(${x} ${y})`}
    >
      <circle cx="0" cy="0" r="9" />
      <path d="M0 10v36M-14 20h28M0 46l-12 19M0 46l12 19" />
    </g>
  );
}

function PreviewField() {
  return (
    <>
      <rect className="game-preview-field-line" x="22" y="22" width="596" height="316" />
      <path className="game-preview-field-line" d="M320 22v316" />
      <circle className="game-preview-field-line" cx="320" cy="180" r="48" />
      <circle className="game-preview-field-dot" cx="320" cy="180" r="3" />
    </>
  );
}

function PreviewScene({ game }: { game: GameItem }) {
  let scene: ReactNode;

  if (game.mechanic === 'balance') {
    scene = (
      <>
        <rect className="game-preview-sheet" x="220" y="100" width="200" height="160" />
        <circle className="game-preview-hole" cx="270" cy="140" r="12" />
        <circle className="game-preview-hole" cx="340" cy="220" r="12" />
        <circle className="game-preview-target" cx="380" cy="140" r="18" />
        <circle className="game-preview-ball" data-preview-ball cx="260" cy="220" r="8" />
        <PreviewFigure x={195} y={78} />
        <PreviewFigure x={445} y={78} />
        <PreviewFigure x={195} y={282} />
        <PreviewFigure x={445} y={282} highlighted />
      </>
    );
  } else if (game.mechanic === 'sequence') {
    scene = (
      <>
        <path className="game-preview-bank" d="M100 210h150v34H100zM390 210h150v34H390z" />
        <rect className="game-preview-gap" x="250" y="210" width="140" height="34" />
        {[0, 1, 2, 3, 4].map((piece) => (
          <rect
            className="game-preview-piece"
            data-preview-piece
            x={250 + piece * 28}
            y="210"
            width="28"
            height="34"
            key={piece}
          />
        ))}
        <PreviewFigure x={160} y={150} />
        <PreviewFigure x={480} y={150} highlighted />
      </>
    );
  } else if (game.mechanic === 'rhythm') {
    scene = (
      <>
        <ellipse className="game-preview-rhythm-loop" cx="320" cy="180" rx="150" ry="104" />
        <circle className="game-preview-beat" data-preview-beat cx="320" cy="76" r="9" />
        <PreviewFigure x={185} y={120} />
        <PreviewFigure x={455} y={120} highlighted />
        <PreviewFigure x={235} y={265} />
        <PreviewFigure x={405} y={265} />
      </>
    );
  } else if (game.mechanic === 'hold') {
    scene = (
      <>
        <path className="game-preview-hold-zone" d="M140 180h360" />
        <g data-preview-pole>
          <path className="game-preview-pole" d="M140 180h360" />
          <circle className="game-preview-grip" cx="140" cy="180" r="10" />
          <circle className="game-preview-grip game-preview-grip-active" cx="500" cy="180" r="12" />
        </g>
        <PreviewFigure x={150} y={245} />
        <PreviewFigure x={265} y={245} />
        <PreviewFigure x={380} y={245} />
        <PreviewFigure x={495} y={245} highlighted />
      </>
    );
  } else {
    throw new Error(`No preview illustration for game mechanic "${game.mechanic}".`);
  }

  return (
    <svg className={`game-preview-scene game-preview-scene--${game.mechanic}`} viewBox="0 0 640 360" aria-hidden="true">
      <PreviewField />
      {scene}
    </svg>
  );
}

export default function GameHighlights({
  games,
  playHeading,
  playIntro,
  outcomeLabel,
  ctaLabel,
  ctaMessage,
}: Props) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const media = gsap.matchMedia();
      const animatePreview = (stagger: number, yOffset: number) => {
        const items = gsap.utils.toArray<HTMLElement>('[data-showcase-item]', root);
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        });

        timeline.from(items, {
          autoAlpha: 0,
          y: yOffset,
          duration: 0.45,
          stagger,
          ease: 'power2.out',
        });

        const ball = root.querySelector<SVGCircleElement>('[data-preview-ball]');
        if (ball) {
          timeline.to(ball, {
            attr: { cx: 380, cy: 140 },
            duration: 0.85,
            ease: 'power2.inOut',
          }, '<+=0.12');
        }

        const pieces = root.querySelectorAll<SVGRectElement>('[data-preview-piece]');
        if (pieces.length) {
          timeline.fromTo(pieces, {
            scaleX: 0,
            transformOrigin: 'left center',
          }, {
            scaleX: 1,
            duration: 0.32,
            stagger: 0.1,
            ease: 'power2.out',
          }, '<');
        }

        const beat = root.querySelector<SVGCircleElement>('[data-preview-beat]');
        if (beat) {
          timeline.to(beat, {
            scale: 1.25,
            transformOrigin: 'center center',
            duration: 0.24,
            repeat: 1,
            yoyo: true,
            ease: 'sine.inOut',
          }, '<');
        }

        const pole = root.querySelector<SVGGElement>('[data-preview-pole]');
        if (pole) {
          timeline.fromTo(pole, {
            rotation: -3,
            transformOrigin: 'center center',
          }, {
            rotation: 0,
            duration: 0.5,
            ease: 'power1.out',
          }, '<');
        }

        return () => timeline.kill();
      };

      media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => animatePreview(0.12, 16));
      media.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => animatePreview(0.08, 10));

      return () => media.revert();
    },
    { scope: rootRef }
  );

  return (
    <section
      id="play"
      className="game-band band band-surface section-pad"
      aria-labelledby="play-heading"
      ref={rootRef}
    >
      <div className="container">
        <div className="game-section-heading">
          <h2 id="play-heading">{playHeading}</h2>
          <p>{playIntro}</p>
        </div>

        <div className="game-highlights-grid">
          {games.map((game) => (
            <article className="game-highlight" data-showcase-item key={game.id} aria-labelledby={`game-${game.id}-heading`}>
              <h3 id={`game-${game.id}-heading`}>{game.title}</h3>
              <div className="game-preview-frame">
                <PreviewScene game={game} />
              </div>
              <p className="game-highlight-hook">{game.hook}</p>
              <div className="game-highlight-outcome">
                <p className="game-highlight-label">{outcomeLabel}</p>
                <p>{game.debrief.atWork}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="game-showcase-cta">
          <a className="btn btn-primary" href="#contact" data-form-prefill={ctaMessage}>
            {ctaLabel}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
