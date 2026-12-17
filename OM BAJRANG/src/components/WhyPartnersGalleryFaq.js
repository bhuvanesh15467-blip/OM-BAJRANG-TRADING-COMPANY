/* ==========================================================================
   OM BAJRANG TRADING COMPANY — Why Choose Us, Retail Partners, Gallery & FAQ
   ========================================================================== */

window.OBT = window.OBT || {};

window.OBT.WhyChooseUs = function () {
  var h = React.createElement;
  var STRENGTHS = window.OBT.WHY_STRENGTHS;
  var Icons = window.OBT.Icons;

  var _count = React.useState(0);
  var networkPct = _count[0];
  var setNetworkPct = _count[1];

  var sectionRef = React.useRef(null);
  var animatedRef = React.useRef(false);

  React.useEffect(function () {
    var el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNetworkPct(90);
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          var start = 0;
          var target = 90;
          var stepTime = 18;
          var timer = setInterval(function () {
            start += 3;
            if (start >= target) {
              setNetworkPct(target);
              clearInterval(timer);
            } else {
              setNetworkPct(start);
            }
          }, stepTime);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return function () {
      obs.disconnect();
    };
  }, []);

  var marqueeItems = [
    'FLAME SEEDLESS GRAPES',
    'NASHIK REGION',
    'CRIMSON GRAPES',
    'ARRA LITCH GRAPES',
    'SANGOLA POMEGRANATES',
    'MUSKMELONS',
    'CUSTARD APPLES',
    'NAGPUR ORANGES',
    'RATNAGIRI ALPHONSO MANGOES',
    'SANGOLA DRAGON FRUIT',
    'RED DIAMOND THAI GUAVA',
    'DIRECT FARMER NETWORK',
    'ESTABLISHED 2010'
  ];

  function renderTickerGroup(keyPrefix) {
    return h(
      'div',
      { className: 'marquee-group', key: keyPrefix },
      marqueeItems.map(function (txt, idx) {
        return h(
          React.Fragment,
          { key: keyPrefix + '-' + idx },
          h('span', { className: 'marquee-word' }, txt),
          h('span', { className: 'marquee-star', 'aria-hidden': 'true' }, '✦')
        );
      })
    );
  }

  return h(
    'section',
    { id: 'why-choose-us', className: 'why-section', ref: sectionRef },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'why-top reveal' },
        h(
          'div',
          null,
          h('span', { className: 'eyebrow eyebrow--light' }, 'Why Choose Us'),
          h(
            'div',
            { className: 'why-hero-metric', 'aria-label': 'Approximately 90 percent farmer network connection' },
            '~' + networkPct,
            h('span', null, '%')
          ),
          h(
            'h2',
            { className: 'display-h2 display-h2--light' },
            'Associated Local Flame Grape Farmer Network.'
          ),
          h(
            'p',
            { style: { color: 'rgba(250, 244, 236, 0.82)', marginTop: '16px', maxWidth: '40ch', lineHeight: 1.65 } },
            'Established in 2010 under the guidance of the Patel Brothers and parent company JAYY AGRO EXPORTS, our direct farm partnerships eliminate intermediaries and protect freshness.'
          ),
          h(
            'div',
            { style: { marginTop: '24px' } },
            h(
              'a',
              { href: '#contact', className: 'btn btn--cream' },
              'Partner With Us',
              h(Icons.ArrowRight, { size: 16 })
            )
          )
        ),

        h(
          'div',
          { className: 'why-strengths-grid' },
          STRENGTHS.map(function (item, idx) {
            return h(
              'div',
              { key: idx, className: 'strength-item' },
              h(
                'span',
                { className: 'strength-item__icon' },
                h(Icons.CheckCircle, { size: 18 })
              ),
              h('span', { className: 'strength-item__text' }, item)
            );
          })
        )
      )
    ),

    /* Continuous Horizontal Produce & Heritage Marquee */
    h(
      'div',
      { className: 'marquee-wrap', 'aria-hidden': 'true' },
      h(
        'div',
        { className: 'marquee-track' },
        [renderTickerGroup('a'), renderTickerGroup('b')]
      )
    ),

    /* Cream Organic Wave Transition */
    h(
      'div',
      { className: 'wave-divider', 'aria-hidden': 'true' },
      h(
        'svg',
        { viewBox: '0 0 1440 90', preserveAspectRatio: 'none' },
        h('path', {
          fill: '#FAF4EC',
          d: 'M0,26 C180,78 320,8 480,46 C640,84 780,12 960,48 C1140,84 1280,18 1440,36 L1440,90 L0,90 Z'
        })
      )
    )
  );
};

window.OBT.RetailPartners = function () {
  var h = React.createElement;
  var PARTNERS = window.OBT.RETAIL_PARTNERS;
  var Icons = window.OBT.Icons;

  return h(
    'section',
    { id: 'retail-partners', className: 'section-pad partners-section' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'partners-shell reveal' },
        h(
          'div',
          { className: 'partners-layout' },
          h(
            'div',
            null,
            h(
              'span',
              { className: 'eyebrow' },
              h(Icons.Store, { size: 15 }),
              'TRUSTED RETAIL & SUPERMARKET PARTNERS'
            ),
            h(
              'h2',
              { className: 'display-h2', style: { marginTop: '12px' } },
              'Supplying Quality. ',
              h('span', { className: 'serif-accent' }, 'Building Trusted Partnerships.')
            ),
            h(
              'p',
              { className: 'lead-copy', style: { marginTop: '18px' } },
              'Our supply network extends to established supermarket chains and organized retail businesses. Our focus on freshness, quality, hygienic packaging, and dependable supply helps us meet the requirements of professional retail businesses.'
            ),
            h(
              'div',
              { style: { marginTop: '24px' } },
              h(
                'a',
                { href: '#contact', className: 'btn btn--primary' },
                'Discuss Retail & Wholesale Supply',
                h(Icons.ArrowRight, { size: 16 })
              )
            )
          ),

          h(
            'div',
            { className: 'partners-cards' },
            PARTNERS.map(function (partner) {
              return h(
                'article',
                { key: partner.id, className: 'partner-card' },
                h(
                  'div',
                  null,
                  h('span', { className: 'partner-card__badge' }, partner.badge),
                  partner.logo
                    ? h(
                        'div',
                        {
                          className: 'partner-card__logo-wrap',
                          style: { backgroundColor: partner.logoBg || '#FFFFFF' }
                        },
                        h('img', {
                          src: partner.logo,
                          alt: partner.name + ' ' + partner.subtitle + ' logo',
                          className: 'partner-card__logo',
                          loading: 'lazy'
                        })
                      )
                    : null,
                  h('h3', { className: 'partner-card__name' }, partner.name),
                  h('div', { className: 'partner-card__sub' }, partner.subtitle)
                ),
                h('p', { className: 'partner-card__foot' }, partner.summary)
              );
            })
          )
        )
      )
    )
  );
};

window.OBT.GallerySection = function () {
  var h = React.createElement;
  var ITEMS = window.OBT.GALLERY_ITEMS;
  var Icons = window.OBT.Icons;

  var categories = [
    'All',
    'Fresh Fruit Farms',
    'Grape Harvesting',
    'Orchard Farms',
    'Fruit Collections',
    'Packaging Operations',
    'Transportation'
  ];

  var _filter = React.useState('All');
  var activeFilter = _filter[0];
  var setActiveFilter = _filter[1];

  var _lightbox = React.useState(null);
  var lightboxItem = _lightbox[0];
  var setLightboxItem = _lightbox[1];

  var filtered =
    activeFilter === 'All'
      ? ITEMS
      : ITEMS.filter(function (i) {
          return i.category === activeFilter;
        });

  return h(
    'section',
    { id: 'gallery', className: 'section-pad gallery-section' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'section-head reveal' },
        h(
          'div',
          null,
          h('span', { className: 'eyebrow' }, 'Operations & Harvest Gallery'),
          h(
            'h2',
            { className: 'display-h2', style: { marginTop: '10px' } },
            'Farms, Packing & ',
            h('span', { className: 'serif-accent' }, 'Logistics in Action.')
          )
        ),
        h(
          'div',
          { className: 'filter-pills', role: 'tablist', 'aria-label': 'Filter gallery photos' },
          categories.map(function (cat) {
            return h(
              'button',
              {
                key: cat,
                type: 'button',
                role: 'tab',
                'aria-selected': activeFilter === cat,
                className: 'filter-pill' + (activeFilter === cat ? ' is-active' : ''),
                onClick: function () {
                  setActiveFilter(cat);
                }
              },
              cat
            );
          })
        )
      ),

      h(
        'div',
        { className: 'gallery-grid' },
        filtered.map(function (item) {
          return h(
            'button',
            {
              key: item.id,
              type: 'button',
              className: 'gallery-item' + (activeFilter === 'All' && item.wide ? ' gallery-item--wide' : ''),
              onClick: function () {
                setLightboxItem(item);
              },
              'aria-label': 'View photo: ' + item.title
            },
            h('img', {
              src: item.image,
              alt: item.title + ' — ' + item.category,
              loading: 'lazy'
            }),
            h(
              'div',
              { className: 'gallery-item__overlay' },
              h('div', { className: 'gallery-item__cat' }, item.category),
              h('div', { className: 'gallery-item__title' }, item.title)
            )
          );
        })
      )
    ),

    lightboxItem
      ? h(
          'div',
          {
            className: 'modal-backdrop',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': lightboxItem.title,
            onClick: function (e) {
              if (e.target === e.currentTarget) setLightboxItem(null);
            }
          },
          h(
            'div',
            { className: 'modal-card', style: { width: 'min(860px, 100%)', padding: '18px' } },
            h(
              'button',
              {
                type: 'button',
                className: 'modal-close',
                'aria-label': 'Close gallery preview',
                onClick: function () {
                  setLightboxItem(null);
                }
              },
              h(Icons.Close, { size: 18 })
            ),
            h('img', {
              src: lightboxItem.image,
              alt: lightboxItem.title,
              style: { width: '100%', maxHeight: '72vh', objectFit: 'cover', borderRadius: '14px' }
            }),
            h(
              'div',
              { style: { padding: '16px 6px 6px' } },
              h('span', { className: 'eyebrow' }, lightboxItem.category),
              h(
                'h3',
                { style: { fontFamily: 'var(--font-display)', color: 'var(--burgundy)', margin: '6px 0 0 0' } },
                lightboxItem.title
              )
            )
          )
        )
      : null
  );
};

window.OBT.FaqSection = function () {
  var h = React.createElement;
  var FAQS = window.OBT.FAQS;

  var _openIdx = React.useState(0);
  var openIdx = _openIdx[0];
  var setOpenIdx = _openIdx[1];

  return h(
    'section',
    { className: 'section-pad faq-section', 'aria-label': 'Frequently Asked Questions' },
    h(
      'div',
      { className: 'container faq-layout reveal' },
      h(
        'div',
        null,
        h('span', { className: 'eyebrow' }, 'Trade & Sourcing FAQ'),
        h(
          'h2',
          { className: 'display-h2', style: { marginTop: '10px' } },
          'Common Questions from ',
          h('span', { className: 'serif-accent' }, 'Trade Buyers.')
        ),
        h(
          'p',
          { className: 'lead-copy', style: { marginTop: '14px' } },
          'Need immediate details on seasonal crop windows, carton sizing, or wholesale volume? Connect directly via email or the enquiry form below.'
        )
      ),
      h(
        'div',
        { className: 'faq-list' },
        FAQS.map(function (item, idx) {
          var isOpen = openIdx === idx;
          return h(
            'div',
            { key: idx, className: 'faq-item' + (isOpen ? ' is-open' : '') },
            h(
              'button',
              {
                type: 'button',
                className: 'faq-trigger',
                'aria-expanded': isOpen,
                onClick: function () {
                  setOpenIdx(isOpen ? -1 : idx);
                }
              },
              h('span', null, item.q),
              h('span', { className: 'faq-icon', 'aria-hidden': 'true' }, '+')
            ),
            isOpen ? h('div', { className: 'faq-panel' }, item.a) : null
          );
        })
      )
    )
  );
};
