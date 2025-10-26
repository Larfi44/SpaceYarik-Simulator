let currentLanguage = 'en';

const translations = {
    en: {
        title: "SpaceYarik Simulator"
    },
    ru: {
        title: "Симулятор SpaceYarik"
    }
};

function setLanguage(lang) {
    currentLanguage = lang;
    updateUI();
}

function getTranslation(key) {
    return translations[currentLanguage][key] || key;
}

function updateUI() {
    document.title = getTranslation('title');
}

updateUI();