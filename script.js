

function replaceDateWithDuration(element) {
  const dateString = element.getAttribute('data-date');
  const dateSince = new Date(dateString);
  const diffInMs = new Date().getTime() - dateSince.getTime();

  const diffInYears = diffInMs / 1000 / 60 / 60 / 24 / 365;

  const precision = Number(element.getAttribute('data-date-precision') ?? 1);

  element.innerHTML = `${diffInYears.toFixed(precision)} years`;
}

document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('[data-date]');
  for (const element of elements) {
    replaceDateWithDuration(element);
  }

  const year = document.getElementById('year');
  if (year) {
    year.innerHTML = new Date().getFullYear();
  }
});
