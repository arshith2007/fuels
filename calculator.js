const form = document.getElementById('fuelForm');
const roadFactors = { city: 0.85, normal: 1, highway: 1.10, mixed: 0.975 };
const roadNames = { city: 'City / heavy traffic', normal: 'Normal roads', highway: 'Highway', mixed: 'Mixed journey' };
const money = value => '₹ ' + value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function calculate() {
  const distance = Number(document.getElementById('distance').value);
  const mileage = Number(document.getElementById('mileage').value);
  const price = Number(document.getElementById('price').value);
  const road = document.getElementById('roadType').value;
  const fuel = document.getElementById('fuelType').value;

  if (!(distance > 0 && mileage > 0 && price > 0)) return;

  const adjusted = mileage * roadFactors[road];
  const quantity = distance / adjusted;
  const cost = quantity * price;

  document.getElementById('totalCost').textContent = money(cost);
  document.getElementById('litres').textContent = quantity.toFixed(2) + (fuel === 'CNG' ? ' kg' : ' L');
  document.getElementById('perKm').textContent = money(cost / distance);
  document.getElementById('adjustedMileage').textContent = adjusted.toFixed(1) + ' km/' + (fuel === 'CNG' ? 'kg' : 'L');
  document.getElementById('distanceOut').textContent = distance.toLocaleString('en-IN') + ' km';
  document.getElementById('fuelOut').textContent = fuel;
  document.getElementById('roadOut').textContent = roadNames[road];
  document.getElementById('priceOut').textContent = money(price) + (fuel === 'CNG' ? ' / kg' : ' / L');
}

form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
form.addEventListener('input', calculate);
form.addEventListener('change', calculate);
form.addEventListener('reset', () => setTimeout(calculate, 0));

calculate();
