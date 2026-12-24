/* the shop window */
$('#window').innerHTML = [['shirt', 'sk'], ['hoodie', 'mr'], ['baggy', 'ol'], ['jacket', 'bk']].map(([c, k]) => `<span>${garmentSVG(c, PALETTE[k][1])}</span>`).join('');

/* signed by whoever is named in src/data/project.js */
if(MADE_BY){ $('#sign span').textContent = MADE_BY; $('#sign').hidden = false; }

/* ============================================================
   THE FORM
   ============================================================ */
const TOPICS = [
  ['Just a hello', 'A friendly note, nothing more.'],
  ['An idea', 'A style, a colour or a feature you would like to see.'],
  ['Something is broken', 'Say what happened, and on which page.'],
  ['A question', 'Anything about how the website works.'],
  ['Something else', 'Anything that does not fit above.']
];
let topic = 0;
$('#dept').innerHTML = TOPICS.map((t, i) => `<button type="button" class="${i ? '' : 'on'}" onclick="setTopic(${i})">${t[0]}</button>`).join('');
function setTopic(i){
  topic = i;
  [...$('#dept').children].forEach((b, j) => b.classList.toggle('on', j === i));
  $('#routed').textContent = TOPICS[i][1];
}
setTopic(0);

function sayHello(e){
  e.preventDefault();
  const v = id => (document.getElementById(id).value || '').trim(), err = $('#cErr');
  if(v('cMsg').length < 10){ err.classList.add('show'); $('#cMsg').focus(); return false; }
  err.classList.remove('show');
  showMessage([
    `${TOPICS[topic][0]}, from the Sangam Unique Collection project`,
    '',
    `Name: ${v('cName')}`,
    `Mobile: ${v('cPhone')}`,
    v('cEmail') && `Email: ${v('cEmail')}`,
    `City: ${v('cCity')}`,
    '\n' + v('cMsg')
  ].filter((l, i) => l || i === 1).join('\n'));
  const ok = $('#helloOk');
  ok.textContent = 'Your message is ready. Nothing was sent.';
  ok.classList.add('show');
  return false;
}

$('#range').innerHTML = CATS.map(c => `<a href="browse.html?cats=${c.id}">${catIcon(c.id)}<span>${c.name}</span><span class="n">${PRODUCTS.filter(p => p.c === c.id).length}</span></a>`).join('');
