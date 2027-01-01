/* 工具工坊：工具卡、情緒日記、呼吸、放鬆、求助、心情檢視 */
const MOODS = ["平靜", "開心", "興奮", "疲倦", "擔心", "緊張", "害怕", "傷心", "失望", "委屈", "孤單", "嬲", "煩躁"];

const HOTLINES = [
  { name: "情緒通", number: "18111", note: "24 小時一站式支援同轉介，可致電或 WhatsApp 18111" },
  { name: "Open Up 開心", number: "9101 2012", note: "6–24 歲文字求助，唔想講電話可以打字", href: "sms:91012012" },
  { name: "生命熱線", number: "2382 0000", note: "24 小時情緒支援熱線" },
  { name: "生命熱線（24 歲或以下專線）", number: "2382 0777", note: "下午 2 時至凌晨 2 時，24 歲或以下人士及其家屬" },
  { name: "香港撒瑪利亞防止自殺會", number: "2389 2222", note: "24 小時情緒支援熱線（廣東話）" },
  { name: "撒瑪利亞會", number: "2896 0000", note: "24 小時中文及多種語言熱線" },
  { name: "明愛向晴熱線", number: "18288", note: "24 小時危機支援熱線，由社工接聽" },
];


const MOOD_QUESTIONS = [
  { id: "sleep", q: "最近瞓覺點呀？" },
  { id: "energy", q: "最近精神同體力點呀？" },
  { id: "interest", q: "對平時鍾意嘅嘢，仲有冇興趣？" },
  { id: "stress", q: "最近壓力大唔大？" },
  { id: "support", q: "有需要嗰陣，身邊有冇人可以傾？" },
];

/* ===== 工具工坊目錄：工具卡牌格，每屏 4 張（2 列），撳卡入去做；
   做完返工具工坊目錄。故事圖同星光練習都係一張卡。 ===== */
const TOOLS = [
  { icon:"📔", name:"情緒日記", short:"一步步記低感受、強度同需要。", desc:"揀情緒、強度、身體感覺同需要，一步步記低。", tab:"diary" },
  { icon:"🌉", name:"停頓橋呼吸", short:"吸 4 秒、停 1 秒、呼 6 秒。", desc:"跟住呼吸圓圈：吸 4 秒、停 1 秒、呼 6 秒。", tab:"breath" },
  { icon:"✊", name:"身體放鬆", short:"逐步用力再放鬆，有計時引導。", desc:"握拳、聳肩、皺面……逐步用力再放鬆，有計時引導。", tab:"relaxbody" },
  { icon:"🖐️", name:"五感接地", short:"5-4-3-2-1，返嚟當下。", desc:"5-4-3-2-1：逐樣搵、逐樣撳，返嚟當下。", tab:"ground" },
  { icon:"💭", name:"想法檢查", short:"想法唔係事實，去第四站練習。", desc:"想法唔係事實：去心靈草原第四站練習分清楚。", lesson:"l4-thoughts-not-facts" },
  { icon:"🎧", name:"靜觀錄音", short:"撳嚟即刻聽，唔舒服可以停。", desc:"身體掃描、定錨、三步呼吸空間，撳嚟即刻聽。", tab:"recordings" },
  { icon:"🆘", name:"求助方法", short:"熱線一撳撥打，仲有開口句。", desc:"支援熱線一撳撥打，仲有開口句範例。", tab:"help" },
  { icon:"🪞", name:"心情自我檢視", short:"五條問題，冇分數，唔係量表。", desc:"五條問題，冇分數，唔係量表。", tab:"mood" },
  { icon:"✏️", name:"我的個人筆記", short:"睇返記低嘅筆記同工作紙。", desc:"睇返你記低嘅筆記同工作紙。", tab:"tools" },
];
function breathToolHtml(){
  return [
    screenHead("工具工坊 · 停頓橋呼吸","🌉 呼吸練習")
      +'<p class="small dim" style="margin-bottom:4px">'+sents("跟住圓圈呼吸，做幾多個回合由你決定。唔舒服可以停、開眼。")+"</p>"
      + breathingHtml()
      + '<div class="finish-choices"><button type="button" class="play-main" data-action="zone-menu">完成，返' + zoneDirName() + '</button></div>'
  ];
}
const RELAX_STEPS = [
  { name:"握拳放鬆", tense:"雙手握實拳頭，用力握住。", release:"鬆開雙手，感受手指同手掌慢慢放鬆。" },
  { name:"聳肩放鬆", tense:"雙肩向耳仔方向聳起，用力 hold 住。", release:"雙肩放低，感受頸同膊頭鬆開。" },
  { name:"皺面放鬆", tense:"皺起塊面：擠眼、皺鼻、咬實牙。", release:"放鬆塊面，感受額頭、眼同下巴鬆開。" },
  { name:"腳趾放鬆", tense:"腳趾用力蜷起，好似想捉住地面。", release:"鬆開腳趾，感受雙腳慢慢放鬆。" },
  { name:"全身放鬆", tense:"深深吸一口氣，全身輕輕繃緊。", release:"慢慢呼氣，成個人沉落嚟，感受全身放鬆。" },
];
function relaxBodyHtml(){
  const screens = [zoneBackLink("工具工坊目錄") + screenHead("工具工坊 · 身體放鬆","✊ 身體放鬆練習")
    +'<section class="card">'+paras("每一步：先用力 5 秒，再放鬆 10 秒，感受繃緊同放鬆嘅分別。撳「開始計時」跟住做，做完一步按下一頁。唔舒服或者痛就停低，唔使勉強。")+"</section>"];
  RELAX_STEPS.forEach(function(st,i){
    screens.push(screenHead("身體放鬆 · 第 "+(i+1)+" / "+RELAX_STEPS.length+" 步","✊ "+esc(st.name))
      +'<section class="card"><p style="font-weight:700">'+sents("用力："+st.tense)+"</p>"
      +'<p class="mt3">'+sents("放鬆："+st.release)+"</p>"
      +'<p class="relax-count" id="relax-count-'+i+'" role="status">'+(state.relaxDone[i]?"✓ 完成呢步":"準備好未？")+"</p>"
      +'<button type="button" class="btn btn-primary" data-action="relax-timer" data-i="'+i+'">▶ 開始計時（用力 5 秒 → 放鬆 10 秒）</button>'
      +'<p class="small dim mt3 center">計時完，按下一頁繼續。</p></section>');
  });
  screens.push(screenHead("身體放鬆","🌿 練習完成")
    +'<section class="card">'+paras("留意下而家身體嘅感覺，同開始嗰陣有咩唔同。隨時可以再做一次，或者揀其他工具。")+"</section>"
    + finishChoicesHtml("last", '<button type="button" data-action="relax-restart">↻ 再做一次</button>'));
  return screens;
}
const GROUND_SENSES = [
  { n:5, sense:"看", text:"搵 5 樣你睇到嘅嘢，逐樣望清楚佢嘅顏色同形狀。" },
  { n:4, sense:"聽", text:"搵 4 樣你聽到嘅聲音，近嘅、遠嘅都得。" },
  { n:3, sense:"觸", text:"搵 3 樣你摸到嘅感覺：衫、椅、風、自己雙手。" },
  { n:2, sense:"聞", text:"搵 2 樣你聞到嘅氣味，淡淡嘅都算。" },
  { n:1, sense:"嚐", text:"留意 1 樣口入面嘅味道，或者飲一啖水感受下。" },
];
function groundHtml(){
  const screens = GROUND_SENSES.map(function(g,i){
    const count = Math.min(state.groundCounts[i]||0, g.n);
    const full = count>=g.n;
    return (i===0 ? zoneBackLink("工具工坊目錄") : "") + screenHead("工具工坊 · 五感接地","🖐️ "+g.n+" · "+g.sense+"（第 "+(i+1)+" / 5 步）")
      +'<section class="card"><p style="font-weight:700">'+sents(g.text)+"</p>"
      +'<div class="ground-dots" aria-label="已搵到 '+count+" / "+g.n+'">'
      + Array.from({length:g.n},function(_,k){ return '<span style="'+(k<count?"background:var(--accent)":"")+'">'+(k<count?"✓":"")+"</span>"; }).join("")
      + "</div>"
      +(full
        ? '<p class="done-banner" role="status">✓ 搵齊 '+g.n+" 樣，按下一頁繼續</p>"
        : '<button type="button" class="btn btn-primary" data-action="ground-tap" data-i="'+i+'">搵到一樣 ✓（'+count+" / "+g.n+"）</button>")
      +(count>0?'<button type="button" class="btn btn-plain mt3" data-action="ground-reset" data-i="'+i+'">重新數過</button>':"")
      +"</section>";
  });
  screens.push(screenHead("五感接地","🌿 練習完成")
    +'<section class="card">'+paras("你已經用五感返嚟當下。留意下呼吸同身體，唔使急住做任何嘢。")+"</section>"
    + finishChoicesHtml("last", '<button type="button" data-action="ground-restart">↻ 再做一次</button>'));
  return screens;
}

function selfhelpHtml(){
  const story = storyScreens("selfhelp", "#9C6B24", "#F3E8D2",
    zoneBackLink("工具工坊目錄")
    + '<p class="small dim" style="margin-bottom:6px">你毋須獨自承受。以下工具可按需要使用。</p>');
  const perScreen = 4;
  const dirCount = Math.ceil((TOOLS.length + 2) / perScreen);
  const storyScreen = dirCount, gameScreen = storyScreen + story.length;
  const suits = ["♠","♥","♣","♦"];
  const cards = TOOLS.map(function(t,i){
    return toolCard({icon:t.icon, name:t.name, desc:t.short || t.desc, rank:i+1, suit:suits[i%4],
      tab:t.tab, lesson:t.lesson, help:t.tab==="help",
      cta: t.tab==="help" ? "查看熱線" : t.tab==="tools" ? "打開筆記" : "開始練習",
      status: t.tab==="diary" && state.checkins.length ? "已記 "+state.checkins.length+" 次" : ""});
  });
  cards.push(toolCard({img:"assets/asset-004.webp", name:"故事圖", sub:"工具箱",
    desc:"日記、放鬆、求救鐘。", rank:TOOLS.length+1, suit:suits[TOOLS.length%4],
    screen:storyScreen, cta:"打開故事"}));
  cards.push(toolCard({icon:"⭐", name:"收集修復星光", sub:"互動練習",
    desc:"按下星星與花瓣，讓花園亮起。", rank:TOOLS.length+2, suit:suits[(TOOLS.length+1)%4],
    screen:gameScreen, cta:"開始練習",
    status: state.game.stamps.stars ? "✓ 已完成" : ""}));
  const dirs = [];
  for(let i=0;i<dirCount;i++){
    const slice = cards.slice(i*perScreen, (i+1)*perScreen);
    if(slice.length % 2 === 1) slice.push(toolCardBack());
    dirs.push(dirHead("🛠️ 工具工坊 · 目錄" + (i ? "（續）" : ""), "揀一張工具卡入去做，做完返嚟呢個目錄。")
      + '<nav class="tool-deck" aria-label="工具工坊目錄' + (i ? "（續）" : "") + '">' + slice.join("") + "</nav>"
      + (i < dirCount-1 ? '<p class="tiny dim mt3 center">下一頁仲有工具卡 →</p>' : ""));
  }
  return dirs.concat(story).concat([
    zoneBackLink("工具工坊目錄") + gameSectionHtmlFor("stars","next")
  ]);
}
function helpHtml(){
  const screens = [];
  screens.push(zoneBackLink() + screenHead("求助方法","🆘 求助方法")
    +paras("唔使等到好嚴重先搵人。大部分熱線免費，內容一般保密；有即時危險，工作人員可能要聯絡緊急服務保護你。","mt2")
    +'<a href="tel:999" class="call999"><span class="t">緊急情況：999</span>'
    +'<span class="small" style="display:block;margin-top:4px">如果你或者朋友有即時傷害自己嘅危險，即刻打 999 或者去急症室，唔好等。</span></a>');
  for(let i=0;i<HOTLINES.length;i+=4){
    screens.push(screenHead("求助方法 · 支援熱線","📞 支援熱線 "+(Math.floor(i/4)+1)+" / "+Math.ceil(HOTLINES.length/4))
      +'<ul class="stack" style="gap:10px">'+HOTLINES.slice(i,i+4).map(h=>'<li><a class="card hotline" href="'+(h.href||("tel:"+h.number.replace(/\s/g,"")))+'">'
        +'<span class="grow"><span style="display:block;font-weight:700">'+esc(h.name)+'</span><span class="small dim" style="display:block">'+sents(h.note)+"</span></span>"
        +'<span class="num">'+esc(h.number)+"</span></a></li>").join("")+"</ul>");
  }
  screens.push(screenHead("求助方法","幾時要搵人幫？")
    +'<section class="card">'
    +paras("以下係一般資訊，幫你知道幾時值得搵支援。唔係用嚟判斷自己或者其他人嘅精神健康狀況。有擔心，就搵專業人士傾下。","small dim")
    +'<ul class="bullets mt4"><li>情緒低落或者焦慮持續兩星期以上</li><li>瞓唔到、瞓太多、冇胃口或者暴食</li>'
    +"<li>對以前鍾意嘅嘢冇興趣，唔想見人</li><li>返學專心唔到，成績明顯跌</li>"
    +"<li>有傷害自己嘅諗法——即刻搵大人或者打熱線</li></ul></section>");
  const scripts = [
    { who:"同信任嘅人講", text:"我最近心情好差，想傾下。你有冇時間聽我講？" },
    { who:"同老師／學校社工講", text:"我最近成日瞓唔好，上堂專心唔到，想約個時間傾下。" },
    { who:"打熱線嗰陣講", text:"你好，我最近好辛苦，唔知點算，想搵人傾下。" },
    { who:"打字求助嗰陣寫", text:"你好，我係學生，最近情緒好低落，想搵人傾下。" },
  ];
  [0,2].forEach(function(start){
  screens.push(screenHead("求助方法","💬 點開口？照住講就得 "+(start===0?"1 / 2":"2 / 2"))
    + scripts.slice(start,start+2).map(function(sc,i){
        return '<article class="script-card"><p class="small dim" style="font-weight:900">'+esc(sc.who)+"</p>"
          +'<p class="mt2" style="font-weight:700">「'+esc(sc.text)+"」</p>"
          +'<button type="button" class="btn btn-plain mt3" style="padding:11px 16px" data-action="copy-script" data-text="'+esc(sc.text)+'" aria-label="複製開口句：'+esc(sc.who)+'">複製呢句</button></article>';
      }).join("")
    +(start===2
      ? '<div class="mt4" style="display:grid;gap:12px">'
        +'<a class="btn btn-coral" href="tel:18111">📞 一撳打情緒通 18111</a>'
        +'<a class="btn btn-primary" href="sms:91012012">💬 一撳短訊 Open Up 9101 2012</a>'
        +"</div>"
      : '<p class="small dim mt4 center">按下一頁，仲有兩句同一撳撥打。</p>'));
  });
  screens.push(screenHead("求助方法","📞 熱線資料")
    +'<section class="card">'+paras("熱線資料於 2027 年 1 月 1 日經公開來源核實（政府新聞公報、大學及機構支援熱線一覽）。服務時間同安排如有更新，以各機構公布為準。")+"</section>"
    + finishChoicesHtml("last"));
  return screens;
}
function toolsHtml(){
  const screens = [];
  if(state.worksheets.length){
    state.worksheets.forEach(function(w,i){
      const lesson = ALL_LESSONS.find(l=>l.id===w.lessonId);
      const isMbip = lesson && lesson.districtId==="mbip";
      screens.push(zoneBackLink("工具工坊目錄") + screenHead("工具工坊 · "+(isMbip?"我的工作紙":"我的個人筆記"),(isMbip?"📝 ":"✏️ ")+esc(lesson?lesson.title:"個人筆記"))
        +'<div class="card"><p class="tiny dim" style="font-weight:700">'+(w.title?esc(w.title)+" · ":"")+fmtTime(w.at)+"</p>"
        +worksheetSavedHtml(w)
        +'<div class="flexwrap mt4">'
        +(lesson?'<button type="button" class="chipbtn small" data-action="lesson" data-id="'+lesson.id+'">去嗰一'+(isMbip?"課":"站")+"</button>":"")
        +'<button type="button" class="chipbtn small" data-action="copy-worksheet" data-i="'+i+'">複製文字</button>'
        +'<button type="button" class="chipbtn small" style="color:var(--coral)" aria-label="刪除呢一則" data-action="delete-worksheet" data-i="'+i+'">刪除</button>'
        +"</div></div>");
    });
  } else {
    screens.push(zoneBackLink("工具工坊目錄") + screenHead("工具工坊","✏️ 我的個人筆記")
      +'<div class="card"><p class="small dim">尚未有個人筆記。你可在心靈草原任何一站的最後一頁，選擇貼紙或詞彙作記錄。</p></div>');
  }
  return screens;
}
function diaryHtml(){
  return [zoneBackLink("工具工坊目錄") + diaryStepHtml(0), diaryStepHtml(1), diaryStepHtml(2), diaryStepHtml(3)]
    .concat(recordsScreens("情緒日記","我的記錄",true))
    .concat([screenHead("情緒日記","🌱 記錄完成")
      +'<section class="card">'+paras("感受俾咗名、記低咗，就清楚啲。之後想再記，隨時返嚟。")+"</section>"
      + finishChoicesHtml("last")]);
}
function moodHtml(){
  const answered = MOOD_QUESTIONS.every(q=>state.moodAnswers[q.id]);
  const tough = MOOD_QUESTIONS.filter(q=>state.moodAnswers[q.id]==="欠佳").length;
  const tip = tough===0
    ? "最近狀態幾穩定，繼續照顧自己。可以去情緒日記打卡，記低今日嘅好天氣。"
    : tough<=2
      ? "有啲方面唔太順，唔使怪自己。試下放鬆與壓力管理嘅呼吸練習，或者搵信任嘅人傾下。"
      : "最近似乎幾辛苦，唔好獨自承受。建議搵信任嘅人、學校社工或者輔導員傾下，亦可以打支援熱線。唔使等到好嚴重先求助。";
  const screens = [];
  MOOD_QUESTIONS.forEach(function(q,i){
    screens.push((i===0 ? zoneBackLink("工具工坊目錄") : "") + screenHead("工具工坊 · 反思湖","🪞 心情自我檢視 "+(i+1)+" / "+MOOD_QUESTIONS.length)
      +(i===0?'<p class="small dim" style="margin-bottom:14px">'+sents("停一停，檢視下最近嘅自己。呢個只係反思練習，唔係量表，冇分數，唔會判斷你嘅精神健康狀況。")+"</p>":"")
      +'<fieldset class="card"><legend style="font-size:20px">'+esc(q.q)+'</legend><div class="flexwrap">'
      +MOOD_OPTIONS.map(o=>'<button type="button" class="chipbtn" style="min-height:50px;padding:12px 26px;font-size:17px" aria-label="'+esc(q.q)+" "+o+'" aria-pressed="'+(state.moodAnswers[q.id]===o)+'" data-action="mood-answer" data-q="'+q.id+'" data-o="'+o+'">'+o+"</button>").join("")
      +"</div></fieldset>"
      +'<p class="small dim mt4 center">'+(state.moodAnswers[q.id]?"答咗喇，按下一頁繼續。":"揀一個答案，再按下一頁。")+"</p>");
  });
  screens.push(screenHead("心情自我檢視","🌱 反思提示")
    +'<button type="button" class="btn btn-primary" data-action="mood-result" '+(answered?"":"disabled")+">"+(answered?"睇下反思提示":"答晒五條先睇到提示（按上一頁返去答）")+"</button>"
    +(state.moodResult&&answered
      ? '<section class="softbox mt4" role="status" aria-label="反思提示" style="background:'+MBIP_DISTRICT.soft+'">'
        +paras(tip)
        +'<div class="mt4" style="display:grid;gap:12px"><button type="button" class="btn btn-primary" data-action="tab" data-tab="relax">🌊 去放鬆與壓力管理 →</button>'
        +'<button type="button" class="btn btn-coral" data-action="tab" data-tab="help">🆘 睇求助方法 →</button></div></section>'
      : "")
    + '<div class="finish-choices"><button type="button" class="play-main" data-action="zone-menu">完成，返工具工坊目錄</button></div>');
  return screens;
}
function relaxHtml(){
  return [
    zoneBackLink("工具工坊目錄") + screenHead("工具工坊 · 放鬆海灣","🌊 放鬆與壓力管理")
      +'<p class="small dim" style="margin-bottom:4px">'+sents("身體先慢落嚟。唔舒服可以停、開眼，可隨時停止。")+"</p>"
      +breathingHtml(),
    ...recordingsScreens(screenHead("放鬆與壓力管理","🎧 靜觀練習錄音")),
    screenHead("放鬆與壓力管理","🧰 揀一個練習即刻做")
      +'<div class="tool-dir">'
      + TOOLS.filter(t=>["breath","relaxbody","ground","help"].indexOf(t.tab)>=0).map(function(t){
          return '<article class="tool-dir-card"><h3>'+t.icon+" "+esc(t.name)+'</h3>'
            +'<p class="small dim mt2">'+sents(t.desc)+"</p>"
            +'<button type="button" class="btn btn-primary" data-action="tab" data-tab="'+t.tab+'" aria-label="開始練習：'+esc(t.name)+'">開始練習 →</button></article>';
        }).join("")
      + "</div>"
  ];
}

