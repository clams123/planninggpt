/* Developer-only: VexFlow 4.2.5 emits portable glyph paths, without font downloads.
   SCORE_MODULE_ROOT points to an external node_modules containing vexflow and jsdom. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const dependency = name => require(process.env.SCORE_MODULE_ROOT ? path.join(process.env.SCORE_MODULE_ROOT, name) : name);
const { JSDOM } = dependency('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
dom.window.HTMLCanvasElement.prototype.getContext = () => ({measureText:text=>({width:String(text).length*6})});
const VF = dependency('vexflow');
const score = JSON.parse(fs.readFileSync(path.join(root,'assets/violinist-score.json'),'utf8'));
const ink = '#d5c19b';

score.systems.forEach((system,systemIndex) => {
  const host = document.createElement('div');
  const renderer = new VF.Renderer(host,VF.Renderer.Backends.SVG);
  renderer.resize(1000,108);
  const context = renderer.getContext();
  context.setFillStyle(ink).setStrokeStyle(ink);
  const weights = system.measures.map(m=>Math.max(1,(m.notes?.length||1)*.25));
  const total = weights.reduce((sum,n)=>sum+n,0);
  let x=2;
  system.measures.forEach((measure,measureIndex) => {
    const width=measureIndex===3?998-x:996*weights[measureIndex]/total;
    const stave = new VF.Stave(x,0,width);
    if(measureIndex===0){stave.addClef('treble').addKeySignature(score.key);if(systemIndex===0)stave.addTimeSignature(score.meter);}
    if(measure.doubleBar)stave.setEndBarType(VF.Barline.type.DOUBLE);
    stave.setStyle({strokeStyle:'#b6a684',fillStyle:ink,lineWidth:.8}).setContext(context).draw();
    const notes = measure.rest ? [new VF.StaveNote({keys:['d/5'],duration:'wr',align_center:true})] : measure.notes.map(([key,duration,dots])=>{
      const note = new VF.StaveNote({keys:[key],duration,dots:dots||0,auto_stem:true});
      if(dots)VF.Dot.buildAndAttach([note],{all:true});
      return note;
    });
    if(measure.ornament)notes[measure.ornament.note].addModifier(new VF.Ornament(measure.ornament.type));
    const beams = (measure.beams||[]).map(([first,last])=>new VF.Beam(notes.slice(first,last+1),true));
    const tuplets = measure.tuplet ? [new VF.Tuplet(notes.slice(measure.tuplet.first,measure.tuplet.last+1),{num_notes:measure.tuplet.count,notes_occupied:measure.tuplet.occupied,bracketed:false,ratioed:false})] : [];
    const voice = new VF.Voice({num_beats:3,beat_value:4}).setStrict(false).addTickables(notes);
    new VF.Formatter().joinVoices([voice]).format([voice],width-(measureIndex===0?90:22));
    voice.draw(context,stave);
    beams.forEach(beam=>beam.setContext(context).draw());
    tuplets.forEach(tuplet=>tuplet.setContext(context).draw());
    for(const [first,last,side] of measure.slurs||[]){
      const a=notes[first],b=notes[last],xs=a.getAbsoluteX()+4,xe=b.getAbsoluteX()+5;
      const ys=a.getYs()[0],ye=b.getYs()[0],below=side==='below';
      const y=measure.tuplet?20:(below?Math.max(ys,ye)+8:Math.min(ys,ye)-12);
      const bow=measure.tuplet?-22:(below?15:-15);
      context.beginPath().moveTo(xs,y).bezierCurveTo(xs+(xe-xs)*.25,y+bow,xe-(xe-xs)*.25,y+bow,xe,y).bezierCurveTo(xe-(xe-xs)*.25,y+bow+(below?-2:2),xs+(xe-xs)*.25,y+bow+(below?-2:2),xs,y).closePath().fill();
    }
    if(measure.sectionEnd){context.setFont('Georgia',14,'bold');context.fillText(measure.sectionEnd,x+width-12,16);}
    x+=width;
  });
  if(system.first>1){context.setFont('Georgia',13,'italic');context.fillText(String(system.first),4,14);}
  if(system.section){context.setFont('Georgia',14,'bold');context.fillText(system.section,64,14);}
  const svg=host.querySelector('svg');
  svg.setAttribute('xmlns','http://www.w3.org/2000/svg');
  svg.setAttribute('viewBox','0 0 1000 108');
  svg.setAttribute('width','2000');svg.setAttribute('height','216');
  const title=document.createElementNS('http://www.w3.org/2000/svg','title');
  title.textContent=`Partition, mesures ${system.first} à ${system.first+3}`;svg.prepend(title);
  svg.setAttribute('data-engraving','vexflow-4.2.5');
  fs.writeFileSync(path.join(root,`assets/violinist-score-system-${systemIndex+1}.svg`),svg.outerHTML+'\n');
});
