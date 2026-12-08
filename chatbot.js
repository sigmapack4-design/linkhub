/* SIGMA LinkHub — Assistant chatbot (rule-based FAQ, no external calls) */
(function () {
  var SUPPORT_WA = "https://wa.me/923379742452?text=" + encodeURIComponent("Hello, I need help with SIGMA LinkHub.");

  var KB = [
    {
      keys: ["submit", "add link", "add my", "dalna", "daalna", "post link", "apna link", "list kar", "jama kar"],
      a: "Submitting your link is <b>completely free</b> and easy:<br>1. Open the <a href=\"submit.html\">Submit page</a><br>2. Enter your group/channel name, invite link, category and a short description<br>3. Submit — after admin review your link goes live, usually within <b>24 hours</b>.<br>There is no fee."
    },
    {
      keys: ["featured price", "pinned price", "price", "rate", "charges", "fees", "kitne paise", "kitna paisa", "cost"],
      a: "Paid promotion rates:<br><b>Featured — Rs 200 / 7 days</b> (top section + Featured badge)<br><b>Pinned — Rs 500 / 30 days</b> (pinned at the very top)<br>Free listings are always free. To get Featured, tap <b>Get Featured</b> on your listing or open the <a href=\"checkout.html\">Checkout page</a>."
    },
    {
      keys: ["payment", "pay", "sadapay", "jazzcash", "easypaisa", "account number", "number do", "paisa bhejna", "transfer"],
      a: "Payment is via <b>SadaPay</b> only:<br>Account title: <b>Yawar Abbas</b><br>Number: <b>03555052009</b><br>After paying, upload the screenshot on the <a href=\"checkout.html\">Checkout page</a> — the admin verifies it and activates your Featured/Pinned listing."
    },
    {
      keys: ["featured", "pin", "top par", "upar ana", "highlight"],
      a: "A <b>Featured</b> listing appears in the top section of the homepage with a badge — more clicks, more members.<br>Featured: <b>Rs 200 / 7 days</b> · Pinned: <b>Rs 500 / 30 days</b><br>Steps: open your listing → Get Featured → pay via SadaPay → upload screenshot → admin verifies → active."
    },
    {
      keys: ["suggested", "promo", "promote free", "free promotion", "share karke"],
      a: "The <b>Suggested spot is completely free.</b> How it works:<br>1. Share SIGMA LinkHub in your channel/group<br>2. Submit your channel link + the share screenshot on the <a href=\"promo.html\">Promo page</a><br>3. Once the admin approves, your channel appears in the <b>Suggested</b> section — extra free promotion."
    },
    {
      keys: ["boost", "ranking", "rank", "zyada member", "members barhao", "grow", "viral"],
      a: "3 ways to move your listing up:<br>1. <b>Share your referral link</b> — every listing has its own ref link; visits from it improve your ranking<br>2. <b>100 clicks</b> = Rising badge · <b>500 clicks</b> = free 3-day Featured (once)<br>3. Appearing on the weekly <b>Top Promoters</b> leaderboard also gives extra exposure."
    },
    {
      keys: ["click", "join", "member join", "views"],
      a: "Every listing has a <b>Join</b> button. When someone taps Join, they go to the real group/channel and one <b>real click</b> is counted. These clicks decide your ranking, the Rising badge (100 clicks) and free Featured (500 clicks) — all real, no fake counts."
    },
    {
      keys: ["approve", "kitni der", "kab live", "pending", "status", "review time", "mera link nahi aya"],
      a: "Every free submission goes through admin review first, so spam and fake links stay out. A link usually goes live within <b>24 hours</b>. If it takes longer than 24 hours, send your link to <a href=\"" + SUPPORT_WA + "\" target=\"_blank\" rel=\"noopener\">WhatsApp support</a> and it will be checked."
    },
    {
      keys: ["kaam karta", "kya hai", "how it works", "what is", "kis kaam", "directory"],
      a: "<b>SIGMA LinkHub</b> is a free directory where links for WhatsApp groups, WhatsApp channels, Telegram, YouTube, TikTok, Instagram and Facebook are collected in one place.<br>Visitors join groups/channels through search and categories — and owners submit their link free to get new members."
    },
    {
      keys: ["category", "categories", "kis type", "which links", "telegram", "youtube", "tiktok", "instagram", "facebook link"],
      a: "You can submit and join links for: <b>WhatsApp groups, WhatsApp channels, Telegram, YouTube, TikTok, Instagram and Facebook</b>. Use the category filters and search on the homepage to find links in your category instantly."
    },
    {
      keys: ["lucky", "roz ka channel", "daily channel"],
      a: "Every day one listing becomes the <b>Lucky Channel of the Day</b> and is highlighted on the homepage — completely free. Your listing can be selected any day; just submit your link and keep it live."
    },
    {
      keys: ["contact", "support", "madad", "help", "admin se", "rabta", "whatsapp number", "insan se baat"],
      a: "For any issue, talk directly to the admin:<br><a href=\"" + SUPPORT_WA + "\" target=\"_blank\" rel=\"noopener\">WhatsApp Support — open chat</a><br>You usually get a quick reply during support hours."
    },
    {
      keys: ["poster", "banner", "image bana"],
      a: "Every listing comes with a <b>free promotion poster</b> — tap the Poster button on your listing, download the image and share it anywhere. It is another free way to get more members."
    },
    {
      keys: ["assalam", "salam", "hello", "hi", "hey", "aoa"],
      a: "Hello! I am the <b>SIGMA Assistant</b>. You can ask me: how to submit a link, the Featured rates, how payment works, the free Suggested spot, or how to boost your listing."
    },
    {
      keys: ["shukria", "thank", "thanks", "great", "zabardast"],
      a: "You are welcome! If you have another question, I am here — or <a href=\"submit.html\">submit your link free</a> right now."
    }
  ];

  var FALLBACK = "I could not find that in my list. I can answer instantly about: <b>submitting a link, Featured/Pinned rates, SadaPay payment, the free Suggested spot, boosting your listing</b>.<br>Or ask <a href=\"" + SUPPORT_WA + "\" target=\"_blank\" rel=\"noopener\">WhatsApp support</a> directly.";
  var CHIPS = ["How do I submit a link?", "What is the Featured price?", "How do I pay?", "Free Suggested spot", "How do I boost my listing?"];

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstChild; }

  var btn = el('<button id="slh-bot-btn" aria-label="Chat with SIGMA Assistant"><svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 4v2h10V7zm0 4v2h7v-2z"/></svg></button>');
  var panel = el(
    '<div id="slh-bot-panel" role="dialog" aria-label="SIGMA Assistant">' +
      '<div class="slh-head"><div class="slh-avatar">S</div><div><h4>SIGMA Assistant</h4><p><span class="slh-dot"></span>Online — replies instantly</p></div>' +
      '<button id="slh-close" aria-label="Close chat"><svg viewBox="0 0 24 24"><path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z"/></svg></button></div>' +
      '<div id="slh-msgs"></div>' +
      '<div class="slh-typing" id="slh-typing"><span></span><span></span><span></span></div>' +
      '<div id="slh-chips"></div>' +
      '<form id="slh-form"><input id="slh-input" type="text" placeholder="Type your question..." autocomplete="off"><button id="slh-send" type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M3 20v-6l8-2-8-2V4l19 8z"/></svg></button></form>' +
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
      addMsg("Hello! I am the <b>SIGMA Assistant</b> — your SIGMA LinkHub guide.<br>I can explain: how to <b>submit</b> a link, how this site <b>works</b>, the Featured <b>rates</b>, how <b>payment</b> works and how to <b>boost</b> your listing. Pick a topic below or type your question.", "bot");
      showChips();
    }
    if (isOpen) { setTimeout(function () { input.focus(); }, 60); }
  });
  panel.querySelector("#slh-close").addEventListener("click", function () { panel.classList.remove("open"); });
  panel.querySelector("#slh-form").addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
})();
