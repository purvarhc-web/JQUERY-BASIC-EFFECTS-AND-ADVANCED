// data.js - Data Module (File Handling Simulation)
// Simulates file handling using localStorage as persistent storage

const DataModule = (() => {
    const FILE_KEY = 'country_app_data';

    // Default countries list (simulates reading from a file)
    const defaultCountries = [
        "Afghanistan", "Argentina", "Australia", "Bangladesh", "Brazil",
        "Canada", "China", "Egypt", "France", "Germany",
        "India", "Indonesia", "Iran", "Iraq", "Italy",
        "Japan", "Kenya", "Malaysia", "Mexico", "Nepal",
        "Netherlands", "New Zealand", "Nigeria", "Norway", "Pakistan",
        "Philippines", "Poland", "Portugal", "Russia", "Saudi Arabia",
        "South Africa", "South Korea", "Spain", "Sri Lanka", "Sweden",
        "Switzerland", "Thailand", "Turkey", "Ukraine", "United Kingdom",
        "United States", "Vietnam"
    ];

    // Read data from "file" (localStorage)
    function readFile() {
        try {
            const raw = localStorage.getItem(FILE_KEY);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch (e) {
            console.error("File read error:", e);
            return null;
        }
    }

    // Write data to "file" (localStorage)
    function writeFile(data) {
        try {
            localStorage.setItem(FILE_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error("File write error:", e);
            return false;
        }
    }

    // Initialize file if not exists
    function initFile() {
        const existing = readFile();
        if (!existing) {
            const initialData = {
                countries: [...defaultCountries],
                history: [],
                lastSelected: null
            };
            writeFile(initialData);
            return initialData;
        }
        return existing;
    }

    // Get all countries
    function getCountries() {
        const data = initFile();
        return data.countries || [];
    }

    // Add a country to file
    function addCountry(name) {
        const data = initFile();
        if (!data.countries.includes(name)) {
            data.countries.push(name);
            data.countries.sort();
            writeFile(data);
            return true;
        }
        return false;
    }

    // Remove a country from file
    function removeCountry(name) {
        const data = initFile();
        const idx = data.countries.indexOf(name);
        if (idx !== -1) {
            data.countries.splice(idx, 1);
            writeFile(data);
            return true;
        }
        return false;
    }

    // Save selection to history
    function saveSelection(country) {
        const data = initFile();
        data.lastSelected = country;
        data.history.push({ country, timestamp: new Date().toISOString() });
        if (data.history.length > 50) data.history.shift(); // keep last 50
        writeFile(data);
    }

    // Get selection history
    function getHistory() {
        const data = initFile();
        return data.history || [];
    }

    // Reset all data
    function resetData() {
        localStorage.removeItem(FILE_KEY);
        initFile();
    }

    return { getCountries, addCountry, removeCountry, saveSelection, getHistory, resetData };
})();
