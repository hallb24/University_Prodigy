import { rnd, pick, sh, co, Tm, ec, fac, mc, D } from '../question-helpers.js';

export const questions2 = [
{id:'cool',z:2,name:'Newton’s cooling',num:1,f(){
  const A0=rnd(0,25),d=4*rnd(5,15),h=rnd(5,20);
  return{q:`A drink at ${A0+d}°C sits in a ${A0}°C room. The temperature difference halves every ${h} min.\nWhat is the temperature after ${2*h} min (°C)?`,num:A0+d/4,hint:`T − ${A0} is halved twice: ${d} → ${d/4}.`};}},
{id:'logi',z:2,name:'Population models',f(){
  const r=rnd(1,3),K=2*rnd(2,50),eq=`dP/dt = ${co(r)}P(1 − P/${K})`;
  return Math.random()<.5?{q:`${eq},  P(0) = ${rnd(1,K/2-1)||1}\nWhat does P(t) approach as t → ∞?`,...mc(K,[0,K/2,2*K]),hint:'The positive equilibrium P = K is stable.'}
  :{q:`${eq}\nAt what population is P growing fastest?`,...mc(K/2,[K,0,r*K]),hint:'The growth rate rP(1 − P/K) peaks at P = K/2.'};}},
{id:'tank',z:2,name:'Mixing tanks',num:1,f(){
  const V=rnd(2,10)*50,r=rnd(2,5)*5,c=rnd(1,4);
  return{q:`A ${V} L tank is stirred while brine of ${c} g/L flows in at ${r} L/min and the mixture flows out at ${r} L/min.\nHow many grams of salt does the tank approach as t → ∞?`,num:c*V,hint:`At equilibrium the concentration matches the inflow, ${c} g/L, times ${V} L.`};}}
];
