/* SIGMA LinkHub — Assistant chatbot (rule-based FAQ, no external calls) */
(function () {
  var SUPPORT_WA = "https://wa.me/923379742452?text=" + encodeURIComponent("Assalam o Alaikum, mujhe SIGMA LinkHub ke bare ma madad chahiye.");

  var KB = [
    {
      keys: ["submit", "add link", "add my", "dalna", "daalna", "post link", "apna link", "list kar", "jama kar"],
      a: "Apna link <b>bilkul free</b> submit karna bohat asan hai:<br>1. <a href=\"submit.html\">Submit page</a> kholen<br>2. Apne group/channel ka naam, invite link, category aur short description likhen<br>3. Submit kar dein — admin review ke baad aap ka link live ho jata hai, aam tor par <b>24 ghante</b> ke andar.<br>Koi fee nahi hai."
    },
    {
      keys: ["featured price", "pinned price", "price", "rate", "charges", "fees", "kitne paise", "kitna paisa", "cost"],
      a: "Paid promotion ke rates ye hain:<br><b>Featured — Rs 200 / 7 days</b> (top section + Featured badge)<br><b>Pinned — Rs 500 / 30 days</b> (sab se upar pin)<br>Free listing hamesha free rehti hai. Featured lene ke liye apni listing par <b>Get Featured</b> dabayen ya <a href=\"checkout.html\">Checkout page</a> kholen."
    },
    {
      keys: ["payment", "pay", "sadapay", "jazzcash", "easypaisa", "account number", "number do", "paisa bhejna", "transfer"],
      a: "Payment sirf <b>SadaPay</b> par hoti hai:<br>Account title: <b>Yawar Abbas</b><br>Number: <b>03555052009</b><br>Payment ke baad <a href=\"checkout.html\">Checkout page</a> par screenshot upload kar dein — admin verify karke aap ki listing Featured/Pinned activate kar deta hai."
    },
    {
      keys: ["featured", "pin", "top par", "upar ana", "highlight"],
      a: "<b>Featured</b> listing homepage ke top section ma badge ke sath nazar ati hai — zyada clicks, zyada members.<br>Featured: <b>Rs 200 / 7 days</b> · Pinned: <b>Rs 500 / 30 days</b><br>Steps: apni listing kholen → Get Featured → SadaPay par payment → screenshot upload → admin verify → active."
    },
    {
      keys: ["suggested", "promo", "promote free", "free promotion", "share karke"],
      a: "<b>Suggested spot bilkul free hai.</b> Tareeqa:<br>1. SIGMA LinkHub ko apne channel/group ma share karein<br>2. <a href=\"promo.html\">Promo page</a> par apna channel link + share ka screenshot submit karein<br>3. Admin approve kare to aap ka channel <b>Suggested</b> section ma ajata hai — extra free promotion."
    },
    {
      keys: ["boost", "ranking", "rank", "zyada member", "members barhao", "grow", "viral"],
      a: "Apni listing ko upar lane ke 3 tareeqay:<br>1. <b>Apna referral link share karein</b> — har listing ka apna ref link hota hai; us se ane walay visits ranking barhate hain<br>2. <b>100 clicks</b> = Rising badge · <b>500 clicks</b> = free 3-day Featured (ek dafa)<br>3. Har week ke <b>Top Promoters</b> leaderboard ma ana bhi extra exposure deta hai."
    },
    {
      keys: ["click", "join", "member join", "views"],
      a: "Har listing par <b>Join</b> button hota hai. Jab koi Join dabata hai to wo asal group/channel par chala jata hai aur ek <b>real click</b> count hota hai. Yehi clicks aap ki ranking, Rising badge (100 clicks) aur free Featured (500 clicks) decide karte hain — sab real, koi fake count nahi."
    },
    {
      keys: ["approve", "kitni der", "kab live", "pending", "status", "review time", "mera link nahi aya"],
      a: "Har free submission pehle admin review se guzarta hai taake spam aur fake links na ayen. Aam tor par link <b>24 ghante</b> ke andar live ho jata hai. Agar 24 ghante se zyada ho jaye to <a href=\"" + SUPPORT_WA + "\" target=\"_blank\" rel=\"noopener\">WhatsApp support</a> par apna link bhej dein, check kar diya jaye ga."
    },
    {
      keys: ["kaam karta", "kya hai", "how it works", "what is", "kis kaam", "directory"],
      a: "<b>SIGMA LinkHub</b> ek free directory hai jahan WhatsApp groups, WhatsApp channels, Telegram, YouTube, TikTok, Instagram aur Facebook ke links ek jagah milte hain.<br>Visitors search aur categories se apni pasand ka group/channel join karte hain — aur owners apna link free submit karke naye members hasil karte hain."
    },
    {
      keys: ["category", "categories", "kis type", "which links", "telegram", "youtube", "tiktok", "instagram", "facebook link"],
      a: "Aap in sab ke links submit aur join kar sakte hain: <b>WhatsApp groups, WhatsApp channels, Telegram, YouTube, TikTok, Instagram aur Facebook</b>. Homepage par category filters aur search se apni category ke links foran mil jate hain."
    },
    {
      keys: ["lucky", "roz ka channel", "daily channel"],
      a: "Har roz ek listing <b>Lucky Channel of the Day</b> banti hai aur homepage par highlight hoti hai — bilkul free. Aap ki listing bhi kabhi bhi select ho sakti hai, bas apna link submit karke live rakhen."
    },
    {
      keys: ["contact", "support", "madad", "help", "admin se", "rabta", "whatsapp number", "insan se baat"],
      a: "Koi bhi masla ho to admin se seedha baat karein:<br><a href=\"" + SUPPORT_WA + "\" target=\"_blank\" rel=\"noopener\">WhatsApp Support — chat kholen</a><br>Timing ke andar aam tor par jaldi jawab mil jata hai."
    },
    {
      keys: ["poster", "banner", "image bana"],
      a: "Har listing ke sath ek <b>free promotion poster</b> banta hai — apni listing par Poster button dabayen, image download karein aur jahan chahen share karein. Ye bhi ek free tareeqa hai zyada members lane ka."
    },
    {
      keys: ["assalam", "salam", "hello", "hi", "hey", "aoa"],
      a: "Wa Alaikum Assalam! Ma <b>SIGMA Assistant</b> hun. Mujh se pooch sakte hain: link kese submit karun, Featured ke rates, payment ka tareeqa, free Suggested spot, ya apni listing ko boost kese karun."
    },
    {
      keys: ["shukria", "thank", "thanks", "great", "zabardast"],
      a: "Khush Amdeed! Aur kuch poochna ho to ma hazir hun — ya apna link abhi <a href=\"submit.html\">free submit</a> kar dein."
    }
  ];

  var FALLBACK = "Ye sawal meri list ma nahi mila. In topics par ma foran jawab de sakta hun: <b>link submit karna, Featured/Pinned rates, SadaPay payment, free Suggested spot, listing boost karna</b>.<br>Ya seedha <a href=\"" + SUPPORT_WA + "\" target=\"_blank\" rel=\"noopener\">WhatsApp support</a> se pooch lein.";
  var CHIPS = ["Link kese submit karun?", "Featured price kya hai?", "Payment kese karun?", "Free Suggested spot", "Listing boost kese ho?"];

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstChild; }

  var btn = el('<button id="slh-bot-btn" aria-label="Chat with SIGMA Assistant"><svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 4v2h10V7zm0 4v2h7v-2z"/></svg></button>');
  var panel = el(
    '<div id="slh-bot-panel" role="dialog" aria-label="SIGMA Assistant">' +
      '<div class="slh-head"><div class="slh-avatar">S</div><div><h4>SIGMA Assistant</h4><p><span class="slh-dot"></span>Online — foran jawab</p></div>' +
      '<button id="slh-close" aria-label="Close chat"><svg viewBox="0 0 24 24"><path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z"/></svg></button></div>' +
      '<div id="slh-msgs"></div>' +
      '<div class="slh-typing" id="slh-typing"><span></span><span></span><span></span></div>' +
      '<div id="slh-chips"></div>' +
      '<form id="slh-form"><input id="slh-input" type="text" placeholder="Apna sawal likhen..." autocomplete="off"><button id="slh-send" type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M3 20v-6l8-2-8-2V4l19 8z"/></svg></button></form>' +
    '</div>');

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var msgs = panel.querySelector("#slh-msgs");
  var chipsBox = panel.querySelector("#slh-chips");
  var typing = panel.querySelector("#slh-typing");
  var input = panel.querySelector("#slh-input");
  var opened = false;

  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
  function addMsg(html, who) {
    var m = document.createElement("div");
    m.className = "slh-msg " + who;
    if (who === "user") { m.textContent = html; } else { m.innerHTML = html; }
    msgs.appendChild(m);
    scrollDown();
  }
  function showChips() {
    chipsBox.innerHTML = "";
    CHIPS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "slh-chip"; b.textContent = c;
      b.addEventListener("click", function () { ask(c); });
      chipsBox.appendChild(b);
    });
  }
  function answerFor(q) {
    var s = " " + q.toLowerCase() + " ";
    var best = null, bestScore = 0;
    KB.forEach(function (item) {
      var score = 0;
      item.keys.forEach(function (k) { if (s.indexOf(k) !== -1) score += k.length; });
      if (score > bestScore) { bestScore = score; best = item; }
    });
    return bestScore > 0 ? best.a : FALLBACK;
  }
  function ask(text) {
    var q = (text || "").trim();
    if (!q) return;
    addMsg(q, "user");
    input.value = "";
    typing.style.display = "flex"; scrollDown();
    setTimeout(function () {
      typing.style.display = "none";
      addMsg(answerFor(q), "bot");
    }, 550);
  }

  btn.addEventListener("click", function () {
    var isOpen = panel.classList.toggle("open");
    if (isOpen && !opened) {
      opened = true;
      addMsg("Assalam o Alaikum! Ma <b>SIGMA Assistant</b> hun — SIGMA LinkHub ka guide.<br>Ma bata sakta hun: link <b>kese submit</b> karte hain, ye site <b>kese kaam</b> karti hai, Featured ke <b>rates</b>, <b>payment</b> ka tareeqa aur apni listing ko <b>boost</b> kese karen. Neeche se topic chunein ya apna sawal likhen.", "bot");
      showChips();
    }
    if (isOpen) { setTimeout(function () { input.focus(); }, 60); }
  });
  panel.querySelector("#slh-close").addEventListener("click", function () { panel.classList.remove("open"); });
  panel.querySelector("#slh-form").addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
})();
