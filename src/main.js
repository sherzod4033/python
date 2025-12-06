import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import './style/main.scss';
import * as lucide from 'lucide';
const { createIcons, GameController, PlusCircle, User, Wallet, Menu, X } = lucide;

console.log('GameCoins app starting...');

// Page imports
import { renderHome } from './pages/home.js';
import { renderGames } from './pages/games.js';
import { renderGameDetails } from './pages/game-details.js';

const app = document.querySelector('#app');

const routes = {
  '/': renderHome,
  '/games': renderGames,
  '/game/:id': renderGameDetails,
  '/top-up': () => `
    <section class="section container page-enter" style="min-height: 60vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
      <div class="steps__number animate-scale-in" style="margin-bottom: 1.5rem;">₽</div>
      <h1 class="animate-fade-in-up delay-1">Пополнение счёта</h1>
      <p style="color: #BFBFBF; margin-top: 1rem; max-width: 400px;" class="animate-fade-in-up delay-2">История транзакций и способы оплаты будут здесь.</p>
      <button class="btn btn--primary animate-fade-in-up delay-3" style="margin-top: 2rem;">Скоро</button>
    </section>
    <footer class="footer"><div class="container footer__content"><p class="footer__text">&copy; 2025 GameCoins</p></div></footer>
  `,
  '/profile': () => `
    <section class="section container page-enter" style="min-height: 60vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
      <div class="steps__number animate-scale-in" style="margin-bottom: 1.5rem;">👤</div>
      <h1 class="animate-fade-in-up delay-1">Профиль</h1>
      <p style="color: #BFBFBF; margin-top: 1rem; max-width: 400px;" class="animate-fade-in-up delay-2">Баланс, настройки и история заказов.</p>
      <button class="btn btn--primary animate-fade-in-up delay-3" style="margin-top: 2rem;">Войти</button>
    </section>
    <footer class="footer"><div class="container footer__content"><p class="footer__text">&copy; 2025 GameCoins</p></div></footer>
  `,
  '/auth': () => `
    <section class="section container page-enter" style="min-height: 60vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
      <div class="steps__number animate-scale-in" style="margin-bottom: 1.5rem;">🔐</div>
      <h1 class="animate-fade-in-up delay-1">Вход / Регистрация</h1>
      <p style="color: #BFBFBF; margin-top: 1rem; max-width: 400px;" class="animate-fade-in-up delay-2">Модальное окно авторизации.</p>
      <div class="animate-fade-in-up delay-3" style="margin-top: 2rem; display: flex; gap: 1rem;">
        <button class="btn btn--primary">Войти</button>
        <button class="btn btn--secondary">Регистрация</button>
      </div>
    </section>
    <footer class="footer"><div class="container footer__content"><p class="footer__text">&copy; 2025 GameCoins</p></div></footer>
  `,
};

function navigate(path) {
  window.history.pushState({}, path, window.location.origin + path);
  router();
}

function router() {
  const path = window.location.pathname;
  let renderFn = routes[path];

  // Simple dynamic route matching for /game/:id
  if (!renderFn) {
    if (path.startsWith('/game/')) {
      renderFn = routes['/game/:id'];
    }
  }

  if (renderFn) {
    app.innerHTML = `
      <header class="header">
        <div class="header__logo">GameCoins</div>
        <nav class="header__nav">
          <a href="/" data-link>Игры</a>
          <a href="/top-up" data-link>Пополнить (+)</a>
          <a href="/profile" data-link>Профиль</a>
          <a href="#" data-link>Корзина</a>
        </nav>
        <div class="header__mobile-toggle">
          <i data-lucide="menu"></i>
        </div>
      </header>
      
      <main>
        ${renderFn()}
      </main>

      <nav class="mobile-nav">
        <a href="/" class="mobile-nav__item ${path === '/' || path === '/games' ? 'mobile-nav__item--active' : ''}" data-link>
          <i data-lucide="game-controller"></i>
        </a>
        <a href="/top-up" class="mobile-nav__item mobile-nav__item--main" data-link>
          <i data-lucide="plus-circle"></i>
        </a>
        <a href="/profile" class="mobile-nav__item ${path === '/profile' ? 'mobile-nav__item--active' : ''}" data-link>
          <i data-lucide="user"></i>
        </a>
      </nav>
    `;
  } else {
    app.innerHTML = '<h1>404 - Page Not Found</h1>';
  }

  createIcons({
    icons: {
      GameController,
      PlusCircle,
      User,
      Wallet,
      Menu,
      X
    }
  });

  // Re-attach event listeners
  document.querySelectorAll('a[data-link]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigate(e.currentTarget.getAttribute('href'));
    });
  });

  // Mobile menu toggle (simple implementation: toggle a class on nav or show a modal)
  // For this minimalist design, we might just want a dropdown or side menu.
  // Given the requirements, we have a bottom nav for mobile, so the header burger might be for extra links.
  const toggle = document.querySelector('.header__mobile-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      alert('Mobile menu clicked (Placeholder)');
    });
  }
}

window.addEventListener('popstate', router);
window.addEventListener('DOMContentLoaded', router);
