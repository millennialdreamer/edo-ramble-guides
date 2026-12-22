const uiWords={
  '东京23区景点地图':['東京23区の観光マップ','Tokyo 23 Wards Visitor Map'],
  '东京 23 区景点地图':['東京23区の観光マップ','Tokyo 23 Wards Visitor Map'],
  '东京23区景点底图':['東京23区の地図','Map of Tokyo’s 23 wards'],
  '东京23区景点地图，共502处':['東京23区の観光マップ、502件','Tokyo 23 Wards Visitor Map, 502 places'],
  '共 502 处':['全502件','502 places'],
  '点位 © OpenStreetMap contributors · 东京都及各区开放资料':['地点 © OpenStreetMap contributors · 東京都・各区オープンデータ','Places © OpenStreetMap contributors · Tokyo and ward open data'],
  '东京都开放数据':['東京都オープンデータ','Tokyo Open Data'],
  '东京都及各区开放资料':['東京都・各区オープンデータ','Tokyo and ward open data'],
  '三页导览':['3ページガイド','Place guides'],
  '已收录三页导览的景点':['3ページガイド掲載スポット','Places with three-page guides'],
  '筛选':['絞り込み','Filter'],
  '筛选景点':['スポットを絞り込む','Filter places'],
  '放大':['拡大','Zoom in'],
  '缩小':['縮小','Zoom out'],
  '总图':['全体','Reset'],
  '回到总图':['地図全体に戻る','Reset map view'],
  '搜景点、区名或小类':['スポット・区名・カテゴリーを検索','Search places, wards or categories'],
  '按区筛选':['区で絞り込む','Filter by ward'],
  '全部 23 区':['23区すべて','All 23 wards'],
  '自然':['自然','Nature'],
  '人文':['文化','Culture'],
  '历史':['歴史','History'],
  '艺术':['アート','Art'],
  '商业':['商業','Shopping'],
  '地点周边地图':['周辺地図','Map of the area'],
  '周边地图':['周辺地図','Map of the area'],
  '地图数据 ©2026 Google':['地図データ ©2026 Google','Map data ©2026 Google'],
  '· 地图数据 ©2026 Google':['· 地図データ ©2026 Google','· Map data ©2026 Google'],
  'Google 地图':['Google マップ','Google Maps'],
  '返回地图':['地図に戻る','Back to map'],
  '地址':['住所','Address'],
  '交通':['アクセス','Getting there'],
  '落点':['位置','Location'],
  '地图显示附近的参考位置。':['地図の位置は目安です。','The pin shows an approximate location.'],
  '景点链接':['スポットの関連リンク','Place links'],
  '景点资料':['スポット情報','Visitor information'],
  '景点图例':['地図の凡例','Map legend'],
  '地图导航 ↗':['地図で見る ↗','Directions ↗'],
  '场馆资料 ↗':['施設情報 ↗','Venue information ↗'],
  '点位来源 ↗':['地点の出典 ↗','Location source ↗'],
  '画廊历史资料 ↗':['画廊の記録 ↗','Gallery archive ↗'],
  '其他记录 ↗':['関連資料 ↗','Other records ↗'],
  '摄影':['撮影','Photography'],
  '轻点 · 翻下一页':['タップして次のページへ','Explore the next page'],
  '景点详情':['スポットの詳細','Place details'],
  '回到首页':['最初のページへ','Back to first page'],
  '景点详情翻页':['ガイドのページ切り替え','Guide pages'],
  '上一页':['前のページ','Previous'],
  '下一页':['次のページ','Next'],
  '关闭地点资料':['スポット情報を閉じる','Close place information'],
  '再看两处':['さらに2件','Two more'],
  '附近的小众去处':['近くの穴場','Hidden spots nearby'],
  '地图':['地図','Map'],
  '资料':['資料','Source'],
  '资料出处':['出典','Source'],
  '语言':['言語','Language'],
  'Google 地图版 ↗':['Google マップ版 ↗','Google Maps version ↗'],
  '打开地图 ↗':['地図を開く ↗','Open the map ↗'],
};


const $=id=>document.getElementById(id);
const langCodes={zh:'zh-Hans',ja:'ja',en:'en'};
const words={'公共交通 ↗':['公共交通機関 ↗','Transit directions ↗'],'步行路线 ↗':['徒歩ルート ↗','Walking directions ↗']};
const nav=$('reader-language'),home=$('home'),guides={};
const cache=new Map();
let language='zh',requestSequence=0,currentId=null;
const catalogCopy={
 '景点和名画':['スポットと名画','Places and paintings'],'搜索景点、画名、画家':['スポット・作品・作家を検索','Search places, paintings, artists'],
 '浏览':['表示','Explore'],'等级':['ランク','Tier'],'类别':['種類','Category'],'展出状态':['展示状況','Display status'],
 '景点':['スポット','Places'],'艺术地点':['アートスポット','Art places'],'名画':['名画','Paintings'],'工艺':['工芸','Crafts'],'全部':['すべて','All'],
 '常设体验':['常設体験','Year-round experiences'],
 'A · 必看':['A · 必見','A · Essentials'],'B · 值得专程':['B · 足を延ばす価値あり','B · Worth a detour'],'C · 顺路可看':['C · 立ち寄りに','C · Nearby stops'],
 '西洋绘画':['西洋絵画','Western painting'],'日本绘画':['日本絵画','Japanese painting'],'浮世绘与版画':['浮世絵・版画','Ukiyo-e and prints'],'屏风与障壁画':['屏風・障壁画','Screens and panels'],
 '现正展出':['展示中','On view'],'已公布展期':['展示予定','Upcoming'],'馆藏，展出另查':['所蔵・展示は要確認','In the collection · check display dates'],
 '通常展出，查看开放日':['原則展示・開館日を確認','Normally displayed · check opening days'],
 '作品相关地':['作品ゆかりの地','Place connected to the work'],'艺术':['アート','Art'],'历史':['歴史','History'],'人文':['文化','Culture'],
 '美术馆与博物馆':['美術館・博物館','Museums'],'画廊与展览空间':['ギャラリー・展示空間','Galleries and art spaces'],
 '画家故居与画室':['画家の旧居・アトリエ','Artists’ homes and studios'],'工坊与体验':['工房・体験','Workshops and craft experiences'],
 '借展已结束':['貸出展示終了','Loan exhibition ended'],'谷歌地图路线 ↗':['Google マップで経路 ↗','Directions in Google Maps ↗'],
 '自然':['自然','Nature'],'商业':['商業','Shopping'],'查看官方资料 ↗':['公式情報 ↗','Official record ↗'],
 '排序':['並び順','Sort'],'默认':['おすすめ順','Default'],'离我最近':['現在地から近い順','Nearest to me'],'需要允许定位才能按距离排序':['距離順には位置情報の許可が必要です','Allow location access to sort by distance'],
 '馆内名画':['所蔵・展示作品','Paintings at this venue'],'相关作品':['関連作品','Related works'],'显示更多':['さらに表示','Show more'],'没有符合条件的结果':['条件に合う項目がありません','No matching results'],
};
const placeKinds={艺术:'艺术',历史:'历史',人文:'人文',自然:'自然',商业:'商业'};
const artKinds={museum:'美术馆与博物馆',gallery:'画廊与展览空间',studio:'画家故居与画室',craft:'工坊与体验',scene:'作品相关地'};
const workKinds={western:'西洋绘画',japanese:'日本绘画',print:'浮世绘与版画',screen:'屏风与障壁画'};
const rankNames={A:'A · 必看',B:'B · 值得专程',C:'C · 顺路可看'};
const workStatuses={on_view:'现正展出',announced:'已公布展期',regular:'通常展出，查看开放日',collection:'馆藏，展出另查',related:'作品相关地',ended:'借展已结束'};
const catalogFilters={mode:$('filter-mode'),query:$('filter-query'),tier:$('filter-tier'),kind:$('filter-kind'),status:$('filter-status'),sort:$('filter-sort')};
let here=null;
const distKm=(a,b)=>6371*Math.hypot((a[0]-b[0])*Math.PI/180,(a[1]-b[1])*Math.PI/180*Math.cos(a[0]*Math.PI/180));
const catalogs=new Map();
let catalogData=[],catalogLimit=36,catalogVenue='';
function translate(value){return language==='zh'?value:(catalogCopy[value]||words[value]||uiWords[value])?.[language==='ja'?0:1]??value}
function translatedRecord(record){return record}
function text(id,value){const el=$(id);el.textContent=value||'';el.hidden=!value}
function linked(id,url){const el=$(id);el.hidden=!/^https?:\/\//.test(url||'');if(el.hidden)el.removeAttribute('href');else el.href=url}
function googleMapSearch(query){const u=new URL('https://www.google.com/maps/search/');u.search=new URLSearchParams({api:'1',query,hl:langCodes[language]});return u.href}
function mapTitleForLanguage(){return translate('东京23区景点地图')+' · EDO RAMBLE'}
function linkLabel(name,label){return translate(label)+' · '+name}
const labels=[];
const walker=document.createTreeWalker($('film-view'),NodeFilter.SHOW_TEXT);
while(walker.nextNode()){const node=walker.currentNode;const value=node.data.trim();if(uiWords[value])labels.push([node,node.data,value])}
const aria=[...$('film-view').querySelectorAll('[aria-label]')].map(el=>[el,el.getAttribute('aria-label')]);
function updateChrome(){
 document.documentElement.lang=langCodes[language];nav.value=language;
 for(const [node,whole,value] of labels)node.data=whole.replace(value,translate(value));
 for(const [el,value] of aria)el.setAttribute('aria-label',translate(value));
 $('home-title').textContent={zh:'东京 23 区',ja:'東京23区',en:'Tokyo’s 23 wards'}[language];
 $('home-map').textContent=translate('Google 地图版 ↗');
 $('home-tier').textContent=translate('打开地图 ↗');
 $('home-tier').href='https://millennialdreamer.github.io/edo-ramble-map/?lang='+language;
}
$('film-back').addEventListener('click',()=>{$('film-back').href='https://millennialdreamer.github.io/edo-ramble-map/?lang='+language+(currentId?'#place='+encodeURIComponent(currentId):'')},true);
function selectOptions(element,values,initial){
 const selected=initial??element.value;
 element.replaceChildren(...Object.entries(values).map(([value,label])=>new Option(translate(label),value)));
 if(Object.hasOwn(values,selected))element.value=selected;
}
function updateCatalogLabels(){
 text('catalog-title',translate('景点和名画'));
 const labels={query:'搜索景点、画名、画家',mode:'浏览',tier:'等级',kind:'类别',status:'展出状态',sort:'排序'};
 selectOptions(catalogFilters.sort,{'':'默认',near:'离我最近'});
 for(const [key,label] of Object.entries(labels))text('filter-'+key+'-label',translate(label));
 selectOptions(catalogFilters.mode,{places:'景点',art:'艺术地点',works:'名画',crafts:'工艺',experiences:'常设体验'});
 selectOptions(catalogFilters.tier,{'':'全部',...rankNames});
 selectOptions(catalogFilters.status,{'':'全部',...workStatuses});
 text('catalog-more',translate('显示更多'));
}
function displayStatus(work,today){
 if(!work.from||!work.to)return work.status;
 if(today<work.from)return 'announced';
 if(today<=work.to)return 'on_view';
 return work.status==='loan'?'ended':'collection';
}
function renderCatalog(){
 const mode=catalogFilters.mode.value;
 const showWorks=mode==='works';
 const showArt=mode==='art'||mode==='crafts';
 selectOptions(catalogFilters.kind,{'':'全部',...(showWorks?workKinds:showArt?artKinds:placeKinds)});
 $('filter-status-wrap').hidden=!showWorks;
 const q=catalogFilters.query.value.trim().normalize('NFKC').toLocaleLowerCase();
 const tier=catalogFilters.tier.value,kind=catalogFilters.kind.value,status=catalogFilters.status.value;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
 const items=[];
 for(const place of catalogData){
  if(catalogVenue&&place.id!==catalogVenue)continue;
  if(mode==='crafts'&&!place.craft)continue;
  if(mode==='art'&&!place.artType)continue;
  if(mode==='experiences'&&!place.experience)continue;
  for(const work of showWorks?place.works:[null]){
   const grade=work?.tier||place.tier,type=work?.kind||(showArt?place.artType:place.category);
   if(tier&&tier!==grade||kind&&kind!==type)continue;
   const display=work?displayStatus(work,today):'';
   if(showWorks&&status&&status!==display)continue;
   if(display==='ended'&&!status&&!q)continue;
   const search=[place.name,place.experience,place.area,...place.searchNames,...(work?work.nameVariants||[]:q?place.works.flatMap(w=>w.nameVariants||[]):[])].join(' ').normalize('NFKC').toLocaleLowerCase();
   if(q&&!q.split(/\s+/).every(term=>search.includes(term)))continue;
   items.push({place,work,grade,type,display});
  }
 }
 if(showWorks)items.sort((a,b)=>a.grade.localeCompare(b.grade));
 else if(q){const hit=i=>[i.place.name,...i.place.searchNames].some(n=>n.normalize('NFKC').toLocaleLowerCase().includes(q))?0:1;items.sort((a,b)=>hit(a)-hit(b))}   // 名字对得上的排前面，靠馆藏画家搜到的排后面
 if(catalogFilters.sort.value==='near'&&here)items.sort((a,b)=>(a.place.ll?distKm(here,a.place.ll):1e9)-(b.place.ll?distKm(here,b.place.ll):1e9));
 const results=$('catalog-results'),fragment=document.createDocumentFragment();
 if(!items.length){const empty=document.createElement('li');empty.textContent=translate('没有符合条件的结果');fragment.append(empty)}
 for(const {place,work,grade,type,display} of items.slice(0,catalogLimit)){
  const li=document.createElement('li'),link=document.createElement('a'),meta=document.createElement('small');
  link.href='?lang='+language+'#place='+encodeURIComponent(place.id);
  link.textContent=work?.title||(mode==='experiences'?place.experience:place.name);
  meta.textContent=[translate(rankNames[grade]),showArt&&translate(artKinds[type]),work&&translate(workKinds[type]),work?.artist,work?place.name:place.area,work&&translate(workStatuses[display]),
   work?.from&&(display==='announced'||display==='on_view')&&[work.from,work.to].join(' – ')].filter(Boolean).join(' · ');
  if(!work&&place.thumb){const img=document.createElement('img');img.className='catalog-thumb';img.loading='lazy';img.decoding='async';img.alt='';img.referrerPolicy='no-referrer';img.src=place.thumb;img.onerror=()=>img.remove();link.prepend(img)}
  li.append(link,meta);
  if(here&&place.ll&&catalogFilters.sort.value==='near'){const d=distKm(here,place.ll);meta.textContent+=' · '+(d<1?Math.round(d*1000)+' m':d.toFixed(1)+' km')}
  if(!work&&place.existence){const tag=document.createElement('span');tag.className='catalog-existence';tag.textContent=place.existence;li.append(tag)}
  if(work){const source=document.createElement('a');source.href=((display==='announced'||display==='on_view')&&work.exhibition)||work.source;
   source.target='_blank';source.rel='noopener noreferrer';source.className='catalog-source';source.textContent=translate('查看官方资料 ↗');li.append(source)}
  else if(showArt&&place.map){const directions=document.createElement('a');directions.href=place.map;directions.target='_blank';directions.rel='noopener noreferrer';
   directions.className='catalog-source';directions.textContent=translate('谷歌地图路线 ↗');li.append(directions)}
  fragment.append(li);
 }
 results.replaceChildren(fragment);
 $('catalog-count').textContent={zh:items.length+' 项',ja:items.length+' 件',en:items.length+' results'}[language];
 $('catalog-more').hidden=items.length<=catalogLimit;
}
async function loadCatalog(url,seq){
 updateCatalogLabels();
 catalogVenue=url.searchParams.get('venue')||'';
 const mode=url.searchParams.get('mode');
 catalogFilters.mode.value=['art','works','crafts','experiences'].includes(mode)?mode:'places';
 catalogLimit=36;
 try {
  if(!catalogs.has(language)){const response=await fetch('catalog-'+language+'.json');if(!response.ok)throw new Error();catalogs.set(language,await response.json())}
  if(seq!==requestSequence)return;
  catalogData=catalogs.get(language);
  $('catalog').hidden=false;renderCatalog();
  $('home-status').textContent={zh:catalogData.length+' 处景点 · 三页实拍导览',ja:catalogData.length+'スポット · 3ページの写真ガイド',en:catalogData.length+' places · three-page photo guides'}[language];
  $('home-legend').textContent={zh:'虚线框＝存续待确认、已停止开放或已迁离的地点（地图上为虚线图钉），出发前请先看该地点首页的说明。',ja:'点線の枠＝存続未確認・公開終了・移転済みのスポット（地図では点線のピン）。出かける前に各スポットの1ページ目の説明をご確認ください。',en:'Dashed outline = a place that may no longer exist, has closed, or has moved (dashed pin on the map). Read the note on its first page before you go.'}[language];
 }catch{if(seq===requestSequence)$('catalog').hidden=true}
}
for(const [field,element] of Object.entries(catalogFilters))element.addEventListener(field==='query'?'input':'change',()=>{
 catalogLimit=36;
 if(field==='sort'&&element.value==='near'&&!here){navigator.geolocation?.getCurrentPosition(p=>{here=[p.coords.latitude,p.coords.longitude];renderCatalog()},()=>{element.value='';alert(translate('需要允许定位才能按距离排序'))},{timeout:10000,maximumAge:300000});return}
 if(field==='mode'){catalogVenue='';const url=new URL(location.href);url.searchParams.delete('venue');url.searchParams.set('mode',element.value);history.replaceState(null,'',url)}
 renderCatalog();
});
$('catalog-more').addEventListener('click',()=>{catalogLimit+=36;renderCatalog()});
// 存续待确认 / 已停止开放 / 已迁离：首页标题上方的虚线框说明，与地图上的虚线图钉对应。
function showExistence(existence){
 let badge=$('film-existence');
 if(!badge){badge=document.createElement('div');badge.id='film-existence';badge.setAttribute('role','note');
  const title=$('film-title');title.parentNode.insertBefore(badge,title)}
 badge.replaceChildren();badge.hidden=!existence;
 if(!existence)return;
 badge.dataset.kind=existence.kind||'uncertain';
 const head=document.createElement('strong');head.textContent=existence.label;
 const body=document.createElement('span');body.textContent=existence.text;
 badge.append(head,body);
}
function shard(id){let k=0;for(const c of id)k=(k*31+c.charCodeAt(0))%32;return k}
function showHome(failed){
 home.hidden=false;$('film-view').hidden=true;document.title=mapTitleForLanguage();
 $('home-status').textContent=failed?{zh:'这个导览暂时无法打开。',ja:'このガイドは現在表示できません。',en:'This guide could not be opened.'}[language]:'';
}
async function route(restore=null){
 const seq=++requestSequence;
 const url=new URL(location.href);
 language=url.searchParams.get('lang')||language;if(!Object.hasOwn(langCodes,language))language='zh';
 updateChrome();
 const id=new URLSearchParams(url.hash.slice(1)).get('place');
 if(placeNote.open)placeNote.close();
 if(!id){showHome(false);await loadCatalog(url,seq);return}
 const key=language+'-'+shard(id);
 try {
  if(!cache.has(key)){const response=await fetch('data/'+key+'.json');if(!response.ok)throw new Error();cache.set(key,await response.json())}
  if(seq!==requestSequence)return;
  const record=cache.get(key)[id];if(!record){showHome(true);return}
  currentId=id;guides[id]=record.guide;home.hidden=true;
  showFilm({id,walk:record.walk,transit:record.transit},record.cover);
  // 另外两种语言提前下好，切换语言时立刻换，不会先停在旧语言
  for(const l of Object.keys(langCodes)){const k=l+'-'+shard(id);if(l!==language&&!cache.has(k))fetch('data/'+k+'.json').then(r=>r.ok?r.json():null).then(j=>{if(j&&!cache.has(k))cache.set(k,j)}).catch(()=>{})}
  showExistence(record.cover.existence);
  const works=$('film-works');
  works.hidden=!record.workLink;
  if(record.workLink){works.href='?lang='+language+'&mode=works&venue='+encodeURIComponent(id);works.textContent=translate(record.workLink==='related'?'相关作品':'馆内名画')}
  if(restore!==null){setGuideOpen(true);showGuideScene(restore);guidePanel.scrollIntoView({behavior:'instant'})}
 }catch{if(seq===requestSequence)showHome(true)}
}
const guidePanel=$('film-guide');
const guideCue=$('show-guide');
const placeNote=$('film-place-note');
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const guideScenes=Array.from($('guide-gallery').querySelectorAll('.guide-scene'));
const openingFrame=$('film-view').querySelector('.film-opening');
const openingCaption=$('film-caption');
const openingCopy=openingFrame.querySelector('.editorial');
let activeScene=0;
let pendingFrameSize=0;

function putPixels(element,property,pixels){
  const value=pixels+'px';
  if(element.style.getPropertyValue(property)!==value)element.style.setProperty(property,value);
}

const frameObserver=new ResizeObserver(()=>{
  if(pendingFrameSize)return;
  pendingFrameSize=requestAnimationFrame(()=>{
    pendingFrameSize=0;
    const caption=openingCaption.offsetHeight;
    putPixels(openingFrame,'--caption-headroom',caption?caption+32:0);
    const height=openingFrame.getBoundingClientRect().height;
    if(height>0)putPixels(guidePanel,'--opening-height',height);
    if(openingCopy.scrollHeight>openingCopy.clientHeight+1)openingCopy.tabIndex=0;
    else openingCopy.removeAttribute('tabindex');
    fitSceneCopy(guideScenes[activeScene]);
  });
});
frameObserver.observe(openingFrame);
frameObserver.observe(openingCaption);
frameObserver.observe(openingCopy);

function fitSceneCopy(scene){
  if(language==='zh'||guidePanel.hidden||scene.hidden)return;
  const copy=scene.querySelector('.guide-scene-copy');
  delete scene.dataset.density;
  putPixels(scene,'--scene-caption-space',scene.querySelector('figcaption').offsetHeight+18);
  const needsScroll=()=>copy.scrollHeight>copy.clientHeight+1;
  if(needsScroll())scene.dataset.density='compact';
  if(needsScroll())scene.dataset.density='tight';
  // Longer translations retain the whole story and can be read with the keyboard.
  if(needsScroll())copy.tabIndex=0;
  else copy.removeAttribute('tabindex');
}

function showGuideScene(index){
  if(index<0||index>=guideScenes.length)return;
  activeScene=index;
  guideScenes.forEach((scene,position)=>{scene.hidden=position!==index;});
  $('guide-scene-prev').hidden=index===0;
  $('guide-scene-next').hidden=index===guideScenes.length-1;
  if(!guidePanel.hidden)useGuideOriginal(guideScenes[index].querySelector('img'));
  fitSceneCopy(guideScenes[index]);
}

function turnGuideScene(delta){
  const index=activeScene+delta;
  if(index<0||index>=guideScenes.length)return;
  showGuideScene(index);
  guideScenes[index].focus({preventScroll:true});
}

$('guide-scene-prev').addEventListener('click',()=>turnGuideScene(-1));
$('guide-scene-next').addEventListener('click',()=>turnGuideScene(1));

function guideElement(tag,value,className){
  const element=document.createElement(tag);
  if(value)element.textContent=value;
  if(className)element.className=className;
  return element;
}

function guideLink(label,href){
  const link=guideElement('a',label+' ↗');
  link.href=href;
  link.target='_blank';
  link.rel='noopener noreferrer';
  return link;
}

const checkedOriginals=new Map();
function setGuidePhoto(image,source,original){
  image.referrerPolicy='no-referrer';image.src=source;
  if(original)image.dataset.originalSrc=original;
  else delete image.dataset.originalSrc;
}

function useGuideOriginal(image){
  const source=image?.dataset.originalSrc;
  if(!source||image.getAttribute('src')===source)return;
  if(!checkedOriginals.has(source)){
    checkedOriginals.set(source,new Promise(resolve=>{
      const original=new Image();
      original.referrerPolicy='no-referrer';
      original.onload=()=>{
        const {naturalWidth:width,naturalHeight:height}=original;
        resolve(Math.min(width,height)>=1080&&Math.max(width,height)>=1920?width/height:null);
      };
      original.onerror=()=>resolve(null);
      original.src=source;
    }));
  }
  checkedOriginals.get(source).then(async ratio=>{
    if(!ratio||!image.isConnected||image.dataset.originalSrc!==source)return;
    try{await image.decode()}catch{return}
    if(image.isConnected&&image.dataset.originalSrc===source&&
      Math.abs(image.naturalWidth/image.naturalHeight/ratio-1)<=.03){
      image.referrerPolicy='no-referrer';
      image.referrerPolicy='no-referrer';image.src=source;
    }
  });
}

function guideEntry(place,tag='li'){
  const entry=guideElement(tag,null,'guide-entry');
  const name=guideElement(tag==='li'?'h4':'h2',place.name);
  const japanese=guideElement('span',place.japanese===place.name?'':place.japanese,'guide-japanese');
  japanese.lang='ja';
  japanese.hidden=!japanese.textContent;
  const links=guideElement('div',null,'guide-links');
  const mapLink=guideLink(translate('地图'),googleMapSearch(place.query));
  const sourceLink=guideLink(translate('资料'),place.source);
  mapLink.setAttribute('aria-label',linkLabel(place.name,'地图'));
  sourceLink.setAttribute('aria-label',linkLabel(place.name,'资料'));
  links.append(mapLink); if(place.source)links.append(sourceLink); if(place.id){const own=guideLink(translate('三页导览'),'?lang='+language+'#place='+encodeURIComponent(place.id));own.target='_self';own.rel='';links.prepend(own);}
  entry.append(guideElement('p',place.tag,'guide-tag'),name,japanese,guideElement('p',place.body,'guide-description'),links);
  return entry;
}

function scenePhoto(photo){
  const figure=guideElement('figure',null,'guide-scene-frame');
  const image=document.createElement('img');
  setGuidePhoto(image,photo.src,photo.originalSrc);
  image.alt=photo.caption;
  if(photo.focalPoint)image.style.objectPosition=photo.focalPoint;
  const caption=document.createElement('figcaption');
  const credit=guideLink(photo.credit,photo.source);
  credit.className='guide-photo-credit';
  caption.append(guideElement('span',photo.caption),credit);
  if(photo.licenseUrl)caption.append(guideLink(photo.license,photo.licenseUrl));
  figure.append(image,caption);
  return figure;
}

function showPlaceDetails(title,entries){
  const container=$('film-place-note-content');
  if(entries.length===1){
    const entry=guideEntry(entries[0],'div');
    entry.querySelector('h2').id='film-place-note-title';
    container.replaceChildren(entry);
  }else{
    const heading=guideElement('h2',title);
    heading.id='film-place-note-title';
    const list=guideElement('ul',null,'film-note-extra');
    list.append(...entries.map(place=>guideEntry(place)));
    container.replaceChildren(heading,list);
  }
  placeNote.showModal();
}

function openingIndex(label,places,extra=[]){
  const section=guideElement('section',null,'film-index-section');
  const heading=guideElement('h2',label);
  if(extra.length){
    const more=guideElement('button',translate('再看两处'),'film-index-more');
    more.type='button';
    more.setAttribute('aria-haspopup','dialog');
    more.addEventListener('click',()=>showPlaceDetails(translate('附近的小众去处'),extra));
    heading.append(' ',more);
  }
  const list=guideElement('ul',null,'film-index-names');
  list.replaceChildren(...places.map(place=>{
    const item=document.createElement('li');
    const button=guideElement('button',place.name);
    button.type='button';
    button.setAttribute('aria-haspopup','dialog');
    button.addEventListener('click',()=>showPlaceDetails(place.name,[place]));
    item.append(button);
    return item;
  }));
  section.append(heading,list);
  return section;
}

function setGuideOpen(open){
  guidePanel.hidden=!open;
  guideCue.setAttribute('aria-expanded',String(open));
}

function editorialNotes(items){
  const list=guideElement('dl',null,'guide-editorial-notes');
  items.forEach(([label,value])=>{
    const row=document.createElement('div');
    row.append(guideElement('dt',label),guideElement('dd',value));
    list.append(row);
  });
  return list;
}

function coverTitleColumns(lines){
  const widths=lines.map(line=>Array.from(line).reduce((width,letter)=>{
    if(/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/u.test(letter))return width+1.08;
    if(/[MWmw]/.test(letter))return width+0.98;
    if(/[A-Z]/.test(letter))return width+0.78;
    if(/[a-z0-9]/.test(letter))return width+0.64;
    return width+0.48;
  },0));
  return Math.max(1,...widths);
}

function prepareGuide(guide){
  setGuideOpen(false);
  openingFrame.classList.toggle('film-editorial-cover',Boolean(guide.editorialCover));
  guideScenes.forEach((scene,index)=>{
    const page=guide.editorialPages[index];
    scene.querySelector('.guide-scene-photo').replaceChildren(scenePhoto(page.photo));
    if(page.photo.copySide)scene.dataset.copySide=page.photo.copySide;
    else delete scene.dataset.copySide;
    const headline=scene.querySelector('h2');
    if(page.titleLines&&language==='zh'){
      const columns=Math.max(...page.titleLines.map((line,index)=>
        Array.from(line).length*1.06+(index===0?0.05:0.93)));
      headline.style.setProperty('--headline-columns',String(columns));
      headline.replaceChildren(...page.titleLines.map(line=>guideElement('span',line)));
    }else{
      headline.style.removeProperty('--headline-columns');
      headline.textContent=page.title;
    }
    const location=scene.querySelector('.guide-scene-location');
    scene.classList.toggle('guide-photo-note',Boolean(page.location));
    location.hidden=!page.location;
    location.textContent=page.location||'';
    scene.querySelector('.guide-story').replaceChildren(
      ...page.paragraphs.map(paragraph=>guideElement('p',paragraph)),
      ...(page.notes?[editorialNotes(page.notes)]:[]),
      guideLink(translate('资料出处'),page.source),
      ...(page.moreSource?[guideLink(...page.moreSource)]:[]),
    );
  });
  showGuideScene(0);
  text('film-reveal-label',translate('轻点 · 翻下一页'));
  const [[,otherNearby],[nearbyLabel,nearby],[similarLabel,similar]]=guide.groups;
  $('film-index').replaceChildren(
    openingIndex(nearbyLabel,nearby,otherNearby),
    openingIndex(similarLabel,similar),
  );
  const visit=guide.visit;
  $('film-visit-info').replaceChildren(...visit.openingFacts.map(([label,value,...links])=>{
    const row=document.createElement('div');
    const info=guideElement('dd',value);
    if(links.length){
      const actions=guideElement('span',null,'film-visit-links');
      actions.append(...links.map(([name,href])=>guideLink(name,href)));
      info.append(actions);
    }
    row.append(guideElement('dt',label),info);
    return row;
  }));
  text('film-transit',visit.summary+' ↗');
  linked('film-transit',visit.source);

}

guideCue.addEventListener('click',()=>{
  setGuideOpen(true);
  showGuideScene(0);
  guidePanel.focus({preventScroll:true});
  guidePanel.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
});
$('hide-guide').addEventListener('click',()=>{
  setGuideOpen(false);
  window.scrollTo({top:0,behavior:'instant'});
  guideCue.focus({preventScroll:true});
});

function showFilm(place,profile){
  const originalName=profile.name;
  profile=translatedRecord(profile);
  if(language!=='zh'||profile.name!==originalName)profile.title=[profile.name];
  const film=$('film-view'), image=$('film-image');
  setGuidePhoto(image,profile.src||photographs[place.id].data,profile.originalSrc);
  useGuideOriginal(image);
  prepareGuide(translatedRecord(guides[place.id]));
  image.alt=profile.caption;
  film.style.setProperty('--frame-desktop',profile.desktop);
  film.style.setProperty('--frame-mobile',profile.mobile);
  text('film-area',profile.label);
  text('film-caption',profile.caption);
  text('film-intro',profile.body);
  text('film-status',profile.status);
  text('film-access',profile.access);
  const title=$('film-title');
  title.replaceChildren(...profile.title.map(line=>{
    const span=document.createElement('span');
    span.textContent=line;
    return span;
  }));
  title.classList.toggle('is-stacked',profile.title.length>1||profile.name.length>6);
  title.style.setProperty('--cover-title-columns',String(coverTitleColumns(profile.title)));
  title.setAttribute('aria-label',profile.name);
  text('film-photo-credit',profile.credit);
  linked('film-photo-credit',profile.photoUrl);
  text('film-official',profile.officialLabel||translate('场馆资料 ↗'));
  linked('film-official',guides[place.id].visit.source===profile.venue && !profile.officialLabel?'':profile.venue);
  text('film-navigate',translate('公共交通 ↗'));
  linked('film-navigate',place.transit);text('film-walk',translate('步行路线 ↗'));linked('film-walk',place.walk);
  document.title=profile.name+' | '+mapTitleForLanguage();
  const rep=$('film-report');if(rep){rep.textContent={zh:'资料整理于 2026 年 12 月 · 发现有误？告诉我们 ↗',ja:'情報は2026年12月時点 · 誤りの報告 ↗',en:'Info as of Dec 2026 · Spotted an error? Tell us ↗'}[language];
   rep.href='https://github.com/millennialdreamer/edo-ramble-guides/issues/new?'+new URLSearchParams({title:'['+{zh:'纠错',ja:'誤り報告',en:'Correction'}[language]+'] '+profile.name+' ('+place.id+')',body:location.href+'\n\n'+{zh:'哪里不对？正确的是什么？（可附出处链接）',ja:'どこが違いますか？正しい情報は？（出典リンクがあれば）',en:'What is wrong, and what is correct? (a source link helps)'}[language]+'\n'})}
  film.hidden=false;
  title.focus({preventScroll:true});
  window.scrollTo(0,0);
}

/* ── 顺滑度（对标 Google 地图）：按屏取图尺寸、图片淡入、点下就预取、左右滑翻页、返回目录保留位置 ── */
const touchScreen=matchMedia('(pointer:coarse)').matches||innerWidth<=820;
function sizedPhoto(src){
 if(!src)return src;
 if(touchScreen&&/^photos\/[^/]+\.webp$/.test(src))return src.replace('photos/','photos/m/');
 if(touchScreen&&/^https:\/\/millennialdreamer\.github\.io\/edo-ramble-map\/photos\/[^/]+\.webp$/.test(src))return src.replace('/photos/','/photos/m/');
 if(/googleusercontent\.com\/.*=s0$/.test(src))return src.replace(/=s0$/,touchScreen?'=s1800':'=s2600');
 if(/^https:\/\/assets\.st-note\.com\/[^?]+$/.test(src))return src+(touchScreen?'?width=1800':'?width=2600');
 return src;
}
const baseSetGuidePhoto=setGuidePhoto;
setGuidePhoto=function(image,source,original){
 const src=sizedPhoto(source);
 if(image.getAttribute('src')===src)return;
 image.decoding='async';
 image.fetchPriority=image.id==='film-image'?'high':'low';
 image.classList.remove('is-ready');
 const ready=()=>image.classList.add('is-ready');
 image.onload=ready;image.onerror=ready;
 baseSetGuidePhoto(image,src,original);
 if(image.complete&&image.naturalWidth)ready();
};
// 点下（还没松手）就开始取数据和首图，松手时多半已经到了。
const prefetched=new Set();
function prefetchPlace(id){
 if(!id||prefetched.has(language+id))return;
 prefetched.add(language+id);
 const key=language+'-'+shard(id);
 const ready=cache.has(key)?Promise.resolve(cache.get(key)):
  fetch('data/'+key+'.json').then(r=>r.ok?r.json():Promise.reject()).then(json=>{if(!cache.has(key))cache.set(key,json);return json});
 ready.then(json=>{const src=json[id]?.cover?.src;if(src){const image=new Image();image.referrerPolicy='no-referrer';image.decoding='async';image.src=sizedPhoto(src)}}).catch(()=>{});
}
function placeIdOf(target){
 const link=target.closest?.('a[href*="#place="]');
 return link?decodeURIComponent(link.getAttribute('href').split('#place=')[1]):'';
}
document.addEventListener('pointerdown',event=>prefetchPlace(placeIdOf(event.target)),{passive:true});
let hoverTimer=0;
document.addEventListener('pointerover',event=>{
 if(event.pointerType!=='mouse')return;
 clearTimeout(hoverTimer);const id=placeIdOf(event.target);
 if(id)hoverTimer=setTimeout(()=>prefetchPlace(id),80);
},{passive:true});
// 从目录点进景点，再返回时回到原来的滚动位置和已展开的条数。
let homeRestore=null;
document.addEventListener('click',event=>{
 if(!home.hidden&&placeIdOf(event.target))homeRestore={y:scrollY,limit:catalogLimit};
});
const baseLoadCatalog=loadCatalog;
loadCatalog=async function(url,seq){
 const restore=homeRestore;homeRestore=null;
 await baseLoadCatalog(url,seq);
 if(!restore||seq!==requestSequence)return;
 if(restore.limit>catalogLimit){catalogLimit=restore.limit;renderCatalog()}
 scrollTo({top:restore.y,behavior:'instant'});
};
// 目录滚到底自动加载下一批，不用点“显示更多”。
if('IntersectionObserver' in window){
 new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)&&!$('catalog-more').hidden){catalogLimit+=36;renderCatalog()}
 },{rootMargin:'600px 0px'}).observe($('catalog-more'));
}
// 翻页：新页从翻入方向滑进来；手指左右拖动时页面跟手，松手按距离或速度决定翻不翻。
function enterScene(scene,direction){
 if(reduceMotion.matches||!scene.animate)return;
 scene.animate([{transform:`translate3d(${direction*24}%,0,0)`,opacity:.4},{transform:'none',opacity:1}],
  {duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});
}
function clearDrag(scene){scene.style.transition='';scene.style.transform='';scene.style.opacity=''}
const baseTurnGuideScene=turnGuideScene;
turnGuideScene=function(delta){
 const before=activeScene;
 baseTurnGuideScene(delta);
 if(activeScene===before)return;
 clearDrag(guideScenes[before]);clearDrag(guideScenes[activeScene]);
 enterScene(guideScenes[activeScene],Math.sign(delta));
};
const gallery=$('guide-gallery');
let drag=null;
gallery.addEventListener('touchstart',event=>{
 if(event.touches.length!==1||guidePanel.hidden)return;
 const touch=event.touches[0];
 drag={x:touch.clientX,y:touch.clientY,dx:0,axis:'',time:performance.now(),scene:guideScenes[activeScene]};
},{passive:true});
gallery.addEventListener('touchmove',event=>{
 if(!drag)return;
 const touch=event.touches[0],mx=touch.clientX-drag.x,my=touch.clientY-drag.y;
 if(!drag.axis){if(Math.hypot(mx,my)<8)return;drag.axis=Math.abs(mx)>Math.abs(my)*1.2?'x':'y'}
 if(drag.axis!=='x')return;
 drag.dx=mx;
 const atEdge=(activeScene===0&&mx>0)||(activeScene===guideScenes.length-1&&mx<0);
 const shift=atEdge?mx*.22:mx;
 drag.scene.style.transition='none';
 drag.scene.style.transform=`translate3d(${shift}px,0,0)`;
 drag.scene.style.opacity=String(1-Math.min(Math.abs(shift)/innerWidth,1)*.4);
},{passive:true});
function endDrag(){
 if(!drag)return;
 const {dx,axis,time,scene}=drag;drag=null;
 if(axis!=='x')return;
 const speed=Math.abs(dx)/Math.max(1,performance.now()-time);
 const step=Math.abs(dx)>innerWidth*.2||(speed>.45&&Math.abs(dx)>30)?(dx<0?1:-1):0;
 const target=activeScene+step;
 if(step&&target>=0&&target<guideScenes.length){turnGuideScene(step);return}
 scene.style.transition='transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s';
 scene.style.transform='';scene.style.opacity='';
 scene.addEventListener('transitionend',()=>{scene.style.transition=''},{once:true});
}
gallery.addEventListener('touchend',endDrag);
gallery.addEventListener('touchcancel',endDrag);
document.addEventListener('keydown',event=>{
 if(guidePanel.hidden||placeNote.open||event.altKey||event.metaKey||event.ctrlKey)return;
 if(/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName))return;
 if(event.key==='ArrowRight'){turnGuideScene(1);event.preventDefault()}
 if(event.key==='ArrowLeft'){turnGuideScene(-1);event.preventDefault()}
});
nav.addEventListener('change',()=>{
 const url=new URL(location.href);url.searchParams.set('lang',nav.value);history.replaceState(null,'',url);
 document.body.classList.add('lang-loading');
 route(guidePanel.hidden?null:activeScene).finally(()=>document.body.classList.remove('lang-loading'));
});
// 站内链接不整页刷新：改地址、直接换内容（像 Google 地图那样点了立刻出）。
document.addEventListener('click',event=>{
 if(event.defaultPrevented||event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const link=event.target.closest?.('a[href]');
 if(!link||link.target&&link.target!=='_self'||link.hasAttribute('download'))return;
 const url=new URL(link.href,location.href);
 if(url.origin!==location.origin||url.pathname!==location.pathname)return;
 event.preventDefault();
 if(url.href===location.href)return;
 history.pushState(null,'',url);
 route();
});
window.addEventListener('popstate',()=>route());
route();
/* ── 外站首图慢或打不开时，不让画面一直黑着：先提示加载中，失败就给原网站链接 ── */
(function(){
 const figure=document.querySelector('#film-view .photo');if(!figure)return;
 const note=document.createElement('a');note.id='film-photo-missing';note.target='_blank';note.rel='noopener noreferrer';note.hidden=true;figure.appendChild(note);
 const msg={zh:['照片从原网站加载中…','原网站的照片打不开 · 去原网站看 ↗','原网站较慢，照片仍在加载 · 去原网站看 ↗'],ja:['元サイトから写真を読み込み中…','元サイトの写真を表示できません · 元サイトで見る ↗','元サイトが遅く、まだ読み込み中 · 元サイトで見る ↗'],en:['Loading the photo from its source site…',"The source site's photo didn't load · view it there ↗",'The source site is slow, still loading · view it there ↗']};
 let timers=[],token=0;
 const show=(i,img)=>{note.textContent=msg[language]?.[i]||msg.zh[i];const href=$('film-photo-credit')?.href;if(i&&href)note.href=href;else note.removeAttribute('href');note.hidden=false;};
 const prev=setGuidePhoto;
 setGuidePhoto=function(image,source,original){
  prev(image,source,original);
  if(image.id!=='film-image')return;
  timers.forEach(clearTimeout);timers=[];note.hidden=true;const my=++token;
  const done=()=>image.complete&&image.naturalWidth>0;
  if(done())return;
  image.addEventListener('load',()=>{if(my===token){timers.forEach(clearTimeout);note.hidden=true}},{once:true});
  image.addEventListener('error',()=>{if(my===token){timers.forEach(clearTimeout);show(1)}},{once:true});
  timers.push(setTimeout(()=>{if(my===token&&!done())show(0)},2500));
  timers.push(setTimeout(()=>{if(my===token&&!done())show(2)},12000));
 };
})();
