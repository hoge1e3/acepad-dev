#!run
import {canvas} from "@acepad/canvas";
import {rgb} from "@hoge1e3/color";
export async function main(){
  const {w,h,ctx}=canvas();
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      ctx.fillStyle=
        rgb(y/h*256,0,x/w*256);
      ctx.fillRect(x,y,10,10);
    }
  }
  return ;
}