/* Background music = audio file; small sound effects (ding, fanfare) are synthesized with Web Audio. */
(function () {
  const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4s: 369.99, G4: 392.0, A4: 440.0, B4: 493.88,
    C5s: 554.37, D5: 587.33, E5: 659.25, F5s: 739.99, G5: 783.99, A5: 880.0,
    D3: 146.83, E3: 164.81, F3s: 185.0, G3: 196.0, A3: 220.0, B3: 246.94, A2: 110.0, D2: 73.42, G2: 98.0, B2: 123.47, E2: 82.41 };

  // [note, beats] — 3/4 time, 16 bars per section
  const A = [
    ["D5",2],["A4",1], ["B4",2],["G4",1], ["F4s",1],["G4",1],["A4",1], ["D4",3],
    ["E4",1],["F4s",1],["G4",1], ["A4",2],["B4",1], ["A4",1],["G4",1],["E4",1], ["F4s",3],
    ["D5",2],["A4",1], ["B4",2],["D5",1], ["C5s",1],["B4",1],["A4",1], ["F4s",3],
    ["G4",1],["B4",1],["D5",1], ["E5",2],["C5s",1], ["D5",3], [null,3]
  ];
  const B = [
    ["F5s",2],["E5",1], ["D5",2],["B4",1], ["G4",1],["A4",1],["B4",1], ["A4",3],
    ["G5",2],["F5s",1], ["E5",2],["C5s",1], ["A4",1],["B4",1],["C5s",1], ["D5",3],
    ["F5s",2],["E5",1], ["D5",2],["B4",1], ["G4",1],["B4",1],["E5",1], ["D5",2],["B4",1],
    ["A4",1],["F4s",1],["E4",1], ["A4",2],["C5s",1], ["D5",3], [null,3]
  ];
  // one chord (bass root + two notes) per bar
  const CH_A = [["D3","F4s","A4"],["G2","B3","D4"],["D3","F3s","A3"],["D3","F3s","A3"],
    ["A2","E3","G3"],["D3","F3s","A3"],["A2","E3","G3"],["D3","F3s","A3"],
    ["D3","F3s","A3"],["G2","B3","D4"],["A2","E3","G3"],["D3","F3s","A3"],
    ["G2","B3","D4"],["A2","E3","G3"],["D3","F3s","A3"],["D3","F3s","A3"]];
  const CH_B = [["D3","F3s","A3"],["G2","B3","D4"],["E2","G3","B3"],["A2","E3","G3"],
    ["E2","G3","B3"],["A2","E3","G3"],["A2","E3","G3"],["D3","F3s","A3"],
    ["B2","F3s","B3"],["G2","B3","D4"],["E2","G3","B3"],["G2","B3","D4"],
    ["D3","F3s","A3"],["A2","E3","G3"],["D3","F3s","A3"],["D3","F3s","A3"]];

  const SONG = [[A, CH_A], [B, CH_B], [A, CH_A]];
  const BPM = 138, BEAT = 60 / BPM;

  let ctx = null, master = null, playing = false, timer = null;
  let nextTime = 0, sec = 0;

  function bell(freq, t, vol, len) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    g.connect(master);
    [[1, 1], [2, 0.35], [3.01, 0.12], [4.2, 0.05]].forEach(([m, a]) => {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = "sine";
      o.frequency.value = freq * m;
      og.gain.value = a;
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + len + 0.05);
    });
  }
  function soft(freq, t, vol, len, type) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + len + 0.05);
  }
  let noiseBuf = null;
  function jingle(t, vol) {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = "highpass"; f.frequency.value = 7000;
    g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(master);
    s.start(t);
  }

  function scheduleSection(start, s) {
    const [mel, chords] = SONG[s];
    let t = start;
    mel.forEach(([note, beats]) => { if (note) bell(N[note], t, 0.2, 1.6); t += beats * BEAT; });
    chords.forEach((c, b) => {
      const bt = start + b * 3 * BEAT;
      soft(N[c[0]], bt, 0.17, 3 * BEAT * 0.95, "triangle");
      for (let k = 1; k <= 2; k++) {
        soft(N[c[1]], bt + k * BEAT, 0.045, BEAT * 0.9, "sine");
        soft(N[c[2]], bt + k * BEAT, 0.045, BEAT * 0.9, "sine");
      }
      jingle(bt + BEAT, 0.05); jingle(bt + 2 * BEAT, 0.03);
    });
    return t;
  }
  function loop() {
    if (!playing) return;
    if (nextTime < ctx.currentTime + 1.5) {
      nextTime = scheduleSection(Math.max(nextTime, ctx.currentTime + 0.05), sec);
      sec = (sec + 1) % SONG.length;
    }
    timer = setTimeout(loop, 400);
  }

  // Background track: "Christmas Spirit" by Silverman Sound Studios (file audio/christmas-spirit.mp3)
  let bg = null, fadeT = null;
  function ensureCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
  }
  function fade(to, ms, done) {
    clearInterval(fadeT);
    const from = bg.volume, steps = Math.max(1, Math.round(ms / 50)); let n = 0;
    fadeT = setInterval(() => { n++; bg.volume = Math.min(1, Math.max(0, from + (to - from) * n / steps)); if (n >= steps) { clearInterval(fadeT); done && done(); } }, 50);
  }
  window.Music = {
    get on() { return playing; },
    start() {
      try {
        if (!bg) { bg = new Audio("audio/christmas-spirit.mp3?v=1"); bg.loop = true; bg.preload = "auto"; }
        if (playing) return;
        playing = true;
        bg.volume = 0;
        const pr = bg.play();
        if (pr && pr.catch) pr.catch(() => { playing = false; if (window.Music.onchange) window.Music.onchange(); });
        fade(0.4, 1200);
      } catch (e) { playing = false; }
    },
    stop() {
      playing = false;
      if (bg) fade(0, 500, () => bg.pause());
    },
    duck(on) {
      if (!bg || !playing) return;
      fade(on ? 0.08 : 0.4, on ? 250 : 700);
    },
    ding(ok) {
      try {
        ensureCtx();
        const t = ctx.currentTime + 0.01;
        if (ok) { bell(N.A5, t, 0.18, 0.8); bell(N.E5 * 2, t + 0.09, 0.12, 0.9); }
        else { soft(N.E3 * 2, t, 0.12, 0.35, "triangle"); soft(N.C4, t + 0.12, 0.1, 0.4, "triangle"); }
      } catch (e) {}
    },
    fanfare() {
      try {
        ensureCtx();
        const t = ctx.currentTime + 0.02;
        ["D5", "F5s", "A5"].forEach((n, i) => bell(N[n], t + i * 0.12, 0.18, 1.4));
        bell(N.D5 * 2, t + 0.4, 0.14, 2);
      } catch (e) {}
    }
  };
})();
