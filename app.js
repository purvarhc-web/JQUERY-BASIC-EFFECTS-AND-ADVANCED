// app.js - Main Application Logic
// Orchestrates all modules - uses DataModule, ValidationModule, UIModule

$(document).ready(function () {

    // ─── Initialize ───────────────────────────────────────────────
    let currentCountries = DataModule.getCountries();
    refreshDropdown();
    showMenu();

    // ─── Refresh dropdown ─────────────────────────────────────────
    function refreshDropdown() {
        currentCountries = DataModule.getCountries();
        UIModule.populateDropdown($('#country-select'), currentCountries);
    }

    // ─── Show the menu ────────────────────────────────────────────
    function showMenu() {
        UIModule.showSection('menu-section');
        $('#menu-option-input').val('').focus();
        $('.menu-option').removeClass('active-option');
    }

    // ─── Menu Option Selection ────────────────────────────────────
    $('#go-btn').on('click', function () {
        processMenuInput();
    });

    $('#menu-option-input').on('keypress', function (e) {
        if (e.which === 13) processMenuInput();
    });

    // Click on menu options directly
    $('.menu-option').on('click', function () {
        const val = $(this).data('value');
        $('#menu-option-input').val(val);
        processMenuInput();
    });

    function processMenuInput() {
        const raw = $('#menu-option-input').val();
        const result = ValidationModule.validateMenuOption(raw, 1, 5);

        if (!result.valid) {
            UIModule.logMessage(result.message, 'error');
            UIModule.showAlert(result.message + '\n\nPlease enter a number from 1 to 5.');
            $('#menu-option-input').val('').focus();
            return;
        }

        UIModule.highlightMenuOption(result.value);
        UIModule.logMessage(`Menu option ${result.value} selected.`, 'info');

        // Route to the selected option
        switch (result.value) {
            case 1: doSelectCountry(); break;
            case 2: doAddCountry(); break;
            case 3: doRemoveCountry(); break;
            case 4: doViewHistory(); break;
            case 5: doExit(); break;
        }
    }

    // ─── OPTION 1: Select Country ─────────────────────────────────
    function doSelectCountry() {
        UIModule.showSection('select-section');
        refreshDropdown();
    }

    $('#select-confirm-btn').on('click', function () {
        const selected = $('#country-select').val();
        const result = ValidationModule.validateSelection(selected, currentCountries);

        if (!result.valid) {
            UIModule.logMessage(result.message, 'error');
            UIModule.showAlert(result.message);
            return;
        }

        // Save to file
        DataModule.saveSelection(selected);
        UIModule.logMessage(`✅ Country selected: ${selected}`, 'success');

        // Show alert exactly like image: "You have selected the country - India"
        UIModule.showAlert(`You have selected the country - ${selected}`, 'success', function () {
            UIModule.logMessage(`✔ Confirmation: "${selected}" saved to file successfully.`, 'success');
            showMenu();
        });
    });

    $('#select-back-btn').on('click', showMenu);

    // ─── OPTION 2: Add Country ────────────────────────────────────
    function doAddCountry() {
        UIModule.showSection('add-section');
        $('#add-country-input').val('').focus();
    }

    $('#add-confirm-btn').on('click', function () {
        const raw = $('#add-country-input').val();

        try {
            const valResult = ValidationModule.validateCountryName(raw);
            if (!valResult.valid) {
                UIModule.logMessage(valResult.message, 'error');
                UIModule.showAlert(valResult.message + '\n\nPlease enter a valid country name.');
                $('#add-country-input').focus();
                return;
            }

            const name = valResult.value;

            if (ValidationModule.isDuplicate(name, currentCountries)) {
                const msg = `❌ "${name}" already exists in the list!`;
                UIModule.logMessage(msg, 'error');
                UIModule.showAlert(msg);
                $('#add-country-input').val('').focus();
                return;
            }

            const added = DataModule.addCountry(name);
            if (added) {
                refreshDropdown();
                UIModule.logMessage(`✅ Country added: ${name}`, 'success');
                UIModule.showAlert(`✅ "${name}" has been added to the country list successfully!`, 'success', function () {
                    $('#add-country-input').val('');
                    showMenu();
                });
            } else {
                UIModule.showAlert('⚠ Could not add country. Please try again.');
            }
        } catch (e) {
            UIModule.logMessage('⚠ Unexpected error: ' + e.message, 'error');
            UIModule.showAlert('⚠ An unexpected error occurred. Returning to menu.');
            showMenu();
        }
    });

    $('#add-back-btn').on('click', showMenu);

    // ─── OPTION 3: Remove Country ─────────────────────────────────
    function doRemoveCountry() {
        UIModule.showSection('remove-section');
        refreshDropdown();
        UIModule.populateDropdown($('#remove-select'), currentCountries);
    }

    $('#remove-confirm-btn').on('click', function () {
        const selected = $('#remove-select').val();
        const result = ValidationModule.validateSelection(selected, currentCountries);

        if (!result.valid) {
            UIModule.logMessage(result.message, 'error');
            UIModule.showAlert(result.message);
            return;
        }

        UIModule.showConfirm(
            `Are you sure you want to remove "${selected}" from the list?`,
            function () {
                try {
                    const removed = DataModule.removeCountry(selected);
                    if (removed) {
                        refreshDropdown();
                        UIModule.logMessage(`🗑 Country removed: ${selected}`, 'warning');
                        UIModule.showAlert(`✅ "${selected}" has been removed from the country list.`, 'success', showMenu);
                    } else {
                        UIModule.showAlert('⚠ Could not remove. Country not found.');
                    }
                } catch (e) {
                    UIModule.logMessage('⚠ Unexpected error: ' + e.message, 'error');
                    UIModule.showAlert('⚠ An unexpected error occurred. Returning to menu.');
                    showMenu();
                }
            },
            showMenu
        );
    });

    $('#remove-back-btn').on('click', showMenu);

    // ─── OPTION 4: View History ───────────────────────────────────
    function doViewHistory() {
        UIModule.showSection('history-section');
        const history = DataModule.getHistory();
        UIModule.renderHistory(history);
        UIModule.logMessage(`📋 History loaded. ${history.length} record(s) found.`, 'info');
    }

    $('#history-back-btn').on('click', showMenu);

    $('#reset-history-btn').on('click', function () {
        UIModule.showConfirm('Reset all data and restore default countries?', function () {
            DataModule.resetData();
            refreshDropdown();
            UIModule.logMessage('🔄 Data reset to defaults.', 'warning');
            UIModule.showAlert('✅ All data has been reset to defaults.', 'success', showMenu);
        });
    });

    // ─── OPTION 5: Exit ───────────────────────────────────────────
    function doExit() {
        UIModule.showConfirm(
            'Are you sure you want to exit the application?',
            function () {
                UIModule.showSection('exit-section');
                UIModule.logMessage('👋 User exited the application.', 'info');
            },
            showMenu
        );
    }

    $('#restart-btn').on('click', function () {
        UIModule.logMessage('🔄 Application restarted.', 'info');
        refreshDropdown();
        showMenu();
    });

});
