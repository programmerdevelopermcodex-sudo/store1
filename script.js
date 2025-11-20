// زر عرض الأقسام
document.addEventListener('DOMContentLoaded', function() {
    var showSectionsBtn = document.getElementById('show-sections-btn');
    var sectionsPanel = document.getElementById('sections-panel');
    if (showSectionsBtn && sectionsPanel) {
        showSectionsBtn.addEventListener('click', function() {
            if (sectionsPanel.style.display === 'block') {
                sectionsPanel.style.display = 'none';
            } else {
                sectionsPanel.style.display = 'block';
            }
        });
    }
});
// بيانات المنتجات
const products = [
    { id: 1, name: "هاتف ذكي", price: 1200, image: "https://cdn-icons-png.flaticon.com/512/992/992700.png" },
    { id: 2, name: "سماعات لاسلكية", price: 350, image: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png" },
    { id: 3, name: "ساعة ذكية", price: 800, image: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png" },
    { id: 4, name: "كمبيوتر محمول", price: 3200, image: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png" }
];

const productsContainer = document.getElementById('products');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
let cart = [];

function renderProducts() {
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price} جنيه</p>
            <button onclick="addToCart(${product.id})">إضافة للسلة</button>
        `;
        productsContainer.appendChild(div);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    renderCart();
}

function renderCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.qty;
        const li = document.createElement('li');
        li.textContent = `${item.name} × ${item.qty} = ${item.price * item.qty} جنيه`;
        cartItemsContainer.appendChild(li);
    });
    cartTotal.textContent = `الإجمالي: ${total} جنيه`;
}

function clearCart() {
    cart = [];
    renderCart();
}


function pay(method) {
    let msg = '';
    if (method === 'paypal') {
        msg = 'سيتم تحويلك إلى PayPal (تجريبي)';
        window.open('https://www.paypal.com/', '_blank');
    } else if (method === 'card') {
        msg = 'سيتم تحويلك إلى بوابة الدفع بالبطاقة (تجريبي)';
        window.open('https://www.visa.com/', '_blank');
    } else if (method === 'wallet') {
        const walletNumber = '01203353516'; // رقم المحفظة للتحويل
        msg = `رقم المحفظة للتحويل: ${walletNumber}`;
    } 
    else if (method === 'cod') {
        msg = 'تم اختيار الدفع عند الاستلام. سيتم تأكيد الطلب عند التوصيل.';
    }
    alert(msg);
}

function confirmOrder() {
    if (cart.length === 0) {
        alert('سلة المشتريات فارغة!');
        return;
    }
    let orderDetails = cart.map(item => `${item.name} × ${item.qty}`).join(', ');
    let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let message = `طلب جديد: ${orderDetails}. الإجمالي: ${total} جنيه`;
    // رقم واتساب (يمكنك تغييره)
    let phone = '201203353516';
    let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// عرض المنتجات عند تحميل الصفحة
renderProducts();

// زر عرض سلة المشتريات
document.addEventListener('DOMContentLoaded', function() {
    var showCartBtn = document.getElementById('show-cart-btn');
    var cartPanel = document.getElementById('cart-panel');
    if (showCartBtn && cartPanel) {
        showCartBtn.addEventListener('click', function() {
            if (cartPanel.style.display === 'block') {
                cartPanel.style.display = 'none';
            } else {
                cartPanel.style.display = 'block';
            }
        });
    }
});
