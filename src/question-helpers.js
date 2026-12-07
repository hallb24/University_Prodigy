export const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
export const pick=a=>a[rnd(0,a.length-1)];
export const sh=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
export const co=n=>n===1?'':n;
export const Tm=(n,s)=>n===0?'':n<0?` − ${n===-1?'':-n}${s}`:` + ${n===1?'':n}${s}`;
export const ec=n=>n===0?'1':`e^(${n===1?'':n<0?'−'+(n===-1?'':-n):n}x)`;
export const fac=a=>a===0?'y':a>0?`(y − ${a})`:`(y + ${-a})`;
export const D=['y′','y″','y‴'];
export function mc(c,w){w=[...new Set(w.map(String))].filter(x=>x!==String(c)).slice(0,3);return{opts:sh([String(c),...w]),ans:String(c)};}

