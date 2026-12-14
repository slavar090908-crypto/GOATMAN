// REDLINE: поиск, переключение темы, кнопка «Наверх» и проверка формы.
document.addEventListener('DOMContentLoaded', () => {
  // 1. Светлая и тёмная тема. Выбор сохраняется в браузере.
  const themeButtons = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('redline-theme');
  if (savedTheme === 'light') document.body.classList.add('light-theme');
  function updateThemeIcon() {
    themeButtons.forEach(button => {
      button.textContent = document.body.classList.contains('light-theme') ? '☾' : '☼';
      button.title = document.body.classList.contains('light-theme') ? 'Включить тёмную тему' : 'Включить светлую тему';
    });
  }
  updateThemeIcon();
  themeButtons.forEach(button => button.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('redline-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
    updateThemeIcon();
  }));

  // 2. Поиск по тексту текущей страницы.
  const searchInputs = document.querySelectorAll('.site-search');
  const searchableBlocks = document.querySelectorAll('main h1, main h2, main h3, main p, main li, main article, main .contact-item, main tr');
  const message = document.querySelector('.search-message');
  let messageTimer;
  searchInputs.forEach(input => input.addEventListener('input', () => {
    const query = input.value.trim().toLocaleLowerCase('ru');
    let matches = 0;
    searchableBlocks.forEach(block => {
      const parent = block.closest('.service-card, .benefit-grid article, .feature-list article, .contact-item, tbody tr');
      if (!query) {
        block.classList.remove('search-hidden');
        if (parent) parent.classList.remove('search-hidden');
        return;
      }
      const found = block.textContent.toLocaleLowerCase('ru').includes(query);
      if (found) matches++;
      if (parent) parent.classList.toggle('search-hidden', !parent.textContent.toLocaleLowerCase('ru').includes(query));
      else block.classList.toggle('search-hidden', !found);
    });
    if (message) {
      message.textContent = query ? (matches ? `Найдено совпадений: ${matches}` : 'Ничего не найдено на этой странице') : 'Поиск очищен';
      message.classList.add('visible');
      clearTimeout(messageTimer);
      messageTimer = setTimeout(() => message.classList.remove('visible'), 2200);
    }
  }));

  // 3. Плавная прокрутка наверх и появление кнопки при прокрутке.
  const topButton = document.querySelector('.back-to-top');
  function updateTopButton() {
    if (topButton) topButton.classList.toggle('visible', window.scrollY > 350);
  }
  window.addEventListener('scroll', updateTopButton, { passive: true });
  updateTopButton();
  if (topButton) topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.querySelectorAll('.back-inline').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));

  // Мобильное навигационное меню.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  // Проверка контактной формы. Демонстрационная форма не отправляет данные на сервер.
  const form = document.querySelector('#contactForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const status = document.querySelector('#formStatus');
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const messageText = String(data.get('message') || '').trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !email || !phone || !subject || !messageText) {
      status.textContent = 'Заполните все обязательные поля.';
      status.className = 'form-status error';
    } else if (!emailValid) {
      status.textContent = 'Проверьте правильность электронной почты.';
      status.className = 'form-status error';
    } else {
      status.textContent = `Спасибо, ${name}! Заявка проверена. Для реальной отправки нужен сервер.`;
      status.className = 'form-status success';
      form.reset();
    }
  });
});
