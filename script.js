// ===== MAHSULOTLAR MA'LUMOTLARI =====
const products = [
    // DORILAR
    {
        id: 1,
        name: "Paratsetamol 500mg",
        category: "dorilar",
        subcategory: "ogriq",
        price: 8000,
        oldPrice: 10000,
        rating: 4.8,
        reviews: 245,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
        desc: "Og'riq va isitmani tushiruvchi samarali dori. Bosh og'rig'i, tish og'rig'i va isitma uchun.",
        composition: "Paratsetamol 500 mg",
        usage: "Kattalarga: 1 tabletka, kuniga 3-4 marta. Bolalarga shifokor tavsiyasiga binoan."
    },
    {
        id: 2,
        name: "Ibuprofen 400mg",
        category: "dorilar",
        subcategory: "ogriq",
        price: 15000,
        oldPrice: null,
        rating: 4.7,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1550572017-4a6e80e0f1b5?w=400&h=300&fit=crop",
        desc: "Yallig'lanishga qarshi, og'riq qoldiruvchi va isitma tushiruvchi vosita.",
        composition: "Ibuprofen 400 mg",
        usage: "Kattalarga: 1 tabletka, kuniga 2-3 marta, ovqatdan keyin."
    },
    {
        id: 3,
        name: "Amoksitsillin 500mg",
        category: "dorilar",
        subcategory: "antibiotik",
        price: 28000,
        oldPrice: 32000,
        rating: 4.6,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop",
        desc: "Keng spektrli antibiotik. Bakterial infeksiyalar uchun.",
        composition: "Amoksitsillin trihidrat 500 mg",
        usage: "Shifokor retsepti bo'yicha. Odatda kuniga 2-3 marta."
    },
    {
        id: 4,
        name: "Azitromitsin 500mg",
        category: "dorilar",
        subcategory: "antibiotik",
        price: 45000,
        oldPrice: null,
        rating: 4.9,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop",
        desc: "Kuchli antibiotik. Nafas yo'llari va teri infeksiyalari uchun.",
        composition: "Azitromitsin 500 mg",
        usage: "Kuniga 1 marta, 3 kun davomida. Shifokor nazoratida."
    },
    {
        id: 5,
        name: "Kaptopril 25mg",
        category: "dorilar",
        subcategory: "yurak",
        price: 12000,
        oldPrice: null,
        rating: 4.5,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=300&fit=crop",
        desc: "Qon bosimini pasaytiruvchi dori. Yurak yetishmovchiligi uchun.",
        composition: "Kaptopril 25 mg",
        usage: "Shifokor ko'rsatmasiga binoan. Odatda kuniga 2-3 marta."
    },
    {
        id: 6,
        name: "Amlodipin 5mg",
        category: "dorilar",
        subcategory: "yurak",
        price: 18000,
        oldPrice: 22000,
        rating: 4.7,
        reviews: 134,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
        desc: "Arterial gipertenziya va stenokardiya uchun samarali dori.",
        composition: "Amlodipin bezilat 5 mg",
        usage: "Kuniga 1 marta, ertalab. Uzoq muddatli davolash."
    },
    {
        id: 7,
        name: "Tsetirizin 10mg",
        category: "dorilar",
        subcategory: "allergiya",
        price: 16000,
        oldPrice: null,
        rating: 4.8,
        reviews: 278,
        image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop",
        desc: "Allergiya belgilarini bartaraf etuvchi antihistamin dori.",
        composition: "Tsetirizin digidroxlorid 10 mg",
        usage: "Kuniga dec 1 tabletka, kechqurun."
    },
    {
        id: 8,
        name: "Loratadin 10mg",
        category: "dorilar",
        subcategory: "allergiya",
        price: 14000,
        oldPrice: 17000,
        rating: 4.6,
        reviews: 167,
        image: "https://images.unsplash.com/photo-1628771065518-0d82f1937462?w=400&h=300&fit=crop",
        desc: "Mavsumiy va yil davomidagi allergiya uchun.",
        composition: "Loratadin 10 mg",
        usage: "Kattalarga: kuniga 1 tabletka."
    },
    {
        id: 9,
        name: "Nurofen sirop (bolalar)",
        category: "dorilar",
        subcategory: "bolalar",
        price: 35000,
        oldPrice: null,
        rating: 4.9,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop",
        desc: "Bolalar uchun isitma va og'riq qoldiruvchi sirop. 3 oydan boshlab.",
        composition: "Ibuprofen 100mg/5ml",
        usage: "Yoshga qarab dozalash. Flakon bilan birga o'lchov qoshiq."
    },
    {
        id: 10,
        name: "Panadol Baby",
        category: "dorilar",
        subcategory: "bolalar",
        price: 32000,
        oldPrice: 38000,
        rating: 4.8,
        reviews: 256,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
        desc: "Bolalar uchun isitma tushiruvchi va og'riq qoldiruvchi suspenziya.",
        composition: "Paratsetamol 120mg/5ml",
        usage: "Vaznga qarab. 3 oydan katta bolalarga."
    },

    // DORIVOR O'SIMLIKLAR
    {
        id: 11,
        name: "Qora choy (Ceylon)",
        category: "osimliklar",
        subcategory: "choy",
        price: 25000,
        oldPrice: null,
        rating: 4.7,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=300&fit=crop",
        desc: "Yuqori sifatli seylon qora choyi. Tonusni oshiradi, energiya beradi.",
        composition: "100% tabiiy qora choy barglari",
        usage: "1 qoshiq choy bargini 200ml qaynoq suvga solib, 3-5 daqiqa damlang."
    },
    {
        id: 12,
        name: "Yashil choy (Sencha)",
        category: "osimliklar",
        subcategory: "choy",
        price: 30000,
        oldPrice: 35000,
        rating: 4.8,
        reviews: 145,
        image: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400&h=300&fit=crop",
        desc: "Antioksidantlarga boy yashil choy. Immunitetni mustahkamlaydi.",
        composition: "100% yashil choy barglari",
        usage: "80°C suvda 2-3 daqiqa damlang. Kuniga 2-3 piyola."
    },
    {
        id: 13,
        name: "Romashka choyi",
        category: "osimliklar",
        subcategory: "choy",
        price: 18000,
        oldPrice: null,
        rating: 4.9,
        reviews: 201,
        image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400&h=300&fit=crop",
        desc: "Tinchlantiruvchi va yallig'lanishga qarshi romashka choyi.",
        composition: "Quritilgan romashka gullari",
        usage: "1 osh qoshiqni 250ml qaynoq suvga solib, 10 daqiqa damlang."
    },
    {
        id: 14,
        name: "Zanjabil choyi",
        category: "osimliklar",
        subcategory: "choy",
        price: 22000,
        oldPrice: 26000,
        rating: 4.6,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&h=300&fit=crop",
        desc: "Immunitetni oshiruvchi, issiqlik beruvchi zanjabil choyi.",
        composition: "Quritilgan zanjabil ildizi",
        usage: "1-2 bo'lakni qaynatib, limon va asal qo'shing."
    },
    {
        id: 15,
        name: "Quritilgan na'matak",
        category: "osimliklar",
        subcategory: "quritilgan",
        price: 20000,
        oldPrice: null,
        rating: 4.7,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&h=300&fit=crop",
        desc: "C vitamini manbai. Immunitet va tomirlar uchun foydali.",
        composition: "Quritilgan na'matak mevalari",
        usage: "1 osh qoshiqni 0.5 litr suvda 10 daqiqa qaynatib, damlang."
    },
    {
        id: 16,
        name: "Quritilgan yalpiz",
        category: "osimliklar",
        subcategory: "quritilgan",
        price: 15000,
        oldPrice: null,
        rating: 4.5,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&h=300&fit=crop",
        desc: "Ovqat hazm qilishni yaxshilaydi, tinchlantiradi.",
        composition: "Quritilgan yalpiz barglari",
        usage: "Choy sifatida damlang yoki ovqatga qo'shing."
    },
    {
        id: 17,
        name: "Lavanda gullari",
        category: "osimliklar",
        subcategory: "quritilgan",
        price: 28000,
        oldPrice: 32000,
        rating: 4.8,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1499002233920-1418f3a99965?w=400&h=300&fit=crop",
        desc: "Tinchlantiruvchi va uyqu yaxshilovchi lavanda.",
        composition: "Quritilgan lavanda gullari",
        usage: "Choy damlang yoki yostiq ichiga soling."
    },
    {
        id: 18,
        name: "Zaytun yog'i (Extra Virgin)",
        category: "osimliklar",
        subcategory: "yog",
        price: 65000,
        oldPrice: 75000,
        rating: 4.9,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop",
        desc: "Sovuq presslangan zaytun yog'i. Yurak va teri uchun foydali.",
        composition: "100% tabiiy zaytun yog'i",
        usage: "Ovqatga qo'shing yoki salatlarga. Kuniga 1-2 osh qoshiq."
    },
    {
        id: 19,
        name: "Kungaboqar yog'i",
        category: "osimliklar",
        subcategory: "yog",
        price: 35000,
        oldPrice: null,
        rating: 4.4,
        reviews: 88,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop",
        desc: "Tozalangan kungaboqar yog'i. Ovqat pishirish uchun.",
        composition: "Rafinatsiyalangan kungaboqar yog'i",
        usage: "Pishirish va salatlarga ishlatiladi."
    },
    {
        id: 20,
        name: "Asal (Tabiiy tog')",
        category: "osimliklar",
        subcategory: "sharbat",
        price: 80000,
        oldPrice: 95000,
        rating: 5.0,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=300&fit=crop",
        desc: "Tog' asali. Immunitetni oshiradi, yo'talni yumshatadi.",
        composition: "100% tabiiy asal",
        usage: "Kuniga 1-2 osh qoshiq. Issiq choyga qo'shing."
    },
    {
        id: 21,
        name: "Anor sharbati",
        category: "osimliklar",
        subcategory: "sharbat",
        price: 28000,
        oldPrice: null,
        rating: 4.6,
        reviews: 76,
        image: "https://images.unsplash.com/photo-1606312619070-d48b4bdc5bd3?w=400&h=300&fit=crop",
        desc: "Tabiiy anor sharbati. Qonni tozalaydi, temperani oshiradi.",
        composition: "100% anor sharbati, shakar qo'shilmagan",
        usage: "Kuniga 100-150 ml, ovqatdan oldin."
    },
    {
        id: 22,
        name: "Qizilmiya ildizi",
        category: "osimliklar",
        subcategory: "quritilgan",
        price: 24000,
        oldPrice: null,
        rating: 4.5,
        reviews: 54,
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=300&fit=crop",
        desc: "Yo'tal va tomoq og'rig'iga qarshi an'anaviy vosita.",
        composition: "Quritilgan qizilmiya ildizi",
        usage: "Qaynatma tayyorlab, kuniga 2-3 marta iching."
    },

    // VITAMINLAR
    {
        id: 23,
        name: "Vitamin C 1000mg",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 45000,
        oldPrice: 55000,
        rating: 4.9,
        reviews: 420,
        image: "https://images.unsplash.com/photo-1550572017-4a6e80e0f1b5?w=400&h=300&fit=crop",
        desc: "Immunitetni mustahkamlaydi, antioksidant ta'sir ko'rsatadi.",
        composition: "Askorbin kislotasi 1000 mg",
        usage: "Kuniga 1 tabletka, ovqatdan keyin."
    },
    {
        id: 24,
        name: "Vitamin D3 2000 IU",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 55000,
        oldPrice: null,
        rating: 4.8,
        reviews: 289,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
        desc: "Suyaklar va immunitet uchun muhim vitamin D3.",
        composition: "Xolekalsiferol 2000 IU",
        usage: "Kuniga 1 kapsulа, ertalab."
    },
    {
        id: 25,
        name: "Omega-3 (Balık yog'i)",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 75000,
        oldPrice: 90000,
        rating: 4.7,
        reviews: 198,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
        desc: "Yurak, miya va ko'zlar salomatligi uchun Omega-3.",
        composition: "EPA 180mg, DHA 120mg",
        usage: "Kuniga 1-2 kapsulа, ovqat bilan."
    },
    {
        id: 26,
        name: "Magniy B6",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 38000,
        oldPrice: null,
        rating: 4.6,
        reviews: 167,
        image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop",
        desc: "Asab tizimi va mushaklar uchun magniy + B6 vitamini.",
        composition: "Magniy 100mg + Vitamin B6 10mg",
        usage: "Kuniga 1-2 tabletka."
    },
    {
        id: 27,
        name: "Multivitamin (kompleks)",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 60000,
        oldPrice: 70000,
        rating: 4.8,
        reviews: 345,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop",
        desc: "Kunlik vitamin va minerallar majmuasi. Umumiy salomatlik uchun.",
        composition: "A, C, D, E, B guruh vitaminlari + minerallar",
        usage: "Kuniga 1 tabletka, ertalab ovqat bilan."
    },
    {
        id: 28,
        name: "Temir + Foliy kislotasi",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 42000,
        oldPrice: null,
        rating: 4.5,
        reviews: 123,
        image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop",
        desc: "Anemiya oldini olish va davolash uchun. Ayollar uchun tavsiya etiladi.",
        composition: "Temir 40mg + Foliy kislotasi 400mkg",
        usage: "Kuniga 1 tabletka, ovqatdan keyin."
    },
    {
        id: 29,
        name: "Kaltsiy + D3",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 48000,
        oldPrice: 55000,
        rating: 4.7,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1628771065518-0d82f1937462?w=400&h=300&fit=crop",
        desc: "Suyaklar mustahkamligi uchun kaltsiy va vitamin D3.",
        composition: "Kaltsiy 500mg + Vitamin D3 400 IU",
        usage: "Kuniga 1-2 tabletka."
    },
    {
        id: 30,
        name: "Probiotik (10 milliard)",
        category: "vitaminlar",
        subcategory: "vitamin",
        price: 85000,
        oldPrice: null,
        rating: 4.9,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1550572017-4a6e80e0f1b5?w=400&h=300&fit=crop",
        desc: "Ichak mikroflorasini tiklash uchun probiotik kompleksi.",
        composition: "Lactobacillus + Bifidobacterium 10 milliard KYE",
        usage: "Kuniga 1 kapsulа, ovqatdan 30 daqiqa oldin."
    }
];

// ===== SAVAT =====
let cart = JSON.parse(localStorage.getItem('aptekaCart')) || [];

// ===== DOM ELEMENTLAR =====
const dorilarGrid = document.getElementById('dorilarGrid');
const osimliklarGrid = document.getElementById('osimliklarGrid');
const vitaminlarGrid = document.getElementById('vitaminlarGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const searchInput = document.getElementById('searchInput');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productModalBody = document.getElementById('productModalBody');
const toast = document.getElementById('toast');
const kontaktForm = document.getElementById('kontaktForm');

// ===== MAHSULOTLARNI KO'RSATISH =====
function renderProducts(list, container) {
    if (!container) return;
    container.innerHTML = list.map(p => `
        <div class="product-card" data-id="${p.id}" data-subcategory="${p.subcategory}">
            <div class="product-img" onclick="openProductModal(${p.id})">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                ${p.oldPrice ? `<span class="product-badge">-${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(p.subcategory)}</div>
                <h3 class="product-name" onclick="openProductModal(${p.id})">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-rating">
                    ${renderStars(p.rating)}
                    <span>(${p.reviews})</span>
                </div>
                <div class="product-bottom">
                    <div class="product-price">
                        ${formatPrice(p.price)}
                        ${p.oldPrice ? `<small>${formatPrice(p.oldPrice)}</small>` : ''}
                    </div>
                    <button class="add-cart-btn" onclick="addToCart(${p.id})" title="Savatga qo'shish">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(sub) {
    const names = {
        ogriq: "Og'riq qoldiruvchi",
        antibiotik: "Antibiotik",
        yurak: "Yurak-qon tomir",
        allergiya: "Allergiya",
        bolalar: "Bolalar uchun",
        choy: "Choy",
        quritilgan: "Quritilgan o'simlik",
        yog: "Yog'",
        sharbat: "Sharbat / Asal",
        vitamin: "Vitamin"
    };
    return names[sub] || sub;
}

function renderStars(rating) {
    let stars = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
    if (half) stars += '<i class="fas fa-star-half-alt"></i>';
    for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '<i class="far fa-star"></i>';
    return stars;
}

function formatPrice(price) {
    return price.toLocaleString('uz-UZ') + " so'm";
}

// ===== DASTLABKI YUKLASH =====
function initProducts() {
    renderProducts(products.filter(p => p.category === 'dorilar'), dorilarGrid);
    renderProducts(products.filter(p => p.category === 'osimliklar'), osimliklarGrid);
    renderProducts(products.filter(p => p.category === 'vitaminlar'), vitaminlarGrid);
    updateCartUI();
}

// ===== FILTRLASH =====
document.querySelectorAll('.filter-buttons').forEach(group => {
    group.addEventListener('click', (e) => {
        if (!e.target.classList.contains('filter-btn')) return;
        
        const section = e.target.closest('.products');
        const filter = e.target.dataset.filter;
        
        group.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        let list;
        if (section.id === 'dorilar') {
            list = products.filter(p => p.category === 'dorilar');
            if (filter !== 'all') list = list.filter(p => p.subcategory === filter);
            renderProducts(list, dorilarGrid);
        } else if (section.id === 'osimliklar') {
            list = products.filter(p => p.category === 'osimliklar');
            if (filter !== 'all') list = list.filter(p => p.subcategory === filter);
            renderProducts(list, osimliklarGrid);
        }
    });
});

// ===== QIDIRUV =====
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    
    if (!query) {
        initProducts();
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.desc.toLowerCase().includes(query) ||
        getCategoryName(p.subcategory).toLowerCase().includes(query)
    );
    
    renderProducts(filtered.filter(p => p.category === 'dorilar'), dorilarGrid);
    renderProducts(filtered.filter(p => p.category === 'osimliklar'), osimliklarGrid);
    renderProducts(filtered.filter(p => p.category === 'vitaminlar'), vitaminlarGrid);
});

// ===== SAVAT FUNKSIYALARI =====
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    saveCart();
    updateCartUI();
    showToast(`${product.name} savatga qo'shildi!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    showToast("Mahsulot savatdan olib tashlandi");
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('aptekaCart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalCount;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket"></i>
                <p>Savat bo'sh</p>
            </div>
        `;
        cartTotal.textContent = "0 so'm";
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="price">${formatPrice(item.price)}</div>
                <div class="cart-item-qty">
                    <button onclick="changeQty(${item.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartTotal.textContent = formatPrice(total);
}

// ===== SAVAT MODAL =====
cartBtn.addEventListener('click', () => {
    cartModal.classList.add('open');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('open');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('open');
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast("Savat bo'sh!");
        return;
    }
    showToast("Buyurtma qabul qilindi! Tez orada bog'lanamiz.");
    cart = [];
    saveCart();
    updateCartUI();
    cartModal.classList.remove('open');
});

// ===== MAHSULOT MODAL =====
function openProductModal(id) {
    const p = products.find(prod => prod.id === id);
    if (!p) return;
    
    productModalBody.innerHTML = `
        <div class="modal-img">
            <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="modal-info">
            <div class="product-category">${getCategoryName(p.subcategory)}</div>
            <h2>${p.name}</h2>
            <div class="product-rating">
                ${renderStars(p.rating)}
                <span>(${p.reviews} ta sharh)</span>
            </div>
            <div class="product-price">
                ${formatPrice(p.price)}
                ${p.oldPrice ? `<small>${formatPrice(p.oldPrice)}</small>` : ''}
            </div>
            <p class="modal-desc">${p.desc}</p>
            <div class="modal-details">
                <h4>Tarkibi:</h4>
                <p>${p.composition}</p>
                <h4>Qo'llash usuli:</h4>
                <p>${p.usage}</p>
            </div>
            <div class="modal-actions">
                <div class="qty-selector">
                    <button onclick="modalQtyChange(-1)">−</button>
                    <span id="modalQty">1</span>
                    <button onclick="modalQtyChange(1)">+</button>
                </div>
                <button class="btn btn-primary" onclick="addToCartFromModal(${p.id})">
                    <i class="fas fa-cart-plus"></i> Savatga qo'shish
                </button>
            </div>
        </div>
    `;
    
    productModal.classList.add('open');
    window.modalQty = 1;
}

function modalQtyChange(delta) {
    window.modalQty = Math.max(1, (window.modalQty || 1) + delta);
    document.getElementById('modalQty').textContent = window.modalQty;
}

function addToCartFromModal(id) {
    const qty = window.modalQty || 1;
    for (let i = 0; i < qty; i++) {
        addToCart(id);
    }
    productModal.classList.remove('open');
}

closeProductModal.addEventListener('click', () => {
    productModal.classList.remove('open');
});

productModal.addEventListener('click', (e) => {
    if (e.target === productModal) productModal.classList.remove('open');
});

// ===== MOBIL MENYU =====
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== KATEGORIYA KARTALARI =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const cat = card.dataset.category;
        const sectionMap = {
            dorilar: '#dorilar',
            osimliklar: '#osimliklar',
            vitaminlar: '#vitaminlar',
            bolalar: '#dorilar',
            yurak: '#dorilar',
            ogriq: '#dorilar'
        };
        const target = sectionMap[cat] || '#dorilar';
        document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== KONTAKT FORMA =====
kontaktForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("Xabaringiz yuborildi! Tez orada javob beramiz.");
    kontaktForm.reset();
});

// ===== TOAST =====
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== SCROLL ACTIVE LINK =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const height = section.offsetHeight;
        const top = section.offsetTop - 100;
        const id = section.getAttribute('id');
        
        if (scrollY > top && scrollY <= top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== ISHGA TUSHIRISH =====
initProducts();
