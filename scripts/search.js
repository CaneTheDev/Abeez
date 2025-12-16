document.addEventListener('DOMContentLoaded', function () {
    const searchIcon = document.querySelector('.search-icon');
    const searchPopUp = document.querySelector('.search-pop-up');
    const searchInput = document.getElementById('search-input') || document.querySelector('.search-input');
    const searchClose = document.querySelector('.search-close');
    const searchResults = document.getElementById('search-results');
    const HISTORY_KEY = 'searchHistory';
    const MAX_HISTORY = 5;

    if (!searchIcon || !searchPopUp || !searchInput || !searchClose || !searchResults) {
        console.warn('Search elements not found');
        return;
    }

    // Show initial state when popup opens
    searchIcon.addEventListener('click', () => {
        searchPopUp.classList.add('visible');
        searchPopUp.setAttribute('aria-hidden', 'false');
        searchInput.focus();
        if (!searchInput.value) {
            showInitialState();
        }
    });
    
    // Keyboard support for search icon
    searchIcon.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            searchPopUp.classList.add('visible');
            searchPopUp.setAttribute('aria-hidden', 'false');
            searchInput.focus();
            if (!searchInput.value) {
                showInitialState();
            }
        }
    });

    searchClose.addEventListener('click', closeSearch);
    
    // Close on Escape key
    searchPopUp.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearch();
        }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!searchPopUp.contains(e.target) && !searchIcon.contains(e.target)) {
            closeSearch();
        }
    });

    // Search on input with fuzzy matching
    searchInput.addEventListener('input', () => {
        try {
            const query = searchInput.value.trim();
            
            if (!query) {
                showInitialState();
                return;
            }

            const results = fuzzySearch(query);
            displayResults(results);
        } catch (error) {
            console.error('Search error:', error);
            searchResults.innerHTML = '<p class="no-results" role="alert">Search error. Please try again.</p>';
        }
    });

    function closeSearch() {
        searchPopUp.classList.remove('visible');
        searchPopUp.setAttribute('aria-hidden', 'true');
        searchInput.value = '';
        searchResults.innerHTML = '';
    }

    // Show history and recommendations
    function showInitialState() {
        const history = getSearchHistory();
        const recommendations = getRecommendations();
        
        let html = '';
        
        if (history.length > 0) {
            html += '<div class="search-section"><h3>Recent Searches</h3>';
            history.forEach(term => {
                html += `
                    <div class="search-history-item" onclick="document.querySelector('.search-input').value='${term}'; document.querySelector('.search-input').dispatchEvent(new Event('input'))">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="history-icon">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                        <span>${term}</span>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        html += '<div class="search-section"><h3>Popular Products</h3>';
        recommendations.forEach(product => {
            html += `
                <div class="search-result-item" onclick="saveSearchHistory('${product.name}'); UIHelpers.navigateToItemDetails(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                    <img src="${productService.getProductImageUrl(product.mainImageUrl, true)}" 
                         alt="${product.name}"
                         loading="lazy"
                         onerror="this.src='${productService.getProductImageUrl(product.mainImageUrl, false)}'">
                    <div>
                        <h4>${product.name}</h4>
                        <span class="category-tag">${product.category}</span>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        
        searchResults.innerHTML = html;
    }

    // Get search history from localStorage
    function getSearchHistory() {
        try {
            return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
        } catch {
            return [];
        }
    }

    // Save search term to history
    window.saveSearchHistory = function(term) {
        if (!term) return;
        
        let history = getSearchHistory();
        history = history.filter(item => item !== term);
        history.unshift(term);
        history = history.slice(0, MAX_HISTORY);
        
        try {
            localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
        } catch (e) {
            console.warn('Could not save search history');
        }
    }

    // Get recommended products
    function getRecommendations() {
        const allProducts = productService.getAllProducts();
        return allProducts.slice(0, 6);
    }

    // Fuzzy search implementation
    function fuzzySearch(query) {
        const searchTerm = query.toLowerCase();
        const allProducts = productService.getAllProducts();
        
        // Score each product based on match quality
        const scored = allProducts.map(product => {
            let score = 0;
            const name = product.name.toLowerCase();
            const category = product.category.toLowerCase();
            const description = product.description.toLowerCase();
            
            // Exact match gets highest score
            if (name === searchTerm) score += 100;
            if (category === searchTerm) score += 80;
            
            // Starts with query
            if (name.startsWith(searchTerm)) score += 50;
            if (category.startsWith(searchTerm)) score += 40;
            
            // Contains query
            if (name.includes(searchTerm)) score += 30;
            if (category.includes(searchTerm)) score += 20;
            if (description.includes(searchTerm)) score += 10;
            
            // Fuzzy character matching
            if (fuzzyMatch(name, searchTerm)) score += 15;
            if (fuzzyMatch(category, searchTerm)) score += 10;
            
            return { product, score };
        });
        
        // Filter and sort by score
        return scored
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score)
            .map(item => item.product);
    }

    // Check if all characters in query appear in text in order
    function fuzzyMatch(text, query) {
        let queryIndex = 0;
        for (let i = 0; i < text.length && queryIndex < query.length; i++) {
            if (text[i] === query[queryIndex]) {
                queryIndex++;
            }
        }
        return queryIndex === query.length;
    }

    function displayResults(results) {
        if (results.length === 0) {
            searchResults.innerHTML = '<p class="no-results" role="status">No items found</p>';
            return;
        }

        searchResults.innerHTML = results.map(product => `
            <button class="search-result-item" onclick="saveSearchHistory('${UIHelpers.escapeHtml(product.name)}'); UIHelpers.navigateToItemDetails(${JSON.stringify(product).replace(/"/g, '&quot;')})" aria-label="View ${UIHelpers.escapeHtml(product.name)}">
                <img src="${productService.getProductImageUrl(product.mainImageUrl, true)}" 
                     alt=""
                     loading="lazy"
                     aria-hidden="true"
                     onerror="this.src='${productService.getProductImageUrl(product.mainImageUrl, false)}'">
                <div>
                    <h4>${UIHelpers.escapeHtml(product.name)}</h4>
                    <span class="category-tag">${UIHelpers.escapeHtml(product.category)}</span>
                </div>
            </button>
        `).join('');
    }
});
