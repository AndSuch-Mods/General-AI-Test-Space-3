import {categories, score, note} from './scoring.js';
import {icons, laurel} from './icons.js';

async function vector(tag){
  const image=new Image();
  const svg=tag.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();
  return image;
}
export async function makePNG(s){
  const c=document.createElement('canvas');
  c.width=1600;c.height=2334;
  const ctx=c.getContext('2d');
  ctx.scale(2,2);
  const temple=document.getElementById('temple');
  const glyphs=await Promise.all([...icons,laurel].map(vector));
  await Promise.all([temple.decode(), document.fonts.load('400 72px Lora'),
    document.fonts.load('400 30px DM'), document.fonts.load('700 54px DM')]);
  const {points,totals,winner,result}=score({...s,final:true});
  const gold='#f4ca83', ink='#f3f5f6', dim='#b4c4ce';
  function fill(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
  function label(str,x,y,size,weight=400,color=ink,center=false,max=700,font='DM'){
    ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+font;
    ctx.textAlign=center?'center':'left';ctx.textBaseline='middle';
    ctx.fillText(str,x,y,max);
  }
  const x=[446,651];
  fill(0,0,800,1167,'#07151d');
  ctx.drawImage(temple,0,0,800,267);
  const fade=ctx.createLinearGradient(0,183,0,268);
  fade.addColorStop(0,'rgba(7,21,29,0)');fade.addColorStop(1,'#07151d');
  fill(0,183,800,85,fade);
  if('letterSpacing' in ctx)ctx.letterSpacing='3px';
  label('7 WONDERS DUEL',53,64,22,700,gold);
  if('letterSpacing' in ctx)ctx.letterSpacing='0px';
  label('Final score',50,126,69,400,'#fff9ef',false,355,'Lora');
  fill(53,199,41,2,gold);
  label('Age III',109,201,24,400,'#ebdfc9');
  label('Points',54,291,24,400,dim);
  x.forEach((cx,i)=>label(s.names[i],cx,291,27,700,ink,true,194));
  fill(46,323,708,1.4,'#42505a');
  let top=324;
  categories.forEach((name,r)=>{
    const height=r<6?73:94;
    const mid=top+height/2, y=mid-(r<6?0:12);
    ctx.drawImage(glyphs[r],54,mid-16.5,33,33);
    label(name,105,mid+1,28,400,'#e4ecef',false,228);
    x.forEach((cx,i)=>{
      label(points[i][r],cx,y+1,30,400,ink,true);
      if(r>=6)label(note(s,r,i),cx,y+31,21,400,dim,true);
    });
    top+=height;
    fill(46,top-1,708,1.3,r<7?'#293b45':'#aa8b57');
  });
  label('Total',54,1006,33,700);
  x.forEach((cx,i)=>label(totals[i],cx,1006,54,700,i===winner?'#ffcf7c':ink,true,195));
  fill(0,1062,800,105,'#191f21');fill(0,1062,800,1,'#504631');
  label(result,400,1115,30,400,gold,true,610,'Lora');
  const edge=400-Math.min(ctx.measureText(result).width/2,305)-60;
  ctx.drawImage(glyphs[8],edge,1089,45,48);ctx.translate(800,0);ctx.scale(-1,1);ctx.drawImage(glyphs[8],edge,1089,45,48);
  return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error('PNG failed')),'image/png'));
}
