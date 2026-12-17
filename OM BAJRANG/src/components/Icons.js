/* ==========================================================================
   OM BAJRANG TRADING COMPANY — Clean Vector Icons (UI Chrome Only)
   ========================================================================== */

window.OBT = window.OBT || {};

window.OBT.Icons = (function () {
  var h = React.createElement;

  function svg(props, children) {
    return h(
      'svg',
      Object.assign(
        {
          xmlns: 'http://www.w3.org/2000/svg',
          width: props.size || 20,
          height: props.size || 20,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: props.strokeWidth || 1.9,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true'
        },
        props
      ),
      children
    );
  }

  return {
    LeafMark: function (props) {
      return h(
        'svg',
        {
          xmlns: 'http://www.w3.org/2000/svg',
          width: (props && props.size) || 22,
          height: (props && props.size) || 22,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true'
        },
        [
          h('path', { key: 1, d: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z' }),
          h('path', { key: 2, d: 'M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12' })
        ]
      );
    },
    Phone: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' })
      ]);
    },
    Mail: function (p) {
      return svg(p || {}, [
        h('rect', { key: 1, width: 20, height: 16, x: 2, y: 4, rx: 2 }),
        h('path', { key: 2, d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' })
      ]);
    },
    MapPin: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }),
        h('circle', { key: 2, cx: 12, cy: 10, r: 3 })
      ]);
    },
    WhatsApp: function (p) {
      return h(
        'svg',
        {
          xmlns: 'http://www.w3.org/2000/svg',
          width: (p && p.size) || 20,
          height: (p && p.size) || 20,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          'aria-hidden': 'true'
        },
        [
          h('path', {
            key: 1,
            d: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39.01.56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.32-.3.49-.15.17-.31.38-.44.51-.14.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z'
          })
        ]
      );
    },
    ArrowRight: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M5 12h14' }),
        h('path', { key: 2, d: 'm12 5 7 7-7 7' })
      ]);
    },
    CheckCircle: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14' }),
        h('path', { key: 2, d: 'm9 11 3 3L22 4' })
      ]);
    },
    ShieldCheck: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }),
        h('path', { key: 2, d: 'm9 12 2 2 4-4' })
      ]);
    },
    Users: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }),
        h('circle', { key: 2, cx: 9, cy: 7, r: 4 }),
        h('path', { key: 3, d: 'M22 21v-2a4 4 0 0 0-3-3.87' }),
        h('path', { key: 4, d: 'M16 3.13a4 4 0 0 1 0 7.75' })
      ]);
    },
    SunSprout: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M7 20h10' }),
        h('path', { key: 2, d: 'M10 20c5.5-2.5.8-6.4 3-10' }),
        h('path', { key: 3, d: 'M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z' }),
        h('path', { key: 4, d: 'M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z' })
      ]);
    },
    PackageBox: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M16.5 9.4 7.55 4.24' }),
        h('path', { key: 2, d: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' }),
        h('polyline', { key: 3, points: '3.29 7 12 12 20.71 7' }),
        h('line', { key: 4, x1: 12, x2: 12, y1: 22, y2: 12 })
      ]);
    },
    Truck: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2' }),
        h('path', { key: 2, d: 'M15 18H9' }),
        h('path', { key: 3, d: 'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14' }),
        h('circle', { key: 4, cx: 17, cy: 18, r: 2 }),
        h('circle', { key: 5, cx: 7, cy: 18, r: 2 })
      ]);
    },
    Menu: function (p) {
      return svg(p || {}, [
        h('line', { key: 1, x1: 4, x2: 20, y1: 6, y2: 6 }),
        h('line', { key: 2, x1: 4, x2: 20, y1: 12, y2: 12 }),
        h('line', { key: 3, x1: 4, x2: 20, y1: 18, y2: 18 })
      ]);
    },
    Close: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'M18 6 6 18' }),
        h('path', { key: 2, d: 'm6 6 12 12' })
      ]);
    },
    Store: function (p) {
      return svg(p || {}, [
        h('path', { key: 1, d: 'm2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7' }),
        h('path', { key: 2, d: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8' }),
        h('path', { key: 3, d: 'M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4' }),
        h('path', { key: 4, d: 'M2 7h20' }),
        h('path', { key: 5, d: 'M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7' })
      ]);
    }
  };
})();
