const courtsContainer = document.getElementById('courts-container');

for (let court = 1; court <= 4; court += 1) {
  const card = document.createElement('article');
  card.className = 'rounded-xl border border-slate-200 bg-white p-5 shadow-sm';
  card.innerHTML = `
    <h2 class="text-lg font-semibold">Court ${court}</h2>
    <p class="mt-1 text-sm text-slate-500">Awaiting match data</p>
  `;
  courtsContainer.appendChild(card);
}
