(function(root){
  'use strict';
  const copy=value=>JSON.parse(JSON.stringify(value));
  function validDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const date=new Date(`${value}T12:00:00Z`);return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value;}
  function monday(now=new Date()){
    const date=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate(),12));
    date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);return date.toISOString().slice(0,10);
  }
  function addDays(value,days){if(!validDate(value))throw new Error('Date invalide.');const date=new Date(`${value}T12:00:00Z`);date.setUTCDate(date.getUTCDate()+days);return date.toISOString().slice(0,10);}
  function weekLabel(value){if(!validDate(value))return '';const format=d=>new Date(`${d}T12:00:00Z`).toLocaleDateString('fr-FR',{day:'numeric',month:'long',timeZone:'UTC'});return `Du ${format(value)} au ${format(addDays(value,6))}`;}
  function nextWeek(project){const next=copy(project);next.weekStart=addDays(project.weekStart||monday(),7);return next;}
  function safeText(value,limit){return String(value||'').replace(/@/g,'@\u200b').replace(/([\\`*_~|>])/g,'\\$1').replace(/[\r\n]+/g,' ').slice(0,limit);}
  function discordMessage(project){
    const lines=[`📅 **${safeText(project.title,100)}**`,weekLabel(project.weekStart),''];
    for(const day of project.days||[]){if(day.visible===false)continue;const name=safeText(day.name,30);lines.push(day.status==='off'?`• **${name}** — Repos`:`• **${name} · ${safeText(day.time,20)}** — ${safeText(day.title,90)}${day.note?`\n  ${safeText(day.note,90)}`:''}`);}
    if(project.subtitle)lines.push('',safeText(project.subtitle,160));return lines.filter(line=>line!==undefined).join('\n').slice(0,1950);
  }
  function imageTargets(project){return [...(project.elements||[]).filter(e=>e.type==='image').map(item=>({item,src:'src',asset:'assetId'})),...(project.days||[]).map(item=>({item,src:'imageSrc',asset:'imageAssetId'})),...(project.background?[{item:project.background,src:'imageSrc',asset:'imageAssetId'}]:[])];}
  function archive(project){
    const data=copy(project);
    for(const {item,src,asset} of imageTargets(data)){if(item[asset]&&!item[src])throw new Error('Une image est introuvable : remplace-la avant de sauvegarder.');delete item[asset];}
    return {kind:'planninggpt-project',schema:1,project:data};
  }
  function readArchive(value){
    if(value?.kind!=='planninggpt-project'||value.schema!==1)throw new Error('Ce fichier n’est pas un projet PlanningGPT compatible.');
    const project=copy(value.project);
    if(!project||!Array.isArray(project.days)||project.days.length!==7||!Array.isArray(project.elements)||project.elements.length>1000)throw new Error('Le projet est incomplet ou trop volumineux.');
    const ids=new Set();for(const element of project.elements){
      if(!/^[a-zA-Z0-9_-]{1,120}$/.test(element.id)||ids.has(element.id))throw new Error('Identifiants de calques invalides.');ids.add(element.id);
      for(const field of ['role','variant','groupId','font','effect','align','fontStyle','transform','verticalAlign','contentLayout','dayField'])if(element[field]&&!/^[a-zA-Z0-9_-]{1,120}$/.test(element[field]))delete element[field];
      for(const field of ['fontSize','weight','letterSpacing','radius','borderWidth','x','y','w','h','rotation','opacity'])if(element[field]!==undefined){const number=Number(element[field]);if(!Number.isFinite(number))delete element[field];else element[field]=number;}
    }
    for(const {item,src,asset} of imageTargets(project)){
      const source=String(item[src]||'');
      if(source&&!/^data:image\/(?:png|jpeg|webp|gif|svg\+xml)[;,]/i.test(source)&&!/^assets\/[a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(source))throw new Error('Le projet contient une image externe non prise en charge.');
      delete item[asset];
    }
    if(project.weekStart&&!validDate(project.weekStart))throw new Error('La date du projet est invalide.');return project;
  }
  function bounds(elements){if(!elements.length)return null;const x=Math.min(...elements.map(e=>e.x)),y=Math.min(...elements.map(e=>e.y));return {x,y,w:Math.max(...elements.map(e=>e.x+e.w))-x,h:Math.max(...elements.map(e=>e.y+e.h))-y};}
  function resizeGroup(elements,box,width,height){const sx=Math.max(1,width)/box.w,sy=Math.max(1,height)/box.h;return elements.map(e=>({...e,x:box.x+(e.x-box.x)*sx,y:box.y+(e.y-box.y)*sy,w:Math.max(e.type==='shape'?1:20,e.w*sx),h:Math.max(e.type==='shape'?1:20,e.h*sy),...(e.fontSize?{fontSize:e.fontSize*Math.min(sx,sy)}:{})}));}
  function alignRect(rect,others,canvas,tolerance=6){
    const guides=[];let dx=0,dy=0;
    for(const [axis,size,limit] of [['x','w',canvas.width],['y','h',canvas.height]]){
      const sources=[rect[axis],rect[axis]+rect[size]/2,rect[axis]+rect[size]],targets=[0,limit/2,limit];
      others.forEach(e=>targets.push(e[axis],e[axis]+e[size]/2,e[axis]+e[size]));
      let best=null;for(const target of targets)for(const source of sources){const delta=target-source;if(Math.abs(delta)<=tolerance&&(!best||Math.abs(delta)<Math.abs(best.delta)))best={delta,position:target};}
      // Equal spacing between two neighbours on the same row / column.
      const cross=axis==='x'?'y':'x',crossSize=axis==='x'?'h':'w';
      const neighbours=others.filter(e=>Math.min(e[cross]+e[crossSize],rect[cross]+rect[crossSize])>Math.max(e[cross],rect[cross]));
      const before=neighbours.filter(e=>e[axis]+e[size]<=rect[axis]).sort((a,b)=>b[axis]+b[size]-a[axis]-a[size])[0];
      const after=neighbours.filter(e=>e[axis]>=rect[axis]+rect[size]).sort((a,b)=>a[axis]-b[axis])[0];
      if(before&&after){const position=(before[axis]+before[size]+after[axis]-rect[size])/2,delta=position-rect[axis];if(Math.abs(delta)<=tolerance&&(!best||Math.abs(delta)<Math.abs(best.delta)))best={delta,position:position+rect[size]/2,spacing:true};}
      if(best){if(axis==='x')dx=best.delta;else dy=best.delta;guides.push({axis,position:best.position,spacing:!!best.spacing});}
    }
    return {dx,dy,guides};
  }
  root.PlanningQol={validDate,monday,addDays,weekLabel,nextWeek,discordMessage,imageTargets,archive,readArchive,bounds,resizeGroup,alignRect};
})(typeof window==='undefined'?globalThis:window);
