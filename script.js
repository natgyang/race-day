let registeredEarly = true;

function setEarly(val) {
  registeredEarly = val;
  document.getElementById('early-btn').classList.toggle('active', val);
  document.getElementById('late-btn').classList.toggle('active', !val);
}

function register() {
  const age = parseInt(document.getElementById('age-input').value);
  if (isNaN(age) || age < 1) return;

  let raceNumber = Math.floor(Math.random() * 1000);
  if (age > 18 && registeredEarly) raceNumber += 1000;

  let time = '';
  let desc = '';

  if (age > 18 && registeredEarly) {
    time = '9:30 AM';
    desc = 'Early adult registration';
  } else if (age > 18 && !registeredEarly) {
    time = '11:00 AM';
    desc = 'Late adult registration';
  } else if (age < 18) {
    time = '12:30 PM';
    desc = 'Youth registration';
  } else {
    time = '—';
    desc = 'Please see the registration desk';
    raceNumber = '???';
  }

  document.getElementById('result-number').textContent = raceNumber;
  document.getElementById('result-time').textContent = time ? `Start time: ${time}` : '';
  document.getElementById('result-desc').textContent = desc;
  document.getElementById('result').style.display = 'block';
}

document.getElementById('age-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') register();
});