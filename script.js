// メニュー配列
const menuItems = [
  {
    id: 1,
    name: "醤油ラーメン",
    description: "コクのある醤油スープと自家製麺。",
    price: 800,
    img: "images/shoyu-ramen.jpg"
  },
  {
    id: 2,
    name: "味噌ラーメン",
    description: "濃厚味噌スープに野菜たっぷり。",
    price: 850,
    img: "images/miso-ramen.jpg"
  },
  {
    id: 3,
    name: "塩ラーメン",
    description: "あっさり塩味で最後まで飲み干せる。",
    price: 780,
    img: "images/shio-ramen.jpg"
  },
  {
    id: 4,
    name: "辛味噌ラーメン",
    description: "ピリ辛でやみつきの味。",
    price: 900,
    img: "images/kara-miso.jpg"
  }
];

// メニューを動的生成
function generateMenu() {
  const menuContainer = document.querySelector(".menu-list");
  if (!menuContainer) return;

  menuContainer.innerHTML = "";

  menuItems.forEach(item => {
    const article = document.createElement("article");
    article.className = "menu-item";

    article.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <h4>${item.name}</h4>
      <p>${item.description}</p>
      <p class="price">${item.price}円</p>
      <button class="order-btn" data-id="${item.id}">注文する</button>
    `;

    menuContainer.appendChild(article);
  });
}

// 注文ボタン
function setupOrderButtons() {
  const menuContainer = document.querySelector(".menu-list");
  if (!menuContainer) return;

  menuContainer.addEventListener("click", e => {
    if (e.target.classList.contains("order-btn")) {
      const id = e.target.dataset.id;
      const menuItem = menuItems.find(item => item.id == id);
      if (menuItem) {
        alert(`${menuItem.name}を注文しました！`);
        console.log(`注文: ${menuItem.name} (ID: ${id})`);
      }
    }
  });
}

// お問い合わせフォームの送信
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if(name && email && message){
      console.log("お問い合わせ内容:", {name, email, message});
      alert("お問い合わせありがとうございます。");
      form.reset();
    } else {
      alert("全ての項目を入力してください。");
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  generateMenu();
  setupOrderButtons();
  setupContactForm();
});
