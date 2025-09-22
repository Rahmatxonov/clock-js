const clock = document.querySelector('.clock');
const hour = document.createElement('div');
const minute = document.createElement('div');
const second = document.createElement('div');
const currentDay = document.createElement('div');
const years = document.querySelector('.years');
const fullYear = document.createElement('div');
const fragment = document.createDocumentFragment();
const pmamCreate = document.createElement('span');

const days = [
  'Yakashanba',
  'Dushanba',
  'Seshanba',
  'Chorshanba',
  'Payshanba',
  'Juma',
  'Shanba',
];

hour.classList.add('hour');
minute.classList.add('minute');
second.classList.add('second');

function updateClock() {
  const data = new Date();
  console.log(data);

  hour.textContent = data.getHours().toString().padStart(2, '0');
  minute.textContent = data.getMinutes().toString().padStart(2, '0');
  second.textContent = data.getSeconds().toString().padStart(2, '0');

  const pmam = hour >= 12 ? 'AM' : 'PM';
  pmamCreate.textContent = pmam;
}

function updateDay() {
  const data = new Date();
  const dayName = days[data.getDay()];
  currentDay.textContent = dayName;

  fullYear.textContent = `${data.getDate().toString().padStart(2, '0')} / ${data
    .getMonth()
    .toString()
    .padStart(2, '0')} / ${data.getFullYear().toString().padStart(2, '0')}`;
}

updateDay();

fragment.appendChild(hour);
fragment.appendChild(minute);
fragment.appendChild(second);
years.appendChild(currentDay);
years.appendChild(fullYear);
years.appendChild(pmamCreate);

clock.append(fragment);

setInterval(updateClock, 1000);
updateClock();
