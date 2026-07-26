// State holding current two matchup cars
let currentMatchup = {
    carA: null,
    carB: null
};

// 1. Load Matchup Cars from Backend
async function loadMatchup() {
    try {
        const response = await fetch('/api/matchup');
        if (!response.ok) throw new Error("Failed to fetch matchup");

        const data = await response.json();
        currentMatchup.carA = data.carA;
        currentMatchup.carB = data.carB;

        // Render Car A
        document.getElementById('img_car_a').src = data.carA.image_url;
        document.getElementById('name_car_a').textContent = data.carA.car_name || `Car #${data.carA.id}`;
        document.getElementById('btn_car_a').onclick = () => submitVote(data.carA.id, data.carB.id);

        // Render Car B
        document.getElementById('img_car_b').src = data.carB.image_url;
        document.getElementById('name_car_b').textContent = data.carB.car_name || `Car #${data.carB.id}`;
        document.getElementById('btn_car_b').onclick = () => submitVote(data.carB.id, data.carA.id);

    } catch (err) {
        console.error("Matchup load error:", err);
    }
}

// 2. Submit Vote API Request
async function submitVote(winner_id, loser_id) {
    try {
        const response = await fetch('/api/vote', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ winner_id, loser_id })
        });

        if (!response.ok) throw new Error("Vote failed");

        // Immediately load a fresh matchup and update the leaderboard
        await loadMatchup();
        await loadLeaderboard();

    } catch (err) {
        console.error("Vote submission error:", err);
    }
}

// 3. Load Leaderboard Table
async function loadLeaderboard() {
    try {
        const response = await fetch('/api/get_cars'); // Assumes get_cars route returns full list
        if (!response.ok) return;

        const cars = await response.json();
        const tbody = document.getElementById('leaderboard_body');
        tbody.innerHTML = '';

        cars.forEach((car, index) => {
            const row = document.createElement('tr');
            row.className = 'hover:bg-gray-50 transition';
            row.innerHTML = `
            <td class="py-3 px-4 font-bold ${index === 0 ? 'text-amber-500' : 'text-gray-400'}">#${index + 1}</td>
            <td class="py-3 px-4 flex items-center gap-3">
              <img src="${car.image_url}" class="w-12 h-8 rounded object-cover" alt="${car.car_name || 'Car'}">
              <span class="font-semibold text-gray-900">${car.car_name || 'Car #' + car.id}</span>
            </td>
            <td class="py-3 px-4 font-mono font-medium">${Math.round(car.elo_rating)}</td>
            <td class="py-3 px-4 text-green-600 font-medium">${car.wins || 0}</td>
            <td class="py-3 px-4 text-gray-400">${car.losses || 0}</td>
          `;
            tbody.appendChild(row);
        });
    } catch (err) {
        console.error("Leaderboard error:", err);
    }
}

// Initial Load on Page Load
document.addEventListener('DOMContentLoaded', () => {
    loadMatchup();
    loadLeaderboard();
});
