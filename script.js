(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const el = { welcome:$("welcome"),scene:$("scene"),title:$("scene-title"),text:$("scene-text"),result:$("scene-result"),choices:$("choices"),prompt:$("prompt"),next:$("next"),voice:$("voice"),back:$("back"),auto:$("auto-status"),panel:$("hero-panel") };
  const KEY = "brotherhood.solo.v3";
  const heroes = {
    pyro:{name:"Le pyromancien",image:"pyromancien.png",classe:"Mage pyromancien (classe provisoire)",intro:"Vous traversez la cité, votre canne tordue frappant les pavés. Votre robe sent le brûlé et quelques passants s'écartent, soucieux de leurs affaires inflammables.",remark:"— Par les dieux… Vous sentez le bois brûlé à trois mètres. Êtes-vous venu répondre à mon annonce ou incendier mon auberge ?",companion:"Un vieux mage à la barbe hirsute éclate de rire. Sa robe rapiécée sent la fumée. Il vous salue de sa canne à tête de bélier."},
    dwarf:{name:"Thorstein",image:"thorstein.png",classe:"Nain — classe et équipement à définir",intro:"Vous traversez les rues pavées de la cité, porté par la rumeur d'une expédition qui pourrait changer votre destin.",remark:"— Vous avez l'air de quelqu'un qui sait tenir sa route, même lorsqu'elle devient difficile.",companion:"Un nain répondant au nom de Thorstein se lève et vous adresse un signe de tête."}
  };
  let state=null, history=[], timer=null, token=0, voiceEnabled=false, reacting=false;
  const speechAvailable = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  function clone(x){return JSON.parse(JSON.stringify(x));}
  function persist(savedState=state){try{localStorage.setItem(KEY,JSON.stringify({state:savedState,history}));}catch(_){}}
  function readSave(){
    try{
      const x=JSON.parse(localStorage.getItem(KEY));
      if(!x?.state||!heroes[x.state.hero]||!Array.isArray(x.history))return null;
      const s=x.state;
      // Les anciennes sauvegardes de l'épreuve du vol restent compatibles.
      if(s.scene==="recovery"||(s.profile?.epreuve==="ombres"&&s.profile?.resultat&&!["shadow","betrayal","caught","gameover","gameoverFailed"].includes(s.scene))){
        s.scene=s.profile?.resultat==="echec"?"gameoverFailed":"gameover";
      }
      if(["betrayal","caught","gameover","gameoverFailed"].includes(s.scene)){s.locked=true;x.history=[];}
      return window.STORY[s.scene]?x:null;
    }catch(_){return null;}
  }
  function cancel(){clearTimeout(timer);timer=null;token++;reacting=false;if(speechAvailable)window.speechSynthesis.cancel();el.auto.hidden=true;}
  function speak(text,done){
    if(!voiceEnabled||!speechAvailable)return false;
    try{
      window.speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(text);u.lang="fr-FR";u.rate=.88;u.pitch=.83;
      const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith("fr"));if(voice)u.voice=voice;
      if(done)u.onend=done;
      window.speechSynthesis.speak(u);return true;
    }catch(_){return false;}
  }
  function substitute(s=""){
    const h=heroes[state.hero],c=heroes[state.hero==="pyro"?"dwarf":"pyro"];
    return s.replace(/\[NOM\]|\[CLASSE\]|\[INTRO\]|\[REMARQUE\]|\[COMPAGNON_INTRO\]/g,key=>({
      "[NOM]":state.name,"[CLASSE]":h.classe,"[INTRO]":h.intro,"[REMARQUE]":h.remark,"[COMPAGNON_INTRO]":c.companion
    })[key]);
  }
  function route(id){if(state.hero==="dwarf"){if(id==="queue")return "queueSecond";if(id==="recruitment")return "recruitmentSecond";}return id;}
  function go(id,prior=clone(state)){
    if(state.locked)history=[];else{history.push(prior);history=history.slice(-60);}state.scene=route(id);persist();render();
  }
  function back(){
    if(!state||state.locked)return;
    if(reacting){state=clone(pendingBefore);persist();render();return;}
    if(!history.length){home();return;}
    state=history.pop();persist();render();
  }
  let pendingBefore=null;
  function autoAdvance(result,next,prior,forcedDelay){
    reacting=true;pendingBefore=prior;const myToken=++token;
    el.auto.hidden=false;el.next.hidden=true;
    const words=result.trim().split(/\s+/).length;
    const delay=forcedDelay||Math.max(3000,Math.min(11000,1500+words*220));
    el.auto.style.setProperty("--duration",delay+"ms");
    const bar=el.auto.querySelector("i");
    if(bar){bar.style.animation="none";void bar.offsetWidth;bar.style.animation="";}
    const start=Date.now();
    const finish=()=>{if(myToken!==token)return;go(next,prior);};
    timer=setTimeout(finish,delay);
    if(!forcedDelay&&voiceEnabled&&speechAvailable){
      clearTimeout(timer);
      timer=setTimeout(finish,Math.max(delay,words*550+6000));
      speak(result,()=>{if(myToken!==token)return;clearTimeout(timer);timer=setTimeout(finish,Math.max(700,Math.min(2000,delay-(Date.now()-start))));});
    }
  }
  function roll(){return 1+Math.floor(Math.random()*20);}
  function evaluate(choice){
    if(choice.action==="arm"){
      state.arm=state.arm||{round:0,wins:0};const n=roll(),rival=roll(),bonus=choice.bonus+(state.hero==="dwarf"?2:0);
      const win=n+bonus>=rival;state.arm.round++;if(win)state.arm.wins++;
      const end=state.arm.round>=3,success=state.arm.wins>=2;
      if(end)state.profile.resultat=success?"reussite":"echec";
      return {roll:n,result:"D20 : "+n+" + "+bonus+" = "+(n+bonus)+" contre "+rival+". "+(win?"Vous remportez cette manche !":"Le mercenaire prend l'avantage !")+" ("+state.arm.wins+"/3 manches gagnées.)"+(end?(success?" — Impressionnant, [NOM] !":" — Eh bien, au moins vous avez essayé !"): " La foule réclame la manche suivante."),next:end?"recruitment":"arm"};
    }
    if(choice.action==="chest"){state.profile.resultat=choice.success?"reussite":"echec";return{result:choice.success?"La rune s'illumine : le coffre s'ouvre dans un souffle doré. — Bien joué, [NOM] !":"Une gerbe d'étincelles jaillit du coffre, qui reste fermé. Loïc rit. — Ce n'est pas la bonne rune, mais l'audace compte aussi.",next:"recruitment"};}
    if(choice.action==="shadow"){const n=roll(),score=n+choice.bonus,ok=score>=11;state.profile.resultat=ok?"reussite":"echec";return{roll:n,result:"D20 : "+n+" + "+choice.bonus+" = "+score+". "+(ok?"Vous rapportez la bourse à Loïc sans être remarqué.":"Votre tentative échoue. Le mercenaire vous surprend et récupère sa bourse. Les clients se retournent vers vous, furieux."),next:ok?"betrayal":"caught"};}
    return{result:choice.result,next:choice.next};
  }
  function card(choice,i,key){
    const c=document.createElement("button");c.type="button";c.className="choice-card";c.style.setProperty("--i",i);
    const art=document.createElement("span");art.className="card-art "+choice.image;art.setAttribute("aria-hidden","true");
    if(choice.symbol){const s=document.createElement("span");s.className="card-symbol";s.textContent=choice.symbol;art.append(s);}
    const n=document.createElement("span");n.className="card-title";n.textContent=choice.title;
    const d=document.createElement("span");d.className="card-desc";d.textContent=choice.description;
    c.append(art,n,d);
    c.addEventListener("click",()=>{
      if(reacting||c.disabled)return;
      const prior=clone(state);
      c.classList.add("chosen");Array.from(el.choices.children).forEach(b=>b.disabled=true);
      if(key&&choice.value)state.profile[key]=choice.value;
      const outcome=evaluate(choice);const result=substitute(outcome.result);
      if(choice.action==="shadow"||state.locked){
        // Une tentative de vol engage définitivement cette partie.
        state.locked=true;history=[];el.back.hidden=true;$("restart").hidden=true;
        // La sauvegarde anticipe la transition pour qu'un rechargement ne permette pas de l'annuler.
        persist({...state,scene:outcome.next});
      }
      el.result.replaceChildren();
      if(outcome.roll){const die=document.createElement("span");die.className="die";die.textContent=outcome.roll;die.setAttribute("aria-label","Dé : "+outcome.roll);el.result.append(die);}
      const line=document.createElement("span");line.textContent=result;el.result.append(line);el.result.hidden=false;
      el.prompt.textContent="Votre décision";autoAdvance(result,outcome.next,prior);
    });
    return c;
  }
  function showPortrait(which){
    el.panel.replaceChildren();el.panel.hidden=!which;if(!which)return;
    const hero=which==="hero"?state.hero:(state.hero==="pyro"?"dwarf":"pyro"),h=heroes[hero];
    const img=document.createElement("img");img.src="assets/characters/"+h.image;img.alt=h.name;
    const box=document.createElement("div");const title=document.createElement("h3");title.textContent=which==="hero"?state.name:h.name;
    const desc=document.createElement("p");desc.textContent=h.classe;
    box.append(title,desc);el.panel.append(img,box);
  }
  function render(){
    cancel();const s=window.STORY[state.scene];if(!s){home();return;}
    el.welcome.hidden=true;el.scene.hidden=false;
    el.back.hidden=!!state.locked;$("restart").hidden=!!state.locked;
    $("game").dataset.background=s.background||"tavern";$("game").dataset.scene=state.scene==="caught"?"betrayal":state.scene;$("game").classList.toggle("gameover",!!s.gameover);
    el.title.textContent=s.title;el.text.textContent=substitute(s.text);el.result.hidden=true;el.result.replaceChildren();
    el.prompt.textContent=s.prompt||"";showPortrait(s.portrait);
    if(state.scene==="arm"){const r=state.arm||{round:0,wins:0};el.prompt.textContent="Manche "+(r.round+1)+"/3 · "+r.wins+" gagnée(s)";}
    el.choices.replaceChildren(...s.choices.map((ch,i)=>card(ch,i,s.profileKey)));
    el.next.hidden=!!s.choices.length||!!s.auto||(!s.next&&!s.end);
    el.next.textContent=s.button||(s.end?"Retour à l'accueil":"Suite →");
    el.scene.classList.remove("enter");void el.scene.offsetWidth;el.scene.classList.add("enter");
    el.title.focus({preventScroll:true});window.scrollTo(0,0);
    if(s.auto){autoAdvance(substitute(s.text),s.next,clone(state),s.auto);speak(substitute(s.text));}
    else speak(substitute(s.text));
  }
  function home(){if(state?.locked)return;if(state&&reacting){state=clone(pendingBefore);persist();}cancel();el.scene.hidden=true;el.welcome.hidden=false;$("game").dataset.background="tavern";$("game").classList.remove("gameover");$("resume").hidden=!readSave();}
  $("new-game").addEventListener("submit",e=>{
    e.preventDefault();const name=$("hero-name").value.trim();if(!name)return;
    const hero=document.querySelector('input[name="hero"]:checked').value;
    state={name,hero,scene:"profile",profile:{},arm:null};history=[];persist();render();
  });
  $("hero-name").addEventListener("input",()=>{if($("hero-name").value.trim().toLowerCase()==="thorstein")document.querySelector('input[name="hero"][value="dwarf"]').checked=true;});
  $("resume").addEventListener("click",()=>{const save=readSave();if(save){state=save.state;history=save.history;persist();render();}});
  $("restart").addEventListener("click",home);el.back.addEventListener("click",back);
  el.next.addEventListener("click",()=>{
    if(!state||reacting)return;
    const s=window.STORY[state.scene];
    if(s.retry){state={name:state.name,hero:state.hero,scene:"profile",profile:{},arm:null};history=[];persist();render();}
    else if(s.end)home();
    else if(s.next)go(s.next);
  });
  el.voice.addEventListener("click",()=>{voiceEnabled=!voiceEnabled;el.voice.setAttribute("aria-pressed",String(voiceEnabled));el.voice.textContent=voiceEnabled?"🔊 Narration":"🔇 Narration";if(!voiceEnabled&&speechAvailable)window.speechSynthesis.cancel();else if(!el.scene.hidden&&!reacting)speak(el.text.textContent);});
  if(!speechAvailable){el.voice.disabled=true;el.voice.textContent="Narration indisponible";}
  window.addEventListener("pagehide",()=>{if(speechAvailable)window.speechSynthesis.cancel();});
  window.getAdventurerProfile=()=>state?clone(state.profile):{};
  $("resume").hidden=!readSave();
})();
