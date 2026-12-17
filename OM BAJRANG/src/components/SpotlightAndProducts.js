/* ==========================================================================
   OM BAJRANG TRADING COMPANY — Produce Spotlight, Products Grid & Detail Modal
   ========================================================================== */

window.OBT = window.OBT || {};

window.OBT.ProduceSpotlight = function (props) {
  var h = React.createElement;
  var PRODUCTS = window.OBT.PRODUCTS;
  var Icons = window.OBT.Icons;

  var featured = PRODUCTS;

  var _idx = React.useState(0);
  var activeIndex = _idx[0];
  var setActiveIndex = _idx[1];

  var _paused = React.useState(false);
  var isPaused = _paused[0];
  var setIsPaused = _paused[1];

  React.useEffect(
    function () {
      if (isPaused) return;
      var timer = setTimeout(function () {
        setActiveIndex(function (prev) {
          return (prev + 1) % featured.length;
        });
      }, 3000);
      return function () {
        clearTimeout(timer);
      };
    },
    [activeIndex, isPaused, featured.length]
  );

  var current = featured[activeIndex] || featured[0];

  return h(
    'section',
    {
      className: 'spotlight-section',
      style: { backgroundColor: current.spotlightBg },
      'aria-label': 'Featured Harvest Spotlight'
    },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'spotlight-topbar' },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '16px' } },
          h(
            'span',
            { className: 'eyebrow eyebrow--light' },
            (activeIndex + 1 < 10 ? '0' + (activeIndex + 1) : activeIndex + 1) +
              ' / ' +
              (featured.length < 10 ? '0' + featured.length : featured.length) +
              ' · SEASONAL SPOTLIGHT'
          ),
          h(
            'div',
            { className: 'spotlight-indicators' },
            featured.map(function (item, idx) {
              return h('button', {
                key: item.id,
                type: 'button',
                className: 'spotlight-dot' + (idx === activeIndex ? ' is-active' : ''),
                'aria-label': 'View ' + item.name,
                onClick: function () {
                  setActiveIndex(idx);
                }
              });
            })
          )
        ),
        h(
          'div',
          { className: 'spotlight-tabs' },
          featured.map(function (item, idx) {
            return h(
              'button',
              {
                key: item.id,
                type: 'button',
                className: 'spotlight-tab' + (idx === activeIndex ? ' is-active' : ''),
                onClick: function () {
                  setActiveIndex(idx);
                }
              },
              item.name
            );
          })
        )
      ),

      h(
        'div',
        { className: 'spotlight-stage' },
        h(
          'div',
          { key: 'word-' + current.id, className: 'spotlight-bg-word', 'aria-hidden': 'true' },
          current.spotlightWord
        ),
        h(
          'div',
          { className: 'spotlight-media' },
          h(
            'div',
            { key: 'card-' + current.id, className: 'spotlight-photo-card' },
            h('img', {
              src: current.image,
              alt: current.name + ' sourced by OM BAJRANG TRADING COMPANY',
              loading: 'eager'
            })
          )
        ),
        h(
          'div',
          { key: 'info-' + current.id, className: 'spotlight-info' },
          h('span', { className: 'eyebrow eyebrow--light' }, current.region),
          h('h2', { className: 'spotlight-title' }, current.name),
          h('p', { className: 'spotlight-desc' }, current.fullDesc),
          h(
            'div',
            { className: 'spec-table' },
            h(
              'div',
              { className: 'spec-row spec-row--light' },
              h('span', { className: 'spec-row__label' }, 'Origin Belt'),
              h('span', { className: 'spec-row__value' }, current.origin)
            ),
            h(
              'div',
              { className: 'spec-row spec-row--light' },
              h('span', { className: 'spec-row__label' }, 'Procurement'),
              h('span', { className: 'spec-row__value' }, current.sourcingModel)
            ),
            h(
              'div',
              { className: 'spec-row spec-row--light' },
              h('span', { className: 'spec-row__label' }, 'Packaging'),
              h('span', { className: 'spec-row__value' }, 'Hygienic Wholesale & Export Packing')
            ),
            h(
              'div',
              { className: 'spec-row spec-row--light' },
              h('span', { className: 'spec-row__label' }, 'Trade Buyers'),
              h('span', { className: 'spec-row__value' }, current.supplyAudience)
            )
          ),
          h(
            'div',
            {
              className: 'spotlight-actions',
              onMouseEnter: function () {
                setIsPaused(true);
              },
              onMouseLeave: function () {
                setIsPaused(false);
              }
            },
            h(
              'button',
              {
                type: 'button',
                className: 'btn btn--cream',
                onClick: function () {
                  props.onSelectProduct(current);
                }
              },
              'View Fruit Specifications',
              h(Icons.ArrowRight, { size: 16 })
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'btn btn--outline',
                style: { color: '#FFFFFF', borderColor: 'rgba(255, 255, 255, 0.55)' },
                onClick: function () {
                  if (props.onEnquireProduct) {
                    props.onEnquireProduct(current.name);
                  }
                }
              },
              'Request Quote'
            )
          )
        )
      )
    ),
    /* Organic Cream Wave Transition (Signature Reference Divider) */
    h(
      'div',
      { className: 'wave-divider', 'aria-hidden': 'true' },
      h(
        'svg',
        { viewBox: '0 0 1440 90', preserveAspectRatio: 'none' },
        h('path', {
          fill: '#FAF4EC',
          d: 'M0,32 C120,76 220,12 360,44 C500,76 620,14 760,48 C900,82 1040,18 1180,46 C1290,68 1370,32 1440,22 L1440,90 L0,90 Z'
        })
      )
    )
  );
};

window.OBT.ProductsSection = function (props) {
  var h = React.createElement;
  var PRODUCTS = window.OBT.PRODUCTS;
  var Icons = window.OBT.Icons;

  var categories = ['All', 'Grapes', 'Orchard Fruits', 'Mangoes', 'Exotic Fruits', 'Citrus', 'Melons'];
  var _cat = React.useState('All');
  var activeCategory = _cat[0];
  var setActiveCategory = _cat[1];

  var visibleProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter(function (p) {
          return p.category === activeCategory;
        });

  return h(
    'section',
    { id: 'products', className: 'section-pad products-section' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'section-head reveal' },
        h(
          'div',
          null,
          h('span', { className: 'eyebrow' }, 'Our Fresh Fruit Portfolio · 10 Varieties'),
          h(
            'h2',
            { className: 'display-h2', style: { marginTop: '10px' } },
            'Farm-Direct Produce. ',
            h('span', { className: 'serif-accent' }, 'Trade Ready.')
          )
        ),
        h(
          'div',
          { className: 'filter-pills', role: 'tablist', 'aria-label': 'Filter fruit categories' },
          categories.map(function (cat) {
            return h(
              'button',
              {
                key: cat,
                type: 'button',
                role: 'tab',
                'aria-selected': activeCategory === cat,
                className: 'filter-pill' + (activeCategory === cat ? ' is-active' : ''),
                onClick: function () {
                  setActiveCategory(cat);
                }
              },
              cat
            );
          })
        )
      ),

      h(
        'div',
        { className: 'products-grid' },
        visibleProducts.map(function (product) {
          return h(
            'article',
            { key: product.id, className: 'product-card' },
            h(
              'div',
              { className: 'product-card__media' },
              h('img', {
                src: product.image,
                alt: product.name + ' supplied by OM BAJRANG TRADING COMPANY from ' + product.region,
                loading: 'lazy'
              }),
              h('span', { className: 'product-card__region' }, product.region)
            ),
            h(
              'div',
              { className: 'product-card__body' },
              h('h3', { className: 'product-card__title' }, product.name),
              h('p', { className: 'product-card__desc' }, product.shortDesc),
              h('div', { className: 'product-card__meta' }, product.sourcingModel),
              h(
                'div',
                { className: 'product-card__actions' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'btn btn--outline btn--sm',
                    onClick: function () {
                      props.onSelectProduct(product);
                    }
                  },
                  'Details'
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'btn btn--primary btn--sm',
                    'aria-label': 'Enquire about ' + product.name,
                    onClick: function () {
                      if (props.onEnquireProduct) {
                        props.onEnquireProduct(product.name);
                      }
                    }
                  },
                  'Enquire'
                )
              )
            )
          );
        })
      )
    )
  );
};

window.OBT.ProductDetailModal = function (props) {
  var h = React.createElement;
  var Icons = window.OBT.Icons;
  var product = props.product;

  React.useEffect(
    function () {
      if (!product) return;
      function onKey(e) {
        if (e.key === 'Escape') props.onClose();
      }
      window.addEventListener('keydown', onKey);
      return function () {
        window.removeEventListener('keydown', onKey);
      };
    },
    [product]
  );

  if (!product) return null;

  return h(
    'div',
    {
      className: 'modal-backdrop',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': product.name + ' details',
      onClick: function (e) {
        if (e.target === e.currentTarget) props.onClose();
      }
    },
    h(
      'div',
      { className: 'modal-card' },
      h(
        'button',
        {
          type: 'button',
          className: 'modal-close',
          'aria-label': 'Close product details',
          onClick: props.onClose
        },
        h(Icons.Close, { size: 18 })
      ),
      h(
        'div',
        { className: 'product-modal-grid' },
        h(
          'div',
          { className: 'product-modal-img' },
          h('img', {
            src: product.image,
            alt: product.name + ' high-resolution produce view'
          })
        ),
        h(
          'div',
          null,
          h('span', { className: 'eyebrow' }, product.category + ' · ' + product.region),
          h(
            'h2',
            { className: 'display-h2', style: { marginTop: '8px', fontSize: 'clamp(1.65rem, 3vw, 2.3rem)' } },
            product.name
          ),
          h(
            'p',
            { style: { color: 'var(--ink-muted)', marginTop: '14px', lineHeight: 1.65 } },
            product.fullDesc
          ),
          h(
            'div',
            { className: 'spec-table', style: { marginTop: '18px' } },
            h(
              'div',
              { className: 'spec-row' },
              h('span', { className: 'spec-row__label' }, 'Origin Belt'),
              h('span', { className: 'spec-row__value' }, product.origin)
            ),
            h(
              'div',
              { className: 'spec-row' },
              h('span', { className: 'spec-row__label' }, 'Sourcing Model'),
              h('span', { className: 'spec-row__value' }, product.sourcingModel)
            ),
            h(
              'div',
              { className: 'spec-row' },
              h('span', { className: 'spec-row__label' }, 'Packaging'),
              h('span', { className: 'spec-row__value' }, product.packaging)
            ),
            h(
              'div',
              { className: 'spec-row' },
              h('span', { className: 'spec-row__label' }, 'Availability'),
              h('span', { className: 'spec-row__value' }, product.harvestWindow)
            )
          ),
          product.packagingOptions
            ? h(
                'div',
                { style: { marginTop: '16px', padding: '14px 16px', borderRadius: '14px', background: 'var(--bg-white)', border: '1px solid var(--hairline)' } },
                h(
                  'div',
                  { style: { fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--burgundy)', marginBottom: '8px' } },
                  'Fruit Packaging Options'
                ),
                h(
                  'div',
                  { className: 'region-tags' },
                  product.packagingOptions.map(function (opt) {
                    return h('span', { key: opt, className: 'region-tag' }, opt);
                  })
                ),
                h(
                  'p',
                  { style: { fontSize: '0.80rem', color: 'var(--ink-muted)', margin: '10px 0 0 0', lineHeight: 1.5 } },
                  h('strong', { style: { color: 'var(--green)' } }, 'Custom Packaging: '),
                  window.OBT.CUSTOM_PACKAGING_NOTE
                )
              )
            : null,
          h(
            'ul',
            { style: { paddingLeft: '18px', margin: '18px 0 0 0', color: 'var(--ink-dark)', fontSize: '0.90rem' } },
            product.highlights.map(function (hl, i) {
              return h('li', { key: i, style: { marginBottom: '6px' } }, hl);
            })
          ),
          h(
            'div',
            { style: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px' } },
            h(
              'button',
              {
                type: 'button',
                className: 'btn btn--primary',
                onClick: function () {
                  props.onEnquireForm(product.name);
                }
              },
              'Request Bulk Quote',
              h(Icons.ArrowRight, { size: 17 })
            )
          )
        )
      )
    )
  );
};
