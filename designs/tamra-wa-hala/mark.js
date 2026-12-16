// شعار تمرة وحلا: إطار مستطيل بداخله سعف نخيل
function drawMark(parent, color){
  const NS='http://www.w3.org/2000/svg';
  const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
  const g=el('g',{},parent);
  // frame 120 x 190, origin top-left
  el('rect',{x:0,y:0,width:120,height:190,fill:'none',stroke:color,'stroke-width':3.2},g);
  el('rect',{x:7,y:7,width:106,height:176,fill:'none',stroke:color,'stroke-width':1.2,opacity:.8},g);
  // one-sided drooping frond: quadratic stem base->ctrl->tip, leaflets hang below
  function frond(b,c,t,n,maxL){
    const P=s=>[(1-s)*(1-s)*b[0]+2*(1-s)*s*c[0]+s*s*t[0],(1-s)*(1-s)*b[1]+2*(1-s)*s*c[1]+s*s*t[1]];
    let d=`M${b[0]} ${b[1]} Q${c[0]} ${c[1]} ${t[0]} ${t[1]}`;
    el('path',{d,fill:'none',stroke:color,'stroke-width':3,'stroke-linecap':'round'},g);
    for(let i=0;i<n;i++){
      const s=0.1+0.88*i/(n-1),[x,y]=P(s),[x2,y2]=P(Math.min(1,s+0.01));
      const ang=Math.atan2(y2-y,x2-x);
      const L=maxL*(0.45+0.55*Math.sin(Math.PI*(0.2+0.75*s)));
      const a=ang-1.05, ex=x+L*Math.cos(a), ey=y+L*Math.sin(a);
      const bend=ang-0.6, mx=x+L*0.55*Math.cos(bend), my=y+L*0.55*Math.sin(bend);
      el('path',{d:`M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,fill:'none',stroke:color,'stroke-width':2.6,'stroke-linecap':'round'},g);
    }
  }
  frond([108,40],[72,8],[30,30],9,40);
  frond([110,78],[64,46],[14,80],10,50);
  frond([108,118],[60,90],[12,132],10,52);
  frond([104,152],[66,138],[34,196],8,40);
  // stems joining and exiting below the frame
  el('path',{d:'M108 40 Q120 120 92 212',fill:'none',stroke:color,'stroke-width':3,'stroke-linecap':'round'},g);
  return g;
}
