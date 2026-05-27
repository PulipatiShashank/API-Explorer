// ---------- Tab switching ----------
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    tabs.forEach(t => t.classList.toggle('active', t === tab));
    panels.forEach(p => p.classList.toggle('active', p.id === target));
  });
});

// ---------- Example chips ----------
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const input = document.getElementById(chip.dataset.target);
    const form = document.getElementById(chip.dataset.submit);
    input.value = chip.textContent.trim();
    form.requestSubmit();
  });
});

// ---------- Helpers ----------
const loading = el => { el.innerHTML = '<div class="loading">Loading</div>'; };
const errorMsg = (el, msg) => { el.innerHTML = `<div class="error">⚠️ ${msg}</div>`; };
const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- Weather (Open-Meteo) ----------
document.getElementById('weather-form').addEventListener('submit', async e => {
  e.preventDefault();
  const out = document.getElementById('weather-result');
  const city = document.getElementById('weather-input').value.trim();
  if (!city) return;
  loading(out);
  try {
    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`).then(r => r.json());
    if (!geo.results || !geo.results.length) return errorMsg(out, `City "${escape(city)}" not found.`);
    const { latitude, longitude, name, country, timezone } = geo.results[0];
    const w = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=${encodeURIComponent(timezone)}`).then(r => r.json());
    const c = w.current;
    const codeMap = {0:'☀️ Clear',1:'🌤️ Mostly clear',2:'⛅ Partly cloudy',3:'☁️ Overcast',45:'🌫️ Fog',48:'🌫️ Fog',51:'🌦️ Drizzle',61:'🌧️ Rain',63:'🌧️ Rain',65:'🌧️ Heavy rain',71:'🌨️ Snow',73:'🌨️ Snow',80:'🌦️ Showers',95:'⛈️ Thunderstorm'};
    const cond = codeMap[c.weather_code] || '🌡️ Unknown';
    out.innerHTML = `
      <div class="card">
        <div style="font-size:4rem">${cond.split(' ')[0]}</div>
        <div class="card-body">
          <h3>${escape(name)}, ${escape(country)}</h3>
          <p>${cond.split(' ').slice(1).join(' ')}</p>
          <div class="stats">
            <div class="stat"><span>Temp</span><strong>${c.temperature_2m}°C</strong></div>
            <div class="stat"><span>Humidity</span><strong>${c.relative_humidity_2m}%</strong></div>
            <div class="stat"><span>Wind</span><strong>${c.wind_speed_10m} km/h</strong></div>
          </div>
        </div>
      </div>`;
  } catch (err) { errorMsg(out, 'Failed to fetch weather.'); }
});

// ---------- GitHub ----------
document.getElementById('github-form').addEventListener('submit', async e => {
  e.preventDefault();
  const out = document.getElementById('github-result');
  const user = document.getElementById('github-input').value.trim();
  if (!user) return;
  loading(out);
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}`);
    if (res.status === 404) return errorMsg(out, `User "${escape(user)}" not found.`);
    if (!res.ok) return errorMsg(out, 'GitHub API error.');
    const d = await res.json();
    out.innerHTML = `
      <div class="card">
        <img src="${escape(d.avatar_url)}" alt="avatar" />
        <div class="card-body">
          <h3>${escape(d.name || d.login)}</h3>
          <p>@${escape(d.login)} ${d.bio ? '· ' + escape(d.bio) : ''}</p>
          <div class="stats">
            <div class="stat"><span>Repos</span><strong>${d.public_repos}</strong></div>
            <div class="stat"><span>Followers</span><strong>${d.followers}</strong></div>
            <div class="stat"><span>Following</span><strong>${d.following}</strong></div>
          </div>
          <p style="margin-top:0.75rem"><a href="${escape(d.html_url)}" target="_blank" rel="noopener">View profile →</a></p>
        </div>
      </div>`;
  } catch (err) { errorMsg(out, 'Failed to fetch GitHub user.'); }
});

// ---------- Pokemon ----------
document.getElementById('pokemon-form').addEventListener('submit', async e => {
  e.preventDefault();
  const out = document.getElementById('pokemon-result');
  const q = document.getElementById('pokemon-input').value.trim().toLowerCase();
  if (!q) return;
  loading(out);
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(q)}`);
    if (!res.ok) return errorMsg(out, `Pokémon "${escape(q)}" not found.`);
    const d = await res.json();
    const img = d.sprites.other['official-artwork'].front_default || d.sprites.front_default;
    const types = d.types.map(t => `<span class="tag">${escape(t.type.name)}</span>`).join('');
    out.innerHTML = `
      <div class="card">
        <img src="${escape(img)}" alt="${escape(d.name)}" />
        <div class="card-body">
          <h3>#${String(d.id).padStart(3,'0')} ${escape(d.name)}</h3>
          <p>${types}</p>
          <div class="stats">
            <div class="stat"><span>HP</span><strong>${d.stats[0].base_stat}</strong></div>
            <div class="stat"><span>Attack</span><strong>${d.stats[1].base_stat}</strong></div>
            <div class="stat"><span>Defense</span><strong>${d.stats[2].base_stat}</strong></div>
            <div class="stat"><span>Speed</span><strong>${d.stats[5].base_stat}</strong></div>
            <div class="stat"><span>Height</span><strong>${d.height/10}m</strong></div>
            <div class="stat"><span>Weight</span><strong>${d.weight/10}kg</strong></div>
          </div>
        </div>
      </div>`;
  } catch (err) { errorMsg(out, 'Failed to fetch Pokémon.'); }
});

// ---------- Crypto ----------
document.getElementById('crypto-form').addEventListener('submit', async e => {
  e.preventDefault();
  const out = document.getElementById('crypto-result');
  const id = document.getElementById('crypto-input').value.trim().toLowerCase();
  if (!id) return;
  loading(out);
  try {
    const res = await fetch(`https://api.coingecko.com/api/v3/coins/${encodeURIComponent(id)}?localization=false&tickers=false&community_data=false&developer_data=false`);
    if (!res.ok) return errorMsg(out, `Coin "${escape(id)}" not found. Use IDs like "bitcoin", not symbols.`);
    const d = await res.json();
    const m = d.market_data;
    const change = m.price_change_percentage_24h;
    const arrow = change >= 0 ? '▲' : '▼';
    const color = change >= 0 ? '#10b981' : '#ef4444';
    out.innerHTML = `
      <div class="card">
        <img src="${escape(d.image.large)}" alt="${escape(d.name)}" style="max-width:100px" />
        <div class="card-body">
          <h3>${escape(d.name)} <span style="color:var(--muted);font-size:0.9rem;text-transform:uppercase">${escape(d.symbol)}</span></h3>
          <p>Rank #${d.market_cap_rank}</p>
          <div class="stats">
            <div class="stat"><span>Price</span><strong>$${m.current_price.usd.toLocaleString()}</strong></div>
            <div class="stat"><span>24h</span><strong style="color:${color}">${arrow} ${Math.abs(change).toFixed(2)}%</strong></div>
            <div class="stat"><span>Market Cap</span><strong>$${(m.market_cap.usd/1e9).toFixed(2)}B</strong></div>
            <div class="stat"><span>24h High</span><strong>$${m.high_24h.usd.toLocaleString()}</strong></div>
            <div class="stat"><span>24h Low</span><strong>$${m.low_24h.usd.toLocaleString()}</strong></div>
          </div>
        </div>
      </div>`;
  } catch (err) { errorMsg(out, 'Failed to fetch crypto data.'); }
});

// ---------- Dog ----------
document.getElementById('dog-btn').addEventListener('click', async () => {
  const out = document.getElementById('dog-result');
  loading(out);
  try {
    const d = await fetch('https://dog.ceo/api/breeds/image/random').then(r => r.json());
    out.innerHTML = `<img class="dog-img" src="${escape(d.message)}" alt="random dog" />`;
  } catch (err) { errorMsg(out, 'Failed to fetch dog.'); }
});

// ---------- Trivia ----------
document.getElementById('trivia-btn').addEventListener('click', async () => {
  const out = document.getElementById('trivia-result');
  loading(out);
  try {
    const d = await fetch('https://opentdb.com/api.php?amount=1&type=multiple').then(r => r.json());
    if (!d.results || !d.results.length) return errorMsg(out, 'No question available.');
    const q = d.results[0];
    const decode = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
    const answers = [...q.incorrect_answers, q.correct_answer]
      .map(a => ({ a, r: Math.random() }))
      .sort((x, y) => x.r - y.r)
      .map(x => x.a);
    const correct = decode(q.correct_answer);
    out.innerHTML = `
      <div class="trivia-meta">${escape(decode(q.category))} · ${escape(q.difficulty)}</div>
      <div class="trivia-q">${escape(decode(q.question))}</div>
      <div class="answers">
        ${answers.map(a => `<button class="answer-btn" data-answer="${escape(decode(a))}">${escape(decode(a))}</button>`).join('')}
      </div>`;
    out.querySelectorAll('.answer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.answer;
        out.querySelectorAll('.answer-btn').forEach(b => {
          b.disabled = true;
          if (b.dataset.answer === correct) b.classList.add('correct');
          else if (b === btn) b.classList.add('wrong');
        });
      });
    });
  } catch (err) { errorMsg(out, 'Failed to fetch trivia.'); }
});
