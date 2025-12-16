document.addEventListener('DOMContentLoaded', () => {
    const itemDetails = JSON.parse(localStorage.getItem(APP_CONFIG.storage.itemDetails));
    
    if (!itemDetails) {
        window.location.href = 'shop.html';
        return;
    }

    const product = productService.getProductById(itemDetails.id);
    
    if (product) {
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

        itemNameElement.textContent = product.name || 'Unknown Product';

        const availabilityText = product.availability ? 'In Stock' : 'Out of Stock';
        itemAvailabilityElement.textContent = `Availability: ${availabilityText}`;

        if (!product.availability) {
            addToCartButton.disabled = true;
            addToCartButton.textContent = 'Out of Stock';
            addToCartButton.style.backgroundColor = '#d9534f';
            addToCartButton.style.cursor = 'not-allowed';
        }

        itemPriceElement.textContent = productService.formatPrice(product.price);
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
            const quantity = parseInt(quantityInput.value) || 1;
            cartService.addToCart(product, quantity);
            UIHelpers.showNotification(`${product.name} added to cart!`);
        });

        decreaseQuantityButton.addEventListener('click', () => {
            const currentQuantity = parseInt(quantityInput.value) || 1;
            if (currentQuantity > 1) {
                quantityInput.value = currentQuantity - 1;
            }
        });

        increaseQuantityButton.addEventListener('click', () => {
            const currentQuantity = parseInt(quantityInput.value) || 1;
            quantityInput.value = currentQuantity + 1;
        });
    }
    
    // Update cart count
    cartService.updateCartCount();
});
