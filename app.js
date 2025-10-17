
/* MENU (ordered + sticky nav; split columns) */
async function loadMenu(){
  const res = await fetch('data/menu.json');
  const items = await res.json();

  const ORDER = [
    'Užkandžiai','Sriubos','Plovas','Manty','Kepsniai','Šašlykai','Kebabai',
    'Karaimų kybynai ir Samsa','Čučvara (koldūnai)','Troškiniai','Padažai išsinešimui',
    'Desertai','Naminiai gėrimai','Kava','Arbata','Stiprieji gėrimai','Vynas',
    'Pilstomas alus / sidras','Mix\'ai'
  ];
  const DRINKS = new Set(['Naminiai gėrimai','Kava','Arbata','Stiprieji gėrimai','Vynas','Pilstomas alus / sidras','Mix\'ai']);
  const groups = {}; items.forEach(i=>{ (groups[i.cat]??=([])).push(i); });
  const cats = ORDER.filter(c=>groups[c]);

  const contFood = document.getElementById('foodCol');
  const contDrink = document.getElementById('drinkCol');
  const side = document.getElementById('sideNav');
  const tabs = document.getElementById('catTabs');

  // mobile tabs
  cats.forEach((c,idx)=>{
    const b=document.createElement('button');
    b.className='tab'+(idx===0?' active':'');
    b.textContent=c;
    b.addEventListener('click',()=>document.getElementById('sec-'+slug(c)).scrollIntoView({behavior:'smooth',block:'start'}));
    tabs.appendChild(b);
  });

  // side nav
  cats.forEach((c,idx)=>{
    const a=document.createElement('a'); a.href='#sec-'+slug(c); a.textContent=c; if(idx===0)a.classList.add('active');
    side.appendChild(a);
  });

  // render into appropriate column
  function sectionHTML(cat){
    const list = groups[cat];
    return `<section class="menu-section" id="sec-${slug(cat)}">
      <div class="menu-card">
        <h3>${cat}</h3>
        ${list.map(i=>`
          <div class="menu-item">
            <div class="name">${i.title}</div>
            <div class="price">${i.price??''}</div>
            ${i.desc?`<div class="desc">${i.desc}</div>`:''}
            ${i.note?`<div class="note">${i.note}</div>`:''}
          </div>
        `).join('')}
      </div>
    </section>`;
  }

  contFood.innerHTML='';
  contDrink.innerHTML='';
  cats.forEach(c=>{
    (DRINKS.has(c) ? contDrink : contFood).insertAdjacentHTML('beforeend', sectionHTML(c));
  });

  // observe for active side link
  const links = Array.from(side.querySelectorAll('a'));
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        links.forEach(l=>l.classList.toggle('active', l.getAttribute('href')==='#'+e.target.id));
      }
    });
  },{rootMargin:'-40% 0px -55% 0px', threshold:0.01});
  cats.forEach(c=>obs.observe(document.getElementById('sec-'+slug(c))));

  function slug(s){ return s.replace(/\W+/g,'_'); }
}

document.addEventListener('DOMContentLoaded',()=>{ document.getElementById('rezSubmit')?.addEventListener('click', sendReservation);
  loadMenu(); seedDemoIfEmpty(); setupReviewForm(); renderReviews();
});
