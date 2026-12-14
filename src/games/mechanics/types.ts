export interface MechanicController {
  start(): void;
  pause(): void;
  reset(): void;
  move(dx: number, dy: number): void;
  act(action: string): void;
  setCall(active: boolean): void;
  finish(): void;
  destroy(): void;
  onFinish(callback: () => void): void;
}

export interface GameMechanic {
  mount(root: SVGSVGElement): MechanicController;
}
