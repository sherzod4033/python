export function renderGameDetails() {
  const path = window.location.pathname;
  const id = path.split('/').pop();

  const games = {
    '1': { name: 'Genshin Impact', category: 'RPG' },
    '2': { name: 'Valorant', category: 'Shooter' },
    '3': { name: 'Fortnite', category: 'Battle Royale' },
    '4': { name: 'League of Legends', category: 'MOBA' },
    '5': { name: 'Apex Legends', category: 'Shooter' },
    '6': { name: 'Dota 2', category: 'MOBA' },
    '7': { name: 'Minecraft', category: 'Sandbox' },
    '8': { name: 'Roblox', category: 'Sandbox' },
  };

  const game = games[id] || { name: `Game ${id}`, category: 'Unknown' };

  const packages = [
    { amount: 100, price: 100, popular: false },
    { amount: 500, price: 450, popular: true },
    { amount: 1000, price: 850, popular: false },
    { amount: 5000, price: 4000, popular: false },
  ];

  return `
    <section class="section container page-enter" style="padding-top: 2rem;">
      <a href="/games" data-link style="color: var(--text-secondary, #BFBFBF); display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem; transition: color 0.2s;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m15 18-6-6 6-6"/>
        </svg>
        Назад в каталог
      </a>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start;" class="game-detail-grid">
        <div class="animate-fade-in-up">
          <div class="card__image-wrapper" style="aspect-ratio: 16/10; border-radius: 16px;">
            <div class="card__image skeleton"></div>
          </div>
        </div>
        
        <div class="animate-fade-in-up delay-1">
          <span style="color: #808080; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.1em;">${game.category}</span>
          <h1 style="margin: 0.5rem 0 1rem; font-size: 2.5rem;">${game.name}</h1>
          <p style="color: #BFBFBF; margin-bottom: 2rem; line-height: 1.7;">
            Приобретайте внутриигровую валюту быстро и безопасно. 
            Мгновенное зачисление на аккаунт, выгодные цены и гарантия безопасности.
          </p>

          <h3 style="margin-bottom: 1.25rem; font-size: 1.1rem;">Выберите пакет</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
            ${packages.map((pkg, i) => `
              <button class="btn btn--secondary animate-scale-in delay-${i + 2}" style="justify-content: space-between; padding: 1rem 1.25rem; border-radius: 12px; position: relative; ${pkg.popular ? 'border-color: rgba(255,255,255,0.4);' : ''}">
                ${pkg.popular ? '<span style="position: absolute; top: -8px; right: 12px; background: #fff; color: #000; font-size: 0.65rem; padding: 2px 8px; border-radius: 10px; font-weight: 600;">ВЫГОДНО</span>' : ''}
                <span style="font-weight: 600;">${pkg.amount} Coins</span>
                <span style="color: #BFBFBF;">${pkg.price} ₽</span>
              </button>
            `).join('')}
          </div>

          <button class="btn btn--primary btn--large animate-fade-in-up delay-6" style="width: 100%;">
            Купить сейчас
          </button>
          
          <div style="margin-top: 1.5rem; display: flex; gap: 1.5rem; justify-content: center;">
            <div style="display: flex; align-items: center; gap: 0.5rem; color: #808080; font-size: 0.85rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Безопасно
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem; color: #808080; font-size: 0.85rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              Мгновенно
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <style>
      @media (max-width: 768px) {
        .game-detail-grid {
          grid-template-columns: 1fr !important;
          gap: 2rem !important;
        }
      }
    </style>

    <footer class="footer">
      <div class="container footer__content">
        <p class="footer__text">&copy; 2025 GameCoins. Все права защищены.</p>
      </div>
    </footer>
  `;
}
