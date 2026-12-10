/* Pure, deterministic educational models. No environment or network access. */
(function(root){'use strict';
const amplification=(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2);
function clock(delay,rollback,policy='strict'){
  const wall=delay-rollback, unhealthy=rollback>0;
  return {wall,monotonic:delay,unhealthy,status:policy==='gate'&&unhealthy?'pause':wall<0?'reject':'pass',future:Math.max(0,-wall)};
}
function workload({agents=6,capacity=4,bounded=false,disturbance=true,cycles=12}={}){
  let pending=0,held=0,rows=[];
  for(let i=1;i<=cycles;i++){
    const down=disturbance&&i>=3&&i<=4;
    // Toy model: new work per cycle; pending attempts return in the next cycle.
    const raw=agents+pending;
    const admitted=bounded?Math.min(raw,capacity*2):Math.min(raw,10000);
    const deferred=raw-admitted; held+=deferred;
    const done=down?0:Math.min(admitted,capacity);
    pending=admitted-done;
    rows.push({i,raw,admitted,done,pending,deferred,held,down});
  }
  return rows;
}
const api={amplification,clock,workload};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Resonance=api;
})(typeof globalThis!=='undefined'?globalThis:this);
