/* ==========================================================================
   OM BAJRANG TRADING COMPANY — Header & Responsive Navigation
   ========================================================================== */

window.OBT = window.OBT || {};

window.OBT.Navbar = function (props) {
  var h = React.createElement;
  var COMPANY = window.OBT.COMPANY;
  var Icons = window.OBT.Icons;

  var _useState = React.useState(false);
  var scrolled = _useState[0];
  var setScrolled = _useState[1];

  var _drawer = React.useState(false);
  var drawerOpen = _drawer[0];
  var setDrawerOpen = _drawer[1];

  React.useEffect(function () {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return function () {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  var navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Farmer Network', href: '#sourcing-regions' },
    { label: 'Process', href: '#process' },
    { label: 'Retail Partners', href: '#retail-partners' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' }
  ];

  function handleNavClick(href) {
    setDrawerOpen(false);
    if (props.onNavigate) {
      props.onNavigate(href);
    }
  }

  return h(
    React.Fragment,
    null,
    h(
      'header',
      { className: 'site-header' + (scrolled ? ' is-scrolled' : '') },
      h(
        'div',
        { className: 'header-topbar' },
        h(
          'div',
          { className: 'container header-topbar__inner' },
          h(
            'div',
            { className: 'header-topbar__item' },
            h(Icons.MapPin, { size: 14 }),
            h('span', null, 'Est. 2010 · Pimpalgaon Baswant, Nashik, Maharashtra, India')
          ),
          h(
            'div',
            { className: 'header-topbar__links' },
            h(
              'a',
              { href: COMPANY.emailHref, 'aria-label': 'Email OM BAJRANG TRADING COMPANY' },
              h(Icons.Mail, { size: 13 }),
              h('span', null, COMPANY.email)
            )
          )
        )
      ),
      h(
        'div',
        { className: 'container navbar' },
        h(
          'a',
          {
            href: '#home',
            className: 'brand-lockup',
            onClick: function () {
              handleNavClick('#home');
            }
          },
          h(
            'div',
            { className: 'brand-mark' },
            h(Icons.LeafMark, { size: 28 })
          ),
          h(
            'div',
            { className: 'brand-text' },
            h('span', { className: 'brand-text__primary' }, COMPANY.name),
            h('span', { className: 'brand-text__parent' }, COMPANY.ventureTagline)
          )
        ),
        h(
          'nav',
          { className: 'nav-links', 'aria-label': 'Main navigation' },
          navItems.map(function (item) {
            return h(
              'a',
              {
                key: item.href,
                href: item.href,
                className: 'nav-link' + (props.activeSection === item.href ? ' is-active' : ''),
                onClick: function () {
                  handleNavClick(item.href);
                }
              },
              item.label
            );
          })
        ),
        h(
          'div',
          { className: 'nav-actions' },
          h(
            'a',
            {
              href: '#contact',
              className: 'btn btn--primary btn--sm',
              onClick: function () {
                handleNavClick('#contact');
              }
            },
            'Business Enquiry'
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'menu-toggle',
              'aria-label': 'Open navigation menu',
              'aria-expanded': drawerOpen,
              onClick: function () {
                setDrawerOpen(true);
              }
            },
            h(Icons.Menu, { size: 20 })
          )
        )
      )
    ),
    h(
      'div',
      {
        className: 'mobile-drawer' + (drawerOpen ? ' is-open' : ''),
        onClick: function (e) {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }
      },
      h(
        'div',
        { className: 'mobile-drawer__panel', role: 'dialog', 'aria-label': 'Mobile Navigation' },
        h(
          'div',
          null,
          h(
            'div',
            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            h(
              'div',
              { className: 'brand-text' },
              h('span', { className: 'brand-text__primary' }, COMPANY.name),
              h('span', { className: 'brand-text__parent' }, COMPANY.ventureTagline)
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'menu-toggle',
                style: { display: 'inline-flex' },
                'aria-label': 'Close menu',
                onClick: function () {
                  setDrawerOpen(false);
                }
              },
              h(Icons.Close, { size: 18 })
            )
          ),
          h(
            'nav',
            { className: 'mobile-drawer__nav' },
            navItems.map(function (item) {
              return h(
                'a',
                {
                  key: item.href,
                  href: item.href,
                  className: 'mobile-drawer__link',
                  onClick: function () {
                    handleNavClick(item.href);
                  }
                },
                item.label
              );
            })
          )
        ),
        h(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '24px' } },
          h(
            'a',
            {
              href: '#contact',
              className: 'btn btn--primary',
              onClick: function () {
                handleNavClick('#contact');
              }
            },
            'Business Enquiry'
          )
        )
      )
    )
  );
};
