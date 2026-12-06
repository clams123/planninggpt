(function(){
  'use strict';

  const VERSION = '2.7.1';
  const MODEL_REVISION = 21;
  const STORAGE_KEY = 'planninggpt_v2_project';
  const ACTIVE_PANEL_KEY = 'planninggpt_v2_active_panel';
  const JOURNEY_STEPS = [
    {panel:'planning',title:'Prépare ta semaine',next:'Choisir un modèle'},
    {panel:'templates',title:'Trouve ton univers',next:'Ajuster le design'},
    {panel:'design',title:'Fais-le à ton image',next:'Ajouter des éléments'},
    {panel:'elements',title:'La touche finale',next:'Exporter PNG'}
  ];
  const CATEGORY_LIBRARY_KEY = 'planninggpt_v2_category_images';
  const DAY_SHORT = ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
  const QUICK_DAY_ALIASES = new Map([
    ['lundi',0],['lun',0],['mardi',1],['mar',1],['mercredi',2],['mer',2],['jeudi',3],['jeu',3],['vendredi',4],['ven',4],['samedi',5],['sam',5],['dimanche',6],['dim',6]
  ]);
  const DEFAULT_DAYS = [
    {name:'Lundi',time:'20h30',title:'Just Chatting',note:'On commence la semaine ensemble',status:'live'},
    {name:'Mardi',time:'Repos',title:'Soirée libre',note:'',status:'off'},
    {name:'Mercredi',time:'21h',title:'Jeu découverte',note:'Une nouvelle aventure',status:'live'},
    {name:'Jeudi',time:'21h',title:'RPG / Aventure',note:'Suite de la quête',status:'live'},
    {name:'Vendredi',time:'21h',title:'Horreur',note:'Plaid et sursauts',status:'live'},
    {name:'Samedi',time:'20h',title:'Avec la commu',note:'Viewers games',status:'live'},
    {name:'Dimanche',time:'14h30',title:'Stream chill',note:'Dimanche détente',status:'live'}
  ];
  const ESPORT_DISCIPLINES = ['MOBA','FPS','MMORPG','VERSUS','RACING','DANCE','BATTLE ROYAL'];
  const DEFAULT_POSTER = {
    eyebrow:'ON SE RETROUVE EN',hero:'LIVE',platform:'EN DIRECT SUR TWITCH !',programTitle:'AU PROGRAMME',
    slots:[
      {time:'17H',title:'SESSION DÉCOUVERTE',details:'Présentation\nQuestions / réponses'},
      {time:'18H',title:'JEU AVEC LA COMMU',details:'Défis participatifs\nInvités bienvenus'},
      {time:'19H',title:'GRAND FINAL',details:'Challenge surprise\nMoment détente'}
    ],
    callout:'DEUX DÉFIS SURPRISE PENDANT LE LIVE !',footer:'BONNE HUMEUR GARANTIE — ON VOUS ATTEND !'
  };
  const EMOJIS = ['🗡️','💚','❤️','✨','🎮','🌙','⭐','💜','🔥','👻','🌸','🧙','☕','💎','🚀','☁️','🎧','🕹️','🐉','🏆','🍄','🌈','🦇','🪄','🎲','🎤','🎻','🎼','🎵','💀','📼','⚔️','🪽','🌌','⚡','🧪','🏙️','🐺','👾','🎹','🎸','🎨','📚','🦊'];
  const FONT_MAP = {
    calligraphic:'Gabriola,"Monotype Corsiva","Apple Chancery","Palatino Linotype",Georgia,serif',
    rounded:'"Trebuchet MS",ui-rounded,sans-serif',
    sans:'"Segoe UI",Arial,sans-serif',
    display:'Impact,"Arial Black",sans-serif',
    condensed:'"Bahnschrift Condensed","Arial Narrow",sans-serif',
    serif:'Georgia,serif',
    hand:'"Segoe Print","Bradley Hand",cursive',
    comic:'"Comic Sans MS","Segoe Print",cursive',
    typewriter:'Consolas,"Lucida Console",monospace',
    mono:'"Courier New",monospace'
  };
  const RECITAL_SYSTEMS = Array.from({length:7},(_,index)=>({first:index*4+1,last:index*4+4,src:`assets/violinist-score-system-${index+1}.svg?v=2.7.1-final`}));

  function recitalScoreMarkup(dayIndex){
    const system=RECITAL_SYSTEMS[clamp(dayIndex,0,6)];
    return `<div class="elDay__scoreNotes" data-score-first="${system.first}" data-score-last="${system.last}" aria-hidden="true"><img src="${system.src}" alt=""></div>`;
  }
  const TEMPLATE_STYLE = {
    virtuoso:{bg:['#0c1214','#1b2021'],angle:120,card:'virtuoso',text:'#f4eee2',accent:'#c4a475'},
    idolpop:{bg:['#fff4fa','#dceefa'],angle:115,card:'idolpop',text:'#27172b',accent:'#bd265b'},
    cloud:{bg:['#f7b7df','#8399f5'],angle:135,card:'cloud',text:'#ffffff',accent:'#292b63'},
    eventposter:{bg:['#241027','#8c284e'],angle:135,card:'eventposter',text:'#fff4df',accent:'#ffb36b'},
    cyber:{bg:['#05050d','#103d55'],angle:120,card:'cyber',text:'#e7fdff',accent:'#22d3ee'},
    rpg:{bg:['#120b1d','#6f2dc5'],angle:145,card:'twitch',text:'#ffffff',accent:'#bf94ff'},
    manga:{bg:['#fff8ff','#d8c9ff'],angle:125,card:'manga',text:'#17121f',accent:'#a855f7'},
    cozy:{bg:['#3a241f','#a96650'],angle:135,card:'cozy',text:'#fff2dc',accent:'#f3c98b'},
    seasonboard:{bg:['#eef4e8','#e9dff4'],angle:135,card:'seasonboard',text:'#263238',accent:'#5c8f82'},
    arcade:{bg:['#0d2d29','#496b3c'],angle:135,card:'arcade',text:'#f7edce',accent:'#e5c473'},
    esport:{bg:['#050817','#111d3f'],angle:130,card:'esport',text:'#f7fbff',accent:'#82ff45'},
    adventure:{bg:['#030b12','#0b2a38'],angle:145,card:'adventure',text:'#edfaff',accent:'#58d8ff'},
    adventure2:{bg:['#020b10','#0b3027'],angle:145,card:'adventure2',text:'#edfaff',accent:'#64dcff'},
    agenda:{bg:['#f7f2e8','#c8d8e8'],angle:140,card:'agenda',text:'#18324a',accent:'#d25b47'},
    polaroid:{bg:['#f6a88d','#7d9fd3'],angle:130,card:'polaroid',text:'#fffdf8',accent:'#ffe16b'},
    roadmap:{bg:['#071b20','#1a6359'],angle:120,card:'roadmap',text:'#f0fffb',accent:'#54f2c2'},
    constellation:{bg:['#eef7f5','#7ba6ad'],angle:145,card:'wuwa',text:'#10363c',accent:'#167a82'},
    spotlight:{bg:['#111111','#3f3f46'],angle:120,card:'spotlight',text:'#ffffff',accent:'#ffffff'},
    columns:{bg:['#170738','#075c99'],angle:135,card:'columns',text:'#ffffff',accent:'#ffe45e'},
    bubblegrid:{bg:['#16002f','#0759db'],angle:135,card:'bubblegrid',text:'#ffffff',accent:'#ff2bd6'},
    horror:{bg:['#050506','#4b0710'],angle:135,card:'horror',text:'#f8fafc',accent:'#ff334d'},
    violin:{bg:['#fffaf0','#dcc8a7'],angle:135,card:'violin',text:'#3e291c',accent:'#70482d'},
    fantasy7:{bg:['#020707','#183b32'],angle:138,card:'fantasy7',text:'#effff7',accent:'#5df2ae'},
    neonduel:{bg:['#010205','#090103'],angle:90,card:'neonblue',text:'#ffffff',accent:'#2f6bff'},
    astralduo:{bg:['#071633','#310922'],angle:90,card:'astralblue',text:'#ffffff',accent:'#a9dcff'}
  };
  const DUO_TEMPLATES = new Set(['spotlight','neonduel','astralduo']);
  const FOCUS_TEMPLATES = new Set(['eventposter']);
  const RANDOM_LAYOUTS = Object.keys(TEMPLATE_STYLE).filter(name=>!DUO_TEMPLATES.has(name)&&!FOCUS_TEMPLATES.has(name));
  const RANDOM_CARD_SKINS = [...RANDOM_LAYOUTS,'spotlight'];
  const MODIFIERS = ['none','poster','ticket','restaurant','rpg','logbook','anime','marathon','release','subathon','indie','challenge'];
  const TYPE_PRESETS = {
    modern:{font:'sans',weight:700,fontStyle:'normal',transform:'none',letterSpacing:0,effect:'none'},
    elegant:{font:'serif',weight:700,fontStyle:'italic',transform:'none',letterSpacing:1,effect:'soft'},
    typewriter:{font:'typewriter',weight:400,fontStyle:'normal',transform:'none',letterSpacing:1,effect:'none'},
    hand:{font:'hand',weight:700,fontStyle:'normal',transform:'none',letterSpacing:0,effect:'soft'},
    comic:{font:'comic',weight:700,fontStyle:'normal',transform:'none',letterSpacing:0,effect:'hard'},
    condensed:{font:'condensed',weight:900,fontStyle:'normal',transform:'uppercase',letterSpacing:2,effect:'none'}
  };
  const TYPE_PRESET_ALIASES = {pop:'comic',pixel:'typewriter',cinema:'condensed',cyber:'typewriter'};

  const $ = id => document.getElementById(id);
  const els = {
    app:$('appRoot'),
    projectName:$('projectName'), undo:$('undoBtn'), redo:$('redoBtn'), resetPlanning:$('resetPlanningBtn'), topReset:$('topResetBtn'), export:$('exportBtn'), projectInfoBtn:$('projectInfoBtn'), projectInfoTooltip:$('projectInfoTooltip'), saveStatus:$('saveStatus'), randomizeDesign:$('randomizeDesignBtn'), randomSettings:$('randomSettingsBtn'), randomControls:$('randomControls'), randomRecent:$('randomRecent'), quickPlanningPanel:$('quickPlanningPanel'), detailedPlanningPanel:$('detailedPlanningPanel'), quickPlanningInput:$('quickPlanningInput'), quickPlanningFeedback:$('quickPlanningFeedback'), quickPlanningCreate:$('quickPlanningCreateBtn'), quickTemplateSelect:$('quickTemplateSelect'), quickTemplatePreview:$('quickTemplatePreview'),
    title:$('planningTitle'), subtitle:$('planningSubtitle'), showQr:$('showQr'), qrUrl:$('qrUrl'), qrUrlField:$('qrUrlField'), qrStatus:$('qrStatus'), dayStrip:$('dayStrip'), visibleDaysStatus:$('visibleDaysStatus'), showAllDays:$('showAllDaysBtn'), hideOffDays:$('hideOffDaysBtn'), posterEditor:$('posterEditor'), posterEyebrow:$('posterEyebrow'), posterHero:$('posterHero'), posterPlatform:$('posterPlatform'), posterProgramTitle:$('posterProgramTitle'), posterCallout:$('posterCallout'), posterFooter:$('posterFooter'), posterSlot1Time:$('posterSlot1Time'), posterSlot1Title:$('posterSlot1Title'), posterSlot1Details:$('posterSlot1Details'), posterSlot2Time:$('posterSlot2Time'), posterSlot2Title:$('posterSlot2Title'), posterSlot2Details:$('posterSlot2Details'), posterSlot3Time:$('posterSlot3Time'), posterSlot3Title:$('posterSlot3Title'), posterSlot3Details:$('posterSlot3Details'), dayName:$('dayName'), dayTime:$('dayTime'), dayStatus:$('dayStatus'), dayTitle:$('dayTitle'), dayNote:$('dayNote'), dayCardColor:$('dayCardColor'), dayTextLayers:$('dayTextLayersBtn'), allDayTextLayers:$('allDayTextLayersBtn'), dayTextLayersStatus:$('dayTextLayersStatus'), dayStar:$('dayStar'), dayImageInput:$('dayImageInput'), dayImageStatus:$('dayImageStatus'), dayImageFit:$('dayImageFit'), dayImageOpacity:$('dayImageOpacity'), dayImageOpacityValue:$('dayImageOpacityValue'), cropDayImage:$('cropDayImageBtn'), removeDayImage:$('removeDayImageBtn'),
    artboard:$('artboard'), viewport:$('canvasViewport'), sizer:$('canvasSizer'), canvasLabel:$('canvasLabel'), preflightStatus:$('preflightStatus'), preflightPanel:$('preflightPanel'), preflightIssues:$('preflightIssues'), zoom:$('zoomInput'), zoomValue:$('zoomValue'), zoomOut:$('zoomOutBtn'), zoomIn:$('zoomInBtn'), grid:$('toggleGridBtn'),
    inspector:$('inspector'), closeInspector:$('closeInspectorBtn'), emptyInspector:$('emptyInspector'), propertyPanel:$('propertyPanel'), layerList:$('layerList'), layerSelect:$('layerSelect'), layerTransparentBackground:$('layerTransparentBackground'),
    propX:$('propX'), propY:$('propY'), propW:$('propW'), propH:$('propH'), propRotation:$('propRotation'), propText:$('propText'), propFontSize:$('propFontSize'), propFont:$('propFont'), propWeight:$('propWeight'), propFontStyle:$('propFontStyle'), propTransform:$('propTransform'), propAlign:$('propAlign'), propVAlign:$('propVAlign'), propVAlignField:$('propVAlignField'), propTextEffect:$('propTextEffect'), propColor:$('propColor'), propFill:$('propFill'), propColorField:$('propColorField'), propFillField:$('propFillField'), propOpacity:$('propOpacity'), textProperties:$('textProperties'), textContentField:$('textContentField'), imageProperties:$('imageProperties'), propImageFit:$('propImageFit'), cropImage:$('cropImageBtn'), replaceImage:$('replaceImageInput'), dayCardProperties:$('dayCardProperties'), propDayLayout:$('propDayLayout'), propShowDayName:$('propShowDayName'), propShowDayTime:$('propShowDayTime'), propShowDayTitle:$('propShowDayTitle'), propShowDayNote:$('propShowDayNote'), applyDayStyleAll:$('applyDayStyleAllBtn'), duplicate:$('duplicateElementBtn'), remove:$('deleteElementBtn'),
    modifierSelect:$('modifierSelect'), typePresetSelect:$('typePresetSelect'), eventBanner:$('eventBanner'), hideModifierLabels:$('hideModifierLabels'), resetLayout:$('resetLayoutBtn'), backgroundColorEditor:document.querySelector('.backgroundColorEditor'), backgroundColorPreview:$('backgroundColorPreview'), backgroundColorPrimary:$('backgroundColorPrimary'), backgroundColorPrimaryValue:$('backgroundColorPrimaryValue'), backgroundColorPrimaryLabel:$('backgroundColorPrimaryLabel'), backgroundColorSecondary:$('backgroundColorSecondary'), backgroundColorSecondaryValue:$('backgroundColorSecondaryValue'), backgroundColorSecondaryField:$('backgroundColorSecondaryField'), backgroundAngle:$('backgroundAngle'), backgroundAngleValue:$('backgroundAngleValue'), backgroundAngleField:$('backgroundAngleField'), resetBackgroundColors:$('resetBackgroundColorsBtn'), transparentBackground:$('transparentBackground'), backgroundImageInput:$('backgroundImageInput'), backgroundImageStatus:$('backgroundImageStatus'), backgroundImageFit:$('backgroundImageFit'), backgroundImageOpacity:$('backgroundImageOpacity'), backgroundImageOpacityValue:$('backgroundImageOpacityValue'), cropBackgroundImage:$('cropBackgroundImageBtn'), removeBackgroundImage:$('removeBackgroundImageBtn'),
    emojiGrid:$('emojiGrid'), imageInput:$('imageInput'), toast:$('toastRegion'), cropModal:$('cropModal'), cropTitle:$('cropTitle'), cropClose:$('cropCloseBtn'), cropStage:$('cropStage'), cropPreview:$('cropPreview'), cropFit:$('cropFit'), cropFitHint:$('cropFitHint'), cropZoom:$('cropZoom'), cropZoomValue:$('cropZoomValue'), cropStretchX:$('cropStretchX'), cropStretchXValue:$('cropStretchXValue'), cropStretchY:$('cropStretchY'), cropStretchYValue:$('cropStretchYValue'), cropPosition:$('cropPosition'), cropReset:$('cropResetBtn'), cropCancel:$('cropCancelBtn'), cropApply:$('cropApplyBtn')
  };

  let selectedDay = 0;
  let selectedId = '';
  let selectedIds = new Set();
  let smartGuides = localStorage.getItem('planninggpt_smart_guides')!=='false';
  let selectedDayPart = null;
  let zoom = 60;
  let gridEnabled = false;
  let interaction = null;
  let history = [];
  let historyIndex = -1;
  let saveTimer = null;
  let historyTimer = null;
  let suppressHistory = false;
  let missingImageCount = 0;
  let cropDraft = null;
  let cropDrag = null;
  let draggedLayerId = '';

  function uid(prefix='el'){
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
  }
  function clone(value){ return JSON.parse(JSON.stringify(value)); }
  function clamp(value,min,max){ return Math.max(min,Math.min(max,Number(value)||0)); }
  function normalizeImageOpacity(value){const number=Number(value);return Number.isFinite(number)?clamp(number,0,1):1;}
  function snap(value){ return gridEnabled ? Math.round(value/10)*10 : Math.round(value); }
  function escapeHtml(value){ return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char])); }
  function color(value,fallback='#ffffff'){ return /^#[0-9a-f]{6}$/i.test(String(value||'')) ? value : fallback; }
  function computedColor(value,fallback='#ffffff'){
    const match=String(value||'').match(/^rgba?\(\s*(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/i);
    if(!match)return color(value,fallback);
    return `#${match.slice(1,4).map(part=>clamp(Math.round(Number(part)),0,255).toString(16).padStart(2,'0')).join('')}`;
  }
  function computedFontKey(value,fallback='sans'){
    const family=String(value||'').toLowerCase();
    const hints=[['comic sans','comic'],['segoe print','hand'],['bradley hand','hand'],['bahnschrift condensed','condensed'],['arial narrow','condensed'],['arial black','display'],['impact','display'],['consolas','typewriter'],['lucida console','typewriter'],['courier new','mono'],['georgia','serif'],['trebuchet','rounded'],['segoe ui','sans'],['arial','sans']];
    return hints.find(([hint])=>family.includes(hint))?.[1]||fallback;
  }
  function elementBase(type,x,y,w,h){ return {id:uid(type),type,x,y,w,h,rotation:0,opacity:1,locked:false}; }
  function minimumElementSize(element){return element?.type==='shape'?1:20;}

  function defaultProject(){
    return {version:VERSION,modelRevision:MODEL_REVISION,name:'Mon planning Twitch',format:'wide',width:1600,height:900,template:'cloud',spotlightInitialized:false,modifier:'none',typePreset:'',randomLocks:{layout:false,cards:false,palette:false,effects:false,typography:false},randomHistory:[],hideModifierLabels:false,eventBanner:'',showQr:false,qrUrl:'https://twitch.tv/ton_lien',title:'Planning de la semaine',subtitle:'twitch.tv/ton_lien',poster:clone(DEFAULT_POSTER),background:{mode:'gradient',colors:['#f7b7df','#8399f5'],angle:135,transparent:false,imageSrc:'',imageAssetId:'',imageName:'',imageFit:'cover',imageOpacity:1,...normalizeImageCrop()},days:clone(DEFAULT_DAYS).map(day=>({...day,visible:true,star:false,imageSrc:'',imageAssetId:'',imageName:'',imageFit:'cover',imageOpacity:1,...normalizeImageCrop()})),elements:[]};
  }
  let project = defaultProject();

  function validateProject(raw){
    if(!raw||typeof raw!=='object'||!Array.isArray(raw.days)||raw.days.length!==7||!Array.isArray(raw.elements))throw new Error('Projet V2 invalide');
    if(!['wide','square'].includes(raw.format)||(raw.format==='wide'&&(Number(raw.width)!==1600||Number(raw.height)!==900))||(raw.format==='square'&&(Number(raw.width)!==1080||Number(raw.height)!==1080)))throw new Error('Format V2 invalide');
    if(raw.template==='candy')raw.template='horror';if(raw.template==='violin2')raw.template='violin';if(!TEMPLATE_STYLE[raw.template])raw.template='cloud';
    raw.modifier=MODIFIERS.includes(raw.modifier)?raw.modifier:'none';raw.typePreset=TYPE_PRESET_ALIASES[raw.typePreset]||raw.typePreset;raw.typePreset=TYPE_PRESETS[raw.typePreset]?raw.typePreset:'';raw.randomLocks=window.PlanningRandomizer.normalizeLocks(raw.randomLocks);raw.randomHistory=(Array.isArray(raw.randomHistory)?raw.randomHistory:[]).filter(item=>item&&TEMPLATE_STYLE[item.layout]&&TEMPLATE_STYLE[item.skin]&&TEMPLATE_STYLE[item.palette]).slice(0,3).map(item=>({layout:item.layout,skin:item.skin,palette:item.palette,angle:clamp(item.angle,0,360),modifier:MODIFIERS.includes(item.modifier)?item.modifier:'none',preset:TYPE_PRESETS[item.preset]?item.preset:''}));raw.hideModifierLabels=!!raw.hideModifierLabels;raw.eventBanner=String(raw.eventBanner||'');raw.showQr=!!raw.showQr;raw.qrUrl=String(raw.qrUrl||raw.subtitle||'https://twitch.tv/ton_lien');
    raw.name=String(raw.name||'Mon planning Twitch');raw.title=String(raw.title||'Planning de la semaine');raw.subtitle=String(raw.subtitle||'');raw.spotlightInitialized=!!raw.spotlightInitialized;raw.modelRevision=Math.max(0,Number(raw.modelRevision)||0);raw.version=VERSION;
    const poster=raw.poster&&typeof raw.poster==='object'?raw.poster:{};raw.poster={eyebrow:String(poster.eyebrow||DEFAULT_POSTER.eyebrow),hero:String(poster.hero||DEFAULT_POSTER.hero),platform:String(poster.platform||DEFAULT_POSTER.platform),programTitle:String(poster.programTitle||DEFAULT_POSTER.programTitle),slots:Array.from({length:3},(_,index)=>({time:String(poster.slots?.[index]?.time||DEFAULT_POSTER.slots[index].time),title:String(poster.slots?.[index]?.title||DEFAULT_POSTER.slots[index].title),details:String(poster.slots?.[index]?.details||DEFAULT_POSTER.slots[index].details)})),callout:String(poster.callout||DEFAULT_POSTER.callout),footer:String(poster.footer||DEFAULT_POSTER.footer)};
    raw.background=raw.background&&Array.isArray(raw.background.colors)&&raw.background.colors.length===2?raw.background:clone(TEMPLATE_STYLE[raw.template].bg);
    if(Array.isArray(raw.background))raw.background={colors:raw.background,angle:135};
    raw.background.mode=raw.background.mode==='solid'?'solid':'gradient';raw.background.colors=[color(raw.background.colors[0],TEMPLATE_STYLE[raw.template].bg[0]),color(raw.background.colors[1],TEMPLATE_STYLE[raw.template].bg[1])];raw.background.angle=Number.isFinite(Number(raw.background.angle))?clamp(raw.background.angle,0,360):135;raw.background.transparent=!!raw.background.transparent;raw.background.imageSrc=String(raw.background.imageSrc||'');raw.background.imageAssetId=String(raw.background.imageAssetId||'');raw.background.imageName=String(raw.background.imageName||'');raw.background.imageFit=['cover','contain','fill'].includes(raw.background.imageFit)?raw.background.imageFit:'cover';raw.background.imageOpacity=normalizeImageOpacity(raw.background.imageOpacity);Object.assign(raw.background,normalizeImageCrop(raw.background));
    raw.days=raw.days.map((day,index)=>({name:String(day?.name||DEFAULT_DAYS[index].name),time:String(day?.time||''),title:String(day?.title||''),note:String(day?.note||''),status:day?.status==='off'?'off':'live',visible:day?.visible!==false,star:!!day?.star,imageSrc:String(day?.imageSrc||''),imageAssetId:String(day?.imageAssetId||''),imageName:String(day?.imageName||''),imageFit:['cover','contain','fill'].includes(day?.imageFit)?day.imageFit:'cover',imageOpacity:normalizeImageOpacity(day?.imageOpacity),...normalizeImageCrop(day)}));
    raw.elements=raw.elements.filter(element=>element&&typeof element==='object'&&['text','emoji','shape','image','day','qr'].includes(element.type)&&typeof element.id==='string').map(element=>{
      const dayField=['name','time','title','note'].includes(element.dayField)?element.dayField:'',minimum=minimumElementSize(element),normalized={...element,x:Number(element.x)||0,y:Number(element.y)||0,w:Math.max(minimum,Number(element.w)||100),h:Math.max(minimum,Number(element.h)||100),rotation:Number(element.rotation)||0,opacity:clamp(element.opacity??1,0,1),dayIndex:element.type==='day'||dayField?clamp(element.dayIndex,0,6):element.dayIndex};if(dayField)normalized.dayField=dayField;else delete normalized.dayField;if(normalized.variant==='candy')normalized.variant='horror';
      if(element.type==='image')Object.assign(normalized,normalizeImageCrop(element),{fit:['cover','contain','fill'].includes(element.fit)?element.fit:'cover'});
      if(normalized.variant==='violin2')normalized.variant='violin';
      if(normalized.variant==='metalcore'){normalized.variant='cloud';Object.assign(normalized,defaultCardColors('cloud'));}
      if(element.type==='text')Object.assign(normalized,{verticalAlign:['top','center','bottom'].includes(element.verticalAlign)?element.verticalAlign:'top',effectOverride:element.effectOverride===true||(!Object.hasOwn(element,'effectOverride')&&element.effect!=='none')});
      if(element.type==='day')Object.assign(normalized,{contentLayout:['standard','poster','feature','image'].includes(element.contentLayout)?element.contentLayout:'standard',verticalAlign:['theme','top','center','bottom'].includes(element.verticalAlign)?element.verticalAlign:'theme',effectOverride:element.effectOverride===true||(!Object.hasOwn(element,'effectOverride')&&element.effect!=='none'),layoutOverride:element.layoutOverride===true,showDayName:element.showDayName!==false,showDayTime:element.showDayTime!==false,showDayTitle:element.showDayTitle!==false,showDayNote:element.showDayNote!==false,dayPartPositions:normalizeDayPartPositions(element.dayPartPositions,normalized)});
      if(!raw.typePreset&&normalized.builtIn&&['text','day'].includes(normalized.type)&&['anime','subathon'].includes(raw.modifier)){normalized.effect='none';normalized.fontStyle=raw.modifier==='anime'?'italic':'normal';}
      return normalized;
    });
    if(['adventure','adventure2'].includes(raw.template))raw.elements.filter(element=>element.builtIn&&element.type==='shape'&&element.x===0&&element.y===0&&element.w===raw.width&&element.h===raw.height&&element.opacity<1).forEach(element=>{element.role='templateBackgroundOverlay';});
    const legacyTitle=raw.elements.find(element=>element.type==='text'&&element.builtIn&&element.y<140&&Number(element.fontSize)>50);if(legacyTitle&&!legacyTitle.role)legacyTitle.role='title';
    const legacySubtitle=raw.elements.find(element=>element.type==='text'&&element.builtIn&&element.y>=120&&element.y<220);if(legacySubtitle&&!legacySubtitle.role)legacySubtitle.role='subtitle';
    return raw;
  }

  function textElement(text,x,y,w,h,size,fill,font='rounded',weight=800,align='left'){
    return {...elementBase('text',x,y,w,h),text,fontSize:size,color:fill,fill:'#ffffff',font,weight,align,verticalAlign:'top',fontStyle:'normal',transform:'none',letterSpacing:0,effect:'none',effectOverride:false};
  }
  const DAY_TEXT_FIELDS = {
    name:{selector:'.elDay__name',property:'name',label:'Jour'},
    time:{selector:'.elDay__time',property:'time',label:'Horaire'},
    title:{selector:'.elDay__title',property:'title',label:'Titre'},
    note:{selector:'.elDay__note',property:'note',label:'Note'}
  };
  function normalizeDayPartPositions(value,element){
    const source=value&&typeof value==='object'?value:{},result={};
    Object.keys(DAY_TEXT_FIELDS).forEach(field=>{
      const position=source[field];if(!position||typeof position!=='object')return;
      const w=clamp(position.w,1,element?.w||9999),h=clamp(position.h,1,element?.h||9999);
      result[field]={x:clamp(position.x,0,Math.max(0,(element?.w||w)-w)),y:clamp(position.y,0,Math.max(0,(element?.h||h)-h)),w,h};
    });
    return result;
  }
  function dayTextValue(element,raw=false){const field=DAY_TEXT_FIELDS[element.dayField],day=project.days[element.dayIndex];if(!field||!day)return element.text||'';return !raw&&element.dayField==='time'&&day.status==='off'?'REPOS':String(day[field.property]||'');}
  function linkedDayTexts(dayIndex){return project.elements.filter(element=>element.type==='text'&&element.dayField&&element.dayIndex===dayIndex);}
  function isHiddenWithDay(element){return (element.type==='day'||element.dayField)&&project.days[element.dayIndex]?.visible===false;}
  function shapeElement(shape,x,y,w,h,fill,radius=20){
    return {...elementBase('shape',x,y,w,h),shape,fill,color:'#ffffff',radius,borderColor:'',borderWidth:0};
  }
  function dayElement(index,x,y,w,h,variant){
    return {...elementBase('day',x,y,w,h),dayIndex:index,variant,fill:defaultCardColors(variant).fill,color:defaultCardColors(variant).color,radius:24,font:'rounded',weight:900,fontStyle:'normal',transform:'none',letterSpacing:0,effect:'none',effectOverride:false,align:'left',verticalAlign:'theme',fontSize:22,contentLayout:'standard',layoutOverride:false,showDayName:true,showDayTime:true,showDayTitle:true,showDayNote:true,dayPartPositions:{}};
  }
  function emojiElement(value,x,y,size=100){ return {...elementBase('emoji',x,y,size,size),text:value,fontSize:size*.82,color:'#ffffff',fill:'#ffffff'}; }
  function qrElement(width,height){const size=width===height?150:135;return {...elementBase('qr',width-size-38,height-size-38,size,size),name:'QR Code',builtIn:true,color:'#111827',fill:'#ffffff'};}
  function svgDataUrl(svg){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}
  function svgImageElement(svg,x,y,w,h,name){return {...elementBase('image',x,y,w,h),src:svgDataUrl(svg),assetId:'',name,fit:'contain',...normalizeImageCrop(),color:'#ffffff',fill:'#ffffff'};}
  function violinWatermark(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 600"><g fill="none" stroke="#70482d" stroke-linecap="round" stroke-linejoin="round"><path fill="#70482d" fill-opacity=".16" stroke-width="7" d="M120 586C54 570 42 510 70 454c17-34 8-68-24-96-42-37-25-112 32-132 27-10 35-38 25-76h34c-10 38-2 66 25 76 57 20 74 95 32 132-32 28-41 62-24 96 28 56 16 116-50 132Z"/><path stroke-width="12" d="M120 230V72M105 75h30l12-34-27-24-27 24 12 34Z"/><path stroke-width="6" d="M92 157h56M83 252c-34 35-31 72-4 99M157 252c34 35 31 72 4 99M78 466c25 27 59 27 84 0"/><path stroke-width="3" d="M114 77v447M120 77v447M126 77v447"/><path stroke-width="8" d="M91 405h58M98 418h44"/><path stroke-width="7" d="M84 286c-18 9-20 31-7 45M156 286c18 9 20 31 7 45"/></g></svg>`;}
  function fantasySwordWatermark(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 720"><defs><linearGradient id="b" x1="0" x2="1"><stop stop-color="#253a39"/><stop offset=".5" stop-color="#d6fff0"/><stop offset="1" stop-color="#142625"/></linearGradient></defs><g stroke="#5df2ae" stroke-linejoin="round"><path fill="url(#b)" stroke-width="5" d="M78 545 91 80l20-65 20 65 12 465-32 76Z"/><path fill="#152725" stroke-width="7" d="m32 536 158 0-18 35H50Z"/><path fill="#10201e" stroke-width="6" d="M94 568h34v105H94z"/><path fill="#5df2ae" stroke-width="4" d="m72 687 39-22 39 22-39 18Z"/><circle cx="111" cy="553" r="15" fill="#07110f" stroke-width="6"/><path fill="none" stroke-width="3" opacity=".7" d="M111 90v425M98 118h26M96 165h30"/></g></svg>`;}
  function questCrestWatermark(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><g fill="none" stroke="#e5c473" stroke-linecap="round" stroke-linejoin="round"><circle cx="200" cy="200" r="174" stroke-width="3" opacity=".6"/><circle cx="200" cy="200" r="151" stroke-width="2" opacity=".35"/><path stroke-width="8" d="m200 69 42 74h-84zm-49 83 42 74h-84zm98 0 42 74h-84z"/><path stroke-width="2" opacity=".55" d="M200 29v30m0 282v30M29 200h30m282 0h30M74 74l21 21m210 210 21 21M326 74l-21 21M95 305l-21 21"/><path stroke-width="7" d="m200 229-12 85 12 23 12-23-12-85zm-28 59h56m-28 49v26"/></g></svg>`;}
  function resonanceWatermark(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 260"><g fill="none" stroke="#167a82" stroke-linecap="round"><path stroke-width="5" d="M8 144c62-112 105 92 170-8s112 77 176-11 110 79 174-4 107 48 184-69"/><path stroke-width="2" opacity=".55" d="M5 174c71-67 118 48 187-12s112 45 180-9 111 41 177-10 101 24 168-37"/><circle cx="548" cy="91" r="65" stroke-width="3"/><circle cx="548" cy="91" r="41" stroke-width="2"/><circle cx="548" cy="91" r="13" fill="#167a82" stroke="none"/><path stroke-width="3" d="M548 8v22M548 152v22M465 91h22M609 91h22"/></g></svg>`;}
  function seasonWheel(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><g fill="none" stroke-linecap="round"><circle cx="200" cy="200" r="154" stroke="#ffffff" stroke-width="18" opacity=".72"/><path d="M200 46a154 154 0 0 1 154 154" stroke="#f2bf57" stroke-width="20"/><path d="M354 200a154 154 0 0 1-154 154" stroke="#d78051" stroke-width="20"/><path d="M200 354A154 154 0 0 1 46 200" stroke="#8db8d8" stroke-width="20"/><path d="M46 200A154 154 0 0 1 200 46" stroke="#79b98f" stroke-width="20"/><path d="M200 60v280M60 200h280" stroke="#ffffff" stroke-width="5" opacity=".7"/></g><g fill="#fff" opacity=".9"><circle cx="122" cy="121" r="19"/><circle cx="278" cy="121" r="19"/><circle cx="278" cy="279" r="19"/><circle cx="122" cy="279" r="19"/></g><g fill="#263238" font-family="Arial" font-size="25" font-weight="700" text-anchor="middle"><text x="122" y="130">&#10047;</text><text x="278" y="130">&#9728;</text><text x="278" y="288">&#9670;</text><text x="122" y="288">&#10022;</text></g></svg>`;}
  function seasonGarden(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 220"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 184c178-104 281 45 433-22s277-10 372 9 235 13 371-58" stroke="#5c8f82" stroke-width="8" opacity=".75"/><path d="M148 138c-8-54 29-88 67-72 9 45-17 78-67 72Zm188 29c-27-43-9-81 30-85 27 35 17 73-30 85Z" fill="#8fc79d" stroke="#527b65" stroke-width="4"/><circle cx="564" cy="145" r="46" fill="#f3c45d" stroke="#d89343" stroke-width="5"/><path d="M564 75v-35m0 215v-35m-70-75h-38m216 0h-38m-120-50-28-27m156 155-28-27m0-101 28-27M486 223l28-27" stroke="#d89343" stroke-width="7"/><path d="M832 162c22-53 69-57 98-24-15 47-59 60-98 24Z" fill="#d78658" stroke="#a45b3d" stroke-width="4"/><g stroke="#7ca8cc" stroke-width="6"><path d="M1060 72v112m-48-84 96 56m0-56-96 56m48-132v208"/><path d="m1047 45 13 27 13-27m-13 160-13 27m-59-117 24-15-2-29m112 0-2 29 24 15m-24 41 2 29 24 15m-134 0 2-29-24-15"/></g></g></svg>`;}
  function esportArena(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><title>ARÈNE ESPORT</title><defs><linearGradient id="arena" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#82ff45"/><stop offset=".5" stop-color="#2ce6ff"/><stop offset="1" stop-color="#ff3ca6"/></linearGradient><pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0v64" fill="none" stroke="#9fefff" stroke-opacity=".08"/></pattern></defs><rect width="1600" height="900" fill="url(#grid)"/><g fill="none" stroke="url(#arena)" stroke-linecap="round" stroke-linejoin="round"><path opacity=".32" stroke-width="3" d="M70 220h390l82 82h516l82-82h390M70 820h330l60-60h680l60 60h330"/><path opacity=".16" stroke-width="44" d="M100 160h320m760 0h320"/><g transform="translate(665 38)"><path stroke-width="8" d="m135 8 58 28-12 96-46 38-46-38-12-96Z"/><path stroke-width="5" d="m98 52 37 61 37-61m-65 20h56"/></g><g transform="translate(80 350)" opacity=".36"><rect width="240" height="148" rx="18"/><path stroke-width="5" d="M30 118 210 30M30 30l180 88M64 75h112M120 30v88"/><circle cx="120" cy="75" r="24"/></g><g transform="translate(1280 350)" opacity=".36"><rect width="240" height="148" rx="18"/><path stroke-width="6" d="M44 103h152l-19-45-36-18H94L63 59Z"/><circle cx="85" cy="105" r="18"/><circle cx="171" cy="105" r="18"/><circle cx="120" cy="45" r="20"/></g><g transform="translate(690 690)" opacity=".32"><circle cx="110" cy="70" r="62"/><circle cx="110" cy="70" r="30"/><path stroke-width="5" d="M110 0v140M40 70h140M63 23l94 94m0-94-94 94"/></g></g></svg>`;}
  function astralConstellation(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><title>Carte des constellations</title><defs><radialGradient id="nebula"><stop stop-color="#cfb8ff" stop-opacity=".2"/><stop offset="1" stop-color="#071633" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#nebula)"/><g fill="none" stroke="#d9e9ff" stroke-width="2" opacity=".28"><path d="M98 186 230 112l128 92 110-48 126 124 154-91 118 85 139-130 144 82 132-93 181 117"/><path d="m155 690 115-106 136 61 116-124 153 93 131-139 146 103 121-83 165 118 133-79"/><path d="M380 75 517 410 762 190l171 286 286-330"/></g><g fill="#fff"><g opacity=".95"><circle cx="98" cy="186" r="5"/><circle cx="358" cy="204" r="6"/><circle cx="594" cy="280" r="4"/><circle cx="866" cy="274" r="6"/><circle cx="1129" cy="226" r="5"/><circle cx="1442" cy="240" r="6"/><circle cx="270" cy="584" r="6"/><circle cx="522" cy="521" r="5"/><circle cx="806" cy="475" r="7"/><circle cx="1073" cy="495" r="5"/><circle cx="1451" cy="534" r="6"/></g><g opacity=".42"><circle cx="74" cy="420" r="3"/><circle cx="450" cy="350" r="3"/><circle cx="680" cy="90" r="3"/><circle cx="1010" cy="340" r="3"/><circle cx="1370" cy="404" r="3"/><circle cx="1200" cy="730" r="3"/><circle cx="620" cy="770" r="3"/></g></g></svg>`;}
  function twitchLogoMark(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260"><path fill="#fff" d="M16 8h208v162l-57 57h-47l-48 33v-33H16Z"/><path fill="#9147ff" d="M32 24h176v139l-48 48h-48l-24 18v-18H32Z"/><path fill="#fff" d="M62 50h116v83l-33 33h-39l-27 21v-21H62Z"/><path fill="#9147ff" d="M95 72h20v55H95zm43 0h20v55h-20z"/></svg>`;}
  function normalizeImageCrop(element={}){return {cropZoom:clamp(element.cropZoom??1,.1,3),cropX:clamp(element.cropX??0,-200,200),cropY:clamp(element.cropY??0,-200,200),stretchX:clamp(element.stretchX??1,.5,3),stretchY:clamp(element.stretchY??1,.5,3)};}
  function imageCropStyle(element){const crop=normalizeImageCrop(element);return `object-fit:${element.fit||'cover'};left:calc(50% + ${crop.cropX}%);top:calc(50% + ${crop.cropY}%);transform:translate(-50%,-50%) scale(${crop.cropZoom}) scaleX(${crop.stretchX}) scaleY(${crop.stretchY})`;}
  function idolPopArtwork(){
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 190"><title>Disque et étoiles pop</title><defs><linearGradient id="idol-chrome" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a9d9ef"/><stop offset=".3" stop-color="#fff"/><stop offset=".55" stop-color="#f29cbb"/><stop offset=".8" stop-color="#c1dfed"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><circle cx="162" cy="94" r="82" fill="url(#idol-chrome)" stroke="#a9bbca" stroke-width="2"/><g fill="none" stroke="#fff" stroke-opacity=".8"><circle cx="162" cy="94" r="68"/><circle cx="162" cy="94" r="61"/><circle cx="162" cy="94" r="52"/></g><circle cx="162" cy="94" r="22" fill="#fff4fa" stroke="#a9bbca"/><circle cx="162" cy="94" r="7" fill="#bd265b"/><g fill="#bd265b"><path d="M42 20 48 46 74 52 48 58 42 84 36 58 10 52 36 46Z"/><path d="m71 125 4 15 15 4-15 4-4 15-4-15-15-4 15-4Z"/></g><path d="M227 12v24m-12-12h24" stroke="#96334f" stroke-width="3"/></svg>`;
  }
  function defaultCardColors(variant){
    if(variant==='virtuoso')return {fill:'#171d1e',color:'#f4eee2'};
    if(variant==='idolpop')return {fill:'#fffafd',color:'#27172b'};
    return {
      cloud:{fill:'#f7f1ff',color:'#292b63'},eventposter:{fill:'#4b1732',color:'#fff4df'},eventpostersquare:{fill:'#4b1732',color:'#fff4df'},cyber:{fill:'#071321',color:'#d9faff'},rpg:{fill:'#e9d2a2',color:'#3f2b1d'},twitch:{fill:'#181022',color:'#ffffff'},manga:{fill:'#ffffff',color:'#17121f'},cozy:{fill:'#fff2dc',color:'#4d3226'},seasonboard:{fill:'#dcebd8',color:'#263238'},arcade:{fill:'#102b28',color:'#f7edce'},esport:{fill:'#080e21',color:'#f7fbff'},adventure:{fill:'#102a2a',color:'#fff3cf'},adventure2:{fill:'#061521',color:'#edfaff'},agenda:{fill:'#fffdf8',color:'#18324a'},polaroid:{fill:'#fffdf8',color:'#24364b'},roadmap:{fill:'#0b2c30',color:'#effff9'},constellation:{fill:'#111536',color:'#f5f3ff'},wuwa:{fill:'#f4faf9',color:'#153f45'},spotlight:{fill:'#171717',color:'#ffffff'},columns:{fill:'#25124f',color:'#ffffff'},bubblegrid:{fill:'#15e7ff',color:'#17052e'},horror:{fill:'#10090b',color:'#ffffff'},violin:{fill:'#fffaf0',color:'#3e291c'},fantasy7:{fill:'#051011',color:'#effff7'},neonblue:{fill:'#040a15',color:'#ffffff'},neonred:{fill:'#130409',color:'#ffffff'},astralblue:{fill:'#07152e',color:'#ffffff'},astralrose:{fill:'#2a071d',color:'#ffffff'}
    }[variant] || {fill:'#ffffff',color:'#111827'};
  }

  function spotlightPositions(width,height,count){
    const square=width===height,gap=square?18:28,margin=square?55:105;
    if(count<=4){const cardW=Math.min(square?300:430,(width-margin*2-gap*Math.max(0,count-1))/Math.max(1,count)),cardH=square?590:535,rowWidth=count*cardW+Math.max(0,count-1)*gap;return Array.from({length:count},(_,index)=>({x:(width-rowWidth)/2+index*(cardW+gap),y:square?300:255,w:cardW,h:cardH}));}
    const columns=count===7?4:3,cardH=square?285:255,top=square?300:285,positions=[];
    for(let row=0;row<2;row++){const rowCount=Math.min(columns,count-row*columns);if(rowCount<=0)continue;const cardW=Math.min(square?245:330,(width-margin*2-gap*(rowCount-1))/rowCount),rowWidth=rowCount*cardW+(rowCount-1)*gap;for(let column=0;column<rowCount;column++)positions.push({x:(width-rowWidth)/2+column*(cardW+gap),y:top+row*(cardH+gap),w:cardW,h:cardH});}
    return positions;
  }
  function spotlightCardLayout(width,height){const visibleIndexes=project.days.map((day,index)=>day.visible!==false?index:-1).filter(index=>index>=0),positions=spotlightPositions(width,height,visibleIndexes.length),byDay=new Map(visibleIndexes.map((dayIndex,index)=>[dayIndex,positions[index]])),fallback={x:width/2-150,y:height/2-120,w:300,h:240};return project.days.map((day,dayIndex)=>({dayIndex,...(byDay.get(dayIndex)||fallback)}));}
  function featureDuoCardLayout(width,height){const square=width===height,visibleIndexes=project.days.map((day,index)=>day.visible!==false?index:-1).filter(index=>index>=0),gap=square?32:54,margin=square?54:74,cardW=(width-margin*2-gap)/2,cardH=square?610:570,top=square?285:220,featured=visibleIndexes.length===2?[{x:margin,y:top,w:cardW,h:cardH},{x:margin+cardW+gap,y:top,w:cardW,h:cardH}]:spotlightPositions(width,height,visibleIndexes.length),byDay=new Map(visibleIndexes.map((dayIndex,index)=>[dayIndex,featured[index]])),fallback={x:width/2-150,y:height/2-120,w:300,h:240};return project.days.map((day,dayIndex)=>({dayIndex,...(byDay.get(dayIndex)||fallback)}));}
  function neonDuelCardLayout(width,height){const square=width===height,visibleIndexes=project.days.map((day,index)=>day.visible!==false?index:-1).filter(index=>index>=0),gap=square?22:54,margin=square?24:42,cardW=(width-margin*2-gap)/2,cardH=height-(square?24:12),top=square?12:6,featured=visibleIndexes.length===2?[{x:margin,y:top,w:cardW,h:cardH},{x:margin+cardW+gap,y:top,w:cardW,h:cardH}]:spotlightPositions(width,height,visibleIndexes.length),byDay=new Map(visibleIndexes.map((dayIndex,index)=>[dayIndex,featured[index]])),fallback={x:width/2-150,y:height/2-120,w:300,h:240};return project.days.map((day,dayIndex)=>({dayIndex,...(byDay.get(dayIndex)||fallback)}));}
  function reflowSpotlightCards(){if(project.template!=='spotlight')return;const layouts=spotlightCardLayout(project.width,project.height);layouts.forEach(layout=>{const card=project.elements.find(element=>element.type==='day'&&element.dayIndex===layout.dayIndex);if(card)Object.assign(card,{x:layout.x,y:layout.y,w:layout.w,h:layout.h});});}
  function reflowDuoFeatureCards(){if(!['neonduel','astralduo'].includes(project.template))return;const layouts=project.template==='neonduel'?neonDuelCardLayout(project.width,project.height):featureDuoCardLayout(project.width,project.height);layouts.forEach(layout=>{const card=project.elements.find(element=>element.type==='day'&&element.dayIndex===layout.dayIndex);if(card)Object.assign(card,{x:layout.x,y:layout.y,w:layout.w,h:layout.h});});}
  function ensureSpotlightCards(){if(project.template!=='spotlight')return;const existing=project.elements.filter(element=>element.type==='day');if(!project.spotlightInitialized){const used=new Set(existing.map(element=>element.dayIndex));project.days.forEach((day,index)=>{day.visible=used.size?used.has(index):index===1||index===4;});project.spotlightInitialized=true;}if(project.days.filter(day=>day.visible!==false).length<2)project.days.filter(day=>day.visible===false).slice(0,2-project.days.filter(day=>day.visible!==false).length).forEach(day=>{day.visible=true;});spotlightCardLayout(project.width,project.height).forEach(layout=>{if(existing.some(card=>card.dayIndex===layout.dayIndex))return;const card=dayElement(layout.dayIndex,layout.x,layout.y,layout.w,layout.h,'spotlight');Object.assign(card,{contentLayout:'feature',align:'center',font:'condensed',fontSize:30,builtIn:true});project.elements.push(card);});reflowSpotlightCards();}

  function cardLayout(style,width,height){
    const square = width===height;
    if(style==='virtuoso')return Array.from({length:7},(_,i)=>({x:square?64:430,y:(square?242:112)+i*(square?110:104),w:square?952:1100,h:square?98:92}));
    if(style==='idolpop'){
      const gap=square?22:28,margin=square?46:64,topW=(width-margin*2-gap*3)/4,bottomW=(width-margin*2-gap*2)/3;
      return Array.from({length:7},(_,i)=>i<4?{x:margin+i*(topW+gap),y:square?285:250,w:topW,h:square?310:253}:{x:margin+(i-4)*(bottomW+gap),y:square?635:548,w:bottomW,h:square?310:253});
    }
    if(style==='eventposter'){const frame=square?{x:55,y:225,w:970,h:300}:{x:65,y:235,w:655,h:570};return Array.from({length:7},(_,dayIndex)=>({dayIndex,...frame}));}
    if(style==='spotlight')return spotlightCardLayout(width,height);
    if(style==='neonduel')return neonDuelCardLayout(width,height);
    if(style==='astralduo')return featureDuoCardLayout(width,height);
    if(style==='seasonboard'){
      if(square)return [[62,275,300,245],[390,250,300,245],[718,275,300,245],[42,600,240,260],[304,570,240,260],[566,600,240,260],[828,570,210,260]].map(([x,y,w,h])=>({x,y,w,h}));
      return [[72,270,340,235],[444,235,340,235],[816,270,340,235],[1188,235,340,235],[190,575,370,230],[615,540,370,230],[1040,575,370,230]].map(([x,y,w,h])=>({x,y,w,h}));
    }
    if(style==='esport'){
      const gap=square?18:26,margin=square?50:70,topW=(width-margin*2-gap*3)/4,bottomW=(width-margin*2-gap*2)/3;
      return Array.from({length:7},(_,i)=>i<4?{x:margin+i*(topW+gap),y:square?285:260,w:topW,h:square?270:235}:{x:margin+(i-4)*(bottomW+gap),y:square?600:545,w:bottomW,h:square?270:245});
    }
    if(style==='columns'){
      if(!square){const gap=18,margin=45,cardW=(width-margin*2-gap*6)/7;return Array.from({length:7},(_,i)=>({x:margin+i*(cardW+gap),y:270,w:cardW,h:515}));}
      const gap=18,margin=42,topW=(width-margin*2-gap*3)/4,bottomW=(width-margin*2-gap*2)/3;
      return Array.from({length:7},(_,i)=>i<4?{x:margin+i*(topW+gap),y:275,w:topW,h:300}:{x:margin+(i-4)*(bottomW+gap),y:620,w:bottomW,h:320});
    }
    if(style==='bubblegrid'){
      const gap=square?18:24,margin=square?42:62,topCount=4,bottomCount=3;
      const topW=(width-margin*2-gap*(topCount-1))/topCount,bottomW=(width-margin*2-gap*(bottomCount-1))/bottomCount;
      const topY=square?265:250,topH=square?315:255,bottomY=square?615:550,bottomH=square?330:255;
      return Array.from({length:7},(_,i)=>i<topCount?{x:margin+i*(topW+gap),y:topY,w:topW,h:topH}:{x:margin+(i-topCount)*(bottomW+gap),y:bottomY,w:bottomW,h:bottomH});
    }
    if(style==='arcade'){
      const gap=square?18:22,margin=square?58:72,topW=(width-margin*2-gap*3)/4,bottomW=(width-margin*2-gap*2)/3;
      return Array.from({length:7},(_,i)=>i<4?{x:margin+i*(topW+gap),y:square?295:290,w:topW,h:square?265:225}:{x:margin+(i-4)*(bottomW+gap),y:square?605:560,w:bottomW,h:square?265:225});
    }
    if(style==='adventure'){
      if(!square){const margin=55,gap=14,cardW=(width-margin*2-gap*6)/7;return Array.from({length:7},(_,i)=>({x:margin+i*(cardW+gap),y:630,w:cardW,h:215}));}
      const margin=44,gap=14,topW=(width-margin*2-gap*3)/4,bottomW=(width-margin*2-gap*2)/3;
      return Array.from({length:7},(_,i)=>i<4?{x:margin+i*(topW+gap),y:545,w:topW,h:205}:{x:margin+(i-4)*(bottomW+gap),y:775,w:bottomW,h:205});
    }
    if(style==='adventure2'){
      const size=square?220:270,gap=square?28:82,topY=square?260:205,bottomY=square?610:530;
      return Array.from({length:7},(_,i)=>{
        const row=i<4?0:1,index=row?i-4:i,count=row?3:4,rowWidth=count*size+(count-1)*gap;
        return {x:(width-rowWidth)/2+index*(size+gap),y:row?bottomY:topY,w:size,h:size};
      });
    }
    if(style==='horror'&&!square){const spots=[[70,250],[440,225],[810,260],[1180,230],[255,555],[650,530],[1045,565]];return spots.map(([x,y])=>({x,y,w:300,h:245}));}
    if(style==='rpg'&&!square){const topGap=24,topW=430,topStart=(width-topW*3-topGap*2)/2,bottomGap=22,bottomW=322,bottomStart=(width-bottomW*4-bottomGap*3)/2;return Array.from({length:7},(_,index)=>index<3?{x:topStart+index*(topW+topGap),y:250,w:topW,h:260}:{x:bottomStart+(index-3)*(bottomW+bottomGap),y:548,w:bottomW,h:225});}
    if(style==='violin'){const gap=square?18:22,margin=square?140:150,cardW=(width-margin*2-gap*3)/4;return Array.from({length:7},(_,i)=>{const row=i<4?0:1,index=row?i-4:i,count=row?3:4,rowWidth=count*cardW+(count-1)*gap;return {x:(width-rowWidth)/2+index*(cardW+gap),y:row?(square?700:630):(square?300:285),w:cardW,h:row?(square?235:195):(square?235:225)};});}
    if(style==='fantasy7'&&!square){const gap=16,margin=46,cardW=(width-margin*2-gap*6)/7,tops=[300,266,314,250,302,274,320],bottom=820;return tops.map((y,index)=>({x:margin+index*(cardW+gap),y,w:cardW,h:bottom-y}));}
    if(style==='agenda'){
      const gap=18,top=225,margin=55,cardW=(width-margin*2-gap)/2,cardH=(height-top-45-gap*3)/4;
      return Array.from({length:7},(_,i)=>{const column=i<4?0:1,row=i<4?i:i-4;return {x:margin+column*(cardW+gap),y:top+row*(cardH+gap)+(column?cardH*.42:0),w:cardW,h:cardH};});
    }
    if(style==='roadmap'&&!square){const gap=18,margin=54,cardW=(width-margin*2-gap*6)/7;return Array.from({length:7},(_,i)=>({x:margin+i*(cardW+gap),y:i%2?475:245,w:cardW,h:300}));}
    if(style==='constellation'&&!square){const gap=24,topW=338,topStart=(width-topW*4-gap*3)/2,bottomW=390,bottomStart=(width-bottomW*3-gap*2)/2;return Array.from({length:7},(_,index)=>index<4?{x:topStart+index*(topW+gap),y:286+(index%2)*12,w:topW,h:218}:{x:bottomStart+(index-4)*(bottomW+gap),y:548+(index%2)*10,w:bottomW,h:230});}
    if (square || style==='cozy' || style==='rpg' || style==='polaroid') {
      const cols=4,gap=24,cardW=(width-100-gap*3)/4,cardH=square?300:250;
      return Array.from({length:7},(_,i)=>{
        const row=i<4?0:1, index=row===0?i:i-4, count=row===0?4:3;
        const rowWidth=count*cardW+(count-1)*gap;
        return {x:(width-rowWidth)/2+index*(cardW+gap),y:(square?285:245)+row*(cardH+28),w:cardW,h:cardH};
      });
    }
    const gap=18,margin=54,cardW=(width-margin*2-gap*6)/7;
    return Array.from({length:7},(_,i)=>({x:margin+i*(cardW+gap),y:style==='cyber'?230+(i%2)*38:245,w:cardW,h:style==='manga'?500-(i%3)*22:520}));
  }

  function migrateViolinSecondScore(){
    if(project.template!=='violin')return;
    const square=project.width===project.height,oldCardY=square?625:565,newCardY=square?700:630,oldStaffTop=532,newStaffTop=square?650:590,staffShift=newStaffTop-oldStaffTop;
    project.elements.filter(element=>element.builtIn).forEach(element=>{
      if(element.type==='day'&&element.dayIndex>=4&&element.y===oldCardY){element.y=newCardY;if(!square&&element.h===225)element.h=195;return;}
      if(element.type==='shape'&&element.w===project.width-140&&element.h===2&&[532,550,568,586,604].includes(element.y)){element.y+=staffShift;return;}
      if(element.type==='shape'&&element.w===3&&element.h===76&&element.y===530){element.y+=staffShift;return;}
      if(element.type!=='text')return;
      if(element.text==='II.  ANDANTE'&&element.y===498)element.y=newStaffTop-35;
      else if(element.text==='𝄞'&&element.y===505)element.y=newStaffTop-27;
      else if(['V','VI','VII'].includes(element.text)&&element.y===oldCardY-29)element.y=newCardY-29;
      else if(['♪','♫','♩'].includes(element.text)&&[505,510,515,518].includes(element.y))element.y+=staffShift;
      else if(element.text==='Op. 7  •  Moderato'&&element.x===55&&element.w===320)element.w=250;
    });
  }

  function buildTemplate(name,{keepBackground=false}={}){
    const previousTemplate=project.template;
    if(DUO_TEMPLATES.has(previousTemplate)&&!DUO_TEMPLATES.has(name))project.days.forEach(day=>{day.visible=true;});
    if(FOCUS_TEMPLATES.has(previousTemplate)&&!FOCUS_TEMPLATES.has(name))project.days.forEach(day=>{day.visible=true;});
    const style=TEMPLATE_STYLE[name]||TEMPLATE_STYLE.cloud;
    const {width,height}=project;
    if(name==='spotlight'&&!project.spotlightInitialized){project.days.forEach((day,index)=>{day.visible=index===1||index===4;});project.spotlightInitialized=true;}
    if(['neonduel','astralduo'].includes(name)&&project.days.filter(day=>day.visible!==false).length!==2)project.days.forEach((day,index)=>{day.visible=index===1||index===5;});
    if(name==='eventposter'){const focus=project.days[selectedDay]?.visible!==false?selectedDay:Math.max(0,project.days.findIndex(day=>day.visible!==false));selectedDay=focus;project.days.forEach((day,index)=>{day.visible=index===focus;});}
    const elements=[];
    const dark=name==='manga' ? '#17121f' : style.text;
    const heading=textElement(project.title,70,45,width-140,105,width===height?64:76,dark,'rounded',900,'center');heading.role='title';elements.push(heading);
    const subtitle=textElement(project.subtitle,250,150,width-500,42,27,name==='manga'?'#6b21a8':style.text,'sans',800,'center');subtitle.role='subtitle';elements.push(subtitle);
    if(name==='virtuoso'){
      const square=width===height;
      Object.assign(heading,{x:64,y:square?78:104,w:square?750:340,h:square?104:180,font:'calligraphic',fontStyle:'normal',fontSize:square?68:68,weight:400,align:'left',letterSpacing:0,color:'#f4eee2',effect:'none'});
      Object.assign(subtitle,{x:68,y:square?180:292,w:square?750:340,h:32,font:'sans',fontSize:square?18:18,weight:400,align:'left',letterSpacing:1,color:'#c4b59e'});
      const eyebrow=textElement('VIOLONISTE / LIVE',68,square?45:62,440,24,14,'#c4a475','sans',700,'left');eyebrow.letterSpacing=5;elements.push(eyebrow);
      const instrument={...elementBase('image',square?858:25,square?24:300,square?160:350,square?190:570),src:'assets/violinist-recital-v1.png',assetId:'',name:'Violon de concert',fit:'contain',...normalizeImageCrop(),role:'recitalArtwork',opacity:1};elements.unshift(instrument);
      const program=textElement('LE PROGRAMME',square?64:430,square?211:67,square?952:1100,22,13,'#c4a475','sans',700,'left');program.letterSpacing=4;elements.push(program);
      const divider=shapeElement('rect',square?40:405,square?242:112,1,square?758:716,'#c4a475',0);divider.opacity=.3;elements.unshift(divider);
      const footer=textElement('EN DIRECT · CETTE SEMAINE',square?410:650,height-49,square?612:880,23,12,'#bcae98','sans',500,'right');footer.letterSpacing=3;elements.push(footer);
    }
    if(name==='idolpop'){
      Object.assign(heading,{x:64,y:58,w:width-128,h:92,font:'sans',fontSize:width===height?56:72,weight:900,align:'left',letterSpacing:-2,color:'#27172b',effect:'none'});
      Object.assign(subtitle,{x:68,y:160,w:width-136,h:34,font:'sans',fontSize:21,weight:700,align:'left',letterSpacing:2,color:'#96334f'});
      const record=svgImageElement(idolPopArtwork(),width-325,24,260,190,'Disque et étoiles pop');record.role='templateBackgroundOverlay';record.opacity=.42;elements.unshift(record);
      const rail=shapeElement('rect',64,214,width-128,2,'#bd265b',1);rail.opacity=.3;elements.unshift(rail);
      const footer=textElement('ON AIR  /  ENCORE ENSEMBLE',64,height-53,width-128,28,16,'#96334f','sans',800,'right');footer.letterSpacing=4;elements.push(footer);
    }
    if(name==='spotlight'){Object.assign(heading,{font:'display',fontSize:68,transform:'uppercase',letterSpacing:3});Object.assign(subtitle,{font:'sans',fontStyle:'italic'});}
    if(name==='eventposter'){Object.assign(heading,{align:'right',x:width===height?470:720,y:width===height?42:38,w:width===height?550:800,h:68,font:'rounded',fontSize:width===height?31:42,color:'#fff4df',weight:900,letterSpacing:-1,effect:'soft'});Object.assign(subtitle,{align:width===height?'center':'right',x:width===height?120:1080,y:height-(width===height?52:54),w:width===height?840:440,h:34,font:'rounded',fontSize:width===height?20:21,color:'#ffcf91',weight:800});}
    if(name==='rpg'){Object.assign(heading,{align:'left',x:55,w:1030,font:'sans',fontSize:76,color:'#ffffff',weight:900,letterSpacing:-2});Object.assign(subtitle,{align:'left',x:58,w:720,y:150,font:'sans',fontSize:25,color:'#d9c2ff',weight:700});}
    if(name==='columns'){Object.assign(heading,{align:'left',x:width===height?45:55,y:38,w:width===height?width-90:1040,font:'display',fontSize:width===height?62:80,color:'#ffe45e',transform:'uppercase',letterSpacing:4,effect:'hard'});Object.assign(subtitle,{align:'right',x:width===height?45:820,w:width===height?width-90:720,y:158,font:'typewriter',fontSize:23,color:'#55f3ff',transform:'uppercase',letterSpacing:3,effect:'neon'});}
    if(name==='bubblegrid'){Object.assign(heading,{align:'left',x:width===height?45:70,y:38,w:width===height?width-90:1110,font:'display',color:'#fff23d',fontSize:width===height?62:82,transform:'uppercase',letterSpacing:4,effect:'hard'});Object.assign(subtitle,{align:'right',x:width===height?45:820,y:157,w:width===height?width-90:690,font:'comic',color:'#63f5ff',fontSize:25,transform:'uppercase',letterSpacing:2,effect:'hard'});}
    if(name==='cozy'){Object.assign(heading,{x:width===height?85:125,y:width===height?52:42,w:width===height?width-170:width-250,font:'hand',fontSize:width===height?58:72,color:'#fff2dc',weight:700,letterSpacing:1,effect:'soft'});Object.assign(subtitle,{x:width===height?180:400,y:width===height?150:142,w:width===height?width-360:width-800,font:'serif',fontStyle:'italic',fontSize:23,color:'#f3c98b',weight:700});}
    if(name==='seasonboard'){Object.assign(heading,{align:'center',x:width===height?90:250,y:width===height?48:42,w:width===height?width-180:width-500,h:82,font:'comic',fontSize:width===height?52:62,color:'#263238',weight:900,letterSpacing:-1,effect:'none'});Object.assign(subtitle,{align:'center',x:width===height?180:430,y:width===height?142:137,w:width===height?width-360:width-860,h:36,font:'rounded',fontSize:width===height?19:22,color:'#4f746d',weight:800,letterSpacing:2,effect:'none'});}
    if(name==='arcade'){Object.assign(heading,{x:width===height?90:160,y:52,w:width===height?width-180:width-320,h:96,font:'serif',fontSize:width===height?63:76,color:'#f7edce',weight:900,letterSpacing:2,effect:'soft'});Object.assign(subtitle,{x:width===height?180:430,y:157,w:width===height?width-360:width-860,h:38,font:'serif',fontStyle:'italic',fontSize:24,color:'#e5c473',weight:700});}
    if(name==='esport'){Object.assign(heading,{align:'left',x:width===height?55:72,y:width===height?42:34,w:width===height?width-110:920,h:90,font:'condensed',fontSize:width===height?58:76,color:'#f7fbff',weight:900,transform:'uppercase',letterSpacing:4,effect:'hard'});Object.assign(subtitle,{align:'right',x:width===height?55:930,y:width===height?145:145,w:width===height?width-110:590,h:34,font:'mono',fontSize:width===height?17:20,color:'#82ff45',weight:900,transform:'uppercase',letterSpacing:4,effect:'neon'});const arena=svgImageElement(esportArena(),0,0,width,height,'ARÈNE ESPORT');arena.opacity=.9;arena.role='templateBackgroundOverlay';elements.unshift(arena);}
    if(name==='adventure'){Object.assign(heading,{align:width===height?'center':'left',x:width===height?60:55,y:width===height?32:38,w:width===height?width-120:680,h:width===height?74:66,font:'condensed',fontSize:width===height?46:48,color:'#edfaff',weight:900,transform:'uppercase',letterSpacing:4,effect:'neon'});Object.assign(subtitle,{align:width===height?'center':'left',x:width===height?120:60,y:width===height?110:108,w:width===height?width-240:540,h:36,font:'sans',fontSize:width===height?18:21,color:'#8de8ff',weight:800,transform:'uppercase',letterSpacing:3,effect:'soft'});}
    if(name==='adventure2'){Object.assign(heading,{align:'center',x:width===height?80:190,y:width===height?34:28,w:width===height?width-160:width-380,h:72,font:'condensed',fontSize:width===height?48:56,color:'#f4fcff',weight:900,transform:'uppercase',letterSpacing:5,effect:'neon'});Object.assign(subtitle,{align:'center',x:width===height?140:360,y:width===height?115:105,w:width===height?width-280:width-720,h:34,font:'mono',fontSize:width===height?17:20,color:'#8de8ff',weight:900,transform:'uppercase',letterSpacing:4,effect:'neon'});}
    if(name==='horror'){Object.assign(heading,{align:'left',x:70,w:1050,font:'display',fontSize:86,color:'#f8fafc',transform:'uppercase',letterSpacing:4,effect:'hard'});Object.assign(subtitle,{align:'right',x:850,w:670,y:155,font:'typewriter',fontSize:24,color:'#ff334d',transform:'uppercase',letterSpacing:3});}
    if(name==='violin'){Object.assign(heading,{font:'serif',fontStyle:'italic',fontSize:70,color:style.text,letterSpacing:2});Object.assign(subtitle,{font:'serif',fontStyle:'italic',fontSize:25,color:style.accent});}
    if(name==='constellation'){Object.assign(heading,{align:'left',x:58,w:940,font:'sans',fontSize:68,transform:'none',letterSpacing:0,color:'#10363c'});Object.assign(subtitle,{align:'left',x:62,w:620,y:148,font:'mono',fontSize:20,color:style.accent,letterSpacing:4});}
    if(name==='fantasy7'){Object.assign(heading,{align:'left',x:55,w:1030,font:'condensed',fontSize:86,color:style.text,transform:'uppercase',letterSpacing:6,effect:'hard'});Object.assign(subtitle,{align:'right',x:930,w:600,y:155,font:'mono',fontSize:23,color:style.accent,transform:'uppercase',letterSpacing:3});}
    if(name==='neonduel'){Object.assign(heading,{x:project.width/2-260,y:123,w:520,h:28,font:'condensed',fontSize:16,color:'#ffffff',transform:'uppercase',letterSpacing:6,effect:'none',opacity:.68});Object.assign(subtitle,{x:project.width/2-300,y:project.height-25,w:600,h:20,font:'mono',fontSize:13,color:'#ffffff',transform:'uppercase',letterSpacing:4,opacity:.72});}
    if(name==='astralduo'){Object.assign(heading,{x:project.width/2-360,y:34,w:720,h:70,font:'serif',fontStyle:'italic',fontSize:52,color:'#ffffff',letterSpacing:3,effect:'soft'});Object.assign(subtitle,{x:project.width/2-280,y:108,w:560,h:30,font:'sans',fontSize:16,color:'#f7d7f0',transform:'uppercase',letterSpacing:5});}
    if(name==='agenda'){Object.assign(heading,{align:'left',font:'serif',x:70,w:width===height?width-140:1050,h:width===height?92:112,color:style.text});Object.assign(subtitle,{align:'left',x:72,y:width===height?148:158,w:650,color:style.accent});elements.unshift(shapeElement('rect',42,42,10,height-84,style.accent,5));}
    if(name==='roadmap'){elements.unshift(shapeElement('rect',65,438,width-130,10,style.accent,5));elements.push(emojiElement('🚀',width-125,390,82));}
    if(name==='rpg'){
      const topRail=shapeElement('rect',34,210,width-68,6,'#9147ff',3);topRail.locked=true;elements.unshift(topRail);
      const logo=svgImageElement(twitchLogoMark(),width-245,24,175,185,'Logo Twitch');logo.locked=true;elements.push(logo);
      const livePill=shapeElement('rect',width-505,82,220,48,'#772ce8',14);livePill.locked=true;elements.unshift(livePill);
      const live=textElement('EN LIVE',width-485,93,180,30,22,'#ffffff','sans',900,'center');live.letterSpacing=3;live.locked=true;elements.push(live);
    }
    if(name==='constellation'){
      const resonance=svgImageElement(resonanceWatermark(),width-790,18,730,250,'Onde de résonance');resonance.opacity=.58;resonance.locked=true;elements.unshift(resonance);
      [[width-250,48,166],[width-215,83,96],[32,height-205,150]].forEach(([x,y,size],index)=>{const ring=shapeElement('circle',x,y,size,size,index===1?'#4ed6d5':'#e8f5f3',size/2);ring.borderColor='#167a82';ring.borderWidth=index===1?4:2;ring.opacity=index===1 ? .24 : .42;ring.locked=true;elements.unshift(ring);});
      const resonanceLabel=textElement('RESONANCE // WEEK 07',62,210,430,28,16,'#167a82','mono',900,'left');resonanceLabel.letterSpacing=4;resonanceLabel.locked=true;elements.push(resonanceLabel);
    }
    if(name==='seasonboard'){
      const wheel=svgImageElement(seasonWheel(),width/2-(width===height?205:225),178,width===height?410:450,width===height?410:450,'Roue des quatre saisons');wheel.opacity=.2;wheel.role='templateBackgroundOverlay';elements.unshift(wheel);
      const titleRail=shapeElement('rect',width===height?205:435,width===height?207:196,width===height?width-410:width-870,5,'#5c8f82',3);titleRail.opacity=.58;elements.unshift(titleRail);
    }
    const layouts=cardLayout(name,width,height);
    layouts.forEach((layout,index)=>{
      const card=dayElement(layout.dayIndex??index,layout.x,layout.y,layout.w,layout.h,style.card);
      const visibleSide=project.days.map((day,dayIndex)=>day.visible!==false?dayIndex:-1).filter(dayIndex=>dayIndex>=0).indexOf(layout.dayIndex??index);
      if(name==='manga') card.rotation=[-2,1,-1,2,-1,1,-2][index];
      if(name==='virtuoso')Object.assign(card,{contentLayout:'standard',align:'left',font:'serif',fontStyle:'italic',fontSize:width===height?20:22,weight:400,fill:'#171d1e',color:'#f4eee2',accent:'#c4a475',effect:'none'});
      if(name==='idolpop'){
        const fills=['#fffafd','#e4f3ff','#ffe0ed','#fff3cf','#e7f7ef','#fbe7ee','#e4edf8'];
        Object.assign(card,{contentLayout:'standard',align:'left',font:'sans',fontSize:width===height?20:22,fill:fills[index],color:'#27172b',accent:'#bd265b',effect:'none'});
      }
      if(name==='polaroid') card.rotation=[-3,2,-1,3,-2,1,-3][index];
      if(name==='eventposter')Object.assign(card,{variant:width===height?'eventpostersquare':'eventposter',contentLayout:'feature',align:'left',font:'rounded',fontSize:width===height?30:36,fill:'#4b1732',color:'#fff4df',accent:'#ffb36b',showDayNote:false});
      if(name==='rpg')Object.assign(card,{contentLayout:'poster',align:'center',font:'sans',fontSize:index<3?24:21});
      if(name==='constellation')Object.assign(card,{contentLayout:'standard',align:'left',font:'condensed',fontSize:22});
      if(name==='spotlight')Object.assign(card,{contentLayout:'feature',align:'center',font:'condensed',fontSize:30});
      if(name==='columns'){
        const fills=['#2a1258','#083e68','#551738','#12443d','#4a2c12','#1b2e64','#501650'],accents=['#ff4fd8','#49e9ff','#ff6577','#5effa1','#ffe45e','#7ca3ff','#d96cff'];
        Object.assign(card,{contentLayout:'poster',align:'center',font:'typewriter',fontSize:22,fill:fills[index],color:'#ffffff',accent:accents[index]});
        if(width!==height){card.y+=[18,0,28,8,34,4,22][index];card.h-=[18,0,28,8,34,4,22][index];}
      }
      if(name==='bubblegrid'){
        const fills=['#14e6ff','#ff3bbb','#fff23d','#8d5cff','#58f77b','#ff8a2a','#4c7dff'];
        Object.assign(card,{contentLayout:'standard',align:'left',font:'rounded',fontSize:23,fill:fills[index],color:index===3||index===6?'#ffffff':'#17052e',effect:'none'});
        card.rotation=[-2,2,-1,2,1,-2,1][index];
      }
      if(name==='cozy')Object.assign(card,{contentLayout:'standard',font:'rounded',fontSize:22,fill:'#fff2dc',color:'#4d3226',accent:'#d27b57'});
      if(name==='seasonboard'){
        const fills=['#dcebd8','#f7d58b','#dca085','#d7e6f2','#cce7df','#edd8ef','#f1c9d7'],accents=['#5c9c72','#d89535','#b96545','#6999bd','#4f9b90','#9878aa','#cc6f91'];
        Object.assign(card,{contentLayout:'standard',align:'left',font:'comic',fontSize:width===height?18:20,fill:fills[index],color:'#263238',accent:accents[index]});
        card.rotation=[-1,1,-1,1,-1,1,-1][index];
      }
      if(name==='arcade')Object.assign(card,{contentLayout:'standard',font:'serif',fontSize:width===height?22:24,fill:'#102b28',color:'#f7edce',accent:'#e5c473'});
      if(name==='esport'){
        const accents=['#82ff45','#2ce6ff','#ff3ca6','#ffd43b','#9b7bff','#22e1a2','#ff6b4a'];
        Object.assign(card,{contentLayout:'standard',align:'left',font:'condensed',fontSize:width===height?19:21,fill:index%2?'#0b132b':'#080e21',color:'#f7fbff',accent:accents[index]});
      }
      if(name==='adventure')Object.assign(card,{contentLayout:'standard',font:'condensed',fontSize:width===height?19:20,fill:'#061521',color:'#edfaff',accent:index%2?'#66e3ff':'#43b9ff'});
      if(name==='adventure2')Object.assign(card,{contentLayout:'standard',align:'center',font:'condensed',fontSize:width===height?18:20,fill:'#061521',color:'#edfaff',accent:index%2?'#8de8ff':'#43b9ff'});
      if(name==='horror'){Object.assign(card,{contentLayout:'poster',align:'center',font:'condensed',fontSize:23,fill:index%2?'#17090c':'#0d0d0f'});card.rotation=[-2,2,-1,2,1,-2,2][index];}
      if(name==='violin')Object.assign(card,{contentLayout:'standard',font:'serif',fontStyle:'italic',fontSize:24});
      if(name==='fantasy7')Object.assign(card,{contentLayout:'poster',align:'center',font:'condensed',fontSize:22});
      if(name==='neonduel'){Object.assign(card,{variant:visibleSide===1?'neonred':'neonblue',fill:'transparent',accent:visibleSide===1?'#ff1f35':'#165dff',contentLayout:'feature',align:'center',font:'condensed',fontSize:38,showDayNote:false});}
      if(name==='astralduo'){Object.assign(card,{variant:visibleSide===1?'astralrose':'astralblue',fill:visibleSide===1?'#2a071d':'#07152e',contentLayout:'feature',align:'center',font:'serif',fontSize:32,showDayNote:false});}
      elements.push(card);
    });
    if(name==='esport'){
      const disciplineColors=['#82ff45','#2ce6ff','#ff3ca6','#ffd43b','#9b7bff','#22e1a2','#ff6b4a'];
      layouts.forEach((layout,index)=>{
        const label=textElement(ESPORT_DISCIPLINES[index],layout.x,layout.y+layout.h+7,layout.w,26,width===height?14:16,disciplineColors[index],'mono',900,'center');
        label.role=`esportDiscipline${index+1}`;label.letterSpacing=3;label.effect='neon';elements.push(label);
      });
    }
    if(name==='cloud'){
      elements.push(emojiElement('☁️',-15,5,150));elements.push(emojiElement('☁️',width-165,55,130));
      elements.push(emojiElement('✨',width-125,15,84));
      elements.push(emojiElement('🌙',width/2-36,188,72));
    }
    if(name==='eventposter'){
      const poster=project.poster||DEFAULT_POSTER,square=width===height;
      const addPosterText=(role,text,x,y,w,h,size,fill,font='rounded',weight=900,align='left')=>{const item=textElement(text,x,y,w,h,size,fill,font,weight,align);item.role=role;elements.push(item);return item;};
      const eyebrow=addPosterText('posterEyebrow',poster.eyebrow,square?55:72,square?28:24,square?390:560,38,square?20:24,'#ffcf91','hand',700,'left');eyebrow.rotation=-2;
      const hero=addPosterText('posterHero',poster.hero,square?52:68,square?65:58,square?390:600,square?105:120,square?78:100,'#fff4df','rounded',900,'left');hero.effect='hard';hero.rotation=-2;
      const platformBg=shapeElement('rect',square?70:105,square?162:166,square?360:500,48,'#fff0d2',13);platformBg.rotation=-2;elements.unshift(platformBg);
      const platform=addPosterText('posterPlatform',poster.platform,square?82:120,square?172:176,square?336:470,30,square?17:21,'#5a1734','hand',800,'center');platform.rotation=-2;
      const programY=square?558:205,programX=square?290:900,programW=square?500:560;
      const programBg=shapeElement('rect',programX,programY,programW,54,'#fff0d2',17);programBg.rotation=-1;elements.push(programBg);
      const program=addPosterText('posterProgramTitle',poster.programTitle,programX+12,programY+10,programW-24,34,square?24:27,'#5a1734','rounded',900,'center');program.letterSpacing=2;program.rotation=-1;
      const slotX=square?55:770,slotW=square?970:765,slotH=square?96:128,slotStart=square?625:282,slotGap=square?110:142;
      poster.slots.forEach((slot,index)=>{
        const y=slotStart+index*slotGap,bg=shapeElement('rect',slotX,y,slotW,slotH,index%2?'#fff7e8':'#fff0d2',square?22:27);bg.rotation=index===1?1:-1;bg.borderColor='#ffb36b';bg.borderWidth=2;elements.unshift(bg);
        const timeBg=shapeElement('rect',slotX+(square?18:24),y+(square?18:27),square?145:155,square?55:68,'#df654f',square?18:22);elements.push(timeBg);
        addPosterText(`posterSlot${index+1}Time`,slot.time,slotX+(square?28:35),y+(square?29:41),square?125:135,36,square?25:29,'#fff4df','rounded',900,'center');
        const text=addPosterText(`posterSlot${index+1}Content`,`${slot.title}\n${slot.details}`,slotX+(square?185:205),y+(square?14:20),slotW-(square?210:235),slotH-(square?20:28),square?20:23,'#4b1732','rounded',800,'left');text.lineHeight=1.18;
      });
      const calloutY=square?492:746,calloutX=square?185:115,calloutW=square?710:555;const calloutBg=shapeElement('rect',calloutX,calloutY,calloutW,62,'#f15d78',21);calloutBg.rotation=-1;elements.push(calloutBg);const callout=addPosterText('posterCallout',poster.callout,calloutX+15,calloutY+17,calloutW-30,31,square?18:20,'#fff4df','rounded',900,'center');callout.rotation=-1;
      const footer=addPosterText('posterFooter',poster.footer,square?105:720,height-(square?88:66),square?870:770,32,square?17:19,'#fff4df','rounded',900,'center');footer.letterSpacing=1;
      [[35,205,square?240:300,15,'#ffb36b',-5],[width-(square?275:340),190,square?230:290,14,'#f15d78',6],[30,height-105,230,15,'#fff0d2',5]].forEach(([x,y,w,h,fill,rotation])=>{const stroke=shapeElement('rect',x,y,w,h,fill,9);stroke.rotation=rotation;stroke.opacity=.9;elements.unshift(stroke);});
      elements.push(emojiElement('✨',width-(square?125:150),square?105:118,square?64:74));elements.push(emojiElement('🎮',square?12:25,height-(square?120:135),square?72:82));elements.push(emojiElement('🎤',width-(square?90:115),height-(square?125:140),square?70:84));
    }
    if(name==='cyber'){
      elements.push(shapeElement('rect',35,205,width-70,8,'#22d3ee',0));
      elements.push(emojiElement('🕹️',40,height-120,82));elements.push(emojiElement('🎧',width-115,height-118,78));
    }
    if(name==='rpg'){
      const community=textElement('ON SE RETROUVE EN LIVE  •  À TRÈS VITE',55,height-55,760,28,17,'#d9c2ff','sans',700,'left');community.letterSpacing=2;community.locked=true;elements.push(community);
      [[width-360,height-170,270],[width-330,height-124,215],[width-285,height-82,170]].forEach(([x,y,w],index)=>{const bubble=shapeElement('rect',x,y,w,24,index===0?'#9147ff':'#d9c2ff',12);bubble.opacity=index===0 ? .72 : .42;bubble.locked=true;elements.push(bubble);});
      elements.push(emojiElement('💜',width-105,38,66));elements.push(emojiElement('🎮',38,height-115,76));
    }
    if(name==='constellation'){
      const footer=textElement('WAVES  /  ECHOES  /  LIVE',width-540,height-57,480,28,16,'#10363c','mono',900,'right');footer.letterSpacing=5;footer.locked=true;elements.push(footer);
      [55,94,133].forEach((y,index)=>{const pulse=shapeElement('rect',width-540,y,220-index*42,3,'#167a82',2);pulse.opacity=.42; pulse.locked=true;elements.unshift(pulse);});
      elements.push(emojiElement('🌊',38,height-112,76));elements.push(emojiElement('🪽',width-120,height-122,82));
    }
    if(name==='manga'){
      elements.push(textElement('WEEK!',width-235,32,190,85,58,'#db2777','sans',950,'center'));
      elements.push(emojiElement('💥',18,height-145,120));
    }
    if(name==='cozy'){
      const wire=shapeElement('rect',45,220,width-90,3,'#3f281f',2);wire.opacity=.58;elements.unshift(wire);
      [90,285,480,675,870,1065,1260,1455].filter(x=>x<width-40).forEach((x,index)=>{const bulb=shapeElement('circle',x,208+(index%2)*5,18,18,index%3===0?'#ffd78b':index%3===1?'#f5a17d':'#b7d5a7',9);bulb.opacity=.92;elements.unshift(bulb);});
      const footer=textElement('UNE SEMAINE AU CHAUD  •  PLAID RECOMMANDÉ',width===height?150:430,height-58,width===height?width-300:width-860,30,17,'#f3c98b','serif',700,'center');footer.fontStyle='italic';footer.letterSpacing=2;elements.push(footer);
      elements.push(emojiElement('🕯️',width-150,height-170,110));elements.push(emojiElement('📚',width-270,height-115,84));
      elements.push(emojiElement('☕',45,height-155,105));elements.push(emojiElement('🍄',155,height-108,68));elements.push(emojiElement('🌿',35,35,72));
    }
    if(name==='seasonboard'){
      const garden=svgImageElement(seasonGarden(),width===height?0:50,height-(width===height?200:190),width===height?1080:1500,width===height?200:190,'Frise des quatre saisons');garden.opacity=.78;garden.role='templateBackgroundOverlay';elements.unshift(garden);
      const footer=textElement('PRINTEMPS  •  ÉTÉ  •  AUTOMNE  •  HIVER',width===height?235:455,height-49,width===height?610:690,28,width===height?14:17,'#4f746d','rounded',900,'center');footer.letterSpacing=3;elements.push(footer);
    }
    if(name==='arcade'){
      const crest=svgImageElement(questCrestWatermark(),width===height?width-280:width-325,28,width===height?230:285,width===height?230:285,'Emblème de quête');crest.opacity=.32;elements.unshift(crest);
      const rail=shapeElement('rect',70,230,width-140,4,'#e5c473',2);rail.opacity=.7;elements.unshift(rail);
      const footer=textElement('✦  JOURNAL DES QUÊTES  •  SEPT JOURS D’AVENTURE  ✦',width===height?120:360,height-72,width===height?width-240:width-720,36,21,'#e5c473','serif',800,'center');footer.letterSpacing=2;elements.push(footer);
      elements.push(emojiElement('🗡️',38,42,90));elements.push(emojiElement('💚',70,height-110,58));elements.push(emojiElement('💚',125,height-110,58));elements.push(emojiElement('💚',180,height-110,58));
    }
    if(name==='adventure'){
      const portal={...elementBase('image',0,0,width,height),src:'assets/adventure-portal-v1.png',assetId:'',name:'Portail dimensionnel',fit:'cover',...normalizeImageCrop(),color:'#ffffff',fill:'#ffffff',opacity:.88,role:'templateBackground'};elements.unshift(portal);
      const veil=shapeElement('rect',0,0,width,height,'#03101a',0);veil.opacity=.18;veil.role='templateBackgroundOverlay';elements.splice(1,0,veil);
      const portalLabel=textElement('PASSAGE INTERDIMENSIONNEL  //  DESTINATIONS OUVERTES',width===height?142:width-690,width===height?170:52,width===height?width-284:625,42,width===height?15:17,'#8de8ff','mono',900,width===height?'center':'right');portalLabel.letterSpacing=3;portalLabel.effect='neon';elements.push(portalLabel);
      const footer=textElement('CHOISIS TA DESTINATION  •  LE PORTAIL EST OUVERT',width===height?120:420,height-(width===height?20:42),width===height?width-240:width-840,28,width===height?14:16,'#c9f5ff','mono',900,'center');footer.letterSpacing=3;footer.effect='neon';elements.push(footer);
    }
    if(name==='adventure2'){
      const forest={...elementBase('image',0,0,width,height),src:'assets/adventure-forest-v2.png',assetId:'',name:'Forêt des portails',fit:'cover',...normalizeImageCrop(),color:'#ffffff',fill:'#ffffff',opacity:.96,role:'templateBackground'};elements.unshift(forest);
      const veil=shapeElement('rect',0,0,width,height,'#020c12',0);veil.opacity=.3;veil.role='templateBackgroundOverlay';elements.splice(1,0,veil);
      const guide=textElement('SEPT PASSAGES  •  SEPT DESTINATIONS',width===height?150:425,height-(width===height?92:48),width===height?width-300:width-850,30,width===height?15:17,'#bcefff','mono',900,'center');guide.letterSpacing=4;guide.effect='neon';elements.push(guide);
    }
    if(name==='agenda'){elements.push(textElement('SEMAINE 01',width-340,65,270,48,28,style.accent,'condensed',900,'right'));}
    if(name==='polaroid'){elements.push(emojiElement('🌈',width-185,height-155,125));elements.push(emojiElement('🎧',width-275,height-105,78));elements.push(emojiElement('📌',35,45,76));}
    if(name==='bubblegrid'){
      const slogan=textElement('POP!  PLAY!  REPEAT!',68,174,650,42,23,'#ffffff','comic',950,'left');slogan.letterSpacing=3;slogan.effect='hard';elements.push(slogan);
      const start=textElement('PRESS START  ▶',width-390,height-64,320,38,24,'#fff23d','typewriter',900,'right');start.letterSpacing=3;start.effect='neon';elements.push(start);
      elements.push(emojiElement('🎮',width-145,35,102));elements.push(emojiElement('👾',22,height-128,96));elements.push(emojiElement('⚡',width-112,height-145,78));
    }
    if(name==='columns'){
      const accents=['#ff4fd8','#49e9ff','#ff6577','#5effa1','#ffe45e','#7ca3ff','#d96cff'];
      const base=shapeElement('rect',45,810,width-90,9,'#55f3ff',4);elements.unshift(base);
      accents.forEach((accent,index)=>{const x=width===height?(index<4?42+index*((width-84-54)/4):42+(index-4)*((width-84-36)/3)):45+index*((width-90-108)/7);const glow=shapeElement('circle',x+18,width===height?(index<4?250:595):238,58,58,accent,29);glow.opacity=.62;elements.unshift(glow);});
      const stream=textElement('PLAYER SELECT',56,132,650,76,66,'#ffffff','condensed',900,'left');stream.letterSpacing=7;stream.effect='hard';elements.push(stream);
      const quest=textElement('7 JOURS  •  7 UNIVERS  •  1 AVENTURE',55,height-62,720,34,20,'#55f3ff','typewriter',900,'left');quest.letterSpacing=2;quest.effect='neon';elements.push(quest);
      elements.push(emojiElement('🎮',width-138,48,94));elements.push(emojiElement('🏆',width-230,height-122,82));elements.push(emojiElement('👾',width-105,height-105,70));
      [[25,225,180,12,'#ff4fd8',-7],[width-230,220,195,12,'#ffe45e',8],[width-285,116,160,10,'#5effa1',-5]].forEach(([x,y,w,h,fill,rotation])=>{const streak=shapeElement('rect',x,y,w,h,fill,6);streak.rotation=rotation;elements.unshift(streak);});
    }
    if(name==='bubblegrid'){
      const header=shapeElement('rect',42,204,width-84,18,'#ff2bd6',9);header.rotation=-1;elements.unshift(header);
      const cyanRail=shapeElement('rect',42,220,width-84,7,'#54f5ff',4);cyanRail.rotation=-1;elements.unshift(cyanRail);
      [[0,70,250,'#ff2bd6'],[width-235,110,235,'#fff23d'],[width*.44,0,210,'#54f5ff'],[0,height-205,205,'#58f77b'],[width-230,height-230,230,'#8d5cff']].forEach(([x,y,size,fill],index)=>{const burst=shapeElement('circle',x,y,size,size,fill,size/2);burst.opacity=index===1?.82:.58;elements.unshift(burst);});
      for(let i=0;i<8;i++){
        const pixel=shapeElement('rect',width-315+i*34,18+(i%2)*25,25,25,i%2?'#ff2bd6':'#54f5ff',3);pixel.rotation=i%2?8:-8;elements.unshift(pixel);
      }
      [[35,238,150,14,'#fff23d',-8],[width-220,225,175,14,'#58f77b',7],[25,height-178,185,16,'#ff2bd6',12],[width-255,height-105,190,14,'#54f5ff',-10]].forEach(([x,y,w,h,fill,rotation])=>{const slash=shapeElement('rect',x,y,w,h,fill,7);slash.rotation=rotation;elements.unshift(slash);});
    }
    if(name==='horror'){
      for(let y=215;y<height-35;y+=34){const scan=shapeElement('rect',35,y,width-70,2,y%68?'#5f101a':'#a7192d',0);scan.opacity=.34;elements.unshift(scan);}
      const leftBar=shapeElement('rect',38,205,10,height-250,'#ff334d',0);const rightBar=shapeElement('rect',width-48,205,10,height-250,'#ff334d',0);elements.unshift(leftBar,rightBar);
      const rec=textElement('● REC  00:13:37',width-410,45,350,45,28,'#ff334d','typewriter',900,'right');rec.letterSpacing=2;elements.push(rec);
      const play=textElement('PLAY ▶  VHS',55,height-72,300,42,24,'#e5e7eb','typewriter',700,'left');elements.push(play);
      elements.push(emojiElement('🦇',width-145,height-145,105));elements.push(emojiElement('👻',25,55,92));
    }
    if(name==='violin'){
      const frameColor='#70482d',secondStaffTop=width===height?650:590;
      [[24,24,width-48,3],[24,height-27,width-48,3],[24,24,3,height-48],[width-27,24,3,height-48],[34,34,width-68,1],[34,height-35,width-68,1],[34,34,1,height-68],[width-35,34,1,height-68]].forEach(([x,y,w,h])=>{const frame=shapeElement('rect',x,y,w,h,frameColor,0);frame.locked=true;elements.unshift(frame);});
      [252,270,288,306,324,...Array.from({length:5},(_,index)=>secondStaffTop+index*18)].forEach(y=>{const staff=shapeElement('rect',70,y,width-140,2,'#76543b',0);staff.opacity=.72;staff.locked=true;elements.unshift(staff);});
      [width*.27,width*.51,width*.75].forEach(x=>{const bar=shapeElement('rect',x,250,3,76,'#76543b',0);bar.opacity=.72;bar.locked=true;elements.unshift(bar);});
      [width*.35,width*.55,width*.75].forEach(x=>{const bar=shapeElement('rect',x,secondStaffTop-2,3,76,'#76543b',0);bar.opacity=.72;bar.locked=true;elements.unshift(bar);});
      const watermark=svgImageElement(violinWatermark(),width-355,155,285,660,'Violon en filigrane');watermark.opacity=.34;watermark.locked=true;elements.unshift(watermark);
      const bow=shapeElement('rect',width-430,170,380,5,frameColor,3);bow.rotation=64;bow.opacity=.38;bow.locked=true;elements.unshift(bow);
      const clefs=[[42,225],[42,secondStaffTop-27]];clefs.forEach(([x,y])=>{const clef=textElement('𝄞',x,y,100,125,105,frameColor,'serif',400,'center');clef.locked=true;elements.push(clef);});
      [['I.  ALLEGRO',75,218],['II.  ANDANTE',75,secondStaffTop-35]].forEach(([label,x,y])=>{const movement=textElement(label,x,y,300,32,18,frameColor,'serif',700,'left');movement.letterSpacing=4;movement.locked=true;elements.push(movement);});
      const romans=['I','II','III','IV','V','VI','VII'];layouts.forEach((layout,index)=>{const measure=textElement(romans[index],layout.x,layout.y-29,layout.w,24,15,frameColor,'serif',700,'center');measure.letterSpacing=2;measure.locked=true;elements.push(measure);});
      const notes=[['♪',width*.17,230,44],['♫',width*.45,225,50],['♩',width*.69,236,42],['♪',width*.89,218,46],['♫',width*.22,secondStaffTop-22,48],['♩',width*.49,secondStaffTop-14,42],['♪',width*.72,secondStaffTop-27,46],['♫',width*.88,secondStaffTop-17,50]];notes.forEach(([note,x,y,size])=>{const item=textElement(note,x,y,64,64,size,frameColor,'serif',900,'center');item.locked=true;elements.push(item);});
      const ornament=textElement('❦',width/2-70,174,140,60,48,frameColor,'serif',400,'center');ornament.locked=true;elements.push(ornament);
      const opus=textElement('Op. 7  •  Moderato',55,height-65,250,30,17,frameColor,'serif',700,'left');opus.fontStyle='italic';opus.locked=true;elements.push(opus);
      elements.push(emojiElement('🎻',42,42,88));elements.push(emojiElement('🎼',width-125,48,72));
    }
    if(name==='fantasy7'){
      const roman=textElement('VII',width-520,18,430,260,240,'#5df2ae','display',900,'right');roman.opacity=.12;roman.letterSpacing=-12;roman.locked=true;elements.unshift(roman);
      const sword=svgImageElement(fantasySwordWatermark(),width-330,105,255,720,'Épée fantasy industrielle');sword.opacity=.3;sword.rotation=7;sword.locked=true;elements.unshift(sword);
      [[55,height-250,220],[85,height-220,160],[115,height-190,100]].forEach(([x,y,size],index)=>{const reactor=shapeElement('circle',x,y,size,size,index===2?'#5df2ae':'#071b18',size/2);reactor.borderColor='#5df2ae';reactor.borderWidth=index===2?5:3;reactor.opacity=index===2 ? .32 : .22;reactor.locked=true;elements.unshift(reactor);});
      [[32,225,width-64,5],[32,842,width-64,5],[width*.38,205,6,655]].forEach(([x,y,w,h])=>{const rail=shapeElement('rect',x,y,w,h,'#5df2ae',0);rail.opacity=.32;rail.locked=true;elements.unshift(rail);});
      const sector=textElement('SECTOR 07  //  MAKO WEEK',52,213,560,34,19,'#76ffc0','mono',900,'left');sector.letterSpacing=4;sector.locked=true;elements.push(sector);
      elements.push(emojiElement('⚔️',width-145,height-140,92));elements.push(emojiElement('⚡',42,48,76));
    }
    if(name==='neonduel'){
      [[0,126,width/2,8,'#145cff'],[width/2,126,width/2,8,'#ff1f35'],[0,143,width/2,3,'#09a9ff'],[width/2,143,width/2,3,'#ff3048']].forEach(([x,y,w,h,fill])=>{const rail=shapeElement('rect',x,y,w,h,fill,0);rail.opacity=.78;elements.unshift(rail);});
      const seam=shapeElement('rect',width/2-2,150,4,height-190,'#111827',0);seam.opacity=.82;elements.unshift(seam);
    }
    if(name==='astralduo'){
      const constellationMap=svgImageElement(astralConstellation(),0,0,width,height,'Carte des constellations');constellationMap.opacity=.82;constellationMap.role='templateBackgroundOverlay';elements.unshift(constellationMap);
      [[65,height/2-245,490,'#2494ff'],[width-555,height/2-245,490,'#f43f8f']].forEach(([x,y,size,fill])=>{[0,34,68].forEach((inset,index)=>{const ring=shapeElement('circle',x+inset,y+inset,size-inset*2,size-inset*2,'transparent',(size-inset*2)/2);ring.fill='#071125';ring.borderColor=fill;ring.borderWidth=index===0?4:2;ring.opacity=.22+index*.12;elements.unshift(ring);});});
      [180,260,340,420,500,580,660].forEach((y,index)=>{const diamond=shapeElement('rect',width/2-10,y,20,20,index%2?'#ff8dcc':'#91d7ff',3);diamond.rotation=45;diamond.opacity=.75;elements.push(diamond);});
      const sigil=textElement('✦',width/2-52,height/2-58,104,104,82,'#ffffff','serif',400,'center');sigil.effect='neon';elements.push(sigil);
      [['✦',70,155,42],['✧',width-118,172,50],['🦋',30,height-115,74],['🦋',width-105,height-120,78],['🌙',width/2-44,132,70]].forEach(([symbol,x,y,size])=>elements.push(emojiElement(symbol,x,y,size)));
    }
    if(project.showQr)elements.push(qrElement(width,height));
    elements.forEach(element=>{element.builtIn=true;element.locked=false;});
    project.template=name;
    project.modelRevision=MODEL_REVISION;
    if(!keepBackground)project.background={...project.background,colors:[...style.bg],angle:style.angle};
    project.elements=elements;
    if(project.typePreset&&TYPE_PRESETS[project.typePreset])project.elements.filter(element=>['text','day'].includes(element.type)).forEach(element=>Object.assign(element,TYPE_PRESETS[project.typePreset]));
    else if(project.modifier!=='none')applyModifierTypography();
  }

  function persistable(source=project){
    const data=clone(source);
    data.elements.forEach(element=>{ if(element.type==='image'&&element.assetId) element.src=''; });
    data.days.forEach(day=>{if(day.imageAssetId)day.imageSrc='';});
    if(data.background.imageAssetId)data.background.imageSrc='';
    return data;
  }
  async function hydrateImages(target){
    if(!window.PlanningAssetStore)return;
    let missing=0;
    for(const element of target.elements){
      if(element.type==='image'&&element.assetId&&!element.src){
        try{element.src=await window.PlanningAssetStore.get(element.assetId);if(!element.src)missing++;}catch{missing++;}
      }
    }
    for(const day of target.days){if(day.imageAssetId&&!day.imageSrc){try{day.imageSrc=await window.PlanningAssetStore.get(day.imageAssetId);if(!day.imageSrc)missing++;}catch{missing++;}}}
    if(target.background.imageAssetId&&!target.background.imageSrc){try{target.background.imageSrc=await window.PlanningAssetStore.get(target.background.imageAssetId);if(!target.background.imageSrc)missing++;}catch{missing++;}}
    return missing;
  }
  async function externalizeInlineImages(){
    if(!window.PlanningAssetStore)return;
    const targets=[...project.elements.filter(element=>element.type==='image'&&element.src&&!element.assetId&&!element.builtIn).map(element=>({item:element,srcKey:'src',idKey:'assetId'})),...project.days.filter(day=>day.imageSrc&&!day.imageAssetId).map(day=>({item:day,srcKey:'imageSrc',idKey:'imageAssetId'})),...(project.background.imageSrc&&!project.background.imageAssetId?[{item:project.background,srcKey:'imageSrc',idKey:'imageAssetId'}]:[])];
    for(const target of targets){const assetId=uid('asset');try{await window.PlanningAssetStore.put(assetId,target.item[target.srcKey]);target.item[target.idKey]=assetId;}catch{}}
  }
  function writeSave(){
    clearTimeout(saveTimer);saveTimer=null;
    try{localStorage.setItem(STORAGE_KEY,JSON.stringify(persistable()));els.saveStatus.textContent='Sauvegardé';return true;}
    catch{els.saveStatus.textContent='Non sauvegardé';toast('Sauvegarde locale impossible.');return false;}
  }
  function save(){clearTimeout(saveTimer);els.saveStatus.textContent='Sauvegarde…';saveTimer=setTimeout(writeSave,180);}
  function queueHistory(){
    if(suppressHistory)return;
    clearTimeout(historyTimer);
    historyTimer=setTimeout(pushHistory,160);
  }
  function pushHistory(){
    if(suppressHistory)return;
    const snapshot=JSON.stringify(persistable());
    if(history[historyIndex]===snapshot)return updateHistoryButtons();
    history=history.slice(0,historyIndex+1);
    history.push(snapshot);
    if(history.length>60)history.shift();
    historyIndex=history.length-1;
    updateHistoryButtons();
  }
  function flushHistory(){clearTimeout(historyTimer);pushHistory();}
  function commit(){ queueHistory();save(); }
  async function restoreHistory(index){
    if(index<0||index>=history.length)return;
    suppressHistory=true;
    project=JSON.parse(history[index]);
    await hydrateImages(project);
    historyIndex=index;selectedId='';renderAll();save();suppressHistory=false;updateHistoryButtons();
  }
  function updateHistoryButtons(){els.undo.disabled=historyIndex<=0;els.redo.disabled=historyIndex>=history.length-1;}

  function migrateV1(){
    try{
      const raw=localStorage.getItem('planninggpt_clean_v25');
      if(!raw)return null;
      const old=JSON.parse(raw),fresh=defaultProject();
      fresh.title=String(old.title||fresh.title);fresh.subtitle=String(old.subtitle||fresh.subtitle);
      fresh.modifier=MODIFIERS.includes(old.specialMode)?old.specialMode:'none';fresh.hideModifierLabels=!!old.hideSpecialLabels;fresh.eventBanner=String(old.eventBanner||'');fresh.showQr=!!old.showQr;fresh.qrUrl=fresh.subtitle;
      if(Array.isArray(old.days))fresh.days=DEFAULT_DAYS.map((fallback,index)=>{
        const day=old.days[index]||{};
        const legacyCrop=day.imageCropGrid||{};return {name:fallback.name,time:String(day.time||fallback.time),title:String(day.category||fallback.title),note:String(day.note||''),status:String(day.time||'').toUpperCase()==='OFF'?'off':'live',visible:true,star:!!day.star,imageSrc:String(day.image||''),imageAssetId:'',imageName:String(day.imageName||''),imageFit:['cover','contain','fill'].includes(day.imageFit)?day.imageFit:'cover',cropZoom:Number(legacyCrop.zoom)||1,cropX:Number(legacyCrop.x)||0,cropY:Number(legacyCrop.y)||0,stretchX:Number(legacyCrop.stretchX)||1,stretchY:Number(legacyCrop.stretchY)||1};
      });
      project=fresh;buildTemplate('cloud');applyModifierTypography();return project;
    }catch{return null;}
  }
  async function load(){
    try{
      const raw=localStorage.getItem(STORAGE_KEY);
      if(raw){const parsed=JSON.parse(raw),removedViolin2=parsed.template==='violin2',removedRitual=parsed.template==='metalcore';project=validateProject(parsed);missingImageCount=await hydrateImages(project)||0;const previousRevision=project.modelRevision,refreshReplacedModel=previousRevision<3&&project.template==='rpg',refreshEventPoster=project.template==='eventposter'&&(previousRevision<11||!project.elements.some(element=>element.role==='posterHero')||project.elements.some(element=>element.dayField)),refreshNeonDuel=project.template==='neonduel'&&previousRevision<12,refreshCozy=project.template==='cozy'&&previousRevision<13,refreshAdventure=project.template==='adventure'&&previousRevision<14,refreshAstralDuo=project.template==='astralduo'&&previousRevision<20,refreshEsport=project.template==='esport'&&previousRevision<21,unlockDefaultLayers=previousRevision<4;project.modelRevision=MODEL_REVISION;if(refreshReplacedModel||refreshEventPoster||refreshNeonDuel||refreshCozy||refreshAdventure||refreshAstralDuo||refreshEsport||removedViolin2||removedRitual){const custom=project.elements.filter(element=>!element.builtIn&&!(refreshEventPoster&&element.type==='text'&&element.dayField)).map(clone),template=project.template;buildTemplate(template);project.elements.push(...custom);}else{if(previousRevision<5)migrateViolinSecondScore();if(unlockDefaultLayers)project.elements.filter(element=>element.builtIn).forEach(element=>{element.locked=false;});}return;}
    }catch{}
    if(!migrateV1()){project=defaultProject();buildTemplate('cloud');}
  }

  function backgroundCss(bg=project.background){return bg.mode==='solid'?`linear-gradient(${bg.colors[0]},${bg.colors[0]})`:`linear-gradient(${bg.angle}deg,${bg.colors[0]},${bg.colors[1]})`;}
  function renderAll(){
    if(!window.PlanningQol.validDate(project.weekStart))project.weekStart=window.PlanningQol.monday();
    $('weekStartInput').value=project.weekStart;$('weekLabel').textContent=window.PlanningQol.weekLabel(project.weekStart);
    $('previewTemplateName').textContent=templateDisplayName(project.template);
    els.projectName.value=project.name;els.title.value=project.title;els.subtitle.value=project.subtitle;els.showQr.checked=!!project.showQr;els.qrUrl.value=project.qrUrl||'';renderQrControls();
    els.quickTemplateSelect.value=project.template;els.quickTemplatePreview.className=`templatePreview quickTemplatePreview tp-${project.template}`;
    document.querySelectorAll('.templateCard').forEach(card=>{const active=card.dataset.template===project.template;card.classList.toggle('isActive',active);card.setAttribute('aria-pressed',String(active));});
    renderDays();renderPosterControls();renderModifierControls();renderTypePresetControls();renderBackgroundControls();renderRandomControls();renderCanvas();renderInspector();renderLayers();updateZoom();updateHistoryButtons();
  }
  function renderDays(){
    els.dayStrip.innerHTML=DAY_SHORT.map((name,index)=>{const day=project.days[index],visible=day.visible!==false,action=visible?'Masquer':'Afficher';return `<div class="dayPickWrap${index===selectedDay?' isActive':''}${visible?'':' isHidden'}"><button class="dayPick" data-day="${index}" type="button">${day.star?'★ ':''}${name}</button><button class="dayToggle" data-toggle-day="${index}" type="button" aria-pressed="${visible}" title="${action} ${escapeHtml(day.name)}" aria-label="${action} ${escapeHtml(day.name)}">${visible?'●':'○'}</button></div>`;}).join('');
    const visibleCount=project.days.filter(day=>day.visible!==false).length;els.visibleDaysStatus.textContent=project.template==='eventposter'?`Affiche : ${project.days[selectedDay].name}`:`${visibleCount} jour${visibleCount>1?'s':''} affiché${visibleCount>1?'s':''} sur 7`;
    const day=project.days[selectedDay],card=project.elements.find(element=>element.type==='day'&&element.dayIndex===selectedDay),separated=linkedDayTexts(selectedDay).length>0,visibleCards=project.elements.filter(element=>element.type==='day'&&project.days[element.dayIndex]?.visible!==false),allSeparated=visibleCards.length>0&&visibleCards.every(element=>linkedDayTexts(element.dayIndex).length>0);els.dayName.value=day.name;els.dayTime.value=day.time;els.dayTitle.value=day.title;els.dayNote.value=day.note;els.dayStatus.value=day.status;els.dayStar.checked=!!day.star;els.dayCardColor.value=color(card?.fill,'#111827');els.dayCardColor.disabled=!card;els.dayTextLayers.textContent=separated?'Regrouper les textes de ce jour':'Séparer les textes de ce jour';els.allDayTextLayers.textContent=allSeparated?'Regrouper les textes de tous les jours':'Libérer les textes de tous les jours';els.dayTextLayersStatus.textContent=separated?'Les textes restent liés à ce jour mais se déplacent maintenant séparément.':'La carte et chacun de ses textes pourront être déplacés séparément.';els.dayImageStatus.textContent=day.imageSrc?(day.imageName||'Image ajoutée'):'Aucune image';els.dayImageFit.value=day.imageFit||'contain';els.dayImageFit.disabled=!day.imageSrc;els.dayImageOpacity.value=Math.round(normalizeImageOpacity(day.imageOpacity)*100);els.dayImageOpacityValue.textContent=`${els.dayImageOpacity.value} %`;els.dayImageOpacity.disabled=!day.imageSrc;els.cropDayImage.disabled=!day.imageSrc;els.removeDayImage.disabled=!day.imageSrc;
  }
  function selectDayForEditing(index){const next=clamp(index,0,6),switchingPoster=project.template==='eventposter'&&selectedDay!==next;selectedDay=next;if(project.template==='eventposter')project.days.forEach((day,dayIndex)=>{day.visible=dayIndex===selectedDay;});const card=project.days[selectedDay].visible===false?null:project.elements.find(element=>element.type==='day'&&element.dayIndex===selectedDay);selectedId=card?.id||'';renderDays();renderCanvas();renderInspector();renderLayers();if(switchingPoster){pushHistory();save();toast(`Affiche centrée sur ${project.days[selectedDay].name}.`);}}
  function normalizeQuickValue(value){return String(value||'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
  function parseQuickPlanning(value){
    const lines=String(value||'').split(/\r?\n/).map((text,index)=>({text:text.trim(),line:index+1})).filter(item=>item.text),entries=[],errors=[],usedDays=new Set();
    lines.forEach(({text,line})=>{
      const parts=text.split(/\s+-\s*/).map(part=>part.trim());
      if(parts.length!==4){errors.push(`Ligne ${line} : utilise bien Catégorie - Titre - Jour - Heure.`);return;}
      const [category,title,dayLabel,time]=parts,dayIndex=QUICK_DAY_ALIASES.get(normalizeQuickValue(dayLabel)),off=normalizeQuickValue(category)==='repos'||normalizeQuickValue(category)==='off';
      if(!category){errors.push(`Ligne ${line} : ajoute une catégorie.`);return;}
      if(!title){errors.push(`Ligne ${line} : ajoute un titre.`);return;}
      if(dayIndex===undefined){errors.push(`Ligne ${line} : indique un jour comme Mardi ou Samedi.`);return;}
      if(usedDays.has(dayIndex)){errors.push(`Ligne ${line} : ${DEFAULT_DAYS[dayIndex].name} est déjà présent.`);return;}
      if(!off&&!/^([01]?\d|2[0-3])(?:h(?:[0-5]\d)?|:[0-5]\d)$/i.test(time)){errors.push(`Ligne ${line} : ajoute une heure comme 20h30 ou 21h.`);return;}
      usedDays.add(dayIndex);entries.push({category,title,dayIndex,time,off});
    });
    return {entries,errors,lineCount:lines.length};
  }
  function updateQuickPlanningFeedback(){
    const result=parseQuickPlanning(els.quickPlanningInput.value);els.quickPlanningCreate.disabled=!result.entries.length||!!result.errors.length;
    if(!result.lineCount){els.quickPlanningFeedback.className='quickPlanningFeedback isEmpty';els.quickPlanningFeedback.textContent='Commence par ajouter un stream ci-dessus.';return result;}
    if(result.errors.length){els.quickPlanningFeedback.className='quickPlanningFeedback hasErrors';els.quickPlanningFeedback.innerHTML=result.errors.map(message=>`<div>⚠ ${escapeHtml(message)}</div>`).join('');return result;}
    const liveCount=result.entries.filter(entry=>!entry.off).length,offCount=result.entries.length-liveCount;els.quickPlanningFeedback.className='quickPlanningFeedback';els.quickPlanningFeedback.textContent=`✓ ${result.entries.length} ligne${result.entries.length>1?'s':''} reconnue${result.entries.length>1?'s':''} · ${liveCount} stream${liveCount>1?'s':''}${offCount?` · ${offCount} repos`:''}`;return result;
  }
  function categoryImageLibrary(){try{return JSON.parse(localStorage.getItem(CATEGORY_LIBRARY_KEY)||'{}');}catch{return {};}}
  function rememberCategoryImage(category,stored){if(!stored?.assetId||!category)return;const library=categoryImageLibrary();library[normalizeQuickValue(category)]={assetId:stored.assetId,name:stored.name||category};try{localStorage.setItem(CATEGORY_LIBRARY_KEY,JSON.stringify(library));}catch{}}
  async function reuseCategoryImage(day,category){
    const saved=categoryImageLibrary()[normalizeQuickValue(category)];if(!saved?.assetId||!window.PlanningAssetStore)return false;
    try{const src=await window.PlanningAssetStore.get(saved.assetId);if(!src)return false;Object.assign(day,{imageSrc:src,imageAssetId:saved.assetId,imageName:saved.name||category,imageFit:'contain',imageOpacity:1,...normalizeImageCrop()});return true;}catch{return false;}
  }
  function setPlanningMode(mode){const quick=mode==='quick';els.quickPlanningPanel.hidden=!quick;els.detailedPlanningPanel.hidden=quick;document.querySelectorAll('[data-planning-mode]').forEach(button=>{const active=button.dataset.planningMode===mode;button.classList.toggle('isActive',active);button.setAttribute('aria-pressed',String(active));});if(quick)updateQuickPlanningFeedback();}
  function activatePanel(panel,remember=true){
    const valid=[...document.querySelectorAll('.tabBtn')].some(button=>button.dataset.panel===panel);if(!valid)panel='planning';
    document.querySelectorAll('.tabBtn').forEach(button=>{const active=button.dataset.panel===panel;button.classList.toggle('isActive',active);button.setAttribute('aria-selected',String(active));});
    document.querySelectorAll('.sidePanel').forEach(item=>item.classList.toggle('isActive',item.dataset.panelContent===panel));
    const index=JOURNEY_STEPS.findIndex(step=>step.panel===panel),step=JOURNEY_STEPS[index];
    $('journeyStep').textContent=`ÉTAPE ${String(index+1).padStart(2,'0')} / 04`;
    $('journeyTitle').textContent=step.title;
    $('journeyPreviousBtn').disabled=index===0;$('journeyNextBtn').textContent=step.next;
    document.querySelectorAll('.tabBtn').forEach(button=>{if(button.dataset.panel===panel)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');});
    if(remember)localStorage.setItem(ACTIVE_PANEL_KEY,panel);
  }
  function moveJourney(direction){
    const panel=document.querySelector('.tabBtn.isActive')?.dataset.panel||'planning',index=JOURNEY_STEPS.findIndex(step=>step.panel===panel);
    if(direction>0&&index===JOURNEY_STEPS.length-1){if(!els.export.disabled)els.export.click();return;}
    const next=JOURNEY_STEPS[clamp(index+direction,0,JOURNEY_STEPS.length-1)];
    activatePanel(next.panel);document.querySelector(`.tabBtn[data-panel="${next.panel}"]`).focus();
  }
  function applyTemplateChoice(name,message='Modèle appliqué sans supprimer tes calques.'){
    if(!TEMPLATE_STYLE[name])return;
    const custom=project.elements.filter(element=>!element.builtIn).map(clone);buildTemplate(name);project.elements.push(...custom);selectedId='';renderAll();pushHistory();save();toast(name==='eventposter'&&message==='Modèle appliqué sans supprimer tes calques.'?`Affiche créée pour ${project.days[selectedDay].name}. Clique sur un autre jour pour la changer.`:message);
  }
  function templateDisplayName(name){return document.querySelector(`.templateCard[data-template="${name}"] strong`)?.textContent||name;}
  function currentDesignRecipe(){
    const card=project.elements.find(element=>element.type==='day'),skin=Object.keys(TEMPLATE_STYLE).find(name=>TEMPLATE_STYLE[name].card===card?.variant)||project.template,palette=Object.keys(TEMPLATE_STYLE).find(name=>TEMPLATE_STYLE[name].bg.every((value,index)=>value.toLowerCase()===String(project.background.colors[index]||'').toLowerCase()))||project.template;
    return {layout:project.template,skin,palette,angle:project.background.angle,modifier:project.modifier,preset:project.typePreset};
  }
  function randomRecipeLabel(recipe){return `${templateDisplayName(recipe.layout)} · cartes ${templateDisplayName(recipe.skin)}`;}
  function renderRandomControls(){
    document.querySelectorAll('[data-random-lock]').forEach(input=>{input.checked=!!project.randomLocks[input.dataset.randomLock];});
    els.randomRecent.innerHTML=project.randomHistory.length?project.randomHistory.map((recipe,index)=>`<button class="randomRecentBtn" data-random-recent="${index}" type="button"><span>${escapeHtml(randomRecipeLabel(recipe))}</span><b>Restaurer</b></button>`).join(''):'<small>Aucun tirage pour le moment.</small>';
  }
  function applyRandomRecipe(recipe,{remember=false,preservePalette=false}={}){
    const previousVisibility=project.days.map(day=>day.visible!==false),custom=project.elements.filter(element=>!element.builtIn).map(clone),skin=TEMPLATE_STYLE[recipe.skin],palette=TEMPLATE_STYLE[recipe.palette];
    if(!skin||!palette||!TEMPLATE_STYLE[recipe.layout])return;
    project.modifier=recipe.modifier;project.typePreset=recipe.preset;buildTemplate(recipe.layout,{keepBackground:true});project.days.forEach((day,index)=>{day.visible=previousVisibility[index];});
    if(!preservePalette){project.background.mode='gradient';project.background.colors=[...palette.bg];project.background.angle=recipe.angle;}
    const skinColors=defaultCardColors(skin.card);project.elements.filter(element=>element.type==='day').forEach(element=>Object.assign(element,{variant:skin.card,fill:skinColors.fill,color:skinColors.color,accent:skin.accent,effectOverride:false,layoutOverride:false}));
    project.elements.push(...custom);if(remember)project.randomHistory=window.PlanningRandomizer.rememberRecipe(project.randomHistory,recipe);selectedId='';renderAll();pushHistory();save();
  }
  function randomizePlanningDesign(){
    const recipe=window.PlanningRandomizer.createRecipe({current:currentDesignRecipe(),pools:{layouts:RANDOM_LAYOUTS,skins:RANDOM_CARD_SKINS,palettes:Object.keys(TEMPLATE_STYLE),modifiers:MODIFIERS,presets:['',...Object.keys(TYPE_PRESETS)]},locks:project.randomLocks});
    applyRandomRecipe(recipe,{remember:true,preservePalette:project.randomLocks.palette});
    els.randomizeDesign.classList.remove('isRolling');void els.randomizeDesign.offsetWidth;els.randomizeDesign.classList.add('isRolling');setTimeout(()=>els.randomizeDesign.classList.remove('isRolling'),420);
    toast(`Random : ${randomRecipeLabel(recipe)} · ${els.modifierSelect.selectedOptions[0]?.textContent||'Original'} · ${els.typePresetSelect.selectedOptions[0]?.textContent||'Style du modèle'}`);
  }
  async function generateQuickPlanning(){
    const result=updateQuickPlanningFeedback();if(!result.entries.length||result.errors.length)return;
    project.days.forEach(day=>{day.visible=false;});let reusedImages=0;
    for(const entry of result.entries){
      const day=project.days[entry.dayIndex],previousCategory=day.title;Object.assign(day,{name:DEFAULT_DAYS[entry.dayIndex].name,time:entry.off?'Repos':entry.time,title:entry.off?entry.title:entry.category,note:entry.off?'':entry.title,status:entry.off?'off':'live',visible:true});
      if(entry.off){Object.assign(day,{imageSrc:'',imageAssetId:'',imageName:'',imageFit:'cover',imageOpacity:1,...normalizeImageCrop()});}
      else if(normalizeQuickValue(previousCategory)!==normalizeQuickValue(entry.category)){Object.assign(day,{imageSrc:'',imageAssetId:'',imageName:'',imageFit:'cover',imageOpacity:1,...normalizeImageCrop()});if(await reuseCategoryImage(day,entry.category))reusedImages++;}
    }
    selectedDay=result.entries[0].dayIndex;const custom=project.elements.filter(element=>!element.builtIn&&!(element.type==='text'&&element.dayField)).map(clone),template=project.template;buildTemplate(template,{keepBackground:true});project.elements.push(...custom);selectedId=project.elements.find(element=>element.type==='day'&&element.dayIndex===selectedDay)?.id||'';renderAll();pushHistory();save();toast(`Planning créé avec ${result.entries.length} jour${result.entries.length>1?'s':''}${reusedImages?` · ${reusedImages} image${reusedImages>1?'s':''} réutilisée${reusedImages>1?'s':''}`:''}.`);
  }
  function setDayVisibility(index,visible){index=clamp(index,0,6);const day=project.days[index];if(project.template==='eventposter'){if(!visible)return toast('Le modèle Affiche conserve toujours une journée visible.');selectDayForEditing(index);return;}if(DUO_TEMPLATES.has(project.template)&&!visible&&project.days.filter(item=>item.visible!==false).length<=2)return toast(project.template==='spotlight'?'Duo et + conserve au moins deux jours affichés.':'Ce modèle conserve au moins deux jours affichés.');day.visible=visible;if(!visible&&isHiddenWithDay(selectedElement()))selectedId='';reflowSpotlightCards();reflowDuoFeatureCards();renderAll();pushHistory();save();toast(`${day.name} ${visible?'affiché':'masqué'} sans supprimer ses données.`);}
  function renderModifierControls(){
    els.modifierSelect.value=project.modifier;els.eventBanner.value=project.eventBanner||'';els.hideModifierLabels.checked=!!project.hideModifierLabels;
  }
  function posterControlBindings(){
    return [
      [els.posterEyebrow,'eyebrow','posterEyebrow'],[els.posterHero,'hero','posterHero'],[els.posterPlatform,'platform','posterPlatform'],[els.posterProgramTitle,'programTitle','posterProgramTitle'],[els.posterCallout,'callout','posterCallout'],[els.posterFooter,'footer','posterFooter']
    ];
  }
  function renderPosterControls(){
    const visible=project.template==='eventposter';els.posterEditor.hidden=!visible;if(!visible)return;
    project.poster=project.poster||clone(DEFAULT_POSTER);posterControlBindings().forEach(([input,key])=>{input.value=project.poster[key]||'';});
    project.poster.slots.forEach((slot,index)=>{const number=index+1;els[`posterSlot${number}Time`].value=slot.time||'';els[`posterSlot${number}Title`].value=slot.title||'';els[`posterSlot${number}Details`].value=slot.details||'';});
  }
  function updatePosterText(role,text){const element=project.elements.find(item=>item.role===role);if(element)element.text=text;}
  function updatePosterFromControl(input,key,role){project.poster[key]=input.value;updatePosterText(role,input.value);renderCanvas();renderLayers();commit();}
  function syncPosterFromElement(element){
    if(project.template!=='eventposter'||element?.type!=='text'||!element.role)return;
    const simple={posterEyebrow:'eyebrow',posterHero:'hero',posterPlatform:'platform',posterProgramTitle:'programTitle',posterCallout:'callout',posterFooter:'footer'};
    if(simple[element.role])project.poster[simple[element.role]]=element.text;
    const time=element.role.match(/^posterSlot([1-3])Time$/);if(time)project.poster.slots[Number(time[1])-1].time=element.text;
    const content=element.role.match(/^posterSlot([1-3])Content$/);if(content){const lines=String(element.text||'').split('\n'),slot=project.poster.slots[Number(content[1])-1];slot.title=lines.shift()||'';slot.details=lines.join('\n');}
  }
  function renderTypePresetControls(){els.typePresetSelect.value=project.typePreset||'';}
  function renderBackgroundControls(){
    const bg=project.background,solid=bg.mode==='solid';els.backgroundColorEditor.classList.toggle('isSolid',solid);document.querySelectorAll('[data-background-mode]').forEach(button=>{const active=button.dataset.backgroundMode===bg.mode;button.classList.toggle('isActive',active);button.setAttribute('aria-pressed',String(active));});els.backgroundColorPrimary.value=bg.colors[0];els.backgroundColorPrimaryValue.textContent=bg.colors[0].toUpperCase();els.backgroundColorPrimaryLabel.textContent=solid?'Couleur du fond':'Première couleur';els.backgroundColorSecondary.value=bg.colors[1];els.backgroundColorSecondaryValue.textContent=bg.colors[1].toUpperCase();els.backgroundAngle.value=bg.angle;els.backgroundAngleValue.textContent=`${bg.angle}°`;els.backgroundColorPreview.style.background=backgroundCss(bg);els.transparentBackground.checked=!!bg.transparent;els.layerTransparentBackground.checked=!!bg.transparent;els.backgroundImageStatus.textContent=bg.transparent?(bg.imageSrc?'Image masquée':'PNG transparent'):bg.imageSrc?(bg.imageName||'Image ajoutée'):(solid?'Couleur unie':'Dégradé personnalisé');els.backgroundImageFit.value=bg.imageFit||'cover';els.backgroundImageFit.disabled=!bg.imageSrc||bg.transparent;els.backgroundImageOpacity.value=Math.round(normalizeImageOpacity(bg.imageOpacity)*100);els.backgroundImageOpacityValue.textContent=`${els.backgroundImageOpacity.value} %`;els.backgroundImageOpacity.disabled=!bg.imageSrc||bg.transparent;els.cropBackgroundImage.disabled=!bg.imageSrc||bg.transparent;els.removeBackgroundImage.disabled=!bg.imageSrc;
  }
  function setTransparentBackground(enabled){
    project.background.transparent=!!enabled;renderBackgroundControls();renderCanvas();commit();toast(project.background.transparent?'Fond transparent activé.':'Fond du planning réactivé.');
  }
  function elementStyle(element){
    return `left:${element.x}px;top:${element.y}px;width:${element.w}px;height:${element.h}px;transform:rotate(${element.rotation||0}deg);opacity:${element.opacity??1};z-index:${project.elements.indexOf(element)+1}`;
  }
  function transformedText(value,transform){const text=String(value??'');return transform==='uppercase'?text.toUpperCase():transform==='lowercase'?text.toLowerCase():text;}
  function typographyStyle(element){
    return `font-family:${FONT_MAP[element.font]||FONT_MAP.sans};font-style:${element.fontStyle||'normal'};font-weight:${element.weight||800};text-transform:${element.transform||'none'};letter-spacing:${Number(element.letterSpacing)||0}px;text-align:${element.align||'left'}`;
  }
  function verticalAlignment(value){return value==='bottom'?'flex-end':value==='center'?'center':'flex-start';}
  function specialLabel(day,index){
    if(project.hideModifierLabels||project.modifier==='none')return '';
    if(project.modifier==='ticket')return '🎟 Ticket stream';
    if(project.modifier==='restaurant')return day.status==='off'?'🍽 Cuisine fermée':['Entrée','Plat du jour','Suggestion','Spécialité','Menu du soir','Service commu','Dessert'][index];
    if(project.modifier==='rpg')return day.status==='off'?'🏕 Repos à l’auberge':day.star?'👑 Quête principale':'⚔ Quête secondaire';
    if(project.modifier==='logbook')return `▣ Journal ${String(index+1).padStart(2,'0')}`;
    if(project.modifier==='anime')return `EP.${String(index+1).padStart(2,'0')}`;
    if(project.modifier==='poster')return day.star?'★ Événement principal':'Programme';
    if(project.modifier==='marathon')return day.star?'🏁 Grand final':`Étape ${index+1}`;
    if(project.modifier==='release')return day.star?'🚀 Lancement':'Nouveau chapitre';
    if(project.modifier==='subathon')return day.star?'🎯 Palier bonus':`Objectif ${index+1}`;
    if(project.modifier==='indie')return day.star?'💎 Coup de cœur':`Prototype ${String(index+1).padStart(2,'0')}`;
    if(project.modifier==='challenge')return day.star?'☠ Défi boss':'Défi du jour';
    return '';
  }
  function getQrUrl(){
    const value=String(project.qrUrl||project.subtitle||'').trim();if(!value)return 'https://twitch.tv/ton_lien';if(/^https?:\/\//i.test(value))return value;if(/^twitch\.tv\//i.test(value))return `https://${value}`;if(/^[a-z0-9_]{3,25}$/i.test(value))return `https://twitch.tv/${value}`;return value.includes('.')?`https://${value}`:'https://twitch.tv/ton_lien';
  }
  function makeQr(){
    if(typeof window.qrcode!=='function')return null;
    try{const qr=window.qrcode(0,'M');qr.addData(getQrUrl());qr.make();return qr;}catch{return null;}
  }
  function renderQrControls(){
    els.qrUrlField.hidden=!project.showQr;if(!project.showQr){els.qrStatus.textContent='';return;}
    const valid=!!makeQr();els.qrStatus.textContent=valid?'QR Code prêt':'Lien trop long ou invalide';els.qrStatus.className=`fieldStatus ${valid?'isValid':'isInvalid'}`;
  }
  function qrSvg(element){try{return (makeQr()?.createSvgTag(5,2)||'<span>QR indisponible</span>').replace('#fff',color(element?.fill,'#ffffff')).replace('#111827',color(element?.color,'#111827'));}catch{return '<span>QR indisponible</span>';}}
  function constrainDayPartPlacement(element,field,source=element.dayPartPositions?.[field]){
    if(!source)return null;
    const minimumWidth=field==='name'&&element.variant==='bubblegrid'?Math.min(element.w,Math.max(128,(Number(element.fontSize)||22)*6.2)):1;
    const placement={x:Number(source.x)||0,y:Number(source.y)||0,w:clamp(source.w,minimumWidth,element.w),h:clamp(source.h,1,element.h)};
    placement.x=clamp(placement.x,0,Math.max(0,element.w-placement.w));
    placement.y=clamp(placement.y,0,Math.max(0,element.h-placement.h));
    return placement;
  }
  function dayPartMarkup(element,field,text,style=''){
    const placement=constrainDayPartPlacement(element,field),active=selectedId===element.id&&selectedDayPart?.id===element.id&&selectedDayPart.field===field;
    const custom=placement?` hasCustomPosition${active?' isDayPartSelected':''}`:active?' isDayPartSelected':'';
    const position=placement?`--day-part-x:${placement.x}px;--day-part-y:${placement.y}px;--day-part-w:${placement.w}px;--day-part-h:${placement.h}px;`:'';
    return `<div class="elDay__${field} dayPart${custom}" data-day-part="${field}" style="${style}${position}">${escapeHtml(text)}</div>`;
  }
  function renderElement(element){
    if(isHiddenWithDay(element))return '';
    const selected=selectionElements().some(item=>item.id===element.id)?' isSelected':'';const locked=element.locked?' isLocked':'';
    let content='';
    if(element.type==='text'){
      const card=element.dayField?project.elements.find(item=>item.type==='day'&&item.dayIndex===element.dayIndex):null;
      const themed=card?` detachedDayText detachedDayText--${card.variant} detachedDayText--${element.dayField}${element.dayVisual?'':' detachedDayText--legacy'}`:'';
      content=`<div class="elText textEffect-${element.effect||'none'}${element.effectOverride?' hasEffectOverride':''}${themed}" style='width:100%;height:100%;display:flex;flex-direction:column;justify-content:${verticalAlignment(element.verticalAlign)};font-size:${element.fontSize||32}px;line-height:1.08;color:${color(element.color)};--card-accent:${color(card?.accent||card?.color)};${typographyStyle(element)};${dayVisualCss(element.dayVisual,element)}'>${escapeHtml(element.dayField?dayTextValue(element):element.text)}</div>`;
    }
    if(element.type==='emoji')content=`<div class="elEmoji" style="width:100%;height:100%;font-size:${element.fontSize||80}px">${escapeHtml(element.text)}</div>`;
    if(element.type==='shape')content=`<div class="elShape" style="background:${color(element.fill)};border-radius:${element.shape==='circle'?'50%':`${element.radius||0}px`};border:${element.borderWidth||0}px solid ${color(element.borderColor,'#000000')}"></div>`;
    if(element.type==='image')content=element.src?`<div class="elImage"><img src="${escapeHtml(element.src)}" alt="" style="${imageCropStyle(element)}"></div>`:'<div class="elImageMissing">Image introuvable<br>Utilise « Remplacer »</div>';
    if(element.type==='qr')content=`<div class="elQr">${qrSvg(element)}</div>`;
    if(element.type==='day'){
      const day=project.days[element.dayIndex],off=day.status==='off';
      const label=specialLabel(day,element.dayIndex);
      const size=Number(element.fontSize)||22;
      const dayImageOpacity=normalizeImageOpacity(day.imageOpacity),hasVisibleDayImage=!!day.imageSrc&&dayImageOpacity>0;
      const keepImageFrame=element.variant==='neonblue'||element.variant==='neonred'||element.variant==='adventure2';
      const dayImage=day.imageSrc?`<div class="elDay__image" style="opacity:${dayImageOpacity}"><img src="${escapeHtml(day.imageSrc)}" alt="" style="${imageCropStyle({...day,fit:day.imageFit})}"></div>`:keepImageFrame?'<div class="elDay__image isEmpty" aria-hidden="true"></div>':'';
      const portalRing=element.variant==='adventure2'?'<img class="elDay__portalRing" src="assets/adventure-portal-joint-v8.png" alt="" aria-hidden="true">':'';
      const score=element.variant==='virtuoso'?recitalScoreMarkup(element.dayIndex):'';
      const layout=element.contentLayout||'standard',visible=layout!=='image',timeSize=layout==='feature'?size*2:size*1.2,detached=new Set(linkedDayTexts(element.dayIndex).map(item=>item.dayField));
      content=`<div class="elDay variant-${element.variant} dayLayout-${layout} dayAlign-${element.align||'left'} dayVAlign-${element.verticalAlign||'theme'}${element.verticalAlign&&element.verticalAlign!=='theme'?' hasVerticalOverride':''}${element.effectOverride?' hasEffectOverride':''}${element.layoutOverride?' hasLayoutOverride':''}${day.star?' isStar':''}${hasVisibleDayImage?' hasImage':''} textEffect-${element.effect||'none'}" style='background:${color(element.fill)};color:${color(element.color)};font-size:${size}px;--day-overlay:.55;--card-accent:${color(element.accent||element.color)};${typographyStyle(element)}'>${dayImage}${portalRing}${score}${visible&&element.showDayName!==false&&!detached.has('name')?dayPartMarkup(element,'name',day.name,`font-size:${size}px;`):''}${visible&&label?`<div class="specialLabel">${escapeHtml(label)}</div>`:''}${day.star?'<div class="starBadge">★ Jour star</div>':''}${visible&&element.showDayTime!==false&&!detached.has('time')?dayPartMarkup(element,'time',off?'REPOS':day.time,`font-size:${timeSize}px;`):''}${visible&&element.showDayTitle!==false&&!detached.has('title')?dayPartMarkup(element,'title',day.title,`font-size:${size*.84}px;`):''}${visible&&element.showDayNote!==false&&!detached.has('note')&&day.note?dayPartMarkup(element,'note',day.note,`font-size:${Math.max(10,size*.56)}px;`):''}</div>`;
    }
    return `<div class="canvasElement${selected}${locked}${element.role?` role-${element.role}`:''}" data-id="${element.id}" data-type="${element.type}" style="${elementStyle(element)}">${content}<span class="resizeHandle" data-resize="true"></span></div>`;
  }
  function renderCanvas(){
    els.artboard.style.width=`${project.width}px`;els.artboard.style.height=`${project.height}px`;
    const bg=project.background,layers=[],sizes=[],positions=[],repeats=[];
    els.artboard.className=`artboard template-${project.template} format-${project.format} modifier-${project.modifier||'none'}${!bg.transparent&&bg.imageSrc?' hasUserBackground':''}${bg.transparent?' hasTransparentBackground':''}`;
    if(bg.transparent){layers.push('linear-gradient(45deg,#d8dde7 25%,transparent 25%,transparent 75%,#d8dde7 75%)','linear-gradient(45deg,#d8dde7 25%,#f5f7fb 25%,#f5f7fb 75%,#d8dde7 75%)');sizes.push('24px 24px','24px 24px');positions.push('0 0','12px 12px');repeats.push('repeat','repeat');}
    else{layers.push(backgroundCss());sizes.push('100% 100%');positions.push('center');repeats.push('no-repeat');}
    els.artboard.style.backgroundImage=layers.join(',');els.artboard.style.backgroundSize=sizes.join(',');els.artboard.style.backgroundPosition=positions.join(',');els.artboard.style.backgroundRepeat=repeats.join(',');
    els.artboard.classList.toggle('showGrid',gridEnabled);
    const banner=String(project.eventBanner||'').trim();
    const backgroundImage=!bg.transparent&&bg.imageSrc?`<div class="artboardBackground"><img src="${escapeHtml(bg.imageSrc)}" alt="" style="${imageCropStyle({...bg,fit:bg.imageFit})};opacity:${normalizeImageOpacity(bg.imageOpacity)}"></div>`:'';
    els.artboard.innerHTML=`${backgroundImage}${gridEnabled?'<div class="artboardGrid"></div>':''}${banner?`<div class="eventBannerCanvas">${escapeHtml(banner)}</div>`:''}${project.elements.map(renderElement).join('')}`;
    renderSelectionFrame();
    els.canvasLabel.textContent=`Planning ${project.format==='square'?'carré':'16:9'}`;
    document.querySelectorAll('[data-format]').forEach(button=>button.classList.toggle('isActive',button.dataset.format===project.format));
    renderPreflightStatus();
  }
  function readTextMetrics(){
    const metrics=[],board=els.artboard.getBoundingClientRect(),scale=board.width/project.width||1;
    for(const node of els.artboard.querySelectorAll('.elText,.elDay__name,.elDay__time,.elDay__title,.elDay__note')){
      if(!node.textContent.trim())continue;const wrapper=node.closest('.canvasElement'),element=project.elements.find(e=>e.id===wrapper?.dataset.id);if(!element)continue;
      if(element.type==='text'&&element.builtIn&&!element.dayField)continue;
      const style=getComputedStyle(node);if(style.display==='none'||style.visibility==='hidden')continue;
      const range=document.createRange();range.selectNodeContents(node);const rects=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0);if(!rects.length)continue;
      const left=Math.min(...rects.map(r=>r.left)),top=Math.min(...rects.map(r=>r.top)),right=Math.max(...rects.map(r=>r.right)),bottom=Math.max(...rects.map(r=>r.bottom));
      const card=node.closest('.elDay'),image=card?.querySelector('.elDay__image img'),background=image?'':card?computedColor(getComputedStyle(card).backgroundColor,''):project.background.mode==='solid'&&!project.background.imageSrc?project.background.colors[0]:'';
      const field=element.type==='text'?'custom':node.className.includes('__note')?'note':node.className.includes('__time')?'time':node.className.includes('__name')?'name':'title';
      metrics.push({elementId:element.id,field,label:node.textContent.trim().slice(0,32),fontSize:parseFloat(style.fontSize),color:computedColor(style.color),background,rect:{x:(left-board.left)/scale,y:(top-board.top)/scale,w:(right-left)/scale,h:(bottom-top)/scale}});
    }
    return metrics;
  }
  function renderPreflightStatus(){
    const overflowIds=[...els.artboard.querySelectorAll('.canvasElement[data-id]')].filter(wrapper=>{return [...wrapper.querySelectorAll('.elText,.elDay,[data-day-part]')].some(node=>node.scrollHeight>node.clientHeight+2||node.scrollWidth>node.clientWidth+2);}).map(wrapper=>wrapper.dataset.id);
    const missingImageIds=[...project.elements.filter(element=>element.type==='image'&&!element.src).map(element=>element.id),...project.days.flatMap((day,index)=>day.visible!==false&&day.imageAssetId&&!day.imageSrc?[project.elements.find(element=>element.type==='day'&&element.dayIndex===index)?.id||'']:[]),...(project.background.imageAssetId&&!project.background.imageSrc?['']:[])];
    const visibleProject={...project,elements:project.elements.filter(element=>!isHiddenWithDay(element))},issues=window.PlanningPreflight.inspectProject(visibleProject,{overflowIds,missingImageIds,textMetrics:readTextMetrics(),qrValid:!project.showQr||makeQr()});
    els.preflightStatus.textContent=issues.length?`${issues.length} point${issues.length>1?'s':''} à vérifier`:'Prêt à exporter';els.preflightStatus.title=issues.map(issue=>issue.label).join(' · ');els.preflightStatus.classList.toggle('hasWarnings',!!issues.length);
    els.preflightIssues.innerHTML=issues.length?issues.map(issue=>`<button class="preflightIssue" type="button"${issue.elementId?` data-preflight-id="${escapeHtml(issue.elementId)}"`:' disabled'}>${escapeHtml(issue.label)}</button>`).join(''):'<div class="preflightOk">✓ Aucun problème détecté. Le planning est prêt à être exporté.</div>';
  }
  function updateZoom(){
    zoom=clamp(zoom,20,120);els.zoom.value=String(zoom);els.zoomValue.textContent=`${zoom}%`;
    const scale=zoom/100;els.artboard.style.transform=`scale(${scale})`;els.sizer.style.width=`${project.width*scale}px`;els.sizer.style.height=`${project.height*scale}px`;
  }
  function selectedElement(){return project.elements.find(element=>element.id===selectedId);}
  function renderInspector(){
    renderSelectionTools();if(selectionElements().length>1){els.emptyInspector.hidden=true;els.propertyPanel.hidden=true;els.inspector.classList.add('isOpen');return;}
    const element=selectedElement();els.emptyInspector.hidden=!!element;els.propertyPanel.hidden=!element;
    if(!element)return;
    const minimum=minimumElementSize(element);els.inspector.classList.add('isOpen');els.propX.value=Math.round(element.x);els.propY.value=Math.round(element.y);els.propW.min=String(minimum);els.propH.min=String(minimum);els.propW.value=Math.round(element.w);els.propH.value=Math.round(element.h);els.propRotation.value=element.rotation||0;els.propOpacity.value=Math.round((element.opacity??1)*100);
    els.textProperties.hidden=!['text','emoji','day'].includes(element.type);els.textContentField.hidden=element.type==='day';els.propVAlignField.hidden=!['text','day'].includes(element.type);
    els.imageProperties.hidden=element.type!=='image';els.propImageFit.value=element.fit||'cover';
    els.dayCardProperties.hidden=element.type!=='day';if(element.type==='day'){els.propDayLayout.value=element.contentLayout||'standard';els.propShowDayName.checked=element.showDayName!==false;els.propShowDayTime.checked=element.showDayTime!==false;els.propShowDayTitle.checked=element.showDayTitle!==false;els.propShowDayNote.checked=element.showDayNote!==false;}
    els.propColorField.hidden=!['text','day','qr'].includes(element.type);els.propFillField.hidden=!['shape','day','qr'].includes(element.type);
    const themeVAlign=els.propVAlign.querySelector('option[value="theme"]');themeVAlign.hidden=element.type!=='day';themeVAlign.disabled=element.type!=='day';
    els.propText.value=element.dayField?dayTextValue(element,true):element.text||'';els.propFontSize.value=Math.round(element.fontSize||32);els.propFont.value=element.font||'sans';els.propWeight.value=String([400,700,900].includes(Number(element.weight))?element.weight:900);els.propFontStyle.value=element.fontStyle||'normal';els.propTransform.value=element.transform||'none';els.propAlign.value=element.align||'left';els.propVAlign.value=element.verticalAlign||(element.type==='day'?'theme':'top');els.propTextEffect.value=element.effect||'none';els.propColor.value=color(element.color);els.propFill.value=color(element.fill);
  }
  function layerName(element){
    if(element.type==='day')return project.days[element.dayIndex].name;
    if(element.type==='text'&&element.dayField)return `${project.days[element.dayIndex]?.name||'Jour'} · ${DAY_TEXT_FIELDS[element.dayField]?.label||'Texte'}`;
    if(element.type==='text')return element.text.slice(0,28)||'Texte';
    if(element.type==='emoji')return `Emoji ${element.text}`;
    return element.name||({shape:'Forme',image:'Image',qr:'QR Code'}[element.type]||'Élément');
  }
  function renderLayers(){
    const ordered=project.elements.filter(element=>!isHiddenWithDay(element)).reverse();
    els.layerSelect.innerHTML=`<option value="">Choisir un calque…</option>${ordered.map(element=>`<option value="${element.id}">${escapeHtml(layerName(element))}${element.locked?' · verrouillé':''}</option>`).join('')}`;els.layerSelect.value=selectedId;
    els.layerList.innerHTML=ordered.map(element=>`<div class="layerItem${selectionElements().some(item=>item.id===element.id)?' isActive':''}" data-layer="${element.id}" tabindex="0" role="button" draggable="${!element.locked}"><b>${element.type==='text'?'T':element.type==='day'?'▦':element.type==='shape'?'◆':element.type==='emoji'?'☺':'▧'}</b><span>${escapeHtml(layerName(element))}</span><button data-lock="${element.id}" title="${element.locked?'Déverrouiller':'Verrouiller'}" aria-label="${element.locked?'Déverrouiller':'Verrouiller'} ${escapeHtml(layerName(element))}">${element.locked?'🔒':'○'}</button></div>`).join('');
  }
  function selectElement(id,additive=false){
    if(!selectedId)selectedIds.clear();
    const element=project.elements.find(e=>e.id===id);
    const ids=element?.groupId?project.elements.filter(e=>e.groupId===element.groupId).map(e=>e.id):id?[id]:[];
    if(additive){const remove=ids.every(value=>selectedIds.has(value));ids.forEach(value=>{if(remove)selectedIds.delete(value);else selectedIds.add(value);});selectedId=selectedIds.has(id)?id:[...selectedIds].at(-1)||'';}
    else{selectedIds=new Set(ids);selectedId=id||'';}
    if(selectedDayPart?.id!==selectedId)selectedDayPart=null;
    const active=selectedElement();if(active?.type==='day'||active?.dayField){selectedDay=active.dayIndex;renderDays();}
    renderCanvas();renderInspector();renderLayers();if(selectedId)els.artboard.focus({preventScroll:true});
  }
  function updateSelectedFromProperties(event){
    const element=selectedElement();if(!element)return;
    const minimum=minimumElementSize(element);element.x=snap(els.propX.value);element.y=snap(els.propY.value);element.w=Math.max(minimum,snap(els.propW.value));element.h=Math.max(minimum,snap(els.propH.value));element.rotation=Number(els.propRotation.value)||0;element.opacity=clamp(els.propOpacity.value,0,100)/100;
    if(['text','emoji','day'].includes(element.type)){if(element.type!=='day'){if(element.dayField){const field=DAY_TEXT_FIELDS[element.dayField],day=project.days[element.dayIndex];if(field&&day)day[field.property]=els.propText.value;}else element.text=els.propText.value;syncPosterFromElement(element);}element.fontSize=clamp(els.propFontSize.value,8,240);element.font=els.propFont.value;element.weight=Number(els.propWeight.value)||800;element.fontStyle=els.propFontStyle.value;element.transform=els.propTransform.value;element.align=els.propAlign.value;if(['text','day'].includes(element.type))element.verticalAlign=els.propVAlign.value;element.effect=els.propTextEffect.value;if(event?.target===els.propTextEffect)element.effectOverride=true;element.color=els.propColor.value;}
    if(element.type==='qr')element.color=els.propColor.value;
    if(element.type==='image')element.fit=els.propImageFit.value;
    if(element.type==='day'){element.contentLayout=els.propDayLayout.value;if(event?.target===els.propDayLayout)element.layoutOverride=true;element.showDayName=els.propShowDayName.checked;element.showDayTime=els.propShowDayTime.checked;element.showDayTitle=els.propShowDayTitle.checked;element.showDayNote=els.propShowDayNote.checked;}
    if(['shape','day','qr'].includes(element.type))element.fill=els.propFill.value;
    if(element.dayField)renderDays();
    renderPosterControls();renderCanvas();renderInspector();renderLayers();commit();
  }
  function addElement(kind,value){
    let element;
    if(kind==='text')element=textElement('Ton texte',project.width/2-180,project.height/2-45,360,90,52,'#ffffff','rounded',900,'center');
    if(kind==='rect')element=shapeElement('rect',project.width/2-120,project.height/2-70,240,140,'#8b5cf6',24);
    if(kind==='circle')element=shapeElement('circle',project.width/2-80,project.height/2-80,160,160,'#ec4899',80);
    if(kind==='emoji')element=emojiElement(value,project.width/2-55,project.height/2-55,110);
    if(!element)return;project.elements.push(element);selectElement(element.id);pushHistory();save();
  }
  function changeFormat(format){
    if(format===project.format)return;const oldW=project.width,oldH=project.height;
    const custom=project.elements.filter(element=>!element.builtIn).map(element=>clone(element));
    project.format=format;project.width=format==='square'?1080:1600;project.height=format==='square'?1080:900;
    const sx=project.width/oldW,sy=project.height/oldH;
    custom.forEach(element=>{element.x*=sx;element.y*=sy;element.w*=sx;element.h*=sy;});
    buildTemplate(project.template,{keepBackground:true});project.elements.push(...custom);
    renderAll();pushHistory();save();
  }
  function resetTemplateLayout(){
    const custom=project.elements.filter(element=>!element.builtIn).map(clone),template=project.template;
    buildTemplate(template,{keepBackground:true});project.elements.push(...custom);selectedId='';renderAll();pushHistory();save();toast('Mise en page du modèle réinitialisée.');
  }
  function resetPlanning(){
    if(!window.confirm('Réinitialiser entièrement le planning ? Le contenu, les images, les calques et la mise en page actuels seront remplacés.'))return;
    project=defaultProject();buildTemplate('cloud');selectedId='';selectedDay=0;renderAll();pushHistory();save();toast('Planning réinitialisé : tu peux repartir de zéro.');
  }

  function beginDayPartInteraction(event,element,partNode){
    const field=partNode.dataset.dayPart;if(!DAY_TEXT_FIELDS[field])return false;
    let placement=constrainDayPartPlacement(element,field);
    if(!placement){
      const cardNode=partNode.closest('.elDay'),cardRect=cardNode.getBoundingClientRect(),partRect=partNode.getBoundingClientRect(),scaleX=cardRect.width/element.w||1,scaleY=cardRect.height/element.h||1;
      placement=constrainDayPartPlacement(element,field,{x:(partRect.left-cardRect.left)/scaleX,y:(partRect.top-cardRect.top)/scaleY,w:partRect.width/scaleX,h:partRect.height/scaleY});
      element.dayPartPositions={...(element.dayPartPositions||{}),[field]:placement};
    }
    selectedDayPart={id:element.id,field};renderCanvas();
    const node=els.artboard.querySelector(`.canvasElement[data-id="${element.id}"] [data-day-part="${field}"]`);
    interaction={mode:'dayPartDrag',id:element.id,field,startX:event.clientX,startY:event.clientY,x:placement.x,y:placement.y,w:placement.w,h:placement.h,node};
    return true;
  }
  function moveSelectedDayPart(dx,dy){
    const element=selectedElement();if(!element||element.type!=='day'||selectedDayPart?.id!==element.id)return false;
    const placement=constrainDayPartPlacement(element,selectedDayPart.field);if(!placement)return false;
    placement.x=clamp(snap(placement.x+dx),0,Math.max(0,element.w-placement.w));placement.y=clamp(snap(placement.y+dy),0,Math.max(0,element.h-placement.h));
    element.dayPartPositions[selectedDayPart.field]=placement;renderCanvas();commit();return true;
  }

  function bindPointer(){
    els.artboard.addEventListener('pointerdown',event=>{
      event.stopPropagation();
      const groupResize=event.target.closest('[data-group-resize]');const node=groupResize?els.artboard.querySelector('.canvasElement.isSelected'):event.target.closest('.canvasElement');if(!node){selectElement('');return;}
      const element=project.elements.find(item=>item.id===node.dataset.id);if(!element)return;
      if(event.shiftKey){event.preventDefault();selectedDayPart=null;selectElement(element.id,true);return;}
      const dayPart=event.target.closest('[data-day-part]'),wasSelected=selectedId===element.id&&selectionElements().length===1&&!element.groupId;
      if(wasSelected&&element.type==='day'&&dayPart&&!element.locked){event.preventDefault();beginDayPartInteraction(event,element,dayPart);return;}
      selectedDayPart=null;if(!selectedId||!selectedIds.has(element.id))selectElement(element.id);if(selectionElements().some(e=>e.locked))return;
      event.preventDefault();
      interaction={mode:event.target.dataset.resize||groupResize?'resize':'drag',id:element.id,startX:event.clientX,startY:event.clientY,x:element.x,y:element.y,w:element.w,h:element.h,node:[...els.artboard.querySelectorAll('.canvasElement')].find(item=>item.dataset.id===element.id),items:selectionElements().map(clone),box:window.PlanningQol.bounds(selectionElements())};
    });
    els.viewport.addEventListener('pointerdown',event=>{
      if(event.target.closest('.artboard')||!selectedId)return;
      selectElement('');
    });
    window.addEventListener('pointermove',event=>{
      if(!interaction)return;const element=project.elements.find(item=>item.id===interaction.id);if(!element)return;const scale=zoom/100,dx=(event.clientX-interaction.startX)/scale,dy=(event.clientY-interaction.startY)/scale;
      if(interaction.mode==='dayPartDrag'){
        const placement={x:clamp(snap(interaction.x+dx),0,Math.max(0,element.w-interaction.w)),y:clamp(snap(interaction.y+dy),0,Math.max(0,element.h-interaction.h)),w:interaction.w,h:interaction.h};element.dayPartPositions[interaction.field]=placement;
        if(interaction.node){interaction.node.style.setProperty('--day-part-x',`${placement.x}px`);interaction.node.style.setProperty('--day-part-y',`${placement.y}px`);}return;
      }
      const originals=interaction.items||[interaction],box=interaction.box||{x:interaction.x,y:interaction.y,w:interaction.w,h:interaction.h};
      if(interaction.mode==='drag'){
        let moveX=snap(box.x+dx)-box.x,moveY=snap(box.y+dy)-box.y,guides=[];
        if(smartGuides&&!event.altKey){const ids=new Set(originals.map(e=>e.id)),others=project.elements.filter(e=>!ids.has(e.id)&&!isHiddenWithDay(e)&&(!e.rotation)&&e.w<project.width*.9&&e.h<project.height*.9),aligned=window.PlanningQol.alignRect({...box,x:box.x+moveX,y:box.y+moveY},others,project,5/scale);moveX+=aligned.dx;moveY+=aligned.dy;guides=aligned.guides;}
        originals.forEach(original=>{const target=project.elements.find(e=>e.id===original.id);target.x=original.x+moveX;target.y=original.y+moveY;});
        renderCanvas();renderGuideLines(guides);
      }else if(originals.length>1){
        const minimumScale=Math.max(...originals.map(e=>(e.type==='shape'?1:20)/Math.min(e.w,e.h)));
        const resized=window.PlanningQol.resizeGroup(originals,box,Math.max(box.w*minimumScale,snap(box.w+dx)),Math.max(box.h*minimumScale,snap(box.h+dy)));
        resized.forEach(item=>Object.assign(project.elements.find(e=>e.id===item.id),item));renderCanvas();
      }else{const minimum=minimumElementSize(element);element.w=Math.max(minimum,snap(interaction.w+dx));element.h=Math.max(minimum,snap(interaction.h+dy));if(interaction.node)interaction.node.setAttribute('style',elementStyle(element));}
      renderInspector();
    });
    window.addEventListener('pointerup',()=>{if(!interaction)return;const element=project.elements.find(item=>item.id===interaction.id);if(element?.type==='day')element.dayPartPositions=normalizeDayPartPositions(element.dayPartPositions,element);const needsRender=interaction.mode==='dayPartDrag'||interaction.mode==='resize';renderGuideLines();interaction=null;if(needsRender)renderCanvas();renderPreflightStatus();pushHistory();save();});
  }

  function applyTypePreset(name,target=selectedElement(),silent=false){
    const preset=TYPE_PRESETS[name];
    if(!preset||!target||!['text','day'].includes(target.type)){if(!silent)toast('Sélectionne d’abord un texte ou une carte.');return false;}
    Object.assign(target,preset);
    if(!silent){renderCanvas();renderInspector();renderLayers();pushHistory();save();toast('Style d’écriture appliqué.');}
    return true;
  }
  function applyTypePresetToPlanning(name){
    const preset=TYPE_PRESETS[name];if(!preset)return;
    project.typePreset=name;project.elements.filter(element=>['text','day'].includes(element.type)).forEach(element=>Object.assign(element,preset));
    renderAll();pushHistory();save();toast('Style appliqué à tout le planning.');
  }
  function baseTypography(element){return element.type==='day'?{font:'rounded',weight:900,fontStyle:'normal',transform:'none',letterSpacing:0,effect:'none'}:element.role==='title'?{font:'rounded',weight:900,fontStyle:'normal',transform:'none',letterSpacing:0,effect:'none'}:{font:'sans',weight:800,fontStyle:'normal',transform:'none',letterSpacing:0,effect:'none'};}
  function resetGlobalTypography(){
    project.typePreset='';project.elements.filter(element=>['text','day'].includes(element.type)).forEach(element=>Object.assign(element,baseTypography(element)));
    if(project.modifier!=='none')applyModifierTypography();renderAll();pushHistory();save();toast('Typographie du modèle restaurée.');
  }
  function applyModifierTypography(){
    const presetByModifier={poster:'condensed',ticket:'typewriter',restaurant:'elegant',rpg:'elegant',logbook:'typewriter',anime:'comic',marathon:'condensed',release:'modern',subathon:'comic',indie:'hand',challenge:'condensed'};
    project.elements.filter(element=>element.builtIn&&['text','day'].includes(element.type)).forEach(element=>{
      if(project.modifier==='none'){
        Object.assign(element,baseTypography(element));
      }else{applyTypePreset(presetByModifier[project.modifier],element,true);if(project.modifier==='anime')Object.assign(element,{effect:'none',fontStyle:'italic'});if(project.modifier==='subathon')Object.assign(element,{effect:'none',fontStyle:'normal'});}
    });
  }

  function updateDay(){
    const day=project.days[selectedDay];day.name=els.dayName.value;day.time=els.dayTime.value;day.title=els.dayTitle.value;day.note=els.dayNote.value;day.status=els.dayStatus.value;
    if(els.dayStar.checked)project.days.forEach((item,index)=>{item.star=index===selectedDay;});else day.star=false;
    renderCanvas();renderInspector();renderLayers();commit();
  }
  function dayTextPlacement(card,field){
    const fallback={name:{x:card.x+18,y:card.y+18,w:card.w-36,h:34,size:card.fontSize||22},time:{x:card.x+18,y:card.y+card.h-118,w:card.w-36,h:42,size:(card.fontSize||22)*1.2},title:{x:card.x+18,y:card.y+card.h-72,w:card.w-36,h:34,size:(card.fontSize||22)*.84},note:{x:card.x+18,y:card.y+card.h-38,w:card.w-36,h:28,size:Math.max(10,(card.fontSize||22)*.56)}}[field];
    const cardNode=[...els.artboard.querySelectorAll('.canvasElement')].find(node=>node.dataset.id===card.id),node=cardNode?.querySelector(DAY_TEXT_FIELDS[field].selector);if(!node)return fallback;
    const boardRect=els.artboard.getBoundingClientRect(),rect=node.getBoundingClientRect(),scale=boardRect.width/project.width||zoom/100,computed=getComputedStyle(node);
    return {x:(rect.left-boardRect.left)/scale,y:(rect.top-boardRect.top)/scale,w:Math.max(20,rect.width/scale),h:Math.max(20,rect.height/scale),size:parseFloat(computed.fontSize)||fallback.size,align:computed.textAlign||card.align,font:computedFontKey(computed.fontFamily,card.font),weight:Number(computed.fontWeight)||card.weight,fontStyle:computed.fontStyle||card.fontStyle,transform:computed.textTransform||card.transform,letterSpacing:parseFloat(computed.letterSpacing)||0,color:computedColor(computed.color,project.days[card.dayIndex]?.imageSrc?'#ffffff':card.color),visual:dayVisualSnapshot(computed),opacity:parseFloat(computed.opacity)};
  }
  const DAY_VISUAL_PROPERTIES=['background-color','background-image','border-top','border-right','border-bottom','border-left','border-radius','padding-top','padding-right','padding-bottom','padding-left','box-shadow','text-shadow','-webkit-text-stroke-width','-webkit-text-stroke-color','paint-order'];
  function safeVisualValue(value){const text=String(value||'');return text.length<=500&&!/[;'"{}<>\\]|url\s*\(|expression\s*\(/i.test(text)?text:'';}
  function dayVisualSnapshot(computed){return Object.fromEntries(DAY_VISUAL_PROPERTIES.map(property=>[property,safeVisualValue(computed.getPropertyValue(property))]).filter(([,value])=>value));}
  function dayVisualCss(visual,element){if(!visual||typeof visual!=='object')return '';return DAY_VISUAL_PROPERTIES.map(property=>{if((element.effectOverride||element.effect!==element.dayVisualEffect)&&['text-shadow','-webkit-text-stroke-width','-webkit-text-stroke-color','paint-order'].includes(property))return '';const value=safeVisualValue(visual[property]);return value?`${property}:${value};`:'';}).join('');}
  function separateDayTextLayers(dayIndex){
    if(linkedDayTexts(dayIndex).length)return [];
    const card=project.elements.find(element=>element.type==='day'&&element.dayIndex===dayIndex);if(!card)return [];
    const visibility={name:'showDayName',time:'showDayTime',title:'showDayTitle',note:'showDayNote'},created=[];
    Object.keys(DAY_TEXT_FIELDS).forEach(field=>{if(card[visibility[field]]===false)return;const placement=dayTextPlacement(card,field),element=textElement(dayTextValue({dayIndex,dayField:field},true),placement.x,placement.y,placement.w,placement.h,placement.size,placement.color,placement.font,placement.weight,placement.align||card.align);Object.assign(element,{dayIndex,dayField:field,fontStyle:placement.fontStyle,transform:placement.transform,letterSpacing:placement.letterSpacing,effect:card.variant==='bubblegrid'?'none':card.effect,dayVisualEffect:card.variant==='bubblegrid'?'none':card.effect,dayVisual:placement.visual||null,opacity:Number.isFinite(placement.opacity)?placement.opacity:1,builtIn:false});created.push(element);});
    project.elements.push(...created);return created;
  }
  function toggleDayTextLayers(){
    const existing=linkedDayTexts(selectedDay);
    if(existing.length){project.elements=project.elements.filter(element=>!(element.type==='text'&&element.dayField&&element.dayIndex===selectedDay));const card=project.elements.find(element=>element.type==='day'&&element.dayIndex===selectedDay);selectedId=card?.id||'';renderAll();pushHistory();save();toast('Textes regroupés dans la carte.');return;}
    const created=separateDayTextLayers(selectedDay);if(!created.length)return toast('Affiche d’abord une carte contenant du texte.');selectedId=created[0].id;renderAll();pushHistory();save();toast('Textes séparés : déplace chaque calque librement.');
  }
  function toggleAllDayTextLayers(){
    const indices=project.elements.filter(element=>element.type==='day'&&project.days[element.dayIndex]?.visible!==false).map(element=>element.dayIndex),allSeparated=indices.length>0&&indices.every(index=>linkedDayTexts(index).length>0);
    if(!indices.length)return toast('Affiche au moins une carte de jour.');
    if(allSeparated){const indexSet=new Set(indices);project.elements=project.elements.filter(element=>!(element.type==='text'&&element.dayField&&indexSet.has(element.dayIndex)));selectedId=project.elements.find(element=>element.type==='day'&&element.dayIndex===selectedDay)?.id||'';renderAll();pushHistory();save();toast('Tous les textes sont regroupés dans leurs cartes.');return;}
    const created=indices.flatMap(separateDayTextLayers);if(!created.length)return toast('Les textes visibles sont déjà séparés.');selectedId=created[0].id;renderAll();pushHistory();save();toast('Composition libre activée : tous les textes visibles sont indépendants.');
  }
  function loadImage(src){return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;});}
  async function waitForRenderedAssets(){
    if(document.fonts?.ready)await document.fonts.ready;await Promise.all([...els.artboard.querySelectorAll('img')].map(image=>image.complete?(image.decode?.().catch(()=>{})||Promise.resolve()):new Promise(resolve=>{image.addEventListener('load',resolve,{once:true});image.addEventListener('error',resolve,{once:true});})));
  }
  function inlineStyle(source,target,pseudo=''){
    const computed=getComputedStyle(source,pseudo);for(const property of computed)target.style.setProperty(property,computed.getPropertyValue(property),computed.getPropertyPriority(property));target.style.setProperty('animation','none');target.style.setProperty('transition','none');return computed;
  }
  function pseudoText(content){if(!content||content==='none'||content==='normal')return null;if(content==='""'||content==="''")return '';return content.replace(/^(["'])(.*)\1$/,'$2').replace(/\\(["'\\])/g,'$1');}
  function blobDataUrl(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob);});}
  async function portableImageSrc(image){
    const src=image.currentSrc||image.src;if(!src||src.startsWith('data:'))return src;
    try{const response=await fetch(src,{cache:'force-cache'});if(!response.ok)throw new Error(`Image ${response.status}`);return await blobDataUrl(await response.blob());}
    catch{try{const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;canvas.getContext('2d').drawImage(image,0,0);return canvas.toDataURL('image/png');}catch{return src;}}
  }
  async function exportClone(){
    const copy=els.artboard.cloneNode(true),sources=[els.artboard,...els.artboard.querySelectorAll('*')],targets=[copy,...copy.querySelectorAll('*')],pairs=sources.map((source,index)=>[source,targets[index]]);copy.removeAttribute('tabindex');copy.setAttribute('xmlns','http://www.w3.org/1999/xhtml');copy.querySelectorAll('.resizeHandle,[data-editor-only]').forEach(handle=>handle.remove());
    for(const [source,target] of pairs){inlineStyle(source,target);if(source instanceof HTMLImageElement)target.setAttribute('src',await portableImageSrc(source));for(const pseudo of ['::before','::after']){const styles=getComputedStyle(source,pseudo),text=pseudoText(styles.content);if(text===null||styles.display==='none')continue;const materialized=document.createElement('span');materialized.setAttribute('aria-hidden','true');materialized.textContent=text;inlineStyle(source,materialized,pseudo);materialized.style.removeProperty('content');if(pseudo==='::before')target.prepend(materialized);else target.append(materialized);}}
    return copy;
  }
  async function renderArtboardToCanvas(){
    await waitForRenderedAssets();const previous={transform:els.artboard.style.transform,boxShadow:els.artboard.style.boxShadow,backgroundImage:els.artboard.style.backgroundImage,backgroundColor:els.artboard.style.backgroundColor};els.artboard.style.transform='none';els.artboard.style.boxShadow='none';if(project.background.transparent){els.artboard.style.backgroundImage='none';els.artboard.style.backgroundColor='transparent';}
    let copy;try{copy=await exportClone();}finally{Object.assign(els.artboard.style,previous);}const markup=new XMLSerializer().serializeToString(copy),svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${project.width}" height="${project.height}" viewBox="0 0 ${project.width} ${project.height}"><foreignObject x="0" y="0" width="100%" height="100%">${markup}</foreignObject></svg>`,parseError=new DOMParser().parseFromString(svg,'image/svg+xml').querySelector('parsererror');if(parseError)throw new Error('Le rendu du planning contient un style invalide.');const image=await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`),canvas=document.createElement('canvas');canvas.width=project.width;canvas.height=project.height;canvas.getContext('2d').drawImage(image,0,0);return canvas;
  }
  async function exportPng(){
    if(project.showQr&&!makeQr())return toast('Corrige le lien du QR Code avant l’export.');
    if(project.elements.some(element=>element.type==='image'&&!element.src)||project.days.some(day=>day.visible!==false&&day.imageAssetId&&!day.imageSrc)||(project.background.imageAssetId&&!project.background.imageSrc))return toast('Remplace les images introuvables avant l’export.');
    const old=els.export.textContent,previousSelected=selectedId,previousGrid=gridEnabled;els.export.disabled=true;els.export.textContent='Création…';selectedId='';gridEnabled=false;renderCanvas();
    try{
      const canvas=await renderArtboardToCanvas();
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw new Error('PNG indisponible');const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=`${project.name.trim().replace(/[^a-z0-9_-]+/gi,'_').toLowerCase()||'planning'}.png`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1200);toast('PNG exporté.');
    }catch(error){console.error('Export PNG impossible',error);toast(`Export PNG impossible${error?.name?` (${error.name})`:''}.`);}finally{selectedId=previousSelected;gridEnabled=previousGrid;renderCanvas();els.export.disabled=false;els.export.textContent=old;}
  }

  async function storeImageFile(file){
    if(!file||!file.type.startsWith('image/'))return;if(file.size>20*1024*1024)return toast('L’image dépasse 20 Mo.');
    const src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(file);});
    const assetId=uid('asset');try{if(!window.PlanningAssetStore)throw new Error('Stockage indisponible');await window.PlanningAssetStore.put(assetId,src);}catch{return toast('Impossible de stocker cette image sur cet appareil.');}
    return {src,assetId,name:file.name};
  }
  async function importImage(file,target=null){
    const stored=await storeImageFile(file);if(!stored)return;const {src,assetId,name}=stored;
    if(target?.type==='image'){
      Object.assign(target,{src,assetId,name,...normalizeImageCrop()});selectElement(target.id);toast('Image remplacée.');
    }else{
      const element={...elementBase('image',project.width/2-180,project.height/2-130,360,260),src,assetId,name,fit:'cover',...normalizeImageCrop(),color:'#ffffff',fill:'#ffffff'};project.elements.push(element);selectElement(element.id);
    }
    pushHistory();save();
  }
  async function importDayImage(file){const stored=await storeImageFile(file);if(!stored)return;Object.assign(project.days[selectedDay],{imageSrc:stored.src,imageAssetId:stored.assetId,imageName:stored.name,imageFit:'contain',imageOpacity:1,...normalizeImageCrop()});rememberCategoryImage(project.days[selectedDay].title,stored);renderAll();pushHistory();save();toast('Image entière ajoutée au jour et mémorisée pour cette catégorie.');}
  async function importBackgroundImage(file){const stored=await storeImageFile(file);if(!stored)return;Object.assign(project.background,{imageSrc:stored.src,imageAssetId:stored.assetId,imageName:stored.name,imageFit:'cover',imageOpacity:1,transparent:false,...normalizeImageCrop()});renderAll();pushHistory();save();toast('Image de fond ajoutée.');}

  function renderCropEditor(){
    if(!cropDraft)return;
    els.cropPreview.src=cropDraft.src;els.cropPreview.style.cssText=imageCropStyle(cropDraft);
    els.cropFit.value=cropDraft.fit;els.cropFitHint.textContent=cropDraft.fit==='contain'?'Toute l’image est visible. Les zones quadrillées viennent seulement de la différence de proportions avec le cadre.':cropDraft.fit==='fill'?'L’image occupe tout le cadre sans découpe ni zone vide, mais ses proportions peuvent être modifiées.':'Le cadre entier est rempli. Une partie des bords de l’image peut être coupée.';
    els.cropZoom.value=String(cropDraft.cropZoom);els.cropStretchX.value=String(cropDraft.stretchX);els.cropStretchY.value=String(cropDraft.stretchY);
    els.cropZoomValue.textContent=`${Math.round(cropDraft.cropZoom*100)} %`;els.cropStretchXValue.textContent=`${Math.round(cropDraft.stretchX*100)} %`;els.cropStretchYValue.textContent=`${Math.round(cropDraft.stretchY*100)} %`;
    els.cropPosition.textContent=`Position : ${Math.round(cropDraft.cropX)} / ${Math.round(cropDraft.cropY)}`;
  }
  function openCropEditor(target=null){
    const isBackground=target==='background',isDay=Number.isInteger(target),element=isBackground?project.background:isDay?project.days[target]:selectedElement();if((isBackground||isDay)&&!element?.imageSrc)return toast(`Ajoute d’abord une image ${isBackground?'de fond':'à ce jour'}.`);if(!isBackground&&!isDay&&element?.type!=='image')return toast('Sélectionne une image à recadrer.');
    const card=isDay?project.elements.find(item=>item.type==='day'&&item.dayIndex===target):element,kind=isBackground?'background':isDay?'day':'element';cropDraft={kind,id:isDay?target:element.id,src:isBackground?element.imageSrc:isDay?element.imageSrc:element.src,fit:isBackground?element.imageFit||'cover':isDay?element.imageFit||'cover':element.fit||'cover',...normalizeImageCrop(element)};cropDrag=null;
    els.cropTitle.textContent=isBackground?'Ajuster l’image de fond':'Recadrer l’image';els.cropStage.style.aspectRatio=isBackground?`${project.width} / ${project.height}`:isDay?`${Math.max(1,card?.w||300)} / ${Math.max(1,card?.h||400)}`:`${Math.max(1,element.w)} / ${Math.max(1,element.h)}`;els.app.inert=true;els.cropModal.classList.add('isVisible');els.cropModal.setAttribute('aria-hidden','false');renderCropEditor();els.cropApply.focus();
  }
  function closeCropEditor(){const kind=cropDraft?.kind;cropDraft=null;cropDrag=null;els.app.inert=false;els.cropModal.classList.remove('isVisible');els.cropModal.setAttribute('aria-hidden','true');(kind==='background'?els.cropBackgroundImage:kind==='day'?els.cropDayImage:els.cropImage).focus();}
  function resetCropEditor(){if(!cropDraft)return;Object.assign(cropDraft,normalizeImageCrop());renderCropEditor();}
  function applyCropEditor(){
    if(!cropDraft)return;const element=cropDraft.kind==='background'?project.background:cropDraft.kind==='day'?project.days[cropDraft.id]:project.elements.find(item=>item.id===cropDraft.id);if(!element)return closeCropEditor();
    Object.assign(element,normalizeImageCrop(cropDraft));if(cropDraft.kind==='background'||cropDraft.kind==='day')element.imageFit=cropDraft.fit;else element.fit=cropDraft.fit;closeCropEditor();renderAll();pushHistory();save();toast('Cadrage et adaptation appliqués.');
  }
  function updateCropRange(){if(!cropDraft)return;cropDraft.cropZoom=Number(els.cropZoom.value);cropDraft.stretchX=Number(els.cropStretchX.value);cropDraft.stretchY=Number(els.cropStretchY.value);renderCropEditor();}
  function closeProjectInfo(returnFocus=false){els.projectInfoTooltip.hidden=true;els.projectInfoBtn.setAttribute('aria-expanded','false');if(returnFocus)els.projectInfoBtn.focus();}

  function selectionElements(){
    if(!selectedId)return [];
    if(!selectedIds.has(selectedId))selectedIds=new Set([selectedId]);
    return project.elements.filter(element=>selectedIds.has(element.id)&&!isHiddenWithDay(element));
  }
  function renderSelectionTools(){
    const items=selectionElements(),grouped=items.some(e=>e.groupId);
    $('selectionTools').hidden=items.length<2&&!grouped;
    $('selectionCount').textContent=`${items.length} calque${items.length>1?'s':''} sélectionné${items.length>1?'s':''}`;
    $('groupBtn').disabled=items.length<2||items.some(e=>e.locked);
    $('ungroupBtn').disabled=!grouped||items.some(e=>e.locked);
  }
  function changeGroup(ungroup=false){
    const items=selectionElements();if(items.some(e=>e.locked)||(!ungroup&&items.length<2))return;
    const groupId=uid('group');items.forEach(e=>{if(ungroup)delete e.groupId;else e.groupId=groupId;});
    renderAll();pushHistory();save();toast(ungroup?'Groupe dissocié.':'Calques groupés.');
  }
  function removeSelection(){
    const items=selectionElements();if(items.some(e=>e.locked))return toast('Déverrouille les calques avant de les supprimer.');
    const ids=new Set(items.map(e=>e.id));if(items.some(e=>e.type==='qr'))project.showQr=false;
    project.elements=project.elements.filter(e=>!ids.has(e.id));selectElement('');renderAll();pushHistory();save();
  }
  function duplicateSelection(){
    const groups=new Map(),items=selectionElements().map(element=>{
      const duplicate={...clone(element),id:uid(element.type),x:element.x+24,y:element.y+24,builtIn:false,locked:false};
      if(element.groupId){if(!groups.has(element.groupId))groups.set(element.groupId,uid('group'));duplicate.groupId=groups.get(element.groupId);}return duplicate;
    });
    if(!items.length)return;project.elements.push(...items);selectedIds=new Set(items.map(e=>e.id));selectedId=items[0].id;selectedDayPart=null;renderAll();pushHistory();save();
  }
  function renderGuideLines(guides=[]){
    els.artboard.querySelectorAll('.alignmentGuide').forEach(node=>node.remove());
    for(const guide of guides){const node=document.createElement('div');node.className=`alignmentGuide ${guide.axis==='x'?'vertical':'horizontal'}${guide.spacing?' equalSpacing':''}`;node.dataset.editorOnly='true';node.style[guide.axis==='x'?'left':'top']=`${guide.position}px`;if(guide.spacing)node.textContent='↔';els.artboard.append(node);}
  }
  function renderSelectionFrame(){
    renderSelectionTools();const items=selectionElements();els.artboard.classList.toggle('hasMultiSelection',items.length>1);
    if(items.length<2)return;const box=window.PlanningQol.bounds(items),node=document.createElement('div');
    node.className='selectionFrame';node.dataset.editorOnly='true';Object.assign(node.style,{left:`${box.x}px`,top:`${box.y}px`,width:`${box.w}px`,height:`${box.h}px`});
    if(!items.some(e=>e.locked))node.innerHTML='<span class="resizeHandle" data-group-resize="true"></span>';
    els.artboard.append(node);
  }
  function fileDownload(contents,name,type='application/json'){
    const url=URL.createObjectURL(new Blob([contents],{type})),link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  async function saveProjectFile(){
    const snapshot=clone(project);await hydrateImages(snapshot);
    const packed=window.PlanningQol.archive(snapshot);
    const name=String(project.name||'planning').replace(/[^a-z0-9_-]+/gi,'_');
    fileDownload(JSON.stringify(packed),`${name}_${project.weekStart||window.PlanningQol.monday()}.planninggpt`);return true;
  }
  async function openProjectFile(file){
    if(!file)return;if(file.size>100*1024*1024)throw new Error('Ce fichier dépasse 100 Mo.');
    const candidate=validateProject(window.PlanningQol.readArchive(JSON.parse(await file.text())));
    if(!window.confirm('Ouvrir ce projet à la place du planning actuel ? Tu pourras annuler cette action.'))return;
    flushHistory();project=candidate;selectedId='';selectedIds.clear();selectedDayPart=null;selectedDay=0;
    await externalizeInlineImages();renderAll();pushHistory();save();requestAnimationFrame(fitZoom);toast('Projet ouvert avec ses images et ses calques.');
  }
  function renderFavoriteTemplates(){
    let favorites=[];try{favorites=JSON.parse(localStorage.getItem('planninggpt_favorites')||'[]');if(!Array.isArray(favorites))favorites=[];}catch{}
    const grid=document.querySelector('.templateGrid');if(!grid)return;
    const cards=[...grid.querySelectorAll('.templateCard')];
    for(const [index,card] of cards.entries()){
      let tile=card.closest('.templateTile');
      if(!tile){tile=document.createElement('div');tile.className='templateTile';tile.dataset.originalOrder=index;card.before(tile);tile.append(card);const star=document.createElement('button');star.type='button';star.className='favoriteTemplateBtn';tile.append(star);star.addEventListener('click',()=>{
        let current=[];try{current=JSON.parse(localStorage.getItem('planninggpt_favorites')||'[]');if(!Array.isArray(current))current=[];}catch{}
        current=current.includes(card.dataset.template)?current.filter(id=>id!==card.dataset.template):[...current,card.dataset.template];localStorage.setItem('planninggpt_favorites',JSON.stringify(current));renderFavoriteTemplates();
      });}
      const active=favorites.includes(card.dataset.template),star=tile.querySelector('.favoriteTemplateBtn');star.textContent=active?'★':'☆';star.setAttribute('aria-pressed',String(active));star.setAttribute('aria-label',`${active?'Retirer des':'Ajouter aux'} favoris : ${card.querySelector('strong').textContent}`);star.title=active?'Retirer des favoris':'Ajouter aux favoris';tile.style.order=String((active?0:100)+Number(tile.dataset.originalOrder));
    }
  }
  function bindQol(){
    renderFavoriteTemplates();
    $('saveProjectBtn').addEventListener('click',()=>{saveProjectFile().then(()=>toast('Projet téléchargé avec ses images.')).catch(error=>toast(error.message));$('projectMenu').open=false;});
    $('openProjectBtn').addEventListener('click',()=>{$('projectFileInput').click();$('projectMenu').open=false;});
    $('projectFileInput').addEventListener('change',event=>{openProjectFile(event.target.files[0]).catch(error=>toast(`Ouverture impossible : ${error.message}`)).finally(()=>event.target.value='');});
    $('nextWeekBtn').addEventListener('click',async()=>{
      $('projectMenu').open=false;try{await saveProjectFile();flushHistory();project=window.PlanningQol.nextWeek(project);selectedId='';renderAll();pushHistory();save();toast('Semaine suivante créée. La précédente a été téléchargée.');}catch(error){toast(error.message);}
    });
    $('weekStartInput').addEventListener('change',event=>{if(!window.PlanningQol.validDate(event.target.value))return;project.weekStart=event.target.value;renderAll();commit();});
    $('smartGuidesBtn').setAttribute('aria-pressed',String(smartGuides));
    $('smartGuidesBtn').addEventListener('click',()=>{smartGuides=!smartGuides;localStorage.setItem('planninggpt_smart_guides',String(smartGuides));$('smartGuidesBtn').setAttribute('aria-pressed',String(smartGuides));renderGuideLines();});
    $('groupBtn').addEventListener('click',()=>changeGroup());$('ungroupBtn').addEventListener('click',()=>changeGroup(true));
    $('duplicateSelectionBtn').addEventListener('click',duplicateSelection);$('deleteSelectionBtn').addEventListener('click',removeSelection);
    $('discordBtn').addEventListener('click',()=>{$('projectMenu').open=false;$('discordMessage').value=window.PlanningQol.discordMessage(project);$('discordCopyStatus').textContent='';$('discordDialog').showModal();});
    $('copyDiscordBtn').addEventListener('click',async()=>{const text=$('discordMessage');try{await navigator.clipboard.writeText(text.value);$('discordCopyStatus').textContent='Message copié.';}catch{text.select();const copied=document.execCommand('copy');$('discordCopyStatus').textContent=copied?'Message copié.':'Sélectionne le texte puis utilise Ctrl+C.';}});
    document.addEventListener('click',event=>{if(!event.target.closest('.projectMenu'))$('projectMenu').open=false;});
  }
  function bind(){
    bindQol();
    $('journeyPreviousBtn').addEventListener('click',()=>moveJourney(-1));
    $('journeyNextBtn').addEventListener('click',()=>moveJourney(1));
    els.projectInfoBtn.addEventListener('click',event=>{event.stopPropagation();const open=els.projectInfoTooltip.hidden;els.projectInfoTooltip.hidden=!open;els.projectInfoBtn.setAttribute('aria-expanded',String(open));});
    document.addEventListener('click',event=>{if(!event.target.closest('.projectInfoWrap'))closeProjectInfo();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!els.projectInfoTooltip.hidden)closeProjectInfo(true);});
    document.querySelectorAll('.tabBtn').forEach(button=>button.addEventListener('click',()=>activatePanel(button.dataset.panel)));
    document.querySelectorAll('[data-planning-mode]').forEach(button=>button.addEventListener('click',()=>setPlanningMode(button.dataset.planningMode)));
    els.quickPlanningInput.addEventListener('input',updateQuickPlanningFeedback);els.quickPlanningCreate.addEventListener('click',()=>{generateQuickPlanning().catch(()=>toast('Impossible de créer ce planning.'));});
    els.quickTemplateSelect.addEventListener('change',()=>applyTemplateChoice(els.quickTemplateSelect.value,'Modèle choisi pour le planning rapide.'));
    document.querySelectorAll('.templateCard').forEach(button=>button.addEventListener('click',()=>applyTemplateChoice(button.dataset.template)));
    els.randomizeDesign.addEventListener('click',randomizePlanningDesign);
    els.randomSettings.addEventListener('click',()=>{const open=els.randomControls.hidden;els.randomControls.hidden=!open;els.randomSettings.setAttribute('aria-expanded',String(open));});
    els.randomControls.addEventListener('change',event=>{const input=event.target.closest('[data-random-lock]');if(!input)return;project.randomLocks[input.dataset.randomLock]=input.checked;save();});
    els.randomRecent.addEventListener('click',event=>{const button=event.target.closest('[data-random-recent]');if(!button)return;const recipe=project.randomHistory[Number(button.dataset.randomRecent)];if(recipe){applyRandomRecipe(recipe);toast(`Tirage restauré : ${randomRecipeLabel(recipe)}.`);}});
    els.preflightStatus.addEventListener('click',()=>{const open=els.preflightPanel.hidden;els.preflightPanel.hidden=!open;els.preflightStatus.setAttribute('aria-expanded',String(open));});
    els.preflightIssues.addEventListener('click',event=>{const issueButton=event.target.closest('[data-preflight-id]');if(!issueButton)return;selectElement(issueButton.dataset.preflightId);els.preflightPanel.hidden=true;els.preflightStatus.setAttribute('aria-expanded','false');});
    document.querySelectorAll('[data-background-mode]').forEach(button=>button.addEventListener('click',()=>{project.background.mode=button.dataset.backgroundMode;renderBackgroundControls();renderCanvas();commit();toast(project.background.mode==='solid'?'Fond normal activé.':'Dégradé activé.');}));
    els.backgroundColorPrimary.addEventListener('input',()=>{project.background.colors[0]=els.backgroundColorPrimary.value;renderBackgroundControls();renderCanvas();commit();});
    els.backgroundColorSecondary.addEventListener('input',()=>{project.background.colors[1]=els.backgroundColorSecondary.value;renderBackgroundControls();renderCanvas();commit();});
    els.backgroundAngle.addEventListener('input',()=>{project.background.angle=clamp(els.backgroundAngle.value,0,360);renderBackgroundControls();renderCanvas();commit();});
    els.resetBackgroundColors.addEventListener('click',()=>{const style=TEMPLATE_STYLE[project.template]||TEMPLATE_STYLE.cloud;project.background.colors=[...style.bg];project.background.angle=style.angle;renderBackgroundControls();renderCanvas();pushHistory();save();toast('Couleurs du modèle restaurées.');});
    els.emojiGrid.innerHTML=EMOJIS.map(emoji=>`<button class="assetBtn" data-emoji="${emoji}" type="button">${emoji}</button>`).join('');
    document.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>addElement(button.dataset.add)));
    els.emojiGrid.addEventListener('click',event=>{const button=event.target.closest('[data-emoji]');if(button)addElement('emoji',button.dataset.emoji);});
    els.imageInput.addEventListener('change',()=>{importImage(els.imageInput.files?.[0]).catch(()=>toast('Image illisible.'));els.imageInput.value='';});
    els.dayImageInput.addEventListener('change',()=>{importDayImage(els.dayImageInput.files?.[0]).catch(()=>toast('Image illisible.'));els.dayImageInput.value='';});
    els.dayTextLayers.addEventListener('click',toggleDayTextLayers);
    els.allDayTextLayers.addEventListener('click',toggleAllDayTextLayers);
    els.dayCardColor.addEventListener('input',()=>{const card=project.elements.find(element=>element.type==='day'&&element.dayIndex===selectedDay);if(!card)return;card.fill=els.dayCardColor.value;renderCanvas();renderInspector();commit();});
    els.dayImageFit.addEventListener('change',()=>{project.days[selectedDay].imageFit=els.dayImageFit.value;renderCanvas();commit();});
    els.dayImageOpacity.addEventListener('input',()=>{project.days[selectedDay].imageOpacity=clamp(els.dayImageOpacity.value,0,100)/100;els.dayImageOpacityValue.textContent=`${els.dayImageOpacity.value} %`;renderCanvas();commit();});
    els.cropDayImage.addEventListener('click',()=>openCropEditor(selectedDay));els.removeDayImage.addEventListener('click',()=>{const day=project.days[selectedDay];Object.assign(day,{imageSrc:'',imageAssetId:'',imageName:'',imageFit:'cover',imageOpacity:1,...normalizeImageCrop()});renderAll();pushHistory();save();toast('Image du jour retirée.');});
    els.backgroundImageInput.addEventListener('change',()=>{importBackgroundImage(els.backgroundImageInput.files?.[0]).catch(()=>toast('Image illisible.'));els.backgroundImageInput.value='';});
    els.backgroundImageFit.addEventListener('change',()=>{project.background.imageFit=els.backgroundImageFit.value;renderCanvas();commit();});
    els.backgroundImageOpacity.addEventListener('input',()=>{project.background.imageOpacity=clamp(els.backgroundImageOpacity.value,0,100)/100;els.backgroundImageOpacityValue.textContent=`${els.backgroundImageOpacity.value} %`;renderCanvas();commit();});
    els.cropBackgroundImage.addEventListener('click',()=>openCropEditor('background'));
    els.transparentBackground.addEventListener('change',()=>setTransparentBackground(els.transparentBackground.checked));
    els.layerTransparentBackground.addEventListener('change',()=>setTransparentBackground(els.layerTransparentBackground.checked));
    els.removeBackgroundImage.addEventListener('click',()=>{Object.assign(project.background,{imageSrc:'',imageAssetId:'',imageName:'',imageFit:'cover',imageOpacity:1,...normalizeImageCrop()});renderAll();pushHistory();save();toast('Image de fond retirée.');});
    els.replaceImage.addEventListener('change',()=>{const target=selectedElement();importImage(els.replaceImage.files?.[0],target).catch(()=>toast('Image illisible.'));els.replaceImage.value='';});
    els.cropImage.addEventListener('click',openCropEditor);els.cropClose.addEventListener('click',closeCropEditor);els.cropCancel.addEventListener('click',closeCropEditor);els.cropApply.addEventListener('click',applyCropEditor);els.cropReset.addEventListener('click',resetCropEditor);
    els.cropFit.addEventListener('change',()=>{if(!cropDraft)return;cropDraft.fit=els.cropFit.value;renderCropEditor();});
    [els.cropZoom,els.cropStretchX,els.cropStretchY].forEach(input=>input.addEventListener('input',updateCropRange));
    els.cropStage.addEventListener('pointerdown',event=>{if(!cropDraft)return;event.preventDefault();cropDrag={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,x:cropDraft.cropX,y:cropDraft.cropY,width:els.cropStage.clientWidth,height:els.cropStage.clientHeight};els.cropStage.setPointerCapture(event.pointerId);});
    els.cropStage.addEventListener('pointermove',event=>{if(!cropDrag||event.pointerId!==cropDrag.pointerId||!cropDraft)return;cropDraft.cropX=clamp(cropDrag.x+(event.clientX-cropDrag.startX)/cropDrag.width*100,-200,200);cropDraft.cropY=clamp(cropDrag.y+(event.clientY-cropDrag.startY)/cropDrag.height*100,-200,200);renderCropEditor();});
    els.cropStage.addEventListener('pointerup',event=>{if(cropDrag?.pointerId===event.pointerId)cropDrag=null;});
    els.cropStage.addEventListener('pointercancel',()=>{cropDrag=null;});
    els.cropStage.addEventListener('wheel',event=>{if(!cropDraft)return;event.preventDefault();cropDraft.cropZoom=clamp(cropDraft.cropZoom+(event.deltaY<0 ? .05 : -.05),.1,3);renderCropEditor();},{passive:false});
    els.showQr.addEventListener('change',()=>{project.showQr=els.showQr.checked;if(project.showQr){let qr=project.elements.find(element=>element.type==='qr');if(!qr){qr=qrElement(project.width,project.height);project.elements.push(qr);}selectedId=qr.id;}else{const removedSelected=selectedElement()?.type==='qr';project.elements=project.elements.filter(element=>element.type!=='qr');if(removedSelected)selectedId='';}renderAll();pushHistory();save();});
    els.qrUrl.addEventListener('input',()=>{project.qrUrl=els.qrUrl.value;renderQrControls();renderCanvas();commit();});
    els.dayStrip.addEventListener('click',event=>{const toggle=event.target.closest('[data-toggle-day]');if(toggle){setDayVisibility(Number(toggle.dataset.toggleDay),toggle.getAttribute('aria-pressed')!=='true');return;}const button=event.target.closest('[data-day]');if(button)selectDayForEditing(Number(button.dataset.day));});
    els.showAllDays.addEventListener('click',()=>{if(project.template==='eventposter')return toast('Le modèle Affiche montre un jour à la fois. Clique sur le jour à mettre en avant.');project.days.forEach(day=>{day.visible=true;});reflowSpotlightCards();renderAll();pushHistory();save();toast('Tous les jours sont affichés.');});
    els.hideOffDays.addEventListener('click',()=>{if(project.template==='eventposter')return toast('Choisis directement le jour de ton affiche dans la rangée ci-dessus.');let offDays=project.days.filter(day=>day.status==='off'&&day.visible!==false);if(project.template==='spotlight')offDays=offDays.slice(0,Math.max(0,project.days.filter(day=>day.visible!==false).length-2));if(!offDays.length)return toast(project.template==='spotlight'?'Duo et + doit conserver au moins deux jours.':'Aucun jour de repos à masquer.');offDays.forEach(day=>{day.visible=false;});if(selectedElement()?.type==='day'&&project.days[selectedElement().dayIndex].visible===false)selectedId='';reflowSpotlightCards();renderAll();pushHistory();save();toast(`${offDays.length} jour${offDays.length>1?'s':''} de repos masqué${offDays.length>1?'s':''}.`);});
    [els.dayName,els.dayTime,els.dayTitle,els.dayNote].forEach(input=>input.addEventListener('input',updateDay));els.dayStatus.addEventListener('change',updateDay);els.dayStar.addEventListener('change',()=>{updateDay();renderDays();});
    posterControlBindings().forEach(([input,key,role])=>input.addEventListener('input',()=>updatePosterFromControl(input,key,role)));
    [1,2,3].forEach(number=>{
      const time=els[`posterSlot${number}Time`],title=els[`posterSlot${number}Title`],details=els[`posterSlot${number}Details`];
      time.addEventListener('input',()=>{project.poster.slots[number-1].time=time.value;updatePosterText(`posterSlot${number}Time`,time.value);renderCanvas();renderLayers();commit();});
      const updateContent=()=>{const current=project.poster.slots[number-1];current.title=title.value;current.details=details.value;updatePosterText(`posterSlot${number}Content`,`${current.title}${current.details?`\n${current.details}`:''}`);renderCanvas();renderLayers();commit();};title.addEventListener('input',updateContent);details.addEventListener('input',updateContent);
    });
    els.title.addEventListener('input',()=>{project.title=els.title.value;const title=project.elements.find(element=>element.role==='title')||project.elements.find(element=>element.type==='text'&&element.y<140&&element.fontSize>50);if(title)title.text=project.title;renderCanvas();commit();});
    els.subtitle.addEventListener('input',()=>{project.subtitle=els.subtitle.value;const subtitle=project.elements.find(element=>element.role==='subtitle')||project.elements.find(element=>element.type==='text'&&element.y>=120&&element.y<220);if(subtitle)subtitle.text=project.subtitle;renderCanvas();commit();});
    els.projectName.addEventListener('input',()=>{project.name=els.projectName.value;save();});
    [els.propX,els.propY,els.propW,els.propH,els.propRotation,els.propText,els.propFontSize,els.propFont,els.propWeight,els.propFontStyle,els.propTransform,els.propAlign,els.propVAlign,els.propTextEffect,els.propColor,els.propFill,els.propOpacity,els.propImageFit,els.propDayLayout,els.propShowDayName,els.propShowDayTime,els.propShowDayTitle,els.propShowDayNote].forEach(input=>{input.addEventListener(input.tagName==='SELECT'||input.type==='checkbox'?'change':'input',updateSelectedFromProperties);});
    els.typePresetSelect.addEventListener('change',()=>{if(els.typePresetSelect.value)applyTypePresetToPlanning(els.typePresetSelect.value);else resetGlobalTypography();});
    els.modifierSelect.addEventListener('change',()=>{project.modifier=els.modifierSelect.value;project.typePreset='';applyModifierTypography();renderAll();pushHistory();save();toast('Modificateur appliqué.');});
    els.eventBanner.addEventListener('input',()=>{project.eventBanner=els.eventBanner.value;renderCanvas();commit();});
    els.hideModifierLabels.addEventListener('change',()=>{project.hideModifierLabels=els.hideModifierLabels.checked;renderCanvas();commit();});
    els.resetLayout.addEventListener('click',resetTemplateLayout);
    els.applyDayStyleAll.addEventListener('click',()=>{const source=selectedElement();if(source?.type!=='day')return;const keys=['contentLayout','layoutOverride','showDayName','showDayTime','showDayTitle','showDayNote'];project.elements.filter(element=>element.type==='day').forEach(element=>keys.forEach(key=>{element[key]=source[key];}));renderAll();pushHistory();save();toast('Composition appliquée à toutes les cartes.');});
    els.duplicate.addEventListener('click',duplicateSelection);
    els.remove.addEventListener('click',removeSelection);
    els.layerList.addEventListener('click',event=>{const lock=event.target.closest('[data-lock]');if(lock){const element=project.elements.find(item=>item.id===lock.dataset.lock);if(element){element.locked=!element.locked;renderAll();commit();}return;}const layer=event.target.closest('[data-layer]');if(layer)selectElement(layer.dataset.layer,event.shiftKey);});
    els.layerList.addEventListener('keydown',event=>{if(!['Enter',' '].includes(event.key)||event.target.closest('button'))return;const layer=event.target.closest('[data-layer]');if(layer){event.preventDefault();selectElement(layer.dataset.layer,event.shiftKey);}});
    els.layerList.addEventListener('dragstart',event=>{const layer=event.target.closest('[data-layer]');if(!layer)return;draggedLayerId=layer.dataset.layer;layer.classList.add('isDragging');event.dataTransfer.effectAllowed='move';});
    els.layerList.addEventListener('dragover',event=>{const layer=event.target.closest('[data-layer]');if(!layer||layer.dataset.layer===draggedLayerId)return;event.preventDefault();els.layerList.querySelectorAll('.isDropTarget').forEach(item=>item.classList.remove('isDropTarget'));layer.classList.add('isDropTarget');});
    els.layerList.addEventListener('drop',event=>{const target=event.target.closest('[data-layer]');if(!target||!draggedLayerId||target.dataset.layer===draggedLayerId)return;event.preventDefault();const from=project.elements.findIndex(element=>element.id===draggedLayerId);if(from<0)return;const [element]=project.elements.splice(from,1);const targetIndex=project.elements.findIndex(item=>item.id===target.dataset.layer);project.elements.splice(targetIndex+1,0,element);draggedLayerId='';renderCanvas();renderLayers();pushHistory();save();});
    els.layerList.addEventListener('dragend',()=>{draggedLayerId='';els.layerList.querySelectorAll('.isDragging,.isDropTarget').forEach(item=>item.classList.remove('isDragging','isDropTarget'));});
    els.layerSelect.addEventListener('change',()=>selectElement(els.layerSelect.value));
    els.undo.addEventListener('click',()=>{flushHistory();restoreHistory(historyIndex-1);});els.redo.addEventListener('click',()=>restoreHistory(historyIndex+1));
    [els.resetPlanning,els.topReset].forEach(button=>button.addEventListener('click',resetPlanning));
    els.export.addEventListener('click',exportPng);
    document.querySelectorAll('[data-format]').forEach(button=>button.addEventListener('click',()=>changeFormat(button.dataset.format)));
    els.zoom.addEventListener('input',()=>{zoom=Number(els.zoom.value);updateZoom();});els.zoomOut.addEventListener('click',()=>{zoom-=10;updateZoom();});els.zoomIn.addEventListener('click',()=>{zoom+=10;updateZoom();});
    els.grid.addEventListener('click',()=>{gridEnabled=!gridEnabled;els.grid.classList.toggle('isActive',gridEnabled);renderCanvas();});els.closeInspector.addEventListener('click',()=>els.inspector.classList.remove('isOpen'));
    els.artboard.addEventListener('keydown',event=>{const element=selectedElement();if(!element||selectionElements().some(e=>e.locked))return;if(event.key==='Escape'){selectElement('');return;}if(selectedDayPart?.id===element.id){if(event.key==='Escape'){event.preventDefault();selectedDayPart=null;renderCanvas();return;}if(event.key==='Delete'){event.preventDefault();return;}if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;event.preventDefault();const step=event.shiftKey?10:1;moveSelectedDayPart(event.key==='ArrowLeft'?-step:event.key==='ArrowRight'?step:0,event.key==='ArrowUp'?-step:event.key==='ArrowDown'?step:0);return;}if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Delete'].includes(event.key))return;event.preventDefault();if(event.key==='Delete'){els.remove.click();return;}const step=event.shiftKey?10:1;selectionElements().forEach(item=>{if(event.key==='ArrowLeft')item.x-=step;if(event.key==='ArrowRight')item.x+=step;if(event.key==='ArrowUp')item.y-=step;if(event.key==='ArrowDown')item.y+=step;});renderCanvas();renderInspector();commit();});
    document.addEventListener('keydown',event=>{if(!cropDraft)return;if(event.key==='Escape')closeCropEditor();if(event.key==='Tab'){const focusable=[...els.cropModal.querySelectorAll('button,input,select')].filter(item=>!item.disabled);if(!focusable.length)return;const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
    window.addEventListener('beforeunload',()=>{if(saveTimer)writeSave();});
    bindPointer();window.addEventListener('resize',fitZoom);
  }
  function fitZoom(){const available=Math.max(320,els.viewport.clientWidth-80);zoom=clamp(Math.floor(available/project.width*100),20,100);updateZoom();}
  function toast(message){const node=document.createElement('div');node.className='toast';node.textContent=message;els.toast.replaceChildren(node);setTimeout(()=>node.remove(),2400);}

  function migrateRecitalLayout(){
    if(project.template!=='virtuoso')return;
    const square=project.width===project.height;
    for(const element of project.elements){
      if(!element.builtIn)continue;
      if(element.type==='day'&&element.variant==='virtuoso'){
        const i=element.dayIndex;
        const standard=square?[[410,242+i*110,612,98],[410,218+i*116,612,110],[280,218+i*116,742,110]]:[[650,112+i*104,880,92]];
        if(standard.some(([x,y,w,h])=>element.x===x&&element.y===y&&element.w===w&&element.h===h))Object.assign(element,cardLayout('virtuoso',project.width,project.height)[i]);
      }
      if(element.type==='text'&&element.text==='LE PROGRAMME'&&(square?[[410,213,612],[410,185,612],[280,185,742]]:[[650,67,880]]).some(([x,y,w])=>element.x===x&&element.y===y&&element.w===w))Object.assign(element,{x:square?64:430,y:square?211:67,w:square?952:1100});
      if(element.type==='shape'&&(square?[[386,242,758],[386,218,806],[256,218,806]]:[[611,112,716]]).some(([x,y,h])=>element.x===x&&element.y===y&&element.w===1&&element.h===h))Object.assign(element,{x:square?40:405,y:square?242:112,h:square?758:716});
      if(element.role==='title'&&element.x===64&&element.y===(square?78:104)&&element.w===(square?952:505))Object.assign(element,{w:square?750:340,fontSize:68});
      if(element.role==='subtitle'&&element.x===68&&element.y===(square?180:292)&&element.w===(square?944:505))Object.assign(element,{w:square?750:340,fontSize:18});
      if(element.role==='recitalArtwork'&&element.x===(square?0:90)&&element.y===(square?340:290)&&element.w===(square?380:390)&&element.h===(square?570:585))Object.assign(element,{x:square?858:25,y:square?24:300,w:square?160:350,h:square?190:570});
    }
  }
  async function start(){await load();migrateRecitalLayout();ensureSpotlightCards();await externalizeInlineImages();if(project.showQr&&!project.elements.some(element=>element.type==='qr'))project.elements.push(qrElement(project.width,project.height));bind();activatePanel(localStorage.getItem(ACTIVE_PANEL_KEY)||'planning',false);setPlanningMode('quick');history=[JSON.stringify(persistable())];historyIndex=0;renderAll();requestAnimationFrame(fitZoom);save();if(window.PlanningAssetStore){const categoryAssets=Object.values(categoryImageLibrary()).map(item=>item?.assetId).filter(Boolean),used=[...project.elements.filter(element=>element.type==='image'&&element.assetId).map(element=>element.assetId),...project.days.map(day=>day.imageAssetId).filter(Boolean),project.background.imageAssetId,...categoryAssets].filter(Boolean);window.PlanningAssetStore.keepOnly(used).catch(()=>{});}if(missingImageCount)toast(`${missingImageCount} image${missingImageCount>1?'s':''} à remplacer.`);}
  start().catch(error=>{console.error(error);toast('PlanningGPT V2 n’a pas pu démarrer.');});
})();
