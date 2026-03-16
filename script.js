document.addEventListener("DOMContentLoaded", function () {
  // Мобильное меню
  const toggleBtn = document.querySelector(".header__toggle");
  const nav = document.querySelector(".header__nav");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", function () {
      this.classList.toggle("header__toggle--active");
      nav.classList.toggle("header__nav--active");
    });

    // Закрытие меню при клике на ссылку
    nav.querySelectorAll(".nav__link").forEach((link) => {
      link.addEventListener("click", function () {
        toggleBtn.classList.remove("header__toggle--active");
        nav.classList.remove("header__nav--active");
      });
    });

    // Закрытие меню при клике вне его
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleBtn.classList.remove("header__toggle--active");
        nav.classList.remove("header__nav--active");
      }
    });
  }

  // Горизонтальная прокрутка товаров
  const wrappers = document.querySelectorAll(".products-grid-wrapper");

  wrappers.forEach((wrapper) => {
    const scrollContainer = wrapper.querySelector(".products-grid");
    const leftBtn = wrapper.querySelector(".scroll-btn--left");
    const rightBtn = wrapper.querySelector(".scroll-btn--right");
    const cardWidth =
      scrollContainer.querySelector(".product-card").offsetWidth;
    const gap = parseInt(getComputedStyle(scrollContainer).gap) || 0;
    const scrollAmount = cardWidth + gap;

    leftBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
    });

    rightBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    });

    // Показываем/скрываем кнопки в зависимости от позиции скролла
    const updateButtons = () => {
      const maxScroll =
        scrollContainer.scrollWidth - scrollContainer.clientWidth;

      if (scrollContainer.scrollLeft <= 0) {
        leftBtn.style.opacity = "0.5";
        leftBtn.style.pointerEvents = "none";
      } else {
        leftBtn.style.opacity = "1";
        leftBtn.style.pointerEvents = "auto";
      }

      if (scrollContainer.scrollLeft >= maxScroll - 1) {
        rightBtn.style.opacity = "0.5";
        rightBtn.style.pointerEvents = "none";
      } else {
        rightBtn.style.opacity = "1";
        rightBtn.style.pointerEvents = "auto";
      }
    };

    scrollContainer.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);

    // Инициализация
    updateButtons();
  });

  // Управление количеством товара
  document.querySelectorAll(".quantity-control").forEach((control) => {
    const minusBtn = control.querySelector(".quantity-btn--minus");
    const plusBtn = control.querySelector(".quantity-btn--plus");
    const input = control.querySelector(".quantity-input");
    const card = control.closest(".product-card");
    const priceElement = card.querySelector(".product-card__price");
    const basePrice = parseInt(priceElement.textContent.replace(/\D/g, ""));

    const updatePrice = () => {
      const quantity = parseInt(input.value) || 1;
      const total = basePrice * quantity;
      priceElement.textContent = total.toLocaleString("ru-RU") + " ₽";
    };

    minusBtn.addEventListener("click", () => {
      const value = parseInt(input.value) || 1;
      if (value > 1) {
        input.value = value - 1;
        updatePrice();
      }
    });

    plusBtn.addEventListener("click", () => {
      const value = parseInt(input.value) || 1;
      if (value < 99) {
        input.value = value + 1;
        updatePrice();
      }
    });

    input.addEventListener("change", () => {
      let value = parseInt(input.value) || 1;
      if (value < 1) value = 1;
      if (value > 99) value = 99;
      input.value = value;
      updatePrice();
    });
  });

  // Кнопка "Выбрать" - отправка заказа в Telegram
  document.querySelectorAll(".btn-select").forEach((btn) => {
    btn.addEventListener("click", function () {
      const card = this.closest(".product-card");
      const title = card
        .querySelector(".product-card__title")
        .textContent.trim();
      const quantity = parseInt(card.querySelector(".quantity-input").value);
      const totalPrice = card
        .querySelector(".product-card__price")
        .textContent.trim();
      const basePrice = parseInt(totalPrice.replace(/\D/g, "")) / quantity;
      const basePriceFormatted = basePrice.toLocaleString("ru-RU") + " ₽";

      const message =
        `🍫 Новый заказ ChocoBloom\n\n` +
        `📦 Товар: ${title}\n` +
        `💰 Цена за шт: ${basePriceFormatted}\n` +
        `🔢 Количество: ${quantity} шт.\n` +
        `💵 Итого: ${totalPrice}`;

      // Замените на ваши данные
      const BOT_TOKEN = "YOUR_BOT_TOKEN";
      const CHAT_ID = "YOUR_CHAT_ID";

      if (BOT_TOKEN === "YOUR_BOT_TOKEN" || CHAT_ID === "YOUR_CHAT_ID") {
        alert("Настройте Telegram бота!\n\n" + message);
        return;
      }

      const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "HTML",
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.ok) {
            alert(
              "✅ Заказ успешно оформлен!\nМы свяжемся с вами в ближайшее время.",
            );
          } else {
            alert("❌ Ошибка при отправке заказа. Попробуйте позже.");
          }
        })
        .catch((error) => {
          console.error("Error:", error);
          alert("❌ Ошибка соединения. Проверьте интернет.");
        });
    });
  });
});
