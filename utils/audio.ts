// Simple synthesizer using Web Audio API to avoid external assets
export const playSound = (type: 'click' | 'pop' | 'coin' | 'success' | 'whoosh' | 'thud') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    // Create new context for each sound ensures it plays even if rapid
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    switch (type) {
      case 'click':
        // High pitched short blip
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.08);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.1);
        break;

      case 'pop':
        // Bubble pop sound
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.linearRampToValueAtTime(800, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
        break;

      case 'thud':
        // Low frequency thud (for wax seal)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(100, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.2);
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
        break;

      case 'coin':
        // Classic coin pickup (two tones)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.setValueAtTime(1600, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.setValueAtTime(0.3, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.5);
        break;

      case 'success':
        // Major chord arpeggio
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C Major
        frequencies.forEach((freq, i) => {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          
          const start = now + i * 0.05;
          osc2.type = 'triangle';
          osc2.frequency.value = freq;
          gain2.gain.setValueAtTime(0, start);
          gain2.gain.linearRampToValueAtTime(0.2, start + 0.05);
          gain2.gain.exponentialRampToValueAtTime(0.01, start + 0.4);
          osc2.start(start);
          osc2.stop(start + 0.5);
        });
        break;

      case 'whoosh':
        // Noise buffer for whoosh (simplified as sliding sine for performance)
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.3);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
    }

  } catch (e) {
    console.error("Audio playback failed", e);
  }
};