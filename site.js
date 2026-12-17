const services = {
 personal: ['Personal Training','training','Achieve real results with <strong>1:1 coaching in a premium gym.</strong> Your personalised plan includes expert guidance, physiotherapy support and progress tracking, all designed around your goals.','Reach your fitness goals with 1:1 training','Start with a movement assessment and a conversation about your routine. Your trainer will plan each session around your goals, whether you want to build muscle, improve stamina or return to exercise after a break.','Learn the squat, hinge, push and pull with your coach beside you. We record your sets and repetitions and adjust the load as your technique improves.'],
 physio: ['Physiotherapy','clinic','Recover faster, move better and train safely with <strong>integrated physiotherapy support.</strong> We offer manual therapy, sports rehabilitation and mobility work tailored to your needs.','Move better with expert physiotherapy','Whether you are managing an injury, recovering from surgery or finding it difficult to move comfortably, our physiotherapy team will assess your movement and discuss your priorities.','Your plan may include hands-on treatment, guided exercises and a gradual return to strength training. Your physiotherapist will show you what to practise at home between appointments.'],
 online: ['Online Fat Loss Coaching','online','Flexible coaching that fits your schedule wherever you are. Get <strong>custom workouts, nutrition plans and ongoing support</strong> from your coach, at home or in the gym.','Flexible coaching across India','Our 12-week programme combines strength training, regular check-ins and practical nutrition advice. Train at home or at your local gym, with workouts designed for the equipment you have.','Keep familiar meals such as dal, rice, sabzi and curd on the menu. Your coach helps you plan portions and protein sources around your preferences, work hours and travel.']
};
const names=Object.keys(services);
const link=(id,label='Learn More',cls='cta')=>`<a class="${cls}" href="#${id}">${label}</a>`;
const banner=(title,sub)=>`<div class="banner"><div class="wrap"><h1>${title}</h1><p>${sub}</p></div></div>`;
const consult=()=>`<section class="dark center"><div class="wrap narrow"><h2><em>Transform your fitness journey</em><br>Book a free 1:1 consultation</h2><p>Talk through your goals, your schedule and the kind of support you need. We’ll help you choose a starting point.</p>${link('consultation','Book a free consultation')}</div></section>`;
const gallery=(more=true)=>`<section class="dark center"><div class="wrap"><h2><em>Real people.</em> Real results.</h2><div class="gallery">${[10,12,10,8].map((weeks,i)=>`<button aria-label="Enlarge ${weeks}-week progress photo ${i+1}"><img loading="lazy" src="assets/result${i+1}.png" alt="Before and after ${weeks} weeks of coaching"></button>`).join('')}</div>${more?link('stories','See More','outline'):''}</div></section>`;
const reviews=(more=true)=>`<section class="center"><div class="wrap"><h2>Hear it from <em>our clients</em></h2><div class="columns reviews">${[
 ['Aditi','I used to walk straight past the weights. My coach helped me practise with an empty bar first. Now I look forward to my strength sessions.'],
 ['Karthik','My shifts change every week. Having shorter home workouts for late days helped me stay consistent.'],
 ['Neha','My physio and trainer worked together on my return to badminton. We built up from simple footwork to a full game.']
].map(([name,quote])=>`<article><p>“${quote}”</p><h3>${name}</h3></article>`).join('')}</div>${more?link('stories','Read More Stories'):''}</div></section>`;
function service(id,full=false){
 const [name,photo,,headline,copy,extra]=services[id];
 const img=`<img loading="lazy" src="assets/${photo}.jpg" alt="${name} at Fit Pound">`;
 const reverse=id==='online'&&!full;
 return `<section class="${reverse?'dark':''}"><div class="wrap split">${reverse?img:''}<div><h2><em>${name}</em> in ${id==='online'?'India':'Bengaluru'}</h2><strong>${headline}</strong><p>${copy}</p>${full?`<p>${extra}</p><p><strong>₹${gym.fees[id].toLocaleString('en-IN')} ${id==='online'?'for 12 weeks':'per session'}</strong></p>${link('consultation/'+id,'Book a free consultation')}`:link(id)}</div>${reverse?'':img}</div></section>`
}
function home(){
 const titles=['<em>Personal</em> Training<br>in Bengaluru','Physiotherapy<br>in Bengaluru','<em>Online</em><br>Coaching'];
 return `<div class="hero"><div class="wrap"><h1>Personal Training in Bengaluru</h1><p class="lead">Reach your fitness goals faster with expert coaching,<br> personalised programmes and a supportive, results-driven environment.</p><div class="cards">${names.map((id,i)=>`<article><h2>${titles[i]}</h2><p>${services[id][2]}</p>${link(id,'Learn More','outline')}</article>`).join('')}</div></div></div>`+gallery()+['personal','online','physio'].map(id=>service(id)).join('')+reviews()+consult()+`<section class="center"><div class="wrap narrow"><h2>Our <em>Mission</em></h2><p>We help people build strength and confidence through coaching that fits everyday life, from your first gym session to your return to sport.</p>${link('about','Meet the team')}</div></section>`
}
function locations(){
 return `<section class="center"><div class="wrap"><h2>Our <em>Bengaluru studios</em></h2><p>${gym.hours}</p><div class="columns">${gym.locations.map(address=>`<article><h3>${address.split(',')[1]}</h3><p>${address}</p><a class="cta" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address+', India')}">View on map ↗</a></article>`).join('')}</div></div></section>`
}
const articles=[
 ['Why strong glutes matter beyond aesthetics','Think about standing up from a low chair, climbing stairs or accelerating on a cricket pitch. Your glutes help extend your hips and steady your pelvis during each of these movements.','Start with a controlled sit-to-stand from a stable chair. Keep both feet planted and lower yourself slowly. Once the movement feels comfortable, try a low step-up with a railing for balance.'],
 ['How to add protein to an Indian breakfast','An idli or dosa breakfast can include a generous bowl of dal-rich sambar and a portion of curd. If you prefer poha, try adding sprouts or serving it with eggs.','For mornings when time is tight, prepare moong dal chilla batter the previous evening. Add paneer or tofu to the filling and pair it with your favourite chutney.'],
 ['A strength routine for busy weeks','Pick two days with a break between them. Begin each session with a short walk and a few easy repetitions of the movements you plan to practise.','Try chair squats, wall push-ups and resistance-band rows. Start with one comfortable set of each. Record how you feel and add repetitions gradually before increasing resistance.']
];
function form(selected){
 return `<section><div class="wrap narrow"><h2>Let’s <em>chat</em></h2><p>Prepare your enquiry below, then choose a recipient and send it on WhatsApp. Your booking is confirmed only after the team replies.</p>
 <form><label>Full name<input required name="client" autocomplete="name" maxlength="80" pattern=".*\\S.*"></label>
 <label>Mobile number (+91)<input type="tel" name="mobile" autocomplete="tel-national" required pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" placeholder="10-digit mobile number"></label>
 <label>Email (optional)<input type="email" name="email" autocomplete="email"></label>
 <label>Interested in<select name="service"><option>General enquiry</option>${names.map(id=>`<option ${selected===id?'selected':''}>${services[id][0]}</option>`).join('')}</select></label>
 <label>Tell us about your goals<textarea rows="4" name="goals" maxlength="800"></textarea></label>
 <button class="cta">Prepare WhatsApp message</button></form>
 <div id="preview" hidden><p id="draft"></p><a id="share" target="_blank" rel="noopener" class="cta">Open WhatsApp ↗</a></div></div></section>`
}
const pages={
 home,about:()=>banner('About Fit Pound','Meet the team behind your training.')+`<section><div class="wrap split"><img src="assets/team.jpg" alt="Fit Pound coaching team"><div><h2>One team. <em>Your goals.</em></h2><p>Our strength coaches guide your sessions and track your progress. Our physiotherapists help you work through movement limitations and return to training.</p><p>Our online coaches adapt your programme to your schedule, food preferences and available equipment. We review your progress together and adjust your plan as your needs change.</p>${link('consultation','Talk to a coach')}</div></div></section>`+locations()+consult(),
 locations:()=>banner('Locations','Find a Fit Pound studio in Bengaluru.')+locations()+consult(),
 stories:()=>banner('Success Stories','Progress from the gym and beyond.')+gallery(false)+reviews(false)+consult(),
 blog:()=>banner('Blog','Fitness, lifestyle and nutrition.')+`<section><div class="wrap narrow">${articles.map(([title,a,b],i)=>`<details ${i?'':'open'}><summary>${title}</summary><p>${a}</p><p>${b}</p></details>`).join('')}</div></section>`+consult(),
 contact:()=>banner('Contact','Have a question about training? Get in touch.')+form()+locations(),
 consultation:id=>banner('Free Consultation','Tell us what you’d like to achieve in your first 1:1 session.')+form(id)
};
for(const id of names)pages[id]=()=>banner(services[id][0],services[id][3])+service(id,true)+consult();
const nav=document.querySelector('nav'),toggle=document.querySelector('#toggle'),main=document.querySelector('main'),modal=document.querySelector('dialog');
function expand(el,on){el.classList.toggle('open',on);(el===nav?toggle:el.querySelector('button')).setAttribute('aria-expanded',on)}
function closeMenus(){document.querySelectorAll('.drop').forEach(d=>expand(d,false));expand(nav,false)}
toggle.onclick=()=>nav.classList.contains('open')?closeMenus():expand(nav,true);
document.addEventListener('click',e=>{
 const trigger=e.target.closest('.drop>button');
 if(trigger){const d=trigger.parentElement;document.querySelectorAll('.drop').forEach(el=>expand(el,el===d&&!el.classList.contains('open')))}
 else if(!toggle.contains(e.target))closeMenus();
 const photo=e.target.closest('.gallery button')?.querySelector('img');
 if(photo){modal.querySelector('img').src=photo.src;modal.showModal()}
 if(e.target===modal)modal.close();
 if(e.target.closest('a')?.hash===location.hash && location.hash)window.scrollTo(0,0);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
function render(){
 const [route,id]=location.hash.slice(1).split('/');
 const page=Object.hasOwn(pages,route)?route:'home';
 main.innerHTML=pages[page](id);
 document.title=main.querySelector('h1').textContent+' | Fit Pound India';
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page));
 if(page==='physio')main.querySelector('.banner').style.backgroundImage='linear-gradient(#0006,#0009),url(assets/physiotherapy.jpg)';
 const f=main.querySelector('form');
 if(f){
 const preview=document.querySelector('#preview');
 f.oninput=()=>preview.hidden=true;
 f.onsubmit=e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(f));
 const msg=[`Hello Fit Pound, I’m ${data.client.trim()}. I’d like to ${page==='consultation'?'book a free consultation':'get in touch'}.`,data.service,'+91 '+data.mobile,data.email,data.goals].filter(Boolean).join('\n');
 document.querySelector('#draft').textContent=msg;
 document.querySelector('#share').href='https://wa.me/'+gym.whatsapp+'?text='+encodeURIComponent(msg);
 preview.hidden=false;preview.scrollIntoView({block:'center'});
 }}
 closeMenus();window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);render();
