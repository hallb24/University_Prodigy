import { rnd, pick, sh, co, Tm, ec, fac, mc, D } from '../question-helpers.js';

export const questions4 = [
{id:'osc',z:4,name:'Oscillators',num:1,f(){
  const m=rnd(1,3),w=rnd(1,4),k=m*w*w;
  return{q:`A spring-mass system obeys\n${co(m)}y″ + ${k}y = 0.\nFind the natural frequency ω (rad/s).`,num:w,hint:`ω = √(k/m) = √(${k}/${m}).`};}},
{id:'ce',z:4,name:'Cauchy-Euler',f(){
  const ML=[-2,-1,1,2,3],m1=pick(ML);let m2=pick(ML);if(m2===m1)m2=m1+4;
  const a=1-(m1+m2),b=m1*m2,X=m=>m<0?`x^(−${-m})`:`x^${m}`;
  return{q:`General solution (x > 0) of\nx²y″${Tm(a,'xy′')}${Tm(b,'y')} = 0`,...mc(`y = C₁${X(m1)} + C₂${X(m2)}`,[`y = C₁${X(-m1)} + C₂${X(-m2)}`,`y = C₁${X(m1)} + C₂${X(m2)}ln x`,`y = C₁${ec(m1)} + C₂${ec(m2)}`]),hint:`Try y = x^m: m(m − 1)${Tm(a,'m')}${Tm(b,'')} = 0 gives m = ${m1} and ${m2}.`};}},
{id:'wr',z:4,name:'Wronskian',f(){
  const b=rnd(2,4),sc=Math.random()<.5,w=sc?-b:b;
  return{q:`Find the Wronskian\nW(${sc?'sin':'cos'}(${b}x), ${sc?'cos':'sin'}(${b}x))`,...mc(w,[-w,b*b,-b*b]),hint:`W = y₁y₂′ − y₁′y₂ = ${w}(sin² + cos²) = ${w}.`};}},
{id:'damp',z:4,name:'Damped oscillators',f(){
  const t=rnd(0,2),j=rnd(1,3);let c,k;
  if(t===0){c=2;k=rnd(2,5);}else if(t===1){c=2*j;k=j*j;}else{c=5;k=rnd(1,4);}
  const N=['Underdamped','Critically damped','Overdamped'];
  return{q:`y″ + ${c}y′ + ${k}y = 0\nWhat kind of motion is this?`,...mc(N[t],[...N.filter((_,i)=>i!==t),'Undamped']),hint:`c² − 4k = ${c*c-4*k}. Negative is under, zero is critical, positive is over.`};}},
{id:'bvp',z:4,name:'Boundary value problems',f(){
  const dir=Math.random()<.5,s=dir?'y(0) = 0, y(π) = 0':'y′(0) = 0, y′(π) = 0';
  return{q:`y″ + λy = 0,  ${s}\nWhich functions are the eigenfunctions?`,...mc(dir?'sin(nx)':'cos(nx)',[dir?'cos(nx)':'sin(nx)','e^(nx)','sinh(nx)']),hint:dir?'y(0) = 0 removes the cosine term, and y(π) = 0 forces λ = n².':'y′(0) = 0 removes the sine term, and y′(π) = 0 forces λ = n².'};}}
];
