export function playHappyBirthday() {
  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioCtx) return { stop: () => {} };

  const ctx = new AudioCtx();
  let stopped = false;

  const notes: Array<[number, number]> = [
    [264, 0.25], [264, 0.25], [297, 0.5], [264, 0.5],
    [352, 0.5], [330, 1.0],
    [264, 0.25], [264, 0.25], [297, 0.5], [264, 0.5],
    [396, 0.5], [352, 1.0],
    [264, 0.25], [264, 0.25], [528, 0.5], [440, 0.5],
    [352, 0.5], [330, 0.5], [297, 1.0],
    [466, 0.25], [466, 0.25], [440, 0.5], [352, 0.5],
    [396, 0.5], [352, 1.5],
  ];

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
  gainNode.connect(ctx.destination);

  let time = ctx.currentTime + 0.1;
  const oscillators: OscillatorNode[] = [];

  const playLoop = () => {
    if (stopped) return;
    let t = time;
    notes.forEach(([freq, dur]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(0.3, t + 0.02);
      env.gain.linearRampToValueAtTime(0, t + dur * 0.85);

      osc.connect(env);
      env.connect(gainNode);

      osc.start(t);
      osc.stop(t + dur);
      oscillators.push(osc);

      t += dur * 0.9;
    });

    time = t + 0.5;
    const loopDuration = (time - ctx.currentTime) * 1000;
    setTimeout(() => {
      if (!stopped) playLoop();
    }, loopDuration - 500);
  };

  playLoop();

  return {
    stop: () => {
      stopped = true;
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
      setTimeout(() => {
        try { ctx.close(); } catch {}
      }, 400);
    },
  };
}
