import { rnd, pick, sh, co, Tm, ec, fac, mc, D } from '../question-helpers.js';

export const questions5 = [
{id:'lt',z:5,name:'Laplace transforms',f(){
  const a=rnd(1,4),b=rnd(1,4),n=rnd(1,3),at=(x,v)=>(x===1?'':x)+v,fa=[1,1,2,6][n];
  const E=[[`t^${n}`,`${fa}/s^${n+1}`],[`e^(${at(a,'t')})`,`1/(s − ${a})`],[`sin(${at(b,'t')})`,`${b}/(s² + ${b*b})`],[`cos(${at(b,'t')})`,`s/(s² + ${b*b})`],
    [`e^(${at(a,'t')})sin(${at(b,'t')})`,`${b}/((s − ${a})² + ${b*b})`],[`u(t − ${a})`,`e^(−${at(a,'s')})/s`],[`δ(t − ${a})`,`e^(−${at(a,'s')})`],[`t^${n}e^(${at(a,'t')})`,`${fa}/(s − ${a})^${n+1}`],[`(t − ${a})u(t − ${a})`,`e^(−${at(a,'s')})/s²`]];
  const i=rnd(0,8),d=rnd(0,1),o=sh(E.filter((_,j)=>j!==i)).slice(0,3).map(e=>e[1-d]);
  return{q:d?`Find L{${E[i][0]}}`:`Find L⁻¹{${E[i][1]}}`,...mc(E[i][1-d],o),hint:`From the table: L{${E[i][0]}} = ${E[i][1]}.`};}},
{id:'ivp',z:5,name:'Laplace for IVPs',f(){
  const a=rnd(1,4),c=rnd(2,5);
  return{q:`Take the Laplace transform of\ny′ + ${co(a)}y = 0, y(0) = ${c}\nand solve for Y(s).`,...mc(`${c}/(s + ${a})`,[`${c}/(s − ${a})`,`1/(s + ${a})`,`${a}/(s + ${c})`]),hint:`L{y′} = sY − y(0), so sY − ${c} + ${co(a)}Y = 0.`};}},
{id:'pf',z:5,name:'Partial fractions',f(){
  const a=rnd(1,3),b=a+rnd(1,2),A=rnd(1,3),B=rnd(1,3),et=n=>ec(n).replace('x)','t)'),T=(c,n)=>`${co(c)}${et(n)}`;
  return{q:`Find L⁻¹{(${co(A+B)}s${Tm(-(A*b+B*a),'')}) / ((s − ${a})(s − ${b}))}`,...mc(`${T(A,a)} + ${T(B,b)}`,[`${T(B,a)} + ${T(A,b)}`,`${T(A,-a)} + ${T(B,-b)}`,`${A+B}${et(a+b)}`]),hint:`Split it into ${A}/(s − ${a}) + ${B}/(s − ${b}).`};}},
{id:'ivp2',z:5,name:'Laplace: second order',f(){
  const q=pick([1,4,9,16]),c=rnd(2,5);
  return{q:`Take the Laplace transform of\ny″ + ${q}y = 0,  y(0) = ${c},  y′(0) = 0\nand solve for Y(s).`,...mc(`${c}s/(s² + ${q})`,[`${c}/(s² + ${q})`,`${c}s/(s² − ${q})`,`${q}s/(s² + ${c})`]),hint:`L{y″} = s²Y − s·y(0) − y′(0) = s²Y − ${c}s.`};}}
];
