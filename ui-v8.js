/* Social Quiz UI 8.0 — single-source homepage interaction wiring */
(()=> {
  const replaceAndBind=(selector,bind)=>{
    document.querySelectorAll(selector).forEach(old=>{
      const fresh=old.cloneNode(true);
      old.replaceWith(fresh);
      bind(fresh);
    });
  };
  replaceAndBind(".topnav [data-scroll], .mobile-nav [data-scroll]",b=>{
    b.addEventListener("click",()=>{
      const target=document.getElementById(b.dataset.scroll);
      if(target) target.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
      document.querySelectorAll("[data-scroll]").forEach(x=>x.removeAttribute("aria-current"));
      document.querySelectorAll('[data-scroll="'+b.dataset.scroll+'"]').forEach(x=>x.setAttribute("aria-current","true"));
    });
  });
  replaceAndBind(".subject[data-id]",b=>{
    b.addEventListener("click",()=>{
      if(typeof startQuiz==="function") startQuiz("image",b.dataset.id);
      document.getElementById("workspace")?.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
  replaceAndBind(".image-mode-card[data-mode]",b=>{
    b.addEventListener("click",()=>{
      if(typeof subjectSelect==="function") subjectSelect();
      document.getElementById("workspace")?.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
  const home=document.getElementById("home");
  if(home){
    home.setAttribute("aria-label","Social Quiz ホーム");
    document.querySelectorAll(".section-head[id]").forEach(s=>s.setAttribute("tabindex","-1"));
  }
  const footer=document.querySelector("footer .footer-brand");
  if(footer) footer.textContent="◈　Social Quiz";
  const back=document.getElementById("goHome");
  if(back){
    back.addEventListener("click",()=>{
      document.getElementById("home")?.scrollIntoView({behavior:"smooth",block:"start"});
    });
  }
  const observer=new MutationObserver(()=>{
    const ws=document.getElementById("workspace");
    if(ws?.classList.contains("active")){
      const heading=document.getElementById("workHeading");
      if(heading) ws.setAttribute("aria-label",heading.textContent+" ワークスペース");
    }
  });
  const ws=document.getElementById("workspace");
  if(ws) observer.observe(ws,{attributes:true,attributeFilter:["class"],childList:true,subtree:true});
})();
