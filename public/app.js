const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const rates = { cpu: 1.2, memory: .35, storage: 1.5, database: 3.5, bandwidth: 2, paasBase: 850, saasSeat: 220 };
const el = id => document.getElementById(id);

function recommendationFor(values) {
  const { appType, control, users, sensitivity, traffic } = values;
  let service = 'PaaS', serviceDetail = 'Platform as a Service';
  if (control === 'high' || appType === 'data') { service = 'IaaS'; serviceDetail = 'Infrastructure as a Service'; }
  if (control === 'low' || appType === 'collaboration') { service = 'SaaS'; serviceDetail = 'Software as a Service'; }
  let deployment = sensitivity === 'high' ? 'Hybrid cloud' : users > 1000 || traffic === 'seasonal' ? 'Public cloud' : 'Public cloud';
  const reasons = [];
  reasons.push(service === 'IaaS' ? 'Infrastructure control supports your custom runtime and resource choices.' : service === 'PaaS' ? 'Managed runtime lets your team focus on application code instead of server administration.' : 'A ready-to-use application minimizes setup and maintenance work.');
  reasons.push(sensitivity === 'high' ? 'Sensitive information can stay in a controlled private environment while scalable workloads use public resources.' : 'A public-cloud deployment offers resource pooling and pay-for-use economics.');
  reasons.push(traffic === 'steady' ? 'Stable traffic makes a predictable baseline capacity practical.' : 'Variable demand benefits from rapid elasticity and automatic scaling.');
  return { service, serviceDetail, deployment, reasons };
}

function renderRecommendation() {
  const values = { appType: el('appType').value, control: el('control').value, users: Number(el('users').value), sensitivity: el('sensitivity').value, traffic: el('traffic').value };
  const result = recommendationFor(values);
  el('recommendation').innerHTML = `<p class="result-label">Recommended strategy</p><h3 class="model-name">${result.service}</h3><p class="model-sub">${result.serviceDetail} · ${result.deployment}</p><ul class="why-list">${result.reasons.map(reason => `<li>${reason}</li>`).join('')}</ul><span class="tag">${values.users.toLocaleString('en-IN')} estimated users</span>`;
  const model = result.service.toLowerCase();
  el('costModel').value = model;
  updateCostVisibility();
  calculateCost();
}

function updateCostVisibility() {
  const model = el('costModel').value;
  el('infra-inputs').style.display = model === 'saas' ? 'none' : 'grid';
  el('seats').closest('label').style.display = model === 'saas' ? 'grid' : 'none';
}

function calculateCost() {
  const model = el('costModel').value;
  const values = { vcpu: Number(el('vcpu').value), memory: Number(el('memory').value), storage: Number(el('storage').value), database: Number(el('database').value), bandwidth: Number(el('bandwidth').value), seats: Number(el('seats').value) };
  const hours = 730;
  let parts = [];
  if (model === 'iaas') {
    parts = [['Compute', values.vcpu * hours * rates.cpu], ['Memory', values.memory * hours * rates.memory], ['Object storage', values.storage * rates.storage], ['Managed database', values.database * rates.database], ['Outbound bandwidth', values.bandwidth * rates.bandwidth]];
  } else if (model === 'paas') {
    parts = [['Managed application platform', rates.paasBase], ['Object storage', values.storage * rates.storage], ['Managed database', values.database * rates.database], ['Outbound bandwidth', values.bandwidth * rates.bandwidth]];
  } else {
    parts = [['SaaS subscriptions', values.seats * rates.saasSeat], ['Included platform operations', 0]];
  }
  const total = parts.reduce((sum, [, amount]) => sum + amount, 0);
  el('total-cost').textContent = money.format(total);
  el('cost-caption').textContent = `${model.toUpperCase()} estimate · 30-day billing month`;
  el('cost-breakdown').innerHTML = parts.map(([label, amount]) => `<div class="breakdown-row"><span>${label}</span><b>${money.format(amount)}</b></div>`).join('');
}

function simulate() {
  const seed = Math.max(0, Math.min(99, Number(el('rollSeed').value) || 0));
  const baseline = Math.max(10, Number(el('baseline').value) || 120);
  const capacity = Math.max(10, Number(el('capacity').value) || 150);
  const threshold = Number(el('threshold').value);
  const peakMultiplier = 1.65 + (seed % 19) / 50;
  const demands = Array.from({ length: 24 }, (_, hour) => {
    const daytime = Math.max(0, Math.sin((hour - 7) * Math.PI / 12));
    const evening = Math.max(0, Math.sin((hour - 15) * Math.PI / 9)) * .32;
    const deterministicVariation = ((seed * (hour + 3)) % 17) - 8;
    return Math.max(10, Math.round(baseline * (0.42 + daytime * (peakMultiplier - .42) + evening) + deterministicVariation));
  });
  const instances = demands.map(demand => Math.max(1, Math.ceil(demand / (capacity * threshold))));
  const peak = Math.max(...demands), maximum = Math.max(...instances);
  const avgUse = Math.round(demands.reduce((sum, demand, i) => sum + demand / (instances[i] * capacity), 0) / 24 * 100);
  el('peak-demand').textContent = `${peak.toLocaleString('en-IN')} req/h`;
  el('max-instances').textContent = maximum;
  el('avg-utilization').textContent = `${avgUse}%`;
  const demandMax = Math.max(...demands), instanceMax = Math.max(...instances);
  el('chart').innerHTML = demands.map((demand, i) => `<div class="bar-group" title="${String(i).padStart(2, '0')}:00 — ${demand} requests/hour, ${instances[i]} instances"><span class="bar demand" style="height:${Math.max(4, demand / demandMax * 100)}%"></span><span class="bar instances" style="height:${Math.max(4, instances[i] / instanceMax * 100)}%"></span></div>`).join('');
  const scaleHours = instances.filter((count, i) => i > 0 && count > instances[i - 1]).length;
  el('scaling-explanation').innerHTML = `<strong>Simulation insight:</strong> With roll-number seed <strong>${String(seed).padStart(2, '0')}</strong>, demand peaks at ${peak.toLocaleString('en-IN')} requests/hour. The policy expands to ${maximum} instance${maximum === 1 ? '' : 's'} and records ${scaleHours} scale-out event${scaleHours === 1 ? '' : 's'}, demonstrating rapid elasticity.`;
}

el('advisor-form').addEventListener('submit', event => { event.preventDefault(); renderRecommendation(); });
el('cost-form').addEventListener('submit', event => { event.preventDefault(); calculateCost(); });
el('costModel').addEventListener('change', () => { updateCostVisibility(); calculateCost(); });
el('simulate').addEventListener('click', simulate);
renderRecommendation();
simulate();
