import { balanceMechanic } from './balance';
import { holdMechanic } from './hold';
import { rhythmMechanic } from './rhythm';
import { sequenceMechanic } from './sequence';
import type { GameMechanic } from './types';

const mechanics: Record<string, GameMechanic> = {
  balance: balanceMechanic,
  sequence: sequenceMechanic,
  rhythm: rhythmMechanic,
  hold: holdMechanic,
};

export function getMechanic(id: string): GameMechanic | undefined {
  return mechanics[id];
}
