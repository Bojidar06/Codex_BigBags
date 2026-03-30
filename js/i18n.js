const STORAGE_KEY = "bigbags-language";
const SUPPORTED = ["bg", "en", "ru"];
const DEFAULT_LANG = "bg";

const translations = {
  bg: {
    lang: { bg: "Български", en: "English", ru: "Русский" },
    nav: {
      home: "Начало",
      shop: "Магазин",
      suitcases: "Куфари",
      backpacks: "Раници",
      accessories: "Аксесоари",
      about: "За нас",
      contact: "Контакти",
      location: "Локация",
      cart: "Количка",
      openCart: "Отвори количка",
      checkout: "Поръчай"
    },
    promo: {
      sale: "Разпродажба за {month}: до 30% отстъпка за избрани куфари, раници и калъфи."
    },
    dropdown: {
      allSuitcases: "Всички куфари",
      cabin20: "20 инча (кабинен)",
      medium24: "24 инча (среден)",
      large28: "28 инча (голям)",
      businessSuitcases: "Бизнес куфари",
      allBackpacks: "Всички раници",
      mensBackpacks: "Мъжки раници",
      kidsBackpacks: "Детски раници",
      smallBackpacks: "Малки раници",
      mediumBackpacks: "Средни раници",
      largeBackpacks: "Големи раници",
      wallets: "Портфейли",
      covers: "Калъфи за куфари",
      travelBags: "Пътни чанти",
      onSale: "Намалени"
    },
    month: {
      January: "януари",
      February: "февруари",
      March: "март",
      April: "април",
      May: "май",
      June: "юни",
      July: "юли",
      August: "август",
      September: "септември",
      October: "октомври",
      November: "ноември",
      December: "декември"
    },
    home: {
      title: "Пътувай по-добре с новата колекция на Big Bags",
      copy:
        "Премиум куфари, раници и пътни аксесоари от Бургас. Създадени за движение, стил и модерни пътувания.",
      shopCollection: "Купи сега",
      whyBigBags: "Защо Big Bags",
      stats24h: "Бърза обработка на поръчките",
      statsWarranty: "Гаранция за избрани куфари",
      statsShipping: "За поръчки над 180 лв",
      statsStore: "Пробвай продуктите на място",
      featuredTitle: "Избрани продукти",
      featuredSub: "Най-търсените модели от нашата колекция.",
      seeAll: "Виж всички",
      footer: "Big Bags Бургас | Премиум куфари и пътни аксесоари"
    },
    shop: {
      title: "Колекция",
      sub: "Куфари, чанти, портфейли, раници и аксесоари.",
      searchLabel: "Търси продукти",
      searchPlaceholder: "Търси по име или характеристика",
      categoryLabel: "Категория",
      segmentLabel: "Тип",
      sizeLabel: "Размер",
      noProductsTitle: "Няма намерени продукти",
      noProductsText: "Опитай с друг филтър или ключова дума.",
      footer: "Нуждаеш се от съвет? Свържи се с Big Bags Бургас."
    },
    product: {
      notFoundTitle: "Продуктът не е намерен",
      notFoundText: "Върни се към магазина, за да разгледаш всички продукти.",
      goShop: "Към магазина",
      frontView: "Предна визия",
      backView: "Задна визия",
      keepShopping: "Продължи пазаруването",
      addToCart: "Добави",
      related: "Свързани продукти",
      saleSave: "Промоция: спестяваш {percent}% този месец.",
      footer: "Big Bags подбрана екипировка за всяко пътуване."
    },
    cart: {
      title: "Твоята количка",
      summary: "Обобщение",
      subtotal: "Междинна сума",
      shipping: "Доставка",
      total: "Общо",
      free: "Безплатна",
      proceed: "Към поръчка",
      continueShopping: "Продължи пазаруването",
      emptyTitle: "Количката е празна",
      emptyText: "Добави продукти от магазина, за да продължиш.",
      browse: "Разгледай продукти",
      qty: "Количество",
      each: "за брой",
      remove: "Премахни"
    },
    checkout: {
      title: "Поръчка",
      flow: "Наложен платеж / потвърждение по телефон.",
      fullName: "Име и фамилия",
      email: "Имейл",
      phone: "Телефон",
      address: "Адрес",
      city: "Град",
      zip: "Пощенски код",
      notes: "Бележки (по избор)",
      placeOrder: "Завърши поръчката",
      review: "Преглед",
      total: "Общо",
      agree: "С натискане на бутона се съгласяваш с потвърждение от Big Bags Бургас.",
      emptyCart: "Количката е празна.",
      fillRequired: "Моля, попълни всички задължителни полета.",
      invalidEmail: "Моля, въведи валиден имейл адрес."
    },
    order: {
      missingTitle: "Няма данни за поръчка",
      missingText: "Не успяхме да намерим последната поръчка в този браузър.",
      continueShopping: "Продължи пазаруването",
      thankYou: "Благодарим ти, че пазарува от {store}",
      success: "Поръчка <strong>{id}</strong> е приета успешно.",
      email: "Имейл за потвърждение: <strong>{email}</strong>",
      total: "Обща сума при доставка: <strong>{total}</strong>",
      support: "Поддръжка и връщания: {address}",
      shopMore: "Още покупки",
      home: "Начало"
    },
    about: {
      title: "За Big Bags",
      p1:
        "Big Bags е магазин в Бургас за куфари и пътни аксесоари, насочен към надеждни и качествени продукти.",
      p2:
        "Подбираме куфари, раници, пътни чанти, портфейли и защитни калъфи с ясна цел: да пътуваш уверено и стилно.",
      c1t: "Качество",
      c1d: "Продукти, избрани за издръжливост и практичност.",
      c2t: "Експертна помощ",
      c2d: "Полезни препоръки от екипа ни.",
      c3t: "Локален магазин",
      c3d: "Посети ни в Бургас и тествай моделите на място."
    },
    contact: {
      title: "Контакт с Big Bags",
      desc: "За поръчки, въпроси и доставка използвай контактите по-долу.",
      phone: "Телефон",
      email: "Имейл",
      address: "Адрес",
      hours: "Работно време",
      hoursVal: "Понеделник - Събота, 10:00 - 19:00",
      quick: "Бързо съобщение",
      name: "Име",
      message: "Съобщение",
      send: "Изпрати",
      sent: "Съобщението е изпратено. Ще се свържем с теб скоро."
    },
    location: {
      title: "Посети ни в Бургас",
      desc: "Лесен достъп в центъра на града, с удобен паркинг и транспорт.",
      storeDetails: "Детайли за магазина"
    },
    common: {
      addedToCart: "Добавено в количката",
      yourCartEmpty: "Количката е празна.",
      language: "Език",
      categoryMeta: "{category} | {segment} | {size}",
      view: "Виж",
      add: "Добави",
      all: "Всички",
      lineQty: "{qty} x {price}"
    },
    category: {
      all: "Всички",
      suitcases: "Куфари",
      backpacks: "Раници",
      travelBags: "Пътни чанти",
      wallets: "Портфейли",
      covers: "Калъфи за куфари"
    },
    segment: {
      all: "Всички",
      men: "Мъже",
      women: "Жени",
      children: "Деца",
      business: "Бизнес",
      outdoor: "Outdoor",
      unisex: "Унисекс"
    },
    size: {
      all: "Всички",
      s: "Малък",
      m: "Среден",
      l: "Голям",
      "20": "20 инча",
      "24": "24 инча",
      "28": "28 инча",
      "32l": "32L",
      "45l": "45L",
      oneSize: "Универсален"
    }
  },
  en: {
    lang: { bg: "Bulgarian", en: "English", ru: "Russian" },
    nav: {
      home: "Home",
      shop: "Shop",
      suitcases: "Suitcases",
      backpacks: "Backpacks",
      accessories: "Accessories",
      about: "About",
      contact: "Contact",
      location: "Location",
      cart: "Cart",
      openCart: "Open Cart",
      checkout: "Checkout"
    },
    promo: {
      sale: "{month} Sale: up to 30% off selected suitcases, backpacks and covers."
    },
    month: {
      January: "January",
      February: "February",
      March: "March",
      April: "April",
      May: "May",
      June: "June",
      July: "July",
      August: "August",
      September: "September",
      October: "October",
      November: "November",
      December: "December"
    },
    dropdown: {
      allSuitcases: "All Suitcases",
      cabin20: "20 inch Cabin",
      medium24: "24 inch Medium",
      large28: "28 inch Large",
      businessSuitcases: "Business Suitcases",
      allBackpacks: "All Backpacks",
      mensBackpacks: "Men's Backpacks",
      kidsBackpacks: "Children's Backpacks",
      smallBackpacks: "Small Backpacks",
      mediumBackpacks: "Medium Backpacks",
      largeBackpacks: "Large Backpacks",
      wallets: "Wallets",
      covers: "Suitcase Covers",
      travelBags: "Travel Bags",
      onSale: "On Sale"
    },
    home: {
      title: "Travel Better with the New Big Bags Collection",
      copy:
        "Premium luggage, backpacks and travel accessories from Burgas. Built for movement, style and modern trips.",
      shopCollection: "Shop Collection",
      whyBigBags: "Why Big Bags",
      stats24h: "Fast order processing",
      statsWarranty: "Warranty on selected suitcases",
      statsShipping: "For orders above 180 BGN",
      statsStore: "Try products in person",
      featuredTitle: "Featured Products",
      featuredSub: "Bestsellers selected from our top travel essentials.",
      seeAll: "See All",
      footer: "Big Bags Burgas | Premium luggage and travel accessories"
    },
    shop: {
      title: "Shop Collection",
      sub: "Suitcases, bags, wallets, backpacks and accessories.",
      searchLabel: "Search products",
      searchPlaceholder: "Search by name or feature",
      categoryLabel: "Category",
      segmentLabel: "Segment",
      sizeLabel: "Size",
      noProductsTitle: "No products found",
      noProductsText: "Try another filter or search phrase.",
      footer: "Need help choosing? Contact Big Bags Burgas support."
    },
    product: {
      notFoundTitle: "Product not found",
      notFoundText: "Return to the shop page to browse all items.",
      goShop: "Go to shop",
      frontView: "Front View",
      backView: "Back View",
      keepShopping: "Keep Shopping",
      addToCart: "Add to Cart",
      related: "Related Products",
      saleSave: "Sale: save {percent}% this month.",
      footer: "Big Bags curated travel gear for every route."
    },
    cart: {
      title: "Your Cart",
      summary: "Order Summary",
      subtotal: "Subtotal",
      shipping: "Shipping",
      total: "Total",
      free: "Free",
      proceed: "Proceed to Checkout",
      continueShopping: "Continue Shopping",
      emptyTitle: "Your cart is empty",
      emptyText: "Add products from the shop to continue.",
      browse: "Browse Products",
      qty: "Quantity",
      each: "each",
      remove: "Remove"
    },
    checkout: {
      title: "Checkout",
      flow: "Cash on delivery / contact confirmation flow.",
      fullName: "Full name",
      email: "Email",
      phone: "Phone",
      address: "Address",
      city: "City",
      zip: "Postal code",
      notes: "Delivery notes (optional)",
      placeOrder: "Place Order",
      review: "Order Review",
      total: "Total",
      agree: "By placing an order you agree to contact confirmation from Big Bags Burgas.",
      emptyCart: "Your cart is empty.",
      fillRequired: "Please fill in all required fields.",
      invalidEmail: "Please enter a valid email address."
    },
    order: {
      missingTitle: "Order Details Unavailable",
      missingText: "We could not find your recent order in this browser session.",
      continueShopping: "Continue Shopping",
      thankYou: "Thank you for shopping with {store}",
      success: "Your order <strong>{id}</strong> has been placed successfully.",
      email: "Confirmation email: <strong>{email}</strong>",
      total: "Total paid on delivery: <strong>{total}</strong>",
      support: "Pickup/returns support: {address}",
      shopMore: "Shop More",
      home: "Home"
    },
    about: {
      title: "About Big Bags",
      p1:
        "Big Bags is a Burgas-based luggage and travel accessories store focused on reliable, high-quality products.",
      p2:
        "We curate suitcases, backpacks, travel bags, wallet collections and protective covers to help you move with confidence and style.",
      c1t: "Quality First",
      c1d: "Products chosen for durability and performance.",
      c2t: "Expert Support",
      c2d: "Get practical recommendations from our team.",
      c3t: "Local Store",
      c3d: "Visit us in Burgas to test and compare models."
    },
    contact: {
      title: "Contact Big Bags",
      desc: "For orders, product questions or delivery support, use the details below.",
      phone: "Phone",
      email: "Email",
      address: "Address",
      hours: "Working Hours",
      hoursVal: "Monday - Saturday, 10:00 - 19:00",
      quick: "Quick Message",
      name: "Name",
      message: "Message",
      send: "Send Message",
      sent: "Message sent. We will contact you shortly."
    },
    location: {
      title: "Visit Our Store in Burgas",
      desc: "Easy to reach in the city center with nearby parking and public transport access.",
      storeDetails: "Store Details"
    },
    common: {
      addedToCart: "Added to cart",
      yourCartEmpty: "Your cart is empty.",
      language: "Language",
      categoryMeta: "{category} | {segment} | {size}",
      view: "View",
      add: "Add",
      all: "All",
      lineQty: "{qty} x {price}"
    },
    category: {
      all: "All",
      suitcases: "Suitcases",
      backpacks: "Backpacks",
      travelBags: "Travel Bags",
      wallets: "Wallets",
      covers: "Suitcase Covers"
    },
    segment: {
      all: "All",
      men: "Men",
      women: "Women",
      children: "Children",
      business: "Business",
      outdoor: "Outdoor",
      unisex: "Unisex"
    },
    size: {
      all: "All",
      s: "Small",
      m: "Medium",
      l: "Large",
      "20": "20 inch",
      "24": "24 inch",
      "28": "28 inch",
      "32l": "32L",
      "45l": "45L",
      oneSize: "One Size"
    }
  },
  ru: {
    lang: { bg: "Болгарский", en: "Английский", ru: "Русский" },
    nav: {
      home: "Главная",
      shop: "Магазин",
      suitcases: "Чемоданы",
      backpacks: "Рюкзаки",
      accessories: "Аксессуары",
      about: "О нас",
      contact: "Контакты",
      location: "Локация",
      cart: "Корзина",
      openCart: "Открыть корзину",
      checkout: "Оформить"
    },
    promo: {
      sale: "Распродажа в {month}: до 30% скидки на выбранные чемоданы, рюкзаки и чехлы."
    },
    month: {
      January: "январе",
      February: "феврале",
      March: "марте",
      April: "апреле",
      May: "мае",
      June: "июне",
      July: "июле",
      August: "августе",
      September: "сентябре",
      October: "октябре",
      November: "ноябре",
      December: "декабре"
    },
    dropdown: {
      allSuitcases: "Все чемоданы",
      cabin20: "20 дюймов (ручная кладь)",
      medium24: "24 дюйма (средний)",
      large28: "28 дюймов (большой)",
      businessSuitcases: "Бизнес чемоданы",
      allBackpacks: "Все рюкзаки",
      mensBackpacks: "Мужские рюкзаки",
      kidsBackpacks: "Детские рюкзаки",
      smallBackpacks: "Маленькие рюкзаки",
      mediumBackpacks: "Средние рюкзаки",
      largeBackpacks: "Большие рюкзаки",
      wallets: "Кошельки",
      covers: "Чехлы для чемоданов",
      travelBags: "Дорожные сумки",
      onSale: "Скидки"
    },
    home: {
      title: "Путешествуйте лучше с новой коллекцией Big Bags",
      copy:
        "Премиальные чемоданы, рюкзаки и дорожные аксессуары из Бургаса. Созданы для движения, стиля и современных поездок.",
      shopCollection: "Купить коллекцию",
      whyBigBags: "Почему Big Bags",
      stats24h: "Быстрая обработка заказов",
      statsWarranty: "Гарантия на выбранные чемоданы",
      statsShipping: "Для заказов свыше 180 BGN",
      statsStore: "Примерьте товары в магазине",
      featuredTitle: "Популярные товары",
      featuredSub: "Хиты продаж из нашей коллекции.",
      seeAll: "Смотреть все",
      footer: "Big Bags Бургас | Премиальные чемоданы и аксессуары"
    },
    shop: {
      title: "Каталог",
      sub: "Чемоданы, сумки, кошельки, рюкзаки и аксессуары.",
      searchLabel: "Поиск товаров",
      searchPlaceholder: "Поиск по названию или характеристике",
      categoryLabel: "Категория",
      segmentLabel: "Сегмент",
      sizeLabel: "Размер",
      noProductsTitle: "Товары не найдены",
      noProductsText: "Попробуйте другой фильтр или поиск.",
      footer: "Нужна помощь с выбором? Свяжитесь с Big Bags Burgas."
    },
    product: {
      notFoundTitle: "Товар не найден",
      notFoundText: "Вернитесь в каталог, чтобы посмотреть все товары.",
      goShop: "В каталог",
      frontView: "Вид спереди",
      backView: "Вид сзади",
      keepShopping: "Продолжить покупки",
      addToCart: "Добавить в корзину",
      related: "Похожие товары",
      saleSave: "Скидка: экономия {percent}% в этом месяце.",
      footer: "Big Bags - подборка для любых поездок."
    },
    cart: {
      title: "Ваша корзина",
      summary: "Сводка заказа",
      subtotal: "Промежуточный итог",
      shipping: "Доставка",
      total: "Итого",
      free: "Бесплатно",
      proceed: "Перейти к оформлению",
      continueShopping: "Продолжить покупки",
      emptyTitle: "Корзина пуста",
      emptyText: "Добавьте товары из каталога, чтобы продолжить.",
      browse: "Перейти в каталог",
      qty: "Количество",
      each: "за шт.",
      remove: "Удалить"
    },
    checkout: {
      title: "Оформление заказа",
      flow: "Оплата при получении / подтверждение по телефону.",
      fullName: "Имя и фамилия",
      email: "Email",
      phone: "Телефон",
      address: "Адрес",
      city: "Город",
      zip: "Почтовый индекс",
      notes: "Комментарий к доставке (необязательно)",
      placeOrder: "Оформить заказ",
      review: "Проверка заказа",
      total: "Итого",
      agree: "Оформляя заказ, вы соглашаетесь на подтверждение от Big Bags Burgas.",
      emptyCart: "Корзина пуста.",
      fillRequired: "Пожалуйста, заполните все обязательные поля.",
      invalidEmail: "Пожалуйста, введите корректный email."
    },
    order: {
      missingTitle: "Данные заказа недоступны",
      missingText: "Мы не нашли недавний заказ в этом браузере.",
      continueShopping: "Продолжить покупки",
      thankYou: "Спасибо за покупку в {store}",
      success: "Ваш заказ <strong>{id}</strong> успешно оформлен.",
      email: "Email для подтверждения: <strong>{email}</strong>",
      total: "Сумма при получении: <strong>{total}</strong>",
      support: "Поддержка и возвраты: {address}",
      shopMore: "Купить еще",
      home: "Главная"
    },
    about: {
      title: "О Big Bags",
      p1:
        "Big Bags - магазин чемоданов и дорожных аксессуаров в Бургасе с фокусом на надежность и качество.",
      p2:
        "Мы подбираем чемоданы, рюкзаки, дорожные сумки, кошельки и защитные чехлы, чтобы вы путешествовали уверенно и стильно.",
      c1t: "Качество прежде всего",
      c1d: "Товары, выбранные за долговечность и удобство.",
      c2t: "Экспертная помощь",
      c2d: "Практичные рекомендации от нашей команды.",
      c3t: "Локальный магазин",
      c3d: "Посетите нас в Бургасе и сравните модели лично."
    },
    contact: {
      title: "Контакты Big Bags",
      desc: "Для заказов, вопросов и доставки используйте контакты ниже.",
      phone: "Телефон",
      email: "Email",
      address: "Адрес",
      hours: "Рабочее время",
      hoursVal: "Понедельник - Суббота, 10:00 - 19:00",
      quick: "Быстрое сообщение",
      name: "Имя",
      message: "Сообщение",
      send: "Отправить",
      sent: "Сообщение отправлено. Мы свяжемся с вами в ближайшее время."
    },
    location: {
      title: "Посетите наш магазин в Бургасе",
      desc: "Удобное расположение в центре города, рядом парковка и транспорт.",
      storeDetails: "Данные магазина"
    },
    common: {
      addedToCart: "Добавлено в корзину",
      yourCartEmpty: "Корзина пуста.",
      language: "Язык",
      categoryMeta: "{category} | {segment} | {size}",
      view: "Смотреть",
      add: "Добавить",
      all: "Все",
      lineQty: "{qty} x {price}"
    },
    category: {
      all: "Все",
      suitcases: "Чемоданы",
      backpacks: "Рюкзаки",
      travelBags: "Дорожные сумки",
      wallets: "Кошельки",
      covers: "Чехлы для чемоданов"
    },
    segment: {
      all: "Все",
      men: "Мужчины",
      women: "Женщины",
      children: "Дети",
      business: "Бизнес",
      outdoor: "Outdoor",
      unisex: "Унисекс"
    },
    size: {
      all: "Все",
      s: "Малый",
      m: "Средний",
      l: "Большой",
      "20": "20 дюймов",
      "24": "24 дюйма",
      "28": "28 дюймов",
      "32l": "32L",
      "45l": "45L",
      oneSize: "Универсальный"
    }
  }
};

let currentLanguage = DEFAULT_LANG;

const byPath = (obj, path) =>
  path.split(".").reduce((acc, key) => (acc && key in acc ? acc[key] : undefined), obj);

const format = (text, vars = {}) =>
  String(text).replace(/\{(\w+)\}/g, (_, key) => (vars[key] == null ? `{${key}}` : vars[key]));

export const getLanguage = () => currentLanguage;

export const initLanguage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  currentLanguage = SUPPORTED.includes(stored) ? stored : DEFAULT_LANG;
  document.documentElement.lang = currentLanguage;
};

export const setLanguage = (lang) => {
  if (!SUPPORTED.includes(lang)) return;
  currentLanguage = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
};

export const t = (key, vars = {}) => {
  const direct = byPath(translations[currentLanguage], key);
  const fallbackBg = byPath(translations.bg, key);
  const fallbackEn = byPath(translations.en, key);
  const value = direct ?? fallbackBg ?? fallbackEn ?? key;
  return format(value, vars);
};

export const applyTranslations = (root = document) => {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });

  root.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });

  root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
};
