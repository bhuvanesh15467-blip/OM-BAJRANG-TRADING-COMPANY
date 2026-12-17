/* ==========================================================================
   OM BAJRANG TRADING COMPANY — Contact Form, Footer & Root Application
   ========================================================================== */

window.OBT = window.OBT || {};

window.OBT.ContactSection = function (props) {
  var h = React.createElement;
  var COMPANY = window.OBT.COMPANY;
  var PRODUCTS = window.OBT.PRODUCTS;
  var Icons = window.OBT.Icons;

  var _form = React.useState({
    customerName: '',
    companyName: '',
    phone: '',
    email: '',
    product: props.preselectedProduct || 'Flame Seedless Grapes',
    quantity: '',
    message: ''
  });
  var form = _form[0];
  var setForm = _form[1];

  var _errors = React.useState({});
  var errors = _errors[0];
  var setErrors = _errors[1];

  var _submitted = React.useState(null);
  var submitted = _submitted[0];
  var setSubmitted = _submitted[1];

  React.useEffect(
    function () {
      if (props.preselectedProduct) {
        setForm(function (prev) {
          return Object.assign({}, prev, { product: props.preselectedProduct });
        });
      }
    },
    [props.preselectedProduct]
  );

  function updateField(field, value) {
    setForm(function (prev) {
      var next = Object.assign({}, prev);
      next[field] = value;
      return next;
    });
    if (errors[field]) {
      setErrors(function (prev) {
        var next = Object.assign({}, prev);
        delete next[field];
        return next;
      });
    }
  }

  function validate() {
    var errs = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      errs.customerName = 'Please enter your full name.';
    }
    if (!form.companyName.trim()) {
      errs.companyName = 'Please enter your company or business name.';
    }
    var cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      errs.phone = 'Please enter a valid contact phone number (8–15 digits).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.product) {
      errs.product = 'Please select a product.';
    }
    if (!form.quantity.trim()) {
      errs.quantity = 'Please specify required quantity (e.g., 5 MT, 200 cartons).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errs.message = 'Please enter a brief enquiry message (at least 10 characters).';
    }
    return errs;
  }

  function buildEnquirySummary(data) {
    return (
      'Business Enquiry — ' +
      COMPANY.name +
      '\n' +
      'Name: ' +
      data.customerName +
      '\n' +
      'Company: ' +
      data.companyName +
      '\n' +
      'Phone: ' +
      data.phone +
      '\n' +
      'Email: ' +
      data.email +
      '\n' +
      'Product Interested In: ' +
      data.product +
      '\n' +
      'Required Quantity: ' +
      data.quantity +
      '\n' +
      'Message: ' +
      data.message
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    var v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    var snapshot = Object.assign({}, form);
    var summaryText = buildEnquirySummary(snapshot);
    var mailtoLink =
      'mailto:' +
      COMPANY.email +
      '?subject=' +
      encodeURIComponent('Business Enquiry: ' + snapshot.product + ' (' + snapshot.companyName + ')') +
      '&body=' +
      encodeURIComponent(summaryText);

    setSubmitted({
      data: snapshot,
      mailtoLink: mailtoLink
    });
  }

  return h(
    'section',
    { id: 'contact', className: 'section-pad contact-section' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'section-head reveal' },
        h(
          'div',
          null,
          h('span', { className: 'eyebrow' }, 'Contact Us & Business Enquiry'),
          h(
            'h2',
            { className: 'display-h2', style: { marginTop: '10px' } },
            'Start a Fresh Supply ',
            h('span', { className: 'serif-accent' }, 'Partnership.')
          )
        ),
        h(
          'p',
          { className: 'lead-copy', style: { maxWidth: '46ch' } },
          'Connect directly with our Nashik trading desk for seasonal availability, wholesale pricing, and retail supply enquiries.'
        )
      ),

      h(
        'div',
        { className: 'contact-grid reveal' },
        /* Business Information & Map */
        h(
          'div',
          { className: 'contact-info-card' },
          h(
            'h3',
            { style: { fontFamily: 'var(--font-display)', fontSize: '1.24rem', fontWeight: 800, color: 'var(--burgundy)', margin: 0 } },
            COMPANY.name
          ),
          h(
            'div',
            { style: { fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--green)', marginTop: '4px' } },
            COMPANY.ventureTagline
          ),
          h(
            'div',
            { className: 'contact-detail-list' },
            h(
              'div',
              { className: 'contact-detail' },
              h('div', { className: 'contact-detail__icon' }, h(Icons.MapPin, { size: 19 })),
              h(
                'div',
                null,
                h('span', { className: 'contact-detail__label' }, 'Business Location'),
                h('span', { className: 'contact-detail__val' }, COMPANY.location),
                h(
                  'a',
                  {
                    href: COMPANY.mapsExternalUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    style: { fontSize: '0.80rem', color: 'var(--green)', fontWeight: 700, display: 'inline-block', marginTop: '4px' }
                  },
                  'Open in Google Maps →'
                )
              )
            ),
            h(
              'div',
              { className: 'contact-detail' },
              h('div', { className: 'contact-detail__icon' }, h(Icons.Mail, { size: 19 })),
              h(
                'div',
                null,
                h('span', { className: 'contact-detail__label' }, 'Business Email'),
                h('a', { href: COMPANY.emailHref, className: 'contact-detail__val' }, COMPANY.email)
              )
            )
          ),
          h(
            'div',
            { className: 'map-embed-wrap' },
            h('iframe', {
              title: 'OM BAJRANG TRADING COMPANY — Pimpalgaon Baswant, Nashik Map',
              src: COMPANY.mapsQueryUrl,
              loading: 'lazy',
              referrerPolicy: 'no-referrer-when-downgrade'
            })
          )
        ),

        /* Validated Business Enquiry Form */
        h(
          'div',
          { className: 'enquiry-form-card' },
          h(
            'h3',
            { style: { fontFamily: 'var(--font-display)', fontSize: '1.32rem', fontWeight: 800, color: 'var(--burgundy)', margin: '0 0 6px 0' } },
            'Business Enquiry Form'
          ),
          h(
            'p',
            { style: { color: 'var(--ink-muted)', fontSize: '0.90rem', margin: '0 0 22px 0' } },
            'Share your fruit requirements below. Once validated, dispatch your enquiry directly via Email.'
          ),
          h(
            'form',
            { onSubmit: handleSubmit, noValidate: true },
            h(
              'div',
              { className: 'form-grid' },
              h(
                'div',
                { className: 'form-field' },
                h('label', { className: 'form-label', htmlFor: 'customerName' }, 'Customer Name *'),
                h('input', {
                  id: 'customerName',
                  type: 'text',
                  className: 'form-input' + (errors.customerName ? ' has-error' : ''),
                  placeholder: 'Your full name',
                  value: form.customerName,
                  onChange: function (e) {
                    updateField('customerName', e.target.value);
                  }
                }),
                errors.customerName ? h('span', { className: 'form-error' }, errors.customerName) : null
              ),
              h(
                'div',
                { className: 'form-field' },
                h('label', { className: 'form-label', htmlFor: 'companyName' }, 'Company Name *'),
                h('input', {
                  id: 'companyName',
                  type: 'text',
                  className: 'form-input' + (errors.companyName ? ' has-error' : ''),
                  placeholder: 'Supermarket / Wholesale / Export firm',
                  value: form.companyName,
                  onChange: function (e) {
                    updateField('companyName', e.target.value);
                  }
                }),
                errors.companyName ? h('span', { className: 'form-error' }, errors.companyName) : null
              ),
              h(
                'div',
                { className: 'form-field' },
                h('label', { className: 'form-label', htmlFor: 'phone' }, 'Phone Number *'),
                h('input', {
                  id: 'phone',
                  type: 'tel',
                  className: 'form-input' + (errors.phone ? ' has-error' : ''),
                  placeholder: '+91 9XXXXXXXXX',
                  value: form.phone,
                  onChange: function (e) {
                    updateField('phone', e.target.value);
                  }
                }),
                errors.phone ? h('span', { className: 'form-error' }, errors.phone) : null
              ),
              h(
                'div',
                { className: 'form-field' },
                h('label', { className: 'form-label', htmlFor: 'email' }, 'Email Address *'),
                h('input', {
                  id: 'email',
                  type: 'email',
                  className: 'form-input' + (errors.email ? ' has-error' : ''),
                  placeholder: 'buyer@company.com',
                  value: form.email,
                  onChange: function (e) {
                    updateField('email', e.target.value);
                  }
                }),
                errors.email ? h('span', { className: 'form-error' }, errors.email) : null
              ),
              h(
                'div',
                { className: 'form-field' },
                h('label', { className: 'form-label', htmlFor: 'product' }, 'Product Interested In *'),
                h(
                  'select',
                  {
                    id: 'product',
                    className: 'form-select' + (errors.product ? ' has-error' : ''),
                    value: form.product,
                    onChange: function (e) {
                      updateField('product', e.target.value);
                    }
                  },
                  PRODUCTS.map(function (p) {
                    return h('option', { key: p.id, value: p.name }, p.name);
                  }),
                  h('option', { value: 'Multiple Fruit Categories' }, 'Multiple Fruit Categories')
                ),
                errors.product ? h('span', { className: 'form-error' }, errors.product) : null
              ),
              h(
                'div',
                { className: 'form-field' },
                h('label', { className: 'form-label', htmlFor: 'quantity' }, 'Required Quantity *'),
                h('input', {
                  id: 'quantity',
                  type: 'text',
                  className: 'form-input' + (errors.quantity ? ' has-error' : ''),
                  placeholder: 'e.g., 5 MT, 500 Cartons, Weekly Supply',
                  value: form.quantity,
                  onChange: function (e) {
                    updateField('quantity', e.target.value);
                  }
                }),
                errors.quantity ? h('span', { className: 'form-error' }, errors.quantity) : null
              ),
              h(
                'div',
                { className: 'form-field form-field--full' },
                h('label', { className: 'form-label', htmlFor: 'message' }, 'Message & Supply Details *'),
                h('textarea', {
                  id: 'message',
                  rows: 4,
                  className: 'form-textarea' + (errors.message ? ' has-error' : ''),
                  placeholder: 'Share delivery city, packaging preference, or seasonal schedule...',
                  value: form.message,
                  onChange: function (e) {
                    updateField('message', e.target.value);
                  }
                }),
                errors.message ? h('span', { className: 'form-error' }, errors.message) : null
              )
            ),
            h(
              'div',
              { style: { display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' } },
              h(
                'button',
                { type: 'submit', className: 'btn btn--primary' },
                'Prepare & Send Enquiry',
                h(Icons.ArrowRight, { size: 17 })
              )
            )
          ),

          submitted
            ? h(
                'div',
                { className: 'form-success-box', role: 'status' },
                h(
                  'strong',
                  { style: { display: 'block', fontFamily: 'var(--font-display)', fontSize: '1rem' } },
                  'Enquiry Ready for Dispatch — Thank you, ' + submitted.data.customerName + '!'
                ),
                h(
                  'p',
                  { style: { margin: '6px 0 12px 0', fontSize: '0.88rem' } },
                  'Click below to send your complete enquiry for ' +
                    submitted.data.product +
                    ' (' +
                    submitted.data.quantity +
                    ') directly to OM BAJRANG TRADING COMPANY via email:'
                ),
                h(
                  'div',
                  { style: { display: 'flex', flexWrap: 'wrap', gap: '10px' } },
                  h(
                    'a',
                    {
                      href: submitted.mailtoLink,
                      className: 'btn btn--primary btn--sm'
                    },
                    h(Icons.Mail, { size: 15 }),
                    'Send via Email App'
                  )
                )
              )
            : null
        )
      )
    )
  );
};

window.OBT.Footer = function (props) {
  var h = React.createElement;
  var COMPANY = window.OBT.COMPANY;
  var PRODUCTS = window.OBT.PRODUCTS;
  var Icons = window.OBT.Icons;

  return h(
    'footer',
    { className: 'site-footer' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'footer-grid' },
        h(
          'div',
          null,
          h('h2', { className: 'footer-brand__title' }, COMPANY.name),
          h('div', { className: 'footer-brand__parent' }, COMPANY.ventureTagline),
          h(
            'p',
            { className: 'footer-brand__desc' },
            'Established in 2010 by the Patel Brothers. Headquartered in Pimpalgaon Baswant, Nashik, Maharashtra, India — sourcing farm-fresh produce directly from trusted grower networks.'
          )
        ),

        h(
          'div',
          null,
          h('h3', { className: 'footer-col__head' }, 'Quick Links'),
          h(
            'ul',
            { className: 'footer-links' },
            h('li', null, h('a', { href: '#home' }, 'Home')),
            h('li', null, h('a', { href: '#about' }, 'About Us')),
            h('li', null, h('a', { href: '#sourcing-regions' }, 'Farmer Network')),
            h('li', null, h('a', { href: '#process' }, 'Supply Process')),
            h('li', null, h('a', { href: '#retail-partners' }, 'Supermarket Partners')),
            h('li', null, h('a', { href: '#gallery' }, 'Gallery')),
            h('li', null, h('a', { href: '#contact' }, 'Contact Us'))
          )
        ),

        h(
          'div',
          null,
          h('h3', { className: 'footer-col__head' }, 'Fresh Fruit Categories'),
          h(
            'ul',
            { className: 'footer-links' },
            PRODUCTS.map(function (p) {
              return h(
                'li',
                { key: p.id },
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: function () {
                      props.onSelectProduct(p);
                    }
                  },
                  p.name
                )
              );
            })
          )
        ),

        h(
          'div',
          null,
          h('h3', { className: 'footer-col__head' }, 'Direct Contact'),
          h(
            'ul',
            { className: 'footer-links' },
            h('li', null, h('span', null, COMPANY.location)),
            h('li', null, h('a', { href: COMPANY.emailHref }, 'Email: ' + COMPANY.email)),
            h(
              'li',
              { style: { marginTop: '8px' } },
              h(
                'a',
                {
                  href: '#contact',
                  className: 'btn btn--cream btn--sm'
                },
                'Business Enquiry',
                h(Icons.ArrowRight, { size: 15 })
              )
            )
          )
        )
      ),

      h(
        'div',
        { className: 'footer-bottom-meta' },
        h(
          'span',
          null,
          '© ' + new Date().getFullYear() + ' ' + COMPANY.name + ' · ' + COMPANY.ventureTagline + '. All Rights Reserved.'
        ),
        h('span', null, 'Established ' + COMPANY.established + ' · Nashik, Maharashtra, India')
      )
    ),
    h('div', { className: 'footer-wordmark', 'aria-hidden': 'true' }, 'OM BAJRANG')
  );
};

window.OBT.App = function () {
  var h = React.createElement;

  var _activeSection = React.useState('#home');
  var activeSection = _activeSection[0];
  var setActiveSection = _activeSection[1];

  var _selectedProduct = React.useState(null);
  var selectedProduct = _selectedProduct[0];
  var setSelectedProduct = _selectedProduct[1];

  var _enquiryProduct = React.useState('Flame Seedless Grapes');
  var enquiryProduct = _enquiryProduct[0];
  var setEnquiryProduct = _enquiryProduct[1];

  /* Scroll-reveal observer for smooth editorial entrances */
  React.useEffect(function () {
    var nodes = document.querySelectorAll('.reveal');
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach(function (n) {
        n.classList.add('is-visible');
      });
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '140px 0px' }
    );
    nodes.forEach(function (n) {
      obs.observe(n);
    });
    function revealAll() {
      nodes.forEach(function (n) {
        n.classList.add('is-visible');
      });
    }
    var fallbackTimer = setTimeout(revealAll, 900);
    window.addEventListener('hashchange', revealAll);
    return function () {
      clearTimeout(fallbackTimer);
      obs.disconnect();
      window.removeEventListener('hashchange', revealAll);
    };
  }, []);

  function handleRequestQuoteFromModal(productName) {
    setSelectedProduct(null);
    setEnquiryProduct(productName);
    var contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return h(
    React.Fragment,
    null,
    h(window.OBT.Navbar, {
      activeSection: activeSection,
      onNavigate: setActiveSection
    }),
    h(
      'main',
      null,
      h(window.OBT.Hero),
      h(window.OBT.AboutSection),
      h(window.OBT.ProduceSpotlight, {
        onSelectProduct: setSelectedProduct,
        onEnquireProduct: handleRequestQuoteFromModal
      }),
      h(window.OBT.ProductsSection, {
        onSelectProduct: setSelectedProduct,
        onEnquireProduct: handleRequestQuoteFromModal
      }),
      h(window.OBT.SourcingRegions),
      h(window.OBT.SupplyProcess),
      h(window.OBT.WhyChooseUs),
      /* Strictly placed AFTER Why Choose Us and BEFORE Gallery */
      h(window.OBT.RetailPartners),
      h(window.OBT.GallerySection),
      h(window.OBT.FaqSection),
      h(window.OBT.ContactSection, { preselectedProduct: enquiryProduct })
    ),
    h(window.OBT.Footer, { onSelectProduct: setSelectedProduct }),
    h(window.OBT.ProductDetailModal, {
      product: selectedProduct,
      onClose: function () {
        setSelectedProduct(null);
      },
      onEnquireForm: handleRequestQuoteFromModal
    })
  );
};

/* Mount Application */
(function mountApp() {
  var rootEl = document.getElementById('root');
  if (!rootEl) return;
  if (ReactDOM.createRoot) {
    ReactDOM.createRoot(rootEl).render(React.createElement(window.OBT.App));
  } else {
    ReactDOM.render(React.createElement(window.OBT.App), rootEl);
  }
})();
