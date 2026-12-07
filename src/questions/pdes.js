import { rnd, pick, sh, co, Tm, ec, fac, mc, D } from '../question-helpers.js';

export const questions6 = [
{id:'pde',z:6,name:'Classifying PDEs',f(){
  const k=rnd(2,5),T=[['Heat equation',`u_t = ${k}u_xx`],['Wave equation',`u_tt = ${k*k}u_xx`],['Laplace equation','u_xx + u_yy = 0']],i=rnd(0,2);
  return{q:`What type of PDE is this?\n${T[i][1]}`,...mc(T[i][0],T.filter((_,j)=>j!==i).map(t=>t[0]).concat('Transport equation')),hint:'u_t with u_xx is heat, u_tt with u_xx is wave, u_xx with u_yy is Laplace.'};}},
{id:'heat',z:6,name:'Heat equation',num:1,f(){
  const k=rnd(1,4),n=rnd(1,3);
  return{q:`u_t = ${co(k)}u_xx on 0 < x < π, with u(0,t) = u(π,t) = 0.\nSeparation of variables gives X_n = sin(nx) and T_n(t) = e^(−ct).\nFind c for n = ${n}.`,num:k*n*n,hint:`X″ = −λX gives λ = n², and T′ = −kλT gives c = k·n² = ${k}·${n*n}.`};}},
{id:'wave',z:6,name:'Wave equation',num:1,f(){
  const c=rnd(2,5),n=rnd(2,4);
  return{q:`u_tt = ${c*c}u_xx on 0 < x < π, with u(0,t) = u(π,t) = 0.\nModes look like sin(nx)cos(ωt). Find ω for n = ${n}.`,num:c*n,hint:`Substituting gives ω² = ${c*c}n², so ω = ${c}n.`};}},
{id:'lap',z:6,name:'Laplace equation',f(){
  return{q:`u_xx + u_yy = 0 with u(0,y) = u(π,y) = 0.\nWhich separated solution fits?`,...mc('sin(nx)sinh(ny)',['sin(nx)sin(ny)','sin(nx)cos(ny)','sinh(nx)sinh(ny)']),hint:'X = sin(nx) fits the x-boundaries. Then Y″ = n²Y, so Y is sinh or cosh, not sin.'};}}
];
