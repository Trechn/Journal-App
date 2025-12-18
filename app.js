// Utility to create input elements

function createInput(type, attrs = {}) {

const input = document.createElement('input');

input.type = type;

Object.entries(attrs).forEach(([k, v]) => input.setAttribute(k, v));

return input;

}

function createRow(index) {

const tr = document.createElement('tr');

// Index cell

const tdIndex = document.createElement('td');

tdIndex.textContent = index;

tr.appendChild(tdIndex);

// Select checkbox

const tdSel = document.createElement('td');

tdSel.appendChild(createInput('checkbox'));

tr.appendChild(tdSel);

// Date

const tdDate = document.createElement('td');

tdDate.appendChild(createInput('date'));

tr.appendChild(tdDate);

// Time

const tdTime = document.createElement('td');

tdTime.appendChild(createInput('time'));

tr.appendChild(tdTime);

// Time in Trade

const tdTimeIn = document.createElement('td');

tdTimeIn.appendChild(createInput('text', { placeholder: 'e.g. 1h 30m' }));

tr.appendChild(tdTimeIn);

// Order Type

const tdOrder = document.createElement('td');

const selectOrder = document.createElement('select');

['Market', 'Limit', 'Stop', 'Limit/Stop'].forEach(option => {

const opt = document.createElement('option');

opt.value = option;

opt.textContent = option;

selectOrder.appendChild(opt);

});

tdOrder.appendChild(selectOrder);

tr.appendChild(tdOrder);

// CA

const tdCA = document.createElement('td');

tdCA.appendChild(createInput('text'));

tr.appendChild(tdCA);

// Strategy

const tdStrategy = document.createElement('td');

tdStrategy.appendChild(createInput('text'));

tr.appendChild(tdStrategy);

// Entry

const tdEntry = document.createElement('td');

tdEntry.appendChild(createInput('number', { step: 'any' }));

tr.appendChild(tdEntry);

// Stop Loss

const tdSL = document.createElement('td');

tdSL.appendChild(createInput('number', { step: 'any' }));

tr.appendChild(tdSL);

// Take Profit

const tdTP = document.createElement('td');

tdTP.appendChild(createInput('number', { step: 'any' }));

tr.appendChild(tdTP);

// BE Point

const tdBE = document.createElement('td');

tdBE.appendChild(createInput('text'));

tr.appendChild(tdBE);

// Win/Loss

const tdWL = document.createElement('td');

const selectWL = document.createElement('select');

['', 'Win', 'Loss', 'Partial Win'].forEach(option => {

const opt = document.createElement('option');

opt.value = option;

opt.textContent = option;

selectWL.appendChild(opt);

});

tdWL.appendChild(selectWL);

tr.appendChild(tdWL);

// Profit

const tdProfit = document.createElement('td');

tdProfit.appendChild(createInput('number', { step: 'any' }));

tr.appendChild(tdProfit);

// Gain%

const tdGain = document.createElement('td');

tdGain.appendChild(createInput('number', { step: 'any' }));

tr.appendChild(tdGain);

// Balance

const tdBalance = document.createElement('td');

tdBalance.appendChild(createInput('number', { step: 'any' }));

tr.appendChild(tdBalance);

// Screenshot

const tdScreenshot = document.createElement('td');

tdScreenshot.appendChild(createInput('file', { accept: 'image/*' }));

tr.appendChild(tdScreenshot);

return tr;

}

function reindex() {

const rows = document.querySelectorAll('#journalTable tbody tr');

rows.forEach((row, i) => {

row.children[0].textContent = i + 1;

});

}

// Add row button

const addRowBtn = document.getElementById('addRow');

addRowBtn.addEventListener('click', () => {

const tbody = document.querySelector('#journalTable tbody');

const row = createRow(tbody.children.length + 1);

tbody.appendChild(row);

});

// Delete selected

const deleteSelectedBtn = document.getElementById('deleteSelected');

deleteSelectedBtn.addEventListener('click', () => {

const tbody = document.querySelector('#journalTable tbody');

const rows = Array.from(tbody.children);

rows.forEach(row => {

const checkbox = row.querySelector('input[type="checkbox"]');

if (checkbox && checkbox.checked) row.remove();

});

reindex();

});

// Export CSV

const exportCsvBtn = document.getElementById('exportCsv');

exportCsvBtn.addEventListener('click', () => {

const headers = Array.from(document.querySelectorAll('thead th'))

.map(th => th.textContent.trim())

.filter(h => h !== 'Select');

const tbody = document.querySelector('#journalTable tbody');

const rows = Array.from(tbody.children);

const csv = [headers.join(',')];

rows.forEach(row => {

const cells = Array.from(row.children);

const rowData = [];

cells.forEach((cell, index) => {

if (index === 1) return; // Skip checkbox

const input = cell.querySelector('input, select');

// Screenshot file input: include filename

if (input?.type === 'file') {

rowData.push(`"${input.files[0]?.name || ''}"`);

return;

}

if (!input) {

rowData.push(`"${cell.textContent.trim()}"`);

} else {

rowData.push(`"${input.value || ''}"`);

}

});

csv.push(rowData.join(','));

});

const blob = new Blob([csv.join('\n')], { type: 'text/csv' });

const url = URL.createObjectURL(blob);

const a = document.createElement('a');

a.href = url;

a.download = 'trading-journal.csv';

document.body.appendChild(a);

a.click();

a.remove();

URL.revokeObjectURL(url);

});

// Create initial row on load

document.addEventListener('DOMContentLoaded', () => {

addRowBtn.click();

});

const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    tab.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

