'use strict';
const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const pad = n => String(n).padStart(2,'0');
const img = (file,title,ratio=16/9) => ({file:'media/'+file+'.png',title,ratio});
const water = img('water','Flooded Hall',1996/836);
const sun = img('colonnade','Sunlit Colonnade',1720/720);
const hall = ['The Shell','Temple Walk','The Bridge','Bronze Doors','Nautilus','The Oculus','Temple in the Dunes','Fallen Column']
  .map((name,i)=>({...img('nacre-hall',name,960/510),i,cols:2,rows:4,trim:30/540}));
const gallery = [water,sun,hall[6],hall[1],hall[3],hall[0],hall[7],hall[2],hall[4],hall[5]];
const scenes = [water,sun,hall[6],hall[0]];
const frames = ['Pearl','Colonnade','Over the Gaps','Stepping Stones','Fallen Column','Bridge','First Plate','Echo','Both Plates','Inside the Hall','Ascent','The Shell','Home','Looking Down','Beyond the Doors','The Temple']
  .map((name,i)=>({...img('pearl-sequence',name,600/312),i,cols:3,rows:6,trim:26/338}));
const editor = [img('pearl-editor','Play mode'),img('materials','Materials'),img('profiler','Profiler')];
const copy = [$('#editor-copy').textContent,
  'Compare glass, metal, and pearl under the same light. In the Inspector, adjust the film thickness and preview the nacre finish on a sphere, box, ring, or shell.',
  'Check CPU and GPU timings beside the viewport. The thread timeline breaks a frame into tasks, from updating world transforms to rendering the scene.'];

// Show one frame of an original PNG at a time. Exclude its top strip of debug labels.
function visual(item,lazy=false){
  const box=document.createElement('span');
  box.className='visual';
  const pic=new Image();
  pic.alt=item.title;
  if(lazy) pic.loading='lazy';
  pic.src=item.file;
  box.append(pic);
  if(item.cols){
    box.classList.add('sheet');
    const {cols,rows,trim,i,ratio}=item;
    const fit=()=>{
      if(!box.clientHeight)return;
      const w=Math.max(box.clientWidth,box.clientHeight*ratio);
      const h=w/ratio;
      Object.assign(pic.style,{
        width:w*cols+'px',height:h*rows/(1-trim)+'px',
        left:(box.clientWidth-w)/2-w*(i%cols)+'px',
        top:(box.clientHeight-h)/2-h*(Math.floor(i/cols)+trim)/(1-trim)+'px'
      });
    };
    const observer=new ResizeObserver(fit);
    observer.observe(box);
    box.dispose=()=>observer.disconnect();
  }
  return box;
}
function display(target,item,expand=false){
  target.firstElementChild?.dispose?.();
  target.replaceChildren(visual(item));
  if(expand)target.append($('#editor-shot svg').cloneNode(true));
}
function arrows(target,fn){
  target.addEventListener('keydown',e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();fn(e.key==='ArrowRight'?1:-1)}
  });
  let x,y;
  target.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  target.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6)fn(dx<0?1:-1);
  },{passive:true});
}
function bind(prev,next,target,fn){
  $(prev).onclick=()=>fn(-1);
  $(next).onclick=()=>fn(1);
  arrows($(target),fn);
}
let scene=0,mode=0,frame=0;
bind('#back','#forward','#overview',delta=>{
  scene=(scene+delta+scenes.length)%scenes.length;
  display($('.backdrop'),scenes[scene]);
  $('#scene').textContent=scenes[scene].title;
  $('#number').textContent=pad(scene+1);
  $('.meter i').style.width=(scene+1)/scenes.length*100+'%';
});
$('#enlarge').onclick=()=>openViewer(scenes,scene);
const tabs=all('.switch button');
tabs.forEach((tab,i)=>tab.onclick=()=>{
  mode=i;
  tabs.forEach((button,j)=>button.setAttribute('aria-pressed',j===i));
  $('#editor-copy').textContent=copy[i];
  $('#editor-shot img').src=editor[i].file;
  $('#editor-shot img').alt=editor[i].title+' in Nacre Engine';
});
$('#editor-shot').onclick=()=>openViewer(editor,mode);
gallery.forEach((item,i)=>{
  const btn=document.createElement('button');
  btn.className='tile';
  const name=document.createElement('strong');
  name.textContent=item.title;
  btn.append(visual(item,true),name,$('#editor-shot svg').cloneNode(true));
  btn.setAttribute('aria-label','View '+item.title);
  btn.onclick=()=>openViewer(gallery,i);
  $('.grid').append(btn);
});
function step(delta){
  frame=(frame+delta+frames.length)%frames.length;
  display($('#game'),frames[frame],true);
  $('#frame').textContent=pad(frame+1)+' / 16';
}
bind('#prev-frame','#next-frame','#pearl',step);
step(0);
$('#game').onclick=()=>openViewer(frames,frame);
const dialog=$('dialog');
let collection,index;
function openViewer(items,i){
  collection=items;index=i;
  dialog.showModal();
  change(0);
}
function change(delta){
  index=(index+delta+collection.length)%collection.length;
  const item=collection[index];
  $('#title').textContent=item.title;
  $('#count').textContent=pad(index+1)+' / '+pad(collection.length);
  $('#original').href=item.file;
  $('#original').firstChild.textContent=item.cols?'Contact sheet ':'Original ';
  $('#image').style.setProperty('--ratio',item.ratio);
  display($('#image'),item);
}
bind('#previous','#next','dialog',change);
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target.matches('.viewer,#image'))dialog.close()};
dialog.onclose=()=>{
  $('#image').firstElementChild?.dispose?.();
  $('#image').replaceChildren();
  if(collection===frames)step(index-frame);
};
const menu=$('#menu'),links=$('#links');
function toggle(open){
  links.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(!links.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggle(false);menu.focus()}});
const sections=all('main section');
const anchors=all('nav a');
function highlight(){
  const end=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
  const current=end?sections.at(-1):sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.38).pop()||sections[0];
  for(const a of anchors){
    if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',highlight,{passive:true});
addEventListener('resize',highlight);
highlight();
