package com.harun.zikirmatik;

import android.content.Context;
import android.media.AudioAttributes;
import android.os.Build;
import android.os.VibrationAttributes;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "ZikirHaptics")
public class ZikirHapticsPlugin extends Plugin {

    private Vibrator getVibrator() {
        Context context = getContext();
        if (context == null) return null;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            VibratorManager manager = (VibratorManager) context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
            return manager != null ? manager.getDefaultVibrator() : null;
        }
        return getLegacyVibrator(context);
    }

    @SuppressWarnings("deprecation")
    private Vibrator getLegacyVibrator(Context context) {
        return (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
    }

    private void triggerOneShot(long durationMs, int amplitude) {
        Vibrator vibrator = getVibrator();
        if (vibrator == null || !vibrator.hasVibrator()) return;

        vibrator.cancel();

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            int resolvedAmp = vibrator.hasAmplitudeControl()
                ? Math.max(1, Math.min(255, amplitude))
                : VibrationEffect.DEFAULT_AMPLITUDE;
            VibrationEffect effect = VibrationEffect.createOneShot(durationMs, resolvedAmp);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                VibrationAttributes attrs = new VibrationAttributes.Builder()
                    .setUsage(VibrationAttributes.USAGE_MEDIA)
                    .build();
                vibrator.vibrate(effect, attrs);
            } else {
                vibrateWithAudioAttrs(vibrator, effect);
            }
        } else {
            vibrateLegacy(vibrator, durationMs);
        }
    }

    private void triggerPattern(long[] timings, int[] amplitudes) {
        Vibrator vibrator = getVibrator();
        if (vibrator == null || !vibrator.hasVibrator()) return;

        vibrator.cancel();

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            VibrationEffect effect = vibrator.hasAmplitudeControl()
                ? VibrationEffect.createWaveform(timings, amplitudes, -1)
                : VibrationEffect.createWaveform(timings, -1);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                VibrationAttributes attrs = new VibrationAttributes.Builder()
                    .setUsage(VibrationAttributes.USAGE_MEDIA)
                    .build();
                vibrator.vibrate(effect, attrs);
            } else {
                vibrateWithAudioAttrs(vibrator, effect);
            }
        } else {
            vibrateLegacyPattern(vibrator, timings);
        }
    }

    @SuppressWarnings("deprecation")
    private void vibrateWithAudioAttrs(Vibrator vibrator, VibrationEffect effect) {
        AudioAttributes attrs = new AudioAttributes.Builder()
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .setUsage(AudioAttributes.USAGE_GAME)
            .build();
        vibrator.vibrate(effect, attrs);
    }

    @SuppressWarnings("deprecation")
    private void vibrateLegacy(Vibrator vibrator, long durationMs) {
        vibrator.vibrate(durationMs);
    }

    @SuppressWarnings("deprecation")
    private void vibrateLegacyPattern(Vibrator vibrator, long[] timings) {
        vibrator.vibrate(timings, -1);
    }

    @PluginMethod
    public void tap(PluginCall call) {
        triggerOneShot(32, 200);
        call.resolve();
    }

    @PluginMethod
    public void undo(PluginCall call) {
        triggerOneShot(22, 150);
        call.resolve();
    }

    @PluginMethod
    public void milestone(PluginCall call) {
        long[] timings = new long[] { 0, 38, 70, 38 };
        int[] amplitudes = new int[] { 0, 220, 0, 220 };
        triggerPattern(timings, amplitudes);
        call.resolve();
    }

    @PluginMethod
    public void target(PluginCall call) {
        long[] timings = new long[] { 0, 75, 85, 75, 85, 180 };
        int[] amplitudes = new int[] { 0, 255, 0, 255, 0, 255 };
        triggerPattern(timings, amplitudes);
        call.resolve();
    }
}
