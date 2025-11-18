function calculatePotentialWinnings(stake, odds) {
    if (stake <= 0 || odds <= 1) {
        throw new Error("Invalid stake or odds");
    }
    return stake * odds;
}

function calculateProfit(stake, odds) {
    const potentialWinnings = calculatePotentialWinnings(stake, odds);
    return potentialWinnings - stake;
}

function saveBettingData(data) {
    let history = JSON.parse(localStorage.getItem('bettingHistory')) || [];
    history.unshift(data);
    if (history.length > 5) {
        history = history.slice(0, 5);
    }
    localStorage.setItem('bettingHistory', JSON.stringify(history));
    displayBettingData();
}

function loadBettingData() {
    return JSON.parse(localStorage.getItem('bettingHistory') || '[]');
}

function displayBettingData() {
    const history = loadBettingData();
    const historyList = document.getElementById('history-list');

    if (history.length === 0) {
        historyList.innerHTML = '<li style="text-align: center; color: #999;">Історія порожня</li>';
        return;
    }

    historyList.innerHTML = history.map((bet, index) => `
        <li class="history-item">
            <div><strong>${index + 1}.</strong> ${bet.gameType}</div>
            <div>Ставка: ${bet.stake} ₴ × ${bet.odds}</div>
            <div>Виграш: ${bet.potentialWin} ₴ (прибуток: ${bet.profit} ₴)</div>
            <div style="font-size: 0.8em; color: #666;">${bet.date}</div>
        </li>
    `).join('');
}

function clearBettingData() {
    localStorage.removeItem('bettingHistory');
    displayBettingData();
}

function validateInput(stake, odds) {
    const errors = [];
    if (isNaN(stake) || stake <= 0) {
        errors.push("Ставка повинна бути додатним числом.");
    }

    if (isNaN(odds) || odds < 1.01) {
        errors.push("Коефіцієнт повинен бути не менше 1.01.");
    }

    return errors;
}

function calculateRealTime() {
    const stake = parseFloat(document.getElementById('stake').value);
    const odds = parseFloat(document.getElementById('odds').value);
    const gameType = document.getElementById('sport-type').value;

    if (!stake || !odds || !gameType) {
        document.getElementById('result').style.display = 'none';
        return;
    }

    try {
        const potentialWin = calculatePotentialWinnings(stake, odds);
        const profit = calculateProfit(stake, odds);

        document.getElementById('result').style.display = 'block';
        document.getElementById('potential-win').textContent = potentialWin.toFixed(2);
        document.getElementById('profit').textContent = profit.toFixed(2);
        document.getElementById('game-type-result').textContent =
            document.querySelector(`#sport-type option[value="${gameType}"]`).textContent;
    } catch (error) {
        console.error('Помилка розрахунку:', error);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    displayBettingData();

    document.getElementById('stake').addEventListener('input', calculateRealTime);
    document.getElementById('odds').addEventListener('input', calculateRealTime);
    document.getElementById('sport-type').addEventListener('change', calculateRealTime);

    document.getElementById('betting-form').addEventListener('submit', function (event) {
        event.preventDefault();
        const stake = parseFloat(document.getElementById('stake').value);
        const odds = parseFloat(document.getElementById('odds').value);
        const gameType = document.getElementById('sport-type').value;
        const gameTypeName = document.querySelector(`#sport-type option[value="${gameType}"]`).textContent;

        const errors = validateInput(stake, odds);
        if (errors.length > 0) {
            document.getElementById('result').style.display = 'block';
            document.getElementById('result').innerHTML = `
                <h3 style="color: #f44336;">Помилка!</h3>
                <p>${errors.join('<br>')}</p>
            `;
            return;
        }

        try {
            const potentialWin = calculatePotentialWinnings(stake, odds);
            const profit = calculateProfit(stake, odds);

            document.getElementById('result').style.display = 'block';
            document.getElementById('result').innerHTML = `
                <h3>Результат розрахунку:</h3>
                <p><strong>Потенційний виграш:</strong> <span id="potential-win">${potentialWin.toFixed(2)}</span> ₴</p>
                <p><strong>Чистий прибуток:</strong> <span id="profit">${profit.toFixed(2)}</span> ₴</p>
                <p><strong>Тип гри:</strong> <span id="game-type-result">${gameTypeName}</span></p>
            `;

            const betData = {
                gameType: gameTypeName,
                stake: stake,
                odds: odds,
                potentialWin: potentialWin.toFixed(2),
                profit: profit.toFixed(2),
                date: new Date().toLocaleString('uk-UA')
            };

            saveBettingData(betData);

        } catch (error) {
            console.error('Помилка розрахунку:', error);
            document.getElementById('result').style.display = 'block';
            document.getElementById('result').innerHTML = `
                <h3 style="color: #f44336;">Помилка!</h3>
                <p>${error.message}</p>
            `;
        }
    });

    // Очистка історії
    const clearHistoryBtn = document.getElementById('clear-history');
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', function () {
            if (confirm('Ви впевнені, що хочете очистити історію?')) {
                clearBettingData();
            }
        });
    }
});