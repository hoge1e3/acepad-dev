#!run
function *perm(s){
  if(s.length==1){
    yield s;return ;
  }
  for(let i=0;i<s.length;i++){
    const r=[
      ...s.slice(0,i),
      ...s.slice(i+1)];
    for(let e of perm(r)){
      yield [s[i],...e];
    }
  }
}
export async function main(){
  for(let m of
  perm([
    "もう",
    "あなたに",
    "ファイルを",
    "メールで",
    ]
  )){
   this.echo(...m,
   "送りました"); 
  }
}