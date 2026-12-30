
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const el = { welcome: $("welcome"), scene: $("scene"), title: $("scene-title"), text: $("scene-text"), result: $("scene-result"), choices: $("choices"), prompt: $("prompt"), next: $("next"), voice: $("voice") };
  let sceneId = "", nextId = null, voiceEnabled = false;
  const speechAvailable = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  function speak(text) {
    if (!speechAvailable || !voiceEnabled) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = .88;
    const voice = window.speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith("fr"));
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }
  function stopSpeech() { if (speechAvailable) window.speechSynthesis.cancel(); }
  function makeCard(choice, index) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "choice-card";
    card.style.setProperty("--i", index);
    const art = document.createElement("span");
    art.className = "card-art " + choice.image;
    art.setAttribute("aria-hidden", "true");
    const symbol = document.createElement("span");
    symbol.className = "card-symbol";
    symbol.textContent = choice.symbol;
    art.append(symbol);
    const name = document.createElement("span");
    name.className = "card-title";
    name.textContent = choice.title;
    const desc = document.createElement("span");
    desc.className = "card-desc";
    desc.textContent = choice.description;
    card.append(art, name, desc);
    card.addEventListener("click", () => {
      if (el.choices.querySelector(".chosen")) return;
      card.classList.add("chosen");
      Array.from(el.choices.children).forEach(button => button.disabled = true);
      el.result.textContent = choice.result;
      el.result.hidden = false;
      el.prompt.textContent = "Votre décision";
      nextId = choice.next;
      el.next.hidden = false;
      speak(choice.result);
      el.next.focus({preventScroll: true});
    });
    return card;
  }
  function render(id) {
    if (id === "queue" && $("perspective").value === "2") id = "queueSecond";
    const data = window.STORY[id];
    if (!data) return;
    sceneId = id;
    nextId = data.next || null;
    el.welcome.hidden = true;
    el.scene.hidden = false;
    el.title.textContent = data.title;
    el.text.textContent = data.text;
    el.result.hidden = true;
    el.result.textContent = "";
    el.prompt.textContent = data.prompt;
    el.choices.replaceChildren(...data.choices.map(makeCard));
    el.next.hidden = !!data.choices.length || (!nextId && !data.end);
    el.next.textContent = data.end ? "Rejouer le prologue" : "Continuer →";
    el.scene.classList.remove("enter");
    void el.scene.offsetWidth;
    el.scene.classList.add("enter");
    el.title.focus({preventScroll:true});
    speak(data.text);
  }
  function home() {
    stopSpeech();
    sceneId = "";
    el.scene.hidden = true;
    el.welcome.hidden = false;
    $("start").focus({preventScroll:true});
  }
  $("start").addEventListener("click", () => render("arrival"));
  $("restart").addEventListener("click", home);
  el.next.addEventListener("click", () => nextId ? render(nextId) : home());
  el.voice.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    el.voice.setAttribute("aria-pressed", String(voiceEnabled));
    el.voice.textContent = voiceEnabled ? "🔊 Narration" : "🔇 Narration";
    if (!voiceEnabled) stopSpeech();
    else if (sceneId) speak(el.result.hidden ? el.text.textContent : el.result.textContent);
  });
  if (!speechAvailable) { el.voice.disabled = true; el.voice.textContent = "Narration indisponible"; }
  window.addEventListener("pagehide", stopSpeech);
})();
