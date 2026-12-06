import assert from 'node:assert/strict';
import test from 'node:test';
await import('../qol.js');
const q=globalThis.PlanningQol;
const fixture=()=>({weekStart:'2026-12-28',name:'Ma semaine',title:'Planning',subtitle:'twitch.tv/test',background:{colors:['#ffffff','#ffffff'],imageSrc:'data:image/png;base64,YQ==',imageAssetId:'bg'},days:Array.from({length:7},(_,i)=>({name:`Jour ${i}`,title:'Jeu',time:'21h',note:'Découverte',visible:true,status:i===1?'off':'live',imageSrc:'data:image/png;base64,Yg==',imageAssetId:`day-${i}`})),elements:[{id:'image-1',type:'image',src:'data:image/png;base64,Yw==',assetId:'asset-1',x:10,y:20,w:100,h:50,groupId:'g-1'},{id:'text-1',type:'text',text:'bonjour',x:130,y:20,w:100,h:50,fontSize:20,groupId:'g-1'}]});

test('un projet portable conserve les images et les groupes sans dépendre des identifiants IndexedDB',()=>{
  const project=fixture(),packed=q.archive(project),restored=q.readArchive(JSON.parse(JSON.stringify(packed)));
  assert.equal(restored.elements[0].src,project.elements[0].src);assert.equal(restored.days[3].imageSrc,project.days[3].imageSrc);assert.equal(restored.background.imageSrc,project.background.imageSrc);
  assert.equal(restored.elements[0].groupId,'g-1');assert.equal(restored.elements[0].assetId,undefined);assert.equal(restored.days[0].imageAssetId,undefined);
  assert.equal(project.elements[0].assetId,'asset-1','la sauvegarde ne modifie pas le projet actif');
});
test('une image manquante ou un fichier de projet hostile est refusé avant ouverture',()=>{
  const project=fixture();project.days[0].imageSrc='';assert.throws(()=>q.archive(project),/introuvable/);
  const packed=q.archive(fixture());packed.project.elements[0].src='https://example.com/image.png';assert.throws(()=>q.readArchive(packed),/externe/);
  packed.project.elements[0].src='data:image/png;base64,YQ==';packed.project.elements[1].id='image-1';assert.throws(()=>q.readArchive(packed),/Identifiants/);
  assert.throws(()=>q.readArchive({kind:'autre',schema:1}),/compatible/);
});
test('la duplication avance exactement de sept jours même au changement d’année sans modifier la semaine précédente',()=>{
  const original=fixture(),next=q.nextWeek(original);assert.equal(next.weekStart,'2027-01-04');assert.equal(original.weekStart,'2026-12-28');next.days[0].title='Autre';assert.equal(original.days[0].title,'Jeu');
  assert.equal(q.addDays('2026-03-23',7),'2026-03-30');assert.equal(q.validDate('2026-99-99'),false);assert.equal(q.validDate('2026-02-29'),false);assert.equal(q.validDate('2028-02-29'),true);
});
test('le message Discord exclut les jours masqués et neutralise les mentions',()=>{
  const project=fixture();project.days[0].title='@everyone **test**';project.days[2].visible=false;
  const message=q.discordMessage(project);assert.match(message,/Jour 1\*\* — Repos/);assert.doesNotMatch(message,/Jour 2|@everyone/);assert.match(message,/28 décembre/);assert.ok(message.length<=2000);
});
test('le redimensionnement commun conserve les positions relatives et les proportions de texte',()=>{
  const elements=fixture().elements,box=q.bounds(elements),resized=q.resizeGroup(elements,box,box.w*2,box.h*2);
  assert.equal(resized[0].x,10);assert.equal(resized[1].x,250);assert.equal(resized[0].w,200);assert.equal(resized[1].fontSize,40);assert.equal(elements[0].w,100);
});
test('les repères rapprochent les bords et les centres sans attirer les objets éloignés',()=>{
  const snap=q.alignRect({x:98,y:203,w:50,h:50},[{x:100,y:100,w:50,h:50}],{width:800,height:600},5);
  assert.equal(snap.dx,2);assert.equal(snap.dy,0);assert.equal(snap.guides[0].position,100);
  assert.deepEqual(q.alignRect({x:210,y:220,w:40,h:40},[],{width:800,height:600},5).guides,[]);
});
test('les repères proposent un espacement égal entre deux voisins',()=>{
  const result=q.alignRect({x:103,y:20,w:40,h:40},[{x:0,y:20,w:40,h:40},{x:200,y:20,w:40,h:40}],{width:800,height:600},5);
  assert.equal(result.dx,-3);assert.ok(result.guides.some(g=>g.spacing));
});
