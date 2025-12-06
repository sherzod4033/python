export function renderGames() {
  const games = [
    { id: 1, name: 'Genshin Impact', category: 'RPG', price: 100, badge: 'Популярное' },
    { id: 2, name: 'Valorant', category: 'Shooter', price: 150, badge: 'Лидер продаж' },
    { id: 3, name: 'Fortnite', category: 'Battle Royale', price: 200, badge: null },
    { id: 4, name: 'League of Legends', category: 'MOBA', price: 100, badge: 'Популярное' },
    { id: 5, name: 'Apex Legends', category: 'Shooter', price: 120, badge: null },
    { id: 6, name: 'Dota 2', category: 'MOBA', price: 80, badge: null },
    { id: 7, name: 'Minecraft', category: 'Sandbox', price: 150, badge: 'Новинка' },
    { id: 8, name: 'Roblox', category: 'Sandbox', price: 100, badge: null },
  ];

  return `
    <section class="section container page-enter">
      <h2 class="section__title">Каталог игр</h2>
      
      <div style="display: flex; gap: 1rem; margin-bottom: 2.5rem; flex-wrap: wrap;">
        <input type="text" placeholder="Поиск игры..." class="input" style="max-width: 320px;">
        <select class="input" style="max-width: 200px;">
          <option value="">Все жанры</option>
          <option value="rpg">RPG</option>
          <option value="shooter">Shooter</option>
          <option value="moba">MOBA</option>
          <option value="sandbox">Sandbox</option>
        </select>
      </div>

      <div class="grid">
        ${games.map((game, i) => `
          <div class="card animate-fade-in-up delay-${(i % 4) + 1}" onclick="window.history.pushState({}, '', '/game/${game.id}'); window.dispatchEvent(new Event('popstate'));">
            ${game.badge ? `<span class="card__badge">${game.badge}</span>` : ''}
            <div class="card__image-wrapper">
              <div class="card__image skeleton"></div>
            </div>
            <div class="card__title">${game.name}</div>
            <div class="card__subtitle">${game.category}</div>
            <div class="card__price">от <span>${game.price} ₽</span></div>
          </div>
        `).join('')}
      </div>
    </section>

    <footer class="footer">
      <div class="container footer__content">
        <p class="footer__text">&copy; 2025 GameCoins. Все права защищены.</p>
      </div>
    </footer>
  `;
}
