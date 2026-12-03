// Словарь переводов (Қазақша / Русский) — требование п. 6.3 методички
const translations = {
  ru: {
    nav_home: 'Главная',
    nav_tours: 'Каталог туров',
    nav_terms: 'Оплата и возврат',
    nav_contacts: 'Контакты',
    btn_login: 'Войти',
    btn_register: 'Зарегаться',
    hero_title: 'Откройте Европу вместе с «Шарамба»',
    hero_subtitle: 'Комфортные туры, визовая поддержка и прозрачные цены без скрытых комиссий.',
    hero_cta: 'Выбрать тур',
    popular_title: 'Популярные направления',
    tag_hit: 'Хит сезона',
    tag_popular: 'Популярное',
    dur_7: '7 дней / 6 ночей',
    dur_8: '8 дней / 7 ночей',
    germany_title: 'Германия: Классика Баварии и Берлин',
    germany_desc: 'Экскурсии по историческому центру Берлина, замки Баварии, трансферы и проживание в отелях 4* с завтраками.',
    france_title: 'Франция: Романтика Парижа и Лазурный берег',
    france_desc: 'Прогулка по Сене, посещение Лувра, обзорная экскурсия по Парижу и 3 дня отдыха в Ницце.',
    price_from: 'от',
    btn_book: 'Забронировать',
    modal_login_title: 'Вход в личный кабинет',
    modal_reg_title: 'Регистрация клиента',
    label_pass: 'Пароль',
    label_name: 'Имя',
    forgot_pass: 'Забыли пароль?',
    btn_submit_login: 'Войти',
    btn_submit_reg: 'Зарегистрироваться'
    tag_sea: 'Море и экскурсии',
    tag_budget: 'Выгодная цена',
    tag_exclusive: 'Эксклюзив',
    dur_6: '6 дней / 5 ночей',
    greece_title: 'Греция: Античные Афины и остров Санторини',
    greece_desc: 'Посещение Акрополя, паром на Санторини, закаты в Ие и пляжный отдых на Эгейском море.',
    poland_title: 'Польша: Королевский Краков и Варшава',
    poland_desc: 'Прогулки по Старому городу Варшавы, Вавельский замок в Кракове, соляная шахта Величка и трансферы.',
    italy_title: 'Италия: Рим, Флоренция и Венеция',
    italy_desc: 'Колизей, галерея Уффици, прогулка на гондоле и дегустация итальянской кухни с русскоязычным гидом.',
    uk_title: 'Великобритания: Легендарный Лондон и Оксфорд',
    uk_desc: 'Биг-Бен, Тауэр, смена караула у Букингемского дворца, поездка в Оксфорд и визовое сопровождение.',
    spain_title: 'Испания: Солнечная Барселона и Коста-Брава',
    spain_desc: 'Шедевры Гауди, Саграда Фамилия, прогулка по бульвару Рамбла и 4 дня отдыха на побережье Средиземного моря.',
  },
  kk: {
    nav_home: 'Басты бет',
    nav_tours: 'Турлар каталогы',
    nav_terms: 'Төлем және қайтару',
    nav_contacts: 'Байланыс',
    btn_login: 'Кіру',
    btn_register: 'Тіркелу',
    hero_title: '«Шарамба» агенттігімен Еуропаны ашыңыз',
    hero_subtitle: 'Жайлы турлар, визалық қолдау және жасырын комиссиясыз ашық бағалар.',
    hero_cta: 'Тур таңдау',
    popular_title: 'Танымал бағыттар',
    tag_hit: 'Маусым хиті',
    tag_popular: 'Танымал',
    dur_7: '7 күн / 6 түн',
    dur_8: '8 күн / 7 түн',
    germany_title: 'Германия: Бавария классикасы және Берлин',
    germany_desc: 'Берлиннің тарихи орталығына экскурсиялар, Бавария сарайлары, трансфер және 4* қонақүйлерде тұру.',
    france_title: 'Франция: Париж романтикасы және Көгілдір жағалау',
    france_desc: 'Сена өзенімен серуендеу, Луврға бару, Париж бойынша экскурсия және Ниццада 3 күн демалыс.',
    price_from: 'бастап',
    btn_book: 'Брондау',
    modal_login_title: 'Жеке кабинетке кіру',
    modal_reg_title: 'Клиентті тіркеу',
    label_pass: 'Құпия сөз',
    label_name: 'Атыңыз',
    forgot_pass: 'Құпия сөзді ұмыттыңыз ба?',
    btn_submit_login: 'Кіру',
    btn_submit_reg: 'Тіркелу'
    tag_sea: 'Теңіз және экскурсия',
    tag_budget: 'Тиімді баға',
    tag_exclusive: 'Эксклюзив',
    dur_6: '6 күн / 5 түн',
    greece_title: 'Грекия: Ежелгі Афина және Санторини аралы',
    greece_desc: 'Акропольге бару, Санториниге паром, Иядағы күн батуы және Эгей теңізінде демалыс.',
    poland_title: 'Польша: Патшалық Краков және Варшава',
    poland_desc: 'Варшаваның Ескі қаласымен серуендеу, Краковтағы Вавель сарайы, Величка тұз шахтасы және трансфер.',
    italy_title: 'Италия: Рим, Флоренция және Венеция',
    italy_desc: 'Колизей, Уффици галереясы, гондоламен серуендеу және гидпен итальян асханасынан дәм тату.',
    uk_title: 'Ұлыбритания: Аңызға айналған Лондон және Оксфорд',
    uk_desc: 'Биг-Бен, Тауэр, Букингем сарайындағы қарауыл ауысуы, Оксфордқа сапар және визалық қолдау.',
    spain_title: 'Испания: Шуақты Барселона және Коста-Брава',
    spain_desc: 'Гауди жауһарлары, Саграда Фамилия, Рамбла желекжолымен серуен және Жерорта теңізінде 4 күн демалыс.',
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Бургер-меню
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');
  burgerBtn?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // 2. Переключение языка на текущей странице
  const langButtons = document.querySelectorAll('.lang-btn');
  function setLanguage(lang) {
    document.documentElement.lang = lang;
    langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (translations[lang]?.[key]) {
        el.textContent = translations[lang][key];
      }
    });
    localStorage.setItem('sharamba_lang', lang);
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  const savedLang = localStorage.getItem('sharamba_lang') || 'ru';
  setLanguage(savedLang);

  // 3. Модальное окно Вход / Регистрация
  const authModal = document.getElementById('authModal');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const modalTitle = document.getElementById('modalTitle');
  const tabButtons = document.querySelectorAll('.tab-btn');

  function openModal(tab = 'login') {
    authModal.hidden = false;
    switchTab(tab);
  }

  function closeModal() {
    authModal.hidden = true;
  }

  function switchTab(tab) {
    const lang = document.documentElement.lang || 'ru';
    tabButtons.forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    if (tab === 'login') {
      loginForm.hidden = false;
      registerForm.hidden = true;
      modalTitle.textContent = translations[lang].modal_login_title;
    } else {
      loginForm.hidden = true;
      registerForm.hidden = false;
      modalTitle.textContent = translations[lang].modal_reg_title;
    }
  }

  document.getElementById('openLoginBtn')?.addEventListener('click', () => openModal('login'));
  document.getElementById('openRegisterBtn')?.addEventListener('click', () => openModal('register'));
  document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
  authModal?.addEventListener('click', (e) => {
    if (e.target === authModal) closeModal();
  });

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // 4. Клиентская валидация формы регистрации (повторная будет на сервере Cloudflare)
  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const consent = document.getElementById('regConsent').checked;

    // Сброс ошибок
    document.querySelectorAll('#registerForm .error-msg').forEach(el => el.textContent = '');
    const statusEl = document.getElementById('regStatus');
    statusEl.textContent = '';

    let valid = true;
    if (name.length < 2) {
      document.getElementById('regNameErr').textContent = 'Введите имя (минимум 2 символа)';
      valid = false;
    }
    if (!email.includes('@')) {
      document.getElementById('regEmailErr').textContent = 'Введите корректный Email';
      valid = false;
    }
    if (password.length < 6) {
      document.getElementById('regPassErr').textContent = 'Пароль должен быть не короче 6 символов';
      valid = false;
    }
    if (!consent) {
      document.getElementById('regConsentErr').textContent = 'Необходимо подтвердить согласие на обработку данных';
      valid = false;
    }

    if (!valid) return;

    // Заглушка отправки на будущий API Cloudflare Pages (/api/register)
    statusEl.className = 'form-status';
    statusEl.textContent = 'Отправка данных...';

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, consent })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ошибка сервера');

      statusEl.className = 'form-status success';
      statusEl.textContent = 'Регистрация успешна! Теперь вы можете войти.';
    } catch (err) {
      statusEl.className = 'form-status error';
      statusEl.textContent = err.message;
    }
  });
});
