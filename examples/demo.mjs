import { mkdir, writeFile } from 'node:fs/promises';
import { renderFrames } from '../src/engine.mjs';
const scene = {
  width:1080,height:1920,duration:3,fps:24,background:'#111827',
  layers:[
    {type:'circle',radius:120,fill:'#f59e0b',easing:'smooth',keyframes:[{t:0,x:200,y:960,opacity:0},{t:1,x:540,y:700},{t:3,x:880,y:960}]},
    {type:'rect',width:240,height:36,fill:'#60a5fa',keyframes:[{t:0,x:540,y:1400},{t:3,x:540,y:1150}]}
  ]
};
await mkdir('out',{recursive:true});
for (const {index,svg} of renderFrames(scene)) await writeFile('out/frame-'+String(index).padStart(4,'0')+'.svg',svg);
console.log('SVG frames saved to out/');
