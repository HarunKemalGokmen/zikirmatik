import { Capacitor, registerPlugin } from '@capacitor/core';
import { Haptics } from '@capacitor/haptics';

interface ZikirHapticsNative {
  tap(): Promise<void>;
  undo(): Promise<void>;
  milestone(): Promise<void>;
  target(): Promise<void>;
}

const ZikirHaptics = registerPlugin<ZikirHapticsNative>('ZikirHaptics');

function webVibrate(pattern: number | number[]) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore vibration errors on unsupported browsers
    }
  }
}

export async function triggerTapHaptic(enabled: boolean): Promise<void> {
  if (!enabled) return;

  if (Capacitor.isNativePlatform()) {
    try {
      await ZikirHaptics.tap();
      return;
    } catch {
      try {
        await Haptics.vibrate({ duration: 32 });
        return;
      } catch {
        // Fallback below
      }
    }
  }
  webVibrate(24);
}

export async function triggerUndoHaptic(enabled: boolean): Promise<void> {
  if (!enabled) return;

  if (Capacitor.isNativePlatform()) {
    try {
      await ZikirHaptics.undo();
      return;
    } catch {
      try {
        await Haptics.vibrate({ duration: 22 });
        return;
      } catch {
        // Fallback below
      }
    }
  }
  webVibrate(18);
}

export async function triggerMilestoneHaptic(enabled: boolean): Promise<void> {
  if (!enabled) return;

  if (Capacitor.isNativePlatform()) {
    try {
      await ZikirHaptics.milestone();
      return;
    } catch {
      try {
        await Haptics.vibrate({ duration: 55 });
        return;
      } catch {
        // Fallback below
      }
    }
  }
  webVibrate([35, 65, 35]);
}

export async function triggerTargetReachedHaptic(enabled: boolean): Promise<void> {
  if (!enabled) return;

  if (Capacitor.isNativePlatform()) {
    try {
      await ZikirHaptics.target();
      return;
    } catch {
      try {
        await Haptics.vibrate({ duration: 180 });
        return;
      } catch {
        // Fallback below
      }
    }
  }
  webVibrate([75, 85, 75, 85, 180]);
}
