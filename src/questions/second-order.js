import { rnd, pick, sh, co, Tm, ec, fac, mc, D } from '../question-helpers.js';

export const questions3 = [
{id:'cr',z:3,name:'Characteristic equation',f(){
  let r1=pick([-4,-3,-2,-1,1,2,3]),r2=pick([-3,-2,-1,1,2,4]);if(r1===r2)r2=r1+5;
  const p=-(r1+r2),q=r1*r2;
  return{q:`General solution of\ny″${Tm(p,'y′')}${Tm(q,'y')} = 0`,...mc(`y = C₁${ec(r1)} + C₂${ec(r2)}`,[`y = C₁${ec(-r1)} + C₂${ec(-r2)}`,`y = C₁${ec(-r1)} + C₂${ec(r2)}`,`y = C₁${ec(r1)} + C₂x${ec(r1)}`]),hint:`r²${Tm(p,'r')}${Tm(q,'')} = 0 factors as (r ${r1<0?'+':'−'} ${Math.abs(r1)})(r ${r2<0?'+':'−'} ${Math.abs(r2)}).`};}},
{id:'cx',z:3,name:'Complex roots',f(){
  const a=rnd(0,2),b=rnd(1,3),F=(pre,w)=>pre?`y = ${pre}(C₁cos(${co(w)}x) + C₂sin(${co(w)}x))`:`y = C₁cos(${co(w)}x) + C₂sin(${co(w)}x)`;
  return{q:`General solution of\ny″${a?` + ${2*a}y′`:''} + ${a*a+b*b}y = 0`,...mc(F(a?ec(-a):'',b),[F(a?ec(a):'',b+1),F(a?ec(-a):'',a*a+b*b),`y = C₁${ec(b)} + C₂${ec(-b)}`]),hint:`Roots are −${a} ± ${b}i, so e^(−${a}x) times cos and sin of ${b}x.`};}},
{id:'uc',z:3,name:'Undetermined coefficients',num:1,f(){
  const q=rnd(1,4),r=rnd(1,3),m=rnd(1,4),c=m*(r*r+q);
  return{q:`For y″ + ${co(q)}y = ${c}${ec(r)},\ntry y_p = A${ec(r)}. Find A.`,num:m,hint:`Substitute: A(${r*r} + ${q}) = ${c}.`};}},
{id:'rep',z:3,name:'Repeated roots',f(){
  const r=pick([-4,-3,-2,-1,1,2,3,4]);
  return{q:`General solution of\ny″${Tm(-2*r,'y′')}${Tm(r*r,'y')} = 0`,...mc(`y = (C₁ + C₂x)${ec(r)}`,[`y = C₁${ec(r)} + C₂${ec(-r)}`,`y = C₁${ec(r)} + C₂${ec(r)}`,`y = (C₁ + C₂x)${ec(-r)}`]),hint:`The characteristic equation is (r ${r<0?'+':'−'} ${Math.abs(r)})² = 0, a double root.`};}}
];
