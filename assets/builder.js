
'use strict';
(function(){
 const labels=['Elegant formal','Romantic','Warm family','Playful','Minimal WhatsApp','Tradition-respecting','Poetic','Guest-friendly','Modern editorial','Intimate note','Festive invitation','Classic announcement'];
 // Each entry offers a genuinely different framing, not a random synonym rewrite.
 const catalog={
 'Save the Date':[
 'Please reserve this date for our wedding celebration. A formal invitation with the programme and venue details will follow.',
 'We have found the person we want to spend our days with. Keep this one free to celebrate the beginning of our forever.',
 'Our families are thrilled to share the happiest news. Save the date and be part of the celebrations we have been dreaming of.',
 'One calendar entry you won’t want to miss: we’re getting married! Save the date and get ready to celebrate with us.',
 'We’re getting married. Please save the date; invitation to follow.',
 'With gratitude and the blessings of our loved ones, we are delighted to announce our wedding. Please reserve the date.',
 'A new chapter, a shared promise, a day to remember. Keep this date free as our story begins.',
 'We’d love you to join us. Here are the confirmed date and city so you can start planning your journey. Full details will follow.'
 ],
 'Haldi':[
 'We cordially invite you to join our Haldi celebration, a joyful occasion to gather with family and friends before our wedding.',
 'Before the vows, a little sunshine and laughter. Share this golden moment with us as we step towards our wedding day.',
 'The best yellow in our lives is the warmth of our family. Come together with us for our Haldi and make a lovely memory.',
 'Something yellow, something joyful, and plenty of smiles! Come celebrate Haldi with us; leave the good clothes at home if your hosts advise it.',
 'Join us for our Haldi celebration. We’d love to see you there.',
 'With the love of our families and affection for the customs we cherish, we invite you to share our Haldi celebration.',
 'A morning touched with gold, a room filled with laughter, and hearts full of hope. Be there for our Haldi.',
 'Please join us for Haldi. Check the location and arrival time below; if you have questions about attire or participation, ask the hosts.'
 ],
 'Mehndi':[
 'Together with our families, we invite you to an elegant Mehndi gathering in celebration of our upcoming marriage.',
 'The patterns may fade, but the memories will stay. Join us for Mehndi and share a little of the magic before the wedding.',
 'Come sit with our favourite people, share stories and celebrate the joy of being together at our Mehndi.',
 'Bring your festive spirit! There’s henna, chatter and a celebration waiting for you at our Mehndi.',
 'Please join us for Mehndi. Date, time and venue are below.',
 'In celebration of the occasion and the traditions meaningful to our families, we warmly invite you to our Mehndi.',
 'Delicate patterns, colourful moments and laughter that lingers. Join us for an evening to remember.',
 'We would love you to attend our Mehndi. See the details below, and check with the hosts about the programme or henna arrangements if needed.'
 ],
 'Sangeet':[
 'It would be our pleasure to welcome you to our Sangeet, an evening celebrating our marriage with music and company.',
 'Before we say our vows, let’s dance beside the people who have been part of our story. Join us for Sangeet.',
 'Our families are coming together for a night of music, laughter and celebration. It would mean so much to share it with you.',
 'The dance floor is calling! Join us for Sangeet; enthusiasm counts more than choreography.',
 'Sangeet night! Join us for music and celebration at the details below.',
 'With joy in bringing our families together, we invite you to celebrate our Sangeet in the spirit of togetherness.',
 'When the music begins, two families become one cheering crowd. Be part of our celebration beneath the lights.',
 'Join our Sangeet celebration. Please check the guest arrival time and venue below; performers can confirm any rehearsal details separately.'
 ],
 'Wedding':[
 'Together with our families, we request the honour of your presence at our wedding ceremony as we begin our married life.',
 'Every little moment led us here. With full hearts, we invite you to witness the day we promise to share our lives.',
 'We cannot imagine our wedding day without the warmth of those who helped shape our lives. Please come celebrate with our families.',
 'We’ve reached the big day, and you’re on our favourite-people list! Come celebrate our wedding and help make it unforgettable.',
 'We’re getting married! Please join our wedding ceremony. Details below.',
 'Surrounded by the love of our families and with gratitude for the traditions we hold dear, we invite you to join our wedding celebration.',
 'Two paths, one promise, and a lifetime of mornings ahead. Join us as we begin this beautiful chapter together.',
 'We would be delighted to welcome you to our wedding. Please use the confirmed ceremony location and arrival details below; contact the hosts for any accessibility or travel questions.'
 ],
 'Reception':[
 'We request the pleasure of your company at a reception celebrating our marriage, in the company of our families and friends.',
 'Our wedding begins a lifetime together; our reception is a chance to celebrate that promise with you. Join us for the joy of it.',
 'We are grateful to everyone who has cheered us on. Come gather with our families for a reception celebrating our marriage.',
 'The celebrations aren’t over yet! Join us for our reception and bring your brightest smile.',
 'Please join us for our wedding reception. We look forward to seeing you.',
 'With gratitude and the good wishes of our loved ones, we invite you to a reception celebrating our union.',
 'The story has begun, and the pages are waiting. Join us for an evening celebrating love, friendship and the roads ahead.',
 'We look forward to welcoming you at our reception. Please see the time and venue below and confirm your RSVP with the hosts if requested.'
 ]};
 const extras={"Save the Date": ["Our date is set. An invitation will follow, but for now, keep this day aside for a celebration close to our hearts.", "This is a little note to the people we love most: we’re getting married, and we hope you can make it.", "Let the countdown begin! Save the date for the celebration that brings our favourite people together.", "Wedding announcement: we are delighted to share our confirmed wedding date. Kindly reserve it in your calendar."], "Haldi": ["A little colour before the big day. Join us for Haldi and enjoy the simple pleasure of celebrating together.", "We’re keeping this invitation personal: your presence would make our Haldi even more special.", "Yellow hues and happy hearts set the mood. Come be part of our Haldi celebration with friends and family.", "Kindly join us for our Haldi celebration in honour of the forthcoming marriage, at the details below."], "Mehndi": ["A celebration of detail, colour and company. Join us for our Mehndi before the wedding arrives.", "Of all the little wedding-week memories, this one would be sweeter with you. Please join our Mehndi.", "Let the festivities begin with a Mehndi gathering filled with colour, conversation and celebration.", "We are delighted to announce our Mehndi gathering and warmly invite you to attend at the details below."], "Sangeet": ["One night, one celebration, many memories. Join us for Sangeet ahead of the wedding.", "We’re getting the people we love together for Sangeet. We hope you’ll be one of them.", "It’s time to turn up the music and celebrate our forthcoming wedding. See you at Sangeet!", "You are warmly invited to our Sangeet celebration with family and friends. Kindly note the confirmed details."], "Wedding": ["We invite you to our wedding: a moment to celebrate our commitment and the people who made the journey possible.", "An invitation from our hearts to yours. We would love to have you near as we make this promise to each other.", "The most special day is here. Come share the joy of our wedding with the people who mean the world to us.", "We are pleased to announce our wedding and cordially invite you to join the celebration at the details below."], "Reception": ["A celebration of the chapter we’ve just begun. Join us for our wedding reception with family and friends.", "Our first celebrations as a married couple wouldn’t be complete without the people closest to us. Please join our reception.", "Come raise a smile with us at our wedding reception and enjoy the celebration together.", "We cordially invite you to a reception in honour of our marriage. Please note the date, time and venue shown below."]}; Object.keys(catalog).forEach(k=>catalog[k].push(...extras[k]));

 const designs=[
 {name:'Marigold arch',layout:'arch',bg:'#fff4de',ink:'#63332a',accent:'#d09431',motif:'✿',font:'Georgia'},
 {name:'Velvet frame',layout:'frame',bg:'#482825',ink:'#ffeace',accent:'#d9b16b',motif:'✧',font:'Georgia'},
 {name:'Garden letter',layout:'left',bg:'#e4eddf',ink:'#244b3c',accent:'#77936d',motif:'❧',font:'Georgia'},
 {name:'Festive ribbon',layout:'ribbon',bg:'#ffe2b7',ink:'#672b36',accent:'#a84940',motif:'✦',font:'Georgia'},
 {name:'Modern serif',layout:'modern',bg:'#faf7f0',ink:'#243746',accent:'#b88959',motif:'•',font:'Georgia'},
 {name:'Jali-inspired',layout:'jali',bg:'#f1eadc',ink:'#513830',accent:'#a67f47',motif:'◇',font:'Georgia'},
 {name:'Moon garden',layout:'moon',bg:'#202e43',ink:'#fff0d2',accent:'#d7b870',motif:'☾',font:'Georgia'},
 {name:'Travel postcard',layout:'postcard',bg:'#e5edf0',ink:'#294954',accent:'#987b56',motif:'✦',font:'Georgia'},
 {name:'Editorial split',layout:'split',bg:'#f6e2d4',ink:'#572c31',accent:'#b56d53',motif:'—',font:'Georgia'},
 {name:'Quiet note',layout:'note',bg:'#fcf9ef',ink:'#4b4740',accent:'#ab8a70',motif:'♡',font:'Georgia'},
 {name:'Confetti celebration',layout:'confetti',bg:'#f4dbb7',ink:'#63362b',accent:'#ba534b',motif:'✹',font:'Georgia'},
 {name:'Classic panel',layout:'panel',bg:'#e5ddd0',ink:'#463226',accent:'#ac8755',motif:'✿',font:'Georgia'}
 ];
 const accents={'Save the Date':'#a67848','Haldi':'#d59120','Mehndi':'#598267','Sangeet':'#91618b','Wedding':'#b34f42','Reception':'#b18450'};
 function designFor(ev,i){const d=designs[i];return {...d,eventAccent:accents[ev],id:ev.toLowerCase().replaceAll(' ','-')+'-'+String(i+1).padStart(2,'0')};}

 const monthNames=['january','february','march','april','may','june','july','august','september','october','november','december'];
 const dayNames=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
 function validateDate(raw){
  const t=String(raw).trim().toLowerCase().replace(/\s+/g,' ');if(!t)return {ok:false,code:'missing',message:'Full event date is missing.'};
  let str=t,weekday=null;const wd=str.match(/^(sun(?:day)?|mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?|sat(?:urday)?),?\s+/);
  if(wd){weekday=dayNames.findIndex(x=>x===wd[1]||x.slice(0,3)===wd[1]);str=str.slice(wd[0].length);}
  let year,month,day;const iso=str.match(/^(\d{4})-(\d{2})-(\d{2})$/),dmy=str.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+),?\s+(\d{4})$/),mdy=str.match(/^([a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/);
  function getMonth(name){const i=monthNames.findIndex(x=>x===name||x.slice(0,3)===name);return i+1;}
  if(iso){year=Number(iso[1]);month=Number(iso[2]);day=Number(iso[3]);}
  else if(dmy){day=Number(dmy[1]);month=getMonth(dmy[2]);year=Number(dmy[3]);}
  else if(mdy){month=getMonth(mdy[1]);day=Number(mdy[2]);year=Number(mdy[3]);}
  else return {ok:false,code:'ambiguous',message:'Date is ambiguous or not recognised. Use a full date such as 12 June 2027 or 2027-06-12.'};
  if(month<1||month>12||year<1000||year>9999||day<1)return {ok:false,code:'invalid',message:'Date contains an invalid calendar component. Check the day, month and year.'};
  const leap=year%4===0&&(year%100!==0||year%400===0),max=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][month-1];
  if(day>max)return {ok:false,code:'invalid',message:'That day does not exist in the stated month and year. Please check the date.'};
  if(weekday!==null&&new Date(Date.UTC(year,month-1,day)).getUTCDay()!==weekday)return {ok:false,code:'weekday',message:'The stated weekday does not match the calendar date. Please check both.'};
  return {ok:true,code:'valid'};
 }
 function validateTime(raw){
  const t=String(raw).trim().toLowerCase().replace(/\s+/g,' ');if(!t)return {ok:false,code:'missing',message:'Arrival or ceremony time is missing.'};
  if(t==='noon'||t==='midnight')return {ok:true,code:'valid'};
  const ampm=t.match(/^(\d{1,2})(?::(\d{1,2}))?\s*(a\.?m\.?|p\.?m\.?)$/),clock=t.match(/^(\d{1,2}):(\d{2})$/);
  if(ampm){const h=Number(ampm[1]),m=ampm[2]===undefined?0:Number(ampm[2]);if(h<1||h>12||m<0||m>59||ampm[2]&&ampm[2].length!==2)return {ok:false,code:'invalid',message:'Invalid 12-hour time. Use hours 1–12 and minutes 00–59, with am or pm.'};return {ok:true,code:'valid'};}
  if(clock){const h=Number(clock[1]),m=Number(clock[2]);if(h>23||m>59)return {ok:false,code:'invalid',message:'Invalid 24-hour time. Use hours 00–23 and minutes 00–59.'};if(clock[1].length!==2)return {ok:false,code:'ambiguous',message:'Time is ambiguous. Use two-digit 24-hour time (07:30) or write 7:30 am/pm.'};return {ok:true,code:'valid'};}
  return {ok:false,code:'ambiguous',message:'Time is ambiguous or not recognised. Use 6:30 pm, 18:30, noon or midnight.'};
 }
 function exportReviewIssues(fieldIssues,modified,draft){
  const issues=[...fieldIssues];if(modified)issues.push('You edited the wording directly; the field checks cannot verify free-text edits.');
  if(/\[[^\]\n]+\]/.test(draft))issues.push('The draft still contains bracketed placeholders.');
  return issues;
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={catalog,labels,designs,designFor,validateDate,validateTime,exportReviewIssues};return;}

 const $=id=>document.getElementById(id),form=$('word-form'),draft=$('draft'),styleList=$('style-list');
 let selected=0,format='whatsapp',modified=false;
 const fields=['names','date','time','venue','rsvp','extra'];
 function get(id){return $(id).value.trim();}
 function event(){return $('occasion').value;}
 const value=(id,placeholder)=>get(id)||placeholder;
 function details(){
  const out=[['Date',value('date','[Full date]')]];
  if(event()!=='Save the Date'||get('time'))out.push(['Time',value('time','[Arrival time]')]);
  out.push([event()==='Save the Date'?'City':'Venue',value('venue',event()==='Save the Date'?'[City]':'[Full venue and city]')]);
  return out;
 }
 function warning(){
  const issues=[];
  if(!get('names'))issues.push('Add or verify the couple’s names.');
  const date=validateDate(get('date'));if(!date.ok)issues.push(date.message);
  if(event()!=='Save the Date'||get('time')){const time=validateTime(get('time'));if(!time.ok)issues.push(time.message);}
  if(!get('venue'))issues.push(event()==='Save the Date'?'City is missing.':'Full venue and city are missing.');
  const v=$('validation');v.replaceChildren();
  const p=document.createElement('strong');p.textContent=issues.length?'Review these details':'Date and time format checked. Verify all event details with your hosts.';v.append(p);
  if(issues.length){const u=document.createElement('ul');issues.forEach(t=>{const li=document.createElement('li');li.textContent=t;u.append(li)});v.append(u);}
  return issues;
 }
 function build(i){
  const head=event(),names=value('names','[Couple’s names]'),body=catalog[head][i],d=details(),rsvp=get('rsvp'),extra=get('extra');
  let parts=format==='card'?[head.toUpperCase(),names,'',body,'',...d.map(([k,v])=>v)]:[head,names,'',body,'',...d.map(([k,v])=>k+': '+v)];
  if(event()==='Save the Date'&&i!==0&&i!==4&&i!==7)parts.push('Formal invitation to follow.');
  if(extra)parts.push('',extra);
  if(rsvp)parts.push(rsvp);
  return parts.join('\n');
 }
 function updatePreview(){
  $('preview-event').textContent=event().toUpperCase();
  $('preview-names').textContent=value('names','[Couple’s names]');
  const design=designFor(event(),selected),card=$('preview-card');card.dataset.layout=design.layout;card.style.setProperty('--card-bg',design.bg);card.style.setProperty('--card-ink',design.ink);card.style.setProperty('--card-accent',design.accent);card.style.setProperty('--event-accent',design.eventAccent);$('motif').textContent=design.motif;$('preview-design').textContent=design.name+' · '+design.id;const lines=draft.value.split('\n');
  $('preview-event').textContent=lines[0]||event().toUpperCase();$('preview-names').textContent=lines[1]||value('names','[Couple’s names]');$('preview-body').textContent=lines.slice(2).join('\n').trim()||draft.value;drawPreview();
 }
 function setDraft(msg){draft.value=build(selected);modified=false;updatePreview();$('status').textContent=msg||'Selected style ready. Edit any wording before copying.';}
 function choose(i){
  selected=i;
  styleList.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===i));b.classList.toggle('selected-style',j===i)});
  setDraft('Selected '+labels[i]+'. Your editable draft and preview are updated.');
 }
 function render(){
  const list=catalog[event()];if(!list)return;styleList.replaceChildren();
  list.forEach((words,i)=>{
   const b=document.createElement('button');b.type='button';b.className='style-option';b.setAttribute('aria-pressed','false');
   const d=designFor(event(),i);const mini=document.createElement('span');mini.className='mini-swatch';mini.dataset.layout=d.layout;mini.style.setProperty('--card-bg',d.bg);mini.style.setProperty('--card-ink',d.ink);mini.style.setProperty('--card-accent',d.accent);mini.style.setProperty('--event-accent',d.eventAccent);const symbol=document.createElement('b');symbol.textContent=d.motif;const tinyTitle=document.createElement('small');tinyTitle.textContent=event().toUpperCase();const tinyNames=document.createElement('em');tinyNames.textContent=value('names','[Names]');const tinyDate=document.createElement('small');tinyDate.className='swatch-date';tinyDate.textContent=value('date','[Date]');mini.append(symbol,tinyTitle,tinyNames,tinyDate);const content=document.createElement('span');content.className='option-content';const h=document.createElement('strong');h.textContent=d.name+' · '+labels[i];const p=document.createElement('span');p.textContent=words;content.append(h,p);b.append(mini,content);b.addEventListener('click',()=>choose(i));styleList.append(b)
  });
  $('result-caption').textContent='Compare all 12 original card designs and wording styles for '+event()+'. Select any one to edit it.';
  warning();choose(0);
 }
 form.addEventListener('submit',e=>{e.preventDefault();render();$('variations').scrollIntoView({behavior:'auto',block:'start'});});
 $('occasion').addEventListener('change',render);
 fields.forEach(id=>$(id).addEventListener('input',()=>{warning();styleList.querySelectorAll('.mini-swatch em').forEach(x=>x.textContent=value('names','[Names]'));styleList.querySelectorAll('.swatch-date').forEach(x=>x.textContent=value('date','[Date]'));if(!modified)setDraft('Preview updated with your details.');}));
 document.querySelectorAll('input[name=format]').forEach(r=>r.addEventListener('change',()=>{format=r.value;setDraft('Changed to '+(format==='card'?'compact card':'WhatsApp message')+' format.');}));
 $('next-style').addEventListener('click',()=>choose((selected+1)%labels.length));
 $('restore').addEventListener('click',()=>setDraft('Original selected wording restored.'));
 draft.addEventListener('input',()=>{modified=true;updatePreview();$('status').textContent='Your edits are reflected in the preview.';});
 form.addEventListener('reset',()=>{queueMicrotask(()=>{format='whatsapp';document.querySelector('input[name=format][value=whatsapp]').checked=true;render();$('status').textContent='Form reset. No details retained.';});});
 $('copy').addEventListener('click',async()=>{try{if(!navigator.clipboard)throw Error('clipboard unavailable');await navigator.clipboard.writeText(draft.value);$('status').textContent='Draft copied.';}catch{draft.focus();draft.select();$('status').textContent='Text selected. Use your device’s copy command.';}});
 function wrapText(ctx,text,maxWidth){
  let out=[];for(const line of text.split('\n')){if(!line){out.push('');continue;}let cur='';for(const word of line.split(/\s+/)){if(ctx.measureText(word).width>maxWidth){if(cur){out.push(cur);cur='';}let frag='';for(const char of word){if(ctx.measureText(frag+char).width>maxWidth){out.push(frag);frag=char;}else frag+=char;}cur=frag;continue;}const next=cur?cur+' '+word:word;if(cur&&ctx.measureText(next).width>maxWidth){out.push(cur);cur=word;}else cur=next;}out.push(cur);}return out;
 }

 function paintCard(canvas,text,ev,i){
  const ctx=canvas.getContext('2d');if(!ctx)return false;
  const d=designFor(ev,i),L=d.layout;
  ctx.setTransform(canvas.width/1080,0,0,canvas.height/1500,0,0);ctx.clearRect(0,0,1080,1500);
  ctx.fillStyle=d.bg;ctx.fillRect(0,0,1080,1500);
  const dark=L==='frame'||L==='moon';
  const accent=d.accent,evc=d.eventAccent,leaf=dark?'#a4b58a':'#6c8660';
  const line=(x,y,X,Y,color,width=2)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()};
  const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
  const frame=(x,y,w,h,width=2)=>{ctx.strokeStyle=accent;ctx.lineWidth=width;ctx.strokeRect(x,y,w,h)};
  const dot=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
  function ellipse(x,y,rx,ry,color,angle=0){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);ctx.fill()}
  function flower(x,y,r,petal,center,petals=9){
   ctx.save();ctx.translate(x,y);
   for(let j=0;j<petals;j++){const a=j*Math.PI*2/petals;ellipse(Math.cos(a)*r*.58,Math.sin(a)*r*.58,r*.58,r*.32,petal,a);}
   for(let j=0;j<petals;j++){const a=(j+.5)*Math.PI*2/petals;ellipse(Math.cos(a)*r*.35,Math.sin(a)*r*.35,r*.35,r*.18,center,a);}
   dot(0,0,r*.25,petal);dot(0,0,r*.11,center);ctx.restore();
  }
  function vine(x,y,length,angle,flowers=false){
   ctx.save();ctx.translate(x,y);ctx.rotate(angle);
   ctx.strokeStyle=leaf;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-24,length*.35,27,length*.67,0,length);ctx.stroke();
   for(let j=1;j<=7;j++){const yy=j*length/8,side=j%2?1:-1,xx=Math.sin(j*.9)*10;ellipse(xx+side*19,yy,26,9,leaf,side===1?-.65:.65);line(xx,yy+4,xx+side*19,yy,leaf,1.5);}
   if(flowers){flower(0,0,24,evc,accent);flower(0,length,18,accent,evc);}
   ctx.restore();
  }
  function rosette(x,y,size){
   for(let j=0;j<8;j++){const a=j*Math.PI/4;ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*size*.33,y+Math.sin(a)*size*.33,size*.55,size*.26,a,0,Math.PI*2);ctx.stroke()}
   dot(x,y,size*.095,evc)
  }
  function corners(rich){
   for(const [x,y,sx,sy] of [[100,100,1,1],[980,100,-1,1],[100,1400,1,-1],[980,1400,-1,-1]]){
    ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);line(0,0,95,0,accent,2);line(0,0,0,95,accent,2);rosette(24,24,22);
    if(rich){vine(35,36,88,-1.04,true);vine(36,35,88,.26,true)}
    ctx.restore();
   }
  }
  function arch(inset,base,high){
   ctx.strokeStyle=accent;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(inset,base);ctx.lineTo(inset,high+170);ctx.bezierCurveTo(inset,high+25,540-130,high+30,540,high);ctx.bezierCurveTo(540+130,high+30,1080-inset,high+25,1080-inset,high+170);ctx.lineTo(1080-inset,base);ctx.stroke();
  }
  function garlands(){
   const hues=ev==='Haldi'?['#e7a521','#e6c34e']:ev==='Mehndi'?['#b6a14c','#dc9960']:ev==='Sangeet'?['#a8739c','#e5aa6d']:ev==='Wedding'?['#c26c43','#e2a536']:['#cf9d52','#d9b676'];
   for(const [x,len] of [[110,165],[188,105],[892,105],[970,165]]){
    line(x,0,x,len,leaf,2);
    for(let y=17;y<len;y+=18)flower(x,y,13,hues[(Math.floor(y/18))%2],accent,7);
    flower(x,len,20,hues[0],accent,9)
   }
  }
  let top=215,bottom=1350,max=860,align='center',left=110;
  switch(L){
   case 'arch':arch(63,1400,42);arch(79,1384,66);line(63,1400,1017,1400,accent);garlands();vine(106,1270,100,.2,true);vine(974,1270,100,-.2,true);top=247;break;
   case 'frame':frame(36,36,1008,1428,5);frame(61,61,958,1378,1.5);corners(true);rosette(540,133,46);rosette(540,1367,34);top=215;break;
   case 'left':line(50,70,50,1430,evc,12);vine(90,80,240,0,true);vine(990,1370,230,Math.PI,true);line(106,1420,980,1420,accent);align='left';left=145;max=815;top=260;break;
   case 'ribbon':rect(0,0,1080,42,evc);rect(0,1458,1080,42,evc);for(let j=0;j<9;j++){flower(115+j*106,90+Math.sin(j*1.5)*18,26,j%2?accent:evc,d.bg);ellipse(145+j*106,126,22,9,leaf,-.5)}line(100,178,980,178,accent);line(100,1320,980,1320,accent);top=222;bottom=1280;break;
   case 'modern':rect(90,100,190,9,evc);line(90,1400,990,1400,accent);align='left';left=90;max=900;top=193;break;
   case 'jali':frame(45,45,990,1410,3);frame(78,78,924,1344,1);
    for(const yy of [105,1395])for(let j=0;j<10;j++){const xx=105+j*96;rosette(xx,yy,26);line(xx-40,yy,xx+40,yy,accent,.8)}
    arch(92,1360,105);top=248;break;
   case 'moon':dot(880,121,60,accent);dot(905,101,55,d.bg);for(let j=0;j<17;j++){const x=80+j*53,y=62+(j*71)%130;dot(x,y,2.5+j%3,accent)}
    vine(93,1250,130,.25,true);vine(987,1250,130,-.25,true);frame(57,212,966,1193,1.5);top=247;break;
   case 'postcard':frame(55,55,970,1390);for(let j=0;j<12;j++){rect(66+j*80,65,34,6,j%2?accent:evc);rect(66+j*80,1429,34,6,j%2?accent:evc)}frame(825,98,125,88,2);rosette(887,142,27);line(96,190,980,190,accent);align='left';left=105;max=870;top=232;break;
   case 'split':rect(0,0,1080,122,evc);rect(0,1450,1080,50,evc);line(90,155,990,155,accent,4);line(90,1400,990,1400,accent);align='left';left=90;max=900;top=198;break;
   case 'note':line(125,135,955,135,accent);line(125,1365,955,1365,accent);vine(110,66,115,-1.2,true);vine(970,1434,115,1.9,true);top=208;break;
   case 'confetti':for(let j=0;j<24;j++){const x=45+(j*97)%990,y=30+(j*41)%147;dot(x,y,4+j%5,j%2?evc:accent);line(x+8,y+11,x+18,y+4,leaf,2);dot(1080-x,1500-y,4+j%5,j%2?accent:evc)}top=208;break;
   case 'panel':rect(25,25,1030,1450,accent);rect(45,45,990,1410,d.bg);frame(74,74,932,1352,2);corners(true);rosette(540,123,32);rosette(540,1377,28);top=205;break;
  }
  // Exact editable draft is divided into a headline, names and remaining message;
  // text measurement, wrapping and fitting are shared by preview and downloadable export.
  const lines=text.split('\n'),heading=lines[0]||'',names=lines[1]||'',body=lines.slice(2).join('\n').trim();
  const textX=align==='left'?left:540;
  ctx.textAlign=align;ctx.textBaseline='top';ctx.fillStyle=d.ink;
  const headingFont=L==='modern'||L==='split'?'Arial':'Georgia',nameFont=L==='modern'||L==='split'?'Arial':'Georgia';
  const bodyFont=L==='modern'||L==='split'?'Arial':'Georgia';
  let plan=null;
  for(let size=40;size>=24;size-=2){
   let hSize=Math.round(size*.82),nSize=Math.round(size*1.8);
   ctx.font='bold '+hSize+'px '+headingFont;const h=wrapText(ctx,heading.toUpperCase(),max);
   ctx.font=(L==='note'?'italic ':'bold ')+nSize+'px '+nameFont;const n=wrapText(ctx,names,max);
   ctx.font=size+'px '+bodyFont;const b=wrapText(ctx,body,max);
   const height=h.length*hSize*1.25+20+n.length*nSize*1.16+37+b.reduce((sum,line)=>sum+(line?size*1.38:size*.73),0);
   if(height<=bottom-top){plan={size,hSize,nSize,h,n,b,height};break;}
  }
  if(!plan){ctx.font='36px Georgia';ctx.textAlign='center';ctx.fillStyle=d.ink;ctx.fillText('Too much wording for this card.',540,670);ctx.font='28px Georgia';ctx.fillText('Please shorten your draft.',540,730);return false}
  let y=top+(bottom-top-plan.height)/2;
  ctx.font='bold '+plan.hSize+'px '+headingFont;ctx.fillStyle=dark?accent:evc;
  for(const t of plan.h){ctx.fillText(t,textX,y);y+=plan.hSize*1.25}
  y+=20;
  ctx.font=(L==='note'?'italic ':'bold ')+plan.nSize+'px '+nameFont;ctx.fillStyle=d.ink;
  for(const t of plan.n){ctx.fillText(t,textX,y);y+=plan.nSize*1.16}
  y+=13;line(align==='left'?left:445,y,align==='left'?left+150:635,y,accent,2);y+=24;
  ctx.fillStyle=d.ink;ctx.font=plan.size+'px '+bodyFont;
  for(const t of plan.b){if(t)ctx.fillText(t,textX,y);y+=t?plan.size*1.38:plan.size*.73}
  return true;
 }
 function drawPreview(){
  const c=$('actual-card');if(!c)return;
  const ok=paintCard(c,draft.value,event(),selected);
  $('download-card').disabled=!ok;
  c.setAttribute('aria-label','Personalised '+designFor(event(),selected).name+' invitation preview');
 }
 $('download-card').addEventListener('click',()=>{
  const issues=exportReviewIssues(warning(),modified,draft.value);
  if(issues.length&&!window.confirm('Review before downloading:\n\n'+issues.join('\n')+'\n\nDownload anyway?')){$('status').textContent='Download cancelled. Review your details first.';return;}
  const c=document.createElement('canvas');c.width=1080;c.height=1500;
  if(!paintCard(c,draft.value,event(),selected)){$('status').textContent='The wording is too long for a readable card. Shorten it and try again.';return;}
  c.toBlob(blob=>{if(!blob){$('status').textContent='Could not create image in this browser.';return;}const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='wedding-invitation-card.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);$('status').textContent='Card image created. Check your downloads.';},'image/png');
 });


 render();
})();

