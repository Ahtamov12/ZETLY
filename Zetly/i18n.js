import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  EN: {
    translation: {
      about: "About",
      menu2: "Support",
      menu3: "Favorites",
      menu4: "Add",
      menu5: "Search..",
      categ1: "Electronics",
      categ2: "Home Appliances",
      categ3: "Furniture and Interior",
      categ4: "Beauty and Health",
      categ5: "Clothing and Footwear",
      categ6: "Accessories",
      categ7: "For boys",
      categ8: "Construction and Repair",
      categ9: "Plants",
      categ10: "Transport",
      categ11: "Services",
      categ12: "Real Estate",
      categ13: "Business",
      categ14: "Job",
      categ15: "Animals",
      categ16: "Goods",
      categ17: "Hobby and Sports",
      categ18: "Stationery",
      aboutus: "About us",
      aboutus1: "Effective, convenient, safe",
      aboutus2:
        "On Zetly, you can buy and sell various goods, as well as offer or order services",
      aboutus3: "Simple and understandable interface",
      aboutus4:
        "Helps buyers quickly find offers, and sellers to place ads and conclude deals",
      aboutus5: "Service capabilities",
      aboutus6:
        "You can buy clothes, sell a car or unnecessary things, rent or rent an apartment",
      aboutus7: "Our goal",
      aboutus8:
        "To create a convenient and safe environment for direct transactions between people. Zetly is transactions without intermediaries, beneficial for both parties 'win-win'. Our online platform brings buyers and suppliers together in one place, providing them with the opportunity to ask questions, get information about the product, agree on the price and conclude a safe transaction.",
      aboutus9: "Wide selection",
      aboutus10:
        "New and used goods, unique finds, service offers and promotions of various categories",
      aboutus11: "Direct transactions",
      aboutus12:
        "Processes without intermediaries, additional payments and hidden surcharges",
      aboutus13: "Convenience",
      aboutus14:
        "Quick search in the mobile application, 'smart' recommendations and improvement of ads using artificial intelligence",
      aboutus15: "Security",
      aboutus16:
        "Profile verification before posting an ad, strict control of sellers and ads",
      aboutus17: "Personal communication",
      aboutus18:
        "The ability to discuss with the transaction participant the price, payment terms, delivery methods and other details",
      aboutus19: "Simplicity",
      aboutus20:
        "A platform created by people for people - just one step from search to transaction",
      favorit: "You haven't saved anything yet",
      favorit1: "Save ads to favorites so you don't miss anything.",
      puts: "New ad",
      puts1: "Images (from 1 to 6)",
      puts2: "Drag images to change order",
      puts3: "Select files",
      puts4: "or drag them here",
      puts5: "(JPG, PNG, up to 10 MB, at least 300x300)",
      puts6: "Title",
      puts7:
        "Briefly describe the product or service (no more than 50 characters)",
      puts8: "For example: Nike sneakers size 42",
      puts9: "This field is required!",
      puts10: "Category",
      puts11: "For example: Sneakers, sports, for girls",
      puts12: "Description",
      puts13:
        "Put yourself in the place of a person who sees this ad and write a description",
      puts14: "More about the product or service",
      puts16: "Price",
      puts17: "Enter the price of the product or service",
      puts18: "For example: 1,000,000",
      puts19: "Do not use symbols when entering the price",
      puts20: "Select a region",
      puts21: "Phone",
      puts22: "Enter your phone number",
      puts23: "Phone number confirmed!",
      puts24: "Contact information",
      puts25: "Applicant",
      puts26: "Enter your name",
      puts27: "Email address",
      puts29: "Enter your email",
      puts30: "Post an Ad",

      rules: "Ad Posting Rules on Zetly Platform",
      rules1: "Tashkent, September 6, 2024",
      rules2:
        "These ad posting rules on the Zetly platform (hereinafter referred to as the 'Rules') form an integral part of the terms of use for the Zetly platform. A legally capable individual intending to post an Ad on the Zetly platform must comply with these Rules. Otherwise, the Ad may be removed by the platform Owner without explanation and without compensation for any loss to the User.",
      rules3: "Definitions and Terminology",
      rules4:
        "Category — The thematic section in which the Ad is posted (e.g., 'Vehicles' or 'Electronics'). A category may include subcategories related to the main topic.",
      rules5:
        "Account — A set of data related to a specific User, including information about the User's activities on the Zetly platform and data provided by the User.",
      rules6:
        "Buyer — A User who conducts Transactions through the functions available on the Zetly platform.",
      rules7: "Listing — The goods or services included by the User in the Ad.",
      rules8:
        "Rules — These Rules that determine the procedure for posting Ads on the Zetly platform.",
      rules9:
        "Registration — The process of creating a User Account, which includes entering the required data, accepting the Terms of Use with all appendices, and activating the Account.",
      rules10:
        "Seller — A User posting an Ad with the intent to sell goods and conduct Transactions with Buyers.",
      rules11:
        "Transaction — A verbal or written agreement related to the Listing, concluded between Users of the Zetly platform and/or Visitors and Users, as well as between the Seller and the Buyer.",
      rules12:
        "Law – For the purposes of the Rules: both the legislation and by-laws of the Republic of Uzbekistan.",
      rules13: "General Provisions",
      rules14:
        "The Rules include the terms of posting Ads on the Zetly platform as well as the procedure for filing complaints with the Owner. By posting Ads on the Zetly platform, the User confirms that they have read and agree to the Rules. Visitors may only use limited functions of the Zetly platform under the terms stated in the Rules and must comply with the Law.",
      rules15:
        "All content posted on the Zetly platform, including Ads in any format (text, images, video), is the intellectual property of Zetly, Sellers, or third parties. Any use of this content without written consent is prohibited. Aggregating and processing the data for transfer to third parties is also forbidden. Using Zetly's trademarks and graphic elements without permission is not allowed.",
      rules16:
        "The Rules do not grant Users any rights to use the Zetly trademark or any third party intellectual property unless explicitly stated. Zetly is not a party to the Transactions concluded between Users.",
      rules17: "Technical Requirements",
      rules18: "Stable internet connection via HTTPS protocol",
      rules19:
        "A current version of a web browser that supports HTML5 and CSS3 (e.g., Google Chrome, Mozilla Firefox, Opera)",
      rules20: "JavaScript and cookies enabled",
      rules21:
        "For mobile devices: apps downloaded from official stores (App Store or Google Play) with Android 5.0+ or iOS 10.0+",
      rules22: "Ad Posting Rules",
      rules23:
        "The Owner allows Users to post Ads on the Zetly platform. After filling out the relevant form and passing SMS verification, the User may post an Ad. SMS verification consists of sending a code to the User's phone number, which is then entered into the form. SMS verification may be repeated for internal security procedures.",
      rules24:
        "The Ad posted by the User on the Zetly platform will be available to all Visitors and/or Users. Along with the Ad, the User's phone number provided for contact will also be visible. By posting an Ad, the User grants a non-exclusive, territorial-unrestricted, and royalty-free license for its use on the Zetly platform, search engines (e.g., Google), and social networks (e.g., Facebook).",
      rules25:
        "The Owner is not responsible for the copying and distribution of the Ad by third parties on websites or portals not affiliated with the Zetly platform. The content of each Ad must comply with the requirements set out in clause 10.1 of the Rules and must be accurate, correct, and understandable.",
      detail: "Description",
      detail1: "Location",
      detail2: "Phone",
      detail3: "User",
      detail4: "Email",
      content: "Category",
      content1: "Location",
      content2: "View Details",
    },
  },
  RU: {
    translation: {
      about: "О нас",
      menu2: "Поддержка",
      menu3: "Избранное",
      menu4: "Добавить",
      menu5: "Поиск..",
      categ1: "Электроника",
      categ2: "Бытовая техника",
      categ3: "Мебель и интерьер",
      categ4: "Красота и здоровье",
      categ5: "Одежда и обувь",
      categ6: "Аксессуары",
      categ7: "Для мальчиков",
      categ8: "Строительство и ремонт",
      categ9: "Растения",
      categ10: "Транспорт",
      categ11: "Услуги",
      categ12: "Недвижимость",
      categ13: "Бизнес",
      categ14: "Работа",
      categ15: "Животные",
      categ16: "Товары",
      categ17: "Хобби и спорт",
      categ18: "Канцелярские товары",
      aboutus: "О нас",
      aboutus1: "Эффективно, удобно, безопасно",
      aboutus2:
        "На Zetly можно купить, продать различные товары, а также предложить или заказать услуги",
      aboutus3: "Простой и понятный интерфейс",
      aboutus4:
        "Помогает покупателям быстро находить предложения, а продавцам размещать объявления и заключать сделки",
      aboutus5: "Возможности сервиса",
      aboutus6:
        "Можно купить одежду, продать автомобиль или ненужные вещи, сдать или снять квартиру",
      aboutus7: "Наша цель",
      aboutus8:
        "Создать удобную и безопасную среду для прямых сделок между людьми. Zetly — это сделки без посредников, выгодные для обеих сторон «win-win». Наша онлайн-платформа объединяет покупателей и поставщиков в одном месте, предоставляя им возможность задавать вопросы, получать информацию о товаре, согласовывать цену и заключать безопасную сделку.",
      aboutus9: "Широкий выбор",
      aboutus10:
        "Новые и б/у товары, уникальные находки, предложения услуг и акции различных категорий",
      aboutus11: "Прямые сделки",
      aboutus12:
        "Процессы без посредников, дополнительных платежей и скрытых наценок",
      aboutus13: "Удобство",
      aboutus14:
        " Быстрый поиск в мобильном приложении, «умные» рекомендации и улучшение объявлений с помощью искусственного интеллекта",
      aboutus15: "Безопасность",
      aboutus16:
        "Проверка профиля перед размещением объявления, строгий контроль продавцов и объявлений",
      aboutus17: "Личное общение",
      aboutus18:
        "Возможность обсудить с участником сделки цену, условия оплаты, способы доставки и другие детали",
      aboutus19: "Простота",
      aboutus20:
        "Платформа, созданная людьми для людей — всего один шаг от поиска до заключения сделки",
      favorit: "Вы еще ничего не сохранили",
      favorit1:
        "Сохраняйте объявления в избранное, чтобы ничего не пропустить.",
      puts: "Новое объявление",
      puts1: "Изображения (от 1 до 6)",
      puts2: "Перетащите изображения, чтобы изменить порядок",
      puts3: "Выберите файлы",
      puts4: "или перетащите их сюда",
      puts5: "(JPG, PNG, до 10 МБ, не менее 300x300)",
      puts6: "Название",
      puts7: "Кратко опишите товар или услугу (не более 50 символов)",
      puts8: "Например: кроссовки Nike 42 размера",
      puts9: "Это поле обязательно для заполнения!",
      puts10: "Категория",
      puts11: "Например: Кроссовки, спорт, для женщин",
      puts12: "Описание",
      puts13:
        "Поставьте себя на место человека, который видит это объявление, и напишите описание",
      puts14: "Подробнее о продукте или услуге",
      puts16: "Цена",
      puts17: "Введите цену товара или услуги",
      puts18: "Например: 1 000 000",
      puts19: "Не используйте символы при вводе цены",
      puts20: "Выберите регион",
      puts21: "Телефон",
      puts22: "Введите свой номер телефона",
      puts23: "Номер телефона подтвержден!",
      puts24: "Контактная информация",
      puts24: "Контактная информация",
      puts25: "Контактное лицо",
      puts26: "Введите своё имя",
      puts27: "Электронная почта",
      puts29: "Введите свою электронную почту",
      puts30: "Разместить объявление",
      rules: "Правила размещения объявлений на платформе Zetly",
      rules1: "г. Ташкент, 6 сентября 2024 года",
      rules2:
        "Настоящие правила размещения объявлений на платформе Zetly (далее — «Правила») являются неотъемлемой частью условий использования платформы Zetly. Дееспособное физическое лицо, желающее разместить Объявление на платформе Zetly, обязано соблюдать данные Правила. В противном случае Объявление может быть удалено Владельцем платформы без объяснения причин и без возмещения ущерба Пользователю.",
      rules3: "Термины и определения",
      rules4:
        "Категория — тематический раздел, в который размещается Объявление (например, «Автомобили» или «Электроника»). Категория может содержать подкатегории, связанные с основной темой.",
      rules5:
        "Учетная запись — совокупность данных, относящихся к определенному Пользователю, включая информацию о действиях Пользователя на платформе Zetly и предоставленные Пользователем данные.",
      rules6:
        "Покупатель — Пользователь, совершающий Сделки через функционал платформы Zetly.",
      rules7:
        "Позиция — товары или услуги, указанные Пользователем в Объявлении.",
      rules8:
        "Правила — настоящие Правила, определяющие порядок размещения Объявлений на платформе Zetly.",
      rules9:
        "Регистрация — процесс создания учетной записи Пользователя, включающий ввод необходимых данных, принятие Условий использования со всеми приложениями и активацию учетной записи.",
      rules10:
        "Продавец — Пользователь, размещающий Объявление с намерением продать товар и совершить Сделку с Покупателями.",
      rules11:
        "Сделка — устная или письменная договоренность, касающаяся Позиции, заключенная между Пользователями платформы Zetly и/или Посетителями и Пользователями, а также между Продавцом и Покупателем.",
      rules12:
        "Закон – для целей Правил: как законодательные, так и подзаконные нормативные правовые акты Республики Узбекистан.",
      rules13: "Общие положения",
      rules14:
        "Правила включают условия размещения Объявлений на платформе Zetly, а также условия подачи жалоб Владельцу. Размещая Объявления на платформе Zetly, Пользователь подтверждает, что ознакомлен с Правилами и согласен с ними. Посетители могут использовать только ограниченные функции платформы Zetly в соответствии с условиями, изложенными в Правилах, и обязаны соблюдать Закон.",
      rules15:
        "Весь контент, размещенный на платформе Zetly, включая Объявления в любом формате (текст, изображение, видео), является интеллектуальной собственностью Zetly, Продавцов или третьих лиц. Любое использование этого контента без письменного разрешения запрещено. Агрегация и обработка данных для передачи третьим лицам также запрещены. Запрещено использование товарных знаков и графических элементов Zetly без разрешения.",
      rules16:
        "Правила не предоставляют Пользователям право использовать товарные знаки Zetly или иные объекты интеллектуальной собственности третьих лиц, за исключением случаев, прямо указанных в тексте. Платформа Zetly не является стороной Сделок, заключаемых между Пользователями.",
      rules17: "Технические требования",
      rules18: "Стабильное подключение к Интернету через протокол HTTPS",
      rules19:
        "Актуальная версия веб-браузера с поддержкой HTML5 и CSS3 (например, Google Chrome, Mozilla Firefox, Opera)",
      rules20: "Включенная поддержка JavaScript и cookies",
      rules21:
        "Для мобильных устройств: приложения, загруженные из официальных магазинов (App Store или Google Play) с Android 5.0+ или iOS 10.0+",
      rules22: "Правила размещения объявлений",
      rules23:
        "Владелец предоставляет Пользователю возможность размещать Объявления на платформе Zetly. После заполнения соответствующей формы и прохождения SMS-подтверждения Пользователь может разместить Объявление. SMS-подтверждение состоит из отправки кода на указанный Пользователем номер телефона, который затем вводится в форму. В целях внутренней безопасности подтверждение может быть повторено.",
      rules24:
        "Размещенное Пользователем Объявление будет доступно всем Посетителям и/или Пользователям платформы Zetly. Вместе с Объявлением будет отображаться номер телефона, указанный Пользователем для связи. Размещая Объявление, Пользователь предоставляет неисключительную, территориально неограниченную и бесплатную лицензию на его использование на платформе Zetly, а также в поисковых системах (например, Google) и социальных сетях (например, Facebook).",
      rules25:
        "Владелец не несет ответственности за копирование и распространение Объявления третьими лицами на сайтах и порталах, не связанных с платформой Zetly. Содержание каждого Объявления должно соответствовать требованиям, изложенным в пункте 10.1 Правил, и быть точным, достоверным и понятным.",
      detail: "Описание",
      detail1: "Местоположение",
      detail2: "Телефон",
      detail3: "Пользователь",
      detail4: "Электронная почта",
      content: "Категория",
      content1: "Локация",
      content2: "Подробнее",
    },
  },

  UZ: {
    translation: {
      about: "Biz haqimizda",
      menu2: "Qo'llab-quvvatlash",
      menu3: "Sevimlilar",
      menu4: "Qo'shish",
      menu5: "Qidirish..",
      categ1: "Elektronika",
      categ2: "Maishiy texnika",
      categ3: "Mebel va interyer",
      categ4: "Go'zallik va salomatlik",
      categ5: "Kiyim va poyabzallar",
      categ6: "Aksessuarlar",
      categ7: "Bollar uchun",
      categ8: "Qurilish va ta'mirlash",
      categ9: "O'simliklar",
      categ10: "Transoprt",
      categ11: "Xizmatlar",
      categ12: " Ko'chmas mulk",
      categ13: "Biznes",
      categ14: "Ish",
      categ15: "Hayvonlar",
      categ16: "Mahsulotlar",
      categ17: "Xobbi va sport",
      categ18: "Kanselyariya tovarlari",
      aboutus: "Biz haqimizda",
      aboutus1: "Unumli, qulay, xavfsiz",
      aboutus2:
        " Zetlyda turli xil tovarlarni xarid qilish, sotish hamda  xizmatlarni taklif qilish yoki buyurtma berish mumkin",
      aboutus3: "Soddа va tushunarli interfeys",
      aboutus4:
        "   Xaridorlarga takliflarni tez topishga, sotuvchilarga esa e’lon joylashtirish va bitim tuzishga yordam beradi",
      aboutus5: " Xizmat imkoniyatlari",
      aboutus6:
        " Kiyim-kechak sotib olish, avtomobil yoki keraksiz narsalarni sotish, uy-joyni ijaraga berish yoki olish, xizmat taklif etish mumkin",
      aboutus7: " Bizning maqsadimiz",

      aboutus8:
        " Insonlar o‘rtasida to‘g‘ridan-to‘g‘ri bitimlar uchun qulay va  xavfsiz muhit yaratishdir. Zetly — bu vositachilarsiz, har ikki tomon uchun ham foydali bo‘lgan «win-win» (g‘olib-g‘olib) bitimlar. Onlayn platformamiz xaridorlar va taklif qiluvchilarni bir joyda birlashtirib, ularga savollar berish, tovar haqida ma’lumot olish, narxni kelishish va xavfsiz bitim tuzish  imkoniyatini yaratadi.",
      aboutus9: "Keng tanlov",
      aboutus10:
        "Yangi va ishlatilgan tovarlar, noyob topilmalar, turli toifadagi xizmatlar va aksiya takliflari",
      aboutus11: " To‘g‘ridan-to‘g‘ri bitimlar",
      aboutus12:
        "Vositachilar qo‘shimcha to‘lovlar va yashirin ustamalarsiz jarayonlar",
      aboutus13: "Qulaylik",
      aboutus14:
        " Mobil ilovada tez qidiruv, «aqlli» tavsiyalar va sun’iy intellekt  yordamida e’lonlarni takomillashtirish",
      aboutus15: "Xavfsizlik",
      aboutus16:
        "E’lon berishdan oldin profil tekshiruvi, sotuvchilar va e’lonlarni qat’iy nazorati",
      aboutus17: "Shaxsiy muloqot",
      aboutus18:
        "Bitim ishtirokchisi bilan narx, to‘lov shartlari, yetkazib berish usullari va boshqa tafsilotlarni muhokama qilish imkoniyati",
      aboutus19: "Soddalik",
      aboutus20:
        "Insonlar tomonidan insonlar uchun yaratilgan platforma — qidiruvdan bitim tuzishgacha atigi bir qadam",
      favorit: "Siz hali hech narsani saqlamadingiz",
      favorit1:
        "E'lonlarni tanlanganlarga saqlang, shunda hech narsani o'tkazib yubormaysiz.",
      puts: "Yangi e'lon",
      puts1: "Rasmlar ( 1tadan 6tagacha)",
      puts2: "Tartibni o'zgartirish uchun rasmlarni torting",
      puts3: "Fayllarni tanlang",
      puts4: "yoki shu yerga tortib tashlang",
      puts5: "(JPG,PNG,10MB gacha, 300x300 dan kichik emas)",
      puts6: "Nomi",
      puts7:
        "Mahsulot yoki xizmatni qisqacha tavsiflang (50 belgadan oshmasin)",
      puts8: "Masalan: 42 o'lchamli Nike krossovka",
      puts9: "Ushbu maydonni to'ldirish shart!",
      puts10: "Kategoriya",
      puts11: "Masalan: Krossovka, sport, ayollar uchun",
      puts12: "Tavsif",
      puts13:
        " O'zingizni shu e'lonni ko'rayotgan odam o'rniga qo'ying va tavsif yozing",
      puts14: "Mahsulot yoki xizmat haqida batafsil",
      puts15: "Tavsif juda qisqa. Ko'proq tafsilotlarni kiriting.",
      puts16: "Narx",
      puts17: "Mahsulot yoki xizmat narxini kiriting",
      puts18: "Masalan:1 000 000",
      puts19: "Narxni kiritishda belgi qo'ymang",
      puts20: "  Hududni tanlang",
      puts20: "Tanlangan hudud: ",
      puts21: "Telefon",
      puts22: "Telefon raqamingizni kiriting",
      puts23: "Telefon raqami tasdiqlandi!",
      puts24: "Aloqa uchun ma'lumotlar",
      puts25: "Murojaat qiluvchi shaxs",
      puts26: "Ismingizni kiriting",
      puts27: " Email-manzil",
      puts29: "Emailingizni kiriting",
      puts30: "E'lonni joylashtirish",
      rules: "Zetly Platformasida E’lon Joylashtirish Qoidalari",
      rules1: "Toshkent sh. 2024 yil “06” sentyabr",
      rules2:
        "Ushbu Zetly platformasida e’lonlarni joylashtirish qoidalari (quyida “Qoidalar” deb ataladi) Zetly platform  asini ishlatish bo‘yicha foydalanish kelishuvining ajralmas qismi hisoblanadi. Zetly platformasida E’lon joylashtirmoqchi bo‘lgan muomalaga layoqatli jismoniy shaxs ushbu Qoidalarning qoidalariga rioya qilishi shart, aks holda Foydalanuvchining E’loni platforma Egasi tomonidan olib tashlanishi mumkin, bunda Foydalanuvchiga bunday olib tashlash sabablari tushuntirilmaydi va Foydalanuvchiga har qanday turdagi zarar qoplab berilmaydi.",
      rules3: "Atamalar va ta’riflar",
      rules4:
        "Toifa — E’lon joylashtiriladigan mavzu bo‘limi (masalan, “Avtomobillar” yoki “Elektronika”). Toifa asosiy mavzu bilan bog‘liq kichik toifalardan iborat bo‘lishi mumkin.",
      rules5:
        "Hisob yozuvi — muayyan Foydalanuvchiga tegishli ma’lumotlar to‘plami, u Foydalanuvchining Zetly platformasidagi harakatlari to‘g‘risidagi ma’lumotlardan, shuningdek Foydalanuvchi tomonidan taqdim etilgan ma’lumotlardan iborat.",
      rules6:
        "Xaridor — Zetly platformasidagi funksional orqali Bitimlarni amalga oshiruvchi Foydalanuvchi.",
      rules7:
        "Pozitsiya — Foydalanuvchi E’longa kiritayotgan tovarlar yoki xizmatlar.",
      rules8:
        "Qoidalar — Zetly platformasida E’lonlarni joylashtirish tartibini belgilovchi ushbu Qoidalar.",
      rules9:
        "Ro‘yxatdan o‘tish — Foydalanuvchining Hisob yozuvini yaratish jarayoni, u kerakli ma’lumotlarni kiritishdan, Foydalanish kelishuvini uning barcha ilovalari bilan qabul qilishdan va Hisob yozuvini faollashtirishdan iborat.",
      rules10:
        "Sotuvchi — u yoki bu tovarni sotish niyati bilan E’lonni joylashtirayotgan va Xaridorlar bilan Bitimlarni amalga oshiruvchi Foydalanuvchi.",
      rules11:
        "Bitim — Zetly platformasining Foydalanuvchilari o‘rtasida va/yoki Tashrif buyuruvchi va Foydalanuvchi o‘rtasida, shuningdek Sotuvchi va Xaridor o‘rtasida Pozitsiyaga taalluqli bo‘lgan og‘zaki yoki yozma kelishuv.",
      rules12:
        "Qonun – Qoidalar maqsadlari uchun: O‘zbekiston Respublikasining ham qonunchilik, ham qonunosti me’yoriy-huquqiy hujjatlari.",
      rules13: " Umumiy qoidalar",
      rules14:
        " Qoidalar tarkibida Zetly platformasida E’lonlarni joylashtirish shartlari, shuningdek Egaga shikoyat qilish shartlari mavjud. Zetly platformasida E’lonlarni joylashtirish orqali Foydalanuvchi Qoidalar bilan tanishganligini va ularga rozi ekanligini tasdiqlaydi. Tashrifbuyuruvchilar faqat Zetly platformasining cheklangan funksiyalaridan  Qoidalarda bayon qilingan shartlar asosida foydalanishlari mumkin, bunda ular Qonunga rioya qilishlari shart.",
      rules15:
        "Zetly platformasida joylashtirilgan barcha kontent, shu jumladan har qanday formatdagi E’lonlar (matn, tasvir, video) Zetly, Sotuvchilar yoki uchinchi shaxslarning intellektual mulki hisoblanadi. Ushbu kontentdan yozma roziligisiz har qanday foydalanish taqiqlanadi. Ma’lumotlarni uchinchi shaxslarga o‘tkazish uchun ularni agregatsiyalash va qayta ishlash ham taqiqlanadi. Zetly'ning roziligisiz platformaning firmali belgilari va grafik elementlaridan foydalanish ham taqiqlanadi.",
      rules16:
        " Qoidalar Foydalanuvchilarga Zetly savdo belgisi yoki savdo belgilaridan, shuningdek uchinchi shaxslarning har qanday boshqa intellektual mulklaridan foydalanish huquqini bermaydi, matnda aniq ko‘rsatilgan hollar bundan mustasno. Zetly platformasi Foydalanuvchilar o‘rtasida tuziladigan Bitimlarning tomoni bo‘lib hisoblanmaydi.",
      rules17: " Texnik talablar",
      rules18: "HTTPS protokoli orqali Internetga barqaror ulanish",
      rules19:
        " HTML5 va CSS3 qo‘llab-quvvatlash bilan veb-brauzerning dolzarb versiyasi (masalan, Google Chrome, Mozilla Firefox, Opera)",
      rules20: "JavaScript va cookies fayllarni yoqilgan qo‘llab-quvvatlash",
      rules21:
        " Mobil qurilmalari uchun: rasmiy do‘konlardan (App Store yoki GooglePlay) yuklab olingan ilovalar bilan Android 5.0+ yoki iOS 10.0+",
      rules22: "E’lonlarni joylashtirish qoidalari",
      rules23:
        "Ega Foydalanuvchiga Zetly platformasida E’lonlarni joylashtirishga imkon beradi. Tegishli shaklni to‘ldirgandan va SMS-verifikatsiyadan o‘tgandan so‘ng Foydalanuvchi E’lon joylashtirishi mumkin. SMS-verifikatsiya tekshirish kodini Foydalanuvchi tomonidan ko‘rsatilgan telefon raqamiga yuborishdan iborat bo‘lib, u keyinchalik shaklga kiritiladi. SMS-verifikatsiya ichki xavfsizlik tartib-taomillari munosabati bilan takrorlanishi mumkin.",
      rules24:
        "   Zetly platformasida Foydalanuvchi tomonidan joylashtirilgan E’lon uning barcha Tashrif buyuruvchilari va/yoki Foydalanuvchilari uchun mavjud. E’lon bilan bir qatorda, Foydalanuvchi u bilan bog‘lanish uchun ko‘rsatgan telefon raqami ham mavjud bo‘ladi. E’lon joylashtirilgan paytda Foydalanuvchi e’lonni Zetly platformasida, shuningdek qidiruv tizimlari (masalan, Google) va ijtimoiy tarmoqlar (masalan, Facebook) kabi internetning istalgan joyida aks etish uchun foydalanish uchun mutlaqo bo‘lmagan, hududiy jihatdan cheklanmagan va bepul litsenziyani taqdim etadi.",
      rules25:
        " Ega Zetly platformasi bilan bog‘liq bo‘lmagan veb-saytlar va portallarda uchinchi shaxslar tomonidan E’lonni nusxalash va tarqatish uchun javobgar bo‘lmaydi. Har bir E’lonning mazmuni Qoidalarning 10.1-bandida bayon qilingan talablarga javob berishi, to‘g‘ri, aniq va tushunarli bo‘lishi kerak.",
      detail: "Tavsif",
      detail1: "Joylashuv:",
      detail2: "Telefon:",
      detail3: "Foydalanuvchi:",
      detail4: "Email:",
      content: "Kategoriya:",
      content1: "Lokatsiya:",
      content2: "Batafsil ko'rish",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "UZ",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
