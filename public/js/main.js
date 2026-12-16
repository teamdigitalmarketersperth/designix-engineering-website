/* Designix Engineering: site behaviour. Vanilla JS; GSAP is optional enhancement. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var reduce = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ---------------------------------------------------------- header */
  function header() {
    var hdr = $('[data-header]');
    if (!hdr) return;
    var on = function () { hdr.classList.toggle('is-scrolled', window.scrollY > 8); };
    on();
    window.addEventListener('scroll', on, { passive: true });
  }

  /* ---------------------------------------------------------- mobile menu */
  function menu() {
    var btn = $('[data-menu-toggle]');
    var panel = $('[data-menu-panel]');
    if (!btn || !panel) return;
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      root.classList.toggle('menu-open', open);
      if (open) { var f = $('a', panel); if (f) f.focus(); }
    };
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    $$('a', panel).forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
    });
    // keep focus inside the open menu
    panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var items = $$('a, button', panel).filter(function (el) { return el.offsetParent !== null; });
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); btn.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); btn.focus(); }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  /* ---------------------------------------------------------- expertise index → drawing preview */
  function expertise() {
    var rows = $$('[data-xi]');
    var items = $$('[data-xp]');
    if (!rows.length || !items.length) return;
    var current = -1;
    var set = function (i) {
      if (i === current) return;
      current = i;
      rows.forEach(function (r, j) { r.classList.toggle('is-on', j === i); });
      items.forEach(function (p, j) { p.classList.toggle('is-on', j === i); });
    };
    set(0);
    rows.forEach(function (r, i) {
      r.addEventListener('pointerenter', function () { set(i); });
      r.addEventListener('focusin', function () { set(i); });
    });
  }

  /* ---------------------------------------------------------- 3D card tilt (mouse and trackpad only) */
  function tilt() {
    if (reduce() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    $$('.card, .pk-card a, .wy, .step-cards li').forEach(function (el) {
      el.classList.add('tilt');
      var raf = 0, px = 0, py = 0;
      var apply = function () {
        raf = 0;
        el.style.setProperty('--ry', (px * 7).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (py * -6).toFixed(2) + 'deg');
      };
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        px = (e.clientX - r.left) / r.width - 0.5;
        py = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add('is-tilting');
        if (!raf) raf = requestAnimationFrame(apply);
      });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------------------------------------------------------- Brief to Build stage */
  var STATE_LABELS = ['Brief', 'Quoted', 'Rev A, for review', 'Rev B, marked up', 'Released'];
  function buildStage() {
    var stage = $('[data-stage]');
    var steps = $$('[data-pstep]');
    if (!stage || !steps.length) return;
    var label = $('[data-stage-label]', stage);
    var sheet = $('.sheet', stage);
    var drawn = { 3: false, 4: false };
    var state = 0;
    var gsap = window.gsap;

    var draw = function (selector) {
      if (!gsap || reduce() || !sheet) return;
      var paths = $$(selector, sheet);
      gsap.fromTo(paths, { strokeDasharray: 1, strokeDashoffset: 1 }, {
        strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.012,
        onComplete: function () { gsap.set(paths, { clearProps: 'strokeDasharray,strokeDashoffset' }); },
      });
    };

    var set = function (n) {
      if (n === state) return;
      state = n;
      stage.setAttribute('data-state', String(n));
      steps.forEach(function (s, i) { s.classList.toggle('is-on', i === n - 1); s.setAttribute('aria-pressed', String(i === n - 1)); });
      if (label) label.textContent = STATE_LABELS[n - 1];
      if (n === 3 && !drawn[3]) { drawn[3] = true; draw('.ln-visible.draw'); }
      if (n === 4 && !drawn[4]) { drawn[4] = true; draw('.draw-mk'); }
    };
    set(1);

    // Step cards drive the stage. While it is on screen it advances by itself, until someone picks a step.
    var timer = null, manual = false, visible = false;
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var play = function () {
      stop();
      if (manual || !visible || reduce()) return;
      timer = setInterval(function () { set(state % steps.length + 1); }, 3200);
    };
    steps.forEach(function (b, i) {
      b.addEventListener('click', function () { manual = true; stop(); set(i + 1); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) play(); else stop(); }, { threshold: 0.35 }).observe(stage);
    }
  }

  /* ---------------------------------------------------------- FAQ: deep links open their answer */
  function faq() {
    var open = function () {
      var id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      var d = doc.getElementById(id);
      if (d && d.tagName === 'DETAILS') d.open = true;
    };
    open();
    window.addEventListener('hashchange', open);
  }

  /* ---------------------------------------------------------- service preselect (?service=…) */
  function preselect() {
    var sel = $('form[data-quote-form] select[name="service"]');
    if (!sel) return;
    var want = new URLSearchParams(location.search).get('service');
    if (!want) return;
    var opt = Array.prototype.find.call(sel.options, function (o) { return o.text === want; });
    if (opt) sel.value = opt.text;
  }

  /* ---------------------------------------------------------- enquiry form */
  var MESSAGES = {
    name: 'Enter your name so we know who to call back.',
    email: 'Enter an email address like name@company.com.au.',
    phone: 'Enter a phone number we can reach you on.',
    service: 'Choose the service closest to your job, or “Not sure yet”.',
    description: 'Tell us a little about the job (at least 20 characters).',
    consent: 'Confirm you agree to how we use your details.',
  };
  function formatSize(b) {
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(0) + ' KB';
    return (b / 1048576).toFixed(1) + ' MB';
  }
  function forms() {
    var cfg = window.DESIGNIX || {};
    var MAX = (cfg.MAX_FILE_MB || 25) * 1048576;
    $$('form[data-quote-form]').forEach(function (form) {
      var fileInput = $('input[type="file"]', form);
      var list = $('[data-file-list]', form);
      var drop = $('[data-drop]', form);
      var status = $('[data-form-status]', form);
      var success = form.parentElement && $('[data-form-success]', form.parentElement);
      var files = [];

      var render = function () {
        if (!list) return;
        list.innerHTML = '';
        files.forEach(function (f, i) {
          var li = doc.createElement('li');
          var big = f.size > MAX;
          if (big) li.className = 'is-error';
          var name = doc.createElement('span'); name.className = 'f-name'; name.textContent = f.name;
          var size = doc.createElement('span'); size.className = 'f-size'; size.textContent = formatSize(f.size) + (big ? ', over ' + cfg.MAX_FILE_MB + ' MB' : '');
          var rm = doc.createElement('button'); rm.type = 'button'; rm.textContent = 'Remove'; rm.setAttribute('aria-label', 'Remove ' + f.name);
          rm.addEventListener('click', function () { files.splice(i, 1); render(); if (fileInput) fileInput.focus(); });
          li.appendChild(name); li.appendChild(size); li.appendChild(rm);
          list.appendChild(li);
        });
        list.hidden = files.length === 0;
      };
      if (fileInput) fileInput.addEventListener('change', function () {
        files = files.concat(Array.prototype.slice.call(fileInput.files || []));
        fileInput.value = '';
        render();
      });
      if (drop) {
        ['dragenter', 'dragover'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add('is-over'); }); });
        ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.remove('is-over'); }); });
        drop.addEventListener('drop', function (e) {
          if (e.dataTransfer && e.dataTransfer.files) { files = files.concat(Array.prototype.slice.call(e.dataTransfer.files)); render(); }
        });
      }

      var fields = $$('[data-validate]', form);
      var validate = function (el) {
        var k = el.name, v = (el.value || '').trim(), ok;
        if (el.type === 'checkbox') ok = el.checked;
        else if (k === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        else if (k === 'phone') ok = v.replace(/[^\d+]/g, '').length >= 8;
        else if (k === 'description') ok = v.length >= 20;
        else ok = v.length > 0;
        var wrap = el.closest('[data-field]');
        var err = wrap && $('[data-error]', wrap);
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (wrap) { wrap.classList.toggle('is-invalid', !ok); wrap.classList.toggle('is-valid', ok && el.type !== 'checkbox' && v !== ''); }
        if (err) err.textContent = ok ? '' : (MESSAGES[k] || 'Check this field.');
        return ok;
      };
      fields.forEach(function (el) {
        el.addEventListener('blur', function () { if (el.value || el.getAttribute('aria-invalid') === 'true') validate(el); });
        ['input', 'change'].forEach(function (t) { el.addEventListener(t, function () { if (el.getAttribute('aria-invalid') === 'true') validate(el); }); });
      });

      var setStatus = function (text, isErr) { if (!status) return; status.textContent = text; status.className = 'form-status' + (isErr ? ' is-error' : ''); };
      var btn = $('button[type="submit"]', form);
      var busy = function (on) { form.classList.toggle('is-sending', on); if (btn) { btn.disabled = on; if (on) btn.setAttribute('aria-busy', 'true'); else btn.removeAttribute('aria-busy'); } };

      var showSuccess = function (sent) {
        form.hidden = true;
        if (!success) return;
        var first = (($('[name="name"]', form) || {}).value || '').trim().split(' ')[0];
        var h = $('[data-success-name]', success);
        var b = $('[data-success-body]', success);
        var fl = $('[data-success-files]', success);
        if (sent) {
          if (h) h.textContent = first ? 'Thanks, ' + first + '. Brief received.' : 'Brief received.';
          if (b) b.textContent = 'Your fixed-price quote will follow within one business day.';
          if (fl) fl.textContent = files.length ? files.length + ' file' + (files.length > 1 ? 's' : '') + ' attached.' : '';
        } else {
          if (h) h.textContent = 'Online sending isn’t connected yet.';
          if (b) b.textContent = 'Your details were checked but not sent. Call ' + cfg.CONTACT_PHONE + ' or email ' + cfg.CONTACT_EMAIL + ' with your brief and files.';
          if (fl) fl.textContent = '';
        }
        success.hidden = false;
        success.focus();
      };

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var results = fields.map(validate);
        var bad = results.indexOf(false);
        var oversize = files.some(function (f) { return f.size > MAX; });
        if (bad > -1 || oversize) {
          var n = results.filter(function (r) { return !r; }).length + (oversize ? 1 : 0);
          setStatus(n + (n === 1 ? ' item needs' : ' items need') + ' attention before we can send this.', true);
          if (bad > -1) fields[bad].focus(); else if (fileInput) fileInput.focus();
          return;
        }
        var hp = $('[name="website"]', form);
        if (hp && hp.value) { showSuccess(true); return; } // likely a bot: pretend success, send nothing
        if (!cfg.FORM_ENDPOINT) { showSuccess(false); return; }
        busy(true);
        setStatus('Sending your brief…');
        var data = new FormData(form);
        data.delete('files');
        files.forEach(function (f) { data.append('files', f, f.name); });
        fetch(cfg.FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(String(r.status)); busy(false); setStatus(''); showSuccess(true); })
          .catch(function () {
            busy(false);
            setStatus('Your brief didn’t send. Check your connection and try again, or call ' + cfg.CONTACT_PHONE + '.', true);
          });
      });

      var reset = success && $('[data-form-reset]', success);
      if (reset) reset.addEventListener('click', function () {
        form.reset(); files = []; render();
        fields.forEach(function (el) { el.removeAttribute('aria-invalid'); var w = el.closest('[data-field]'); if (w) w.classList.remove('is-invalid', 'is-valid'); });
        busy(false); setStatus('');
        success.hidden = true; form.hidden = false;
        var n = $('[name="name"]', form); if (n) n.focus();
      });
    });
  }

  function init() {
    header(); menu(); expertise(); buildStage(); tilt(); faq(); preselect(); forms();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
