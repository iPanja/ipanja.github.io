// A looping, two-pixel grid. The résumé carries the complete chronology.
(() => {
  const canvas = document.querySelector('#rail');
  const ctx = canvas.getContext('2d');
  const toggle = document.querySelector('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stops = [
    ['2018', 'MT Soccer Club', 'Tryouts'],
    ['2021', 'Cerberus', 'Data engineering'],
    ['2022', 'Lockheed Martin', 'DevOps'],
    ['2023', 'Capital One', 'Intern'],
    ['2024', 'Capital One', 'Associate'],
    ['2026', 'Capital One', 'Senior engineer']
  ];
  const stations = document.querySelector('#stations');
  const spacing = 240, speed = 16, signCenter = 107;
  const trainX = () => Math.min(115, Math.floor(canvas.width * .16));
  stops.forEach(([year, place, role], index) => {
    stations.add(new Option(year + ' · ' + place + ' · ' + role, index));
  });

  // Align the chosen sign with the railcar, keeping both edges visible on phones.
  function positionStation() {
    const center = Math.max(60, trainX() + 23);
    const offset = Number(stations.value) * spacing + signCenter - center;
    t = (offset < 0 ? offset + stops.length * spacing : offset) / speed;
  }
  stations.onchange = () => {
    playing = false;
    positionStation();
    sync();
  };

  let t = 0, frame, last, playing = !reduced.matches, visible = true;
  const rect = (x,y,w,h,c) => { ctx.fillStyle=c; ctx.fillRect(x,y,w,h); };
  const repeat = (distance, speed, draw) => {
    const shift = Math.floor(t * speed);
    for(let i=Math.floor(shift/distance)-1; i*distance-shift<canvas.width; i++)
      draw(i*distance-shift, i);
  };
  // Five rows of three bits per glyph, to keep the signs sharp at this scale.
  const glyphs = {
    A:'25755', B:'65656', C:'34443', D:'65556', E:'74647', F:'74644',
    G:'34553', H:'55755', I:'72227', J:'11152', K:'55655', L:'44447',
    M:'57755', N:'57555', O:'25552', P:'65644', Q:'25573', R:'65655',
    S:'34216', T:'72222', U:'55557', V:'55552', W:'55775', X:'55255',
    Y:'55222', Z:'71247', 0:'75557', 1:'26227', 2:'71247', 3:'71217',
    4:'55711', 5:'74616', 6:'34757', 7:'71122', 8:'75757', 9:'75716',
    '-':'00700', ' ':'00000'
  };
  function lettering(text,x,y,color){
    [...text.toUpperCase()].forEach((letter,n)=>{
      const rows = glyphs[letter];
      for(let j=0;j<5;j++) for(let k=0;k<3;k++)
        if(rows[j] & (4>>k)) rect(x-2*text.length+4*n+k,y+j,1,1,color);
    });
  }
  // Keep flakes tied to world positions so pausing and resizing never reshuffle them.
  function snow(speed, spacing, color) {
    repeat(spacing, speed, (x,i)=>{
      const seed = Math.sin(i * 725.31) * 8192;
      const y = Math.floor((seed - Math.floor(seed))*80 + t*speed) % 80;
      rect(x+Math.floor(3*Math.sin(i+y/13)),y,1,1,color);
    });
  }
  function paint() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const ink = dark?'#101629':'#263b50', light = dark?'#efdbb4':'#eff5f8';
    const frost = dark?'#98b1d0':'#fffefd', glow = dark?'#ffb45e':'#ffcc79';
    const w = canvas.width;
    const sky = dark ? ['#101329','#20213e','#423657','#735167','#bf776a']
                     : ['#829eb9','#a5bdd1','#c7d7e2','#e5dedb','#ffddbe'];
    sky.forEach((c,i)=>rect(0,[0,10,19,28,35][i],w,20,c));
    const sun = Math.floor(w*.72);
    function disk(x,y,r,color){
      for(let j=-r;j<=r;j++){
        const width=Math.round(Math.sqrt(r*r-j*j));
        rect(x-width,y+j,2*width+1,1,color);
      }
    }
    disk(sun,15,15,dark?'#f1965228':'#ffebbf44');
    disk(sun,15,11,dark?'#ffb65a55':'#fff4ce88');
    disk(sun,15,9,dark?'#ffd68e':'#fff5db');
    if(dark) disk(sun-1,14,8,'#151629');
    repeat(133,2,(x,i)=>{
      const y=6+(i*i*7)%14;
      rect(x,y,25,1,dark?'#9881a244':'#f2f7f89c');
      rect(x+8,y+2,46,1,dark?'#9881a244':'#f2f7f89c');
    });
    // Snow ridges behind the ruins.
    repeat(1,4,(x,i)=>{
      const h = Math.round(17*Math.abs(Math.sin(i/43))+4*Math.sin(i/7)+2*Math.sin(i/3));
      const y = 22+h;
      rect(x,y,1,35,dark?'#494467':'#93aec5');
      rect(x,y,1,Math.max(0,9-Math.floor(h/2)+Math.round(2*Math.sin(i/2))),dark?'#7c7999':'#dae6ee');
      const near = 42+Math.round(4*Math.sin(i/13)+6*Math.sin(i/31));
      rect(x,near,1,20,dark?'#302e4f':'#69869e');
    });
    repeat(214,7,(x,i)=>{
      const wall = dark?'#141528':'#49647c';
      if(dark){
        // Narrow towers with uneven pinnacles and a few lit arrow slits.
        for(const [dx,h,r] of [[7,22,6],[22,37,5],[33,24,4],[46,31,7],[61,18,5]]){
          const top=56-h, a=x+dx;
          rect(a-r,top,2*r+1,h,wall);
          for(let j=0;j<r;j++) rect(a-j,top-(r-j)*3,2*j+1,3,wall);
          rect(a-r-1,top,2*r+3,2,ink);
          rect(a-1,top+4,1,4,glow);
          rect(a+2,top+4,1,4,'#9d6c66');
          rect(a-r,top+2,2,h-2,'#292848');
        }
        rect(x+5,44,59,12,wall);
      } else {
        // Concrete shells, broken upper floors and an old radio mast.
        for(let j=0;j<5;j++){
          const a=x+j*13, y=25+((j*17+i*i)%16);
          rect(a,y,13,57-y,wall);
          rect(a,y-1,8,1,frost);
          rect(a+9,y-4,1,4,wall);rect(a+12,y-3,1,3,wall);
          for(let k=y+2;k<53;k+=5){
            rect(a+1,k,11,3,ink);
            rect(a+5,k,2,3,wall);
            if((k+j)%9===0) rect(a+2,k,2,2,glow);
          }
        }
        const mast=x+82;
        for(let j=0;j<40;j++){
          const r=Math.floor(j/6);
          rect(mast-r,14+j,1,1,ink);rect(mast+r,14+j,1,1,ink);
          if(j%8===0) rect(mast-r-3,14+j,2*r+7,1,ink);
        }
        rect(mast,7,1,8,ink);rect(mast-1,6,3,2,'#c4523e');
      }
    });
    snow(9,4,'#ffffffa6');
    rect(0,54,w,13,dark?'#687899':'#c4dae8');
    rect(0,54,w,2,frost);
    repeat(spacing,speed,(x,i)=>{
      for(const [dx,h] of [[7,23],[19,33],[29,16],[181,22],[193,16],[230,27]]){
        const a=x+dx;
        rect(a,53,2,8,ink);
        for(let j=0;j<h;j++) {
          const r=1+Math.floor((j%9+j)/4);
          rect(a-r,56-h+j,2*r+1,1,dark?'#131b30':'#29495b');
          if(j%9<3 || j<5) rect(a-r,56-h+j,r+1,1,frost);
        }
      }
      const [year,place,role]=stops[(i+stops.length)%stops.length];
      rect(x+64,45,3,17,ink);rect(x+148,45,3,17,ink);
      rect(x+51,21,113,27,ink);rect(x+53,23,109,23,light);
      rect(x+53,23,109,11,ink);
      rect(x+50,20,115,2,frost);rect(x+54,19,24,1,frost);rect(x+139,19,19,1,frost);
      lettering(year+' - '+place,x+signCenter,26,light);
      lettering(role,x+signCenter,37,ink);
      rect(x+205,40,2,21,ink);rect(x+203,37,6,8,ink);
      rect(x+204,38,4,5,glow);rect(x+202,36,8,1,frost);
      rect(x+199,34,14,12,'#ffb45529');
      if(i%3===0){
        rect(x+195,46,22,9,ink);
        lettering('LO49',x+206,48,light);
      }
    });
    rect(0,65,w,15,ink);rect(0,66,w,1,frost);
    repeat(9,16,x=>rect(x,68,5,2,'#6f6064'));
    // A little electric railcar with a pantograph and a lit cab.
    const a=trainX();
    for(let j=0;j<4;j++){
      rect(a+14+j,51-j,2,1,ink);rect(a+20-j,51-j,2,1,ink);
    }
    rect(a+14,47,8,1,ink);
    rect(a,52,46,11,ink);rect(a+2,51,41,1,frost);
    rect(a+1,53,43,9,'#ae422d');rect(a+1,54,43,5,light);
    for(let j=0;j<6;j++) rect(a+3+j*6,54,4,4,j%3===1?glow:ink);
    rect(a+39,54,5,4,'#40748b');rect(a+44,59,2,2,'#ffdd74');
    for(let j=0;j<4;j++) rect(a+46+4*j,59-j,4,2+j*2,'#ffde883d');
    for(const dx of [5,12,32,39]) {rect(a+dx,63,4,2,ink);rect(a+dx+1,63,2,1,'#94a2ab');}
    repeat(3,24,(x,i)=>{
      const y=73+Math.round(2*Math.sin(i/6)+Math.sin(i/2));
      rect(x,y,3,10,dark?'#363e60':'#8ba9be');
      rect(x,y,3,2,frost);
    });
    snow(23,13,'#ffffffbd');
  }
  function tick(now) {
    if(last !== undefined && now-last<32) { frame=requestAnimationFrame(tick); return; }
    if(last !== undefined) t+=Math.min(100,now-last)/1000;
    last=now;
    paint();
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if (playing) stations.value = "";
    last=undefined;
    toggle.textContent=playing?'Ⅱ':'▶';
    toggle.setAttribute('aria-label',(playing?'Pause':'Play')+' career train');
    paint();
    if(playing && visible) frame=requestAnimationFrame(tick);
  }
  new ResizeObserver(()=>{
    canvas.width=Math.ceil(canvas.clientWidth/2);
    if (stations.value) positionStation();
    paint();
  }).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  toggle.onclick=()=>{playing=!playing;sync()};
  reduced.onchange=()=>{playing=!reduced.matches;sync()};
  sync();
})();
