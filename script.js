/* ================================
   CONTAGEM REGRESSIVA PARA O NATAL
=================================== */
const countdownDate = new Date();
countdownDate.setMonth(11); // Dezembro (0–11)
countdownDate.setDate(24);  // Dia 24
countdownDate.setHours(23, 59, 59, 999);

function updateCountdown() {
  const now = new Date().getTime();
  const distance = countdownDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

  if (distance < 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ==================================
   EFEITO DE PARTÍCULAS NATALINAS
=================================== */



/* ================================
   FUNÇÕES GERAIS
=================================== */
function formatBRL(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return 'R$ 0,00';
  return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const messageDiv = document.createElement('div');
  messageDiv.textContent = message;
  messageDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #c40000;
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    font-weight: bold;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    animation: slideIn 0.3s ease;
    border: 2px solid #fff000;
  `;
  document.body.appendChild(messageDiv);

  setTimeout(() => {
    messageDiv.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => messageDiv.remove(), 300);
  }, 2000);
}


/* ================================
   PRODUTOS NATALINOS
=================================== */
function attachBuyButtonHandlers() {
  document.querySelectorAll('.buy-button').forEach(button => {
    button.addEventListener('click', function() {
      const productName = this.closest('.product-card').querySelector('.product-name').textContent;
      showToast(`${productName} foi adicionado ao saco do Papai Noel! 🎅🎁`);
    });
  });
}

function renderProducts(products) {
  const grid = document.querySelector('.products-grid');
  if (!grid) return;

  grid.innerHTML = '';
  const items = products.slice(0, 3);

  items.forEach(p => {
    const discountCalc = p.old_price && p.new_price
      ? Math.max(0, Math.round(100 - (p.new_price / p.old_price) * 100))
      : p.discount ?? 0;

    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">
        <span>${escapeHtml(p.emoji || '🎄')}</span>
        <div class="discount-badge">-${discountCalc}%</div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${escapeHtml(p.name || 'Oferta de Natal')}</h3>
        <div class="price-container">
          <span class="old-price">${formatBRL(p.old_price)}</span>
          <span class="new-price">${formatBRL(p.new_price)}</span>
        </div>
        <button class="buy-button">Comprar Agora 🎁</button>
      </div>
    `;
    grid.appendChild(card);
  });

  attachBuyButtonHandlers();
}

async function loadProducts() {
  const christmasProducts = [
    { name: 'Guirlanda Iluminada', old_price: 129, new_price: 59, emoji: '🎀' },
    { name: 'Árvore de Natal 1,8m', old_price: 499, new_price: 249, emoji: '🎄' },
    { name: 'Kit Pisca-Pisca 200 LEDs', old_price: 89, new_price: 39, emoji: '✨' }
  ];

  renderProducts(christmasProducts);
}

document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
});


/* ================================
   ANIMAÇÃO DE NEVE
=================================== */
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  @keyframes slideIn {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }

  .snow {
    position: fixed;
    top: -10px;
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    opacity: 0.9;
    pointer-events: none;
    animation: fall linear;
  }

  @keyframes fall {
    to {
      transform: translateY(110vh);
    }
  }
`;
document.head.appendChild(toastStyle);

function createSnow() {
  const snow = document.createElement("div");
  snow.classList.add("snow");
  snow.style.left = Math.random() * window.innerWidth + "px";
  snow.style.animationDuration = 3 + Math.random() * 3 + "s";
  snow.style.opacity = Math.random();
  document.body.appendChild(snow);

  setTimeout(() => snow.remove(), 6000);
}

setInterval(createSnow, 120);
