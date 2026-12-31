/* How the website behaves: pages, muscle selection, the planner and saving. */
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const $ = (selector) => document.querySelector(selector);
const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const findExercise = (id) => EXERCISES.find((e) => e.id === id);
const emptyWeek = () => DAYS.map(() => []);

/* ---------- Storage (saved in the visitor's browser) ---------- */
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
let week = read('liftright-week', null);
if (!Array.isArray(week) || week.length !== 7) week = emptyWeek();

/* ---------- Pages ---------- */
function showPage() {
  const id = location.hash.slice(1);
  const page = ['home', 'builder', 'recommendations', 'stretches', 'plan'].includes(id) ? id : 'home';
  document.querySelectorAll('.page').forEach((s) => (s.hidden = s.id !== page));
  document.querySelectorAll('[data-page]').forEach((a) => a.classList.toggle('active', a.dataset.page === page));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);

/* ---------- Workout builder ---------- */
let selected = 'chest';

function choose(muscle) {
  selected = muscle;
  drawButtons();
  drawPanel();
  if (innerWidth <= 760) $('#muscle-panel').scrollIntoView({ behavior: 'smooth' });
}

function drawButtons() {
  const coreLit = selected === 'core' ? ['abs', 'obliques', 'lowerback'] : [];
  Body3D.highlight([selected, ...coreLit]);
  $('#muscle-buttons').innerHTML = GROUPS.map((g) => `
    <div class="group"><h3>${g.title}</h3><div class="chips">${g.ids.map((id) => `
      <button class="chip ${id === selected ? 'selected' : ''} ${coreLit.includes(id) ? 'lit' : ''}" data-muscle="${id}" aria-pressed="${id === selected}">${MUSCLES[id][0]}</button>`).join('')}
    </div></div>`).join('');
}

function card(e) {
  const names = (ids) => ids.map((id) => MUSCLES[id][0]).join(', ') || (e.primary.some((m) => m === 'adductors' || m === 'abductors') ? 'Other small hip muscles' : 'None');
  return `<article class="card">
    <div class="card-top">
      <div class="thumb">${Art.draw(e.id, 1, esc(e.name))}</div>
      <button class="card-name" data-toggle aria-expanded="false">
        <strong>${esc(e.name)}${e.note ? ' *' : ''}</strong>
        <small>${esc(e.equipment)}</small><em>Details</em>
      </button>
      <button class="plus" title="Choose sets, repetitions and a day" data-add="${e.id}" aria-label="Add ${esc(e.name)} to your plan">+</button>
    </div>
    <div class="card-more" hidden>
      <div class="steps"><figure>${Art.draw(e.id, 0, 'Start position')}<figcaption>Start</figcaption></figure><figure>${Art.draw(e.id, 1, 'Finish position')}<figcaption>Finish</figcaption></figure></div>
      <p>${esc(e.how)}</p>
      ${e.focus ? `<p><b>Focus:</b> ${e.focus}</p>` : ''}
      <p><b>Primary:</b> ${names(e.primary)}</p>
      <p><b>Secondary:</b> ${names(e.secondary)}</p>
      ${e.note ? `<p class="warn">* ${esc(e.note)}</p>` : ''}
    </div>
  </article>`;
}

function drawPanel() {
  const [name, description] = MUSCLES[selected];
  const main = EXERCISES.filter((e) => e.primary.includes(selected));
  const also = EXERCISES.filter((e) => e.secondary.includes(selected));
  $('#muscle-panel').innerHTML = `
    <details><summary>About: ${name}</summary><p>${description}</p></details>
    <h2 style="margin-top:8px">${name} exercises</h2>
    <p class="muted">These exercises train this muscle. Open Details to see how to do one, what it works and what you need. * marks a safety note.</p>
    <div class="cards">${main.map(card).join('')}</div>
    ${also.length ? `<details class="also"><summary>Also works this muscle (${also.length})</summary><div class="cards">${also.map(card).join('')}</div></details>` : ''}`;
}

/* ---------- Pop-up window and messages ---------- */
function openModal(html) {
  $('.dialog').innerHTML = html;
  $('#modal').hidden = false;
  $('.dialog').querySelector('input, select, button')?.focus();
}
const closeModal = () => ($('#modal').hidden = true);
let toastTimer;
function toast(message) {
  $('#toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('#toast').textContent = ''), 2500);
}
function confirmBox(message, yesLabel, onYes) {
  openModal(`<h2 style="margin-top:0">Are you sure?</h2><p>${esc(message)}</p>
    <div class="actions"><button class="btn" data-close>No</button><button class="btn primary" id="yes">${yesLabel}</button></div>`);
  $('#yes').onclick = () => { closeModal(); onYes(); };
}

/* One pop-up for adding and editing: day, sets and reps */
function exerciseForm(exerciseId, day, index) {
  const editing = index !== undefined;
  const current = editing ? week[day][index] : { sets: 3, reps: 10 };
  openModal(`<form id="exercise-form"><h2 style="margin-top:0">${esc(findExercise(exerciseId).name)}</h2>
    ${editing ? '' : `<label class="field">Day<select id="f-day">${DAYS.map((d, i) => `<option value="${i}">${d}</option>`).join('')}</select></label>`}
    <label class="field">Sets<input id="f-sets" type="number" min="1" max="20" required value="${current.sets}"></label>
    <label class="field">Repetitions (reps)<input id="f-reps" type="number" min="1" max="100" required value="${current.reps}"></label>
    <div class="actions"><button type="button" class="btn" data-close>Cancel</button><button class="btn primary">${editing ? 'Save changes' : 'Add to plan'}</button></div></form>`);
  $('#exercise-form').onsubmit = (event) => {
    event.preventDefault();
    const entry = { id: exerciseId, sets: Number($('#f-sets').value), reps: Number($('#f-reps').value) };
    const target = editing ? day : Number($('#f-day').value);
    if (editing) week[day][index] = entry; else week[target].push(entry);
    closeModal();
    update();
    toast(editing ? 'Changes saved' : `Added to ${DAYS[target]}`);
  };
}

/* ---------- Planner and volume tracker ---------- */
function drawWeek() {
  $('#week').innerHTML = DAYS.map((dayName, d) => `
    <div class="day" data-day="${d}"><h3>${dayName}</h3>
      ${week[d].length ? '' : '<p class="muted">Rest day</p>'}
      ${week[d].map((item, i) => {
        const e = findExercise(item.id);
        if (!e) return '';
        return `<div class="item" draggable="true" data-from="${d},${i}">
          <b>${esc(e.name)}</b><div class="muted">${item.sets} sets × ${item.reps} repetitions</div>
          <div class="item-row">
            <button class="btn small" data-edit="${d},${i}">✎ Edit</button>
            <button class="btn small" data-remove="${d},${i}" aria-label="Remove ${esc(e.name)}">✕</button>
            <select data-move="${d},${i}" aria-label="Move to another day"><option value="">Move to…</option>
              ${DAYS.map((n, x) => (x === d ? '' : `<option value="${x}">${n}</option>`)).join('')}</select>
          </div></div>`;
      }).join('')}
    </div>`).join('');
}

function move(from, to) {
  const [d, i] = from.split(',').map(Number);
  if (d === to) return;
  week[to].push(...week[d].splice(i, 1));
  update();
}

function drawVolume() {
  const totals = {};
  week.forEach((items, d) => items.forEach((item) => {
    const e = findExercise(item.id);
    e?.primary.forEach((m) => {
      totals[m] = totals[m] || { sets: 0, from: [] };
      totals[m].sets += item.sets;
      totals[m].from.push(`${DAYS[d]}: ${esc(e.name)}, ${item.sets} sets`);
    });
  }));
  const rows = Object.entries(totals).sort((a, b) => b[1].sets - a[1].sets).map(([m, t]) => `
    <details class="${t.sets > 20 ? 'high' : ''}"><summary class="vol"><span>${MUSCLES[m][0].replace(' (erectors)', '')}</span>
      <span class="bar"><i style="width:${Math.min(t.sets / 20, 1) * 100}%"></i></span><span>${t.sets} sets</span></summary>
      ${t.sets > 20 ? '<p>This may be more than you need.</p>' : ''}<p>${t.from.join('<br>')}</p></details>`);
  const restDays = week.filter((d) => !d.length).length;
  $('#volume').innerHTML = (rows.join('') || '<p class="muted">Add exercises to see your weekly sets.</p>') +
    (restDays ? '' : '<p class="warn">Try to keep at least 1 rest day a week. Many beginners do well with 2 or more.</p>');
}

function update() {
  write('liftright-week', week);
  drawWeek();
  drawVolume();
}

/* ---------- Save, load, export ---------- */
$('#save-plan').onclick = () => {
  openModal(`<form id="save-form"><h2 style="margin-top:0">Save plan</h2>
    <p class="muted">Are you sure you want to save this plan? Double check for any missing workouts.</p>
    <label class="field">Plan name<input id="f-name" required maxlength="40" placeholder="My first plan"></label>
    <div class="actions"><button type="button" class="btn" data-close>Cancel</button><button class="btn primary">Save</button></div></form>`);
  $('#save-form').onsubmit = (event) => {
    event.preventDefault();
    const name = $('#f-name').value.trim();
    if (!name) return;
    const plans = read('liftright-plans', []);
    const store = () => {
      const ok = write('liftright-plans', [...plans.filter((p) => p.name !== name), { name, week }]);
      closeModal();
      toast(ok ? 'Plan saved' : 'This browser blocked saving');
    };
    if (plans.some((p) => p.name === name)) confirmBox(`Replace your saved plan "${name}"?`, 'Replace', store);
    else store();
  };
};

$('#load-plan').onclick = () => {
  const plans = read('liftright-plans', []);
  openModal(`<h2 style="margin-top:0">Load plan</h2>
    ${plans.map((p, i) => `<div class="saved"><span>${esc(p.name)}</span>
      <button class="btn small primary" data-load="${i}">Load</button><button class="btn small" data-delete="${i}">Delete</button></div>`).join('') || '<p class="muted">You have no saved plans yet.</p>'}
    <div class="actions"><button class="btn" data-close>Close</button></div>`);
};

function planAsText() {
  return 'My Lift Right plan\n\n' + DAYS.map((name, d) => `${name}\n` +
    (week[d].map((i) => `  ${findExercise(i.id)?.name}: ${i.sets} sets x ${i.reps} repetitions`).join('\n') || '  Rest day')).join('\n\n');
}

$('#export-plan').onclick = () => {
  const canPrint = window.self === window.top; // printing is blocked inside preview windows
  openModal(`<h2 style="margin-top:0">Export plan</h2><textarea id="export-text" rows="14" readonly aria-label="Your plan">${esc(planAsText())}</textarea>
    <div class="actions"><button class="btn" data-close>Close</button><button class="btn" id="copy">Copy text</button>
    ${canPrint ? '<button class="btn primary" id="print">Print or save PDF</button>' : ''}</div>`);
  $('#copy').onclick = () => navigator.clipboard.writeText(planAsText())
    .then(() => toast('Copied'))
    .catch(() => { $('#export-text').select(); toast('Press and hold the text to copy'); });
  if (canPrint) $('#print').onclick = () => { closeModal(); window.print(); };
};

/* ---------- Clicks ---------- */
document.addEventListener('click', (event) => {
  const t = event.target.closest('button') || event.target;
  const at = (value) => value.split(',').map(Number);
  if (t.id === 'modal' || t.dataset.close !== undefined) closeModal();
  else if (t.dataset.muscle) choose(t.dataset.muscle);
  else if (t.dataset.view !== undefined) Body3D.face(Number(t.dataset.view));
  else if (t.dataset.toggle !== undefined) {
    const more = t.closest('.card').querySelector('.card-more');
    more.hidden = !more.hidden;
    t.setAttribute('aria-expanded', !more.hidden);
  }
  else if (t.dataset.add) exerciseForm(t.dataset.add);
  else if (t.dataset.edit) { const [d, i] = at(t.dataset.edit); exerciseForm(week[d][i].id, d, i); }
  else if (t.dataset.remove) { const [d, i] = at(t.dataset.remove); confirmBox('Remove this exercise from your plan?', 'Yes, remove', () => { week[d].splice(i, 1); update(); }); }
  else if (t.dataset.load) {
    const plan = read('liftright-plans', [])[t.dataset.load];
    confirmBox(`Loading "${plan.name}" will replace the plan shown now.`, 'Load', () => { week = plan.week; update(); toast('Plan loaded'); });
  }
  else if (t.dataset.delete) {
    const plans = read('liftright-plans', []);
    confirmBox(`Delete "${plans[t.dataset.delete].name}"?`, 'Delete', () => { plans.splice(t.dataset.delete, 1); write('liftright-plans', plans); toast('Plan deleted'); });
  }
});
document.addEventListener('change', (e) => { if (e.target.dataset.move && e.target.value !== '') move(e.target.dataset.move, Number(e.target.value)); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
document.addEventListener('dragstart', (e) => { const item = e.target.closest?.('.item'); if (item) e.dataTransfer.setData('text/plain', item.dataset.from); });
document.addEventListener('dragover', (e) => { const day = e.target.closest?.('.day'); if (day) e.preventDefault(); });
document.addEventListener('drop', (e) => {
  const day = e.target.closest?.('.day');
  const from = e.dataTransfer.getData('text/plain');
  if (day && /^\d,\d+$/.test(from)) { e.preventDefault(); move(from, Number(day.dataset.day)); }
});

/* ---------- Start ---------- */
const item = ([name, text]) => `<details><summary>${name}</summary>${text.split('\n\n').map((t) => `<p>${t.replace(/\n/g, '<br>')}</p>`).join('')}</details>`;
const listPage = (data) => data.map(([title, intro, items]) => `<h2>${title}</h2><p class="muted">${intro}</p>` + items.map(item).join('')).join('');
$('#recommendations-content').innerHTML = listPage(RECOMMENDATIONS);
$('#stretches-content').innerHTML = listPage(STRETCHES);
$('#planner-help').innerHTML = PLANNER_HELP.map(item).join('');
Body3D.start($('#body'), choose);
drawButtons();
drawPanel();
update();
showPage();
