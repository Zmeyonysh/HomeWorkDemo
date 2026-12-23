export default function initOffers() {
  const offersSection = document.querySelector(".offers");
  if (!offersSection) return;

  // === ОБЩИЕ ПЕРЕМЕННЫЕ И ФУНКЦИЯ ДЛЯ ТАБОВ ===
  // Объявляем их в самом верху, чтобы они были доступны и для тегов, и для сортировки
  const tabPanels = offersSection.querySelectorAll(".offers__tab-panel");
  const optionBtns = offersSection.querySelectorAll(".offers__options-btn");

  const showPanel = (panelId) => {
    tabPanels.forEach((panel) => {
      panel.classList.remove("offers__tab-panel--active");
      if (panel.dataset.panel === panelId) {
        panel.classList.add("offers__tab-panel--active");

        // Находим слайдер внутри открытой панели и сбрасываем его на 1-й слайд (индекс 0)
        const sliderEl = panel.querySelector(".offers__slider");
        if (sliderEl && sliderEl.swiper) {
          sliderEl.swiper.slideTo(0, 0);
        }
      }
    });
  };

  // === 1. ИНИЦИАЛИЗАЦИЯ СЛАЙДЕРОВ В КАЖДОЙ ПАНЕЛИ ТАБОВ ===
  tabPanels.forEach((panel) => {
    const sliderEl = panel.querySelector(".offers__slider");
    const nextBtn = panel.querySelector(".offers__nav-btn--next");
    const prevBtn = panel.querySelector(".offers__nav-btn--prev");
    const paginationEl = panel.querySelector(".offers__nav-pagination");

    if (sliderEl) {
      new Swiper(sliderEl, {
        slidesPerView: 1,
        spaceBetween: 82,
        observer: true,
        observeParents: true,

        navigation: {
          nextEl: nextBtn,
          prevEl: prevBtn,
        },
        pagination: {
          el: paginationEl,
          type: "fraction",
          renderFraction: function (currentClass, totalClass) {
            return `<span class="${currentClass}"></span> из <span class="${totalClass}"></span>`;
          },
        },
      });
    }
  });

  // === 2. СЧЕТЧИКИ (- 1 +) В КАРТОЧКАХ ===
  offersSection.addEventListener("click", (event) => {
    const counterBtn = event.target.closest(".offers__card-counter-btn");
    if (!counterBtn) return;

    const counterWrap = counterBtn.closest(".offers__card-counter");
    const countEl = counterWrap.querySelector(".offers__card-count");
    const minusBtn = counterWrap.querySelector(".offers__card-counter-btn--minus");

    let currentCount = Number(countEl.textContent);

    if (counterBtn.classList.contains("offers__card-counter-btn--plus")) {
      currentCount++;
    } else if (counterBtn.classList.contains("offers__card-counter-btn--minus") && currentCount > 1) {
      currentCount--;
    }

    countEl.textContent = currentCount;
    minusBtn.disabled = currentCount <= 1;
  });

  // === 3. КНОПКА "ПОКАЗАТЬ ЕЩЕ" ===
  const moreBtn = offersSection.querySelector(".offers__more-btn");
  const hiddenOptions = offersSection.querySelectorAll(".options-item--hide");

  if (moreBtn && hiddenOptions.length > 0) {
    let isExpanded = false;

    moreBtn.addEventListener("click", () => {
      isExpanded = !isExpanded;

      if (isExpanded) {
        hiddenOptions.forEach((item) => {
          item.classList.remove("options-item--hide");
        });
      } else {
        hiddenOptions.forEach((item) => {
          item.classList.add("options-item--fading");
        });

        setTimeout(() => {
          hiddenOptions.forEach((item) => {
            item.classList.remove("options-item--fading");
            item.classList.add("options-item--hide");
          });
        }, 250);
      }

      moreBtn.style.opacity = "0";
      setTimeout(() => {
        moreBtn.textContent = isExpanded ? "Скрыть" : "Показать еще";
        moreBtn.style.opacity = "1";
      }, 150);
    });
  }

  // === 4. ВЫПАДАЮЩИЙ СПИСОК СОРТИРОВКИ ===
  const select = offersSection.querySelector(".offers__select");

  if (select) {
    const selectHeader = select.querySelector(".offers__select-header");
    const selectCurrent = select.querySelector(".offers__select-current");
    const selectBtns = select.querySelectorAll(".offers__select-btn");

    selectHeader.addEventListener("click", () => {
      select.classList.toggle("offers__select--open");
    });

    selectBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectBtns.forEach((item) => item.classList.remove("offers__select-btn--active"));
        btn.classList.add("offers__select-btn--active");

        selectCurrent.textContent = btn.querySelector("span").textContent;
        select.classList.remove("offers__select--open");

        const targetSort = btn.dataset.sort;
        if (targetSort) {
          optionBtns.forEach((item) => item.classList.remove("offers__options-btn--active"));
          showPanel(targetSort);
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (!select.contains(event.target)) {
        select.classList.remove("offers__select--open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        select.classList.remove("offers__select--open");
      }
    });
  }

  // === 5. ПЕРЕКЛЮЧЕНИЕ И СБРОС ФИЛЬТРОВ-ТЕГОВ ===
  optionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.tab;
      if (!targetTab) return;

      const isAlreadyActive = btn.classList.contains("offers__options-btn--active");

      optionBtns.forEach((item) => item.classList.remove("offers__options-btn--active"));

      if (isAlreadyActive) {
        showPanel("all");
      } else {
        btn.classList.add("offers__options-btn--active");
        showPanel(targetTab);
      }
    });
  });
}