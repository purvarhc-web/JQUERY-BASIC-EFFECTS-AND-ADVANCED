// ui.js - UI Module
// All DOM rendering and UI interactions - reusable display logic

const UIModule = (() => {

    // Populate the dropdown with countries
    function populateDropdown(selectEl, countries, selectedValue = '') {
        selectEl.empty();
        selectEl.append('<option value="">-- Select Country --</option>');
        $.each(countries, function (_, country) {
            const opt = $('<option></option>').val(country).text(country);
            if (country === selectedValue) opt.prop('selected', true);
            selectEl.append(opt);
        });
    }

    // Show alert dialog (custom styled, matching image)
    function showAlert(message, type = 'info', callback = null) {
        $('#alert-message').text(message);
        $('#alert-modal').fadeIn(200);
        $('#alert-ok-btn').off('click').on('click', function () {
            $('#alert-modal').fadeOut(200);
            if (typeof callback === 'function') callback();
        });
    }

    // Show confirmation dialog
    function showConfirm(message, onYes, onNo = null) {
        $('#confirm-message').text(message);
        $('#confirm-modal').fadeIn(200);
        $('#confirm-yes-btn').off('click').on('click', function () {
            $('#confirm-modal').fadeOut(200);
            if (typeof onYes === 'function') onYes();
        });
        $('#confirm-no-btn').off('click').on('click', function () {
            $('#confirm-modal').fadeOut(200);
            if (typeof onNo === 'function') onNo();
        });
    }

    // Show status message in the log area
    function logMessage(message, type = 'info') {
        const colors = {
            success: '#2e7d32',
            error: '#c62828',
            info: '#1565c0',
            warning: '#e65100'
        };
        const color = colors[type] || colors.info;
        const timestamp = new Date().toLocaleTimeString();
        const entry = $(`<div class="log-entry" style="color:${color}">
            <span class="log-time">[${timestamp}]</span> ${message}
        </div>`);
        $('#log-area').prepend(entry);
    }

    // Highlight the selected option in menu
    function highlightMenuOption(optionNum) {
        $('.menu-option').removeClass('active-option');
        $(`#menu-option-${optionNum}`).addClass('active-option');
    }

    // Show/Hide sections
    function showSection(sectionId) {
        $('.app-section').hide();
        $(`#${sectionId}`).fadeIn(300);
    }

    // Render history table
    function renderHistory(history) {
        const tbody = $('#history-tbody');
        tbody.empty();
        if (history.length === 0) {
            tbody.append('<tr><td colspan="3" style="text-align:center;color:#888;">No history yet.</td></tr>');
            return;
        }
        history.slice().reverse().forEach((item, idx) => {
            const date = new Date(item.timestamp);
            tbody.append(`<tr>
                <td>${history.length - idx}</td>
                <td>${item.country}</td>
                <td>${date.toLocaleString()}</td>
            </tr>`);
        });
    }

    return { populateDropdown, showAlert, showConfirm, logMessage, highlightMenuOption, showSection, renderHistory };
})();
