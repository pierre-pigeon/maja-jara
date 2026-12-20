(() => {
  "use strict";
  const app = window.MajaJara ||= {};
  function initNavigation() {
    const links = [...document.querySelectorAll('.contents a')];
    const items = links
      .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
      .filter(item => item.section);
    if (!items.length) return;

    let current = null;
    let frame = 0;
    let anchorTarget = null;
    let settleTimer;

    function setActive(item) {
      if (item === current) return;
      current = item;
      for (const { link } of items) {
        if (link === item.link) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }

    function update() {
      frame = 0;
      if (anchorTarget) return;
      const viewport = window.innerHeight;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
      const remaining = Math.max(0, maxScroll - window.scrollY);
      // When scrolling near the end, gradually extend the reading line so
      // short final sections can become active even if they can't reach the top.
      const readingLine = Math.max(
        Math.min(140, viewport * 0.22),
        maxScroll > 0 ? viewport - 80 - remaining * 2 : 0
      );
      let next = items[0];
      for (const item of items) {
        if (item.section.getBoundingClientRect().top <= readingLine) next = item;
        else break;
      }
      if (maxScroll > 0 && remaining <= 2) next = items[items.length - 1];
      setActive(next);
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function releaseAnchor() {
      clearTimeout(settleTimer);
      anchorTarget = null;
    }

    function waitForScrollToSettle() {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(releaseAnchor, 180);
    }

    for (const item of items) {
      item.link.addEventListener('click', event => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        anchorTarget = item;
        setActive(item);
        waitForScrollToSettle();
      });
    }

    window.addEventListener('scroll', () => {
      if (anchorTarget) waitForScrollToSettle();
      else requestUpdate();
    }, { passive: true });

    // User input overrides an ongoing native smooth anchor scroll.
    for (const event of ['wheel', 'touchstart', 'pointerdown']) {
      window.addEventListener(event, releaseAnchor, { passive: true });
    }
    window.addEventListener('keydown', event => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) releaseAnchor();
    });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('load', requestUpdate);
    document.fonts?.ready.then(requestUpdate);

    update();
  }
  Object.assign(app, { initNavigation });
})();
