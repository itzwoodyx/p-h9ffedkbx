/* The design values he set in the editor, put on the page.

   The editor writes rules into the content file instead of editing this
   stylesheet, so every value he changes arrives as one small rule that lands
   after the site's own styles. A value he never touched is not here at all, and
   with no rules in the file this adds nothing to the page. */
(function () {
  var style = null;

  function markPage() {
    var parts = (new URLSearchParams(location.search).get('v') || location.hash.replace(/^#\/?/, '')).split('/').filter(Boolean);
    document.documentElement.dataset.woodyPage = parts.slice(0, parts[0] === 'work' ? 3 : 1).join('/') || 'home';
  }
  function rules() {
    var s = window.SITE && window.SITE.styles;
    return (s && s.rules) || {};
  }

  function build() {
    var r = rules();
    var keys = Object.keys(r);
    if (!keys.length) return '';
    /* global first, then the page, then the element: the same order the editor
       shows, so an element keeps what he set on it */
    var order = function (k) { return k.charAt(0) === 'g' ? 0 : k.charAt(0) === 'p' ? 1 : 2; };
    keys.sort(function (a, b) { return order(a) - order(b); });

    var plain = [];
    var media = {};
    keys.forEach(function (k) {
      var rule = r[k];
      if (!rule || !rule.sel || !rule.decls) return;
      var body = Object.keys(rule.decls).filter(function (p) {
        return rule.decls[p] !== '' && rule.decls[p] != null;
      }).map(function (p) { return p + ':' + String(rule.decls[p]).replace(/\s*!important\s*$/i,'') + '!important'; }).join(';');
      if (!body) return;
      var line = rule.sel + '{' + body + '}';
      if (rule.media) (media[rule.media] = media[rule.media] || []).push(line);
      else plain.push(line);
    });

    var out = plain.slice();
    Object.keys(media).forEach(function (m) {
      out.push('@media' + m + '{' + media[m].join('') + '}');
    });

    /* keyframes are stored whole (CSS cannot override a single step) and
       written back whole. No !important: it is ignored inside @keyframes. */
    var kf = (window.SITE && window.SITE.styles && window.SITE.styles.keyframes) || {};
    var kfMedia = (window.SITE && window.SITE.styles && window.SITE.styles.keyframeMedia) || {};
    Object.keys(kf).forEach(function (name) {
      var steps = kf[name];
      if (!steps || !steps.length) return;
      var body = steps.map(function (st) {
        var decls = st.decls || {};
        var css = Object.keys(decls).filter(function (p) { return decls[p] !== '' && decls[p] != null; })
          .map(function (p) { return p + ':' + decls[p]; }).join(';');
        return css ? st.sel + '{' + css + '}' : '';
      }).join('');
      if (!body) return;
      /* a block the site declares inside a media query is written back inside
         the same one, so an override cannot widen where it applies */
      var media = String(kfMedia[name] || '').trim();
      var block = '@keyframes ' + name + '{' + body + '}';
      out.push(media ? media + '{' + block + '}' : block);
    });
    return out.join('\n');
  }

  function paint() {
    markPage();
    var css = build();
    if (!css) { if (style) style.textContent = ''; return; }
    if (!style) {
      style = document.createElement('style');
      style.id = 'site-overrides';
      document.head.appendChild(style);
    }
    style.textContent = css;
  }

  /* the page redraws on every route change, and the content file can be
     replaced while the page is open (the editor does exactly that), so the
     rules are rebuilt whenever the page changes under them */
  paint();
  window.addEventListener('hashchange', function () { setTimeout(paint, 0); });
  window.SITE_STYLES_REPAINT = paint;
})();
