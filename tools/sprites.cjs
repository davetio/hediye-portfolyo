// Development-only atlas unpacker. The game itself needs no packages or server.
const {PNG} = require('pngjs'), fs=require('node:fs'), path=require('node:path');
const src=process.argv[2], dest=path.join(__dirname,'../sprites');
fs.mkdirSync(dest,{recursive:true});
function unpack(file,frames){
  const sheet=PNG.sync.read(fs.readFileSync(path.join(src,file+'.png')));
  for(const [name,x0,y0,x1,y1] of frames){
    let left=x1,right=x0,top=y1,bottom=y0;
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      if(sheet.data[(y*sheet.width+x)*4+3]<70) continue;
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y); bottom=Math.max(bottom,y);
    }
    const frame=new PNG({width:right-left+5,height:bottom-top+5});
    for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      const i=(y*sheet.width+x)*4,j=((y-top+2)*frame.width+x-left+2)*4;
      if(sheet.data[i+3]<12) continue; // discard the near-zero alpha noise around the sprites
      frame.data.writeUInt32LE(sheet.data.readUInt32LE(i),j);
    }
    fs.writeFileSync(path.join(dest,name+'.png'),PNG.sync.write(frame));
    console.log(name,left,top,frame.width,frame.height)
  }
}
unpack('Dört pozlu sevimli oyun maskotu',[
 ['idle',0,0,550,724],['stand',550,0,959,724],['stride',959,0,1510,724],['leap',1510,0,2172,724]]);
unpack('Hediye maskotu yürüyüş ve koşu atlası',[0,1,2,3,4,5,6,7].map(i=>{
 const k=i%4,x=[0,487,884,1312,1774];return [(i<4?'walk':'run')+k,x[k],i<4?0:440,x[k+1],i<4?440:887]
}));
unpack('Hediye maskotunun hareket atlası',[
 ['bend',0,0,508,554],['jump',508,0,1018,554],['land',1018,0,1536,554],
 ['swim0',0,555,540,1024],['swim1',540,555,1085,1024],['balloon',1085,555,1536,1024]]);
