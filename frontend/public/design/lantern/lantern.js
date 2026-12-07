/* Lantern House: menu data, hours, the glass wall, the board and pickup orders */
(function () {
  'use strict';

  // Every item has a drawing in ink.svg (art) and a table tone for its product shot
  var MENU = [
    { id: 'coffee', name: 'Coffee', note: 'single origin on rotation, roasted in LA', art: 'cup', items: [
      { id: 'espresso', n: 'Espresso', p: 3.75, d: 'Double shot, short and sweet.', art: 'espresso' },
      { id: 'cortado', n: 'Cortado', p: 4.5, d: 'Equal parts espresso and warm milk.', art: 'espresso', tone: 'oxblood' },
      { id: 'lantern-latte', n: 'Lantern latte', p: 6.25, d: 'Wildflower honey, orange peel, steamed milk.', art: 'cup', tag: 'house' },
      { id: 'pour-over', n: 'Pour-over', p: 5.5, d: 'Ask what is on the bar today.', art: 'pourover', tone: 'night' },
      { id: 'cold-brew', n: 'Cold brew', p: 5.25, d: 'Steeped eighteen hours.', art: 'iced' }
    ]},
    { id: 'tea', name: 'Tea', note: 'loose leaf, brewed to order', art: 'teapot', items: [
      { id: 'hojicha', n: 'Hojicha latte', p: 5.75, d: 'Roasted green tea, toasty and low in caffeine.', art: 'bowl' },
      { id: 'barley', n: 'Roasted barley tea', p: 4, d: 'Hot or iced. No caffeine.', art: 'iced', tone: 'night' },
      { id: 'jasmine', n: 'Jasmine pearl', p: 4.75, d: 'Hand-rolled, opens in the pot.', art: 'teapot', tone: 'oxblood' },
      { id: 'chai', n: 'House chai', p: 5.5, d: 'Black tea, ginger, cardamom, a crack of pepper.', art: 'bowl', tone: 'oxblood' }
    ]},
    { id: 'other', name: 'Not coffee', note: 'for the evening crowd', art: 'mug', items: [
      { id: 'cocoa', n: 'Dark hot chocolate', p: 5.25, d: '70% cacao, a pinch of sea salt.', art: 'mug' },
      { id: 'yuzu', n: 'Yuzu soda', p: 4.75, d: 'Bright, fizzy, not too sweet.', art: 'iced', tone: 'oxblood' },
      { id: 'oat', n: 'Steamed oat milk', p: 4, d: 'With cinnamon. Good before bed.', art: 'mug', tone: 'night' }
    ]},
    { id: 'bakery', name: 'Bakery', note: 'baked here every morning till it runs out', art: 'croissant', items: [
      { id: 'croissant', n: 'Butter croissant', p: 4.25, d: 'Laminated over three days.', art: 'croissant' },
      { id: 'morning-bun', n: 'Black sesame morning bun', p: 5, d: 'Sesame sugar, orange zest.', art: 'bun', tag: 'house', tone: 'oxblood' },
      { id: 'cardamom', n: 'Cardamom knot', p: 4.75, d: 'Soft, sticky, Swedish-ish.', art: 'knot', tone: 'night' },
      { id: 'cookie', n: 'Brown butter cookie', p: 3.5, d: 'Flaky salt on top.', art: 'cookie' }
    ]},
    { id: 'after5', name: 'After five', note: 'small plates from 5pm, when the wall is brightest', art: 'toast', items: [
      { id: 'onigiri', n: 'Toasted rice onigiri', p: 6.5, d: 'Grilled until crisp, brushed with soy butter.', art: 'onigiri', tone: 'night' },
      { id: 'miso-toast', n: 'Miso butter toast', p: 8, d: 'Thick-cut milk bread, white miso, scallion.', art: 'toast' },
      { id: 'tinned-fish', n: 'Tinned fish plate', p: 14, d: 'Sardines, bread, pickled shallot, lemon.', art: 'tin', tone: 'oxblood' },
      { id: 'pickles', n: 'Pickled things', p: 6, d: 'Whatever is in the jars this week.', art: 'jar', tone: 'night' }
    ]}
  ];

  // Opening hours by weekday, 0 = Sunday. [open, close] in 24h hours.
  var HOURS = [[8, 18], [7, 15], [7, 21], [7, 21], [7, 21], [7, 23], [7, 23]];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + n.toFixed(2); };
  var board = function (n) { return n.toFixed(2).replace(/\.00$/, ''); };
  var fmtHour = function (h) { var s = h >= 12 ? 'pm' : 'am'; var x = h % 12 || 12; return x + s; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var ink = function (name, cls) { return '<svg class="ink' + (cls ? ' ' + cls : '') + '" viewBox="0 0 200 200" aria-hidden="true"><use href="/design/lantern/ink.svg#' + name + '"/></svg>'; };
  var art = function (it) { return '<div class="art' + (it.tone ? ' tone-' + it.tone : '') + '">' + ink(it.art) + '</div>'; };
  var find = function (id) {
    for (var i = 0; i < MENU.length; i++) for (var j = 0; j < MENU[i].items.length; j++) if (MENU[i].items[j].id === id) return MENU[i].items[j];
    return null;
  };
  var sectionOf = function (it) { return MENU.filter(function (s) { return s.items.indexOf(it) > -1; })[0]; };

  /* ---------- Open / closed ---------- */
  function status() {
    var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    var t = HOURS[d], open = h >= t[0] && h < t[1];
    var text = open ? 'Open now<br>until ' + fmtHour(t[1]) : 'Closed now<br>opens ' + nextOpen(d, h);
    $$('[data-status]').forEach(function (el) {
      el.classList.toggle('is-open', open);
      el.innerHTML = '<span class="bulb"></span>' + text;
    });
    $$('[data-hours]').forEach(function (ul) {
      ul.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (i) {
        return '<li' + (i === d ? ' class="today"' : '') + '><span>' + DAYS[i] + (i === d ? ' (today)' : '') + '</span><span class="dots"></span><span>' + fmtHour(HOURS[i][0]) + '&ndash;' + fmtHour(HOURS[i][1]) + '</span></li>';
      }).join('');
    });
  }
  function nextOpen(d, h) {
    if (h < HOURS[d][0]) return 'today ' + fmtHour(HOURS[d][0]);
    var n = (d + 1) % 7;
    return (n === 0 ? 'Sunday ' : 'tomorrow ') + fmtHour(HOURS[n][0]);
  }

  /* ---------- The glass block wall ---------- */
  function wall() {
    var blocks = $('.blocks');
    if (!blocks) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 260; i++) frag.appendChild(document.createElement('span'));
    blocks.appendChild(frag);
    var hero = $('.hero'), lamp = $('.wall .lamp');
    if (!hero || !lamp || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // The light behind the wall drifts toward the cursor, slowly, like someone walking past a lamp
    var tx = 64, ty = 46, x = tx, y = ty;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = 30 + ((e.clientX - r.left) / r.width) * 50;
      ty = 30 + ((e.clientY - r.top) / r.height) * 35;
    });
    (function tick() {
      x += (tx - x) * .04; y += (ty - y) * .04;
      lamp.style.setProperty('--lx', x.toFixed(2) + '%');
      lamp.style.setProperty('--ly', y.toFixed(2) + '%');
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- Home: Menu No. 01 product grid and today's board ---------- */
  function home() {
    var grid = $('[data-products]');
    if (grid) {
      grid.innerHTML = ['lantern-latte', 'hojicha', 'morning-bun', 'miso-toast'].map(function (id) {
        var it = find(id);
        return '<a class="product" href="/design/lantern/order#' + sectionOf(it).id + '">' + art(it) + '<span class="row"><span class="name">' + esc(it.n) + '</span><span class="price">' + money(it.p) + '</span></span><span class="d">' + esc(it.d) + '</span></a>';
      }).join('');
    }
    var today = $('[data-today]');
    if (today) {
      today.innerHTML = ['espresso', 'lantern-latte', 'hojicha', 'croissant', 'morning-bun', 'onigiri', 'miso-toast'].map(function (id) {
        var it = find(id);
        return '<li><span>' + esc(it.n) + '</span><span class="dots"></span><span>' + board(it.p) + '</span></li>';
      }).join('');
    }
  }

  /* ---------- Menu poster ---------- */
  function poster() {
    var body = $('[data-poster]');
    if (!body) return;
    function render(filter) {
      body.innerHTML = MENU.filter(function (s) { return filter === 'all' || s.id === filter; }).map(function (s) {
        return '<section class="poster-sec"><h2>' + esc(s.name) + '</h2><p class="note">' + esc(s.note) + '</p><ul class="leaders">' +
          s.items.map(function (it) {
            return '<li><span>' + esc(it.n) + (it.tag ? ' &#9733;' : '') + '</span><span class="dots"></span><span>' + board(it.p) + '</span></li><li><span class="d">' + esc(it.d) + '</span></li>';
          }).join('') + '</ul>' + ink(s.art) + '</section>';
      }).join('');
    }
    var tabs = $('[data-tabs]');
    tabs.innerHTML = [{ id: 'all', name: 'Everything' }].concat(MENU).map(function (s) {
      return '<button type="button" class="tab" data-f="' + s.id + '" aria-pressed="' + (s.id === 'all') + '">' + esc(s.name) + '</button>';
    }).join('');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]');
      if (!b) return;
      $$('.tab', tabs).forEach(function (t) { t.setAttribute('aria-pressed', String(t === b)); });
      render(b.dataset.f);
    });
    render('all');
  }

  /* ---------- Pickup order ---------- */
  var KEY = 'lantern-cart';
  var cart = load();
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function count() { var n = 0; for (var k in cart) n += cart[k]; return n; }
  function badge() { $$('.cart-count').forEach(function (el) { var n = count(); el.textContent = n ? String(n) : ''; }); }

  function order() {
    var list = $('[data-order]');
    if (!list) return;
    $('[data-cats]').innerHTML = MENU.map(function (s) { return '<a class="cap" href="#' + s.id + '">' + esc(s.name) + '</a>'; }).join('');
    list.innerHTML = MENU.map(function (s) {
      return '<section class="order-sec" id="' + s.id + '"><h2 class="cap">' + esc(s.name) + '</h2><div class="order-grid">' + s.items.map(function (it) {
        return '<article class="product" data-id="' + it.id + '">' + art(it) + '<span class="row"><span class="name">' + esc(it.n) + '</span><span class="price">' + money(it.p) + '</span></span><span class="d">' + esc(it.d) + '</span><button type="button" class="add" data-add="' + it.id + '">Add</button></article>';
      }).join('') + '</div></section>';
    }).join('');
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (!b) return;
      cart[b.dataset.add] = (cart[b.dataset.add] || 0) + 1;
      save(); drawCart();
    });

    var times = $('#pickup');
    var now = new Date(), t = HOURS[now.getDay()];
    var start = Math.max(Math.ceil((now.getHours() * 60 + now.getMinutes() + 15) / 15) * 15, t[0] * 60);
    var opts = [];
    for (var m = start; m <= t[1] * 60 - 15 && opts.length < 16; m += 15) {
      var h = Math.floor(m / 60), mm = m % 60;
      opts.push('<option>' + ((h % 12) || 12) + ':' + (mm < 10 ? '0' : '') + mm + (h >= 12 ? 'pm' : 'am') + '</option>');
    }
    times.innerHTML = opts.length ? '<option>As soon as it\'s ready</option>' + opts.join('') : '<option>Tomorrow when we open</option>';

    $('#cart').addEventListener('click', function (e) {
      var b = e.target.closest('[data-q]');
      if (!b) return;
      var id = b.dataset.id;
      cart[id] = (cart[id] || 0) + Number(b.dataset.q);
      if (cart[id] <= 0) delete cart[id];
      save(); drawCart();
    });
    $('#order-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!count()) return;
      var name = $('#name').value.trim() || 'friend';
      var num = 'LH-' + String(Math.floor(1000 + Math.random() * 9000));
      var when = $('#pickup').value.indexOf('As soon') === 0 ? 'in about 10 minutes' : 'at ' + esc($('#pickup').value);
      $('#cart').innerHTML = '<div class="ticket"><span class="cap">Order in</span><span class="num">' + num + '</span><p class="leaders">Thanks, ' + esc(name) + '. We&rsquo;ll call your name at the counter ' + when + '.</p><p class="cart-empty">pay at the counter when you pick up</p></div>';
      cart = {}; save(); badge();
      $$('.order-grid .product').forEach(function (el) { el.classList.remove('is-in'); });
    });
    drawCart();
  }

  function drawCart() {
    badge();
    var lines = $('#cart-lines'), total = 0;
    if (!lines) return;
    var ids = Object.keys(cart);
    lines.innerHTML = ids.map(function (id) {
      var it = find(id);
      if (!it) return '';
      total += it.p * cart[id];
      return '<li><span>' + esc(it.n) + '</span><span class="qty"><button type="button" data-q="-1" data-id="' + id + '" aria-label="Remove one ' + esc(it.n) + '">&minus;</button><span>' + cart[id] + '</span><button type="button" data-q="1" data-id="' + id + '" aria-label="Add one ' + esc(it.n) + '">+</button></span><span>' + money(it.p * cart[id]) + '</span></li>';
    }).join('');
    $('#cart-empty').hidden = ids.length > 0;
    $('#cart-total').textContent = money(total);
    $('#place').disabled = !ids.length;
    $$('.order-grid .product').forEach(function (el) { el.classList.toggle('is-in', !!cart[el.dataset.id]); });
  }

  /* ---------- Nav: clear over the hero, dark glass once you scroll ---------- */
  function bar() {
    var el = $('.bar');
    if (!el) return;
    var on = function () { el.classList.toggle('is-solid', scrollY > 40); };
    addEventListener('scroll', on, { passive: true });
    on();
  }

  /* ---------- Wordmarks set edge to edge ---------- */
  // Each oversized line is sized so its text exactly fills the column, whatever the font loads as
  function fit() {
    $$('.wordmark, .page-word, .foot-word').forEach(function (el) {
      var span = el.firstElementChild;
      if (!span || span.className !== 'fit') { el.innerHTML = '<span class="fit">' + el.innerHTML + '</span>'; span = el.firstElementChild; }
      el.style.fontSize = '100px';
      var w = span.getBoundingClientRect().width;
      if (w) el.style.fontSize = (100 * el.clientWidth / w).toFixed(2) + 'px';
    });
  }

  window.LANTERN = { MENU: MENU, ink: ink, art: art };

  document.addEventListener('DOMContentLoaded', function () {
    status(); wall(); home(); poster(); order(); badge(); fit(); bar();
    if (document.fonts) document.fonts.ready.then(fit);
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 100); });
    setInterval(status, 60000);
  });
})();
