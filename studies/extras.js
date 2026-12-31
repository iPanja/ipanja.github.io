(() => {
  // Two bitplanes per row, in Game Boy video memory order.
  const snowOwl = [0x42, 0x42, 0x5a, 0x7e, 0x99, 0x81, 0xa5, 0xa5, 0xc3, 0x99, 0x99, 0xc3, 0x5a, 0x66, 0x24, 0x24];
  const bytes = snowOwl.slice();
  const shades = ['#e1edbd','#9dba76','#52755b','#1e4039'];
  const tile = document.querySelector('#tile');
  const controls = document.querySelector('#bits');
  let row = 4;
  function draw(){
    [...tile.children].forEach((cell,i)=>{
      const y = i >> 3, shift = 7 - i%8;
      const color = ((bytes[2*y] >> shift)&1) + 2*((bytes[2*y+1] >> shift)&1);
      cell.style.background = shades[color];
      cell.classList.toggle('selected', y === row);
      cell.setAttribute('aria-label','Row '+(y+1)+', pixel '+(i%8+1)+', shade '+color+'. Cycle shade');
    });
    document.querySelector('#row').textContent = row+1;
    [...controls.querySelectorAll('button')].forEach((button,i)=>{
      const bit = (bytes[2*row+(i>>3)] >> (7-i%8)) & 1;
      button.textContent = bit;
      button.setAttribute('aria-pressed', Boolean(bit));
    });
  }
  for(let i=0;i<64;i++){
    const cell = document.createElement('button');
    cell.onclick=()=>{
      row = i>>3;
      const mask = 128 >> (i%8);
      if(bytes[2*row]&mask) bytes[2*row+1]^=mask;
      bytes[2*row]^=mask;
      draw();
    };
    tile.append(cell);
  }
  ['Low','High'].forEach((name,plane)=>{
    const line=document.createElement('div');
    line.className='bitrow';
    line.append(name);
    for(let i=0;i<8;i++){
      const bit=document.createElement('button');
      bit.setAttribute('aria-label',name+' bit, pixel '+(i+1));
      bit.onclick=()=>{bytes[2*row+plane]^=128>>i;draw()};
      line.append(bit);
    }
    controls.append(line);
  });
  function resetTile(){
    bytes.splice(0, bytes.length, ...snowOwl);
    row=4;
    draw();
  }
  document.querySelector('#reset').onclick=resetTile;
  draw();

  const components = document.querySelectorAll('.board button');
  function describe(selected) {
    for (const component of components) {
      component.setAttribute('aria-pressed', component === selected);
    }
    document.querySelector('#component').textContent = selected.dataset.info;
  }
  for (const component of components) {
    component.addEventListener('click', () => describe(component));
  }
  describe(document.querySelector('.board [aria-pressed="true"]'));
})();

(() => {
  const links = [...document.querySelectorAll('.section-nav a')];
  const sections = links.map(link => document.querySelector(link.hash));

  function markSection() {
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    // The last two anchors can share the same scroll position on tall screens.
    const selected = links.findIndex(link => link.hash === location.hash);
    const current = atEnd
      ? (selected >= 0 && sections[selected].getBoundingClientRect().top >= 31
          ? selected : links.length - 1)
      : sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * 0.28);
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', markSection, {passive: true});
  window.addEventListener('hashchange', markSection);
  window.addEventListener('resize', markSection);
  new ResizeObserver(markSection).observe(document.querySelector('#main'));
})();
