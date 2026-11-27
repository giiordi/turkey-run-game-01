// Tiny original instrument: every sound is synthesized after the first gesture.
export class FarmSounds {
  constructor() { this.context = null; this.muted = false; this.beat = 0; }
  unlock() {
    if (!this.context) {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (Audio) this.context = new Audio();
    }
    this.context?.resume();
  }
  tone(frequency, duration = .1, shape = 'triangle', delay = 0, gain = .07) {
    if (!this.context || this.muted) return;
    const t = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const envelope = this.context.createGain();
    oscillator.type = shape;
    oscillator.frequency.setValueAtTime(frequency, t);
    envelope.gain.setValueAtTime(0, t);
    envelope.gain.linearRampToValueAtTime(gain, t + .009);
    envelope.gain.exponentialRampToValueAtTime(.001, t + duration);
    oscillator.connect(envelope); envelope.connect(this.context.destination);
    oscillator.start(t); oscillator.stop(t + duration + .02);
  }
  play(name) {
    if (name === 'corn') { this.tone(660, .09); this.tone(990, .14, 'sine', .06); }
    if (name === 'jump') { this.tone(250, .08); this.tone(380, .12, 'triangle', .04); }
    if (name === 'dash') [220,330,440,660].forEach((n,i)=>this.tone(n,.13,'triangle',i*.04));
    if (name === 'hit') { this.tone(100,.22,'sawtooth',0,.09); this.tone(70,.3,'triangle',.1); }
    if (name === 'escape') [392,494,587,784,988].forEach((n,i)=>this.tone(n,.32,'triangle',i*.13));
    if (name === 'caught') [330,294,220,110].forEach((n,i)=>this.tone(n,.3,'triangle',i*.16));
    if (name === 'stage') [440,554,660].forEach((n,i)=>this.tone(n,.2,'sine',i*.1));
  }
  tick(dt) {
    this.beat += dt;
    if (this.beat > .38) {
      this.beat -= .38;
      this.note = ((this.note || 0) + 1) % 16;
      const melody = [196,0,294,330,392,0,330,294,220,0,330,392,440,392,294,0];
      if (melody[this.note]) this.tone(melody[this.note],.12,'triangle',0,.018);
    }
  }
}
