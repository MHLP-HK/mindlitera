/* MindLitera 核心：首頁、共用故事圖引擎、遊戲引擎、狀態、導航、事件。園區內容喺 lighthouse/grassland/garden/workshop/plaza.js，須先載入。 */

"use strict";


const MOOD_IMAGE = {
  平靜: "assets/asset-004.webp",
  開心: "assets/asset-005.webp",
  興奮: "assets/asset-005.webp",
  疲倦: "assets/asset-004.webp",
  擔心: "assets/asset-006.webp",
  緊張: "assets/asset-006.webp",
  害怕: "assets/asset-007.webp",
  傷心: "assets/asset-008.webp",
  失望: "assets/asset-008.webp",
  委屈: "assets/asset-008.webp",
  孤單: "assets/asset-009.webp",
  嬲: "assets/asset-010.webp",
  煩躁: "assets/asset-010.webp",
};
const LESSON_IMAGE = {
  "l1-emotion-words": { title: "顏色波命名", speaker: "芽芽講", scenes: [
    ["放學返到屋企，芽芽心入面一團灰色波浪，感到煩躁", "「我感到很煩躁……但在這團灰色入面，到底藏住咩感受？」", "「煩躁」係概括感受，入面可能有幾種感受。", "anger", "芽芽煩躁，心入面一團灰色波", "wave:0"],
    ["芽芽停低望住波浪，灰色慢慢分開做幾種顏色", "「等一等，波浪分開喇：有藍色、有橙色、有粉紅色。」", "停一停，感受開始分得開。", "neutral", "顏色波分開，芽芽留意感受", "wave:1"],
    ["芽芽逐種顏色掛上名牌：諗起小息朋友冇等佢", "「藍色係孤單，橙色係失望，粉紅色係擔心。原來不只是煩躁。」", "俾感受準確嘅名，霧就散少少。", "sad", "芽芽為顏色波掛名牌：孤單失望擔心", "tags"],
    ["芽芽望住強度尺，俾自己感受評分", "「而家大約 6 分，唔係 10 分，我仲應付到。」", "評一評強度，感受冇咁嚇人。", "neutral", "芽芽用強度尺評感受 6 分", "scale"],
    ["芽芽決定傳訊息俾朋友講清楚，顏色波平靜落嚟", "「我知自己需要陪伴同講清楚，咁我知下一步點做喇。」", "講得出名，就知自己需要咩。覺察由命名開始。", "happy", "芽芽微笑，顏色波平靜", "wave:2"],
  ]},
  "l2-body-signals": { title: "身體偵測燈", speaker: "芽芽講", scenes: [
    ["打機輸咗，芽芽就嚟爆發，想摔手掣", "「我好嬲，想摔東西！」", "爆發之前，身體通常一早有訊號。", "anger", "芽芽嬲到面紅，想摔手掣", "detector:0"],
    ["芽芽身上三盞偵測燈一齊著：拳頭、牙關、心跳", "「等等，我拳頭實晒、牙關咬緊、心跳好快——偵測燈著晒喇！」", "認住早期訊號：拳頭、心跳、胃、面熱。", "anxious", "身體偵測燈三盞著起", "detector:3"],
    ["芽芽放低手掣，去廚房飲啖水", "「心跳快唔係我差，係身體警報太敏感啫。先飲啖水。」", "身體訊號係預警，唔係你嘅錯。", "neutral", "芽芽放低手掣飲水", "drink"],
    ["芽芽慢慢呼吸，偵測燈一盞盞熄返", "「吸氣……呼氣……燈熄返喇，身體慢慢放鬆。」", "停頓加呼吸，有助身體放鬆。", "neutral", "偵測燈熄返，芽芽呼吸放鬆", "detector:1"],
    ["芽芽慢慢行過停頓橋，鬆一口氣", "「認住訊號，我就趕得切停一停，唔使爆發。」", "訊號出現，就行去停頓橋。", "happy", "芽芽行過停頓橋微笑", "bridge"],
  ]},
  "l3-pause-breath": { title: "暫停絲帶呼吸", speaker: "芽芽講", scenes: [
    ["一句說話激嬲芽芽，面開始熱，想即刻鬧返轉頭", "「我好想即刻鬧返轉頭呀！」", "面熱、心跳快，係雷達訊號。", "anger", "芽芽嬲，面開始熱", "ribbon:0"],
    ["一條粉紅絲帶飄到芽芽面前，寫住「停」", "「停。唔講、唔打、唔 send 住。絲帶陪我停一停。」", "停頓唔係逃避，係俾自己空隙。", "neutral", "暫停絲帶飄到芽芽面前", "ribbon:0"],
    ["絲帶慢慢脹起，芽芽跟住吸氣約 4 秒、停 1 秒", "「吸氣約 4 秒……停 1 秒……」", "慢慢吸氣，身體開始放鬆。", "neutral", "絲帶脹起，芽芽吸氣", "ribbon:1"],
    ["絲帶慢慢收細，芽芽呼氣約 6 秒，肩膊放鬆", "「呼氣約 6 秒……慢慢嚟，唔使急。」", "呼氣長啲，有助情緒跌返落嚟。", "neutral", "絲帶收細，芽芽呼氣", "ribbon:2"],
    ["芽芽冷靜咗，絲帶輕輕飄走，先慢慢回應", "「情緒跌返落嚟，我先有得揀點講。」", "反應同回應之間，有一條橋。", "happy", "芽芽冷靜回應，絲帶飄走", "ribbon:3"],
  ]},
  "l4-thoughts-not-facts": { title: "黑泡泡分事實猜測", speaker: "芽芽講", scenes: [
    ["朋友兩個鐘冇覆訊息，一個黑泡泡喺芽芽頭頂脹大", "「佢冇覆我，一定係討厭我喇！」", "呢句說話，係想法定事實？", "fear", "黑泡泡喺芽芽頭頂：一定討厭我", "bubble:0"],
    ["芽芽停一停，黑泡泡分開做兩個：事實同猜測", "「等等，分開睇：事實係兩個鐘未覆，『討厭我』只係猜測。」", "想法只係猜測，唔一定係真。", "neutral", "黑泡泡分開事實同猜測", "bubble:1"],
    ["芽芽攞放大鏡做小偵探，搵證據", "「證據呢？佢昨日仲約我食飯，咁唔似討厭我喎。」", "問自己：證據支持定反對？", "neutral", "芽芽用放大鏡搵證據", "magnifier"],
    ["兩個淺色泡泡飄起：可能忙緊、可能補習緊", "「仲有其他可能：忙緊、補習緊、電話冇電……」", "諗多幾個可能，唔好俾一句話拖住走。", "neutral", "淺色泡泡：其他可能", "bubble:2"],
    ["夜晚朋友覆訊息，原來補完習，黑泡泡散開", "「原來真係咁簡單。想法唔係事實，唔使急住相信佢。」", "想法唔係事實，停一停先判斷。", "happy", "芽芽微笑，黑泡泡散開", "bubble:2"],
  ]},
  "l5-choose-response": { title: "花盆三條路", speaker: "芽芽講", scenes: [
    ["同學笑芽芽新髮型，全班望住，芽芽好嬲", "「我第一反應，好想鬧返轉頭！」", "自動反應，係俾情緒推住走。", "anger", "芽芽嬲，想鬧返轉頭", "pot:0"],
    ["芽芽望住花盆入面嘅種子，問自己需要咩", "「種子需要保住面子，但唔想打交。邊個做法幫到我？」", "選擇之前，先問：我最需要咩？", "neutral", "芽芽望花盆種子諗需要", "pot:0"],
    ["花盆前面出現三條路：鬧返轉頭、唔出聲走、笑住回應", "「三條路喎。鬧返會打交，唔出聲好委屈，笑住回應呢？」", "諗 2、3 個做法，揀唔傷害人嗰個。", "neutral", "花盆前面三條路", "paths"],
    ["芽芽揀笑住回應嗰條路，俾花盆淋水", "「新造型嚟㗎，你唔識欣賞啫。」", "揀一條幫到自己、唔傷害人嘅路。", "happy", "芽芽笑住回應，淋花", "pot:1"],
    ["同學不再取笑，花盆開花，芽芽鬆一口氣", "「今日，我可以自由選擇點回應。」", "你控制唔到別人，但可以揀點回應。", "friend", "花盆開花，雲朋友陪芽芽", "flower"],
  ]},
  "l6-communication": { title: "木橋四石磚", speaker: "芽芽講", scenes: [
    ["朋友幾晚都好夜先覆訊息，芽芽企喺木橋呢邊唔開心", "「你成日都唔理我！」咁講，對方只想反擊，橋就斷咗。", "指責令人想反擊，講感受令人想聽。木橋有四塊石磚。", "sad", "芽芽企木橋呢邊，覺得被忽略", "stones:0"],
    ["芽芽踏上第一、二塊石磚：事實、感受", "「事實係你三晚好夜先覆，我嘅感受係擔心同失落。」", "溝通四步頭兩步：事實、感受。", "neutral", "芽芽踏事實感受石磚", "stones:2"],
    ["芽芽踏上第三塊石磚：需要", "「我需要知道你係咪冇事，仲在唔在乎我。」", "第三步：用「我需要」講出需要，唔係軟弱，係有效。", "neutral", "芽芽踏需要石磚", "stones:3"],
    ["芽芽踏上第四塊石磚：請求，行到橋中間", "「如果你忙，可唔可以覆一句『忙緊，夜啲講』？」", "第四步：具體請求。唔講，人哋真係唔會知。", "neutral", "芽芽踏請求石磚", "stones:4"],
    ["芽芽行過木橋，朋友聽得入耳，兩個人講清楚", "「四塊石磚行晒，說話就去到對方心入面。」", "事實、感受、需要、請求，逐塊行過去。", "friend", "芽芽行過木橋，雲朋友聆聽", "stones:4"],
  ]},
  "l7-repair": { title: "金繼修杯", speaker: "芽芽講", scenes: [
    ["芽芽同好朋友吵完大鑊，三日冇講嘢，隻杯裂咗", "「我哋三日冇講嘢喇，心入面好唔舒服，好似隻杯裂咗咁。」", "再好嘅關係都會有摩擦，重點係識修復。", "sad", "芽芽傷心，隻杯裂咗", "kintsugi:0"],
    ["芽芽冷靜咗，諗自己嗰部分，攞起金線", "「嗰日我推佢，係我唔啱。修復第一步，承認自己做咗咩。」", "修復第一步：承認自己嗰部分。", "neutral", "芽芽攞金線反省", "kintsugi:1"],
    ["芽芽用金線修杯，同時傳訊息俾朋友", "「對唔住，下次我會行開冷靜先。仲做唔做朋友？」", "道歉三部分：承認、明白感受、講下次點做。", "neutral", "芽芽金繼修杯傳訊息", "kintsugi:2"],
    ["朋友覆訊息，兩個人和好，金線閃閃發光", "「佢覆我喇！原來修復唔係認輸，係重視段關係多過贏嗰場交。」", "彈性唔係唔跌，係跌低之後識整返好。", "friend", "朋友覆訊息，金線發光", "kintsugi:3"],
    ["隻杯修好，裂痕變成金色花紋，芽芽捧住微笑", "「裂痕唔使遮住，修好之後，段關係可以更珍貴。」", "金繼：裂痕變花紋，修復令關係更堅固。", "happy", "金繼杯修好，芽芽微笑", "kintsugi:3"],
  ]},
  "l8-help-map": { title: "背囊求助地圖", speaker: "芽芽講", scenes: [
    ["芽芽連續三星期瞓唔好，上堂想喊，背囊好重", "「我成日喊、瞓唔到，背囊重到孭唔起……是否我做得不夠好？」", "有啲重量一個人擔唔起，唔係因為你弱。", "sad", "芽芽背囊好重，傷心疲倦", "backpack:0"],
    ["芽芽打開背囊，攞出求助地圖", "「地圖有幾層：父母、老師、學校社工、輔導員，仲有熱線 18111。」", "求助地圖有幾層，一層唔得試下一層。", "neutral", "芽芽攞出求助地圖", "map:0"],
    ["芽芽照地圖傳訊息俾學校社工", "「我最近心情好差，想同你傾下，你有冇時間？」", "開口可以好簡單，寫訊息都得。", "teacher", "芽芽傳訊息，向日葵老師聆聽", "message"],
    ["第一次未有回覆，芽芽望地圖，行另一條路搵班主任", "「一條路唔通，唔代表冇人幫。地圖話我知，仲有另一條路。」", "第一次唔順，試下另一位信任嘅人。", "neutral", "芽芽照地圖行另一條路", "map:1"],
    ["社工約芽芽見面，背囊輕咗，芽芽鬆一口氣", "「原來開口冇想像中咁難，我值得被幫。」", "識求助，係最強嘅技能之一。有即時危險，打 999。", "friend", "背囊輕咗，雲朋友陪芽芽", "backpack:1"],
  ]},
  "mbip-1-autopilot": { src: "assets/asset-006.webp", alt: "芽芽緊張冒汗，覺察自動導航" },
  "mbip-2-anchor": { src: "assets/asset-004.webp", alt: "芽芽平靜坐好，錨定自己" },
  "mbip-3-thoughts-abc": { src: "assets/asset-007.webp", alt: "芽芽害怕，看見念頭" },
  "mbip-4-breathing-space": { src: "assets/asset-004.webp", alt: "芽芽平靜呼吸" },
  "mbip-5-mindful-communication": { src: "assets/asset-009.webp", alt: "雲朋友微笑，靜觀傾聽" },
  "mbip-6-positive-attention": { src: "assets/asset-005.webp", alt: "芽芽微笑，看見孩子的好" },
  "mbip-7-boundaries": { src: "assets/asset-010.webp", alt: "芽芽嬲，困難情境中穩定自己" },
  "mbip-8-integration": { src: "assets/asset-011.webp", alt: "樹家長溫柔陪伴" },
};
const DISCLAIMER = "免責聲明：本網站僅供教育及資訊分享用途，內容為個人整理與概念性討論，並不代表任何專業機構或醫療意見。本網站所提供之內容不構成專業醫療、心理或精神科之建議、診斷或治療，亦不應被視為臨床標準或用於自我診斷。本網站之概念與分類屬於簡化性框架，僅用於理解與反思，無法取代專業評估或治療。如果您或您認識的人正在經歷精神健康危機，請立即向合資格醫療專業人員尋求協助，或聯絡當地緊急服務。";
const MOOD_OPTIONS = ["良好","一般","欠佳"];
/* ===== 公開版：內容同原版一樣，但唔使安裝、唔使登入；
   打卡、工作紙、進度只留喺今次瀏覽，唔上傳、唔儲存。 ===== */
const ALL_LESSONS = LESSONS.concat(MBIP_LESSONS);
const state = {
  phase: "entry", tab: "city", zone: "city", lessonId: null, notice: "",
  lang: "zh", fontScale: 1, reduceMotion: false,
  completed: new Set(), checkins: [], worksheets: [],
  mood: "", intensity: 5, note: "", checkinError: "", bodyFeel: [], need: "",
  groundCounts: [0,0,0,0,0], relaxDone: {},
  quizPicked: {}, worksheetDraft: {}, worksheetError: "",
  enlarged: null, moodAnswers: {}, moodResult: false,
  feedbackCategory: "內容", feedbackBody: "", feedbackError: "",
  breathRunning: false, breathSeconds: 0,
  todayMood: "", avatar: "assets/asset-004.webp", night: false, rainOn: false, rewardSeen: false,
  noteDraft: {},
  screen: 0, gameView: false,
  gameId: null, gameTab: null, gameLessonId: null,
  game: { round: 0, picked: null, finished: false, stamps: {}, tried: [] },
  pauseGame: { pos: 0, dir: 1, speed: 0.1, round: 0, playing: false, msg: "", finished: false },
  starGame: { playing: false, lit: 0, left: 30, finished: false },
};
let breathTimer = null, relaxTimer = null;

function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function sentenceLines(text){
  const m = String(text).match(/[^。！？]*[。！？][」』）)]*|[^。！？]+$/g) || [text];
  return m.map(s=>s.trim()).filter(Boolean);
}
function paras(text, cls){
  return '<div class="para '+(cls||"")+'">'+sentenceLines(text).map(p=>"<p>"+esc(p)+"</p>").join("")+"</div>";
}
function sents(text, suffix){
  const lines = sentenceLines(text);
  return '<span class="sent">'+lines.map((l,i)=>"<span>"+esc(l)+(i===lines.length-1?(suffix||""):"")+"</span>").join("")+"</span>";
}
function fmtTime(d){
  return d.toLocaleString("zh-HK",{month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"});
}
function worksheetSavedHtml(w){
  if(w.answers && w.answers.length){
    return '<div class="ws-saved mt2">'+w.answers.map(function(x){
      return '<div><p class="ws-a-q">'+esc(x.q)+'</p><div class="ws-a">'+paras(x.a)+"</div></div>";
    }).join("")+"</div>";
  }
  return paras(w.body,"mt2");
}
function disclaimerHtml(){
  return '<details class="full-disclaimer"><summary>📜 完整免責聲明（按嚟展開）</summary>'
    +paras(DISCLAIMER)+"</details>";
}
function backBtn(label, tab){
  return '<button type="button" class="back" data-action="tab" data-tab="'+tab+'">← '+esc(label)+"</button>";
}
/* ===== 園區目錄架構 =====
   每個園區首頁（第 0 屏）係目錄，撳項目入活動；
   完成活動返該園區目錄首頁（顯示完成狀態），唔返入園頁／免責聲明，唔自動跳主首頁。
   免責聲明只喺入園時同意一次（關於我們可展開重溫）。
   共用頁（錄音／呼吸／身體放鬆／求助）記住嚟自邊個園區，返啱嗰個目錄。 */
const ZONE_NAMES = { city:"首頁", literacy:"海灣燈塔", lessons:"心靈草原", mindfulness:"靜觀花園", selfhelp:"工具工坊", news:"公告廣場" };
const ZONE_OF_TAB = { story:"mindfulness", characters:"mindfulness", mbip:"mindfulness", practice:"mindfulness",
  tools:"selfhelp", diary:"selfhelp", mood:"selfhelp", relax:"selfhelp", ground:"selfhelp",
  recordings:"selfhelp", help:"selfhelp", breath:"selfhelp", relaxbody:"selfhelp" };
const SHARED_TABS = ["recordings","help","breath","relaxbody"];
function currentZone(){
  return state.zone && ZONE_NAMES[state.zone] ? state.zone : (ZONE_OF_TAB[state.tab] || state.tab || "city");
}
function zoneDirName(){
  const z = currentZone();
  return z === "city" ? "首頁" : ZONE_NAMES[z] + "目錄";
}
function zoneBackLink(label){
  return '<button type="button" class="back" data-action="zone-menu">← 返' + esc(label || zoneDirName()) + "</button>";
}
function dirHead(title, desc){
  return screenHead("", title) + '<p class="small dim" style="margin-bottom:10px">' + sents(desc) + "</p>";
}
function entryHtml(icon,title,desc,tab,img){
  return '<button type="button" class="card entry" aria-label="'+esc(title)+'，入去睇" data-action="tab" data-tab="'+tab+'">'
    +(img?'<img src="'+img+'" alt="">':'<span class="ico" aria-hidden="true">'+icon+"</span>")
    +'<span class="grow"><span class="t">'+esc(title)+'</span><span class="small dim" style="display:block;margin-top:4px">'+sents(desc)+"</span></span>"
    +'<span class="arrow" aria-hidden="true">→</span></button>';
}
function landHtml(o){
  return '<button type="button" class="land" style="border-color:'+o.color+'" aria-label="'+esc(o.land)+(o.title?"："+esc(o.title):"")+'，進入查看" data-action="tab" data-tab="'+o.tab+'">'
    +'<span class="land-head" style="background:'+o.color+'"><span aria-hidden="true" style="font-size:24px;line-height:1">'+o.icon+'</span><span class="name">'+esc(o.land)+'</span><span class="no">'+esc(o.noLabel||"園區")+" "+o.no+"</span></span>"
    +'<span class="land-body"><img src="'+o.img+'" alt=""><span class="grow">'
    +(o.title?'<span class="land-title">'+esc(o.title)+"</span>":"")
    +(o.badge?'<span class="badge" style="background:'+o.soft+(o.title?"":";margin-left:0")+'">'+esc(o.badge)+"</span>":"")
    +'<span class="small dim" style="display:block;margin-top:4px">'+sents(o.desc)+"</span>"
    +(o.chips?'<span class="chips" aria-hidden="true">'+o.chips.map((c,i)=>'<span class="chip" style="background:'+o.soft+'">'+esc(c)+"</span>"+(i<o.chips.length-1?'<span class="tiny" style="font-weight:900;color:var(--dim)">→</span>':"")).join("")+"</span>":"")
    +'<span class="enter" style="background:'+o.color+'">進入 →</span>'
    +"</span></span></button>";
}
function recordingHtml(r){
  return '<li class="card"><h4 class="card-title">🎧 '+esc(r.title)+'</h4><p class="small dim mt2">'+sents(r.desc)+"</p>"
    +'<audio controls preload="metadata" src="'+r.src+'" aria-label="播放錄音：'+esc(r.title)+'"></audio></li>';
}
function recordingsList(list){
  return '<ul class="stack mt5">'+list.map(recordingHtml).join("")+"</ul>";
}
/* 錄音卡每屏最多 2 張，說明文字唔使迫埋一齊 */
function recordingsScreens(headHtml){
  const out = [];
  for(let i=0;i<RECORDINGS.length;i+=2){
    out.push((i===0?headHtml:"")+recordingsList(RECORDINGS.slice(i,i+2)));
  }
  return out;
}
function breathPhase(sec){ const m=sec%11; return m<4?"吸氣… 慢慢吸":m<5?"停一停":"呼氣… 慢慢呼出"; } /* 吸4秒·停1秒·呼6秒 */
function breathingHtml(){
  return '<section class="breathbox" aria-label="停頓橋呼吸"><h3 class="card-title">🌉 停頓橋呼吸</h3>'
    +'<p class="small" style="opacity:.85;margin-top:4px">吸氣約 4 秒 · 停 1 秒 · 呼氣約 6 秒。<br>唔舒服可以停、開眼，可隨時停止。</p>'
    +'<div class="breath-circle'+(state.breathRunning?" breathing":"")+'" id="breath-circle">'
    +(state.breathRunning?breathPhase(state.breathSeconds):"準備好未？")+"</div>"
    +(state.breathRunning?'<p class="small" id="breath-count">已呼吸 '+state.breathSeconds+" 秒 · 約 "+Math.floor(state.breathSeconds/11)+" 個回合</p>":"")
    +'<button type="button" class="breath-btn" data-action="breath">'+(state.breathRunning?"停低":"開始呼吸")+"</button></section>";
}
const BODY_FEELS = ["心跳快","胸口緊","肩膊繃緊","頭痛","胃唔舒服","手震","好攰","冇乜特別感覺"];
const NEEDS = ["休息","有人傾下","自己靜下","郁下身體","食嘢飲水","搵人幫手","未諗到"];
/* 情緒日記：一屏一步，揀完按下一頁；最後儲存，紀錄留喺自己裝置 */
function diaryStepHtml(step){
  if(step===0){
    return screenHead("工具工坊 · 情緒日記","📔 第一步：而家咩感受？")
      +'<div class="checkin-head"><img src="'+(MOOD_IMAGE[state.mood]||"assets/asset-004.webp")+'" alt="'+(state.mood?"芽芽「"+esc(state.mood)+"」嘅樣子":"芽芽平靜坐好，陪你記錄")+'">'
      +'<p class="dim">'+sents(state.mood?"唔同感受都正常，冇啱錯。揀好按下一頁。":"揀一個最接近而家感受嘅詞。")+"</p></div>"
      +'<div class="flexwrap mt5">'+MOODS.map(m=>'<button type="button" class="chipbtn coral" aria-label="感受：'+m+'" aria-pressed="'+(state.mood===m)+'" data-action="mood" data-mood="'+m+'">'+m+"</button>").join("")+"</div>";
  }
  if(step===1){
    return screenHead("工具工坊 · 情緒日記","🌡️ 第二步：感受有幾強？")
      +'<section class="card"><p class="small dim">'+sents("1 分係好輕微，10 分係好強烈。冇標準答案，憑感覺就得。")+"</p>"
      +'<label for="intensity" class="small" style="display:block;font-weight:700;margin-top:20px">強度：<span id="intensity-val">'+state.intensity+"</span> / 10 分</label>"
      +'<input id="intensity" type="range" min="1" max="10" step="1" aria-label="感受強度，1 至 10 分" value="'+state.intensity+'" data-input="intensity">'
      +'<p class="small dim mt4 center">揀好按下一頁。</p></section>';
  }
  if(step===2){
    return screenHead("工具工坊 · 情緒日記","🫀 第三步：身體有咩感覺？")
      +'<p class="small dim" style="margin-bottom:12px">'+sents("可以揀多過一樣，冇就揀「冇乜特別感覺」。")+"</p>"
      +'<div class="flexwrap">'+BODY_FEELS.map(b=>'<button type="button" class="chipbtn" aria-label="身體感覺：'+b+'" aria-pressed="'+(state.bodyFeel.indexOf(b)>=0)+'" data-action="body-feel" data-feel="'+b+'">'+b+"</button>").join("")+"</div>"
      +'<p class="small dim mt4 center">揀好按下一頁。</p>';
  }
  return screenHead("工具工坊 · 情緒日記","🌱 第四步：而家需要咩？")
    +'<div class="flexwrap">'+NEEDS.map(n=>'<button type="button" class="chipbtn" aria-label="需要：'+n+'" aria-pressed="'+(state.need===n)+'" data-action="need" data-need="'+n+'">'+n+"</button>").join("")+"</div>"
    +'<input type="text" id="checkin-note" aria-label="日記備註（可選）" placeholder="想寫先寫（可選）" value="'+esc(state.note)+'" data-input="note" style="margin-top:16px">'
    +(state.checkinError?'<p role="alert" class="small mt2" style="font-weight:700;color:var(--coral)">'+esc(state.checkinError)+"</p>":"")
    +'<button type="button" class="btn btn-coral mt4" data-action="checkin">儲存記錄 ✓</button>'
    +'<p class="small dim mt3 center">紀錄只留喺自己裝置。儲存後按下一頁睇返記錄。</p>';
}
function recordsHtml(withNote){
  if(!state.checkins.length)
    return '<p class="small dim mt2">'+sents("未有記錄。請選擇一個感受詞彙，記錄今天的狀態。")+"</p>";
  return '<ul class="stack mt4">'+state.checkins.map(c=>
    '<li class="card record-row"><img src="'+(MOOD_IMAGE[c.mood]||"assets/asset-004.webp")+'" alt="">'
    +'<span class="grow"><span style="display:block;font-weight:700">'+esc(c.mood)+(withNote&&c.note?" · "+esc(c.note):"")+'</span>'
    +(withNote&&(c.body&&c.body.length||c.need)?'<span class="tiny dim" style="display:block">'+esc([c.body&&c.body.length?"身體："+c.body.join("、"):"",c.need?"需要："+c.need:""].filter(Boolean).join(" · "))+"</span>":"")
    +'<span class="tiny dim" style="display:block">'+fmtTime(c.at)+"</span></span>"
    +'<span class="record-bar"><span style="display:block;height:100%;width:'+(c.intensity*10)+'%;background:var(--terracotta)"></span></span>'
    +'<span class="small" style="font-weight:700">'+c.intensity+" 分</span></li>").join("")+"</ul>";
}
function recordsScreens(kicker,title,withNote){
  if(!state.checkins.length) return [screenHead(kicker,title)+recordsHtml(withNote)];
  const out = [];
  for(let i=0;i<state.checkins.length;i+=6){
    const chunk = state.checkins.slice(i,i+6);
    out.push(screenHead(kicker,title+(state.checkins.length>6?" "+(Math.floor(i/6)+1)+" / "+Math.ceil(state.checkins.length/6):""))
      +'<ul class="stack" style="gap:10px">'+chunk.map(c=>
        '<li class="card record-row" style="padding:12px 16px"><img src="'+(MOOD_IMAGE[c.mood]||"assets/asset-004.webp")+'" alt="">'
        +'<span class="grow"><span style="display:block;font-weight:700">'+esc(c.mood)+(withNote&&c.note?" · "+esc(c.note):"")+'</span>'
    +(withNote&&(c.body&&c.body.length||c.need)?'<span class="tiny dim" style="display:block">'+esc([c.body&&c.body.length?"身體："+c.body.join("、"):"",c.need?"需要："+c.need:""].filter(Boolean).join(" · "))+"</span>":"")
        +'<span class="tiny dim" style="display:block">'+fmtTime(c.at)+"</span></span>"
        +'<span class="record-bar"><span style="display:block;height:100%;width:'+(c.intensity*10)+'%;background:var(--terracotta)"></span></span>'
        +'<span class="small" style="font-weight:700">'+c.intensity+" 分</span></li>").join("")+"</ul>");
  }
  return out;
}
function progressHtml(label,title,doneText,lessons,color,finishedText){
  const done = lessons.filter(l=>state.completed.has(l.id)).length;
  const next = lessons.find(l=>!state.completed.has(l.id));
  return '<section class="card mt6" aria-label="'+esc(label)+'"><div style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px">'
    +'<div><h3 class="card-title">'+esc(title)+'</h3><p class="small dim mt2">'+esc(doneText)+"</p></div>"
    +'<div class="dots" aria-hidden="true">'+lessons.map(l=>'<span style="'+(state.completed.has(l.id)?"background:"+color:"")+'"></span>').join("")+"</div></div>"
    +'<div class="progress-bar"><div style="width:'+(done/lessons.length*100)+"%;background:"+color+'"></div></div>'
    +(next
      ? '<button type="button" class="btn btn-primary mt5" data-action="lesson" data-id="'+next.id+'">'+(done===0?"開始第一課":"繼續學習")+"："+esc(next.title)+" →</button>"
      : '<p class="mt5 center" style="background:var(--bg);border-radius:16px;padding:16px 20px;font-weight:700">'+sents(finishedText)+"</p>")
    +"</section>";
}
function lessonRowHtml(l,index,color,windowEmoji){
  const done = state.completed.has(l.id);
  const img = LESSON_IMAGE[l.id];
  return '<li><button type="button" class="card lesson-row" data-action="lesson" data-id="'+l.id+'">'
    +'<span class="num" style="background:'+color+'">'+(done?"✓":index+1)+"</span>"
    +'<span class="grow"><span style="display:block;font-weight:700">'+(windowEmoji?(done?"🪟✨ ":"🪟 "):"")+esc(l.title)+"</span>"
    +'<span class="small dim" style="display:block">'+sents(l.subtitle)+"</span></span>"
    +(img&&img.src?'<img src="'+img.src+'" alt="">':"")+"</button></li>";
}

/* ===== 故事圖／情境圖：靜態場景圖 + 短故事文字 =====
   scenes 每項：[情境, 對白, 重點, 角色圖, 圖像說明, 道具]。
   場景圖用最後一幕（角色去背融入場景＋道具），文字逐幕順序顯示。
   心靈草原八站嘅故事喺 LESSON_IMAGE（每站專屬道具），其餘喺度。 */
const SCENE_IMG = {
  happy: "assets/asset-005.webp", neutral: "assets/asset-004.webp",
  sad: "assets/asset-008.webp", anxious: "assets/asset-006.webp",
  anger: "assets/asset-010.webp", fear: "assets/asset-007.webp",
  friend: "assets/asset-009.webp", parents: "assets/asset-011.webp",
  teacher: "assets/asset-017.webp", snail: "assets/asset-016.webp",
};
const SCENE_STORIES = {
  "literacy": { title: "迷霧海灣四盞燈", speaker: "芽芽講", scenes: [
    ["芽芽划船入迷霧海灣，唔知邊度係岸", "「好大霧呀……精神健康呢件事，我應該由邊度開始認識？」", "海灣有四盞燈，逐盞點著，就係精神健康素養四部分。", "anxious", "芽芽喺迷霧海灣，四盞燈未著", "lamps:0"],
    ["第一盞燈著起：瞓得好、食早餐、曬太陽", "「第一盞係精神健康知識：睡眠、活動、休息、同人連繫，都影響情緒同專注。精神健康唔係成日開心。」", "第一部分：認識情緒、壓力、睡眠同身體點互相影響。", "happy", "第一盞燈著起，芽芽照顧好自己", "lamps:1"],
    ["第二盞燈著起：朋友連續兩星期瞓唔好、冇胃口", "「第二盞係精神疾病知識同處理：變化持續又影響生活，就及早搵專業人士評估。我哋唔靠幾句就診斷，亦唔亂俾治療意見。」", "第二部分：留意持續變化，處理包括評估、治療、輔導同日常支援，由專業人士同當事人決定。", "sad", "第二盞燈著起，芽芽留意朋友持續變化", "lamps:2"],
    ["第三盞燈著起：同學笑人搵輔導員，芽芽企出嚟", "「第三盞係態度與污名：求助唔係軟弱。唔取笑、唔標籤，先聆聽同陪伴——我喺度，你想講，我會聽。」", "第三部分：分辨迷思同事實，用尊重嘅語言減少污名。", "neutral", "第三盞燈著起，芽芽糾正求助迷思", "lamps:3"],
    ["第四盞燈著起，霧散開，芽芽陪朋友搵學校社工", "「第四盞係求助效能：知幾時、何處、點開口。『我最近成日喊、瞓唔到，想同你傾下，你有冇時間？』第一次唔順，再試另一位信任嘅人；有即時危險打 999。」", "第四部分：求助效能——幾時搵、何處搵、點開口，唔順識再試。", "happy", "四盞燈全著，霧散，芽芽陪朋友求助", "lamps:4"],
  ]},
  "mindfulness": { title: "靜觀三工具", speaker: "芽芽講", scenes: [
    ["芽芽坐喺草坪，個腦好多諗法，攞出三件靜觀工具", "「我個腦停唔到。唔緊要，我有三件工具：錨點、呼吸空間、身體掃描。」", "靜觀三工具，唔舒服可以停、開眼。", "anxious", "芽芽攞出靜觀三工具", "tools:0"],
    ["第一件工具：芽芽感受雙腳踩地，雙手放喺膝頭", "「錨點：腳底踩實地面，感覺重量同溫度，心就有個位停低。」", "錨點幫注意力返嚟身體。", "neutral", "芽芽用錨點，雙腳踩地", "anchor"],
    ["第二件工具：芽芽跟住呼吸，吸氣、呼氣，諗法好似雲飄過", "「呼吸空間：吸氣……呼氣……諗法嚟咗又會走，唔使捉住佢。」", "留意到分心，再輕輕返嚟，就係練習。", "neutral", "芽芽用呼吸空間，雲慢慢飄過", "breath"],
    ["第三件工具：芽芽由頭到腳，逐個部位慢慢留意", "「身體掃描：緊、鬆、熱、重，我只是留意，不批判。」", "身體掃描訓練注意力同覺察。", "neutral", "芽芽做身體掃描，逐個部位留意", "bodyscan"],
    ["芽芽張開眼，收好三件工具，輕輕笑", "「而家呢一刻，我喺度。三件工具隨身帶住，隨時用得。」", "活在當下，一次一啖氣。", "happy", "芽芽收好三工具，微笑", "tools:1"],
  ]},
  "selfhelp": { title: "工具箱：日記、放鬆、求救鐘", speaker: "芽芽講", scenes: [
    ["芽芽連續幾晚瞓唔好，好攰，打開工具箱", "「我瞓唔好、冇精神。唔係我做得唔夠好，係身體俾我訊號。」", "持續瞓唔好、冇精神，值得認真對待。工具箱有三樣嘢。", "sad", "芽芽疲倦，打開工具箱", "toolbox:0"],
    ["工具箱第一樣：芽芽打開情緒日記，寫低今日感受", "「今日係疲倦加擔心，6 分。寫低佢，感受就清楚啲。」", "情緒日記：俾感受一個名，留意變化。", "neutral", "芽芽寫情緒日記", "diary"],
    ["工具箱第二樣：芽芽坐低慢慢呼吸，聽輕音樂休息", "「吸氣……呼氣……俾自己休息，唔係偷懶。」", "放鬆工具：呼吸、音樂、休息、郁下身。", "neutral", "芽芽用放鬆工具呼吸休息", "relax"],
    ["工具箱第三樣：芽芽望住求救鐘，諗起可以搵邊個", "「如果持續唔好，我會敲求救鐘：老師、學校社工、輔導員，或者打 18111。有即時危險，即刻打 999。」", "求救鐘：知幾時、何處求助，唔使獨自承受。", "teacher", "芽芽望住求救鐘，向日葵老師聆聽", "bell"],
    ["芽芽孭起工具箱，同朋友一齊行，鬆一口氣", "「日記、放鬆、求救鐘，工具箱帶住。原來講出嚟，冇想像中咁難。」", "識求助，係照顧自己嘅能力。", "friend", "芽芽孭工具箱，雲朋友陪住行", "toolbox:1"],
  ]},
  "news": { title: "芽芽睇公布欄", speaker: "芽芽講", scenes: [
    ["芽芽企喺樂園公布欄前面", "「有冇新講座或者工作坊呢？等我睇清楚先。」", "活動公布會放喺呢一頁，寫明日期、時間同地點。", "neutral", "芽芽平靜望住公布欄"],
    ["公布欄暫時未有新活動", "「暫時未有呀，唔緊要，我遲啲再返嚟睇。」", "未有活動嗰陣，可以先去其他園區睇故事圖、進行互動練習。", "snail", "蝸牛鄰居慢慢行，唔使急"],
    ["芽芽記低要留意嘅日子", "「有活動嗰陣，我要睇清楚點報名，唔好錯過。」", "報名前睇清楚對象、名額同截止日期。", "happy", "芽芽微笑，記低活動日子"],
    ["芽芽向其他園區行去", "「等消息嘅時候，都可以照顧好自己。」", "慢慢嚟，今日都可以自由選擇去邊個園區。", "friend", "雲朋友陪芽芽去其他園區"],
  ]},
  "mbip-1-autopilot": { title: "看見自動導航", speaker: "家長講", scenes: [
    ["陪孩子做功課，不到十分鐘便開始催促", "「快啲啦！點解咁慢㗎？」話一出口，才發現自己又催促了。", "壓力一來，催促、說教、責罵會自動彈出，這就是自動導航。", "anxious", "芽芽緊張，家長進入自動導航"],
    ["家長留意自己的肩膊和呼吸", "「原來催促之前，我肩膊會先繃緊，呼吸變淺。」", "身體往往比說話更早發訊號。", "neutral", "芽芽平靜，留意身體感覺"],
    ["家長做身體掃描，逐個部位留意", "「緊、鬆、熱、重……我只是留意，不批判。」", "身體掃描訓練的，正是教養中最需要的注意力。", "neutral", "芽芽平靜做身體掃描"],
    ["下一次肩膊繃緊，家長先放鬆呼吸", "「自動導航啟動了。先呼吸三口，再開口。」", "看見警號，便有機會在反應之前停一停。", "happy", "芽芽微笑，家長先穩定自己", "bodyscan"],
  ]},
  "mbip-2-anchor": { title: "錨定自己", speaker: "家長講", scenes: [
    ["早上趕出門，孩子賴床，家長就快失控", "「又賴床！我真係好嬲呀！」", "心很容易被怒氣帶走，先要煞車。", "anger", "芽芽嬲，家長就快失控"],
    ["家長感受雙腳踩地的重量", "「腳底踩實地面，呼吸三口，我先穩定自己。」", "錨點就是衝突中的煞車：雙腳、雙手、坐姿、呼吸。", "neutral", "芽芽平靜，感受雙腳踩地"],
    ["家長用 STOP：停、呼吸、觀察", "「孩子其實未睡醒，我其實怕遲到。」", "S 停下來，T 用錨點呼吸，O 觀察身體、情緒與孩子。", "neutral", "芽芽平靜觀察"],
    ["家長平穩地開口", "「還有十分鐘，我在門口等你。」", "P 有意識地選擇回應，說話自然不同。", "happy", "芽芽微笑，家長平穩回應", "anchor"],
  ]},
  "mbip-3-thoughts-abc": { title: "念頭不是事實", speaker: "家長講", scenes: [
    ["孩子頂嘴，家長腦中彈出一句話", "「佢係故意同我作對！」", "這是念頭，還是事實？", "anger", "芽芽嬲，家長被念頭帶走"],
    ["家長停一停，為情緒命名", "「我而家好嬲，嬲到 7 分。先覺察身體感受。」", "覺察身體、為情緒命名，是第一步。", "neutral", "芽芽平靜，為情緒命名"],
    ["家長用 ABC 看整件事", "「前因、行為、結果是一個循環，不是一個人全錯。」", "看見循環，才有機會在自己那一環作出不同選擇。", "neutral", "芽芽平靜看行為全貌"],
    ["家長換一個角度回應孩子", "「佢可能攰、可能唔識表達，唔一定係作對。」", "觀察念頭：是事實，還是推測？", "friend", "雲朋友陪伴，家長換角度", "ribbon:3"],
  ]},
  "mbip-4-breathing-space": { title: "呼吸空間", speaker: "家長講", scenes: [
    ["孩子玩手機不肯停，家長怒氣上升", "「講極都唔聽，我真係忍唔住喇！」", "反應之前，先創造一個空間。", "anger", "芽芽嬲，家長怒氣上升"],
    ["家長停下來，覺察想法、情緒、身體", "「我有嬲嘅想法、繃緊嘅身體，全部都留意到。」", "呼吸空間第一步：覺察當下的一切。", "neutral", "芽芽平靜覺察當下"],
    ["家長聚焦呼吸，再擴展覺察至全身", "「吸氣、呼氣……慢慢擴展到全身。」", "聚焦呼吸，再擴展覺察，心便安定下來。", "neutral", "芽芽平靜呼吸"],
    ["家長給出清楚指令", "「請你而家將手機放喺枱面，然後去刷牙。」", "清楚指令：動作＋地點＋時間。", "happy", "芽芽微笑，家長清楚回應", "breath"],
  ]},
  "mbip-5-mindful-communication": { title: "靜觀傾聽", speaker: "家長講", scenes: [
    ["孩子放學回家，一臉不開心", "「今日發生咩事呀？快啲講啦！」催問只會令孩子更收埋。", "先停下來，轉身看著孩子。", "sad", "芽芽傷心，唔想講嘢"],
    ["家長錨定身體，靜靜聆聽不打斷", "「我唔急住俾意見，先聽晒佢講。」", "錨定身體，傾聽不打斷。", "neutral", "芽芽平靜，家長靜靜聆聽"],
    ["家長反映孩子的感受", "「我聽到你覺得好委屈，係咪呀？」", "反映感受：「我聽到你覺得……」", "friend", "雲朋友陪伴，感受被聽見"],
    ["孩子平靜下來，家長才給建議", "「你想我陪你諗辦法，定係聽你講就夠？」", "冷靜後再給建議，孩子才聽得入耳。", "happy", "芽芽微笑，親子溝通順暢", "breath"],
  ]},
  "mbip-6-positive-attention": { title: "看見孩子的好", speaker: "家長講", scenes: [
    ["家長發現自己只留意孩子做錯的事", "「我成日只係鬧佢，佢做啱嗰陣我冇出聲。」", "正向注意：訓練一雙欣賞的眼睛。", "neutral", "芽芽平靜，家長反省"],
    ["家長留意孩子做對的時刻", "「佢今日自己收好書包，我要即刻話佢知。」", "看見孩子做對的時刻，不要等。", "happy", "芽芽微笑，孩子做對了"],
    ["家長具體稱讚孩子的行為", "「你自己收好書包，仲記得帶水樽，好有責任感。」", "具體稱讚：描述行為，不只是說「乖」。", "happy", "芽芽開心，被具體稱讚"],
    ["孩子更願意合作，親子關係變暖", "「即時回饋，好行為就會慢慢強化。」", "即時回饋，強化好行為。", "parents", "樹家長溫柔陪伴孩子", "flower"],
  ]},
  "mbip-7-boundaries": { title: "困難情境中的界線", speaker: "家長講", scenes: [
    ["孩子在公眾地方大吵大鬧，家長好尷尬", "「咁多人望住，我真係好想鬧佢！」", "困難情境中，先調節自己。", "anger", "芽芽嬲，家長感到尷尬"],
    ["家長先接地，感受雙腳和呼吸", "「先接地，錨點呼吸，唔好俾情緒推住走。」", "先接地：錨點或靜心步行。", "neutral", "芽芽平靜接地"],
    ["家長反映孩子狀態，指出具體行為", "「你好攰、好嬲，但唔可以打人。」", "反映狀態，再指出具體行為。", "neutral", "芽芽平靜，家長溫和堅定"],
    ["家長冷靜說明後果，守住界線", "「如果你再打人，我哋就要離開呢度，返屋企休息。」", "冷靜說明後果，界線清晰又溫和。", "parents", "樹家長溫柔而堅定", "anchor"],
  ]},
  "mbip-8-integration": { title: "整合與維持", speaker: "家長講", scenes: [
    ["八課將完，家長回望自己的改變", "「我唔再咁易自動催促，識得先停一停。」", "整合所學，看見自己的成長。", "happy", "芽芽微笑，家長看見成長"],
    ["家長做慈心靜觀，先善待自己", "「照顧孩子之前，我都要善待自己。」", "慈心靜觀，先善待自己。", "neutral", "芽芽平靜，善待自己"],
    ["家長選 5 件工具放入自己的工具箱", "「呼吸、錨點、STOP、反映感受、具體稱讚，呢 5 件最啱我。」", "選 5 件工具，放入屬於你的工具箱。", "neutral", "芽芽平靜整理工具箱"],
    ["家長為未來情境預演，訂立自我照顧計劃", "「下次困難嚟到，我知自己可以點做。」", "預演應對，訂立自我照顧計劃，維持練習。", "parents", "樹家長陪伴，展望未來", "toolbox:1"],
  ]},
};

/* 場景道具：同劇情扣連（燈、波、偵測燈、絲帶、泡泡、花盆、石磚、金繼杯、背囊地圖、工具箱），靜態顯示 */
function scenePropHtml(prop){
  const parts = String(prop).split(":"), kind = parts[0], n = Number(parts[1] || 0);
  const T = function(x,y,t,size,fill){ return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+(size||15)+'" font-weight="900" fill="'+(fill||"#33415E")+'">'+t+'</text>'; };
  let g = "";
  if(kind === "lamps"){
    const labels = ["精神健康","疾病處理","態度污名","求助效能"];
    g = '<g class="drift" opacity="'+Math.max(.12,.9-n*.2)+'"><ellipse cx="70" cy="58" rx="72" ry="24" fill="#C9D6E2"/><ellipse cx="168" cy="42" rx="76" ry="22" fill="#B9CBDC"/><ellipse cx="120" cy="82" rx="96" ry="24" fill="#D5E1EC"/></g>';
    labels.forEach(function(lb,i){
      const x = 34 + i*58, lit = i < n;
      g += '<rect x="'+(x-4)+'" y="86" width="8" height="48" rx="3" fill="#5B4632"/>'
        + (lit ? '<polygon points="'+x+',66 '+(x+44)+',52 '+(x+44)+',80" fill="rgba(246,196,83,.4)" class="glow"/>' : "")
        + '<circle cx="'+x+'" cy="72" r="16" fill="'+(lit?"#F6C453":"#C3CEDA")+'" stroke="#8A5A1E" stroke-width="3"'+(lit?' class="glow"':"")+'/>'
        + T(x,152,lb,13.5);
    });
  } else if(kind === "wave"){
    const cols = n===0 ? ["#9AA7B4","#B4BEC9","#8B98A6"] : ["#5B8DEF","#E8836B","#F2A7C3"];
    g = '<g class="drift">' + cols.map(function(c,i){
      return '<path d="M6 '+(58+i*30)+' Q 48 '+(34+i*30)+' 90 '+(58+i*30)+' T 174 '+(58+i*30)+' T 258 '+(58+i*30)+'" fill="none" stroke="'+c+'" stroke-width="11" stroke-linecap="round"/>';
    }).join("") + "</g>" + T(120,152,n===0?"一團灰色嘅煩躁":"顏色分開，感受分開",15);
  } else if(kind === "tags"){
    const tags = [["孤單","#5B8DEF",52,58],["失望","#E8836B",132,44],["擔心","#B85A9E",196,72],["6 分","#2F6F5E",112,112]];
    g = tags.map(function(t,i){ return '<g class="bob" style="animation-delay:'+(i*.5)+'s"><rect x="'+(t[2]-34)+'" y="'+(t[3]-19)+'" width="68" height="38" rx="19" fill="'+t[1]+'"/>'+T(t[2],t[3]+6,t[0],17,"#fff")+"</g>"; }).join("");
  } else if(kind === "scale"){
    g = '<rect x="34" y="62" width="172" height="24" rx="12" fill="#E4E9EF"/>'
      + '<rect x="34" y="62" width="103" height="24" rx="12" fill="#E8A13D" class="glow"/>'
      + [1,3,5,7,9].map(function(v){ return T(34+v*17.2,108,String(v),13,"#6B7A8A"); }).join("")
      + T(120,44,"感受強度",16) + T(120,140,"6 分，唔係 10 分",16,"#9C6B24");
  } else if(kind === "detector"){
    const items = [["拳頭握實",52],["牙關咬緊",120],["心跳加快",188]];
    g = items.map(function(it,i){
      const on = i < n;
      return '<circle cx="'+it[1]+'" cy="66" r="27" fill="'+(on?"#E4572E":"#8FC7A6")+'" stroke="#fff" stroke-width="4"'+(on?' class="glow"':"")+'/>'
        + T(it[1],73,on?"!":"✓",24,"#fff") + T(it[1],122,it[0],14.5);
    }).join("") + T(120,150,n>=3?"身體偵測燈著咗":"燈慢慢熄返",15,n>=3?"#C24E2E":"#2F6F5E");
  } else if(kind === "drink"){
    g = '<g class="bob"><path d="M88 42 h64 l-8 92 a8 8 0 0 1 -8 7 h-32 a8 8 0 0 1 -8 -7 Z" fill="#DFF2F7" stroke="#5E97AD" stroke-width="4"/>'
      + '<path d="M92 74 h56 l-4 58 h-48 Z" fill="#7FB6C9"/><path d="M126 42 L148 10" stroke="#E8836B" stroke-width="7" stroke-linecap="round"/></g>'
      + T(120,156,"放低手掣，飲啖水",15);
  } else if(kind === "bridge" || kind === "stones"){
    const labels = ["事實","感受","需要","請求"], lit = kind==="bridge" ? 4 : n;
    g = '<path d="M4 128 Q120 84 236 128" fill="none" stroke="#8A5A33" stroke-width="13" stroke-linecap="round"/>'
      + '<path d="M4 112 Q120 68 236 112" fill="none" stroke="#C9A86A" stroke-width="5" stroke-linecap="round"/>';
    labels.forEach(function(lb,i){
      const x = 38+i*55, y = 112 - Math.sin((i+.5)/4*Math.PI)*26, on = i < lit;
      g += '<ellipse cx="'+x+'" cy="'+y+'" rx="27" ry="17" fill="'+(on?"#F6C453":"#C3CEDA")+'" stroke="#8A5A1E" stroke-width="3"/>'+T(x,y+6,lb,15,on?"#5B4632":"#5B6B7A");
    });
    g += T(120,154,kind==="bridge"?"行過停頓橋":"逐塊石磚行過去",15);
  } else if(kind === "ribbon"){
    const words = ["暫停","吸氣……","呼氣……","可以回應喇"];
    g = '<g class="breathe"><path d="M18 92 C66 44 96 128 132 82 C162 44 196 66 224 48 L224 86 C196 104 164 84 136 118 C100 158 62 84 18 126 Z" fill="#F2A7C3" stroke="#D96C8C" stroke-width="3"/>'
      + '<circle cx="120" cy="84" r="30" fill="#FFF7E8" stroke="#D96C8C" stroke-width="3"/>'+T(120,91,"停",24,"#C24E6E")+"</g>"
      + T(120,154,words[Math.min(n,3)],16,"#C24E6E");
  } else if(kind === "bubble"){
    if(n === 0){
      g = '<g class="bob"><ellipse cx="120" cy="72" rx="86" ry="52" fill="#333A45"/><ellipse cx="62" cy="112" rx="30" ry="20" fill="#333A45"/><ellipse cx="182" cy="112" rx="30" ry="20" fill="#333A45"/>'
        + T(120,66,"「佢冇覆我」",19,"#fff")+T(120,94,"「一定討厭我」",19,"#F2A7C3")+"</g>"+T(120,152,"黑色泡泡：一個想法",15);
    } else if(n === 1){
      g = '<g class="bob"><ellipse cx="62" cy="72" rx="56" ry="44" fill="#DCE9E2" stroke="#2F6F5E" stroke-width="3"/>'+T(62,66,"事實",18,"#2F6F5E")+T(62,90,"兩個鐘未覆",13.5)+"</g>"
        + '<g class="bob" style="animation-delay:.6s"><ellipse cx="180" cy="72" rx="56" ry="44" fill="#333A45"/>'+T(180,66,"猜測",18,"#fff")+T(180,90,"討厭我？",13.5,"#F2A7C3")+"</g>"
        + T(120,148,"分開事實同猜測",15);
    } else {
      g = '<g class="drift"><ellipse cx="76" cy="66" rx="52" ry="36" fill="#EAF4FB" stroke="#7FB6C9" stroke-width="3"/>'+T(76,72,"可能忙緊",15,"#3E6B7A")
        + '<ellipse cx="172" cy="96" rx="48" ry="32" fill="#FDF0F3" stroke="#F2A7C3" stroke-width="3"/>'+T(172,102,"可能補習",15,"#C24E6E")+"</g>"
        + T(120,152,"仲有其他可能",15);
    }
  } else if(kind === "magnifier"){
    g = '<g class="bob"><circle cx="104" cy="70" r="46" fill="rgba(223,242,247,.75)" stroke="#5B4632" stroke-width="7"/>'
      + '<line x1="138" y1="104" x2="182" y2="142" stroke="#5B4632" stroke-width="13" stroke-linecap="round"/>'
      + T(104,64,"證據？",18)+T(104,90,"昨日約食飯",13.5)+"</g>"+T(96,154,"小偵探搵證據",15);
  } else if(kind === "pot" || kind === "flower"){
    g = '<path d="M78 96 h84 l-10 52 a8 8 0 0 1 -8 6 h-48 a8 8 0 0 1 -8 -6 Z" fill="#C96F4A" stroke="#9C4A2E" stroke-width="3"/>'
      + '<rect x="70" y="82" width="100" height="18" rx="8" fill="#E8836B"/>';
    if(kind === "flower" || n >= 1){
      g += '<g class="grow"><path d="M120 84 V44" stroke="#2F6F5E" stroke-width="6" stroke-linecap="round"/>'
        + '<path d="M120 62 Q92 62 86 40 Q112 42 120 62Z" fill="#5FA877"/>'
        + [0,72,144,216,288].map(function(a){ const r=a*Math.PI/180; return '<ellipse cx="'+(120+17*Math.cos(r))+'" cy="'+(34+17*Math.sin(r))+'" rx="13" ry="9" fill="#F2A7C3" stroke="#D96C8C" stroke-width="2" transform="rotate('+a+' '+(120+17*Math.cos(r))+' '+(34+17*Math.sin(r))+')"/>'; }).join("")
        + '<circle cx="120" cy="34" r="10" fill="#F6C453"/></g>'+T(120,156,"揀啱路，花慢慢開",15,"#C24E6E");
    } else {
      g += '<g class="bob"><ellipse cx="120" cy="66" rx="13" ry="18" fill="#8A5A33"/><path d="M120 52 Q104 36 92 40 Q104 54 120 52Z" fill="#5FA877"/></g>'
        + T(120,156,"種子需要：保住面子，唔打交",14.5);
    }
  } else if(kind === "paths"){
    const ps = [["鬧返轉頭","#E4572E",38],["唔出聲走","#8B98A6",120],["笑住回應","#2F6F5E",202]];
    g = ps.map(function(pp){
      return '<path d="M120 146 Q'+pp[2]+' 108 '+pp[2]+' 58" fill="none" stroke="'+pp[1]+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 12"/>'
        + '<rect x="'+(pp[2]-37)+'" y="18" width="74" height="34" rx="17" fill="'+pp[1]+'"/>'+T(pp[2],40,pp[0],14.5,"#fff");
    }).join("") + T(120,158,"花盆前面，三條路",15);
  } else if(kind === "kintsugi"){
    g = '<path d="M62 44 h116 l-12 78 a14 14 0 0 1 -14 12 h-64 a14 14 0 0 1 -14 -12 Z" fill="#F4EFE4" stroke="#8A7A5C" stroke-width="4"/>'
      + '<path d="M178 62 q34 8 22 34 q-9 20 -34 16" fill="none" stroke="#8A7A5C" stroke-width="6"/>';
    if(n === 0){
      g += '<path d="M104 44 l12 26 l-16 18 l14 24 l-8 22" fill="none" stroke="#5B4632" stroke-width="4"/>'+T(120,156,"隻杯裂咗：吵完大鑊",15);
    } else {
      g += '<path d="M104 44 l12 26 l-16 18 l14 24 l-8 22" fill="none" stroke="#D9A441" stroke-width="6" class="glow"/>'
        + (n>=2 ? '<path d="M66 78 q30 14 52 4 q34 -14 54 6" fill="none" stroke="#D9A441" stroke-width="5" class="glow"/>' : "")
        + (n>=3 ? '<circle cx="86" cy="60" r="6" fill="#F2A7C3"/><circle cx="150" cy="104" r="6" fill="#F2A7C3"/>' : "")
        + T(120,156,n>=3?"金繼修杯：裂痕變花紋":"用金線，一步步修復",15,"#9C6B24");
    }
  } else if(kind === "backpack"){
    const heavy = n === 0;
    g = '<g class="bob"><rect x="66" y="38" width="108" height="104" rx="34" fill="'+(heavy?"#6B7A8A":"#E8A13D")+'" stroke="#5B4632" stroke-width="4"/>'
      + '<rect x="92" y="78" width="56" height="44" rx="16" fill="#FFF7E8" stroke="#5B4632" stroke-width="3"/>'
      + '<path d="M92 40 q28 -26 56 0" fill="none" stroke="#5B4632" stroke-width="7"/>'
      + T(120,106,heavy?"好重":"輕咗",18,heavy?"#5B6B7A":"#9C6B24")+"</g>"
      + (heavy ? '<circle cx="52" cy="52" r="17" fill="#333A45"/><circle cx="192" cy="46" r="14" fill="#333A45"/>' : "")
      + T(120,156,heavy?"一個人孭，孭唔起":"有人分擔，行得遠啲",15);
  } else if(kind === "map"){
    g = '<rect x="26" y="24" width="188" height="112" rx="14" fill="#FDF6E3" stroke="#C9A86A" stroke-width="4"/>'
      + '<path d="M44 112 C84 66 118 104 148 62 C164 40 184 44 198 34" fill="none" stroke="#E4572E" stroke-width="5" stroke-dasharray="9 8" stroke-linecap="round" class="'+(n?"drift":"")+'"/>'
      + '<circle cx="44" cy="112" r="9" fill="#5B8DEF" stroke="#fff" stroke-width="3"/>'
      + '<path d="M198 16 l4 12 l12 1 l-10 8 l3 12 l-9 -7 l-10 7 l3 -12 l-10 -8 l12 -1Z" fill="#F6C453" stroke="#B98A4A" stroke-width="2"/>'
      + T(78,52,"老師 · 社工",14)+T(150,124,"熱線 18111",14,"#C24E2E")+T(120,154,n?"一條唔通，行另一條":"背囊入面嘅求助地圖",15);
  } else if(kind === "message"){
    g = '<g class="bob"><rect x="34" y="34" width="172" height="84" rx="22" fill="#DCE9E2" stroke="#2F6F5E" stroke-width="3"/>'
      + '<polygon points="76,118 76,144 112,118" fill="#DCE9E2"/>'
      + T(120,68,"我最近心情好差",17,"#24513F")+T(120,96,"想同你傾下，有冇時間？",15,"#24513F")+"</g>"
      + T(120,158,"傳訊息，都係開口",15);
  } else if(kind === "tools"){
    const ts = [["錨點","#5B8DEF",48],["呼吸空間","#2F6F5E",120],["身體掃描","#B85A9E",192]];
    g = ts.map(function(t,i){ return '<g class="bob" style="animation-delay:'+(i*.5)+'s"><rect x="'+(t[2]-36)+'" y="46" width="72" height="58" rx="16" fill="'+t[1]+'"/>'+T(t[2],80,t[0],15,"#fff")+"</g>"; }).join("")
      + T(120,140,n?"三件工具，隨身帶住":"靜觀三工具",16);
  } else if(kind === "anchor"){
    g = '<g class="swing"><circle cx="120" cy="30" r="13" fill="none" stroke="#5B6ABF" stroke-width="6"/>'
      + '<line x1="120" y1="43" x2="120" y2="118" stroke="#5B6ABF" stroke-width="8" stroke-linecap="round"/>'
      + '<line x1="88" y1="62" x2="152" y2="62" stroke="#5B6ABF" stroke-width="7" stroke-linecap="round"/>'
      + '<path d="M66 96 q6 34 54 34 q48 0 54 -34 M66 96 l-4 20 M66 96 l20 4 M174 96 l4 20 M174 96 l-20 4" fill="none" stroke="#5B6ABF" stroke-width="8" stroke-linecap="round"/></g>'
      + T(120,154,"雙腳踩地，錨定自己",15,"#5B6ABF");
  } else if(kind === "breath"){
    g = '<g class="breathe"><circle cx="120" cy="78" r="48" fill="rgba(143,199,166,.55)" stroke="#2F6F5E" stroke-width="4"/>'
      + '<circle cx="120" cy="78" r="30" fill="rgba(255,255,255,.75)"/>'+T(120,85,"呼吸",19,"#24513F")+"</g>"
      + T(120,150,"呼吸空間：吸……呼……",15,"#2F6F5E");
  } else if(kind === "bodyscan"){
    const ys = [30,58,86,112];
    g = '<ellipse cx="120" cy="30" rx="22" ry="20" fill="#F4EFE4" stroke="#B85A9E" stroke-width="3"/>'
      + '<path d="M96 54 q24 -10 48 0 l8 58 q-32 12 -64 0Z" fill="#F4EFE4" stroke="#B85A9E" stroke-width="3"/>'
      + ys.map(function(y,i){ return '<circle cx="120" cy="'+y+'" r="8" fill="#F2A7C3" class="glow" style="animation-delay:'+(i*.7)+'s"/>'; }).join("")
      + T(188,84,"逐個部位",14.5,"#B85A9E")+T(188,106,"慢慢留意",14.5,"#B85A9E")+T(120,150,"身體掃描",15,"#B85A9E");
  } else if(kind === "toolbox"){
    g = '<g class="bob"><rect x="42" y="66" width="156" height="72" rx="16" fill="#C96F4A" stroke="#9C4A2E" stroke-width="4"/>'
      + '<rect x="42" y="52" width="156" height="26" rx="13" fill="#E8836B" stroke="#9C4A2E" stroke-width="3"/>'
      + '<path d="M88 52 q32 -30 64 0" fill="none" stroke="#5B4632" stroke-width="7"/>'
      + '<rect x="104" y="84" width="32" height="24" rx="6" fill="#F6C453" stroke="#B98A4A" stroke-width="3"/></g>'
      + T(120,156,n?"工具箱帶住，隨時用":"打開工具箱",15,"#9C4A2E");
  } else if(kind === "diary"){
    g = '<g class="bob"><rect x="66" y="22" width="108" height="118" rx="12" fill="#FFF7E8" stroke="#9C6B24" stroke-width="4"/>'
      + '<rect x="66" y="22" width="20" height="118" fill="#E8A13D"/>'
      + [52,76,100].map(function(y){ return '<line x1="98" y1="'+y+'" x2="158" y2="'+y+'" stroke="#C9B18C" stroke-width="5" stroke-linecap="round"/>'; }).join("")
      + T(128,40,"情緒日記",15,"#9C6B24")+"</g>"+T(120,156,"寫低感受，俾佢一個名",15);
  } else if(kind === "relax"){
    g = '<g class="breathe"><circle cx="120" cy="76" r="50" fill="rgba(127,182,201,.45)" stroke="#3E6B7A" stroke-width="4"/>'
      + '<path d="M84 84 q18 -22 36 0 t36 0" fill="none" stroke="#3E6B7A" stroke-width="6" stroke-linecap="round"/>'
      + T(120,58,"放鬆",18,"#3E6B7A")+"</g>"+T(120,150,"呼吸、音樂、休息",15,"#3E6B7A");
  } else if(kind === "bell"){
    g = '<g class="swing"><path d="M120 26 a44 44 0 0 1 44 44 c0 26 10 34 16 40 H60 c6 -6 16 -14 16 -40 a44 44 0 0 1 44 -44Z" fill="#F6C453" stroke="#B98A4A" stroke-width="4"/>'
      + '<circle cx="120" cy="124" r="11" fill="#B98A4A"/><circle cx="120" cy="20" r="8" fill="#B98A4A"/></g>'
      + T(120,154,"求救鐘：18111 · 緊急 999",15,"#C24E2E");
  }
  return '<span class="scene-prop" aria-hidden="true"><svg viewBox="0 0 240 160">'+g+"</svg></span>";
}

function storyCardHtml(id, color, soft, range, partLabel){
  const story = SCENE_STORIES[id] || LESSON_IMAGE[id];
  if(!story || !story.scenes) return "";
  const last = story.scenes[story.scenes.length - 1];
  const key = last[3];
  const partnerKeys = ["friend","teacher","parents","snail"];
  const isPartner = partnerKeys.indexOf(key) >= 0;
  const prop = last[5] || "";
  const stageCls = (id==="literacy"||id==="selfhelp") ? "sea"
    : (id==="news"||id.indexOf("mbip-")===0) ? "warm" : "";
  const kind = id.indexOf("mbip-")===0 ? "情境圖" : "故事圖";
  const yayaImg = isPartner ? SCENE_IMG.neutral : SCENE_IMG[key];
  const solo = (!isPartner && !prop) ? " solo" : "";
  const long = story.scenes.reduce(function(n,sc){return n+sc[0].length+sc[1].length;},0) > 240;
  const start = range ? range[0] : 0, end = range ? range[1] : story.scenes.length;
  return '<section class="story-card'+(long?" long":"")+'" aria-label="'+kind+'：'+esc(story.title)+'" style="border-color:'+color+'">'
    +'<div class="story-card-head"><h3>📖 '+esc(story.title)+'</h3>'
    +'<span class="story-tag" style="background:'+color+'">'+kind+(partLabel?" "+partLabel:"")+'</span></div>'
    +'<div class="scene-stage '+stageCls+(prop?" has-prop":"")+'" role="img" aria-label="'+esc(last[4])+'">'
    +(prop?"":'<span class="scene-cloud" aria-hidden="true"></span><span class="scene-cloud c2" aria-hidden="true"></span>')
    +(prop?scenePropHtml(prop):"")
    +'<img class="scene-actor scene-yaya'+solo+'" src="'+yayaImg+'" alt="">'
    +(isPartner?'<img class="scene-actor scene-partner" src="'+SCENE_IMG[key]+'" alt="">':"")
    +'</div>'
    +'<div class="story-text">'+story.scenes.slice(start,end).map(function(sc,j){
        const i = start + j;
        const ctx = /[。！？…]$/.test(sc[0]) ? sc[0] : sc[0]+"。";
        return '<p><span class="story-no" style="background:'+color+'" aria-hidden="true">'+(i+1)+'</span>'
          +'<span class="ctx">'+esc(ctx)+'</span><span class="dialogue">'+esc(sc[1])+'</span></p>';
      }).join("")+'</div></section>';
}

/* 故事分頁：每屏最多 3 段、文字量有上限，字體唔使縮細都一屏睇晒。
   長對白（海灣燈塔）自動 2 段一屏，短故事 3 段一屏。內容一段唔刪。 */
function storyRanges(id){
  const story = SCENE_STORIES[id] || LESSON_IMAGE[id];
  if(!story || !story.scenes) return [];
  const ranges = []; let start = 0;
  while(start < story.scenes.length){
    let end = start, chars = 0;
    while(end < story.scenes.length && end - start < 3){
      const len = story.scenes[end][0].length + story.scenes[end][1].length;
      if(end > start && chars + len > 185) break;
      chars += len; end++;
    }
    ranges.push([start, end]); start = end;
  }
  return ranges;
}
function storyScreens(id, color, soft, headHtml){
  const ranges = storyRanges(id);
  if(!ranges.length) return [headHtml || ""];
  return ranges.map(function(r, i){
    return (i===0 ? (headHtml||"") : "")
      + storyCardHtml(id, color, soft, r, ranges.length>1 ? (i+1)+" / "+ranges.length : "");
  });
}

/* ===== 互動練習 ===== */
const GAMES = {
  literacygame: { title: "海灣燈塔分支劇場", icon: "🌊", color: "#E3E7F7", district: "海灣燈塔", desc: "跟芽芽行一轉校園。每幕你揀點行，結局唔止一個。" },
  emotion: { title: "感受分支劇場", icon: "🔍", color: "#F7E3D7", district: "覺察塔", desc: "感受冇啱錯。揀一個最似你嘅，睇下之後點。" },
  pausebridge: { title: "停頓橋煞車", icon: "🌉", color: "#F3E8D2", district: "停頓橋", desc: "指針移動時，請在冷靜區按下「停」。未有停中亦可再次嘗試。" },
  thoughtfact: { title: "想法定事實？", icon: "🧠", color: "#E3E7F7", district: "停頓橋", desc: "腦入面把聲唔一定係真。揀完可以試另一邊睇下。" },
  choiceroad: { title: "選擇路分支劇場", icon: "🛤️", color: "#DCE9E2", district: "選擇路", desc: "每個情境幾條路，行完可以返轉頭試另一條。" },
  stars: { title: "收集修復星光", icon: "⭐", color: "#FBE7C8", district: "修復花園", desc: "按下緩緩落下的星星與花瓣，讓花園逐步亮起。本練習不設分數。" },
};
function gameForLesson(lesson){
  const map = {
    "l1-emotion-words": "emotion", "l2-body-signals": "emotion",
    "l3-pause-breath": "pausebridge", "l4-thoughts-not-facts": "thoughtfact",
    "l5-choose-response": "choiceroad", "l6-communication": "choiceroad",
    "l7-repair": "stars", "l8-help-map": "stars",
  };
  return map[lesson.id] || "pausebridge";
}
/* 分支劇場：冇標準答案、冇分數標籤；每條路有自己嘅後續，可以試另一結局。
   涉及安全嘅一幕，後續會講清楚點保護自己同朋友。 */
function gameProgressRow(total){
  const g = state.game;
  return '<div class="score-row"><span class="score-chip">第 '+Math.min(g.round+1,total)+' / '+total+' 幕</span>'
    +'<span class="score-chip">冇標準答案</span></div>';
}
/* 完成活動：主掣返該園區目錄首頁（目錄顯示完成狀態），
   唔返入園頁／免責聲明，唔自動跳主首頁；由用戶自己撳先走。
   ctx: lesson=一站入面嘅練習（先繼續嗰站）/ 其他=完成後返園區目錄 */
function finishChoicesHtml(ctx, restartHtml){
  let choices = "";
  if(ctx === "lesson"){
    choices = '<button type="button" class="play-main" data-action="close-game">繼續下一頁 →</button>'
      + '<button type="button" data-action="back-lesson">返心靈草原目錄</button>';
  } else {
    choices = '<button type="button" class="play-main" data-action="zone-menu">完成，返' + zoneDirName() + "</button>";
  }
  return '<p class="done-banner" role="status">✓ 已完成呢個練習</p>'
    + '<div class="finish-choices">' + choices + (restartHtml||"") + "</div>";
}
function branchingHtml(rounds, ctx){
  const g = state.game;
  if(g.finished){
    return '<div class="game-stage"><p class="scenario">行完喇。呢個結局，係你揀過嘅路砌出嚟嘅。</p>'
      +'<p class="small dim mt3">現實入面冇得重玩，但呢度可以。試另一條路，睇下結局點變。</p>'
      + finishChoicesHtml(ctx, '<button type="button" data-action="game-restart">↻ 試另一條路</button>')
      + "</div>";
  }
  const r = rounds[g.round];
  return '<div class="game-stage"><p class="scenario">'+esc(r.s)+"</p>"
    +r.opts.map(function(o, i){
      const show = g.picked !== null;
      const cls = show && g.picked === i ? " right" : "";
      return '<button type="button" class="game-opt'+cls+'" data-action="game-pick" data-i="'+i+'" '+(show?"disabled":"")+">"+esc(o.t)+"</button>";
    }).join("")
    +(g.picked !== null
      ? '<div class="game-feedback" role="status"><strong>跟住發生嘅事：</strong>'+paras(r.opts[g.picked].out,"mt2")
        +'<div class="game-controls"><button type="button" data-action="game-retry">↩ 試另一條路</button>'
        +'<button type="button" class="play-main" data-action="game-next">'+(g.round+1>=rounds.length?"睇結局 →":"下一幕 →")+'</button></div></div>'
      : "")
    +gameProgressRow(rounds.length)+"</div>";
}
function quizGameHtml(rounds, ctx){ return branchingHtml(rounds, ctx); }
function choiceGameHtml(ctx){ return branchingHtml(CHOICE_ROUNDS, ctx); }
function pauseGameHtml(ctx){
  const p = state.pauseGame;
  if(p.finished){
    return '<div class="game-stage"><p class="scenario">停咗五次橋。真實生活嬲嗰陣，記得呢一下停頓就夠。</p>'
      + finishChoicesHtml(ctx, '<button type="button" data-action="pause-start">↻ 再玩一次</button>')
      + "</div>";
  }
  return '<div class="game-stage"><p class="scenario">指針正在移動。請在綠色「冷靜區」內按下「停」。未有停中亦可再次嘗試；本練習不設分數。</p>'
    +'<div class="pause-track" aria-hidden="true"><div class="pause-marker" id="pause-marker" style="left:'+(p.pos*100)+'%"></div></div>'
    +(p.msg ? '<p class="game-feedback" role="status">'+esc(p.msg)+"</p>" : "")
    +'<div class="score-row"><span class="score-chip">第 '+Math.min(p.round+1,5)+' / 5 次</span></div>'
    +(p.playing
      ? '<button type="button" class="btn btn-coral mt5" style="font-size:22px;font-weight:900;padding:20px" data-action="pause-stop">✋ 停！</button>'
      : '<button type="button" class="btn btn-primary mt5" style="font-size:19px;font-weight:900" data-action="pause-start">▶ 開始衝橋</button>')
    +"</div>";
}
function starGameHtml(ctx){
  const s = state.starGame;
  const glow = s.lit >= 10 ? "花園好光喇 ✨" : s.lit >= 5 ? "花園慢慢亮起…" : "星光收集緊…";
  return '<div class="game-stage"><p class="scenario">星星與花瓣正在落下，請按下它們。未有按中亦無須介懷；本練習不設分數。</p>'
    +'<canvas id="star-canvas" class="star-canvas mt5" width="960" height="720" role="img" aria-label="收集星光遊戲畫布：按中跌落嚟嘅紙星星"></canvas>'
    +'<div class="score-row"><span class="score-chip" id="star-glow">⭐ '+glow+'</span>'
    +'<span class="score-chip" id="star-time">⏱ '+s.left+" 秒</span></div>"
    +(s.finished
      ? '<p class="game-feedback" role="status">花園已亮起。修復自己與關係均需逐步進行，無須一次完成。</p>'
        + finishChoicesHtml(ctx, '<button type="button" data-action="star-start">↻ 再玩一次</button>')
      : "")
    +(!s.playing && !s.finished
      ? '<button type="button" class="btn btn-primary mt5" style="font-size:19px;font-weight:900" data-action="star-start">▶ 開始收集（30 秒）</button>'
      : s.playing ? '<p class="small dim mt4 center">請按下星星與花瓣，按自己的步伐進行。</p>' : "")
    +"</div>";
}
function resetGame(id){
  state.gameId = id;
  state.game.round = 0; state.game.picked = null; state.game.finished = false; state.game.tried = [];
  state.pauseGame = { pos: 0, dir: 1, speed: 0.1, round: 0, playing: false, msg: "", finished: false };
  state.starGame.playing = false; state.starGame.finished = false; state.starGame.lit = 0; state.starGame.left = 30;
}
/* 遊戲一屏：直接顯示遊戲，唔使再按入去；進度保留到離開呢課／園區 */
function gameSectionHtmlFor(id, ctx){
  if(state.gameId !== id) resetGame(id);
  if(!ctx) ctx = state.gameView ? "menu" : state.lessonId ? "lesson" : "next";
  const meta = GAMES[id];
  let body = "";
  if(id==="literacygame") body = quizGameHtml(LITERACY_ROUNDS, ctx);
  else if(id==="emotion") body = quizGameHtml(EMOTION_ROUNDS, ctx);
  else if(id==="thoughtfact") body = quizGameHtml(THOUGHT_ROUNDS, ctx);
  else if(id==="choiceroad") body = choiceGameHtml(ctx);
  else if(id==="pausebridge") body = pauseGameHtml(ctx);
  else if(id==="stars") body = starGameHtml(ctx);
  return '<section class="game-section" id="game-section" style="margin-top:0" aria-label="互動練習：'+esc(meta.title)+'">'
    +'<h3 style="font-size:20px;font-weight:900">'+meta.icon+" "+esc(meta.title)+(state.game.stamps[id]?" ✓":"")+"</h3>"
    +'<p class="small dim mt2">'+sents(meta.desc)+"</p>"
    +'<div class="mt3">'+body+"</div></section>";
}
function gameViewHtml(){
  return [zoneBackLink() + gameSectionHtmlFor(state.gameId,"menu")];
}

/* ===== 分步一屏一活動：每版拆成一屏屏，固定上一頁／下一頁＋進度 ===== */
/* 唔再顯示重覆嘅上欄（園區名／頁面名大標題）：內容直接開始。
   只保留有實際內容意義嘅小標題，收細顯示。 */
function screenHead(kicker, title){
  if(!title) return "";
  const plain = title.replace(/<[^>]*>/g,"").replace(/[^一-鿿A-Za-z]/g,"");
  const redundant = ["首頁","MindLitera主題樂園","海灣燈塔","心靈草原","靜觀花園","工具工坊","公告廣場"];
  if(redundant.indexOf(plain) >= 0) return "";
  return '<div class="screen-head"><h2 class="page-title" style="font-size:21px;line-height:1.4">'+title+"</h2></div>";
}
function menuRow(o){
  const act = o.screen !== undefined ? 'data-action="goto-screen" data-screen="' + o.screen + '"'
    : o.lesson ? 'data-action="lesson" data-id="' + o.lesson + '"'
    : 'data-action="tab" data-tab="' + o.tab + '"';
  return '<button type="button" class="menu-row" style="border-color:'+(o.color||"var(--border)")+'" aria-label="'+esc(o.name)+(o.sub?"："+esc(o.sub):"")+(o.status?"，"+esc(o.status):"")+'，入去睇" '+act+'>'
    +(o.img?'<img src="'+o.img+'" alt="">':'<span class="menu-ico" aria-hidden="true">'+o.icon+"</span>")
    +'<span class="grow"><span class="menu-name">'+(o.icon&&o.img?o.icon+" ":"")+esc(o.name)+(o.sub?' <span class="menu-sub">'+esc(o.sub)+"</span>":"")
    +(o.status?' <span class="menu-status">'+esc(o.status)+"</span>":"")+"</span>"
    +'<span class="menu-desc">'+esc(o.desc)+"</span></span>"
    +'<span class="arrow" aria-hidden="true">→</span></button>';
}
/* 工具卡牌：角標編號＋花色、中央大圖標、卡名、一句用途、底部開始掣；撳成張卡入練習 */
function toolCard(o){
  const act = o.screen !== undefined ? 'data-action="goto-screen" data-screen="' + o.screen + '"'
    : o.lesson ? 'data-action="lesson" data-id="' + o.lesson + '"'
    : 'data-action="tab" data-tab="' + o.tab + '"';
  const rank = (o.rank < 10 ? "0" : "") + o.rank;
  const red = o.suit === "♥" || o.suit === "♦";
  return '<button type="button" class="tool-playcard' + (o.help ? " pc-help" : "") + '" aria-label="'
    + esc(o.name) + (o.sub ? "：" + esc(o.sub) : "") + (o.status ? "，" + esc(o.status) : "") + '，入去做" ' + act + '>'
    + '<span class="pc-corner' + (red ? " pc-red" : "") + '" aria-hidden="true"><span class="pc-rank">' + rank
    + '</span><span class="pc-suit">' + o.suit + "</span></span>"
    + (o.status ? '<span class="pc-status">' + esc(o.status) + "</span>" : "")
    + '<span class="pc-art" aria-hidden="true">'
    + (o.img ? '<img src="' + o.img + '" alt="">' : '<span class="pc-ico">' + o.icon + "</span>") + "</span>"
    + '<span class="pc-name">' + esc(o.name) + "</span>"
    + '<span class="pc-desc">' + esc(o.desc) + "</span>"
    + '<span class="pc-start">' + esc(o.cta || "開始練習") + " →</span></button>";
}
function toolCardBack(){
  return '<div class="tool-playcard pc-back" role="img" aria-label="覺察、停頓、選擇、修復">'
    + '<span class="pc-back-inner" aria-hidden="true"><img src="assets/asset-004.webp" alt="">'
    + '<span class="pc-back-words">覺察・停頓<br>選擇・修復</span></span></div>';
}
function chunkText(text, maxChars){
  const out = []; let cur = "";
  const pieces = [];
  sentenceLines(text).forEach(function(sen){
    if(sen.length <= maxChars){ pieces.push(sen); return; }
    let buf = "";
    sen.split(/(?<=[，；、：])/).forEach(function(part){
      if(buf && (buf.length + part.length) > maxChars){ pieces.push(buf); buf = part; }
      else buf += part;
    });
    if(buf) pieces.push(buf);
  });
  pieces.forEach(function(sen){
    if(cur && (cur.length + sen.length) > maxChars){ out.push(cur); cur = sen; }
    else cur += sen;
  });
  if(cur) out.push(cur);
  return out.length ? out : [text];
}
/* 長文拆屏：每屏一個標籤＋一段，唔使 scroll 睇晒 */
function textScreens(kicker, title, texts, maxChars){
  const chunks = [];
  (Array.isArray(texts)?texts:[texts]).forEach(function(t){
    chunkText(t, maxChars||250).forEach(function(c){ chunks.push(c); });
  });
  return chunks.map(function(c, i){
    return screenHead(kicker+(chunks.length>1?" · "+(i+1)+"/"+chunks.length:""), i===0?title:"")
      +'<div class="card">'+paras(c)+"</div>";
  });
}
function pagerHtml(total){
  if(total <= 1) return "";
  const cur = Math.min(state.screen, total-1);
  return '<nav class="pager" aria-label="分步導覽"><div class="row">'
    +'<button type="button" data-action="screen-prev" aria-label="上一頁" '+(cur===0?"disabled":"")+'>◀ 上一頁</button>'
    +'<div class="pager-mid"><span class="pager-count">第 '+(cur+1)+' / '+total+' 頁</span>'
    +'<div class="pager-bar" aria-hidden="true"><div style="width:'+((cur+1)/total*100)+'%"></div></div></div>'
    +'<button type="button" class="next" data-action="screen-next" aria-label="下一頁" '+(cur>=total-1?"disabled":"")+'>下一頁 ▶</button>'
    +"</div></nav>";
}

/* ===== 首頁指南 ===== */
function avatarRowHtml(){
  const avatars = [
    ["assets/asset-004.webp","芽芽平常心"],["assets/asset-005.webp","芽芽開心"],
    ["assets/asset-009.webp","雲朋友"],["assets/asset-016.webp","蝸牛鄰居"],
  ];
  return '<div class="avatar-row" role="group" aria-label="揀頭像">'
    +avatars.map(function(a){
      return '<button type="button" aria-label="頭像：'+a[1]+'" aria-pressed="'+(state.avatar===a[0])+'" data-action="avatar" data-src="'+a[0]+'"><img src="'+a[0]+'" alt=""></button>';
    }).join("")+"</div>";
}
function rewardsHtml(){
  const unlocked = state.rewardSeen;
  return [
    screenHead("首頁 · 學習進度","額外功能")
    +'<p class="small dim" style="margin-bottom:12px">'
    +(unlocked?"你已可使用以下功能，可按需要開啟或關閉。":"完成一個互動練習或一站學習後，即可使用以下功能。")
    +"</p>"
    +'<div class="menu-list">'
    +'<button type="button" class="card reward-row" data-action="night" aria-pressed="'+state.night+'" '+(unlocked?"":"disabled")+'>'
    +'<span aria-hidden="true" style="font-size:28px">🌙</span><span class="grow"><span style="font-weight:900">深色模式</span>'
    +'<span class="small dim">'+(unlocked?(state.night?"已開啟，按此關閉":"在光線較暗的環境下閱讀較舒適"):"尚未開啟")+"</span></span>"
    +'<span class="arrow" aria-hidden="true">'+(state.night?"✓":"→")+"</span></button>"
    +'<button type="button" class="card reward-row" data-action="rain" aria-pressed="'+state.rainOn+'" '+(unlocked?"":"disabled")+'>'
    +'<span aria-hidden="true" style="font-size:28px">🌧️</span><span class="grow"><span style="font-weight:900">雨聲與輕音樂</span>'
    +'<span class="small dim">'+(unlocked?(state.rainOn?"播放中，按此停止":"可於休息時聆聽"):"尚未開啟")+"</span></span>"
    +'<span class="arrow" aria-hidden="true">'+(state.rainOn?"✓":"→")+"</span></button>"
    +'</div>'
    +'<section class="card mt4" aria-label="揀頭像"><h3 class="card-title">選擇頭像</h3>'+avatarRowHtml()+"</section>"
  ];
}
function moodScreenHtml(){
  const moods = [
    ["疲倦","建議前往放鬆海灣，進行呼吸練習","relax"],
    ["煩躁","建議前往停頓橋，進行停頓練習","game:pausebridge"],
    ["一般","建議前往靜觀花園，睇故事圖並稍作休息","mindfulness"],
    ["心情不錯","建議前往心靈草原，學習其中一站","lessons"],
    ["傷心","建議睇芽芽故事，慢慢嚟","story"],
    ["嬲","建議前往停頓橋，停一停先","game:pausebridge"],
    ["擔心","建議前往靜觀花園，呼吸練習","mindfulness"],
    ["壓力大","建議前往工具工坊，揀一張工具卡","selfhelp"],
    ["唔知","建議進行收集修復星光練習","game:stars"],
  ];
  const picked = moods.find(function(m){ return m[0]===state.todayMood; });
  return '<main class="mood-screen" style="zoom:'+state.fontScale+'">'
    +'<img class="avatar-big" src="'+state.avatar+'" alt="你嘅頭像">'
    +'<h1 class="mt4">今天的心情如何？</h1>'
    +'<p class="dim mt2">請選擇最接近你目前狀態的一項，亦可跳過。<br>你的選擇只會留在自己的裝置，不會上載。</p>'
    +'<div class="mood-grid">'+moods.map(function(m){
        return '<button type="button" aria-label="今日心情：'+m[0]+'" aria-pressed="'+(state.todayMood===m[0])+'" data-action="today-mood" data-mood="'+m[0]+'">'+m[0]+"</button>";
      }).join("")+"</div>"
    +(picked
      ? '<div class="card mt5" role="status"><p style="font-weight:900">為你建議：'+esc(picked[1])+'</p>'
        +'<p class="small dim mt2">你亦可按自己的需要，選擇其他園區。</p>'
        +'<button type="button" class="btn btn-primary mt4" data-action="mood-go" data-go="'+picked[2]+'">前往建議園區 →</button></div>'
      : "")
    +'<button type="button" class="btn btn-plain mt4" data-action="mood-skip">跳過，直接選擇園區</button>'
    +"</main>";
}

/* 首頁地圖：摩天輪、海灣、草原、花園、工坊、廣場，小路連住五個地標 */
function parkMapHtml(){
  const spots = [
    {tab:"literacy",name:"海灣燈塔",desc:"透過故事圖與情境練習，認識精神健康",color:"#5B6ABF",x:11,y:20,shift:-30},
    {tab:"lessons",name:"心靈草原",desc:"八站學習：故事圖、情境練習與個人筆記",color:"#C24E2E",x:61,y:24},
    {tab:"mindfulness",name:"靜觀花園",desc:"呼吸練習，以及為家長而設的靜觀課程",color:"#2F6F5E",x:11,y:63,shift:-30},
    {tab:"selfhelp",name:"工具工坊",desc:"求助資訊、情緒日記及放鬆工具",color:"#9C6B24",x:88,y:57,shift:-72},
    {tab:"news",name:"公告廣場",desc:"講座與工作坊公布",color:"#8A5BA6",x:69,y:89}
  ];
  return '<nav class="park-map" aria-label="MindLitera 主題樂園地圖：五個園區">'
    +'<img class="park-hero" src="assets/asset-030.webp" alt="彩色島嶼主題樂園鳥瞰圖：左邊海灣燈塔同花園入面嘅芽芽，中間心靈草原，右邊工具工坊，下邊公告廣場入口">'
    +spots.map(function(sp){
      return '<button type="button" class="map-spot" style="left:'+sp.x+'%;top:'+sp.y+'%'+(sp.shift?';transform:translate('+sp.shift+'%,-50%)':"")+'" data-action="tab" data-tab="'+sp.tab+'" aria-label="'+sp.name+'：'+sp.desc+'，進入園區">'
        +'<span class="map-pin" style="border-color:'+sp.color+'" aria-hidden="true"></span>'
        +'<span class="map-plate" style="background:'+sp.color+'">'+sp.name+'</span></button>';
    }).join("")+'</nav>';
}
function homeHtml(){
  const doneCount = LESSONS.filter(l=>state.completed.has(l.id)).length;
  const mbipDone = MBIP_LESSONS.filter(l=>state.completed.has(l.id)).length;
  const next = LESSONS.find(l=>!state.completed.has(l.id));
  function stamps(label,lessons,done,color){
    return '<div class="stamps"><span style="min-width:128px;font-weight:700">'+label+'</span><span class="stamp-row" aria-hidden="true">'
      +lessons.map(l=>'<span class="stamp" style="'+(state.completed.has(l.id)?"background:"+color+";border-color:"+color+";color:#fff":"")+'">'+(state.completed.has(l.id)?"✓":"·")+"</span>").join("")
      +'</span><span class="small dim" style="font-weight:700">'+done+" / "+lessons.length+"</span></div>";
  }
  const passport = screenHead("首頁","學習進度")
    +'<section class="passport" style="margin-top:0" aria-label="學習進度">'
    +'<div style="display:flex;align-items:center;gap:14px"><img class="avatar-big" src="'+state.avatar+'" alt="你嘅頭像">'
    +'<p class="small dim">無須登入。<br>你的紀錄只會留在自己的裝置。</p></div>'
    +stamps("🌾 心靈草原",LESSONS,doneCount,"#C24E2E")
    +stamps("🌿 靜觀家長",MBIP_LESSONS,mbipDone,"#2F6F5E")
    +((doneCount>0||mbipDone>0)&&next
      ? '<button type="button" class="btn btn-primary mt5" data-action="lesson" data-id="'+next.id+'">▶ 繼續：'+esc(next.title)+" →</button>"
      : '<p class="small dim mt4">可按自己的步伐開始學習。</p>')
    +'<button type="button" class="btn btn-plain mt3" data-action="tab" data-tab="rewards">額外功能：深色模式 · 雨聲與輕音樂 · 頭像</button>'
    +"</section>";
  const zones = [
    {tab:"literacy",icon:"🌊",name:"海灣燈塔",desc:"精神健康素養",color:"#5B6ABF"},
    {tab:"lessons",icon:"🌾",name:"心靈草原",desc:"心理彈性八課",color:"#C24E2E"},
    {tab:"mindfulness",icon:"🌿",name:"靜觀花園",desc:"靜觀練習同靜觀家長",color:"#2F6F5E"},
    {tab:"selfhelp",icon:"🛠️",name:"工具工坊",desc:"自助工具同求助方法",color:"#9C6B24"},
    {tab:"news",icon:"📣",name:"公告廣場",desc:"講座與工作坊公布",color:"#8A5BA6"}
  ];
  const menu = '<div class="home-map-wrap">'+parkMapHtml()
    +'<button type="button" class="help-corner" data-action="tab" data-tab="help" aria-label="求助，睇支援熱線">🆘 求助</button></div>'
    +'<nav class="home-zones" aria-label="五個園區">'+zones.map(function(z){return '<button type="button" class="zone-row" style="border-color:'+z.color+'" data-action="tab" data-tab="'+z.tab+'"><span class="z-ico">'+z.icon+'</span><span class="z-name" style="color:'+z.color+'">'+z.name+'</span><span class="z-desc">'+z.desc+'</span><span class="arrow" style="color:'+z.color+'">→</span></button>';}).join("")+"</nav>";
  const info = screenHead("首頁","ℹ️ 園區資訊")
    +'<div class="menu-list">'
    +menuRow({icon:"🌳",name:"關於我們",desc:"了解 MindLitera 的理念與設計。",tab:"about"})
    +menuRow({icon:"🔒",name:"私隱聲明",desc:"了解紀錄如何只保留在自己的裝置。",tab:"privacy"})
    +menuRow({icon:"⚙️",name:"語言與無障礙",desc:"字體大小、減少動態。",tab:"settings"})
    +menuRow({icon:"💬",name:"意見回饋",desc:"歡迎分享使用感受與建議。",tab:"feedback"})
    +"</div>";
  return [menu, passport, info];
}
function privacyHtml(){
  return textScreens("園區資訊","🔒 私隱聲明",[
    "使用本平台無須登入，亦無須提供姓名、電話或電郵。",
    "你的個人筆記、情緒記錄及心情選擇只會留在自己的裝置，不會上載至任何伺服器。",
    "重新整理或關閉頁面後，上述紀錄會被清除。如希望保留，可在「我的個人筆記」複製文字。",
    "家長工作紙同樣只會留在自己的裝置。請勿填寫身份證號碼、電話等敏感資料。",
    "求助按鈕及熱線為電話或短訊連結；按下後會透過你的裝置聯絡有關機構，通訊內容由接聽機構處理。"
  ],95);
}
function aboutHtml(){
  return [
    screenHead("園區資訊","🌳 關於我們")
      +'<img class="logo logo-lg" src="assets/asset-031.webp" alt="MindLitera logo">'
      +'<div class="card mt5">'+paras("MindLitera 為青少年、家長及公眾提供精神健康素養與心理彈性教育。心理彈性並非獨自承受壓力；適當的支援與環境同樣重要。「覺察—停頓—選擇—修復」為學習框架，並非臨床治療。凡是過往，皆為序章。今天，你可以自由選擇。")+"</div>"
      +disclaimerHtml()
  ];
}
function feedbackHtml(){
  return [
    screenHead("園區資訊","💬 意見回饋")
      +'<p class="small dim" style="margin-bottom:14px">'+sents("歡迎分享使用感受與建議。填寫後可複製文字，再交予主持人。請勿填寫敏感個人資料。")+"</p>"
      +'<section class="card" aria-label="寫意見"><span class="small" style="display:block;font-weight:700">意見類別</span>'
      +'<div class="flexwrap mt3">'+["內容","排版","功能","其他"].map(c=>'<button type="button" class="chipbtn" aria-label="意見類別：'+c+'" aria-pressed="'+(state.feedbackCategory===c)+'" data-action="feedback-cat" data-cat="'+c+'">'+c+"</button>").join("")+"</div>"
      +'<label for="feedback-body" class="small" style="display:block;font-weight:700;margin-top:18px">你的意見</label>'
      +'<textarea id="feedback-body" rows="5" placeholder="例如：哪一課對你有幫助、哪部分未夠清晰、希望增加甚麼內容……" data-input="feedback" style="margin-top:8px">'+esc(state.feedbackBody)+"</textarea>"
      +(state.feedbackError?'<p role="alert" class="small mt2" style="font-weight:700;color:var(--coral)">'+esc(state.feedbackError)+"</p>":"")
      +'<button type="button" class="btn btn-primary mt4" data-action="copy-feedback">複製意見</button>'
      +"</section>"
  ];
}
function settingsHtml(){
  const fonts = [[1,"標準"],[1.12,"大"],[1.25,"特大"]];
  return [
    screenHead("園區資訊","⚙️ 語言與無障礙")
      +'<section class="card" aria-label="語言切換"><h3 class="card-title">🌐 語言 Language</h3><div class="flexwrap mt4">'
      +'<button type="button" class="chipbtn" aria-label="語言：繁體中文（香港）" aria-pressed="'+(state.lang==="zh")+'" data-action="lang" data-lang="zh">繁體中文（香港）</button>'
      +'<button type="button" class="chipbtn" aria-label="Language: English" aria-pressed="'+(state.lang==="en")+'" data-action="lang" data-lang="en">English</button></div>'
      +'<p class="small dim mt3">'+sents("英文目前只適用於選單同主要按鈕標籤。五大園區及課程內容以繁體中文（香港）顯示，英文版內容準備中。")+"</p></section>"
      +'<section class="card mt4" aria-label="字體大小"><h3 class="card-title">🔠 字體大小</h3><div class="flexwrap mt4">'
      +fonts.map(f=>'<button type="button" class="chipbtn" aria-label="字體大小：'+f[1]+'" aria-pressed="'+(state.fontScale===f[0])+'" data-action="font" data-scale="'+f[0]+'">'+f[1]+"</button>").join("")
      +"</div></section>",
    screenHead("語言與無障礙","🕊️ 減少動態")
      +'<section class="card" aria-label="減少動態">'
      +'<p class="small dim">'+sents("開啟之後，呼吸圓圈等動畫會停低，畫面更平靜。裝置本身開啟「減少動態」時，呼吸動畫亦會自動停低。")+"</p>"
      +'<button type="button" class="btn '+(state.reduceMotion?"btn-primary":"btn-plain")+' mt4" aria-label="'+(state.reduceMotion?"減少動態：已開啟，按嚟關閉":"減少動態：已關閉，按嚟開啟")+'" aria-pressed="'+state.reduceMotion+'" data-action="motion">'
      +(state.reduceMotion?"✓ 減少動態已開啟":"開啟減少動態")+"</button></section>"
      +'<section class="card mt4" aria-label="其他無障礙支援"><h3 class="card-title">♿ 其他支援</h3>'
      +'<ul class="bullets mt3"><li>所有按鈕同圖片都有文字標籤，支援螢幕閱讀器。</li>'
      +"<li>深色模式可跟隨裝置設定；完成學習活動後，亦可開啟深色模式及雨聲與輕音樂。</li>"
      +"<li>右下角「求助」掣隨時按到，入去就係支援熱線。</li></ul></section>"
  ];
}
function entryScreenHtml(){
  return '<main class="entry" style="zoom:'+state.fontScale+'">'
    +'<img class="logo" src="assets/asset-031.webp" alt="MindLitera logo">'
    +"<h1>MindLitera</h1>"
    +'<p class="dim mt2">為青少年、家長及公眾而設的精神健康素養與心理彈性學習平台。<br>任何人士均可按自己的需要使用。</p>'
    +'<img class="park-entry" src="assets/asset-030.webp" alt="MindLitera 彩色島嶼主題樂園鳥瞰圖：海灣燈塔、心靈草原、靜觀花園同芽芽、工具工坊同公告廣場">'
    +'<section class="entry-short" aria-label="入園前睇一睇"><h2 class="t">使用前須知</h2>'
    +paras("本平台提供教育資訊與練習，並非治療，亦不代替專業評估。如練習期間感到不適，可隨時停止。如有即時危險，請致電 999。")
    +"</section>"
    +'<button type="button" class="btn btn-primary" data-action="agree" aria-label="明白，開始使用">'
    +(state.lang==="en"?"明白，開始使用 · Enter":"明白，開始使用")+"</button></main>";
}
function navHtml(){
  const items = [
    ["city","🎡",state.lang==="en"?"Home":"首頁","首頁","#2F6F5E"],
    ["literacy","🌊",state.lang==="en"?"Lighthouse":"海灣燈塔","海灣燈塔","#5B6ABF"],
    ["lessons","🌾",state.lang==="en"?"Heartland":"心靈草原","心靈草原","#C24E2E"],
    ["mindfulness","🌿",state.lang==="en"?"Garden":"靜觀花園","靜觀花園","#2F6F5E"],
    ["selfhelp","🛠️",state.lang==="en"?"Workshop":"工具工坊","工具工坊","#9C6B24"],
    ["news","📣",state.lang==="en"?"Plaza":"公告廣場","公告廣場","#8A5BA6"],
  ];
  const t = state.tab;
  const navTab = ["story","characters","mbip","practice"].includes(t) ? "mindfulness"
    : ["tools","recordings","help","diary","mood","relax","breath","relaxbody","ground"].includes(t) ? "selfhelp"
    : ["privacy","about","feedback","settings","rewards"].includes(t) ? "city" : t;
  return '<nav class="bottomnav" aria-label="'+(state.lang==="en"?"Main menu":"主選單")+'"><div class="row">'
    +items.map(it=>'<button type="button" aria-label="'+(state.lang==="en"?it[2]:it[3])+'"'+(navTab===it[0]&&!state.lessonId?' aria-current="page" style="color:'+it[4]+'"':"")
      +' data-action="tab" data-tab="'+it[0]+'"><span class="ico" aria-hidden="true">'+it[1]+"</span>"+it[2]+"</button>").join("")
    +"</div></nav>";
}

/* ===== 雨聲與輕音樂（WebAudio 即場生成，唔使檔案） ===== */
let pauseRaf = null, starRaf = null;
let audioCtx = null, rainNodes = null, lofiTimer = null;
function ensureAudio(){
  if(!audioCtx){ const AC = window.AudioContext || window.webkitAudioContext; if(AC) audioCtx = new AC(); }
  if(audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function pluck(freq, vol, dur, type){
  const ctx = ensureAudio(); if(!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || "sine"; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (dur || 1.4));
  o.connect(g); g.connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + (dur || 1.4) + 0.1);
}
/* 雨聲與輕音樂和弦 */
function startRain(){
  const ctx = ensureAudio(); if(!ctx || rainNodes) return;
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for(let i=0;i<len;i++){ const w = Math.random()*2-1; last = (last + 0.03*w) / 1.03; data[i] = last * 3.2; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const filt = ctx.createBiquadFilter(); filt.type = "lowpass"; filt.frequency.value = 1100;
  const gain = ctx.createGain(); gain.gain.value = 0.055;
  src.connect(filt); filt.connect(gain); gain.connect(ctx.destination);
  src.start();
  rainNodes = { src: src, gain: gain };
  const chords = [[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66],[164.81,196,246.94]];
  let ci = 0;
  function chord(){ chords[ci % chords.length].forEach(function(f){ pluck(f, 0.026, 3.4, "triangle"); }); ci += 1; }
  chord();
  lofiTimer = setInterval(chord, 3400);
}
function stopRain(){
  if(lofiTimer){ clearInterval(lofiTimer); lofiTimer = null; }
  if(rainNodes){ try{ rainNodes.src.stop(); }catch(e){} rainNodes = null; }
}
function unlockReward(){
  if(!state.rewardSeen){ state.rewardSeen = true; state.notice = "你已可使用額外功能：請前往首頁「學習進度」下一頁，開啟深色模式或雨聲與輕音樂。"; }
}
function initPauseGame(){
  if(pauseRaf) cancelAnimationFrame(pauseRaf);
  pauseRaf = null;
  const marker = document.getElementById("pause-marker");
  if(!marker || !state.pauseGame.playing) return;
  let last = performance.now();
  function frame(now){
    const m = document.getElementById("pause-marker");
    if(!m || !state.pauseGame.playing) return;
    const dt = Math.min(0.033, (now-last)/1000); last = now;
    const p = state.pauseGame;
    p.pos += p.dir * p.speed * dt; /* 線性慢速：約10秒行完一程，配合呼吸節奏 */
    if(p.pos > 1){ p.pos = 2 - p.pos; p.dir = -1; }
    if(p.pos < 0){ p.pos = -p.pos; p.dir = 1; }
    m.style.left = (p.pos*100) + "%";
    pauseRaf = requestAnimationFrame(frame);
  }
  pauseRaf = requestAnimationFrame(frame);
}
/* 收集星光：星星花瓣慢速平滑飄落，唔閃爍、唔抽搐。
   橫移用時間函數計位置（唔累積），速度慢，出現同落地都淡入淡出。 */
let starItems = [], starLastSpawn = 0, starEndsAt = 0;
const sproutImg = new Image();
sproutImg.onload = function(){ if(!state.starGame.playing) initStarGame(); };
sproutImg.src = "assets/asset-032.webp";
const BG_STARS = Array.from({length: 42}, function(_, i){
  return { x: (i * 173 + 31) % 480, y: (i * 97 + 17) % 252, r: i % 3 ? 1.6 : 2.4, warm: i % 3 === 0 };
});
function drawStarItem(ctx, it, now){
  const fadeIn = Math.min(1, Math.max(0, (it.y + 24) / 56));
  const fadeOut = Math.min(1, Math.max(0, (344 - it.y) / 44));
  ctx.save();
  ctx.globalAlpha = Math.min(fadeIn, fadeOut) * 0.96;
  ctx.translate(it.x, it.y);
  if(it.kind === "star"){
    ctx.rotate(Math.sin(now / 3800 + it.sway) * 0.12);
    ctx.beginPath();
    for(let i = 0; i < 10; i++){
      const r = i % 2 ? 7 : 16, a = -Math.PI/2 + i * Math.PI/5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if(i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "#F4C95D"; ctx.fill();
    ctx.strokeStyle = "#B98A4A"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
  } else {
    /* 真花瓣：窄花托、水滴形瓣身、瓣尖微凹、中央同側脈紋理 */
    ctx.rotate(Math.sin(now / 3400 + it.sway) * 0.35 + 0.35);
    ctx.scale(1.25, 1.25);
    const grad = ctx.createLinearGradient(-17, 0, 20, 0);
    grad.addColorStop(0, "#FFF3F5");
    grad.addColorStop(0.45, "#F9C3D2");
    grad.addColorStop(1, "#EE8FAD");
    ctx.beginPath();
    ctx.moveTo(-17, 0);
    ctx.bezierCurveTo(-12, -11, 2, -16, 14, -9);
    ctx.quadraticCurveTo(19, -5, 20, -1.5);
    ctx.quadraticCurveTo(16.5, 0, 20, 1.5);
    ctx.quadraticCurveTo(19, 5, 14, 9);
    ctx.bezierCurveTo(2, 16, -12, 11, -17, 0);
    ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = "#D96C8C"; ctx.lineWidth = 1.8; ctx.lineJoin = "round"; ctx.stroke();
    ctx.strokeStyle = "rgba(201,84,120,.6)"; ctx.lineWidth = 1.3; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-15, 0);
    ctx.quadraticCurveTo(0, -1.5, 16, 0);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(201,84,120,.45)";
    [-8, -1, 6].forEach(function(vx){
      ctx.beginPath();
      ctx.moveTo(vx, -0.5);
      ctx.quadraticCurveTo(vx + 4, -5, vx + 8, -8 + Math.abs(vx) * 0.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(vx, 0.5);
      ctx.quadraticCurveTo(vx + 4, 5, vx + 8, 8 - Math.abs(vx) * 0.25);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(-17, 0);
    ctx.quadraticCurveTo(-19.5, 1.5, -21, 4);
    ctx.strokeStyle = "#B85C7A"; ctx.lineWidth = 1.8; ctx.stroke();
  }
  ctx.restore();
}
function drawStarScene(ctx){
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, "#26324E"); sky.addColorStop(1, "#33415E");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 480, 360);
  BG_STARS.forEach(function(st){
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fillStyle = st.warm ? "rgba(244,201,93,.75)" : "rgba(255,243,214,.65)";
    ctx.fill();
  });
  ctx.beginPath();
  ctx.ellipse(240, 392, 340, 92, 0, Math.PI, Math.PI * 2);
  ctx.fillStyle = "#3E5C4B"; ctx.fill();
  ctx.beginPath();
  ctx.ellipse(240, 320, 46, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.fill();
  if(sproutImg.complete && sproutImg.naturalWidth){
    const sh = 108, sw = sh * sproutImg.naturalWidth / sproutImg.naturalHeight;
    ctx.drawImage(sproutImg, 240 - sw / 2, 322 - sh, sw, sh);
  }
}
function initStarGame(){
  if(starRaf) cancelAnimationFrame(starRaf);
  starRaf = null;
  const canvas = document.getElementById("star-canvas");
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  if(!state.starGame.playing){
    drawStarScene(ctx);
    const t = performance.now();
    drawStarItem(ctx, { x: 104, y: 92, kind: "star", sway: 0 }, t);
    drawStarItem(ctx, { x: 356, y: 80, kind: "petal", sway: 1 }, t);
    drawStarItem(ctx, { x: 140, y: 188, kind: "petal", sway: 2.4 }, t);
    drawStarItem(ctx, { x: 330, y: 176, kind: "star", sway: 2 }, t);
    return;
  }
  let last = performance.now();
  function frame(now){
    const c = document.getElementById("star-canvas");
    if(!c || !state.starGame.playing) return;
    const dt = Math.min(0.033, (now - last) / 1000); last = now;
    const left = Math.max(0, Math.ceil((starEndsAt - now) / 1000));
    if(left !== state.starGame.left){
      state.starGame.left = left;
      const el = document.getElementById("star-time");
      if(el) el.textContent = "⏱ " + left + " 秒";
    }
    if(now >= starEndsAt){
      state.starGame.playing = false; state.starGame.finished = true; state.starGame.left = 0;
      state.game.stamps.stars = true;
      unlockReward();
      render(false);
      return;
    }
    if(now - starLastSpawn > 1900 && starItems.length < 9){
      starLastSpawn = now;
      starItems.push({
        baseX: 44 + Math.random() * 392, x: 0, y: -24,
        vy: 13 + Math.random() * 8, /* 慢速飄落，平靜節奏 */
        kind: Math.random() < 0.5 ? "star" : "petal",
        sway: Math.random() * 6.28, amp: 7 + Math.random() * 6
      });
    }
    drawStarScene(ctx);
    starItems = starItems.filter(function(it){
      it.y += it.vy * dt;
      it.x = it.baseX + Math.sin(now / 3600 + it.sway) * it.amp;
      if(it.y > 348) return false;
      drawStarItem(ctx, it, now);
      return true;
    });
    starRaf = requestAnimationFrame(frame);
  }
  starRaf = requestAnimationFrame(frame);
}
function render(scrollTop){
  const app = document.getElementById("app");
  document.body.className = (state.reduceMotion ? "reduce-motion " : "") + (state.night ? "night" : "");
  const helpFab = '<button type="button" class="help-fab top" data-action="tab" data-tab="help" aria-label="求助，睇支援熱線">🆘 求助</button>';
  if(state.phase==="entry"){ app.innerHTML = entryScreenHtml() + helpFab; return; }
  if(state.phase==="mood"){ app.innerHTML = moodScreenHtml() + helpFab; return; }
  let screens = [""];
  const lesson = ALL_LESSONS.find(l=>l.id===state.lessonId);
  if(lesson) screens = lessonHtml(lesson);
  else if(state.gameView && state.gameId) screens = gameViewHtml();
  else if(state.tab==="city") screens = homeHtml();
  else if(state.tab==="literacy") screens = literacyHtml();
  else if(state.tab==="lessons") screens = lessonsHtml();
  else if(state.tab==="mindfulness") screens = mindfulnessHtml();
  else if(state.tab==="mbip") screens = mbipHtml();
  else if(state.tab==="story") screens = storyHtml();
  else if(state.tab==="characters") screens = charactersHtml();
  else if(state.tab==="recordings") screens = recordingsHtml();
  else if(state.tab==="practice") screens = practiceHtml();
  else if(state.tab==="selfhelp") screens = selfhelpHtml();
  else if(state.tab==="help") screens = helpHtml();
  else if(state.tab==="tools") screens = toolsHtml();
  else if(state.tab==="diary") screens = diaryHtml();
  else if(state.tab==="breath") screens = breathToolHtml();
  else if(state.tab==="relaxbody") screens = relaxBodyHtml();
  else if(state.tab==="ground") screens = groundHtml();
  else if(state.tab==="mood") screens = moodHtml();
  else if(state.tab==="relax") screens = relaxHtml();
  else if(state.tab==="news") screens = newsHtml();
  else if(state.tab==="privacy") screens = privacyHtml();
  else if(state.tab==="about") screens = aboutHtml();
  else if(state.tab==="feedback") screens = feedbackHtml();
  else if(state.tab==="settings") screens = settingsHtml();
  else if(state.tab==="rewards") screens = rewardsHtml();
  if(!Array.isArray(screens)) screens = [screens];
  state.screen = Math.max(0, Math.min(state.screen, screens.length-1));
  state.screenCount = screens.length;
  const notice = state.notice
    ? '<p class="notice" role="status"><button type="button" aria-label="關閉訊息" data-action="close-notice">✕</button>'+sents(state.notice)+"</p>"
    : "";
  let overlay = "";
  if(state.enlarged!==null && STORIES[state.enlarged]){
    const s = STORIES[state.enlarged];
    overlay = '<div class="lightbox" role="dialog" aria-modal="true" aria-label="故事圖放大：'+esc(s.title)+'" data-action="close-lightbox">'
      +'<button type="button" class="close" aria-label="關閉放大圖" data-action="close-lightbox">✕</button>'
      +'<img src="'+s.img+'" alt="'+esc(s.alt)+'"></div>';
  }
  app.innerHTML = '<main class="wrap '+(screens.length>1?"wrap-paged":"wrap-single")+'" style="zoom:'+state.fontScale+'">'+notice
    +'<div class="screen">'+screens[state.screen]+"</div></main>"
    +((state.screen===0&&screens[0].includes('目錄'))?'':pagerHtml(screens.length))+navHtml()+overlay
    +((state.tab==="help"||(state.tab==="city"&&state.screen===0&&!lesson&&!state.gameView)) ? "" : '<button type="button" class="help-fab'+(screens.length>1?" paged":"")+'" data-action="tab" data-tab="help" aria-label="求助，睇支援熱線">🆘 求助</button>');
  if(scrollTop) window.scrollTo(0,0);
  initPauseGame(); initStarGame();
}
function goTab(tab){
  state.pauseGame.playing = false; state.starGame.playing = false;
  state.phase = "park"; state.tab = tab; state.lessonId = null; state.notice = "";
  /* 園區首頁即目錄（第 0 屏）；子頁記住所屬園區，共用頁保留嚟自邊個園區 */
  if(ZONE_NAMES[tab] && tab !== "city") state.zone = tab;
  else if(tab === "city") state.zone = "city";
  else if(ZONE_OF_TAB[tab] && !(SHARED_TABS.indexOf(tab) >= 0 && ZONE_NAMES[state.zone] && state.zone !== "city"))
    state.zone = ZONE_OF_TAB[tab];
  state.gameId = null; state.gameTab = null; state.gameLessonId = null;
  state.gameView = false; state.screen = 0;
  render(true);
}
function copyText(text, okMsg){
  function fallback(){
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try{ ok = document.execCommand("copy"); }catch(e){ ok = false; }
    document.body.removeChild(ta);
    state.notice = ok ? okMsg : "未能複製，請長按文字手動複製。";
    render(false);
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>{ state.notice = okMsg; render(false); }, fallback);
  } else fallback();
}

document.addEventListener("click", function(e){
  const el = e.target.closest("[data-action]");
  if(!el) return;
  const a = el.getAttribute("data-action");
  if(a==="agree"){ state.phase = "mood"; state.tab = "city"; state.zone = "city"; state.screen = 0; render(true); }
  else if(a==="today-mood"){ state.todayMood = el.getAttribute("data-mood"); render(false); }
  else if(a==="mood-skip"){ state.phase = "park"; state.tab = "city"; state.zone = "city"; state.screen = 0; render(true); }
  else if(a==="mood-go"){
    const go = el.getAttribute("data-go");
    state.phase = "park";
    if(go.indexOf("game:")===0){
      state.tab = "lessons"; state.zone = "lessons"; resetGame(go.slice(5)); state.gameView = true; state.gameReturnScreen = 0; state.screen = 0; render(true);
    } else goTab(go);
  }
  else if(a==="avatar"){ state.avatar = el.getAttribute("data-src"); render(false); }
  else if(a==="night"){ state.night = !state.night; render(false); }
  else if(a==="rain"){
    state.rainOn = !state.rainOn;
    if(state.rainOn) startRain(); else stopRain();
    render(false);
  }
  else if(a==="note-sticker"){
    const d = noteDraftFor(el.getAttribute("data-id"));
    const st = el.getAttribute("data-sticker");
    d.sticker = d.sticker === st ? "" : st;
    render(false);
  }
  else if(a==="note-chip"){
    const d = noteDraftFor(el.getAttribute("data-id"));
    const c = el.getAttribute("data-chip");
    const i = d.chips.indexOf(c);
    if(i >= 0) d.chips.splice(i,1); else d.chips.push(c);
    render(false);
  }
  else if(a==="save-note"){
    const id = el.getAttribute("data-id");
    const d = noteDraftFor(id);
    const parts = [];
    if(d.sticker) parts.push(d.sticker);
    if(d.chips.length) parts.push(d.chips.join("、"));
    parts.push("今日精力狀態 " + d.energy + " / 10");
    if(d.text.trim()) parts.push(d.text.trim());
    state.worksheets.unshift({lessonId:id, title:"個人筆記", answers:[], body:parts.join("\n"), at:new Date()});
    state.noteDraft[id] = { sticker:"", chips:[], energy:5, text:"" };
    state.notice = "已儲存。你可在工具工坊「我的個人筆記」查看。";
    render(false);
  }
  else if(a==="tab"){ goTab(el.getAttribute("data-tab")); }
  else if(a==="lesson"){
    state.pauseGame.playing = false; state.starGame.playing = false;
    state.lessonId = el.getAttribute("data-id"); state.gameId = null; state.gameView = false; state.screen = 0;
    const opened = ALL_LESSONS.find(l=>l.id===state.lessonId);
    if(opened){
      state.tab = opened.districtId==="mbip" ? "mbip" : "lessons";
      state.zone = opened.districtId==="mbip" ? "mindfulness" : "lessons";
    }
    state.worksheetError = ""; state.notice = ""; render(true);
  }
  else if(a==="back-lesson"){
    /* 返該課程目錄首頁：心靈草原八站目錄／靜觀家長目錄，唔返入園頁 */
    state.pauseGame.playing = false; state.starGame.playing = false;
    state.lessonId = null; state.notice = ""; state.gameView = false; state.gameId = null;
    state.screen = 0;
    render(true);
  }
  else if(a==="complete-lesson"){
    /* 完成一站／一課：標記完成，返園區目錄首頁睇完成狀態 */
    const id = el.getAttribute("data-id");
    const lesson = ALL_LESSONS.find(l=>l.id===id);
    const isMbip = lesson && lesson.districtId === "mbip";
    const hadReward = state.rewardSeen;
    state.completed.add(id);
    unlockReward();
    state.pauseGame.playing = false; state.starGame.playing = false;
    state.lessonId = null; state.gameView = false; state.gameId = null;
    state.tab = isMbip ? "mbip" : "lessons";
    state.zone = isMbip ? "mindfulness" : "lessons";
    state.screen = 0;
    state.notice = "✓ 已完成「" + (lesson ? lesson.title : "") + "」。目錄入面有 ✓ 標記，可以揀下"
      + (isMbip ? "一課" : "一站") + "。"
      + (hadReward ? "" : "你已可使用額外功能：首頁「學習進度」下一頁可開啟深色模式或雨聲與輕音樂。");
    render(true);
  }
  else if(a==="zone-menu"){
    /* 完成／返回：去返目前園區目錄首頁（第 0 屏），唔跳主首頁、唔返免責聲明 */
    state.pauseGame.playing = false; state.starGame.playing = false;
    state.lessonId = null; state.gameView = false; state.gameId = null; state.notice = "";
    state.tab = currentZone();
    state.screen = 0;
    render(true);
  }
  else if(a==="goto-screen"){
    state.pauseGame.playing = false; state.starGame.playing = false;
    state.screen = Number(el.getAttribute("data-screen")) || 0;
    state.notice = "";
    render(true);
  }
  else if(a==="screen-prev" || a==="screen-next"){
    state.pauseGame.playing = false; state.starGame.playing = false;
    state.screen += (a==="screen-next" ? 1 : -1);
    if(state.screen < 0) state.screen = 0;
    state.notice = "";
    render(true);
  }
  else if(a==="open-game"){
    resetGame(el.getAttribute("data-game"));
    state.gameView = true; state.gameReturnScreen = state.screen; state.screen = 0; state.notice = "";
    render(true);
  }
  else if(a==="close-game"){
    /* 站內練習完成：繼續嗰站下一頁；獨立練習完成：返園區目錄首頁 */
    state.pauseGame.playing = false; state.starGame.playing = false;
    if(state.gameView){
      state.gameView = false; state.gameId = null; state.lessonId = null;
      state.tab = currentZone(); state.screen = 0; render(true);
    }
    else if(state.screen >= (state.screenCount || 1) - 1){ render(false); }
    else { state.screen += 1; render(true); }
  }
  else if(a==="game-restart"){
    state.game.round = 0; state.game.picked = null; state.game.finished = false; state.game.tried = [];
    render(false);
  }
  else if(a==="game-retry"){ state.game.picked = null; render(false); }
  else if(a==="game-pick"){
    if(state.game.picked !== null) return;
    state.game.picked = Number(el.getAttribute("data-i"));
    render(false);
  }
  else if(a==="game-next"){
    const total = state.gameId === "literacygame" ? LITERACY_ROUNDS.length
      : state.gameId === "emotion" ? EMOTION_ROUNDS.length
      : state.gameId === "thoughtfact" ? THOUGHT_ROUNDS.length : CHOICE_ROUNDS.length;
    state.game.picked = null;
    if(state.game.round + 1 >= total){
      state.game.finished = true;
      if(state.gameId) state.game.stamps[state.gameId] = true;
      unlockReward();
    } else state.game.round += 1;
    render(false);
  }
  else if(a==="pause-start"){
    state.pauseGame = { pos: 0, dir: 1, speed: 0.1, round: 0, playing: true, msg: "", finished: false };
    render(false);
  }
  else if(a==="pause-stop"){
    const p = state.pauseGame;
    if(!p.playing) return;
    const dist = Math.abs(p.pos - 0.5);
    p.msg = dist <= 0.11 ? "停到喺冷靜區。呢一下煞車，記住佢。" : "衝過咗冷靜區。唔緊要，下一橋再停過，冇分數扣。";
    p.round += 1;
    if(p.round >= 5){ p.playing = false; p.finished = true; state.game.stamps.pausebridge = true; unlockReward(); }
    else { p.pos = p.dir > 0 ? 0 : 1; p.speed = Math.min(0.16, p.speed + 0.012); } /* 逐輪只輕微加速，上限仍係平靜節奏 */
    render(false);
  }
  else if(a==="star-start"){
    state.starGame = { playing: true, lit: 0, left: 30, finished: false };
    starItems = []; starLastSpawn = 0; starEndsAt = performance.now() + 30000;
    render(false);
  }
  else if(a==="body-feel"){
    const f = el.getAttribute("data-feel");
    const i = state.bodyFeel.indexOf(f);
    if(i>=0) state.bodyFeel.splice(i,1); else state.bodyFeel.push(f);
    render(false);
  }
  else if(a==="need"){ state.need = state.need===el.getAttribute("data-need") ? "" : el.getAttribute("data-need"); render(false); }
  else if(a==="ground-tap"){
    const i = Number(el.getAttribute("data-i"));
    state.groundCounts[i] = Math.min((state.groundCounts[i]||0)+1, GROUND_SENSES[i].n);
    render(false);
  }
  else if(a==="ground-reset"){ state.groundCounts[Number(el.getAttribute("data-i"))] = 0; render(false); }
  else if(a==="relax-restart"){ state.relaxDone = {}; state.screen = 0; render(true); }
  else if(a==="ground-restart"){ state.groundCounts = [0,0,0,0,0]; state.screen = 0; render(true); }
  else if(a==="copy-script"){ copyText(el.getAttribute("data-text"), "開口句已複製，貼去訊息就用得。"); }
  else if(a==="relax-timer"){
    const i = Number(el.getAttribute("data-i"));
    clearInterval(relaxTimer);
    let sec = 0;
    const label = document.getElementById("relax-count-"+i);
    if(label) label.textContent = "用力… 5";
    relaxTimer = setInterval(function(){
      sec += 1;
      const el2 = document.getElementById("relax-count-"+i);
      if(!el2){ clearInterval(relaxTimer); relaxTimer = null; return; }
      if(sec < 5) el2.textContent = "用力… " + (5-sec);
      else if(sec === 5) el2.textContent = "放鬆… 10";
      else if(sec < 15) el2.textContent = "放鬆… " + (15-sec);
      else {
        clearInterval(relaxTimer); relaxTimer = null;
        state.relaxDone[i] = true;
        el2.textContent = "✓ 完成呢步，按下一頁繼續";
      }
    },1000);
  }
  else if(a==="close-notice"){ state.notice = ""; render(false); }
  else if(a==="mood"){ state.mood = el.getAttribute("data-mood"); state.checkinError = ""; render(false); }
  else if(a==="checkin"){
    if(!state.mood){ state.checkinError = "未揀感受：按上一頁返去第一步揀一個感受詞彙，先儲存到。"; render(false); return; }
    state.checkins.unshift({mood:state.mood, intensity:state.intensity, body:state.bodyFeel.slice(),
      need:state.need, note:state.note.trim(), at:new Date()});
    state.mood = ""; state.note = ""; state.bodyFeel = []; state.need = ""; state.checkinError = "";
    state.notice = "已儲存記錄。按下一頁睇返你嘅記錄。";
    render(false);
  }
  else if(a==="breath"){
    if(state.breathRunning){
      clearInterval(breathTimer); breathTimer = null; state.breathRunning = false; render(false);
    } else {
      state.breathSeconds = 0; state.breathRunning = true; render(false);
      clearInterval(breathTimer);
      breathTimer = setInterval(function(){
        state.breathSeconds += 1;
        const c = document.getElementById("breath-circle");
        const n = document.getElementById("breath-count");
        if(!c){ clearInterval(breathTimer); breathTimer = null; state.breathRunning = false; return; }
        c.textContent = breathPhase(state.breathSeconds);
        if(n) n.textContent = "已呼吸 "+state.breathSeconds+" 秒 · 約 "+Math.floor(state.breathSeconds/11)+" 個回合";
      },1000);
    }
  }
  else if(a==="quiz"){ state.quizPicked[el.getAttribute("data-id")] = Number(el.getAttribute("data-i")); render(false); }
  else if(a==="save-worksheet"){
    const id = el.getAttribute("data-id");
    const lesson = ALL_LESSONS.find(l=>l.id===id);
    const draft = state.worksheetDraft[id] || [];
    const answers = lesson.worksheetQuestions
      .map(function(q,i){ return {q:q, a:(draft[i]||"").trim()}; })
      .filter(function(x){ return x.a; });
    if(!answers.length){ state.worksheetError = "請先填寫少許內容，方可儲存。"; render(false); return; }
    const body = (lesson.worksheetTitle?lesson.worksheetTitle+"\n\n":"")
      + answers.map(function(x){ return x.q+"\n"+x.a; }).join("\n\n");
    state.worksheets.unshift({lessonId:id, title:lesson.worksheetTitle||"", answers:answers, body:body, at:new Date()});
    state.worksheetDraft[id] = []; state.worksheetError = "";
    state.notice = "工作紙已儲存，可在工具工坊「我的工作紙」查看。紀錄只會留在自己的裝置。";
    render(false);
  }
  else if(a==="toggle-done"){
    const id = el.getAttribute("data-id");
    if(state.completed.has(id)){ state.completed.delete(id); state.notice = "已取消完成標記。"; }
    else { state.completed.add(id); state.notice = ""; unlockReward(); }
    /* 取消完成標記先停留完成頁；完成本身用 complete-lesson 返園區目錄 */
    render(false);
  }
  else if(a==="delete-worksheet"){ state.worksheets.splice(Number(el.getAttribute("data-i")),1); state.notice = "已刪除。"; render(false); }
  else if(a==="copy-worksheet"){
    const w = state.worksheets[Number(el.getAttribute("data-i"))];
    if(w) copyText(w.body, "文字已複製，可以貼去你想留低嘅地方。");
  }
  else if(a==="enlarge"){ state.enlarged = Number(el.getAttribute("data-i")); render(false); }
  else if(a==="close-lightbox"){ state.enlarged = null; render(false); }
  else if(a==="mood-answer"){ state.moodAnswers[el.getAttribute("data-q")] = el.getAttribute("data-o"); state.moodResult = false; render(false); }
  else if(a==="mood-result"){ state.moodResult = true; render(false); }
  else if(a==="feedback-cat"){ state.feedbackCategory = el.getAttribute("data-cat"); render(false); }
  else if(a==="copy-feedback"){
    if(!state.feedbackBody.trim()){ state.feedbackError = "請先填寫意見，方可複製。"; render(false); return; }
    state.feedbackError = "";
    copyText("MindLitera 意見回饋（"+state.feedbackCategory+"）\n"+state.feedbackBody.trim(),
      "意見已複製，貼去訊息或者電郵就可以交俾主持人。多謝你！");
  }
  else if(a==="lang"){ state.lang = el.getAttribute("data-lang"); render(false); }
  else if(a==="font"){ state.fontScale = Number(el.getAttribute("data-scale")); render(false); }
  else if(a==="motion"){ state.reduceMotion = !state.reduceMotion; render(false); }
});
document.addEventListener("pointerdown", function(e){
  if(e.target.id !== "star-canvas" || !state.starGame.playing) return;
  const rect = e.target.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width * 480;
  const y = (e.clientY - rect.top) / rect.height * 360;
  let hit = -1, best = 44;
  starItems.forEach(function(it, i){
    const d = Math.hypot(it.x - x, it.y - y);
    if(d < best){ best = d; hit = i; }
  });
  if(hit >= 0){
    starItems.splice(hit, 1);
    state.starGame.lit += 1;
  }
  const gl = document.getElementById("star-glow");
  if(gl) gl.textContent = "⭐ " + (state.starGame.lit >= 10 ? "花園好光喇 ✨" : state.starGame.lit >= 5 ? "花園慢慢亮起…" : "星光收集緊…");
});
document.addEventListener("input", function(e){
  const el = e.target.closest("[data-input]");
  if(!el) return;
  const kind = el.getAttribute("data-input");
  if(kind==="intensity"){
    state.intensity = Number(el.value);
    const v = document.getElementById("intensity-val");
    if(v) v.textContent = state.intensity;
  }
  else if(kind==="note"){ state.note = el.value; }
  else if(kind==="worksheet"){
    const wid = el.getAttribute("data-id");
    if(!Array.isArray(state.worksheetDraft[wid])) state.worksheetDraft[wid] = [];
    state.worksheetDraft[wid][Number(el.getAttribute("data-i"))] = el.value;
  }
  else if(kind==="feedback"){ state.feedbackBody = el.value; }
  else if(kind==="note-energy"){
    const d = noteDraftFor(el.getAttribute("data-id"));
    d.energy = Number(el.value);
    const v = document.getElementById("note-energy-val");
    if(v) v.textContent = d.energy;
  }
  else if(kind==="note-text"){ noteDraftFor(el.getAttribute("data-id")).text = el.value; }
});
document.addEventListener("play", function(e){
  document.querySelectorAll("audio").forEach(function(x){ if(x!==e.target) x.pause(); });
}, true);
document.addEventListener("keydown", function(e){
  if(e.key==="Escape" && state.enlarged!==null){ state.enlarged = null; render(false); }
});
render(false);
