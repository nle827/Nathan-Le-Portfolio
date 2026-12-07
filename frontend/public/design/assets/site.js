(function () {
  // ?for=client shows the studio pitch; ?for=hire shows the job-seeker version (default). Remembered for the visit.
  var m = null;
  try { m = new URLSearchParams(location.search).get('for'); } catch (e) {}
  try { if (m) sessionStorage.setItem('nl-mode', m); else m = sessionStorage.getItem('nl-mode'); } catch (e) {}
  if (m === 'client') document.body.classList.add('mode-client');
})();
(function () {
  var EMAIL = 'nathanale27@gmail.com';
  var SUBJECT_TAG = '[Portfolio Inquiry]';
  // Hire me messages are delivered by Web3Forms to the inbox its access key was made for.
  // The key is public by design. While it's empty the form opens the visitor's email app instead.
  var FORM_URL = 'https://api.web3forms.com/submit';
  var FORM_KEY = 'e617940e-7aed-4041-90d8-88f4c337f244';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function store(key, val) {
    try {
      if (val === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, val);
    } catch (e) { return null; }
  }

  /* ---------- Grain + curtain ---------- */
  function makeGrain() {
    var c = document.createElement('canvas');
    c.width = c.height = 160;
    var ctx = c.getContext('2d');
    if (!ctx) return;
    var img = ctx.createImageData(160, 160);
    for (var i = 0; i < img.data.length; i += 4) {
      var v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    var g = document.createElement('div');
    g.className = 'grain';
    g.setAttribute('aria-hidden', 'true');
    g.style.backgroundImage = 'url(' + c.toDataURL() + ')';
    document.body.appendChild(g);
  }

  var curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.setAttribute('aria-hidden', 'true');

  /* ---------- Image slots: load real photos when present ----------
     data-src names the original (images/shinsei/shinsei-hero.jpg); the page loads the
     optimized WebP from images/web/, using the -m version on phones.
     Run `npm run images` after adding photos to generate those files. */
  var mobile = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
  function webSrc(src) {
    var name = src.replace(/^images\//, '').replace(/\.\w+$/, '');
    return 'images/web/' + name + (mobile ? '-m' : '') + '.webp';
  }

  /* Video slots: data-video names the base path in video/web/ (e.g. video/web/menacity/menacity-reel).
     The page plays <base>.mp4, or <base>-m.mp4 on phones, muted and looping, with
     <base>-poster.webp as the still. data-video-media limits the video to matching
     screens (e.g. phones only); elsewhere the frame falls back to its data-src photo.
     If the file isn't there yet, the frame falls back to its photo or placeholder. */
  function loadVideo(frame) {
    var base = frame.getAttribute('data-video');
    var media = frame.getAttribute('data-video-media');
    if (!base || (media && !window.matchMedia(media).matches)) return false;
    var v = document.createElement('video');
    v.addEventListener('error', function () {
      v.remove();
      frame.removeAttribute('data-video');
      frame.classList.remove('has-video', 'has-image');
      loadSlots(frame.parentNode);
    });
    v.preload = 'metadata';
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.poster = base + '-poster.webp';
    v.setAttribute('aria-hidden', 'true');
    if (!reduce) { v.autoplay = true; v.setAttribute('autoplay', ''); }
    v.src = base + (mobile ? '-m' : '') + '.mp4';
    frame.appendChild(v);
    frame.classList.add('has-video', 'has-image');
    return true;
  }

  function loadSlots(root) {
    (root || document).querySelectorAll('.frame[data-video]').forEach(function (frame) {
      if (!frame.classList.contains('has-video')) loadVideo(frame);
    });
    (root || document).querySelectorAll('.frame[data-src]:not(.has-video)').forEach(function (frame) {
      var src = frame.getAttribute('data-src');
      var plate = frame.querySelector('.plate');
      if (!src || !plate) return;
      src = webSrc(src);
      var probe = new Image();
      probe.onload = function () {
        plate.style.backgroundImage = 'url("' + src + '")';
        plate.className = 'plate';
        frame.classList.add('has-image');
      };
      probe.src = src;
    });
  }

  /* ---------- Dialogs ---------- */
  var aboutHTML =
    '<dialog id="about" aria-labelledby="about-title">' +
      '<button class="dlg-close" type="button" data-close aria-label="Close">\u00d7</button>' +
      '<div class="intro">' +
        '<div class="frame" data-src="images/nathan.jpg"><div class="plate fb-portrait"></div><span class="slot-note">images/nathan.jpg</span></div>' +
        '<div class="intro-body">' +
          '<span class="label">Designer and developer \u00b7 Los Angeles</span>' +
          '<h2 id="about-title">Nathan Le</h2>' +
          '<p class="lede">I build websites for brands whose spaces already have a soul.</p>' +
          '<p>Caf\u00e9s, studios and small fashion labels usually look better in person than online. I design and build the version of their website that feels like walking through the door, and I make sure it works and sells once people are inside.</p>' +
          '<p>I studied computer science at UC Riverside, spent a year building business software for a home renovation company, and run a small outerwear label of my own.</p>' +
          '<div class="facts">' +
            '<div><span class="label">Design</span><strong>Websites, campaigns</strong></div>' +
            '<div><span class="label">Build</span><strong>Shopify, custom</strong></div>' +
            '<div><span class="label">Based</span><strong>LA, works anywhere</strong></div>' +
          '</div>' +
          '<div class="intro-actions">' +
            '<button class="hire" type="button" data-open="contact"><span class="dot"></span>Hire me</button>' +
            '<button class="btn-ghost" type="button" data-close>See the work</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</dialog>';

  var contactHTML =
    '<dialog id="contact" aria-labelledby="contact-title">' +
      '<button class="dlg-close" type="button" data-close aria-label="Close">\u00d7</button>' +
      '<div class="contact">' +
        '<div class="contact-side">' +
          '<span class="label">Hire me</span>' +
          '<h2 id="contact-title">Tell me about your brand.</h2>' +
          '<p>Websites, Shopify stores, creative direction and front-end contract work. I reply within two days.</p>' +
          '<div class="addr"><span id="email-text">' + EMAIL + '</span><button class="copy-btn" type="button" id="copy-email">Copy</button></div>' +
        '</div>' +
        '<form class="inquiry" id="inquiry" novalidate>' +
          '<div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>' +
          '<div class="field"><label for="f-email">Your email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>' +
          '<div class="field"><label for="f-brand">Brand or company</label><input id="f-brand" name="brand" autocomplete="organization"></div>' +
          '<div class="field"><label for="f-type">What you need</label><select id="f-type" name="type">' +
            '<option>Website</option><option>Shopify store</option><option>Creative direction</option><option>Front-end contract</option><option>Something else</option>' +
          '</select></div>' +
          '<div class="field full"><label for="f-msg">Project details</label><textarea id="f-msg" name="message" placeholder="What you are making, a link to your brand, and when you hope to launch."></textarea></div>' +
          '<input name="_honey" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">' +
          '<p class="form-status" id="form-status" role="status"></p>' +
          '<div class="form-foot"><span class="form-note">Goes straight to my inbox. I reply within two days.</span><button class="hire" type="submit"><span class="dot"></span>Send</button></div>' +
        '</form>' +
      '</div>' +
    '</dialog>';

  function openDialog(id) {
    document.querySelectorAll('dialog[open]').forEach(function (d) { d.close(); });
    var d = document.getElementById(id);
    if (!d) return;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    loadSlots(d);
  }

  function wireDialogs() {
    document.body.insertAdjacentHTML('beforeend', aboutHTML + contactHTML);
    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open]');
      if (opener) { e.preventDefault(); openDialog(opener.getAttribute('data-open')); return; }
      var closer = e.target.closest('[data-close]');
      if (closer) { var d = closer.closest('dialog'); if (d) d.close(); return; }
      if (e.target.tagName === 'DIALOG') e.target.close();
    });
    var about = document.getElementById('about');
    about.addEventListener('close', function () { store('nl-intro-seen', '1'); });

    var copy = document.getElementById('copy-email');
    copy.addEventListener('click', function () {
      var done = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy'; }, 1600); };
      var fallback = function () {
        var r = document.createRange(); r.selectNodeContents(document.getElementById('email-text'));
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        copy.textContent = 'Selected';
      };
      try { navigator.clipboard.writeText(EMAIL).then(done, fallback); } catch (err) { fallback(); }
    });

    var form = document.getElementById('inquiry');
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = f.name.value.trim(), email = f.email.value.trim();
      if (!name || !email || email.indexOf('@') < 1) {
        status.textContent = 'Add your name and a valid email so I can reply.';
        (name ? f.email : f.name).focus();
        return;
      }
      if (f._honey.value) return; // bots fill the hidden field
      var brand = f.brand.value.trim(), message = f.message.value.trim();
      var subject = SUBJECT_TAG + ' ' + f.type.value + ' \u00b7 ' + name + (brand ? ' (' + brand + ')' : '');
      var button = form.querySelector('button[type="submit"]');
      // If the service can't be reached, fall back to the visitor's email app
      var mailto = function () {
        var body = 'Name: ' + name + '\nEmail: ' + email + '\nBrand: ' + (brand || 'n/a') + '\nNeeds: ' + f.type.value + '\n\n' + message + '\n\nSent from nathan le portfolio';
        window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        status.textContent = 'Couldn\u2019t send from here, so your email app should open with the message ready. If nothing opened, copy the address above.';
      };
      if (!FORM_KEY) return mailto();
      button.disabled = true;
      status.textContent = 'Sending\u2026';
      // Don't leave the visitor waiting on a slow service
      var abort = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (abort) abort.abort(); }, 15000);
      fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: abort ? abort.signal : undefined,
        body: JSON.stringify({
          access_key: FORM_KEY, subject: subject, from_name: name + ' via portfolio', replyto: email, botcheck: '',
          Name: name, Email: email, Brand: brand || 'n/a', Needs: f.type.value, Message: message || '(no details)'
        })
      }).then(function (r) { clearTimeout(timer); return r.json(); }).then(function (r) {
        if (!r.success) throw new Error(r.message);
        form.reset();
        status.textContent = 'Sent. Thanks, ' + name.split(' ')[0] + '. I\u2019ll reply to ' + email + ' within two days.';
      }).catch(mailto).then(function () { button.disabled = false; });
    });

    if (window.NL_INTRO && !store('nl-intro-seen')) {
      setTimeout(function () { openDialog('about'); }, reduce ? 0 : 900);
    }
  }

  /* ---------- Page transitions ---------- */
  function wireTransitions() {
    document.body.appendChild(curtain);
    document.body.classList.add('arriving');
    requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.remove('arriving'); }); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      var href = a.getAttribute('href');
      if (!/^(\/design|cafe|menacity|shinsei|trueline)(#.*)?$/.test(href)) return;
      e.preventDefault();
      curtain.classList.add('on');
      setTimeout(function () { window.location.href = href; }, 420);
    });
    window.addEventListener('pageshow', function () { curtain.classList.remove('on'); });
  }

  /* ---------- Parallax on frames marked data-parallax ---------- */
  function wireParallax() {
    if (reduce) return;
    var plates = Array.prototype.slice.call(document.querySelectorAll('[data-parallax] .plate'));
    if (!plates.length) return;
    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      plates.forEach(function (p) {
        var r = p.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var t = (r.top + r.height / 2 - vh / 2) / vh;
        p.style.transform = 'translate3d(0,' + (t * -6).toFixed(2) + '%,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  window.NL = { loadSlots: loadSlots, openDialog: openDialog, reduce: reduce };

  document.addEventListener('DOMContentLoaded', function () {
    makeGrain();
    wireDialogs();
    wireTransitions();
    loadSlots();
    wireParallax();
    /* Featured films not uploaded yet show their placeholder frame instead of an empty player */
    document.querySelectorAll('.film-video').forEach(function (v) {
      function pending() { v.closest('.film').classList.add('is-pending'); }
      v.addEventListener('error', pending, true);
      if (v.networkState === 3) pending(); // NETWORK_NO_SOURCE: already failed before this ran
    });
  });
})();

(function () {
  var h = document.querySelector('.site-header');
  if (!h) return;
  var on = function () { h.classList.toggle('is-scrolled', window.scrollY > 40); };
  on(); window.addEventListener('scroll', on, { passive: true });
})();
