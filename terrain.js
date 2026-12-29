(() => {
  const legacy = () => {
    if (['#approach','#services','#contracting'].includes(location.hash)) location.replace('/government/'+location.hash);
    if (['#demo','#method'].includes(location.hash)) location.replace('/research/defensive-ai/'+location.hash);
  };
  legacy();
  addEventListener('hashchange', legacy);
  const canvas = document.querySelector('.art canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  function draw() {
    const r = Math.min(2,devicePixelRatio||1);
    canvas.width = canvas.clientWidth*r;
    canvas.height = canvas.clientHeight*r;
    ctx.setTransform(canvas.width/850,0,0,canvas.height/570,0,0);
    const {sin,cos,exp,abs} = Math;
    for(let i=0;i<76;i++){
      for(let j=0;j<42;j++){
        ctx.fillStyle='rgba(183,243,210,'+(0.16*sin(i/76*3.14))+')';
        ctx.fillRect(i*12,j*13,1.4,1.4);
      }
    }
    const y = (x,z) => {
      const crest=(pos,width,depth,h) => h*exp(-(abs((x-pos+z*30)/width)**1.3)-depth*z*z);
      const noise = sin(x/20+z*4)*12+sin(x/8-z*6)*5+cos(x/4+z*12)*2;
      return 380+z*110-crest(482,120,2.3,247)-crest(276,73,4,100)-crest(677,106,4,147)-noise*(1-z*z)+22*sin(x/80+z*5);
    };
    const gradient=ctx.createLinearGradient(0,0,850,0);
    ['#0a1d1c00','#418b7700','#57bda1','#c1fa84','#76dcc2','#153b3400'].forEach((color,i)=>gradient.addColorStop([0,.13,.36,.58,.77,1][i],color));
    ctx.strokeStyle=gradient;
    for(let k=-52;k<=64;k++){
      const z=k/64;
      ctx.beginPath();
      for(let x=0;x<=850;x+=2) ctx.lineTo(x,y(x,z));
      ctx.globalAlpha=0.22+0.54*(1-abs(z));
      ctx.lineWidth=k%6===0?1.5:0.7;
      ctx.stroke();
      ctx.lineTo(850,570);ctx.lineTo(0,570);
      ctx.fillStyle='#081b19';ctx.globalAlpha=.075;ctx.fill();
    }
    ctx.globalAlpha=1;
    for(const [x,z] of [[482,0],[276,.35],[664,.22]]){
      const h=y(x,z);
      ctx.strokeStyle='#c1fa8477';ctx.fillStyle='#d4ffa2';ctx.lineWidth=1;
      ctx.beginPath();ctx.arc(x,h,11,0,7);ctx.stroke();
      ctx.beginPath();ctx.arc(x,h,4,0,7);ctx.fill();
      ctx.beginPath();ctx.moveTo(x,h-12);ctx.lineTo(x,h-62);ctx.stroke();
    }
  }
  draw();
  new ResizeObserver(draw).observe(canvas);
})();
