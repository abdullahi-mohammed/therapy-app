import { fetchWeatherWithCache } from '../util/weatherService.ts';
import { initWeatherWidget } from '../components/weatherWidget/weatherWidget.js';

const MOOD_KEY = 'moodEntries';
const JOURNAL_KEY = 'journalEntries';
const CHAT_KEY = 'chatSessions';

const ui = {
    chatCount: document.getElementById('chat-count'),
    journalCount: document.getElementById('journal-count'),
    moodCount: document.getElementById('mood-count'),
    chart: document.getElementById('mood-chart'),
    chartEmpty: document.getElementById('chart-empty'),
    recentMoods: document.getElementById('recent-moods'),
    recentEmpty: document.getElementById('recent-empty'),
    openMoodModal: document.getElementById('open-mood-modal'),
    moodModal: document.getElementById('mood-modal'),
    closeMoodModal: document.getElementById('close-mood-modal'),
    cancelMood: document.getElementById('cancel-mood'),
    moodForm: document.getElementById('mood-form'),
    moodName: document.getElementById('mood-name'),
    moodEmoji: document.getElementById('mood-emoji'),
    moodIntensity: document.getElementById('mood-intensity'),
    moodNotes: document.getElementById('mood-notes'),
};

function readArray(key) {
    const value = localStorage.getItem(key);
    if (!value) {
        return [];
    }

    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeArray(key, entries) {
    localStorage.setItem(key, JSON.stringify(entries));
}

function setTextContent(element, value) {
    if (element) {
        element.textContent = value;
    }
}

function getMoodEntries() {
    return readArray(MOOD_KEY)
        .filter((entry) => entry && entry.date)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

function getChartData(entries) {
    const days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i -= 1) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        date.setHours(0, 0, 0, 0);
        days.push(date);
    }

    return days.map((day) => {
        const dayEntries = entries.filter((entry) => {
            const entryDate = new Date(entry.date);
            return (
                entryDate.getFullYear() === day.getFullYear() &&
                entryDate.getMonth() === day.getMonth() &&
                entryDate.getDate() === day.getDate()
            );
        });

        const average = dayEntries.length
            ? dayEntries.reduce((sum, current) => sum + Number(current.intensity || 0), 0) / dayEntries.length
            : null;

        return {
            label: day.toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
            intensity: average === null ? null : Number(average.toFixed(1)),
        };
    });
}

function renderChart(entries) {
    const data = getChartData(entries);
    const points = [];
    const width = 800;
    const height = 300;
    const padding = { top: 30, right: 35, bottom: 42, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    const stepX = chartWidth / 6;

    if (!entries.length) {
        ui.chart.setAttribute('hidden', 'true');
        ui.chartEmpty.hidden = false;
        ui.chart.innerHTML = '';
        return;
    }

    ui.chart.removeAttribute('hidden');
    ui.chartEmpty.hidden = true;

    const grid = [2, 4, 6, 8, 10]
        .map((level) => {
            const y = padding.top + chartHeight - (level / 10) * chartHeight;
            return `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="#dbe5f0" stroke-dasharray="4 5" />`;
        })
        .join('');

    const labels = data
        .map((item, index) => {
            const x = padding.left + index * stepX;
            return `<text x="${x}" y="${height - 15}" text-anchor="middle" fill="#64748b" font-size="12">${item.label}</text>`;
        })
        .join('');

    data.forEach((item, index) => {
        if (item.intensity === null) {
            return;
        }

        const x = padding.left + index * stepX;
        const y = padding.top + chartHeight - (item.intensity / 10) * chartHeight;
        points.push({ x, y, value: item.intensity });
    });

    const polyline = points
        .map((point) => `${point.x},${point.y}`)
        .join(' ');

    const dots = points
        .map(
            (point) =>
                `<circle cx="${point.x}" cy="${point.y}" r="4" fill="#2563eb"><title>Intensity: ${point.value}</title></circle>`
        )
        .join('');

    ui.chart.innerHTML = `
    <rect x="0" y="0" width="${width}" height="${height}" fill="#f8fbff"></rect>
    ${grid}
    <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="#94a3b8" />
    <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="#94a3b8" />
    ${polyline ? `<polyline points="${polyline}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></polyline>` : ''}
    ${dots}
    ${labels}
  `;
}

function formatDate(dateValue) {
    const date = new Date(dateValue);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}

function renderRecentMoods(entries) {
    const recent = [...entries].slice(-5).reverse();

    if (!recent.length) {
        ui.recentMoods.innerHTML = '';
        ui.recentEmpty.hidden = false;
        return;
    }

    ui.recentEmpty.hidden = true;
    ui.recentMoods.innerHTML = recent
        .map((entry) => {
            const notes = entry.notes
                ? `<p class="recent-notes">${escapeHtml(entry.notes)}</p>`
                : '';

            return `
        <article class="recent-item">
          <div class="recent-left">
            <span class="recent-emoji" aria-hidden="true">${entry.emoji || '🙂'}</span>
            <div>
              <p class="recent-mood">${escapeHtml(entry.mood || 'mood')}</p>
              <p class="recent-date">${formatDate(entry.date)}</p>
            </div>
          </div>
          <div>
            <p class="recent-intensity">Intensity: ${Number(entry.intensity || 0)}/10</p>
            ${notes}
          </div>
        </article>
      `;
        })
        .join('');
}

function updateCounts(moodEntries) {
    const journalEntries = readArray(JOURNAL_KEY);
    const chatSessions = readArray(CHAT_KEY);

    setTextContent(ui.chatCount, `${chatSessions.length} sessions`);
    setTextContent(ui.journalCount, `${journalEntries.length} entries`);
    setTextContent(ui.moodCount, `${moodEntries.length} logged`);
}

function refreshDashboard() {
    const moodEntries = getMoodEntries();
    updateCounts(moodEntries);
    renderChart(moodEntries);
    renderRecentMoods(moodEntries);
}

function openMoodModal() {
    ui.moodModal.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeMoodModal() {
    ui.moodModal.hidden = true;
    document.body.style.overflow = '';
}

function saveMoodEntry(event) {
    event.preventDefault();
    const intensity = Number(ui.moodIntensity.value);

    if (Number.isNaN(intensity) || intensity < 1 || intensity > 10) {
        ui.moodIntensity.focus();
        return;
    }

    const entries = getMoodEntries();
    entries.push({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        mood: ui.moodName.value,
        emoji: ui.moodEmoji.value,
        intensity,
        notes: ui.moodNotes.value.trim(),
    });

    writeArray(MOOD_KEY, entries);
    ui.moodForm.reset();
    ui.moodIntensity.value = '5';
    closeMoodModal();
    refreshDashboard();
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

ui.openMoodModal.addEventListener('click', openMoodModal);
ui.closeMoodModal.addEventListener('click', closeMoodModal);
ui.cancelMood.addEventListener('click', closeMoodModal);
ui.moodForm.addEventListener('submit', saveMoodEntry);
window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !ui.moodModal.hidden) {
        closeMoodModal();
    }
});

initWeatherWidget(document.querySelector('[data-weather-widget]'), {
    loadWeather: fetchWeatherWithCache,
    clearCache: () => localStorage.removeItem('weatherCache'),
});

refreshDashboard();
