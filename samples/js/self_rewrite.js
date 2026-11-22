#!run
export function main(){
  const f=this.resolve(
    import.meta.url);
  // increases by pressing F5
  let x=29;
  f.text(f.text().replace(
    /x=\d+/,`x=${x+1}`));
}