const price = { kitchen: 82000, living: 46000, storage: 55000, table: 39000 };
const materialFactor = { oak: 1.24, walnut: 1.37, linen: 1, olive: 1.11 };
const formatter = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const kind = document.querySelector('#kind');
const width = document.querySelector('#width');
const material = document.querySelector('#material');
const hardware = document.querySelector('#hardware');
const estimate = document.querySelector('#estimate');

function calculate() {
  estimate.textContent = width.validity.valid
    ? formatter.format(Math.round(price[kind.value] * (width.valueAsNumber / 100) * materialFactor[material.value] * Number(hardware.value) / 500) * 500)
    : 'Укажите ширину от 60 до 600 см';
}

function goToCalculator(field) {
  calculate();
  field.focus({ preventScroll: true });
  document.querySelector('#calculator').scrollIntoView();
}

document.querySelector('#config').addEventListener('input', calculate);
document.querySelector('#config').addEventListener('submit', event => event.preventDefault());
for (const button of document.querySelectorAll('[data-type]')) {
  button.addEventListener('click', () => {
    kind.value = button.dataset.type;
    goToCalculator(kind);
  });
}

const filters = [...document.querySelectorAll('[data-category]')];
const items = [...document.querySelectorAll('[data-item-category]')];
for (const button of filters) {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    let visible = 0;
    for (const item of items) {
      item.hidden = Boolean(category && item.dataset.itemCategory !== category);
      visible += Number(!item.hidden);
    }
    document.querySelector('.items').classList.toggle('is-filtered', Boolean(category));
    document.querySelector('#catalog-status').textContent = 'Показано изделий: ' + visible;
  });
}

const dialog = document.querySelector('#material-dialog');
const use = document.querySelector('#use-material');
for (const button of document.querySelectorAll('[data-material]')) {
  button.addEventListener('click', () => {
    document.querySelector('#sample-preview').className = 'sample ' + button.dataset.material;
    document.querySelector('#sample-name').textContent = button.dataset.name;
    document.querySelector('#sample-description').textContent = button.dataset.description;
    use.dataset.choice = button.dataset.material;
    dialog.showModal();
  });
}
document.querySelector('.dismiss').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
use.addEventListener('click', () => {
  material.value = use.dataset.choice;
  dialog.close();
  goToCalculator(material);
});

document.querySelector('#request').addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const status = document.querySelector('#status');
  status.textContent = 'Демо-заявка: ' + values.get('room') + ', ' + values.get('time').toLowerCase() + '. Данные не отправлены.';
  status.hidden = false;
});
calculate();
