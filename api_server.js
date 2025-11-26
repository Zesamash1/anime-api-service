const http = require('http');
const url = require('url');

// Дані, які ми будемо видавати (на основі ваших попередніх даних)
const ANIME_FACTS = [
    { id: 1, title: "Гроші", text: "Індустрія аніме генерує понад $20 млрд на рік." },
    { id: 2, title: "Sazae-san", text: "Найдовше аніме (8000+ серій), транслюється з 1969 року." },
    { id: 3, title: "Великі очі", text: "Стиль великих очей популяризований Осаму Тезукою під впливом Діснея." },
    { id: 4, title: "Фреймрейт", text: "Більшість аніме використовує 8-12 кадрів/сек (для економії), а не стандартні 24." },
];

// ВАЖЛИВО: Використовуємо порт, який надасть Render, або 3000 локально.
const port = process.env.PORT || 3000; 

const server = http.createServer((req, res) => {
    
    // CORS: Дозволяємо доступ з будь-якого сайту (вашого клієнта на Render)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    const parsedUrl = url.parse(req.url, true);

    // Маршрут для отримання випадкового факту
    if (parsedUrl.pathname === '/api/random-fact' && req.method === 'GET') {
        
        // Логіка вибору випадкового факту
        const randomIndex = Math.floor(Math.random() * ANIME_FACTS.length);
        const randomFact = ANIME_FACTS[randomIndex];

        res.statusCode = 200;
        res.end(JSON.stringify(randomFact));
    } 
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            error: 'Route not found. Use /api/random-fact'
        }));
    }
});

// Слухаємо '0.0.0.0' для роботи в контейнерному середовищі (Render)
server.listen(port, '0.0.0.0', () => {
    console.log(`Anime API Server running on port ${port}`);
});