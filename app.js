window.WH={"api": "https://app.plumbhomeservices.com/api/site-leads", "site": "minneapoliswaterheater.com", "zipHint":"55409","page_city": "Minneapolis", "title": "Get your instant price"};

(function(){
  var STEPS=[
    {key:"contact",title:"Where should we send your price?",hint:"Your price shows on screen in about a minute. One plumber, one price. No call center."},
    {key:"type",title:"What kind of water heater is it?",hint:"Not sure is fine. Most homes here have a tank in the basement.",
     opts:[["tank","Tank","The classic big cylinder"],["tankless","Tankless","Small box on the wall"],["unsure","Not sure",""]]},
    {key:"fuel",title:"How is it powered?",hint:"Gas units have a pipe going up into the chimney or out the wall.",
     opts:[["gas","Natural gas",""],["electric","Electric",""],["propane","Propane",""],["unsure","Not sure",""]]},
    {key:"size",title:"About how big is it?",hint:"The size is on the label. A guess is fine.",
     opts:[["40","30 to 40 gallons","1 to 2 bathrooms"],["50","50 gallons","2 to 3 bathrooms"],["75","75 gallons or more","Bigger homes"],["unsure","Not sure",""]]},
    {key:"condition",title:"What's going on with it?",hint:"This tells the plumber how fast to move.",
     opts:[["no_hot_water","No hot water","Need it fixed fast"],["leaking","It's leaking",""],["old","Working, but old","Planning ahead"],["other","Something else",""]]}
  ];
  function el(tag,attrs,html){var e=document.createElement(tag);for(var k in (attrs||{}))e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
  function esc(s){return String(s||'').replace(/[<>&"]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]})}
  function utm(){var o={},p=new URLSearchParams(location.search);["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid"].forEach(function(k){if(p.get(k))o[k]=p.get(k)});return Object.keys(o).length?o:null}
  function mount(root){
    var state={i:0,a:{},c:{zip:'',name:'',phone:'',email:'',sms:true,website:''}};
    root.innerHTML='';
    var head=el('div',{'class':'quiz-head'},'<div class="quiz-title">'+(window.WH.title||'Get your instant price')+'</div><div class="quiz-step"></div>');
    var bar=el('div',{'class':'bar'},'<span></span>');
    var body=el('div',{'class':'q'});
    var photo=el('div',{'class':'quiz-photo'},'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1769e0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg><span>Easier? <a href="sms:+16513649266">Text a photo of the label</a> to (651) 364-9266.</span>');
    root.appendChild(head);root.appendChild(bar);root.appendChild(body);root.appendChild(photo);
    function render(){
      var s=STEPS[state.i];
      head.querySelector('.quiz-step').textContent='Step '+(state.i+1)+' of '+STEPS.length;
      bar.firstChild.style.width=((state.i+1)/STEPS.length*100)+'%';
      body.innerHTML='<h3>'+s.title+'</h3><div class="hint">'+s.hint+'</div>';
      if(s.opts){
        var g=el('div',{'class':'opts'});
        s.opts.forEach(function(o){
          var b=el('button',{type:'button','class':'opt'+(state.a[s.key]===o[0]?' sel':'')},o[1]+(o[2]?'<small>'+o[2]+'</small>':''));
          b.onclick=function(){state.a[s.key]=o[0];if(state.i===STEPS.length-1){submit()}else{state.i++;render()}root.scrollIntoView({block:'nearest'})};
          g.appendChild(b)});
        body.appendChild(g);
      } else {
        var c=state.c,f=el('form',{novalidate:''});
        f.innerHTML='<div class="two"><div class="field"><label for="wh-name">First name</label><input id="wh-name" autocomplete="given-name" value="'+esc(c.name)+'"></div>'+
          '<div class="field"><label for="wh-zip">ZIP code</label><input id="wh-zip" inputmode="numeric" autocomplete="postal-code" maxlength="10" placeholder="'+(window.WH.zipHint||'')+'" value="'+esc(c.zip)+'"></div></div>'+
          '<div class="field"><label for="wh-phone">Mobile phone</label><input id="wh-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(612) 555-0123" value="'+esc(c.phone)+'"></div>'+
          '<div class="field"><label for="wh-email">Email <span style="font-weight:400;color:#5b6b7d">(optional)</span></label><input id="wh-email" type="email" autocomplete="email" value="'+esc(c.email)+'"></div>'+
          '<div class="hp" aria-hidden="true"><label>Website<input id="wh-website" tabindex="-1" autocomplete="off"></label></div>'+
          '<label class="consent"><input type="checkbox" id="wh-sms"'+(c.sms?' checked':'')+'><span>Text me about my quote. Msg and data rates may apply. Reply STOP to opt out. See our <a href="/privacy">privacy page</a>.</span></label>'+
          '<button class="btn btn-hot" type="submit" style="width:100%">Continue <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button><div class="err" role="alert"></div>';
        f.onsubmit=function(ev){ev.preventDefault();saveContact(f)};
        body.appendChild(f);
      }
      var nav=el('div',{'class':'quiz-nav'});
      if(state.i>0){var bk=el('button',{type:'button','class':'back'},'&larr; Back');bk.onclick=function(){state.i--;render()};nav.appendChild(bk)}
      body.appendChild(nav);
    }
    function saveContact(f){
      var err=f.querySelector('.err');err.textContent='';
      var zip=f.querySelector('#wh-zip').value.trim(),name=f.querySelector('#wh-name').value.trim(),
          phone=f.querySelector('#wh-phone').value.trim(),email=f.querySelector('#wh-email').value.trim();
      if(!name){err.textContent='Please enter your first name.';return}
      if(!/^\d{5}(-?\d{4})?$/.test(zip)){err.textContent='Please enter a 5-digit ZIP code.';return}
      var digits=phone.replace(/\D/g,'');if(digits.length===11&&digits[0]==='1')digits=digits.slice(1);
      if(!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)){err.textContent='Please enter a 10-digit mobile number.';return}
      if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='That email doesn\'t look right. You can also leave it blank.';return}
      state.c={zip:zip,name:name,phone:digits,email:email,sms:f.querySelector('#wh-sms').checked,website:f.querySelector('#wh-website').value};
      state.i++;render();root.scrollIntoView({block:'nearest'});
    }
    function submit(){
      var a=state.a,c=state.c,size=a.size&&a.size!=='unsure'?Number(a.size):null;
      var payload={site:window.WH.site,service:'water_heater',zip:c.zip,name:c.name,phone:c.phone,email:c.email||null,
        smsConsent:c.sms,website:c.website,
        answers:{type:a.type,fuel:a.fuel,sizeGal:size,size:a.size,condition:a.condition},
        page:location.href.split('#')[0],utm:utm()};
      head.querySelector('.quiz-step').textContent='Getting your price';
      body.innerHTML='<h3>Getting your price...</h3><div class="hint">This takes a few seconds.</div>';
      fetch(window.WH.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
        .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j}})})
        .then(function(res){
          if(!res.ok||!res.j||res.j.ok===false){throw new Error((res.j&&res.j.error)||'failed')}
          done(c.name,res.j.estimate,res.j.plumbUrl);
        })
        .catch(function(e){
          body.innerHTML='<h3>Something went wrong on our end.</h3><div class="hint">Text us at <a href="sms:+16513649266">(651) 364-9266</a> and we\'ll get you a price right away.</div>';
          var again=el('button',{type:'button','class':'btn btn-hot',style:'width:100%'},'Try again');again.onclick=submit;body.appendChild(again);
          var nav=el('div',{'class':'quiz-nav'}),bk=el('button',{type:'button','class':'back'},'&larr; Back');bk.onclick=function(){render()};nav.appendChild(bk);body.appendChild(nav);
        });
    }
    function done(name,est,plumbUrl){
      head.querySelector('.quiz-step').textContent='Done';bar.firstChild.style.width='100%';photo.style.display='none';
      var price=est&&est.label?est.label:null;
      var html='<div class="result"><div class="tag">Your price</div><h3>Thanks, '+esc(name)+'.</h3>'+
        (price?'<p style="margin:0">Your estimated installed price</p><div class="price">'+esc(price)+'</div>'+
          '<p>Includes the water heater, installation, the city permit and haul-away of the old one. The range covers venting and code parts your setup may need.</p>'
         :'<p>Your price needs one more look. A photo of the label is the fastest way.</p>');
      if(plumbUrl){
        html+='<a class="btn btn-hot" style="width:100%" href="'+esc(plumbUrl)+'">Add a photo and get your confirmed price</a>'+
          '<p style="font-size:.9em;color:#5b6b7d;margin-top:.6em">Opens Plumb in your browser. Nothing to download. Snap the label on your tank and local pros send their real price.</p>'+
          '<p style="font-size:.9em;margin:0"><a href="sms:+16513649266">Or text a photo to (651) 364-9266</a></p>';
      } else {
        html+='<p><b>What happens next:</b> we text you from (651) 364-9266 to confirm a couple of details, usually a photo of the label. Then you get the confirmed price and pick a time.</p>'+
          '<a class="btn btn-line" href="sms:+16513649266">Text us a photo now</a>';
      }
      body.innerHTML=html+'</div>';
      var mc=document.querySelector('.mobile-cta');if(mc)mc.style.display='none'; // it would cover the main button on a phone
      root.style.scrollMarginTop='90px';root.scrollIntoView({block:'start'});
      try{if(window.gtag)gtag('event','generate_lead')}catch(e){}
    }
    render();
  }
  document.querySelectorAll('[data-quiz]').forEach(mount);
  var mb=document.querySelector('.menu-btn');if(mb)mb.onclick=function(){document.querySelector('nav.main').classList.toggle('open')};
})();
