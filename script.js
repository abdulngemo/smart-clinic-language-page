const translations = {
    en: {
        title: "Welcome to Smart Clinic",
        description: "Please select your preferred language",
        note: "Language can be changed at any time."
    },
    af: {
        title: "Welkom by Smart Clinic",
        description: "Kies asseblief jou voorkeurtaal",
        note: "Taal kan enige tyd verander word."
    },
    zu: {
        title: "Siyakwamukela eSmart Clinic",
        description: "Sicela ukhethe ulimi oluthandayo",
        note: "Ulimi lungashintshwa noma nini."
    },
    xh: {
        title: "Wamkelekile kwiSmart Clinic",
        description: "Nceda ukhethe ulwimi oluthandayo",
        note: "Ulwimi lungatshintshwa nanini na."
    },
    fr: {
        title: "Bienvenue à Smart Clinic",
        description: "Veuillez sélectionner votre langue",
        note: "La langue peut être changée à tout moment."
    },
    es: {
        title: "Bienvenido a Smart Clinic",
        description: "Seleccione su idioma preferido",
        note: "El idioma se puede cambiar en cualquier momento."
    }
};

function setLanguage(lang) {
    document.getElementById("title").innerText = translations[lang].title;
    document.getElementById("description").innerText = translations[lang].description;
    document.getElementById("note").innerText = translations[lang].note;
}