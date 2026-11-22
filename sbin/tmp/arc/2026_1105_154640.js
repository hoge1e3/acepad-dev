#!run
import {refInput} from "@hoge1e3/ref-input";
import {t} from "@hoge1e3/dom";
import {ref} from "@hoge1e3/ref";
import {show} from "@acepad/widget";
export async function main(){
  this.widget({wmain});
}
function wmain({c,id}){
  const cref=ref("red");
  return t.div({
      id:id.rtest,
    },
    refInput(cref, 
      t.input({
        type:"color",
        id:id.c,
      })),
    c(id.b,cref,(col)=>
      t.div({
        style:`
        font-color:${col}
        `
      },col)
    ),
  );
}
