import { InputState } from './types';

export interface GamepadActions {
  confirmPressed: boolean; // A / Cross edge-triggered
  backPressed: boolean;    // B / Circle edge-triggered
  resetPressed: boolean;   // Start edge-triggered
}

export interface GamepadPollResult {
  connected: boolean;
  name: string | null;
  input: InputState;
  actions: GamepadActions;
}

const DEADZONE = 0.2;

export class GamepadTracker {
  private prevConfirm = false;
  private prevBack = false;
  private prevReset = false;

  poll(): GamepadPollResult {
    const empty: GamepadPollResult = {
      connected: false,
      name: null,
      input: { up: false, down: false, left: false, right: false, boost: false },
      actions: { confirmPressed: false, backPressed: false, resetPressed: false },
    };

    if (typeof navigator === 'undefined' || !navigator.getGamepads) {
      return empty;
    }

    const pads = navigator.getGamepads();
    let pad: Gamepad | null = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i]!.connected) {
        pad = pads[i];
        break;
      }
    }

    if (!pad) {
      this.prevConfirm = false;
      this.prevBack = false;
      this.prevReset = false;
      return empty;
    }

    const axX = pad.axes[0] ?? 0;
    const axY = pad.axes[1] ?? 0;

    const dpadUp = pad.buttons[12]?.pressed ?? false;
    const dpadDown = pad.buttons[13]?.pressed ?? false;
    const dpadLeft = pad.buttons[14]?.pressed ?? false;
    const dpadRight = pad.buttons[15]?.pressed ?? false;

    const rt = (pad.buttons[7]?.value ?? 0) > 0.2 || (pad.buttons[7]?.pressed ?? false);
    const lt = (pad.buttons[6]?.value ?? 0) > 0.2 || (pad.buttons[6]?.pressed ?? false);
    const boostBtn =
      (pad.buttons[2]?.pressed ?? false) || // X / Square
      (pad.buttons[5]?.pressed ?? false);   // RB / R1

    const left = axX < -DEADZONE || dpadLeft;
    const right = axX > DEADZONE || dpadRight;
    const up = rt || axY < -DEADZONE || dpadUp;
    const down = lt || axY > DEADZONE || dpadDown;

    const confirmNow = pad.buttons[0]?.pressed ?? false; // A / Cross
    const backNow = pad.buttons[1]?.pressed ?? false;    // B / Circle
    const resetNow = pad.buttons[9]?.pressed ?? false;   // Start / Options

    const actions: GamepadActions = {
      confirmPressed: confirmNow && !this.prevConfirm,
      backPressed: backNow && !this.prevBack,
      resetPressed: resetNow && !this.prevReset,
    };

    this.prevConfirm = confirmNow;
    this.prevBack = backNow;
    this.prevReset = resetNow;

    return {
      connected: true,
      name: pad.id || 'Gamepad',
      input: {
        up,
        down,
        left,
        right,
        boost: boostBtn,
      },
      actions,
    };
  }
}
