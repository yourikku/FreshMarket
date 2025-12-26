// ============================================
// JavaScript для страницы продуктов
// ============================================

// База данных продуктов
const products = [
    // Фрукты и ягоды
    {
        id: 1,
        name: 'Яблоки Гренни Смит',
        category: 'fruits',
        price: 189,
        oldPrice: null,
        icon: '🍏',
        description: 'Свежие кисло-сладкие яблоки',
        organic: true,
        farm: true,
        discount: false
    },
    {
        id: 2,
        name: 'Бананы спелые',
        category: 'fruits',
        price: 129,
        oldPrice: 159,
        icon: '🍌',
        description: 'Спелые сладкие бананы',
        organic: false,
        farm: false,
        discount: true
    },
    {
        id: 3,
        name: 'Клубника свежая',
        category: 'fruits',
        price: 399,
        oldPrice: null,
        icon: '🍓',
        description: 'Ароматная свежая клубника',
        organic: true,
        farm: true,
        discount: false
    },
    
    // Овощи
    {
        id: 4,
        name: 'Помидоры черри',
        category: 'vegetables',
        price: 249,
        oldPrice: null,
        icon: '🍅',
        description: 'Сладкие черри-томаты',
        organic: true,
        farm: true,
        discount: false
    },
    {
        id: 5,
        name: 'Огурцы свежие',
        category: 'vegetables',
        price: 149,
        oldPrice: 199,
        icon: '🥒',
        description: 'Хрустящие грунтовые огурцы',
        organic: false,
        farm: true,
        discount: true
    },
    {
        id: 6,
        name: 'Морковь молодая',
        category: 'vegetables',
        price: 99,
        oldPrice: null,
        icon: '🥕',
        description: 'Сладкая молодая морковь',
        organic: true,
        farm: true,
        discount: false
    },
    
    // Молочные продукты
    {
        id: 7,
        name: 'Молоко фермерское 3.5%',
        category: 'dairy',
        price: 119,
        oldPrice: null,
        icon: '🥛',
        description: 'Натуральное цельное молоко',
        organic: false,
        farm: true,
        discount: false
    },
    {
        id: 8,
        name: 'Творог домашний',
        category: 'dairy',
        price: 189,
        oldPrice: 229,
        icon: '🧀',
        description: 'Нежный домашний творог',
        organic: false,
        farm: true,
        discount: true
    },
    {
        id: 9,
        name: 'Сметана 20%',
        category: 'dairy',
        price: 159,
        oldPrice: null,
        icon: '🥄',
        description: 'Густая натуральная сметана',
        organic: false,
        farm: true,
        discount: false
    },
    
    // Мясо и птица
    {
        id: 10,
        name: 'Куриное филе',
        category: 'meat',
        price: 449,
        oldPrice: null,
        icon: '🍗',
        description: 'Свежее куриное филе',
        organic: false,
        farm: true,
        discount: false
    },
    {
        id: 11,
        name: 'Говядина премиум',
        category: 'meat',
        price: 799,
        oldPrice: 999,
        icon: '🥩',
        description: 'Мраморная говядина высшего сорта',
        organic: false,
        farm: true,
        discount: true
    },
    {
        id: 12,
        name: 'Свинина охлажденная',
        category: 'meat',
        price: 529,
        oldPrice: null,
        icon: '🍖',
        description: 'Свежая свинина для жарки',
        organic: false,
        farm: true,
        discount: false
    },
    
    // Хлебобулочные изделия
    {
        id: 13,
        name: 'Хлеб бородинский',
        category: 'bakery',
        price: 79,
        oldPrice: null,
        icon: '🍞',
        description: 'Ржаной хлеб с кориандром',
        organic: false,
        farm: false,
        discount: false
    },
    {
        id: 14,
        name: 'Багет французский',
        category: 'bakery',
        price: 89,
        oldPrice: 109,
        icon: '🥖',
        description: 'Хрустящий белый багет',
        organic: false,
        farm: false,
        discount: true
    },
    {
        id: 15,
        name: 'Круассаны',
        category: 'bakery',
        price: 149,
        oldPrice: null,
        icon: '🥐',
        description: 'Свежие французские круассаны',
        organic: false,
        farm: false,
        discount: false
    },
    
    // Напитки
    {
        id: 16,
        name: 'Сок апельсиновый',
        category: 'drinks',
        price: 199,
        oldPrice: null,
        icon: '🧃',
        description: 'Свежевыжатый апельсиновый сок',
        organic: true,
        farm: false,
        discount: false
    },
    {
        id: 17,
        name: 'Минеральная вода',
        category: 'drinks',
        price: 69,
        oldPrice: 89,
        icon: '💧',
        description: 'Негазированная минеральная вода',
        organic: false,
        farm: false,
        discount: true
    },
    {
        id: 18,
        name: 'Чай зеленый',
        category: 'drinks',
        price: 299,
        oldPrice: null,
        icon: '🍵',
        description: 'Премиальный зеленый чай',
        organic: true,
        farm: false,
        discount: false
    }
];

// Переводы категорий
const categoryNames = {
    'fruits': 'Фрукты и ягоды',
    'vegetables': 'Овощи',
    'dairy': 'Молочные',
    'meat': 'Мясо и птица',
    'bakery': 'Хлебобулочные',
    'drinks': 'Напитки'
};

// Текущие фильтры
let currentFilters = {
    categories: ['all'],
    priceFrom: null,
    priceTo: null,
    organic: false,
    farm: false,
    discount: false
};

let currentSort = 'default';

// ============================================
// Инициализация
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initializeFilters();
    initializeSort();
});

// ============================================
// Отображение продуктов
// ============================================
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    let filteredProducts = filterProducts();
    filteredProducts = sortProducts(filteredProducts);
    
    const productsCount = document.getElementById('productsCount');
    if (productsCount) {
        productsCount.textContent = filteredProducts.length;
    }
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.25rem; color: #8d99ae;">
                    По вашему запросу ничего не найдено
                </p>
                <button class="btn btn-primary" onclick="resetFilters()" style="margin-top: 1rem;">
                    Сбросить фильтры
                </button>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <span class="product-category">${categoryNames[product.category]}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price-wrapper">
                        <span class="product-price">${product.price} ₽</span>
                        ${product.oldPrice ? `<span class="product-price-old">${product.oldPrice} ₽</span>` : ''}
                    </div>
                    <button class="add-to-cart-btn" onclick="addProductToCart(${product.id})">
                        +
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// Фильтрация
// ============================================
function filterProducts() {
    return products.filter(product => {
        // Фильтр по категориям
        if (!currentFilters.categories.includes('all') && 
            !currentFilters.categories.includes(product.category)) {
            return false;
        }
        
        // Фильтр по цене
        if (currentFilters.priceFrom !== null && product.price < currentFilters.priceFrom) {
            return false;
        }
        if (currentFilters.priceTo !== null && product.price > currentFilters.priceTo) {
            return false;
        }
        
        // Фильтр по особенностям
        if (currentFilters.organic && !product.organic) return false;
        if (currentFilters.farm && !product.farm) return false;
        if (currentFilters.discount && !product.discount) return false;
        
        return true;
    });
}

// ============================================
// Сортировка
// ============================================
function sortProducts(products) {
    const sorted = [...products];
    
    switch (currentSort) {
        case 'price-asc':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        default:
            return sorted;
    }
}

// ============================================
// Инициализация фильтров
// ============================================
function initializeFilters() {
    // Категории
    const categoryCheckboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const value = checkbox.value;
            
            if (value === 'all') {
                if (checkbox.checked) {
                    currentFilters.categories = ['all'];
                    categoryCheckboxes.forEach(cb => {
                        if (cb.value !== 'all') cb.checked = false;
                    });
                }
            } else {
                if (checkbox.checked) {
                    currentFilters.categories = currentFilters.categories.filter(c => c !== 'all');
                    document.querySelector('input[value="all"]').checked = false;
                    
                    if (!currentFilters.categories.includes(value)) {
                        if (['organic', 'farm', 'discount'].includes(value)) {
                            currentFilters[value] = true;
                        } else {
                            currentFilters.categories.push(value);
                        }
                    }
                } else {
                    if (['organic', 'farm', 'discount'].includes(value)) {
                        currentFilters[value] = false;
                    } else {
                        currentFilters.categories = currentFilters.categories.filter(c => c !== value);
                    }
                    
                    if (currentFilters.categories.length === 0) {
                        currentFilters.categories = ['all'];
                        document.querySelector('input[value="all"]').checked = true;
                    }
                }
            }
            
            renderProducts();
        });
    });
    
    // Цена
    const priceFrom = document.getElementById('priceFrom');
    const priceTo = document.getElementById('priceTo');
    
    if (priceFrom) {
        priceFrom.addEventListener('input', () => {
            currentFilters.priceFrom = priceFrom.value ? parseInt(priceFrom.value) : null;
            renderProducts();
        });
    }
    
    if (priceTo) {
        priceTo.addEventListener('input', () => {
            currentFilters.priceTo = priceTo.value ? parseInt(priceTo.value) : null;
            renderProducts();
        });
    }
    
    // Кнопка сброса
    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
}

// ============================================
// Инициализация сортировки
// ============================================
function initializeSort() {
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            currentSort = sortSelect.value;
            renderProducts();
        });
    }
}

// ============================================
// Сброс фильтров
// ============================================
function resetFilters() {
    currentFilters = {
        categories: ['all'],
        priceFrom: null,
        priceTo: null,
        organic: false,
        farm: false,
        discount: false
    };
    
    // Сброс чекбоксов
    const checkboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.checked = cb.value === 'all';
    });
    
    // Сброс цены
    const priceFrom = document.getElementById('priceFrom');
    const priceTo = document.getElementById('priceTo');
    if (priceFrom) priceFrom.value = '';
    if (priceTo) priceTo.value = '';
    
    renderProducts();
}

// ============================================
// Добавление в корзину (глобальная функция)
// ============================================
window.addProductToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        addToCart(product);
    }
}

console.log('FreshMarket: Скрипт продуктов загружен ✓');
console.log(`Загружено ${products.length} товаров`);
