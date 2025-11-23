// Fake database stored in browser localStorage

function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function load(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
        console.error("Error loading data for key:", key, e);
        return [];
    }
}
