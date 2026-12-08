'use strict';
// =====================================================================================
// DEMO CONTACT: the one place that decides where «Получить демо» requests go.
// The landing page had no contact details, so these are empty. Fill in at least one
// before publishing; an empty value hides that channel. build.py warns while all are empty.
const DEMO_CONTACT = {
  telegram: '', // Telegram username without @
  whatsapp: '', // international number, digits only, e.g. 992 + the number
  email: ''     // e-mail address
};
// =====================================================================================

const RELEASE_API = 'https://api.github.com/repos/alisherrik/Sellary/releases/latest';
const langCode = document.documentElement.dataset.lang || 'en';
const useComma = langCode === 'ru' || langCode === 'tj';

const I18N = {
  en: {
    online: 'Online',
    offline: 'No internet',
    items: n => n + (n === 1 ? ' item' : ' items'),
    emptyCart: 'Tap a product on the left',
    payBtn: 'Complete sale',
    addFirst: 'Add a product',
    statusReady: 'Sales, stock and money update together.',
    statusAdded: name => 'Added: ' + name,
    statusSoldOnline: sum => 'Sold for ' + sum + ' TJS · stock and cash updated.',
    statusOfflineMode: 'Offline mode: sales will save on this device.',
    statusSoldOffline: (num, sum) => 'Receipt #' + num + ' (' + sum + ' TJS) saved offline.',
    statusSynced: n => 'Connection back · sent ' + n + ' saved receipt(s).',
    products: ['Fresh milk 1 L', 'Rice 1 kg', 'Cooking oil 1 L', 'Fresh bread', 'Eggs 6 pcs', 'Green tea'],
    example: 'Example',
    jobs: {
      sale: {
        title: 'Fast selling at the counter',
        text: 'Find items by barcode or name. Take cash, card, mobile payment or split one receipt across several ways.',
        list: ['Sell by piece, weight or pack', 'Combine cash, card and debt in one receipt', 'Easy returns and receipt history'],
        tableTitle: 'One receipt — split payment',
        cols: ['Payment', 'Amount', 'State'],
        rows: [['Cash', '26.00 TJS', 'Paid', true], ['Card', '20.00 TJS', 'Paid', true], ['On credit (debt)', '4.00 TJS', 'Recorded', false]]
      },
      stock: {
        title: 'Always know what is left in stock',
        text: 'Every sale deducts stock right away. You see what is running low and how much each batch really cost.',
        list: ['Clear stock left for every product', 'Simple stock counts without stopping work', 'Separate write-offs for spoiled goods'],
        tableTitle: 'Current stock on shelves',
        cols: ['Product', 'Left', 'State'],
        rows: [['Fresh milk 1 L', '36 pcs', 'Enough', true], ['Basmati rice', '48 kg', 'Enough', true], ['Green tea', '4 packs', 'Running low', false]]
      },
      buy: {
        title: 'Deliveries and suppliers in order',
        text: 'Record what arrived from each supplier and at what price, so your real profit is calculated honestly.',
        list: ['List of suppliers and purchase orders', 'Receive goods at actual purchase price', 'Compare how supplier prices change'],
        tableTitle: 'Recent deliveries',
        cols: ['Order', 'Supplier', 'State'],
        rows: [['Order #81', 'Local dairy', 'Received', true], ['Order #82', 'Grocery depot', 'Received', true], ['Order #83', 'Tea supplier', 'On the way', false]]
      },
      debt: {
        title: 'Customer debts (nasiya) without notebooks',
        text: 'No more lost paper notes. See who owes how much, when they bought, and which payments reduced their debt.',
        list: ['Clear balance for every regular customer', 'Accept full or partial debt repayments', 'Works even when internet is down'],
        tableTitle: 'Customer debt book',
        cols: ['Customer', 'Remaining debt', 'Last action'],
        rows: [['Akmal R.', '120.00 TJS', 'Paid 50 TJS', true], ['Dilnoza S.', '45.00 TJS', 'Bought today', false], ['Farhod K.', '0.00 TJS', 'Settled', true]]
      },
      money: {
        title: 'Clear money and real daily profit',
        text: 'See how much cash is in the drawer, how much is on cards, and what your clean profit is after costs.',
        list: ['Cash shift count at opening and closing', 'Separate view for cash drawer and bank/cards', 'True profit: sales minus purchase cost'],
        tableTitle: 'End of the day summary',
        cols: ['Line', 'How it counts', 'Amount'],
        rows: [['Clean sales', 'Receipts minus returns', '1 200.00 TJS', true], ['Cost of goods', 'Real purchase cost', '860.00 TJS', true], ['Your profit', 'Sales minus cost', '340.00 TJS', true]]
      }
    },
    extraReg: n => '+' + n + ' extra',
    planMonthly: 'Monthly license',
    planOnce: 'One-time purchase',
    prefill: (plan, regs, mode) => 'Plan: ' + plan + ' · Registers: ' + regs + ' · ' + mode,
    verSize: (v, s) => 'Version ' + v + ' · ' + s + ' MB',
    noAsset: 'Opens the official GitHub release page',
    errName: 'Please enter your name.',
    errPhone: 'Please enter a valid phone number (at least 7 digits).',
    msgHello: 'Hello! I would like a free demo of Sellary.',
    msgName: 'Name',
    msgShop: 'Shop type',
    msgPhone: 'Phone',
    msgPlan: 'Selected plan',
    msgNote: 'Note',
    msgSubject: 'Sellary demo request',
    email: 'Email',
    readyTitle: 'Your request is ready',
    sendTap: 'Send in one tap:',
    copyHint: 'Copy this message and send it to us:',
    copyBtn: 'Copy text',
    copied: 'Copied ✓'
  },

  ru: {
    online: 'Есть интернет',
    offline: 'Нет интернета',
    items: n => n + ' ' + ({ one: 'товар', few: 'товара', many: 'товаров', other: 'товара' }[new Intl.PluralRules('ru').select(n)]),
    emptyCart: 'Нажмите на товар слева',
    payBtn: 'Продать',
    addFirst: 'Добавьте товар',
    statusReady: 'Продажи, склад и деньги обновляются сразу.',
    statusAdded: name => 'Добавлено: ' + name,
    statusSoldOnline: sum => 'Продано на ' + sum + ' TJS · остаток и касса обновлены.',
    statusOfflineMode: 'Интернета нет: чеки сохраняются на самом устройстве.',
    statusSoldOffline: (num, sum) => 'Чек №' + num + ' (' + sum + ' TJS) сохранён без интернета.',
    statusSynced: n => 'Связь вернулась · отправлено чеков: ' + n + '.',
    products: ['Молоко 1 л', 'Рис 1 кг', 'Масло 1 л', 'Свежий хлеб', 'Яйца 6 шт.', 'Зелёный чай'],
    example: 'Пример',
    jobs: {
      sale: {
        title: 'Быстрая продажа без очередей',
        text: 'Ищите товар сканером или по названию. Принимайте наличные, карту или делите оплату одного чека.',
        list: ['Продажа штучно, на вес и упаковками', 'Наличные, карта и «в долг» в одном чеке', 'История чеков и понятные возвраты'],
        tableTitle: 'Один чек — три способа оплаты',
        cols: ['Оплата', 'Сумма', 'Статус'],
        rows: [['Наличные', '26,00 TJS', 'Принято', true], ['Карта', '20,00 TJS', 'Принято', true], ['В долг (насия)', '4,00 TJS', 'Записано', false]]
      },
      stock: {
        title: 'Всегда видно, сколько товара осталось',
        text: 'Каждая продажа сразу списывает товар. Вы заранее видите, что заканчивается на полках.',
        list: ['Точный остаток по каждому товару', 'Простая ревизия (инвентаризация)', 'Отдельное списание порчи и брака'],
        tableTitle: 'Остатки на полках',
        cols: ['Товар', 'Остаток', 'Статус'],
        rows: [['Молоко 1 л', '36 шт.', 'В наличии', true], ['Рис басмати', '48 кг', 'В наличии', true], ['Зелёный чай', '4 уп.', 'Мало', false]]
      },
      buy: {
        title: 'Порядок в поставках и закупках',
        text: 'Записывайте приход товара от поставщиков по реальной закупочной цене, чтобы точно знать свою прибыль.',
        list: ['База поставщиков и заказы', 'Приёмка товара по закупочной цене', 'Видно, как менялись цены закупа'],
        tableTitle: 'Последние поставки',
        cols: ['Документ', 'Поставщик', 'Статус'],
        rows: [['Заказ №81', 'Молочный цех', 'Принято', true], ['Заказ №82', 'Оптовая база', 'Принято', true], ['Заказ №83', 'Поставщик чая', 'В пути', false]]
      },
      debt: {
        title: 'Долги клиентов (насия) без тетрадок',
        text: 'Больше никаких потерянных записей. Видно, кто сколько должен, что брал и сколько уже вернул.',
        list: ['Понятный баланс по каждому покупателю', 'Приём полной или частичной оплаты долга', 'Работает на кассе даже без интернета'],
        tableTitle: 'Книга долгов',
        cols: ['Покупатель', 'Остаток долга', 'Последняя запись'],
        rows: [['Акмал Р.', '120,00 TJS', 'Внёс 50 TJS', true], ['Дилноза С.', '45,00 TJS', 'Покупка сегодня', false], ['Фарход К.', '0,00 TJS', 'Закрыт', true]]
      },
      money: {
        title: 'Деньги в кассе и честная прибыль',
        text: 'Видно, сколько наличных в ящике, сколько пришло на карты и сколько магазин реально заработал за день.',
        list: ['Пересчёт наличных при открытии и закрытии смены', 'Отдельный учёт кассы, карт и переводов', 'Чистая прибыль: выручка минус закупка'],
        tableTitle: 'Итог рабочего дня',
        cols: ['Показатель', 'Как считается', 'Сумма'],
        rows: [['Выручка', 'Продажи минус возвраты', '1 200,00 TJS', true], ['Себестоимость', 'Цена закупа товаров', '860,00 TJS', true], ['Ваша прибыль', 'Выручка минус закуп', '340,00 TJS', true]]
      }
    },
    extraReg: n => '+' + n + ' доп.',
    planMonthly: 'С абонплатой',
    planOnce: 'Покупка навсегда',
    prefill: (plan, regs, mode) => 'Тариф: ' + plan + ' · Касс: ' + regs + ' · ' + mode,
    verSize: (v, s) => 'Версия ' + v + ' · ' + s + ' МБ',
    noAsset: 'Откроется страница выпусков на GitHub',
    errName: 'Пожалуйста, напишите ваше имя.',
    errPhone: 'Укажите номер телефона (не меньше 7 цифр).',
    msgHello: 'Здравствуйте! Хочу получить демо Sellary.',
    msgName: 'Имя',
    msgShop: 'Магазин',
    msgPhone: 'Телефон',
    msgPlan: 'Выбранный тариф',
    msgNote: 'Комментарий',
    msgSubject: 'Заявка на демо Sellary',
    email: 'Почта',
    readyTitle: 'Заявка готова',
    sendTap: 'Отправьте в одно нажатие:',
    copyHint: 'Скопируйте текст и отправьте нам:',
    copyBtn: 'Скопировать текст',
    copied: 'Скопировано ✓'
  },

  uz: {
    online: 'Internet bor',
    offline: 'Internet yo‘q',
    items: n => n + ' ta tovar',
    emptyCart: 'Chapdagi tovar ustiga bosing',
    payBtn: 'Sotish',
    addFirst: 'Tovar tanlang',
    statusReady: 'Sotuv, ombor va pul bir vaqtda yangilanadi.',
    statusAdded: name => 'Qo‘shildi: ' + name,
    statusSoldOnline: sum => sum + ' TJS ga sotildi · ombor va kassa yangilandi.',
    statusOfflineMode: 'Internet yo‘q: cheklar qurilmaning o‘zida saqlanadi.',
    statusSoldOffline: (num, sum) => 'Chek #' + num + ' (' + sum + ' TJS) internetsiz saqlandi.',
    statusSynced: n => 'Internet tiklandi · ' + n + ' ta chek serverga yuborildi.',
    products: ['Sut 1 l', 'Guruch 1 kg', 'Yog‘ 1 l', 'Issiq non', 'Tuxum 6 dona', 'Ko‘k choy'],
    example: 'Misol',
    jobs: {
      sale: {
        title: 'Kassada tez va oson sotuv',
        text: 'Tovarni shtrix-kod skaneri yoki nomi bilan toping. Naqd, karta yoki bitta chekda aralash to‘lov qabul qiling.',
        list: ['Donalab, kilolab yoki qadoqlab sotish', 'Naqd, karta va nasiyani bitta chekda birlashtirish', 'Cheklar tarixi va oson qaytarish (vozvrat)'],
        tableTitle: 'Bitta xarid — uch xil to‘lov',
        cols: ['To‘lov turi', 'Summa', 'Holati'],
        rows: [['Naqd pul', '26.00 TJS', 'To‘landi', true], ['Karta orqali', '20.00 TJS', 'To‘landi', true], ['Nasiyaga', '4.00 TJS', 'Yozib qo‘yildi', false]]
      },
      stock: {
        title: 'Omborda nima qolgani doim ko‘rinib turadi',
        text: 'Har bir sotuvdan keyin tovar qoldig‘i darhol kamayadi. Qaysi tovar tugayotganini oldindan bilasiz.',
        list: ['Har bir tovarning aniq qoldig‘i', 'Savdoni to‘xtatmasdan oson reviziya qilish', 'Yaroqsiz tovarlarni alohida hisobdan chiqarish'],
        tableTitle: 'Rastadagi tovar qoldig‘i',
        cols: ['Tovar', 'Qoldiq', 'Holati'],
        rows: [['Sut 1 l', '36 dona', 'Yetarli', true], ['Guruch', '48 kg', 'Yetarli', true], ['Ko‘k choy', '4 qadoq', 'Kam qoldi', false]]
      },
      buy: {
        title: 'Ta’minotchilar va kelgan yuklar tartibda',
        text: 'Kimdan qancha yuk va qanday narxda kelganini yozib boring — shunda haqiqiy foydangiz aniq chiqadi.',
        list: ['Ta’minotchilar ro‘yxati va buyurtmalar', 'Tovarni o‘z kelish narxida qabul qilish', 'Xarid narxlari o‘zgarishini solishtirish'],
        tableTitle: 'Oxirgi kelgan yuklar',
        cols: ['Hujjat', 'Ta’minotchi', 'Holati'],
        rows: [['Buyurtma #81', 'Sut sexi', 'Qabul qilindi', true], ['Buyurtma #82', 'Ulgurji ombor', 'Qabul qilindi', true], ['Buyurtma #83', 'Choy yetkazuvchi', 'Yo‘lda', false]]
      },
      debt: {
        title: 'Mijozlar nasiyasi — daftarlarsiz',
        text: 'Endi qog‘oz daftar yo‘qolib qolmaydi. Kim qancha qarzdor, qachon olgan va qancha to‘lagani aniq turadi.',
        list: ['Har bir doimiy mijoz bo‘yicha aniq qarz hisobi', 'Qarzni to‘liq yoki bo‘lib-bo‘lib qabul qilish', 'Internet yo‘q paytda ham kassada ishlaydi'],
        tableTitle: 'Nasiya daftari',
        cols: ['Mijoz', 'Qolgan qarz', 'Oxirgi amal'],
        rows: [['Akmal R.', '120.00 TJS', '50 TJS to‘ladi', true], ['Dilnoza S.', '45.00 TJS', 'Bugun oldi', false], ['Farhod K.', '0.00 TJS', 'Yopildi', true]]
      },
      money: {
        title: 'Kassadagi pul va sof foyda hisobi',
        text: 'Tortmada qancha naqd pul bor, kartaga qancha tushdi va kun oxirida qancha sof foyda qolganini ko‘rasiz.',
        list: ['Smena ochilganda va yopilganda naqd pul sanog‘i', 'Naqd kassa va bank/kartalar alohida ko‘rinadi', 'Sof foyda: sotuvdan tan narx ayrilgan holda'],
        tableTitle: 'Kunlik yakun',
        cols: ['Ko‘rsatkich', 'Qanday hisoblanadi', 'Summa'],
        rows: [['Sof tushum', 'Sotuv minus qaytarishlar', '1 200.00 TJS', true], ['Tovar tan narxi', 'Haqiqiy kelish narxi', '860.00 TJS', true], ['Sizning foydangiz', 'Tushum minus tan narx', '340.00 TJS', true]]
      }
    },
    extraReg: n => '+' + n + ' qo‘shimcha',
    planMonthly: 'Oylik to‘lov bilan',
    planOnce: 'Bir marta sotib olish',
    prefill: (plan, regs, mode) => 'Tarif: ' + plan + ' · Kassalar: ' + regs + ' · ' + mode,
    verSize: (v, s) => 'Versiya ' + v + ' · ' + s + ' MB',
    noAsset: 'GitHub’dagi rasmiy yuklash sahifasi ochiladi',
    errName: 'Iltimos, ismingizni yozing.',
    errPhone: 'Telefon raqamingizni kiriting (kamida 7 ta raqam).',
    msgHello: 'Assalomu alaykum! Sellary dasturi bo‘yicha bepul demo olmoqchiman.',
    msgName: 'Ism',
    msgShop: 'Do‘kon turi',
    msgPhone: 'Telefon',
    msgPlan: 'Tanlangan tarif',
    msgNote: 'Izoh',
    msgSubject: 'Sellary demo so‘rovi',
    email: 'Email',
    readyTitle: 'So‘rovingiz tayyor',
    sendTap: 'Bir bosishda yuboring:',
    copyHint: 'Matndan nusxa olib bizga yuboring:',
    copyBtn: 'Matndan nusxa olish',
    copied: 'Nusxa olindi ✓'
  },

  tj: {
    online: 'Интернет ҳаст',
    offline: 'Интернет нест',
    items: n => n + ' мол',
    emptyCart: 'Ба моли тарафи чап пахш кунед',
    payBtn: 'Фурӯхтан',
    addFirst: 'Молро интихоб кунед',
    statusReady: 'Фурӯш, анбор ва пул якҷоя нав мешаванд.',
    statusAdded: name => 'Илова шуд: ' + name,
    statusSoldOnline: sum => 'Ба маблағи ' + sum + ' TJS фурӯхта шуд · анбор ва касса нав шуд.',
    statusOfflineMode: 'Интернет нест: чекҳо дар худи дастгоҳ нигоҳ дошта мешаванд.',
    statusSoldOffline: (num, sum) => 'Чеки №' + num + ' (' + sum + ' TJS) бе интернет сабт шуд.',
    statusSynced: n => 'Интернет пайваст шуд · ' + n + ' чек ба сервер рафт.',
    products: ['Шир 1 л', 'Биринҷ 1 кг', 'Равған 1 л', 'Нони гарм', 'Тухм 6 дона', 'Чойи кабуд'],
    example: 'Мисол',
    jobs: {
      sale: {
        title: 'Фурӯши тез ва осон дар касса',
        text: 'Молро бо сканери штрих-код ё номаш ёбед. Пули нақд, корт ё пардохти омехтаро дар як чек қабул кунед.',
        list: ['Фурӯш бо дона, кило ё қуттӣ', 'Нақд, корт ва насия дар як чек', 'Таърихи чекҳо ва баргардонидани осон'],
        tableTitle: 'Як харид — се намуди пардохт',
        cols: ['Пардохт', 'Маблағ', 'Ҳолат'],
        rows: [['Пули нақд', '26,00 TJS', 'Қабул шуд', true], ['Корт', '20,00 TJS', 'Қабул шуд', true], ['Ба насия', '4,00 TJS', 'Сабт шуд', false]]
      },
      stock: {
        title: 'Ҳамеша маълум аст, ки дар анбор чӣ мондааст',
        text: 'Ҳар як фурӯш боқимондаи молро дарҳол кам мекунад. Пешакӣ мебинед, ки кадом мол тамом шуда истодааст.',
        list: ['Боқимондаи дақиқ барои ҳар як мол', 'Ревизияи осон бе боздоштани савдо', 'Аз ҳисоб баровардани моли вайроншуда'],
        tableTitle: 'Боқимонда дар рафҳо',
        cols: ['Мол', 'Боқимонда', 'Ҳолат'],
        rows: [['Шир 1 л', '36 дона', 'Кифоя', true], ['Биринҷ', '48 кг', 'Кифоя', true], ['Чойи кабуд', '4 қуттӣ', 'Кам монд', false]]
      },
      buy: {
        title: 'Тартиб дар борқабулкунӣ ва таъминкунандагон',
        text: 'Аз кӣ ва бо кадом нарх омадани борро сабт кунед, то фоидаи ҳақиқии мағоза дуруст ҳисоб шавад.',
        list: ['Рӯйхати таъминкунандагон ва фармоишҳо', 'Қабули бор бо нархи аслии харид', 'Муқоисаи тағйири нархҳои харид'],
        tableTitle: 'Борҳои охирин',
        cols: ['Ҳуҷҷат', 'Таъминкунанда', 'Ҳолат'],
        rows: [['Фармоиши №81', 'Корхонаи шир', 'Қабул шуд', true], ['Фармоиши №82', 'Анбори яклухт', 'Қабул шуд', true], ['Фармоиши №83', 'Таъминкунандаи чой', 'Дар роҳ', false]]
      },
      debt: {
        title: 'Қарзи мизоҷон (насия) — бе дафтарча',
        text: 'Дигар дафтарчаҳои коғазӣ гум намешаванд. Кӣ чанд сомонӣ қарздор аст ва кай пардохт кард — ҳамааш аён аст.',
        list: ['Ҳисоби дақиқи қарз барои ҳар харидор', 'Қабули пурра ё қисман баргардонидани қарз', 'Дар касса ҳатто бе интернет кор мекунад'],
        tableTitle: 'Дафтари насия',
        cols: ['Харидор', 'Боқимондаи қарз', 'Амали охирин'],
        rows: [['Акмал Р.', '120,00 TJS', '50 TJS супорид', true], ['Дилноза С.', '45,00 TJS', 'Харид имрӯз', false], ['Фарҳод К.', '0,00 TJS', 'Пардохт шуд', true]]
      },
      money: {
        title: 'Пули касса ва фоидаи софи рӯзона',
        text: 'Бубинед, ки дар касса чанд сомонӣ нақд ҳаст, ба кортҳо чӣ қадар гузашт ва фоидаи софи шумо чанд аст.',
        list: ['Ҳисоби пули нақд дар аввал ва охири баст (смена)', 'Назорати алоҳидаи касса ва суратҳисобҳо', 'Фоидаи соф: фурӯш тарҳи арзиши харид'],
        tableTitle: 'Натиҷаи рӯз',
        cols: ['Нишондиҳанда', 'Чӣ гуна ҳисоб мешавад', 'Маблағ'],
        rows: [['Фурӯши соф', 'Чекҳо тарҳи баргардониш', '1 200,00 TJS', true], ['Арзиши аслӣ', 'Нархи хариди молҳо', '860,00 TJS', true], ['Фоидаи шумо', 'Фурӯш тарҳи харид', '340,00 TJS', true]]
      }
    },
    extraReg: n => '+' + n + ' иловагӣ',
    planMonthly: 'Бо пардохти моҳона',
    planOnce: 'Хариди яквақта',
    prefill: (plan, regs, mode) => 'Тарофа: ' + plan + ' · Кассаҳо: ' + regs + ' · ' + mode,
    verSize: (v, s) => 'Версияи ' + v + ' · ' + s + ' МБ',
    noAsset: 'Саҳифаи расмии GitHub кушода мешавад',
    errName: 'Лутфан номи худро нависед.',
    errPhone: 'Рақами телефонро пурра ворид кунед (на камтар аз 7 рақам).',
    msgHello: 'Ассалому алайкум! Мехоҳам намоиши ройгони (демо) Sellary-ро гирам.',
    msgName: 'Ном',
    msgShop: 'Намуди мағоза',
    msgPhone: 'Телефон',
    msgPlan: 'Тарофаи интихобшуда',
    msgNote: 'Эзоҳ',
    msgSubject: 'Дархости демои Sellary',
    email: 'Почта',
    readyTitle: 'Дархости шумо омода шуд',
    sendTap: 'Бо як пахш фиристед:',
    copyHint: 'Матнро нусхабардорӣ карда ба мо фиристед:',
    copyBtn: 'Нусхабардории матн',
    copied: 'Нусха гирифта шуд ✓'
  }
};

const L = I18N[langCode] || I18N.en;
const money = cents => (cents / 100).toFixed(2).replace('.', useComma ? ',' : '.');
const fmtInt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';

// --- 1. Language <select> Switcher ---------------------------------------------------
const langSelect = document.getElementById('lang-select');
if (langSelect) {
  langSelect.addEventListener('change', () => {
    if (langSelect.value) location.href = langSelect.value;
  });
}

// --- 2. Theme Switch (Light Default / Dark Optional) ---------------------------------
function applyTheme(mode) {
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('sellary-ui-theme', next); } catch (e) { /* ignore */ }
}
try {
  const saved = localStorage.getItem('sellary-ui-theme');
  applyTheme(saved === 'dark' ? 'dark' : 'light');
} catch (e) {
  applyTheme('light');
}
document.getElementById('theme-btn')?.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

// --- 3. Mobile Menu ------------------------------------------------------------------
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
if (menuBtn && navLinks) {
  const closeNav = () => {
    menuBtn.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
  };
  menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open));
    navLinks.classList.toggle('open', open);
  });
  navLinks.addEventListener('click', e => { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
  document.addEventListener('click', e => { if (!e.target.closest('.header')) closeNav(); });
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// --- 4. Home Page: Compact Kassa Preview ---------------------------------------------
const posGrid = document.getElementById('pos-grid');
const posLines = document.getElementById('pos-lines');
if (posGrid && posLines) {
  const productArt = [
    '<path d="m22 13 8-8h20l8 8v59H22Z" fill="#f5f8ff" stroke="#abbcd4" stroke-width="2"/><path d="M22 32h36v24H22Z" fill="#2563eb"/>',
    '<path d="M20 11h40l-3 13 5 46H18l5-46Z" fill="#f0e5ce" stroke="#b9ab8e" stroke-width="2"/><rect x="26" y="30" width="28" height="22" rx="3" fill="#657b57"/>',
    '<path d="M33 5h14v12l7 10v45H26V27l7-10Z" fill="#eddda6" stroke="#b2a073" stroke-width="2"/><rect x="27" y="37" width="26" height="19" fill="#f8f6ee"/>',
    '<path d="M13 44c0-15 12-25 27-25s27 10 27 25v15H13Z" fill="#d9b586" stroke="#af8c5d" stroke-width="2"/>',
    '<path d="m13 32 6-10h42l6 10-4 29H17Z" fill="#d4c5ab" stroke="#b2a28b" stroke-width="2"/><ellipse cx="29" cy="33" rx="8" ry="11" fill="#fff7eb"/><ellipse cx="51" cy="33" rx="8" ry="11" fill="#fff7eb"/>',
    '<rect x="20" y="12" width="40" height="58" rx="3" fill="#3d6757"/><rect x="26" y="25" width="28" height="28" rx="2" fill="#f1e9d9"/>'
  ];
  const prices = [1200, 2800, 3800, 1000, 1800, 2400];
  const cart = new Map([[0, 1], [1, 1], [3, 1]]);
  let offline = false;
  let queued = 0;
  let recNo = 1042;

  const netPill = document.getElementById('net-pill');
  const netLabel = document.getElementById('net-label');
  const posStatus = document.getElementById('pos-status');
  const posStatusText = document.getElementById('pos-status-text');
  const posPayBtn = document.getElementById('pos-pay');
  const posTotalEl = document.getElementById('pos-total');
  const posCountEl = document.getElementById('pos-count');

  const setStatus = (msg, isQueued) => {
    if (posStatusText) posStatusText.textContent = msg;
    if (posStatus) posStatus.classList.toggle('is-queued', Boolean(isQueued));
  };

  const renderPos = () => {
    posGrid.innerHTML = L.products.map((name, idx) => {
      const q = cart.get(idx) || 0;
      return '<button type="button" class="pos-item" data-add="' + idx + '">'
        + (q ? '<span class="pos-badge">' + q + '</span>' : '')
        + '<span class="pos-pic"><svg viewBox="0 0 80 80" aria-hidden="true">' + productArt[idx] + '</svg></span>'
        + '<span class="pos-meta"><span class="pos-name">' + name + '</span><span class="pos-price">' + money(prices[idx]) + ' TJS</span></span>'
        + '</button>';
    }).join('');

    let total = 0, count = 0;
    const entries = Array.from(cart.entries());
    if (!entries.length) {
      posLines.innerHTML = '<div class="pos-empty">' + L.emptyCart + '</div>';
    } else {
      posLines.innerHTML = entries.map(([id, q]) => {
        total += prices[id] * q;
        count += q;
        return '<div class="pos-line">'
          + '<div class="pos-line-name"><span>' + L.products[id] + '</span><small>' + q + ' × ' + money(prices[id]) + '</small></div>'
          + '<div class="pos-line-amt"><strong>' + money(prices[id] * q) + '</strong><button type="button" class="pos-minus" data-minus="' + id + '" aria-label="−">−</button></div>'
          + '</div>';
      }).join('');
    }
    if (posCountEl) posCountEl.textContent = L.items(count);
    if (posTotalEl) posTotalEl.textContent = money(total);
    if (posPayBtn) {
      posPayBtn.disabled = count === 0;
      posPayBtn.textContent = count ? L.payBtn : L.addFirst;
    }
    return total;
  };

  posGrid.addEventListener('click', e => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const id = Number(btn.dataset.add);
    cart.set(id, (cart.get(id) || 0) + 1);
    renderPos();
    setStatus(L.statusAdded(L.products[id]), offline);
  });

  posLines.addEventListener('click', e => {
    const btn = e.target.closest('[data-minus]');
    if (!btn) return;
    const id = Number(btn.dataset.minus);
    const cur = cart.get(id) || 0;
    if (cur <= 1) cart.delete(id);
    else cart.set(id, cur - 1);
    renderPos();
  });

  if (netPill) {
    netPill.addEventListener('click', () => {
      offline = !offline;
      netPill.classList.toggle('is-offline', offline);
      if (netLabel) netLabel.textContent = offline ? L.offline : L.online;
      if (offline) {
        setStatus(L.statusOfflineMode, true);
      } else if (queued > 0) {
        const sent = queued;
        queued = 0;
        setStatus(L.statusSynced(sent), false);
      } else {
        setStatus(L.statusReady, false);
      }
    });
  }

  if (posPayBtn) {
    posPayBtn.addEventListener('click', () => {
      const sum = renderPos();
      if (!cart.size) return;
      cart.clear();
      recNo += 1;
      renderPos();
      if (offline) {
        queued += 1;
        setStatus(L.statusSoldOffline(recNo, money(sum)), true);
      } else {
        setStatus(L.statusSoldOnline(money(sum)), false);
      }
    });
  }

  renderPos();
}

// --- 5. Home Page: 5 Shop Jobs Tabs --------------------------------------------------
const jobPanel = document.getElementById('job-panel');
const jobTabs = document.querySelectorAll('[data-job-tab]');
if (jobPanel && jobTabs.length) {
  const selectJob = key => {
    const j = L.jobs[key];
    if (!j) return;
    jobTabs.forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.jobTab === key));
    });
    jobPanel.innerHTML = '<div class="tab-copy">'
      + '<h3>' + j.title + '</h3>'
      + '<p>' + j.text + '</p>'
      + '<ul class="simple-list">' + j.list.map(x => '<li>' + x + '</li>').join('') + '</ul>'
      + '</div>'
      + '<div class="mini-table-card">'
      + '<div class="mini-table-head"><strong>' + j.tableTitle + '</strong><span>' + L.example + '</span></div>'
      + '<table class="mini-table"><thead><tr>' + j.cols.map(c => '<th scope="col">' + c + '</th>').join('') + '</tr></thead><tbody>'
      + j.rows.map(r => '<tr><td>' + r[0] + '</td><td><strong>' + r[1] + '</strong></td><td><span class="' + (r[3] ? 'pill-ok' : 'pill-wait') + '">' + r[2] + '</span></td></tr>').join('')
      + '</tbody></table></div>';
  };
  jobTabs.forEach(btn => btn.addEventListener('click', () => selectJob(btn.dataset.jobTab)));
  selectJob('sale');
}

// --- 6. Pricing Page: Mode Switch & Register Stepper ---------------------------------
let currentRegs = 1;
let currentPayMode = 'all';

const regValEl = document.getElementById('reg-val');
if (regValEl) {
  const PLANS = {
    start: { inc: 1, mo: 100, once: 5000 },
    business: { inc: 3, mo: 200, once: 10000 },
    pro: { inc: 5, mo: 400, once: 20000 }
  };

  const renderPrices = () => {
    regValEl.textContent = String(currentRegs);
    Object.entries(PLANS).forEach(([key, cfg]) => {
      const extra = Math.max(0, currentRegs - cfg.inc);
      const moEl = document.querySelector('[data-mo="' + key + '"]');
      const onEl = document.querySelector('[data-once="' + key + '"]');
      const exEls = document.querySelectorAll('[data-extra="' + key + '"]');
      if (moEl) moEl.textContent = fmtInt(cfg.mo + extra * 75);
      if (onEl) onEl.textContent = fmtInt(cfg.once + extra * 1000);
      exEls.forEach(el => { el.textContent = extra > 0 ? L.extraReg(extra) : ''; });
    });
    document.querySelectorAll('[data-price-kind]').forEach(box => {
      const kind = box.dataset.priceKind;
      box.classList.toggle('is-focus', currentPayMode !== 'all' && kind === currentPayMode);
      box.classList.toggle('is-muted', currentPayMode !== 'all' && kind !== currentPayMode);
    });
  };

  document.getElementById('reg-minus')?.addEventListener('click', () => {
    if (currentRegs > 1) { currentRegs -= 1; renderPrices(); }
  });
  document.getElementById('reg-plus')?.addEventListener('click', () => {
    if (currentRegs < 10) { currentRegs += 1; renderPrices(); }
  });
  document.querySelectorAll('[data-pay-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPayMode = btn.dataset.payMode;
      document.querySelectorAll('[data-pay-mode]').forEach(b => b.classList.toggle('active', b === btn));
      renderPrices();
    });
  });
  renderPrices();
}

// --- 7. Download Page: GitHub Releases Auto-Resolver ---------------------------------
const ASSET_PATTERNS = { windows: /_x64-setup\.exe$/i, android: /-arm64\.apk$/i };
function applyRelease(release) {
  const version = String(release.tag_name || '').replace(/^v/i, '');
  Object.entries(ASSET_PATTERNS).forEach(([key, pattern]) => {
    const asset = (release.assets || []).find(a => pattern.test(a.name || ''));
    const meta = document.querySelector('[data-meta="' + key + '"]');
    document.querySelectorAll('[data-asset="' + key + '"]').forEach(link => {
      if (asset && /^https:\/\/github\.com\/alisherrik\/Sellary\/releases\/download\//.test(asset.browser_download_url)) {
        link.href = asset.browser_download_url;
      }
    });
    if (!meta) return;
    if (asset) {
      const size = (asset.size / 1048576).toFixed(1).replace('.', useComma ? ',' : '.');
      meta.textContent = L.verSize(version, size);
    } else {
      meta.textContent = L.noAsset;
    }
  });
}

async function loadRelease() {
  const cacheKey = 'sellary-release';
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    if (cached && Date.now() - cached.at < 3 * 60 * 60 * 1000) return applyRelease(cached.release);
  } catch (e) { /* ignore */ }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(RELEASE_API, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal });
    if (!res.ok) return;
    const data = await res.json();
    const release = {
      tag_name: data.tag_name,
      assets: (data.assets || []).map(a => ({ name: a.name, size: a.size, browser_download_url: a.browser_download_url }))
    };
    try { localStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), release })); } catch (e) { /* ignore */ }
    applyRelease(release);
  } catch (e) { /* keep fallback GitHub links */ }
  finally { clearTimeout(timer); }
}
if (document.querySelector('[data-release]')) loadRelease();
if (/Android/i.test(navigator.userAgent)) document.documentElement.classList.add('is-android');

// --- 8. Billz-Style Demo Modal & Message Builder -------------------------------------
const modalBackdrop = document.getElementById('demo-modal-backdrop');
const modalCloseBtn = document.getElementById('modal-close');
const demoForm = document.getElementById('demo-form');
const planChip = document.getElementById('selected-plan-chip');
let selectedPlanSummary = '';
let lastTrigger = null;

function openDemoModal(planName, triggerEl) {
  if (!modalBackdrop) return;
  lastTrigger = triggerEl || document.activeElement;
  if (planName) {
    const mLabel = currentPayMode === 'once' ? L.planOnce : L.planMonthly;
    selectedPlanSummary = L.prefill(planName, currentRegs, mLabel);
    if (planChip) {
      planChip.textContent = selectedPlanSummary;
      planChip.hidden = false;
    }
  } else {
    selectedPlanSummary = '';
    if (planChip) planChip.hidden = true;
  }
  modalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
  setTimeout(() => document.getElementById('demo-name')?.focus(), 30);
}

function closeDemoModal() {
  if (!modalBackdrop || modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
}

document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-open-demo]');
  if (trigger) {
    e.preventDefault();
    openDemoModal(trigger.dataset.plan || '', trigger);
  }
});

modalCloseBtn?.addEventListener('click', closeDemoModal);
modalBackdrop?.addEventListener('click', e => {
  if (e.target === modalBackdrop) closeDemoModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) closeDemoModal();
});

if (location.hash === '#demo') openDemoModal('');

if (demoForm) {
  const enc = encodeURIComponent;
  const contactLinks = message => {
    const links = [];
    const tg = String(DEMO_CONTACT.telegram || '').replace(/^@/, '').trim();
    const wa = String(DEMO_CONTACT.whatsapp || '').replace(/\D/g, '');
    const mail = String(DEMO_CONTACT.email || '').trim();
    if (tg) links.push({ label: 'Telegram', href: 'https://t.me/' + enc(tg) + (message ? '?text=' + enc(message) : '') });
    if (wa) links.push({ label: 'WhatsApp', href: 'https://wa.me/' + wa + (message ? '?text=' + enc(message) : '') });
    if (mail) links.push({ label: L.email, href: 'mailto:' + mail + (message ? '?subject=' + enc(L.msgSubject) + '&body=' + enc(message) : '') });
    return links;
  };
  const escapeHtml = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const linkHtml = (l, cls) => '<a class="' + cls + '" href="' + l.href.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener noreferrer">' + l.label + '</a>';

  const setErr = (input, msg) => {
    const err = document.getElementById(input.id + '-error');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
    return !msg;
  };

  demoForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = demoForm.elements.name;
    const phone = demoForm.elements.phone;
    const digits = phone.value.replace(/\D/g, '').length;
    const okName = setErr(name, name.value.trim() ? '' : L.errName);
    const okPhone = setErr(phone, /^[\d\s()+-]+$/.test(phone.value.trim()) && digits >= 7 ? '' : L.errPhone);
    if (!okName || !okPhone) { (okName ? phone : name).focus(); return; }

    const note = demoForm.elements.note.value.trim();
    const lines = [
      L.msgHello,
      L.msgName + ': ' + name.value.trim(),
      L.msgPhone + ': ' + phone.value.trim(),
      L.msgShop + ': ' + demoForm.elements.shop.value
    ];
    if (selectedPlanSummary) lines.push(L.msgPlan + ': ' + selectedPlanSummary);
    if (note) lines.push(L.msgNote + ': ' + note);
    const message = lines.join('\n');

    const links = contactLinks(message);
    const result = document.getElementById('demo-result');
    if (!result) return;
    result.innerHTML = '<strong>' + L.readyTitle + '</strong>'
      + (links.length
        ? '<p>' + L.sendTap + '</p><div class="demo-channels">' + links.map(l => linkHtml(l, 'btn btn-primary btn-sm')).join('') + '</div>'
        : '<p>' + L.copyHint + '</p>')
      + '<pre class="demo-message">' + escapeHtml(message) + '</pre>'
      + '<button type="button" class="btn btn-secondary btn-sm demo-copy-btn">' + icon('copy') + '<span>' + L.copyBtn + '</span></button>';
    result.hidden = false;
    result.focus();
    result.querySelector('.demo-copy-btn').addEventListener('click', async ev => {
      const span = ev.currentTarget.querySelector('span');
      try {
        await navigator.clipboard.writeText(message);
        span.textContent = L.copied;
      } catch (err) { /* ignore */ }
    });
  });
}
