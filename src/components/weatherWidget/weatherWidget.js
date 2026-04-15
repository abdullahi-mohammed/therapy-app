const WEATHER_MOOD_MESSAGES = {
    clear: 'Clear skies can support a calmer, lighter mood. Take advantage of the brighter moment if you can.',
    clouds: 'Cloudy weather can make the day feel quieter and slower. A short break or mindful pause may help.',
    rain: 'Rainy weather often pairs well with rest and reflection. Keep your pace gentle today.',
    drizzle: 'Light rain can be a good cue to slow down and reset.',
    snow: 'Cold weather can make energy dip. Stay warm and keep your day simple.',
    thunderstorm: 'Stormy weather can feel intense. Focus on grounding and steady routines.',
    mist: 'Low visibility days can feel muted. Small, comforting habits can help anchor your mood.',
    fog: 'Foggy weather can invite a slower rhythm. Give yourself a little extra patience.',
    default: 'Weather can influence energy and focus. Notice how today feels and respond with care.',
};

const WEATHER_ICONS = {
    clear: '☀️',
    clouds: '☁️',
    rain: '🌧️',
    drizzle: '🌦️',
    snow: '❄️',
    thunderstorm: '⛈️',
    mist: '🌫️',
    fog: '🌫️',
    default: '⛅',
};

function normalizeCondition(condition) {
    return String(condition || '').trim().toLowerCase();
}

export function getWeatherMoodMessage(condition) {
    const key = normalizeCondition(condition);

    if (!key) {
        return WEATHER_MOOD_MESSAGES.default;
    }

    const match = Object.keys(WEATHER_MOOD_MESSAGES).find((value) => key.includes(value));
    return WEATHER_MOOD_MESSAGES[match || 'default'];
}

function getWeatherIcon(condition) {
    const key = normalizeCondition(condition);
    const match = Object.keys(WEATHER_ICONS).find((value) => key.includes(value));
    return WEATHER_ICONS[match || 'default'];
}

function getWeatherIconSource(weather) {
    const icon = weather.iconUrl || weather.icon;

    if (typeof icon === 'string' && /^https?:\/\//i.test(icon)) {
        return { type: 'image', value: icon };
    }

    if (typeof icon === 'string' && /^\d{2}[dn]$/i.test(icon)) {
        return { type: 'image', value: `https://openweathermap.org/img/wn/${icon}@2x.png` };
    }

    return { type: 'emoji', value: getWeatherIcon(weather.condition) };
}

function getWeatherLoader(options) {
    if (typeof options.loadWeather === 'function') {
        return options.loadWeather;
    }

    if (typeof window.loadWeatherWithCache === 'function') {
        return window.loadWeatherWithCache;
    }

    if (typeof window.fetchWeatherWithCache === 'function') {
        return window.fetchWeatherWithCache;
    }

    return null;
}

function setHidden(element, hidden) {
    if (!element) {
        return;
    }

    element.hidden = hidden;
}

function setText(element, value) {
    if (!element) {
        return;
    }

    element.textContent = value;
}

function renderWeather(root, weather) {
    const iconElement = root.querySelector('[data-weather-icon]');
    const temperatureElement = root.querySelector('[data-weather-temperature]');
    const descriptionElement = root.querySelector('[data-weather-description]');
    const locationElement = root.querySelector('[data-weather-location]');
    const feelsLikeElement = root.querySelector('[data-weather-feels-like]');
    const humidityElement = root.querySelector('[data-weather-humidity]');
    const pressureElement = root.querySelector('[data-weather-pressure]');
    const moodMessageElement = root.querySelector('[data-weather-mood-message]');

    if (!weather) {
        return;
    }

    const icon = getWeatherIconSource(weather);

    if (iconElement) {
        if (icon.type === 'image') {
            iconElement.textContent = '';
            iconElement.style.backgroundImage = `url("${icon.value}")`;
            iconElement.style.backgroundSize = 'cover';
            iconElement.style.backgroundPosition = 'center';
        } else {
            iconElement.style.backgroundImage = '';
            iconElement.style.backgroundSize = '';
            iconElement.style.backgroundPosition = '';
            iconElement.textContent = String(icon.value);
        }
    }

    setText(temperatureElement, `${weather.temperature}°`);
    setText(descriptionElement, String(weather.description || '').toLowerCase());
    setText(locationElement, String(weather.location || ''));
    setText(feelsLikeElement, `Feels like ${weather.feelsLike}°`);
    setText(humidityElement, `${weather.humidity}%`);
    setText(pressureElement, `${weather.pressure} hPa`);
    setText(moodMessageElement, getWeatherMoodMessage(weather.condition));
}

async function loadWeather(root, state, options) {
    const loader = getWeatherLoader(options);
    const loadingState = root.querySelector('[data-weather-loading]');
    const errorState = root.querySelector('[data-weather-error]');
    const errorMessage = root.querySelector('[data-weather-error-message]');
    const contentState = root.querySelector('[data-weather-content]');
    const notice = root.querySelector('[data-weather-notice]');

    setHidden(notice, true);
    setHidden(errorState, true);
    setHidden(contentState, false);
    setHidden(loadingState, false);

    try {
        if (!loader) {
            throw new Error('Weather API is not configured.');
        }

        const weather = await loader();
        state.weather = weather;
        state.error = null;
        setHidden(loadingState, true);
        setHidden(errorState, true);
        if (errorMessage) {
            errorMessage.textContent = '';
        }
        setHidden(contentState, false);
        renderWeather(root, weather);
    } catch (error) {
        state.error = error instanceof Error ? error.message : 'Failed to load weather';
        state.weather = null;
        setHidden(loadingState, true);

        if (errorMessage) {
            errorMessage.textContent = state.error;
        }
        setHidden(errorState, false);
    }
}

export function initWeatherWidget(root = document.querySelector('[data-weather-widget]'), options = {}) {
    if (!root) {
        return null;
    }

    const state = {
        weather: null,
        error: null,
    };

    const refreshButton = root.querySelector('[data-weather-refresh]');
    const retryButton = root.querySelector('[data-weather-retry]');
    const loadingState = root.querySelector('[data-weather-loading]');
    const errorState = root.querySelector('[data-weather-error]');
    const contentState = root.querySelector('[data-weather-content]');
    const notice = root.querySelector('[data-weather-notice]');

    const showConfiguredNotice = () => {
        setHidden(notice, false);
        setHidden(loadingState, true);
        setHidden(errorState, true);
        setHidden(contentState, false);
    };

    const refresh = async () => {
        const clearCache = typeof options.clearCache === 'function'
            ? options.clearCache
            : () => window.localStorage?.removeItem('weatherCache');

        clearCache();
        await loadWeather(root, state, options);
    };

    if (typeof getWeatherLoader(options) !== 'function') {
        showConfiguredNotice();
    } else {
        void refresh();
    }

    refreshButton?.addEventListener('click', () => void refresh());
    retryButton?.addEventListener('click', () => void refresh());

    return {
        refresh,
        get state() {
            return { ...state };
        },
    };
}