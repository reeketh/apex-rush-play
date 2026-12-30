function e(e,t){return e+t*Math.max(0,1-Math.abs(e))}var t={bigV8:1.17,blownV8:1.17,turbo:.85,twinTurbo:1.45,v12:1.25,petrol:1.45,highRevving:1,diesel:.88,trailSingle:.64,quadSingle:.45,trailSix:1.16,farmV8:1.18};function n(n,r){let i=n.sampleRate,a=!isSecureContext||!n.audioWorklet||i!==44100&&i!==48e3,o,s,c,l=``,u=``,d=``,f=!0,p=0,m,h;function g(){a=!0,o?.terminate(),s?.disconnect(),s?.port.close(),c?.disconnect(),clearTimeout(p)}async function _(t,l){let u=[`const __name = f => f; const Player = `,l,`; const mixBang = `,e.toString(),`;
`,`// Appended to the self-contained Player by glassSound.ts. No fetching,
// compilation or measurement here. One engine, reused on a change of car.
registerProcessor('road-engine', class extends AudioWorkletProcessor {
  constructor({ processorOptions: { core } }) {
    super();
    this.motor = new Player(core, sampleRate);
    this.phase = this.level = this.knock = 0;
    this.serial = 0;
    this.resetIdle();
    this.port.onmessage = ({ data: f }) => {
      if (f.pcm) {
        if (f.serial === this.serial) {
          this.waiting = false;
          if (!this.pcm) this.pcm = f.pcm;
          else this.ahead = f.pcm;
        }
        return;
      }
      if (f.stop) { this.shot = null; this.running = false; this.resetIdle(); return; }
      if (f.plan) {
        this.resetIdle();
        this.shot = null;
        this.motor.load(f.plan, 24);
        this.motor.command('start');
        this.key = f.key;
        this.first = true;
        this.phase = this.level = this.knock = 0;
      }
      if (!f.plan && f.backfire > 0) {
        const charges = this.motor.plan.charges;
        this.shot = charges[f.backfires % charges.length];
        this.at = 0;
        this.power = f.backfire * (f.place === 1 ? .65 : 1);
      }
      this.frame = f;
      this.motor.command('place', f.place, 7); // wind and tyres stay with the game
      this.motor.command('follow', f);
      this.running = true;
    };
  }
  resetIdle() {
    this.serial++;
    this.waiting = false;
    this.pcm = this.ahead = null;
    this.offset = this.blend = this.still = 0;
  }
  process(_, [[left, right]]) {
    if (!this.running) return true;
    const motor = this.motor, f = this.frame;
    // At rest keep at most two short blocks ahead. On any pedal, gear
    // or view change the live crank takes over immediately. A delayed
    // worker always leaves enough samples to fade back to live, too.
    const rest = f.gear === 1 && !f.speed && !f.throttle && f.spark && Math.abs(f.rpm - f.idle) < 1;
    if (rest && this.still === 0) this.place = f.place;
    const steady = rest && f.place === this.place;
    if (steady) this.still += left.length;
    else if (this.still && !this.blend) this.resetIdle();
    if (steady && this.still > sampleRate * .6 && !this.ahead && !this.waiting) {
      this.port.postMessage({ serial: this.serial, key: this.key, frame: f });
      this.waiting = true;
    }
    const diesel = !f.parts?.swap && f.kind === 'diesel';
    for (let at = 0; at < left.length; at += 128) {
      const n = Math.min(128, left.length - at);
      const buffered = this.pcm && (this.ahead || this.pcm.length - this.offset >= 2048);
      const useIdle = steady && buffered;
      const out = useIdle && this.blend === 1 ? null : motor.render(n);
      const demand = motor.firing ? f.throttle * f.clutch : 0;
      for (let i = 0; i < n; i++) {
        let extra = 0;
        if (diesel) {
          this.level += (demand - this.level) * .002;
          const hz = motor.rpm / 30;
          this.phase += hz / sampleRate;
          if (this.phase >= 1) {
            this.phase--;
            if (motor.firing) this.knock = 1;
          }
          // A short damped ring at each firing, two per revolution.
          this.knock *= .985;
          extra = this.knock * (.03 + .055 * this.level) * Math.sin(2 * Math.PI * 1670 * this.phase / Math.max(1, hz));
        }
        let l = out ? out[2 * i] : 0, r = out ? out[2 * i + 1] : 0;
        if (this.pcm) {
          this.blend = useIdle ? Math.min(1, this.blend + 1 / 768) : Math.max(0, this.blend - 1 / 768);
          l += (this.pcm[this.offset++] - l) * this.blend;
          r += (this.pcm[this.offset++] - r) * this.blend;
          if (this.offset === this.pcm.length) {
            this.offset = 0; this.pcm = this.ahead; this.ahead = null;
          }
        }
        l += extra;
        r += extra;
        if (this.shot) {
          const bang = this.shot[this.at++] * this.power;
          l = mixBang(l, bang);
          r = mixBang(r, bang);
          if (this.at === this.shot.length) this.shot = null;
        }
        left[at + i] = l;
        right[at + i] = r;
      }
    }
    if (this.first) { this.port.postMessage(this.key); this.first = false; }
    return true;
  }
});
`],f=URL.createObjectURL(new Blob(u,{type:`text/javascript`}));try{await n.audioWorklet.addModule(f)}finally{URL.revokeObjectURL(f)}a||(s=new AudioWorkletNode(n,`road-engine`,{numberOfInputs:0,outputChannelCount:[2],processorOptions:{core:t}}),s.onprocessorerror=g,s.port.onmessage=({data:e})=>{e.frame?o?.postMessage({...e,rate:i}):d=e},c=n.createGain(),c.gain.value=0,s.connect(c).connect(r))}function v(e,t){o||(o=new Worker(new URL(`/apex-rush-play/assets/glassWorker-C-L2mSU3.js`,``+import.meta.url),{type:`module`}),o.onerror=o.onmessageerror=g,o.onmessage=async({data:e})=>{if(e.failed)return g();try{if(e.pcm){s?.port.postMessage(e,[e.pcm.buffer]);return}await(h??=_(e.core,e.player)),l===e.key&&(m=e)}catch{g()}}),l=e,o.postMessage({key:e,rate:i,motor:{kind:t.kind,idle:t.idle,limit:t.limit,parts:t.parts}})}function y(){return f||(f=!0,c?.gain.setTargetAtTime(0,n.currentTime,.02),p=setTimeout(()=>s?.port.postMessage({stop:!0}),200)),!1}return e=>{if(a)return!1;if(!e)return y();try{let r=e.parts,i=e.kind+e.limit+(r?`/`+Object.values(r).join(`/`):``);if(u!==i&&l!==i&&v(i,e),!s||!c)return!1;if(u!==i&&m?.key!==i)return y();f&&=(clearTimeout(p),!1),u===i?s.port.postMessage(d===i?e:{...e,backfire:0}):(u=i,d=``,s.port.postMessage({...e,key:i,plan:m.plan}),m=void 0);let a=d===i;return c.gain.setTargetAtTime(a?t[e.kind]*(.95+.22*e.load):0,n.currentTime,.04),a}catch{return g(),!1}}}export{n as glassSound};