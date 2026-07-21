/* ============================================================
   BriefIQ — Doodle Mouse Trail
   The signature squiggly orange line that follows the cursor,
   with a rotating asterisk at its head. Ported verbatim from the
   approved website design. Shared by every page.
   Skips itself on touch devices and for users who prefer
   reduced motion.
   ============================================================ */
(function(){
  if(!window.matchMedia) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(!matchMedia("(pointer: fine)").matches) return;

  const c=document.createElement("canvas");
  c.setAttribute("aria-hidden","true");
  c.style.position="fixed"; c.style.inset="0";
  c.style.pointerEvents="none"; c.style.zIndex="9999";
  const mount=()=>document.body.appendChild(c);
  if(document.body) mount(); else document.addEventListener("DOMContentLoaded",mount);

  const ctx=c.getContext("2d");
  const pts=[];
  const resize=()=>{c.width=window.innerWidth;c.height=window.innerHeight};
  resize();
  window.addEventListener("resize",resize);
  window.addEventListener("mousemove",e=>{
    pts.push({x:e.clientX,y:e.clientY,t:performance.now()});
    if(pts.length>90)pts.shift();
  });

  /* asterisk head: always design blue (brand decision 2026-07-12) */
  function headColor(){
    return "#1500FF";
  }

  (function loop(){
    requestAnimationFrame(loop);
    const now=performance.now();
    while(pts.length&&now-pts[0].t>700)pts.shift();
    ctx.clearRect(0,0,c.width,c.height);
    if(pts.length<2)return;
    ctx.lineCap="round";ctx.lineJoin="round";
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i];
      const age=(now-b.t)/700;
      const wob=Math.sin(i*1.6+now/90)*4*(1-age);
      ctx.strokeStyle="rgba(255,77,0,"+Math.max(0,1-age).toFixed(3)+")";
      ctx.lineWidth=6*(1-age)+1;
      ctx.beginPath();
      ctx.moveTo(a.x,a.y+Math.sin((i-1)*1.6+now/90)*4*(1-age));
      ctx.lineTo(b.x,b.y+wob);
      ctx.stroke();
    }
    const h=pts[pts.length-1];
    ctx.save();
    ctx.translate(h.x,h.y);
    ctx.rotate(now/400);
    ctx.strokeStyle=headColor();
    ctx.lineWidth=3;
    for(let k=0;k<3;k++){
      ctx.rotate(Math.PI/3);
      ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(8,0);ctx.stroke();
    }
    ctx.restore();
  })();
})();
