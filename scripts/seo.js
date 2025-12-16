// SEO and Structured Data Helper
const SEOHelper = {
  // Add structured data for organization
  addOrganizationSchema() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": APP_CONFIG.store.name,
      "url": window.location.origin,
      "logo": `${window.location.origin}/images/home/hero.webp`,
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": `+${APP_CONFIG.whatsapp.phoneNumber}`,
        "contactType": "Customer Service",
        "availableLanguage": "English"
      },
      "sameAs": []
    };
    
    this.addSchemaToPage(schema, 'organization-schema');
  },

  // Add structured data for product
  addProductSchema(product) {
    if (!product) return;
    
    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": product.name,
      "description": product.description,
      "image": `${window.location.origin}/${productService.getProductImageUrl(product.mainImageUrl, false)}`,
      "sku": `ABEEZ-${product.product_id}`,
      "brand": {
        "@type": "Brand",
        "name": APP_CONFIG.store.name
      },
      "offers": {
        "@type": "Offer",
        "availability": product.availability ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        "priceCurrency": APP_CONFIG.store.currencyCode,
        "url": window.location.href
      }
    };
    
    this.addSchemaToPage(schema, 'product-schema');
  },

  // Add structured data for breadcrumbs
  addBreadcrumbSchema(items) {
    const listItems = items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url ? `${window.location.origin}/${item.url}` : undefined
    }));
    
    const schema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": listItems
    };
    
    this.addSchemaToPage(schema, 'breadcrumb-schema');
  },

  // Add schema to page
  addSchemaToPage(schema, id) {
    // Remove existing schema with same ID
    const existing = document.getElementById(id);
    if (existing) {
      existing.remove();
    }
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  },

  // Update meta tags
  updateMetaTags(options = {}) {
    const {
      title = APP_CONFIG.store.name,
      description = APP_CONFIG.store.tagline,
      image = `${window.location.origin}/images/home/hero.webp`,
      url = window.location.href,
      type = 'website'
    } = options;
    
    // Update title
    document.title = title;
    
    // Update or create meta description
    this.updateOrCreateMeta('name', 'description', description);
    
    // Open Graph tags
    this.updateOrCreateMeta('property', 'og:title', title);
    this.updateOrCreateMeta('property', 'og:description', description);
    this.updateOrCreateMeta('property', 'og:image', image);
    this.updateOrCreateMeta('property', 'og:url', url);
    this.updateOrCreateMeta('property', 'og:type', type);
    this.updateOrCreateMeta('property', 'og:site_name', APP_CONFIG.store.name);
    
    // Twitter Card tags
    this.updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    this.updateOrCreateMeta('name', 'twitter:title', title);
    this.updateOrCreateMeta('name', 'twitter:description', description);
    this.updateOrCreateMeta('name', 'twitter:image', image);
    
    // Additional SEO tags
    this.updateOrCreateMeta('name', 'robots', 'index, follow');
    this.updateOrCreateMeta('name', 'googlebot', 'index, follow');
  },

  // Helper to update or create meta tag
  updateOrCreateMeta(attribute, attributeValue, content) {
    let meta = document.querySelector(`meta[${attribute}="${attributeValue}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attribute, attributeValue);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  },

  // Add canonical URL
  addCanonicalUrl(url = window.location.href) {
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  },

  // Initialize SEO for homepage
  initHomepage() {
    this.updateMetaTags({
      title: `${APP_CONFIG.store.name} - ${APP_CONFIG.store.tagline}`,
      description: 'Discover premium bedspreads, pillowcases, and blankets. Transform your bedroom into a sanctuary of comfort and style.',
      type: 'website'
    });
    
    this.addOrganizationSchema();
    this.addCanonicalUrl();
    
    this.addBreadcrumbSchema([
      { name: 'Home', url: '' }
    ]);
  },

  // Initialize SEO for shop page
  initShopPage() {
    this.updateMetaTags({
      title: `Shop - ${APP_CONFIG.store.name}`,
      description: 'Browse our complete collection of premium bedding products. Quality bedspreads, pillowcases, and blankets for your home.',
      type: 'website'
    });
    
    this.addOrganizationSchema();
    this.addCanonicalUrl();
    
    this.addBreadcrumbSchema([
      { name: 'Home', url: '' },
      { name: 'Shop', url: 'shop.html' }
    ]);
  },

  // Initialize SEO for product page
  initProductPage(product) {
    if (!product) return;
    
    this.updateMetaTags({
      title: `${product.name} - ${APP_CONFIG.store.name}`,
      description: product.description,
      image: `${window.location.origin}/${productService.getProductImageUrl(product.mainImageUrl, false)}`,
      type: 'product'
    });
    
    this.addProductSchema(product);
    this.addOrganizationSchema();
    this.addCanonicalUrl();
    
    this.addBreadcrumbSchema([
      { name: 'Home', url: '' },
      { name: 'Shop', url: 'shop.html' },
      { name: product.name }
    ]);
  },

  // Initialize SEO for cart page
  initCartPage() {
    this.updateMetaTags({
      title: `Your Selection - ${APP_CONFIG.store.name}`,
      description: 'Review your selected items and request a quote via WhatsApp.',
      type: 'website'
    });
    
    this.addOrganizationSchema();
    
    // Prevent indexing of cart page
    this.updateOrCreateMeta('name', 'robots', 'noindex, nofollow');
    
    this.addBreadcrumbSchema([
      { name: 'Home', url: '' },
      { name: 'Shop', url: 'shop.html' },
      { name: 'Selection' }
    ]);
  },

  // Initialize SEO for contact page
  initContactPage() {
    this.updateMetaTags({
      title: `Contact Us - ${APP_CONFIG.store.name}`,
      description: 'Get in touch with us via phone, WhatsApp, or email. We\'re here to help with your bedding needs.',
      type: 'website'
    });
    
    this.addOrganizationSchema();
    this.addCanonicalUrl();
    
    this.addBreadcrumbSchema([
      { name: 'Home', url: '' },
      { name: 'Contact Us', url: 'contactUs.html' }
    ]);
  }
};
