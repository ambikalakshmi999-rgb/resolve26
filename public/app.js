let mode = 'inbox';
let selected;
let priority = '';
$('#inbox').onclick = () => { mode = 'inbox'; render(); };
$('#guides').onclick = () => { mode = 'guides'; render(); };
function render() {
  $('#inbox').setAttribute('aria-pressed', mode === 'inbox');
  $('#guides').setAttribute('aria-pressed', mode === 'guides');
  const desk = $('#desk');
  if (mode === 'guides') {
    desk.innerHTML = '<section class="panel"><h2>Playbook library</h2>' + editButton('playbooks',null,'New guide') +
      rows('playbooks').map(row => '<details><summary>' + escape(row.data.Guide) + '</summary><p>' +
        escape(row.data.Category) + '</p><h3>Steps</h3><p>' + escape(row.data.Steps) +
        '</p><h3>Verification</h3><p>' + escape(row.data.Verification) + '</p>' + editButton('playbooks',row) + '</details>').join('') + '</section>';
    return;
  }
  const tickets = rows('tickets').filter(row => !priority || row.data.Priority === priority)
    .sort((a,b) => a.data.Priority.localeCompare(b.data.Priority));
  const active = tickets.find(row => row.id === selected) || tickets[0];
  const priorities = config.tables.tickets.fields.Priority;
  desk.innerHTML = '<section class="panel"><div class="controls">' + editButton('tickets',null,'New ticket') +
    '</div><label>Priority <select id="priority"><option value="">All</option>' + priorities.map(p =>
      '<option' + (p === priority ? ' selected' : '') + '>' + escape(p) + '</option>').join('') + '</select></label>' +
    tickets.map(row => '<button class="ticket" data-ticket="' + row.id + '" aria-pressed="' + (row === active) +
      '"><small>#' + row.id + ' · ' + escape(row.data.Priority) + ' · ' + escape(row.data.Status) +
      '</small><strong>' + escape(row.data.Subject) + '</strong>' + escape(row.data.Assignee) + '</button>').join('') +
    '</section><article class="panel reading" id="ticket-detail">' + (active ? ticketDetail(active) : '<p>No tickets match this priority.</p>') + '</article>';
  $('#priority').onchange = event => { priority = event.target.value; render(); $('#priority').focus(); };
  desk.querySelectorAll('[data-ticket]').forEach(button => {
    button.onclick = () => { selected = Number(button.dataset.ticket); render(); $('#ticket-detail h2').focus(); };
  });
}
function ticketDetail(row) {
  const t = row.data;
  return '<small>' + source(row) + ' · Ticket #' + row.id + '</small><h2 tabindex="-1">' + escape(t.Subject) +
    '</h2><p>' + escape(t.Priority) + ' · ' + escape(t.Status) + ' · Assigned to ' + escape(t.Assignee) +
    '</p><h3>Troubleshooting</h3><p>' + escape(t.Troubleshooting) + '</p><h3>Resolution</h3><p>' +
    escape(t.Resolution) + '</p>' + editButton('tickets',row,'Update assignment or resolution') +
    '<h3>Conversation</h3>' + (t.Conversation || []).map(entry =>
      '<article><small>'+escape(entry.author+' · '+displayTime(entry.time))+'</small><p>'+escape(entry.message)+'</p></article>'
    ).join('') + actionButton('comment','Add ticket note',row);
}
