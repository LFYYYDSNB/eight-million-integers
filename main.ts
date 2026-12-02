import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const f=readdirSync(I)[0];
const b=readFileSync(I+'/'+f);
const n=b.length;
let i=0,c=0,s=0,mn=Infinity,mx=-Infinity,v=0,g=0,k=0;
for(;i<n;i++){
  const d=b[i];
  if(d===45){g=1;k=1;}
  else if(d>=48&&d<=57){v=v*10+d-48;k=1;}
  else if(k){
    if(g)v=-v;
    c++;s+=v;
    if(v<mn)mn=v;
    if(v>mx)mx=v;
    v=0;g=0;k=0;
  }
}
if(k){
  if(g)v=-v;
  c++;s+=v;
  if(v<mn)mn=v;
  if(v>mx)mx=v;
}
if(!c){mn=0;mx=0;}
mkdirSync(O,{recursive:true});
writeFileSync(O+'/'+f.replace(/\.in$/,'')+'.out',c+'\n'+s+'\n'+mn+'\n'+mx+'\n');
