import { rnd, pick, sh, co, Tm, ec, fac, mc, D } from '../question-helpers.js';

export const questions1 = [
{id:'cls',z:1,name:'Classifying ODEs',f(){
  if(Math.random()<.5){const n=rnd(1,3);return{q:`What is the order of this ODE?\nx²${D[n-1]} + ${rnd(2,5)}y = sin x`,...mc(n,[1,2,3,4].filter(v=>v!==n)),hint:'Order is the highest derivative that appears.'};}
  const L=Math.random()<.5,a=rnd(2,5);
  const eq=L?pick([`y″ + ${a}y′ + x²y = e^x`,`xy′ + ${a}y = cos x`,`y‴ − ${a}y = x`]):pick([`y′ + y² = x`,`y″ + ${a}sin(y) = 0`,`y′y = ${a}x`]);
  return{q:`Is this ODE linear or nonlinear?\n${eq}`,...mc(L?'Linear':'Nonlinear',[L?'Nonlinear':'Linear']),hint:'Linear means y and its derivatives appear only to the first power, with no products or functions of y.'};}},
{id:'sep',z:1,name:'Separable equations',f(){
  const k=pick([-3,-2,-1,1,2,3]),y0=rnd(1,4),c=n=>n===1?'':n;
  return{q:`Solve the IVP\ndy/dx = ${co(k)===''?'':k<0?'−'+(k===-1?'':-k):k}y,  y(0) = ${y0}`,...mc(`y = ${c(y0)}${ec(k)}`,[`y = ${c(y0)}${ec(-k)}`,`y = ${c(y0+rnd(1,2))}${ec(k)}`,`y = ${c(y0)}x${ec(k)}`]),hint:'Separate: dy/y = k dx, integrate, then use y(0).'};}},
{id:'lin',z:1,name:'First-order linear',f(){
  const a=rnd(1,4),m=rnd(1,5);
  return{q:`Find the general solution\ny′ + ${co(a)}y = ${a*m}`,...mc(`y = ${m} + Ce^(−${co(a)}x)`,[`y = ${m} + Ce^(${co(a)}x)`,`y = ${a*m} + Ce^(−${co(a)}x)`,`y = ${a} + Ce^(−${co(m)}x)`]),hint:`Integrating factor e^(${co(a)}x). The constant solution is ${a*m}/${a} = ${m}.`};}},
{id:'eq',z:1,name:'Equilibria & stability',f(){
  const a=rnd(-3,1),b=a+rnd(1,3);
  return{q:`dy/dx = ${fac(a)}${fac(b)}\nWhich equilibrium is stable?`,...mc(`y = ${a}`,[`y = ${b}`,'Both are stable','Neither is stable']),hint:`Between ${a} and ${b} the product is negative, so solutions move down toward y = ${a}.`};}}
];
