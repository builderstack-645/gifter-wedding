
'use strict';
(() => {
 const form=document.getElementById('word-form'),field=id=>document.getElementById(id),draft=field('draft'),copy=field('copy'),status=field('status');
 const templates={
 'Save the Date': ['Save our date! We would love to celebrate with you.','Kindly reserve the date for our forthcoming wedding.','Mark your calendars! The big day is coming.'],
 'Haldi':['Join us for a joyful Haldi filled with warmth and laughter.','Together with our families, we invite you to our Haldi celebration.','Come ready for sunshine, smiles and a little turmeric!'],
 'Mehndi':['Join us for an evening of henna, music and wonderful memories.','We request the pleasure of your company at our Mehndi celebration.','Bring your hands and your festive spirit; it’s Mehndi time!'],
 'Sangeet':['Celebrate with us over music, dance and good company.','Together with our families, we invite you to our Sangeet celebration.','Get your dancing shoes ready; it’s Sangeet night!'],
 'Wedding':['Together with our families, we would love you to join us at our wedding.','Together with our families, we request the honour of your presence at our wedding.','Our next chapter begins, and we would love you there!'],
 'Reception':['Please join us for a reception celebrating our marriage.','We request the pleasure of your company at our wedding reception.','The celebrations continue! Join us for our reception.']};
 const val=(id,placeholder)=>field(id).value.trim()||placeholder;
 form.addEventListener('submit',ev=>{ev.preventDefault();let event=field('occasion').value,tone=['Warm','Formal','Playful'].indexOf(field('tone').value);if(!templates[event]||tone<0){status.textContent='Choose an occasion and tone.';return;}let parts=[event,val('names','[Couple’s names]'),'',templates[event][tone],'','Date: '+val('date','[Date]')];if(event!=='Save the Date'||field('time').value.trim())parts.push('Time: '+val('time','[Time]'));parts.push((event==='Save the Date'?'City: ':'Venue: ')+val('venue','[Venue or city]'));if(event==='Save the Date')parts.push('Formal invitation to follow.');if(field('rsvp').value.trim())parts.push(field('rsvp').value.trim());draft.value=parts.join('\n');copy.disabled=false;status.textContent='Draft generated. Review the details before sharing.';});
 form.addEventListener('reset',()=>{draft.value='Choose Generate wording to create your draft.';copy.disabled=true;status.textContent='Form reset.';});
 copy.addEventListener('click',async()=>{try{if(!navigator.clipboard)throw Error('clipboard unavailable');await navigator.clipboard.writeText(draft.value);status.textContent='Draft copied.';}catch{draft.focus();draft.select();status.textContent='Text selected. Use your device’s copy command.';}});
})();

