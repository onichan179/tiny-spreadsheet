import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),e=v=>v?.e,J=Math.floor,[_,$,Q,K,D0]=['#VALUE!','#NUM!','#N/A','#REF!','#DIV/0!'].map(E);
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P2(s){let t=[],m;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);let i=0;const o=v=>t[i]?.[5]===v,p=()=>{let q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];if(q[3]){let y=q[3].replaceAll('$','').split(':'),u=A(y[0]),v=A(y[1]||y[0]);return y[1]?['g',Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])]:['r',u[0],u[1]]}if(q[4]){let w=q[4].toUpperCase(),z=[];if(!o('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w];for(i++;!o(')');o(',')&&i++)z.push(c());i++;return['f',w,z]}let x=c();i++;return x},d=()=>{let a=o('-')||o('+')?['n',t[i++][5],d()]:p();for(;o('%');i++)a=['n','%',a];return a},Y=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],c=(q=0)=>{let a=q>4?d():c(q+1);while(t[i]&&Y[q]?.includes(t[i][5]))a=['b',t[i++][5],a,c(q+1)];return a};return c()}
function W(x){let m={},o=[];for(let l of x.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),[c,w]=A(r),y={};if(s[0]=='='){y.a=P2(s.slice(1));o.push(r)}else y.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);m[w*32+c]=y}
let g=Object.values(m).filter(y=>y.a);
const j=(n,s)=>{if(n[0]=='r'){let y=m[n[2]*32+n[1]];if(y&&y.a)s.add(y)}else if(n[0]=='g')for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let y=m[r*32+c];if(y&&y.a)s.add(y)}else for(let x of n.slice(1))if(Array.isArray(x))typeof x[0]=='string'?j(x,s):x.map(y=>j(y,s))};
for(let f of g){let s=new Set();j(f.a,s);f.d=[...s]}
let Y=new Set();
for(let v of g){let S=new Set(),h=[...v.d];while(h.length){let w=h.pop();if(w===v){Y.add(v);break}if(S.has(w))continue;S.add(w);h.push(...w.d)}}
const X=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
const N=v=>{if(typeof v!='string')return typeof v=='number'?v:v===null?0:v&&v.e?v:v?1:0;let k=X.exec(v.trim());return k?k[2]?+k[1]/100:+k[1]:_};
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:v===true?'TRUE':v===false?'FALSE':''+(+v.toPrecision(15));
const B=v=>{if(typeof v!='string')return typeof v=='boolean'?v:v&&v.e?v:v===null?false:v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??_};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const H=(a,b)=>{if(a===null)a=[0,'',false][k(b)];if(b===null)b=[0,'',false][k(a)];let x=k(a),y=k(b);if(x!==y)return x-y;if(x==1){let l=a.toLowerCase(),v=b.toLowerCase();return(l>v)-(l<v)}return(a>b)-(a<b)};
const C=(n,l,h)=>n.length<l||n.length>h;
const r=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const a=n=>{let o=[];for(let z=n[2];z<=n[4];z++)for(let c=n[1];c<=n[3];c++)o.push(G(c,z));return o};
const M=n=>{let o=[];for(let x of n){let q=r(x);if(q)for(let v of a(q)){if(e(v))return v;typeof v=='number'&&o.push(v)}else{let v=N(V(x));if(e(v))return v;o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1,z=-1;for(let x of l){z++;if(x===null||e(x)||k(x)!==k(v))continue;let d=H(x,v);if(t===0){if(d===0)return z}else if(t==1?d<=0:d>=0)f=z;else break}return f};
const h=v=>e(v)?v:Math.trunc(v);
const G=(c,z)=>{let x=m[z*32+c];if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E('#CIRC!');if(x.v===undefined)x.v=V(x.a)??0;return x.v};
const Z=n=>Number.isFinite(n)?n:$;
const U=n=>n.reduce((s,y)=>s+y,0);
const g2=(n,f)=>{let x=M(n);return e(x)?x:f(x)};
const ex=(n,w)=>g2(n,x=>{let z=x[0]??0;for(let y of x)if(w?y>z:y<z)z=y;return z});
const u=n=>h(N(V(n)));
const pk=(q,c,r)=>r<1||c<1?_:r>q[4]-q[2]+1||c>q[3]-q[1]+1?K:G(q[1]+c-1,q[2]+r-1);
const sd=(n,l)=>{if(C(n,1,2))return _;let t=S(V(n[0]));if(e(t))return t;let v=n.length==2?u(n[1]):1;if(e(v))return v;if(v<0)return _;return l?t.slice(0,v):v==0?'':t.slice(-v)};
const pt=(n,z)=>{if(C(n,1,1))return _;let v=N(V(n[0]));if(e(v))return v;v=J(v);if(v<61||v>2958465)return $;let d=new Date((v-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][z]};
const F={SUM:n=>g2(n,x=>Z(U(x))),AVERAGE:n=>g2(n,x=>x.length?Z(U(x)/x.length):D0),MIN:n=>ex(n,0),MAX:n=>ex(n,1),COUNT:n=>{let z=0;for(let x of n){let q=r(x);if(q){for(let v of a(q))z+=typeof v=='number'}else{let v=V(x);z+=+(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v)))}}return z},IF:n=>{if(C(n,2,3))return _;let c=B(V(n[0]));if(e(c))return c;return c?V(n[1]):n.length==3?V(n[2]):false},VLOOKUP:n=>{if(C(n,3,4))return _;let v=V(n[0]);if(e(v))return v;if(v===null)return Q;let q=r(n[1]);if(!q)return _;let c=u(n[2]);if(e(c))return c;let p=n.length==4?B(V(n[3])):true;if(e(p))return p;let z=L(v,a(['g',q[1],q[2],q[1],q[4]]),p?1:0);return z<0?Q:pk(q,c,z+1)},INDEX:n=>{let q=r(n[0]);if(C(n,2,3)||!q)return _;let s=u(n[1]);if(e(s))return s;let c=1;if(n.length==3){c=u(n[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=s;s=1}return pk(q,c,s)},MATCH:n=>{if(C(n,2,3))return _;let v=V(n[0]);if(e(v))return v;if(v===null)return Q;let q=r(n[1]);if(!q)return _;let t=1;if(n.length==3){t=u(n[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return Q;let z=L(v,a(q),t);return z<0?Q:z+1},CONCAT:n=>{let s='';for(let x of n){let q=r(x);for(let v of q?a(q):[V(x)]){let t=S(v);if(e(t))return t;s+=t}}return s},LEFT:n=>sd(n,1),RIGHT:n=>sd(n,0),LEN:n=>{if(C(n,1,1))return _;let t=S(V(n[0]));return e(t)?t:t.length},DATE:n=>{if(C(n,3,3))return _;let p=n.map(u),v=p.find(e);if(v)return v;let[y,m,d]=p;if(y<1900||y>9999)return $;let o=y*12+m-1,w=J(o/12),t=Date.UTC(w,o-w*12,1)/864e5+d-1,s=t+25569-(t<-25508?1:0);return s>=61&&s<=2958465?s:$},YEAR:n=>pt(n,0),MONTH:n=>pt(n,1),DAY:n=>pt(n,2)};
function b(op,x,y){if(op=='&'){let s=S(x);if(e(s))return s;let t=S(y);return e(t)?t:s+t}if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(e(x))return x;if(e(y))return y;let d=H(x,y);return op=='='?d==0:op=='<>'?d!=0:op=='<'?d<0:op=='>'?d>0:op=='<='?d<=0:d>=0}let p=N(x);if(e(p))return p;let s=N(y);if(e(s))return s;if(op=='/')return s==0?D0:Z(p/s);if(op=='^'){if(p==0&&s==0)return $;if(p==0&&s<0)return D0;let v=Math.pow(p,s);return Number.isNaN(v)?$:Z(v)}return Z(op=='+'?p+s:op=='-'?p-s:p*s)}
function V(n){let k=n[0],x;if(k=='n'&&n[1]!='+')x=N(V(n[2]));return k=='l'?n[1]:k=='r'?G(n[1],n[2]):k=='g'?_:k=='w'?E('#NAME?'):k=='n'?n[1]=='+'?V(n[2]):e(x)?x:n[1]=='%'?x/100:-x:k=='f'?Object.hasOwn(F,n[1])?F[n[1]](n[2]):E('#NAME?'):b(n[1],V(n[2]),V(n[3]))}
const f=v=>e(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return o.map(r=>r+'\t'+f(G(...A(r)))+'\n').join('')}
for(let d of fs.readdirSync(I)){let o=O+'/'+d;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
