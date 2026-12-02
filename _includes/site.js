(function(){
  var d=document,root=d.documentElement,ac;
  function each(l,f){[].forEach.call(l,f)}
  function tick(f){
    try{
      ac=ac||new(window.AudioContext||window.webkitAudioContext)();
      if(ac.state=="suspended")ac.resume();
      var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
      o.type="sine";
      o.frequency.setValueAtTime(f,t);
      o.frequency.exponentialRampToValueAtTime(f*1.5,t+.07);
      g.gain.setValueAtTime(.0001,t);
      g.gain.exponentialRampToValueAtTime(.05,t+.008);
      g.gain.exponentialRampToValueAtTime(.0001,t+.16);
      o.connect(g);g.connect(ac.destination);
      o.start(t);o.stop(t+.18);
    }catch(e){}
  }
  /* the address is assembled here so the host does not inject its e-mail decoding script on every page */
  each(d.querySelectorAll("[data-m]"),function(x){x.href="mailto:"+x.dataset.m+"@rnikhil"+".com"});
  /* sidebar index: mark the section being read */
  var links=d.querySelectorAll(".toc a");
  if(links.length){
    var heads=[],busy;
    each(links,function(a){var h=d.getElementById(decodeURIComponent(a.hash.slice(1)));if(h)heads.push([h,a])});
    function mark(){
      busy=0;
      var on=null,end=innerHeight+scrollY>=root.scrollHeight-2;
      heads.forEach(function(x){if(end||x[0].getBoundingClientRect().top<=140)on=x[1]});
      each(links,function(a){a.classList.toggle("on",a==on);if(a==on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
    }
    addEventListener("scroll",function(){if(!busy)busy=requestAnimationFrame(mark)},{passive:true});
    mark();
  }
  /* thoughts: Read more and threads open by growing the card on the page-change curve; the rows below follow */
  var cards=d.querySelectorAll(".tt-card");
  if(cards.length){
    var still=matchMedia("(prefers-reduced-motion: reduce)");
    /* links to X open in a new tab on computers; on phones they open in place, which is the tap iOS and Android
       hand to the X app when it is installed (otherwise x.com loads in the browser) */
    if(matchMedia("(hover: none) and (pointer: coarse)").matches)each(d.querySelectorAll('.tt-card a[target="_blank"]'),function(a){a.removeAttribute("target")});
    /* a single post shows Read more only when its text is taller than the 8 lines the card allows */
    /* (a thread always has its button; it only gets the fade when its first post is that long) */
    function measure(){each(cards,function(c){
      if(c.classList.contains("is-open"))return;
      var bd=c.querySelector(".tt-bd"),long=bd.scrollHeight>bd.clientHeight+2;
      c.classList.toggle("is-clamped",long);
      if(!c.classList.contains("is-thread"))c.querySelector(".tt-more").hidden=!long;
    })}
    measure();
    if(d.fonts&&d.fonts.ready)d.fonts.ready.then(measure);
    /* a width change ends any running open or close at once, then the cards are measured again */
    addEventListener("resize",function(){
      each(cards,function(c){c.getAnimations({subtree:true}).forEach(function(a){a.finish()})});
      clearTimeout(measure.t);measure.t=setTimeout(measure,150);
    });
    d.addEventListener("click",function(e){
      var b=e.target.closest&&e.target.closest(".tt-more");
      if(!b)return;
      var c=b.closest(".tt-card"),bd=c.querySelector(".tt-bd"),label=b.querySelector("span");
      /* the button holds the state: during a close the card keeps is-open until the height has shrunk */
      var open=b.getAttribute("aria-expanded")!=="true",thread=c.classList.contains("is-thread");
      /* read the height on screen before stopping a running animation, so a reversal starts from there */
      var from=bd.offsetHeight;
      c.getAnimations({subtree:true}).forEach(function(a){a.cancel()});
      c.classList.toggle("is-open",open);
      var to=bd.offsetHeight;
      b.setAttribute("aria-expanded",open);
      label.textContent=thread?(open?"Collapse":"Thread · "+b.dataset.n):(open?"Show less":"Read more");
      if(still.matches){if(!open)measure();return}
      /* while closing, the open layout stays in place until the height has shrunk */
      if(!open)c.classList.add("is-open");
      var a=bd.animate([{height:from+"px"},{height:to+"px"}],{duration:open?520:380,easing:open?"cubic-bezier(.76,0,.24,1)":"cubic-bezier(.23,1,.32,1)"});
      if(thread){
        var rest=[].slice.call(c.querySelectorAll(".tt-p")).slice(1);
        rest.forEach(function(p,i){
          if(open)p.animate([{opacity:0,transform:"translateY(8px)",filter:"blur(2px)"},{opacity:1,transform:"none",filter:"none"}],{duration:520,delay:120+i*70,easing:"cubic-bezier(.23,1,.32,1)",fill:"backwards"});
          else p.animate([{opacity:1},{opacity:0}],{duration:160,easing:"ease-out",fill:"forwards"});
        });
      }
      /* after a close: drop the faded posts' animations and measure again (the width may have changed while open);
         after an open the posts keep rising on their own delays */
      a.onfinish=function(){
        if(open)return;
        c.classList.remove("is-open");
        c.getAnimations({subtree:true}).forEach(function(x){if(x!==a)x.cancel()});
        measure();
      };
    });
  }
  d.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("button");
    if(!b)return;
    if(b.dataset.t){
      root.dataset.theme=b.dataset.t;
      try{localStorage.theme=b.dataset.t}catch(e){}
      tick(b.dataset.t=="dark"?440:660);
      /* the pressed button hides itself; keep keyboard focus on the one that replaces it */
      if(d.activeElement==b)each(b.parentNode.querySelectorAll("button[data-t]"),function(o){if(o!=b)o.focus()});
    }
  });
})();
