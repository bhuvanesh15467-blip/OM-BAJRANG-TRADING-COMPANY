/* ==========================================================================
   OM BAJRANG TRADING COMPANY — Hero & About Us Components
   ========================================================================== */

window.OBT = window.OBT || {};

window.OBT.Hero = function () {
  var h = React.createElement;
  var COMPANY = window.OBT.COMPANY;
  var PRODUCTS = window.OBT.PRODUCTS;
  var Icons = window.OBT.Icons;

  var heroSlides = PRODUCTS.map(function (p) {
    return {
      id: p.id,
      image: p.image,
      alt: p.name + ' sourced from ' + p.region + ' by ' + COMPANY.name,
      eyebrow: p.region,
      title: p.name,
      desc: p.sourcingModel
    };
  });

  var _slide = React.useState(0);
  var slideIdx = _slide[0];
  var setSlideIdx = _slide[1];

  var _tilt = React.useState({ x: 0, y: 0 });
  var tilt = _tilt[0];
  var setTilt = _tilt[1];

  React.useEffect(
    function () {
      var timer = setTimeout(function () {
        setSlideIdx(function (prev) {
          return (prev + 1) % heroSlides.length;
        });
      }, 3000);
      return function () {
        clearTimeout(timer);
      };
    },
    [slideIdx, heroSlides.length]
  );

  function handleMouseMove(e) {
    if (window.innerWidth < 920) return;
    var rect = e.currentTarget.getBoundingClientRect();
    var nx = (e.clientX - rect.left) / rect.width - 0.5;
    var ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  var activeSlide = heroSlides[slideIdx] || heroSlides[0];

  return h(
    'section',
    {
      id: 'home',
      className: 'hero',
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave
    },
    h('div', { className: 'hero-aura hero-aura--one', 'aria-hidden': 'true' }),
    h('div', { className: 'hero-aura hero-aura--two', 'aria-hidden': 'true' }),
    h(
      'div',
      { className: 'container' },
      /* Main Hero Stage First on Top */
      h(
        'div',
        { className: 'hero-stage' },
        h(
          'div',
          {
            className: 'hero-watermark',
            'aria-hidden': 'true',
            style: {
              transform: 'translate3d(' + (tilt.x * -24).toFixed(1) + 'px, ' + (tilt.y * -14).toFixed(1) + 'px, 0)'
            }
          },
          'fresh harvest'
        ),
        h(
          'div',
          { className: 'hero-content' },
          h(
            'div',
            { className: 'hero-eyebrow-tag hero-anim hero-anim--1' },
            h('span', { className: 'hero-parent-pill__dot' }),
            h('span', null, COMPANY.ventureTagline + ' · Since ' + COMPANY.established)
          ),

          h(
            'h1',
            { className: 'display-h1 hero-anim hero-anim--2' },
            'Freshness from the Farms.',
            h('br'),
            h('span', { className: 'serif-accent hero-accent-line' }, 'Quality You Can Trust.')
          ),
          h(
            'p',
            { className: 'lead-copy hero-subtitle hero-anim hero-anim--3' },
            COMPANY.heroSupporting
          ),
          h(
            'div',
            { className: 'hero-actions hero-anim hero-anim--4' },
            h(
              'a',
              { href: '#products', className: 'btn btn--primary btn--shine' },
              'Explore Our Products',
              h(Icons.ArrowRight, { size: 17 })
            ),
            h(
              'a',
              { href: '#contact', className: 'btn btn--outline' },
              'Contact Us'
            )
          ),
          h(
            'div',
            { className: 'hero-trust-strip hero-anim hero-anim--5' },
            h(
              'div',
              { className: 'hero-trust-item' },
              h('strong', null, 'Since 2010'),
              h('span', null, 'Founded by the ' + COMPANY.founder)
            ),
            h(
              'div',
              { className: 'hero-trust-item' },
              h('strong', null, '~90% Network'),
              h('span', null, 'Local Flame grape-growing farmers')
            ),
            h(
              'div',
              { className: 'hero-trust-item' },
              h('strong', null, 'Direct Sourcing'),
              h('span', null, 'Farm-to-business with zero middlemen')
            )
          )
        ),

        h(
          'div',
          {
            className: 'hero-visual hero-anim hero-anim--2',
            style: {
              transform:
                'perspective(1200px) rotateY(' +
                (tilt.x * 5).toFixed(2) +
                'deg) rotateX(' +
                (tilt.y * -4).toFixed(2) +
                'deg)'
            }
          },
          /* Circular Stamp Disc Badge */
          h(
            'div',
            { className: 'hero-seal-disc', 'aria-label': 'Est. 2010 Nashik, Maharashtra' },
            h(
              'div',
              { className: 'hero-seal-disc__ring' },
              h('span', { className: 'hero-seal-disc__est' }, 'EST. 2010'),
              h('span', { className: 'hero-seal-disc__dot', 'aria-hidden': 'true' }),
              h('span', { className: 'hero-seal-disc__loc' }, 'Nashik,'),
              h('span', { className: 'hero-seal-disc__loc' }, 'Maharashtra')
            )
          ),
          h(
            'div',
            { className: 'hero-frame' },
            h('img', {
              key: activeSlide.image,
              src: activeSlide.image,
              alt: activeSlide.alt,
              className: 'hero-slide-img',
              loading: 'eager'
            }),
            h(
              'div',
              { className: 'hero-slide-dots', role: 'tablist', 'aria-label': 'Fresh fruit showcase slides' },
              heroSlides.map(function (s, idx) {
                return h('button', {
                  key: s.id,
                  type: 'button',
                  className: 'hero-slide-dot' + (idx === slideIdx ? ' is-active' : ''),
                  'aria-label': 'Show ' + s.title,
                  onClick: function () {
                    setSlideIdx(idx);
                  }
                });
              })
            )
          ),
          h(
            'div',
            { key: 'card-' + slideIdx, className: 'hero-floating-card' },
            h('div', { className: 'hero-floating-card__eyebrow' }, activeSlide.eyebrow),
            h('div', { className: 'hero-floating-card__title' }, activeSlide.title),
            h('div', { className: 'hero-floating-card__desc' }, activeSlide.desc)
          )
        )
      ),

      /* Metadata & Hairline Spec Bar Moved Below the Main Hero Showcase */
      h(
        'div',
        { className: 'hero-meta-bar hero-meta-bar--bottom hero-anim hero-anim--5' },
        h(
          'div',
          { className: 'hero-meta-tag' },
          h(
            'span',
            { className: 'hero-meta-tag__code' },
            'EST. ' + COMPANY.established + ' · PIMPALGAON BASWANT, NASHIK'
          ),
          h(
            'span',
            { className: 'hero-meta-tag__sub' },
            'Direct Farm-to-Business Fresh Fruit Sourcing & Wholesale Supply'
          )
        ),
        h(
          'div',
          { className: 'hero-spec-box' },
          h(
            'div',
            { className: 'spec-table', role: 'list', 'aria-label': 'Key Company Highlights' },
            h(
              'div',
              { className: 'spec-row', role: 'listitem' },
              h('span', { className: 'spec-row__label' }, 'Parent Company'),
              h('span', { className: 'spec-row__value' }, COMPANY.parentName)
            ),
            h(
              'div',
              { className: 'spec-row', role: 'listitem' },
              h('span', { className: 'spec-row__label' }, 'Flame Grape Network'),
              h('span', { className: 'spec-row__value' }, '~90% Direct Growers')
            ),
            h(
              'div',
              { className: 'spec-row', role: 'listitem' },
              h('span', { className: 'spec-row__label' }, 'Fruit Portfolio'),
              h('span', { className: 'spec-row__value' }, '10 Fresh Categories')
            ),
            h(
              'div',
              { className: 'spec-row', role: 'listitem' },
              h('span', { className: 'spec-row__label' }, 'Sourcing Regions'),
              h('span', { className: 'spec-row__value' }, 'Nashik · Sangola · Ratnagiri · Nagpur')
            )
          )
        )
      ),

      h(
        'a',
        { href: '#about', className: 'hero-scroll-cue' },
        h(
          'span',
          { className: 'hero-dots', 'aria-hidden': 'true' },
          h('span', { style: { background: '#6D0E26' } }),
          h('span', { style: { background: '#1E4D2B' } }),
          h('span', { style: { background: '#C48B28' } })
        ),
        h('span', null, 'Scroll to explore ↓')
      )
    )
  );
};

window.OBT.AboutSection = function () {
  var h = React.createElement;
  var COMPANY = window.OBT.COMPANY;
  var Icons = window.OBT.Icons;

  return h(
    'section',
    { id: 'about', className: 'section-pad about-section' },
    h(
      'div',
      { className: 'container about-grid reveal' },
      h(
        'div',
        null,
        h('span', { className: 'eyebrow' }, 'About Our Company · Est. 2010'),
        h(
          'h2',
          { className: 'display-h2', style: { marginTop: '12px' } },
          'Rooted in Nashik. ',
          h('span', { className: 'serif-accent' }, 'Built on Farmer Trust.')
        ),
        h(
          'p',
          { className: 'lead-copy', style: { marginTop: '20px' } },
          'OM BAJRANG TRADING COMPANY was established in 2010 by the Patel Brothers and is headquartered in Pimpalgaon Baswant, Nashik, Maharashtra. Operating as a proud venture of JAYY AGRO EXPORTS, we specialize in sourcing, trading, and supplying fresh agricultural produce with an uncompromising focus on quality, freshness, and dependable service.'
        ),
        h(
          'p',
          { className: 'lead-copy', style: { marginTop: '14px' } },
          'Rather than purchasing through dealers or unnecessary intermediaries, we procure directly from farmers across Maharashtra’s premier fruit-producing belts. One of our greatest strengths is our direct relationship with approximately 90% of the Flame grape-growing farmers in our associated local farming network—giving us direct oversight from harvest timing to hygienic packaging and reliable dispatch.'
        ),
        h(
          'div',
          { className: 'about-story-cards' },
          h(
            'div',
            { className: 'about-card' },
            h('h3', { className: 'about-card__title' }, 'Our Vision'),
            h(
              'p',
              { className: 'about-card__text' },
              'To become a trusted, benchmark name in the fresh fruit trading and export industry through integrity, consistency, and grower partnerships.'
            )
          ),
          h(
            'div',
            { className: 'about-card' },
            h('h3', { className: 'about-card__title' }, 'Our Mission'),
            h(
              'p',
              { className: 'about-card__text' },
              'To deliver farm-fresh, carefully inspected, and hygienically packed fruits directly from growers to supermarkets, wholesalers, and global partners.'
            )
          )
        )
      ),
      h(
        'aside',
        { className: 'founder-panel' },
        h(
          'span',
          { className: 'founder-panel__badge' },
          h(Icons.Users, { size: 15 }),
          'Leadership & Heritage'
        ),
        h('h3', { className: 'founder-panel__name' }, COMPANY.founder),
        h('p', { className: 'founder-panel__role' }, 'Founders · OM BAJRANG TRADING COMPANY (Established 2010)'),
        h(
          'div',
          { className: 'spec-table' },
          h(
            'div',
            { className: 'spec-row' },
            h('span', { className: 'spec-row__label' }, 'Headquarters'),
            h('span', { className: 'spec-row__value' }, 'Pimpalgaon Baswant, Nashik')
          ),
          h(
            'div',
            { className: 'spec-row' },
            h('span', { className: 'spec-row__label' }, 'Business Model'),
            h('span', { className: 'spec-row__value' }, 'Direct Farm-to-Business')
          ),
          h(
            'div',
            { className: 'spec-row' },
            h('span', { className: 'spec-row__label' }, 'Core Strength'),
            h('span', { className: 'spec-row__value' }, '~90% Local Flame Grape Growers')
          ),
          h(
            'div',
            { className: 'spec-row' },
            h('span', { className: 'spec-row__label' }, 'Retail Experience'),
            h('span', { className: 'spec-row__value' }, 'RATNADEEP & KPN Fresh')
          )
        ),
        h(
          'div',
          { className: 'parent-umbrella-box' },
          h('div', { className: 'parent-umbrella-box__label' }, 'Parent Company Umbrella'),
          h('div', { className: 'parent-umbrella-box__title' }, 'OM BAJRANG TRADING COMPANY'),
          h(
            'div',
            { className: 'parent-umbrella-box__sub' },
            'A Venture of JAYY AGRO EXPORTS — uniting local orchard expertise with international fresh produce trading standards.'
          )
        )
      )
    )
  );
};
