export function renderHome() {
  return `
    <section class="hero">
      <div class="hero__content">
        <h1 class="hero__title">
          <span>Мгновенные покупки</span>
          Покупай валюту мгновенно
        </h1>
        <p class="hero__subtitle">
          Быстро, безопасно и по лучшим ценам. Пополняй баланс любимых игр за секунды.
        </p>
        <div class="hero__cta">
          <a href="/games" class="btn btn--primary btn--large" data-link>Начать покупки</a>
          <a href="#how-it-works" class="btn btn--secondary btn--large">Как это работает</a>
        </div>
      </div>
    </section>

    <section class="section container">
      <h2 class="section__title animate-fade-in-up">Популярные игры</h2>
      <div class="grid">
        ${['Genshin Impact', 'Valorant', 'Fortnite', 'League of Legends'].map((game, i) => `
          <div class="card animate-fade-in-up delay-${i + 1}" onclick="window.history.pushState({}, '', '/game/${i + 1}'); window.dispatchEvent(new Event('popstate'));">
            <span class="card__badge">Популярное</span>
            <div class="card__image-wrapper">
              <div class="card__image skeleton"></div>
            </div>
            <div class="card__title">${game}</div>
            <div class="card__subtitle">Внутриигровая валюта</div>
            <div class="card__price">от <span>100 ₽</span></div>
          </div>
        `).join('')}
      </div>
    </section>

    <section id="how-it-works" class="section container">
      <h2 class="section__title animate-fade-in-up">Как это работает</h2>
      <div class="steps">
        <div class="steps__item animate-fade-in-up delay-1">
          <div class="steps__number">1</div>
          <h3 class="steps__title">Выберите игру</h3>
          <p class="steps__text">Найдите нужную игру в нашем каталоге популярных тайтлов</p>
        </div>
        <div class="steps__item animate-fade-in-up delay-2">
          <div class="steps__number">2</div>
          <h3 class="steps__title">Выберите пакет</h3>
          <p class="steps__text">Укажите количество валюты и способ оплаты</p>
        </div>
        <div class="steps__item animate-fade-in-up delay-3">
          <div class="steps__number">3</div>
          <h3 class="steps__title">Получите валюту</h3>
          <p class="steps__text">Мгновенное зачисление на ваш игровой аккаунт</p>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="container footer__content">
        <div class="footer__links">
          <a href="/games" data-link>Каталог</a>
          <a href="/top-up" data-link>Пополнение</a>
          <a href="/profile" data-link>Профиль</a>
        </div>
        <p class="footer__text">&copy; 2025 GameCoins. Все права защищены.</p>
      </div>
    </footer>
  `;
}
