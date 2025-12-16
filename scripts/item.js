document.addEventListener('DOMContentLoaded', () => {
    try {
        // Setup mobile menu toggle
        const menuButton = document.getElementById('menu-button');
        if (menuButton) {
            menuButton.addEventListener('click', UIHelpers.toggleMobileMenu);
        }
        
        // Get product ID or slug from URL parameters
        const productId = UIHelpers.getUrlParameter('id');
        const productSlug = UIHelpers.getUrlParameter('name');
        
        if (!productId && !productSlug) {
            window.location.href = '404.html';
            return;
        }

        // Try to get product by ID first, then by slug
        let product = null;
        if (productId) {
            product = productService.getProductById(parseInt(productId));
        }
        if (!product && productSlug) {
            product = productService.getProductBySlug(productSlug);
        }
        
        // If product not found, redirect to 404
        if (!product) {
            window.location.href = '404.html';
            return;
        }
        
        // Initialize SEO for product page
        if (typeof SEOHelper !== 'undefined') {
            SEOHelper.initProductPage(product);
        }
        
        // Load product details
        loadProductDetails(product);
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to load product details.');
        setTimeout(() => {
            window.location.href = 'shop.html';
        }, 2000);
    }
    
    // Update cart count
    cartService.updateCartCount();
});

function loadProductDetails(product) {
    try {
        // Update URL to include both ID and slug if missing (for SEO and sharing)
        const currentUrl = new URL(window.location.href);
        const hasId = currentUrl.searchParams.has('id');
        const hasSlug = currentUrl.searchParams.has('name');
        
        if (!hasId || !hasSlug) {
            const newUrl = productService.getProductUrl(product);
            window.history.replaceState({}, '', newUrl);
        }
        
        const itemNameElement = document.getElementById('product-name');
            const itemAvailabilityElement = document.getElementById('product-availability');
            const itemPriceElement = document.getElementById('product-price');
            const itemDescriptionElement = document.getElementById('product-description');
            const mainImageElement = document.getElementById('product-image');
            const thumbnailGallery = document.querySelector('.thumbnail-gallery');
            const addToCartButton = document.querySelector('.add-to-cart');
            const quantityInput = document.getElementById('quantity');
            const decreaseQuantityButton = document.getElementById('decrease-quantity');
            const increaseQuantityButton = document.getElementById('increase-quantity');
            const breadcrumbProduct = document.getElementById('breadcrumb-product');

        itemNameElement.textContent = product.name || 'Unknown Product';
        
        // Update page title for better sharing
        document.title = `${product.name} - Abeez Ventures`;
        
        // Update breadcrumb with product name
        if (breadcrumbProduct) {
            breadcrumbProduct.textContent = product.name || 'Product';
        }
        
        // Update meta tags for social sharing
        updateMetaTags(product);

        const availabilityText = product.availability ? 'In Stock' : 'Out of Stock';
        itemAvailabilityElement.textContent = `Availability: ${availabilityText}`;

        if (!product.availability) {
            addToCartButton.disabled = true;
            addToCartButton.textContent = 'Out of Stock';
            addToCartButton.style.backgroundColor = '#d9534f';
            addToCartButton.style.cursor = 'not-allowed';
        }

        itemDescriptionElement.textContent = product.description || 'No description available.';

        if (product.mainImageUrl) {
            // Use full quality image for detail view
            mainImageElement.src = productService.getProductImageUrl(product.mainImageUrl, false);
            mainImageElement.alt = product.name || 'Product Image';
        } else {
            mainImageElement.alt = 'Image not available';
        }

        if (product.auxiliaryImages) {
            const auxiliaryImages = product.auxiliaryImages.split(',');
            thumbnailGallery.innerHTML = '';

            if (product.mainImageUrl) {
                const mainImgElement = document.createElement('img');
                // Use thumbnail for gallery thumbnails
                mainImgElement.src = productService.getProductImageUrl(product.mainImageUrl, true);
                // Store full quality URL for main display
                mainImgElement.dataset.fullSrc = productService.getProductImageUrl(product.mainImageUrl, false);
                mainImgElement.alt = 'Main Thumbnail';
                mainImgElement.loading = 'lazy';
                mainImgElement.decoding = 'async';
                mainImgElement.classList.add('thumbnail');
                mainImgElement.addEventListener('click', () => {
                    mainImageElement.src = mainImgElement.dataset.fullSrc;
                });
                thumbnailGallery.appendChild(mainImgElement);
            }

            auxiliaryImages.forEach(imageUrl => {
                const imgElement = document.createElement('img');
                // Use thumbnail for gallery thumbnails
                imgElement.src = productService.getProductImageUrl(imageUrl.trim(), true);
                // Store full quality URL for main display
                imgElement.dataset.fullSrc = productService.getProductImageUrl(imageUrl.trim(), false);
                imgElement.alt = 'Thumbnail';
                imgElement.loading = 'lazy';
                imgElement.decoding = 'async';
                imgElement.classList.add('thumbnail');
                imgElement.addEventListener('click', () => {
                    mainImageElement.src = imgElement.dataset.fullSrc;
                });
                thumbnailGallery.appendChild(imgElement);
            });
        }

        addToCartButton.addEventListener('click', () => {
            try {
                const quantity = parseInt(quantityInput.value) || 1;
                if (quantity < 1 || quantity > 999) {
                    UIHelpers.showNotification('Please enter a valid quantity (1-999)');
                    return;
                }
                cartService.addToCart(product, quantity);
                UIHelpers.showNotification(`${product.name} added to selection!`);
            } catch (error) {
                UIHelpers.handleError(error, 'Failed to add item to cart.');
            }
        });

        decreaseQuantityButton.addEventListener('click', () => {
            const currentQuantity = parseInt(quantityInput.value) || 1;
            if (currentQuantity > 1) {
                quantityInput.value = currentQuantity - 1;
            }
        });

        increaseQuantityButton.addEventListener('click', () => {
            const currentQuantity = parseInt(quantityInput.value) || 1;
            if (currentQuantity < 999) {
                quantityInput.value = currentQuantity + 1;
            }
        });
        
        // Validate quantity input
        quantityInput.addEventListener('input', () => {
            let value = parseInt(quantityInput.value);
            if (isNaN(value) || value < 1) {
                quantityInput.value = 1;
            } else if (value > 999) {
                quantityInput.value = 999;
            }
        });
        
        // Share link button
        const shareLinkBtn = document.getElementById('share-link-btn');
        if (shareLinkBtn) {
            shareLinkBtn.addEventListener('click', async () => {
                try {
                    const shareUrl = window.location.href;
                    const shareText = `Check out ${product.name} at Abeez Ventures`;
                    
                    // Try native share API first (mobile)
                    if (navigator.share) {
                        try {
                            await navigator.share({
                                title: product.name,
                                text: shareText,
                                url: shareUrl
                            });
                            UIHelpers.showNotification('Shared successfully!');
                        } catch (err) {
                            if (err.name !== 'AbortError') {
                                copyToClipboard(shareUrl);
                            }
                        }
                    } else {
                        // Fallback to clipboard
                        copyToClipboard(shareUrl);
                    }
                } catch (error) {
                    UIHelpers.handleError(error, 'Failed to share product.');
                }
            });
        }
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to load product information.');
        throw error;
    }
}

// Copy to clipboard helper
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            UIHelpers.showNotification('Link copied to clipboard!');
        }).catch(() => {
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

// Fallback copy method for older browsers
function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        UIHelpers.showNotification('Link copied to clipboard!');
    } catch (err) {
        UIHelpers.showNotification('Failed to copy link');
    }
    
    document.body.removeChild(textArea);
}


// Update meta tags for social sharing
function updateMetaTags(product) {
    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
    }
    metaDescription.content = product.description || `${product.name} - Premium bedding from Abeez Ventures`;
    
    // Open Graph tags for better social media sharing
    const ogTags = [
        { property: 'og:title', content: product.name },
        { property: 'og:description', content: product.description || `${product.name} - Premium bedding from Abeez Ventures` },
        { property: 'og:image', content: productService.getProductImageUrl(product.mainImageUrl, false) },
        { property: 'og:url', content: window.location.href },
        { property: 'og:type', content: 'product' }
    ];
    
    ogTags.forEach(tag => {
        let metaTag = document.querySelector(`meta[property="${tag.property}"]`);
        if (!metaTag) {
            metaTag = document.createElement('meta');
            metaTag.setAttribute('property', tag.property);
            document.head.appendChild(metaTag);
        }
        metaTag.content = tag.content;
    });
    
    // Twitter Card tags
    const twitterTags = [
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: product.name },
        { name: 'twitter:description', content: product.description || `${product.name} - Premium bedding from Abeez Ventures` },
        { name: 'twitter:image', content: productService.getProductImageUrl(product.mainImageUrl, false) }
    ];
    
    twitterTags.forEach(tag => {
        let metaTag = document.querySelector(`meta[name="${tag.name}"]`);
        if (!metaTag) {
            metaTag = document.createElement('meta');
            metaTag.name = tag.name;
            document.head.appendChild(metaTag);
        }
        metaTag.content = tag.content;
    });
}
