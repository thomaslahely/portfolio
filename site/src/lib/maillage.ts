// Membrane à tension uniforme. Déplacement transversal scalaire, triangles P1.
// Les unités et la charge sont illustratives, sans calibration expérimentale.
export function membrane() {
  const nx = 34, ny = 12, pas = nx + 1;
  const points = Array.from({length: pas * (ny + 1)}, (_, n) => {
    const i = n % pas, j = Math.floor(n / pas);
    const fixe = i === 0 || i === nx;
    const x = i + (fixe ? 0 : .18 * Math.sin(n * 17));
    const y = j + (j === 0 || j === ny ? 0 : .18 * Math.sin(n * 23));
    const u = Math.PI * x / nx, v = Math.PI * y / ny;
    return {x, y, fixe, masse:0, z:0, vitesse:0, force:0, px:0, py:0,
      flexion: Math.sin(2*u), torsion: Math.sin(u)*Math.cos(v), mode:Math.sin(3*u)};
  });
  type Noeud = typeof points[number];
  const faces: Noeud[][] = [];
  const liens: {a:Noeud,b:Noeud,k:number}[] = [];
  function triangle(i:number,j:number,k:number) {
    const a=points[i], b=points[j], c=points[k];
    const doubleAire = Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x));
    faces.push([a,b,c]);
    // Masse concentrée et rigidité locale de chaque arête (demi-cotangente).
    function arete(a:Noeud,b:Noeud,c:Noeud) {
      c.masse += doubleAire/6;
      liens.push({a,b,k:((a.x-c.x)*(b.x-c.x)+(a.y-c.y)*(b.y-c.y))/(2*doubleAire)});
    }
    arete(a,b,c); arete(b,c,a); arete(c,a,b);
  }
  for (let j=0;j<ny;j++) for (let i=0;i<nx;i++) {
    const a=j*pas+i, b=a+1, c=a+pas, d=c+1;
    if ((i+j)%2) { triangle(a,b,c); triangle(b,c,d); }
    else { triangle(a,b,d); triangle(a,d,c); }
  }
  // Projection orthographique oblique. Les rangées lointaines sont peintes en premier.
  function projeter() {
    // Ajuster le grossissement vertical si une charge prolongée dépasse le cadre.
    let amplitude=0;
    for (const p of points) amplitude=Math.max(amplitude,Math.abs(p.z));
    const echelle=Math.min(9,65/Math.max(1,amplitude));
    for (const p of points) {
      p.px = 275 + 13.1*(p.x-17) - 6.6*(p.y-6);
      p.py = 122 + 7.2*(p.y-6) + .5*(p.x-17) - echelle*p.z;
    }
  }
  for (const p of points) p.z = p.fixe ? 0 : -4.1*p.flexion + 1.9*p.torsion;
  projeter();
  let temps=0;
  const dt=1/120;
  function avancer(cible: {x:number,y:number}|null) {
    temps+=dt;
    // Intégration semi-implicite amortie, à pas fixe pour rester stable à faible fréquence.
    for (const p of points) p.force=0;
    for (const {a,b,k} of liens) {
      const effort=k*(b.z-a.z);
      a.force+=effort;
      b.force-=effort;
    }
    const f=-44-17*Math.sin(temps*1.35), t=47*Math.cos(temps*1.1), m=19*Math.sin(temps*1.7);
    for (const p of points) {
      if (p.fixe) continue;
      const pression = cible ? 98*Math.exp(-((p.px-cible.x)**2+(p.py-cible.y)**2)/2400) : 0;
      const acc = 324*p.force/p.masse + f*p.flexion+t*p.torsion+m*p.mode-pression-5*p.vitesse;
      p.vitesse+=dt*acc;
      p.z+=dt*p.vitesse;
    }
  }
  return {points,faces,avancer,projeter,dt};
}

export function monterMaillage(zone:HTMLElement) {
  const canvas=zone.querySelector('canvas')!;
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  const bouton=zone.querySelector('button')!;
  const reduit=matchMedia('(prefers-reduced-motion: reduce)');
  const modele=membrane();
  let pause=reduit.matches, visible=false, sombre=true;
  let cible:{x:number,y:number}|null=null;
  let id=0, precedent=0, reste=0;
  function dessiner() {
    modele.projeter();
    ctx!.clearRect(0,0,550,255);
    ctx!.lineWidth=.75;
    ctx!.lineJoin='round';
    for (const [a,b,c] of modele.faces) {
      const z=(a.z+b.z+c.z)/3;
      const valeur=Math.min(1,Math.abs(z)/5);
      const teinte=166-22*valeur;
      const lumiere=sombre ? 39+43*valeur : 36-16*valeur;
      ctx!.fillStyle='hsl('+teinte+' 55% '+(sombre?12+valeur*24:93-valeur*24)+'%)';
      ctx!.strokeStyle='hsl('+teinte+' 62% '+lumiere+'%)';
      ctx!.beginPath();
      ctx!.moveTo(a.px,a.py); ctx!.lineTo(b.px,b.py); ctx!.lineTo(c.px,c.py);
      ctx!.closePath(); ctx!.fill(); ctx!.stroke();
    }
    ctx!.fillStyle=sombre?'#c2ffdf':'#0a5946';
    ctx!.beginPath();
    for (const p of modele.points) {
      ctx!.moveTo(p.px+1.1,p.py);
      ctx!.arc(p.px,p.py,1.05,0,2*Math.PI);
    }
    ctx!.fill();
  }
  function taille() {
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=Math.round(canvas.clientWidth*ratio);
    canvas.height=Math.round(canvas.clientHeight*ratio);
    ctx!.setTransform(canvas.width/550,0,0,canvas.height/255,0,0);
    sombre=getComputedStyle(document.documentElement).colorScheme==='dark';
    dessiner();
  }
  function image(ms:number) {
    reste+=precedent ? Math.min((ms-precedent)/1000,.05) : 0;
    precedent=ms;
    if (reste>=1/40) {
      while (reste>=modele.dt) { modele.avancer(cible); reste-=modele.dt; }
      dessiner();
    }
    id=requestAnimationFrame(image);
  }
  function actualiser() {
    cancelAnimationFrame(id);
    precedent=0;
    if (visible && !pause && !document.hidden) id=requestAnimationFrame(image);
    const label=pause?'Animer le maillage':'Mettre l’animation en pause';
    bouton.title=label;
    bouton.setAttribute('aria-label',label);
    bouton.querySelector('path')!.setAttribute('d',pause?'M7 4v16l13-8z':'M6 5h4v14H6zm8 0h4v14h-4z');
  }
  function pointer(e:PointerEvent) {
    const r=canvas.getBoundingClientRect();
    cible={x:(e.clientX-r.left)*550/r.width,y:(e.clientY-r.top)*255/r.height};
  }
  canvas.onpointermove=canvas.onpointerdown=pointer;
  canvas.onpointercancel=canvas.onpointerleave=()=>{cible=null};
  canvas.onpointerup=e=>{if(e.pointerType!=='mouse') cible=null};
  bouton.onclick=()=>{pause=!pause;actualiser()};
  reduit.onchange=()=>{pause=reduit.matches;actualiser()};
  document.addEventListener('visibilitychange',actualiser);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;actualiser()}).observe(canvas);
  new ResizeObserver(taille).observe(canvas);
  new MutationObserver(taille).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  taille();
  zone.querySelector('img')!.hidden=true;
  bouton.hidden=false;
  actualiser();
}
