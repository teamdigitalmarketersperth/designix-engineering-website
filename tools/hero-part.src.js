/**
 * Hero loader: checks viewport and WebGL, then loads the three.js scene (part-scene) on idle.
 * Phones and browsers without WebGL keep the static render and never download three.js.
 */
/** Hardware WebGL only: software renderers (SwiftShader, llvmpipe) keep the static render so scrolling stays smooth. */
function webglOK() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch { return false; }
}

async function boot() {
  const fig = document.querySelector('[data-part]');
  if (!fig) return;
  const canvas = fig.querySelector('[data-part-canvas]');
  const range = fig.querySelector('[data-part-range]');
  const ctrl = fig.querySelector('[data-part-ctrl]');
  const stateEl = fig.querySelector('[data-part-state]');
  if (!canvas || !range || !ctrl) return;
  if (!matchMedia('(min-width: 768px)').matches || !webglOK()) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const { createPart } = await import('./part-scene.src.js');
  const scene = createPart(canvas);
  const st = { reveal: reduce ? 1 : 0, yaw: 0, tilt: 0 };
  const target = { yaw: 0, tilt: 0 };
  let dirty = true, visible = true, raf = 0;
  const label = (v) => (v < 0.15 ? 'Rev A, edges' : v < 0.85 ? 'Modelling' : 'Rev B, released');

  // Slow turntable once the part is solid: a gentle yaw sway, paused while the pointer steers it.
  let spin = false, steering = false, spinT = 0, last = 0;
  const frame = (now = performance.now()) => {
    raf = 0;
    if (!visible) return;
    if (spin && !steering) {
      spinT += Math.min(48, now - (last || now)) / 1000;
      target.yaw = Math.sin(spinT * 0.45) * 0.55;
      target.tilt = Math.sin(spinT * 0.3) * 0.05;
    }
    last = now;
    const dy = target.yaw - st.yaw, dt = target.tilt - st.tilt;
    if (Math.abs(dy) > 0.0005 || Math.abs(dt) > 0.0005) { st.yaw += dy * 0.08; st.tilt += dt * 0.08; dirty = true; }
    if (dirty) {
      dirty = false;
      scene.setReveal(st.reveal); scene.setYaw(st.yaw); scene.setTilt(st.tilt);
      scene.render();
      if (stateEl) stateEl.textContent = label(st.reveal);
    }
    if (Math.abs(dy) > 0.0005 || Math.abs(dt) > 0.0005 || tweening || (spin && !steering)) raf = requestAnimationFrame(frame);
    else last = 0;
  };
  const kick = () => { dirty = true; if (!raf) raf = requestAnimationFrame(frame); };

  let tweening = false;
  scene.resize(); scene.setReveal(st.reveal); scene.render();
  fig.classList.add('is-live');
  ctrl.hidden = false;
  window.addEventListener('resize', () => { scene.resize(); kick(); });
  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible) kick(); })).observe(fig);

  if (!reduce) {
    // Edges → solid, once, using a simple eased tween (no GSAP dependency inside the module).
    const t0 = performance.now() + 350, dur = 2600;
    tweening = true;
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const step = (now) => {
      if (!tweening) return;
      const t = Math.min(1, Math.max(0, (now - t0) / dur));
      st.reveal = ease(t); range.value = String(Math.round(st.reveal * 100)); kick();
      if (t < 1) requestAnimationFrame(step); else { tweening = false; spin = true; kick(); }
    };
    requestAnimationFrame(step);
    if (matchMedia('(pointer: fine)').matches) {
      fig.addEventListener('pointermove', (e) => {
        steering = true;
        const r = fig.getBoundingClientRect();
        target.yaw = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
        target.tilt = ((e.clientY - r.top) / r.height - 0.5) * -0.16;
        kick();
      });
      fig.addEventListener('pointerleave', () => { steering = false; spinT = Math.asin(Math.max(-1, Math.min(1, st.yaw / 0.55))) / 0.45; kick(); });
    }
  }
  range.addEventListener('input', () => { tweening = false; st.reveal = +range.value / 100; kick(); });
}

// Let the static render paint first; build the live part once the page is idle.
const start = () => ('requestIdleCallback' in window ? requestIdleCallback(boot, { timeout: 1500 }) : setTimeout(boot, 400));
if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
