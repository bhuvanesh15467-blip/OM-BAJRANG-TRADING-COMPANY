/* ==========================================================================
   OM BAJRANG TRADING COMPANY — Sourcing Regions (Interactive Map) & Supply Process
   ========================================================================== */

window.OBT = window.OBT || {};

window.OBT.SourcingRegions = function () {
  var h = React.createElement;
  var COMPANY = window.OBT.COMPANY;
  var REGIONS = window.OBT.REGIONS;
  var Icons = window.OBT.Icons;

  var _active = React.useState(REGIONS[0] ? REGIONS[0].id : 'nashik');
  var activeId = _active[0];
  var setActiveId = _active[1];

  React.useEffect(
    function () {
      var timer = setTimeout(function () {
        setActiveId(function (prevId) {
          var idx = REGIONS.findIndex(function (r) {
            return r.id === prevId;
          });
          var nextIdx = idx === -1 ? 0 : (idx + 1) % REGIONS.length;
          return REGIONS[nextIdx].id;
        });
      }, 4000);
      return function () {
        clearTimeout(timer);
      };
    },
    [activeId, REGIONS.length]
  );

  var activeRegion =
    REGIONS.find(function (r) {
      return r.id === activeId;
    }) || REGIONS[0];

  return h(
    'section',
    { id: 'sourcing-regions', className: 'section-pad regions-section' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'reveal' },
        h('span', { className: 'eyebrow' }, 'Our Farmer Network & Sourcing Regions'),
        h(
          'h2',
          { className: 'display-h2', style: { marginTop: '10px', maxWidth: '22ch' } },
          'Four Specialized Maharashtra Belts. ',
          h('span', { className: 'serif-accent' }, 'One Direct Network.')
        )
      ),

      /* Highlighted Direct Farm-to-Business Message */
      h(
        'div',
        { className: 'direct-banner reveal' },
        h(
          'div',
          { className: 'direct-banner__icon' },
          h(Icons.ShieldCheck, { size: 24 })
        ),
        h(
          'blockquote',
          { className: 'direct-banner__quote' },
          '“' + COMPANY.directSourcingStatement + '”'
        )
      ),

      h(
        'div',
        { className: 'regions-layout reveal' },
        /* Interactive Geographical Map Card of Maharashtra Sourcing Hubs */
        h(
          'div',
          { className: 'map-card' },
          h(
            'div',
            { className: 'map-card__header' },
            h(
              'span',
              { className: 'eyebrow eyebrow--burgundy' },
              'Interactive Sourcing Map · Maharashtra'
            ),
            h(
              'span',
              { style: { fontSize: '0.78rem', fontWeight: 700, color: 'var(--green)' } },
              activeRegion.badge
            )
          ),
          h(
            'svg',
            {
              className: 'map-svg',
              viewBox: '20 34 480 296',
              role: 'img',
              'aria-label': 'Interactive map of Nashik, Sangola, Ratnagiri, and Nagpur sourcing regions in Maharashtra'
            },
            /* Soft Maharashtra stylized geographical silhouette */
            h('path', {
              d: 'M72,118 L112,78 L188,68 L272,62 L352,58 L442,68 L472,102 L462,158 L420,174 L388,196 L326,210 L278,242 L236,294 L172,306 L128,284 L96,232 L78,176 Z',
              fill: '#FAF4EC',
              stroke: '#6D0E26',
              strokeWidth: '2',
              strokeLinejoin: 'round'
            }),
            /* Connecting sourcing corridors to Nashik HQ */
            h('path', {
              d: 'M145,142 Q188,195 232,245',
              fill: 'none',
              stroke: '#C48B28',
              strokeWidth: '2',
              strokeDasharray: '5 5'
            }),
            h('path', {
              d: 'M145,142 Q275,112 405,108',
              fill: 'none',
              stroke: '#C48B28',
              strokeWidth: '2',
              strokeDasharray: '5 5'
            }),
            h('path', {
              d: 'M145,142 Q118,200 112,262',
              fill: 'none',
              stroke: '#C48B28',
              strokeWidth: '2',
              strokeDasharray: '5 5'
            }),
            h('text', {
              x: 260,
              y: 175,
              textAnchor: 'middle',
              fill: 'rgba(109, 14, 38, 0.12)',
              fontSize: '26',
              fontWeight: '800',
              letterSpacing: '6'
            }, 'MAHARASHTRA'),
            REGIONS.map(function (reg) {
              var isSel = reg.id === activeId;
              return h(
                'g',
                {
                  key: reg.id,
                  className: 'map-pin-btn',
                  onClick: function () {
                    setActiveId(reg.id);
                  },
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': 'Select ' + reg.name,
                  onKeyDown: function (e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(reg.id);
                    }
                  }
                },
                isSel
                  ? h('circle', {
                      cx: reg.pin.x,
                      cy: reg.pin.y,
                      r: 22,
                      className: 'map-pin-halo',
                      fill: 'rgba(109, 14, 38, 0.16)'
                    })
                  : null,
                h('circle', {
                  cx: reg.pin.x,
                  cy: reg.pin.y,
                  r: isSel ? 11 : 8,
                  fill: isSel ? '#6D0E26' : '#1E4D2B',
                  stroke: '#FFFFFF',
                  strokeWidth: '3'
                }),
                h(
                  'text',
                  {
                    x: reg.pin.x,
                    y: reg.pin.y - 18,
                    textAnchor: 'middle',
                    fill: isSel ? '#6D0E26' : '#2B1318',
                    fontSize: '13',
                    fontWeight: '800'
                  },
                  reg.name.replace(' Region', '')
                )
              );
            })
          ),
          h(
            'div',
            { className: 'map-active-summary' },
            h('div', { key: 'bar-' + activeRegion.id, className: 'map-active-summary__progress', 'aria-hidden': 'true' }),
            h(
              'div',
              { className: 'map-active-summary__top' },
              h('span', { className: 'map-active-summary__code' }, activeRegion.code + ' · ' + activeRegion.focus),
              h(
                'div',
                { className: 'map-hub-pills' },
                REGIONS.map(function (reg) {
                  return h(
                    'button',
                    {
                      key: reg.id,
                      type: 'button',
                      className: 'map-hub-pill' + (reg.id === activeId ? ' is-active' : ''),
                      onClick: function () {
                        setActiveId(reg.id);
                      }
                    },
                    reg.name.replace(' Region', '')
                  );
                })
              )
            ),
            h(
              'div',
              { key: 'body-' + activeRegion.id, className: 'map-active-summary__body' },
              h('h3', { className: 'map-active-summary__title' }, activeRegion.name),
              h('p', { className: 'map-active-summary__desc' }, activeRegion.description),
              h(
                'div',
                { className: 'region-tags' },
                activeRegion.products.map(function (prod) {
                  return h('span', { key: prod, className: 'region-tag' }, prod);
                })
              )
            )
          )
        ),

        /* Regional Detail Cards */
        h(
          'div',
          { className: 'region-cards-stack' },
          REGIONS.map(function (reg) {
            var isActive = reg.id === activeId;
            return h(
              'button',
              {
                key: reg.id,
                type: 'button',
                className: 'region-card' + (isActive ? ' is-active' : ''),
                onClick: function () {
                  setActiveId(reg.id);
                }
              },
              h(
                'div',
                { className: 'region-card__top' },
                h('span', { className: 'region-card__code' }, reg.code + ' · ' + reg.focus),
                h(
                  'span',
                  { style: { fontSize: '0.75rem', fontWeight: 700, color: 'var(--burgundy)' } },
                  reg.badge
                )
              ),
              h('h3', { className: 'region-card__title' }, reg.headline),
              h('p', { className: 'region-card__desc' }, reg.description),
              h(
                'div',
                { className: 'region-tags' },
                reg.products.map(function (prod) {
                  return h('span', { key: prod, className: 'region-tag' }, prod);
                })
              )
            );
          })
        )
      )
    )
  );
};

window.OBT.SupplyProcess = function () {
  var h = React.createElement;
  var STEPS = window.OBT.PROCESS_STEPS;
  var Icons = window.OBT.Icons;

  var stepIcons = [
    Icons.Users,
    Icons.SunSprout,
    Icons.ShieldCheck,
    Icons.PackageBox,
    Icons.Truck
  ];

  return h(
    'section',
    { id: 'process', className: 'section-pad process-section' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'section-head reveal' },
        h(
          'div',
          null,
          h('span', { className: 'eyebrow' }, 'Our Complete Supply Process'),
          h(
            'h2',
            { className: 'display-h2', style: { marginTop: '10px' } },
            'From Farm Gate to ',
            h('span', { className: 'serif-accent' }, 'Retail Shelf.')
          )
        ),
        h(
          'p',
          { className: 'lead-copy', style: { maxWidth: '46ch' } },
          'Every shipment follows a disciplined 5-stage operational workflow designed to preserve orchard freshness and dependable delivery.'
        )
      ),

      h(
        'div',
        { className: 'process-grid reveal' },
        STEPS.map(function (item, idx) {
          var IconComp = stepIcons[idx] || Icons.CheckCircle;
          return h(
            'div',
            { key: item.step, className: 'process-step' },
            h('span', { className: 'process-step__num' }, item.step),
            h(
              'div',
              { className: 'process-step__icon' },
              h(IconComp, { size: 22 })
            ),
            h('h3', { className: 'process-step__title' }, item.title),
            h('p', { className: 'process-step__desc' }, item.desc)
          );
        })
      ),

      h(
        'div',
        { className: 'process-visual-strip reveal' },
        h(
          'div',
          { className: 'process-photo-tile' },
          h('img', {
            src: 'assets/images/gallery-guava-orchard.jpg',
            alt: 'Fresh orchard harvesting with protective fruit sleeving at the farm',
            loading: 'lazy'
          }),
          h('div', { className: 'process-photo-tile__caption' }, 'Direct Orchard Harvesting')
        ),
        h(
          'div',
          { className: 'process-photo-tile' },
          h('img', {
            src: 'assets/images/gallery-mango-packaging.jpg',
            alt: 'Hygienic fruit grading and foam-netted carton packaging',
            loading: 'lazy'
          }),
          h('div', { className: 'process-photo-tile__caption' }, 'Inspection & Hygienic Packing')
        ),
        h(
          'div',
          { className: 'process-photo-tile' },
          h('img', {
            src: 'assets/images/gallery-logistics.jpg',
            alt: 'Produce transport truck ready for transportation dispatch',
            loading: 'lazy'
          }),
          h('div', { className: 'process-photo-tile__caption' }, 'Reliable Dispatch & Transit')
        )
      )
    )
  );
};
