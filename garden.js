/* 靜觀花園：靜觀家長八課、錄音、芽芽故事人物、靜觀頁面 */
const MBIP_DISTRICT = {
  id: "mbip",
  step: "家長",
  name: "靜觀家長",
  tagline: "以覺察，陪伴孩子成長。先穩定自己，再回應孩子。",
  color: "#2F6F5E",
  soft: "#DCE9E2",
};

const MBIP_LESSONS = [
  {
    id: "mbip-1-autopilot",
    districtId: "mbip",
    title: "注意力與自動導航",
    subtitle: "靜觀：身體掃描 · 工作紙：自動導航覺察記錄",
    minutes: 60,
    why: "很多家長不是不想溫和，而是壓力一來，催促、說教、重複命令、責罵便自動彈出——這就是「自動導航模式」。身體往往比說話更早發訊號：心跳加快、肩頸緊繃、呼吸變快。覺察身體，就是覺察自己正由覺察模式滑向自動模式，這是改變的第一步。",
    body: [
      "靜觀訓練「身體掃描」：坐好或躺好，讓呼吸慢下來，按順序掃描身體，留意每個部位的感覺——緊、鬆、熱、冷、麻、重。不批判、不分析，也不勉強改變。分心很正常，發現後輕輕把注意力帶回身體。這個練習訓練的，正是教養中最需要的注意力。",
      "橋樑：身體是自動導航的警號。孩子拖延功課、玩手機不肯停、頂嘴、賴床時，你的身體有什麼反應？那句說話是想過才說，還是自動彈出？身體警號在哪一刻出現？看見警號，你便有機會在反應之前，先停一停。",
      "也要看見循環：前因、行為、結果（ABC）是一個循環，反應不是突然發生的。孩子拖延（前因）→ 家長催促責罵（行為）→ 孩子更抗拒或更拖延（結果）→ 家長更催促。覺察循環，才有機會在自己那一環作出不同選擇。",
    ],
    example: {
      title: "功課時間的警號",
      text: "阿玲每晚陪兒子做功課，不到十分鐘便開始催促。做身體掃描後，她發現催促之前，肩膊會先繃緊、呼吸變淺。之後每當肩膊緊，她便提醒自己：「自動導航啟動了。」先放鬆肩膊、呼吸三口，才開口說話，催促次數明顯減少。",
    },
    flow: ["身體掃描，留意身體感覺", "認住自己的身體警號", "警號出現＝自動導航啟動", "停一停，再選擇回應"],
    practice: "家居練習：每日身體掃描約 10 分鐘，記錄最有感覺的部位。親子活動「情緒天氣報告」：每晚睡前各用天氣形容心情，只分享、不評價，約 2 分鐘。",
    quiz: {
      q: "「自動導航模式」指的是什麼？",
      options: ["孩子自動自覺做功課", "壓力下催促、說教、責罵等慣性反應，未經覺察便彈出", "用手機應用程式管教孩子"],
      answer: 1,
      explain: "對。自動導航是壓力下的慣性反應。身體警號（心跳快、肩頸緊）往往最早出現，覺察到它，便有機會停一停再回應。",
    },
    worksheetTitle: "自動導航覺察記錄",
    worksheetQuestions: ["本週最具挑戰的親子事件是什麼？", "身體有什麼變化？", "情緒與強度（0–10）是什麼？", "當時的想法是什麼？", "我的反應是什麼？", "如果重來，我希望如何回應？"],
  },
  {
    id: "mbip-2-anchor",
    districtId: "mbip",
    title: "錨定與穩定自己",
    subtitle: "靜觀：錨點探索 · 工作紙：我的情緒升高地圖",
    minutes: 60,
    why: "孩子頂嘴的一刻，心很容易被怒氣帶走。錨定練習訓練「把注意力帶回來」的能力：先回到身體，穩定自己，才回應孩子。錨點就是衝突中的煞車——沒有煞車，說話只會愈說愈傷。",
    body: [
      "靜觀訓練「錨點探索」：逐一體驗四個錨點，每個停留約 3 分鐘——雙腳（腳底接觸地面的重量與溫度）、雙手（手掌感覺，輕握再放開）、坐姿（背部與椅子的支撐）、呼吸（觀察節奏，不必刻意改變）。為每個錨點評分（0–10 分平靜程度），選出最適合自己的最佳錨點。",
      "橋樑：錨定是 STOP 的核心。S（Stop）停下來；T（Take a breath）用錨點呼吸；O（Observe）觀察身體、情緒與孩子；P（Proceed）有意識地選擇回應。衝突中不需要想通所有道理，先完成 STOP，說話自然不同。",
      "小組活動「STOP 慢動作重播」：講述最近一次失控事件，慢動作重播——哪一秒可插入 S？用什麼錨點做 T？O 會看見什麼？P 可以說什麼？預先排練，真正衝突時才用得出來。",
    ],
    example: {
      title: "先踩穩雙腳",
      text: "陳先生最易在早上趕出門時失控。他的最佳錨點是雙腳。現在孩子賴床時，他先感受腳底踩地、呼吸三口（S＋T），看見孩子其實未睡醒、自己其實怕遲到（O），然後平穩地說：「還有十分鐘，我在門口等你。」（P）",
    },
    flow: ["S Stop：停下來", "T 用錨點呼吸", "O 觀察身體、情緒、孩子", "P 有意識地選擇回應"],
    practice: "家居練習：每日錨定練習約 10 分鐘；情緒升高時先用錨點，再回應，記錄一次成功經驗。親子活動「腳踏實地遊戲」：與孩子赤腳站立感受腳底，再慢走十步，約 5 分鐘。",
    quiz: {
      q: "STOP 中的 T 是什麼意思？",
      options: ["Talk：立即說清楚道理", "Take a breath：用錨點呼吸，先穩定自己", "Time-out：立即處罰孩子"],
      answer: 1,
      explain: "對。先停下（S），用錨點呼吸穩定自己（T），觀察（O），才有意識地回應（P）。",
    },
    worksheetTitle: "我的情緒升高地圖",
    worksheetQuestions: ["最容易失控的情境是什麼？", "我的升高訊號是什麼？", "我的最佳錨點是什麼？", "本週使用錨定的事件與效果如何？"],
  },
  {
    id: "mbip-3-thoughts-abc",
    districtId: "mbip",
    title: "想法模式與經驗模式",
    subtitle: "靜觀：想法、情緒與身體覺察 · 工作紙：事件—想法—情緒／ABC 分析",
    minutes: 60,
    why: "「他故意激我」「我是一個失敗的家長」——這些想法出現時感覺很真，但想法只是念頭，不一定是事實。被第一個想法牽著走，便看不見孩子行為的全貌；看見念頭，才看得見行為背後的原因。",
    body: [
      "靜觀訓練「三層覺察」：身體感受（胸口緊繃、肩膀僵硬、呼吸急促——身體最誠實地反映情緒）；情緒命名（說出當下情緒：生氣、擔心、挫敗，情緒便不再主導行動）；念頭觀察（留意浮現的想法，理解這些只是念頭，不一定是事實）。",
      "橋樑：同一情境可以有很多種想法。孩子做功課望向窗外，想法可以是「他故意偷懶」，也可以是「他累了」「題目太難」「他在想答案」。放下「故意」的標籤，你才看得見行為的 ABC 全貌：前因 A（觸發情境）、行為 B（孩子做了什麼）、後果 C（之後發生什麼，影響行為會否重複）。",
      "做 ABC 偵探時，也要問：孩子這個行為可能想得到什麼？注意、逃避、物品、控制感，還是感官刺激？理解行為的功能，教養方法才能對準需要，而不是只靠責罵壓下去。",
    ],
    example: {
      title: "望向窗外的孩子",
      text: "阿珍見女兒做功課望窗，第一個想法是「又偷懶」，怒氣即升。她停一停做三層覺察：肩膊緊（身體）、擔心成績（情緒）、「她故意偷懶」（念頭）。再想替代想法：「可能這題太難。」她改為問：「邊一題卡住？」女兒果然是卡在數學題，衝突沒有發生。",
    },
    flow: ["覺察身體感受", "為情緒命名", "觀察念頭：是事實還是推測？", "用 ABC 看行為全貌"],
    practice: "家居練習：每日三層覺察練習約 10 分鐘。「好奇偵探」：選一個令你困惑的孩子行為，先觀察三天、記錄 ABC，才決定如何處理。",
    quiz: {
      q: "孩子不肯收拾玩具，ABC 分析中的「前因 A」可能是？",
      options: ["孩子天生懶惰", "剛玩得投入、被要求立即停止轉換活動", "家長管教失敗"],
      answer: 1,
      explain: "對。前因是觸發情境，例如玩得投入時被要求立即停止。看見前因，便可以提前預告、給予過渡，減少衝突。",
    },
    worksheetTitle: "事件—想法—情緒／ABC 分析",
    worksheetQuestions: ["事件是什麼？", "我的想法是事實還是推測？", "我的情緒與身體反應是什麼？", "替代想法可以是什麼？", "ABC（前因／行為／後果）是什麼？", "孩子可能想得到什麼？"],
  },
  {
    id: "mbip-4-breathing-space",
    districtId: "mbip",
    title: "呼吸空間與從反應到回應",
    subtitle: "靜觀：三分鐘呼吸空間 · 工作紙：呼吸空間＋清楚指令",
    minutes: 60,
    why: "反應與回應的分別，就在那幾分鐘的停頓。呼吸空間讓你由「被情緒推著說」變成「選擇怎樣說」；而清楚指令，就是選擇之後的說話方式——孩子聽得明，才配合得到。",
    body: [
      "靜觀訓練「三分鐘呼吸空間」：停下來創造空間；覺察當下，承認感受；專注呼吸，安定下來；擴展覺察至全身與周遭。反覆練習，之後更可在干擾中練習——真正的衝突現場，本來就不安靜。",
      "橋樑：呼吸空間之後，說話才清楚。清楚指令的原則：一次一件事、語句簡短、內容具體（動作＋地點＋時間）、語氣平穩、保持一致。說「要做什麼」，而不是「不要做什麼」。例如：「請在客廳把積木收進藍色盒子裡，現在就開始。」",
      "小組活動「指令改造工房」：把 NG 指令（「你快啲啦，講極唔聽！」）改寫成清楚指令，輪流說出，另一人扮演孩子回應感受。哪個版本較願意配合？為什麼？親身感受過，便知道指令清晰對孩子有多重要。",
    ],
    example: {
      title: "一句指令的分別",
      text: "「你成日亂丟嘢，快啲執啦！」孩子聽到的只有責罵，不知道先做哪樣。改成呼吸空間後說：「請把地上的書放回書架，現在開始，我等你。」孩子知道做什麼、在哪裡、何時做，配合意願完全不同。",
    },
    flow: ["停下來，創造空間", "覺察想法／情緒／身體", "聚焦呼吸，擴展覺察", "給出清楚指令：動作＋地點＋時間"],
    practice: "家居練習：每日呼吸空間練習，衝突時先做呼吸空間再說話。親子活動「倒數提醒約定」：轉換活動前提前預告（例如「還有五分鐘」），記錄孩子反應。",
    quiz: {
      q: "以下哪一句是清楚指令？",
      options: ["「你快啲啦，講極唔聽！」", "「唔好再亂丟嘢！」", "「請把積木收進藍色盒子，現在就開始。」"],
      answer: 2,
      explain: "對。清楚指令一次一件事、具體說明動作＋地點＋時間、語氣平穩，說「要做什麼」而不是「不要做什麼」。",
    },
    worksheetTitle: "呼吸空間＋清楚指令",
    worksheetQuestions: ["事件是什麼？", "覺察到的想法是什麼？", "覺察到的情緒是什麼？", "覺察到的身體感覺是什麼？", "聚焦呼吸、擴展覺察後，我決定如何回應？", "我的清楚指令（動作＋地點＋時間）是什麼？"],
  },
  {
    id: "mbip-5-mindful-communication",
    districtId: "mbip",
    title: "靜觀溝通與正向互動",
    subtitle: "靜觀：回應呼吸空間＋傾聽覺察 · 工作紙：靜觀傾聽記錄",
    minutes: 60,
    why: "傾聽時心被自己的想法帶走——急著反駁、急著解決、急著說教——便聽不見孩子。錨定在身，才能聽見孩子：先聽後說，是親子信任的身體基礎。",
    body: [
      "靜觀訓練「回應呼吸空間與傾聽覺察」：覺察當下（身體感覺、情緒、念頭）；收攝注意（回到錨點：雙腳、雙手、呼吸）；擴展覺知（整個身體與周圍空間）；善巧回應（自問「此刻什麼回應有幫助？什麼能支持孩子的福祉？」）。練習說話與傾聽時維持錨點，既覺察自己，也覺察對方。",
      "橋樑：先聽後說五步——停下來，轉身看著孩子；傾聽不打斷；反映感受（「我聽到你覺得……」）；冷靜後再給建議；建立信任。孩子感到被聽見，情緒先降下來，道理才聽得進去。",
      "小組活動「反映感受接龍」：抽孩子說話卡（例如「老師都只罵我！」），即時以反映感受回應，而不是立即批評或解決。反映感受不是同意所有行為，而是先承認感受，再處理行為。",
    ],
    example: {
      title: "「老師都只罵我！」",
      text: "兒子放學大叫「老師都只罵我！」媽媽忍住不說「一定是你先曳」，先錨定呼吸，反映感受：「我聽到你覺得好委屈，好像只有你被罵。」兒子眼圈一紅，慢慢說出原來是小組被扣分。被聽見之後，他才願意一起想辦法。",
    },
    flow: ["停下來，轉身看著孩子", "錨定身體，傾聽不打斷", "反映感受：「我聽到你覺得…」", "冷靜後再給建議"],
    practice: "家居練習：每日回應呼吸空間練習。親子活動「十分鐘特別時間」：孩子主導遊戲／傾談，家長只陪伴觀察，不指導、不批評。",
    quiz: {
      q: "孩子說「我唔想返學」，哪個回應是反映感受？",
      options: ["「唔返學點得，快啲起身！」", "「我聽到你今日好唔想返學，係咪有啲擔心？」", "「你成日都咁懶。」"],
      answer: 1,
      explain: "對。先反映感受、表達理解，孩子感到被聽見，之後才談得上處理問題。",
    },
    worksheetTitle: "靜觀傾聽記錄",
    worksheetQuestions: ["孩子說了什麼？", "我的回應是什麼？", "我有沒有做到不打斷？", "我有沒有做到不批評？", "我有沒有做到不急著解決？", "我有沒有做到眼神接觸？", "孩子的反應如何？"],
  },
  {
    id: "mbip-6-positive-attention",
    districtId: "mbip",
    title: "正向注意、稱讚與增強",
    subtitle: "靜觀：十指欣賞 · 工作紙：稱讚升級＋家庭增強計劃",
    minutes: 60,
    why: "注意力放在哪裡，行為便在哪裡生長。只看見孩子做錯的時刻，親子之間便只剩下糾正；看見孩子做對的時刻，具體說出來，好行為便被強化。正向注意力是重要的教養工具之一。",
    body: [
      "靜觀訓練「十指欣賞」：逐隻手指停頓欣賞——身邊的物件、大自然的事物、生命中的人或事。用身體感受，而不是在腦中列清單。慢慢建立全面的欣賞與感恩狀態。",
      "橋樑：欣賞的心，看得見孩子的好。十指欣賞訓練注意力指向「已經擁有的好」；教養中同一副眼睛，就是正向注意。具體稱讚要描述行為（「你自己把書包收拾好，很有條理」），而非籠統的「你真棒」；即時回饋，加上非語言鼓勵（微笑、拍肩），效果更佳。",
      "也要分清賄賂與增強：事前交易（「你乖我就買玩具」，在行為未發生前討價還價）容易變成討價還價，未必幫到孩子建立習慣；事後回饋（行為發生後按事先說好的規則給予肯定與獎勵）建立自我效能。獎勵不是賄賂，規則要事先說清楚。",
    ],
    example: {
      title: "稱讚升級",
      text: "「你好乖」升級為：「你剛才自己開始做功課，不用我催，我很欣賞你的自律。」女兒聽見具體行為被看見，之後幾天都主動坐到書桌前。被看見的好行為，會自己重複出現。",
    },
    flow: ["十指欣賞，訓練欣賞的眼睛", "看見孩子做對的時刻", "具體稱讚：描述行為", "即時回饋，強化好行為"],
    practice: "家居練習：每日十指欣賞，記錄一件欣賞孩子的事。親子活動「十指欣賞親子版」：與孩子逐隻手指分享欣賞，約 5 分鐘。",
    quiz: {
      q: "以下哪一句是具體稱讚？",
      options: ["「你真棒！」", "「你自己把玩具收回盒子，收拾得很整齊。」", "「你乖我就買雪糕。」"],
      answer: 1,
      explain: "對。具體稱讚描述孩子做對的行為，孩子便知道哪個行為值得重複；事前交易則是賄賂，會削弱動機。",
    },
    worksheetTitle: "稱讚升級＋家庭增強計劃",
    worksheetQuestions: ["把「你很乖」升級為具體稱讚，怎樣說？", "把「你真棒」升級為具體稱讚，怎樣說？", "把「你很努力」升級為具體稱讚，怎樣說？", "增強計劃的目標行為是什麼？", "集點方式是什麼？", "達成後獎勵是什麼？", "家長稱讚句是什麼？"],
  },
  {
    id: "mbip-7-boundaries",
    districtId: "mbip",
    title: "困難情境中的調節與界線",
    subtitle: "靜觀：靜心步行 · 工作紙：我的界線計劃",
    minutes: 60,
    why: "界線不是靠大聲，是靠穩定。家長先接地、穩定自己，說話才有份量；情緒失控時設的界線，往往變成懲罰與拉鋸，孩子學到的只是恐懼，而不是規矩。",
    body: [
      "靜觀訓練「靜心步行」：慢行，留意雙腳與地面的接觸、重量轉移。心跑到過去、未來或擔憂時，溫柔地回到腳步。練習在觸發情境中，以步行重新接地——身體落地，心便安定。",
      "橋樑：界線三步曲——第一，反映孩子狀態（降低防衛）：「你好嬲，唔想停低玩。」第二，指出具體行為（不批評人格）：「但打人是不可以的。」第三，說明後果（清楚、冷靜、與行為相關）：「如果你再打人，玩具要休息十分鐘。」",
      "非懲罰性後果四原則：簡短、一致、冷靜、合理。行為一樣，後果一樣；指令最多說兩次，不爭辯、不拉鋸。比例上，稱讚要比後果多好多（例如約 5 次稱讚對 1 次後果，屬經驗法則，不是硬性標準）——正向注意力永遠行先。",
    ],
    example: {
      title: "公共場所哭鬧",
      text: "兒子在商場因買不到玩具大哭。媽媽先感受雙腳踩地、慢慢呼吸（接地），蹲下說：「你好失望，好想買（反映狀態）。但我們講好今日不買玩具（指出界線）。你哭完，我們一起去食茶點；如果你繼續大叫，我們要先離開商場（後果）。」語氣平穩，兒子慢慢冷靜下來。",
    },
    flow: ["先接地：錨點／靜心步行", "反映孩子狀態", "指出具體行為", "冷靜說明後果"],
    practice: "家居練習：每日靜心步行約 10 分鐘。親子活動「冷靜角共建」：與孩子一起佈置冷靜角，約定雙方情緒高時都可使用——冷靜不是退讓，是力量。",
    quiz: {
      q: "非懲罰性後果的四原則是？",
      options: ["大聲、嚴厲、即時、加倍", "簡短、一致、冷靜、合理", "講道理、拉鋸、重複、威脅"],
      answer: 1,
      explain: "對。後果要簡短、一致、冷靜、合理，並與行為相關；先穩定自己，界線才站得穩。",
    },
    worksheetTitle: "我的界線計劃",
    worksheetQuestions: ["我選擇的情境是什麼？", "先接地用的錨點／步行位置是什麼？", "反映孩子狀態的說話是什麼？", "指出行為的說話是什麼？", "說明後果的說話是什麼？", "我有沒有做到簡短？", "我有沒有做到一致？", "我有沒有做到冷靜？", "我有沒有做到合理？"],
  },
  {
    id: "mbip-8-integration",
    districtId: "mbip",
    title: "整合、維持與預防",
    subtitle: "靜觀：慈心靜觀 · 工作紙：未來親職計劃",
    minutes: 60,
    why: "技巧會生疏，自我批判會令人放棄。維持教養改變，靠的不是完美，而是跌倒後回來的能力。慈心練習讓你在做得不好時，仍能溫柔地回到練習——這正是彈性：彎得下，也彈得回。",
    body: [
      "靜觀訓練「慈心靜觀」：安定身心，感受呼吸。吸氣默念「願我安樂」，呼氣「願我平安」。再把祝福擴展到孩子、關心的人與朋友：「願你安樂，願你平安。」先善待自己，才有力善待孩子。",
      "橋樑：慈心是維持改變的燃料。八課的工具——身體掃描、錨定、STOP、ABC、呼吸空間、清楚指令、靜觀傾聽、具體稱讚、界線三步曲——選出最適合自己家庭的 5 件放入工具箱，並為最擔心的未來情境預先設計應對計劃、預演一次。",
      "凡是過往，皆為序章；今天，你可以自由選擇。過去的教養方式不定義你，每一次停頓、每一次選擇回應，都是在鋪一條新路。給三個月後的自己一句話，提醒自己為何開始。",
    ],
    example: {
      title: "工具箱與預演",
      text: "阿玲的工具箱選了：肩膊警號、雙腳錨點、呼吸空間、具體稱讚、界線三步曲。她最擔心考試週的衝突，預先計劃：先呼吸空間，再用清楚指令安排溫習時間，完成後具體稱讚。預演過，真正到考試週時，她果然穩得多。",
    },
    flow: ["慈心靜觀，先善待自己", "選 5 件工具放入工具箱", "為未來情境預演應對", "訂立自我照顧計劃"],
    practice: "持續家居練習：每日靜觀練習約 10 分鐘（自選身體掃描、錨定、呼吸空間、步行、慈心）。親子活動「慈心祝福儀式」：睡前互相祝福，約 3 分鐘。每週檢視工具箱，按需要調整。",
    quiz: {
      q: "維持教養改變最靠什麼？",
      options: ["永遠不犯錯、做到完美", "跌倒後溫柔地回到練習的能力", "孩子完全聽話"],
      answer: 1,
      explain: "對。慈心讓你在做得不好時仍能回到練習。彈性不是硬撐不跌，而是跌低後起身再行。",
    },
    worksheetTitle: "未來親職計劃",
    worksheetQuestions: ["我最想維持的技巧是什麼？", "我最擔心的情境是什麼？", "穩定自己的應對策略是什麼？", "教導孩子的應對策略是什麼？", "界線的應對策略是什麼？", "我的自我照顧計劃是什麼？", "給三個月後自己的一句話是什麼？"],
  },
];

const MBIP_TOOL_CARDS = [
  {
    group: "前因管理（清楚指令）",
    cards: [
      { name: "清楚指令卡", text: "一次一件事，說「要做什麼」。避免「不要亂丟」。" },
      { name: "倒數提醒卡", text: "提前預告，減少轉換衝突。" },
      { name: "選擇卡", text: "兩個都能接受的選項，不能是威脅式選擇。" },
      { name: "環境調整卡", text: "減少干擾、準備好材料。" },
      { name: "提示卡", text: "口頭或動作提示開始，提示比責備有效。" },
      { name: "分小步卡", text: "任務拆細，小成功帶來大動力。" },
    ],
  },
  {
    group: "行為教導（示範、練習）",
    cards: [
      { name: "示範卡", text: "先做給孩子看；孩子不是故意不會，是還沒學會。" },
      { name: "模擬卡", text: "平靜時練習困難情境；練習要在非衝突時進行。" },
    ],
  },
  {
    group: "正向強化（稱讚、獎勵）",
    cards: [
      { name: "具體稱讚卡", text: "說出孩子做對了什麼，越具體越有效。" },
      { name: "塑造卡", text: "先稱讚開始，再慢慢提高要求。" },
      { name: "獎勵卡／獎勵菜單卡", text: "星星點數累積動機，多種獎勵讓孩子選擇。獎勵不是賄賂，規則事先說清楚。" },
    ],
  },
  {
    group: "界線與後果",
    cards: [
      { name: "冷靜卡", text: "先穩定自己；冷靜不是退讓，是力量。" },
      { name: "不爭辯卡", text: "不講道理、不拉鋸。" },
      { name: "不重複卡", text: "指令最多說兩次。" },
      { name: "策略性不回應卡", text: "小摩擦不反應，好行為立即稱讚。" },
      { name: "冷靜暫停卡", text: "事前講明地點同時間，短暫、冷靜地暫停一下；是冷靜空間，不是孤立或懲罰，之後要修復關係。" },
      { name: "一致卡", text: "行為一樣，後果一樣。" },
      { name: "比例卡", text: "稱讚要比後果多好多（例如約 5 次稱讚對 1 次後果，屬經驗法則，不是硬性標準）；正向注意力是重要的教養工具之一。" },
    ],
  },
  {
    group: "家長自我調節",
    cards: [
      { name: "覺察卡", text: "停一下，問自己「我現在在想什麼」。" },
      { name: "替代想法卡", text: "平衡想法取代自動負面解讀；想法改變行為。" },
    ],
  },
];

const RECORDINGS = [
  {
    id: "body-scan",
    lessonId: "mbip-1-autopilot",
    title: "身體素描",
    desc: "坐好或躺好，逐一留意身體每個部位嘅感覺。分心好正常，發現後輕輕帶返注意力返嚟身體。",
    src: "assets/asset-001.m4a",
  },
  {
    id: "anchoring",
    lessonId: "mbip-2-anchor",
    title: "定錨練習",
    desc: "回到雙腳、雙手、坐姿同呼吸，搵一個令自己穩定落嚟嘅錨點。先穩定自己，再回應孩子。",
    src: "assets/asset-002.m4a",
  },
  {
    id: "breathing-space",
    lessonId: "mbip-4-breathing-space",
    title: "三步呼吸空間",
    desc: "停下來覺察當下，聚焦呼吸，再擴展覺察至全身。情緒高時，先俾自己一個呼吸空間。",
    src: "assets/asset-003.m4a",
  },
];

const YAYA_MOODS = [
  { name: "芽芽（平常心）", img: "assets/asset-004.webp", alt: "芽芽平靜坐好，靜靜地呼吸", text: "靜靜地呼吸，不追逐，不逃避。此刻就是此刻，已經足夠。" },
  { name: "芽芽（喜悅）", img: "assets/asset-005.webp", alt: "芽芽微笑，感受心中溫暖", text: "輕輕感受心中升起的溫暖，不執著於它的停留，只是感激它的到來。" },
  { name: "芽芽（憤怒）", img: "assets/asset-010.webp", alt: "芽芽嬲，火紅能量升起", text: "火紅的能量在胸口升起——先停下來，深呼吸，觀察它，而不是成為它。" },
  { name: "芽芽（焦慮／恐懼）", img: "assets/asset-006.webp", alt: "芽芽緊張冒汗，身體在顫抖", text: "身體在顫抖，那是訊號，不是威脅。把手放在心口，告訴自己：「我現在是安全的。」" },
  { name: "芽芽（憂鬱）", img: "assets/asset-008.webp", alt: "芽芽淡藍色靜默，悲傷被陪伴", text: "淡藍色的靜默。靜觀提醒我們：悲傷不需要被修復，只需要被陪伴。" },
];
const FAMILY_CHARACTERS = [
  { name: "樹爸爸", img: "assets/asset-012.webp", alt: "著好衫嘅樹爸爸沉默站立，如同穩定的錨點", text: "沉默地站立，如同呼吸中那個穩定的錨點——無論外界如何搖晃，根始終在。" },
  { name: "大地媽媽", img: "assets/asset-013.webp", alt: "著好衫嘅大地媽媽溫柔微笑，只是接納", text: "不評判、不要求，只是接納。她教導我們：對自己，也可以如此溫柔。" },
  { name: "草姊姊", img: "assets/asset-014.webp", alt: "著好衫嘅草姊姊抱住手臂，帶點小脾氣", text: "她的小脾氣提醒我們：成長本來就不平順，起伏也是生命力的一部分。" },
  { name: "家長們", img: "assets/asset-011.webp", alt: "著好衫嘅樹家長相依而立，靜靜陪伴", text: "兩棵樹相依而立，靜觀中的「共同臨在」——彼此不需言語，只是在。" },
];
const PARTNER_CHARACTERS = [
  { name: "雲朵好朋友", img: "assets/asset-009.webp", alt: "雲朵好朋友微笑，情緒如雲來去", text: "情緒如雲，來了，我們注意到它；去了，我們放它走。不抓取，不壓抑。" },
  { name: "害羞同學", img: "assets/asset-015.webp", alt: "紫色害羞同學抱住膝頭，葉片輕輕合攏", text: "含羞草的葉片輕輕合攏，提醒我們：尊重他人的邊界，也是一種靜觀的慈悲。" },
  { name: "蝸牛鄰居", img: "assets/asset-016.webp", alt: "戴眼鏡嘅蝸牛鄰居拄住拐杖，慢慢行", text: "每一步都是有意識的移動。慢，不是落後，而是真正地活在每一個當下。" },
  { name: "向日葵老師", img: "assets/asset-017.webp", alt: "向日葵老師著住裙，拿住書同向日葵微笑", text: "她不追光，她本身就轉向光。引導孩子們找到自己內在那份本來的明亮。" },
  { name: "小蜜蜂大眾", img: "assets/asset-018.webp", alt: "一群小蜜蜂忙忙碌碌，喧囂在外", text: "嗡嗡的世界中，靜觀讓我們成為自己呼吸的觀察者——喧囂在外，寧靜在內。" },
];
const STORIES = [
  { title: "芽芽同感受朋友們", img: "assets/asset-019.webp", alt: "芽芽同藍色、橙色、黃色、紫色感受朋友，喺心形花園一齊靜靜坐", caption: "無論風雨或陽光。每一種感受，都可以一齊靜靜坐低。" },
  { title: "暴風雨中嘅小芽", img: "assets/asset-020.webp", alt: "四格故事：芽芽喺暴風雨中好害怕，雲朵好朋友話情緒像天氣會變化，芽芽試向日葵老師教嘅三步，最後暴風雨冇咁可怕，見到彩虹", caption: "情緒像天氣，會變化的。注意呼吸、注意身體、接納當下。" },
  { title: "思緒就像雲朵", img: "assets/asset-021.webp", alt: "四格故事：芽芽浮喺水面，開心、悲傷、憤怒嘅雲嚟咗又走咗，芽芽張開手話此刻的我剛剛好", caption: "它們來了，也走了。此刻的我，剛剛好。" },
  { title: "靜心湖呼吸", img: "assets/asset-022.webp", alt: "四格故事：芽芽喺靜心湖練習呼吸，馬騮跳出嚟，芽芽聽到但繼續呼吸，每一次呼吸像安靜嘅泡泡，分心後又回來", caption: "情緒像雲，來了又會走。分心唔緊要，我又回來了。" },
  { title: "大地媽媽的懷裡", img: "assets/asset-023.webp", alt: "四格故事：芽芽躺喺草地上看棉花糖雲飄過，雲朵好朋友話放鬆就像雲朵一樣，芽芽覺察手指、肩膀、腳底，蝸牛陪住慢慢觀察", caption: "躺在草地上，看著雲飄過。慢慢觀察，什麼都不用急。" },
  { title: "三次深呼吸", img: "assets/asset-024.webp", alt: "四格故事：芽芽閉上眼做三次深呼吸，面前飄住彩虹泡泡藏住溫暖回憶，草姊姊話回憶來了就看看，著好衫嘅大地媽媽抱住芽芽話所有感受都值得被溫柔看見", caption: "回憶來了就看看，走了也沒關係。所有感受都值得被溫柔看見。" },
  { title: "跌進河裡", img: "assets/asset-025.webp", alt: "四格故事：芽芽跌進河裡腳被卡住又氣又怕，拍打石頭手更痛，小鳥話可以溫柔對待自己嘅感受，芽芽閉上眼呼吸，心情平靜後諗出辦法把腳抽出來", caption: "你可以不喜歡這件事。但也可以溫柔對待自己的感受。" },
  { title: "洞穴裡的光", img: "assets/asset-026.webp", alt: "四格故事：芽芽喺洞穴裡迷路有啲怕，姐姐拍拍佢隻手話呼吸一直都在陪你，芽芽做身體掃描感受掌心嘅溫暖，黑暗不再可怕，因為光係從心裡亮起來的", caption: "呼吸一直都在陪你。光，是從心裡亮起來的。" },
  { title: "風大的山頂", img: "assets/asset-027.webp", alt: "四格故事：芽芽喺風大嘅山頂停唔到，樹爸爸話先感受腳下嘅泥土，大地媽媽話你現在是安全的，芽芽重新站穩", caption: "先感受腳下的泥土。原來停下來，就能聽見身體的秘密。" },
  { title: "畫一小點", img: "assets/asset-028.webp", alt: "四格故事：芽芽看住白紙唔知畫乜，向日葵老師話先畫一個小點，芽芽畫咗一點再加線條、顏色、形狀，最後變成一幅美麗嘅畫", caption: "那就先畫一個小點吧。成長就是這樣，一點一點來。" },
  { title: "我希望…", img: "assets/asset-029.webp", alt: "芽芽靜靜坐喺卡片下面，卡片寫住我希望", caption: "閉上眼，慢慢想。唔使急，想到先講。" },
];

function mindfulnessHtml(){
  const mbipDone = MBIP_LESSONS.filter(l=>state.completed.has(l.id)).length;
  const story = storyScreens("mindfulness", "#2F6F5E", "#DCE9E2",
    zoneBackLink("靜觀花園目錄")
    + '<p class="small dim" style="margin-bottom:6px">' + sents("坐低一陣。唔舒服可以停、開眼，可隨時停止。") + "</p>");
  const gameScreen = 1 + story.length;
  const dir = dirHead("🌿 靜觀花園 · 目錄","揀一項入去，做完返嚟呢個目錄。唔舒服可以停、開眼。")
    + '<nav class="menu-list dir-list" aria-label="靜觀花園目錄">'
    + menuRow({icon:"📖",name:"故事圖",sub:"靜觀三工具",desc:"錨點、呼吸空間、身體掃描。",color:"#2F6F5E",screen:1})
    + menuRow({icon:"🌉",name:"停頓橋煞車",sub:"互動練習",desc:"喺冷靜區停低，練習煞車。",color:"#2F6F5E",screen:gameScreen,
        status: state.game.stamps.pausebridge ? "✓ 已完成" : ""})
    + menuRow({icon:"🌱",name:"芽芽花園",sub:"故事人物",desc:"芽芽嘅小故事，慢慢睇。",img:"assets/asset-019.webp",color:"#B84A7A",tab:"story"})
    + menuRow({icon:"🧘",name:"靜心草坪",sub:"通用靜觀練習",desc:"呼吸同錄音，唔舒服可以停。",img:"assets/asset-004.webp",color:"#3E6B7A",tab:"practice"})
    + menuRow({icon:"🎧",name:"靜觀錄音",sub:"即刻聽",desc:"身體掃描、定錨、三步呼吸空間。",color:"#2F6F5E",tab:"recordings"})
    + menuRow({icon:"🏡",name:"森林小屋",sub:"靜觀家長八課",desc:"家長靜觀課程。完成進度 "+mbipDone+" / "+MBIP_LESSONS.length+" 課。",
        img:"assets/asset-011.webp",color:"#2F6F5E",tab:"mbip",
        status: mbipDone===MBIP_LESSONS.length ? "✓ 已完成" : ""})
    + "</nav>";
  return [dir].concat(story).concat([
    zoneBackLink("靜觀花園目錄") + gameSectionHtmlFor("pausebridge","next")
  ]);
}
function mbipHtml(){
  const doneCount = MBIP_LESSONS.filter(l=>state.completed.has(l.id)).length;
  const backDir = '<button type="button" class="back" data-action="goto-screen" data-screen="0">← 返靜觀家長目錄</button>';
  const intro = screenHead("靜觀花園 · 森林小屋","🌿 靜觀家長")
    +'<p class="small dim" style="margin-bottom:12px">對象：9–12 歲兒童家長，共八課。本區為家長提供靜觀練習及教養工具。</p>'
    +'<section class="softbox" aria-label="核心句" style="background:'+MBIP_DISTRICT.soft+'"><p style="font-family:\'Noto Serif TC\',serif;font-size:21px;font-weight:900;line-height:1.6">以覺察，陪伴孩子成長。<span style="display:block">先穩定自己，再回應孩子。</span></p></section>'
    +'<img class="lesson-img" src="assets/asset-011.webp" alt="著好衫嘅樹家長溫柔陪伴，抱住地球微笑">';
  const concept = [backDir + intro].concat(textScreens("靜觀家長","課程理念與目標",[
    "設計理念：先以靜觀穩定自己，再把覺察帶入教養情境——靜觀不是課堂前菜，而是教養回應的根基。",
    "課程目標是提升家長自我覺察與情緒調節，減少自動反應，建立穩定、正向的親子互動。",
    "並掌握清楚指令、具體稱讚、非懲罰性界線等教養技巧，配合正式靜觀練習、親子家居活動及工作紙記錄。"
  ],150));
  const menus = [0,4].map(function(start){
    return (start===0 ? backDir : "") + screenHead("靜觀家長","八課清單 "+(start===0?"1–4":"5–8"))
      +'<p class="small" style="font-weight:900;margin-bottom:10px">家長課程進度：完成 '+doneCount+" / "+MBIP_LESSONS.length+" 課"
      +(doneCount===MBIP_LESSONS.length?" · 🎉 八課完成。工具箱在手，跌倒後溫柔地回到練習。":"")+"</p>"
      +'<ol class="lesson-menu mbip-menu">'+MBIP_LESSONS.slice(start,start+4).map((l,i)=>lessonRowHtml(l,start+i,MBIP_DISTRICT.color,false)).join("")+"</ol>";
  });
  const recs = recordingsScreens(screenHead("靜觀家長","🎧 靜觀練習錄音"));
  if(recs.length) recs[0] = backDir + recs[0];
  const groupLesson = {
    "前因管理（清楚指令）":"mbip-5-mindful-communication",
    "行為教導（示範、練習）":"mbip-6-positive-attention",
    "正向強化（稱讚、獎勵）":"mbip-6-positive-attention",
    "界線與後果":"mbip-7-boundaries",
    "家長自我調節":"mbip-4-breathing-space",
  };
  const cards = [];
  MBIP_TOOL_CARDS.forEach(function(g){
    for(let i=0;i<g.cards.length;i+=2){ /* 工具卡每屏2張，字唔使縮細 */
      const lastChunk = i+2>=g.cards.length;
      cards.push(screenHead("靜觀家長 · 教養工具卡","🧰 "+esc(g.group))
        +(i===0?'<p class="small dim" style="margin-bottom:12px">'+sents("情緒高時先看「家長自我調節」，日常教養按需要取用。")+"</p>":"")
        +'<ul class="stack" style="gap:10px">'+g.cards.slice(i,i+2).map(c=>'<li class="toolcard" style="background:'+MBIP_DISTRICT.soft+'"><span style="font-weight:700">'+esc(c.name)+'</span><span class="small" style="display:block">'+sents(c.text)+"</span></li>").join("")+"</ul>"
        +(lastChunk&&groupLesson[g.group]
          ? '<button type="button" class="btn btn-primary mt4" data-action="lesson" data-id="'+groupLesson[g.group]+'">開始練習：去相關一課 →</button>'
            +(g.group==="家長自我調節"?'<button type="button" class="btn btn-plain mt3" data-action="tab" data-tab="breath">開始練習：停頓橋呼吸 →</button>':"")
          : ""));
    }
  });
  if(cards.length) cards[0] = backDir + cards[0];
  const menuScreen = 1, conceptScreen = menuScreen + menus.length,
        recScreen = conceptScreen + concept.length, cardScreen = recScreen + recs.length;
  const dir = zoneBackLink("靜觀花園目錄")
    + dirHead("🏡 靜觀家長 · 目錄","9–12 歲兒童家長八課。揀一項入去，做完返嚟呢個目錄。")
    + '<nav class="menu-list dir-list" aria-label="靜觀家長目錄">'
    + menuRow({icon:"📚",name:"八課清單",sub:"第 1–8 課",desc:"完成進度 "+doneCount+" / "+MBIP_LESSONS.length+" 課。",color:"#2F6F5E",screen:menuScreen,
        status: doneCount===MBIP_LESSONS.length ? "✓ 已完成" : ""})
    + menuRow({icon:"🌿",name:"課程理念與目標",desc:"先穩定自己，再回應孩子。",color:"#2F6F5E",screen:conceptScreen})
    + menuRow({icon:"🎧",name:"靜觀練習錄音",desc:"撳播放即刻聽，唔舒服可以停。",color:"#2F6F5E",screen:recScreen})
    + menuRow({icon:"🧰",name:"教養工具卡",desc:"情緒高時先睇家長自我調節。",color:"#2F6F5E",screen:cardScreen})
    + "</nav>";
  return [dir].concat(menus, concept, recs, cards);
}
function storyHtml(){
  const screens = [];
  screens.push(zoneBackLink("靜觀花園目錄") + screenHead("靜觀花園 · 芽芽花園","📖 芽芽故事")
    +paras("請按自己的步伐閱讀。每頁展示一幅圖，按下圖片可放大查看。","mt2")
    +'<img class="lesson-img" src="assets/asset-019.webp" alt="芽芽同感受朋友們喺心形花園一齊靜靜坐">'
    +'<div class="menu-list mt4">'+menuRow({icon:"📖",name:"開始睇故事",desc:"共 "+STORIES.length+" 個故事，逐頁睇。",color:"#B84A7A",screen:1})+menuRow({icon:"🌸",name:"人物介紹",desc:"認識芽芽與它的朋友。",img:"assets/asset-005.webp",tab:"characters"})+"</div>");
  STORIES.forEach(function(s,i){
    screens.push(screenHead("芽芽故事 · "+(i+1)+" / "+STORIES.length,"📖 "+esc(s.title))
      +'<article class="story"><button type="button" aria-label="放大睇故事圖：'+esc(s.title)+'" data-action="enlarge" data-i="'+i+'" style="display:block;width:100%;padding:0">'
      +'<img src="'+s.img+'" alt="'+esc(s.alt)+'" loading="lazy"></button>'
      +paras(s.caption,"mt4 dim")+"</article>");
  });
  screens.push(screenHead("芽芽故事","🌿 故事睇完")
    + '<section class="card">' + paras("慢慢睇完喇。感受嚟嚟去去，都係正常，唔使急住趕走佢哋。") + "</section>"
    + finishChoicesHtml("last"));
  return screens;
}
function characterCardHtml(c){
  return '<li class="card center"><img src="'+c.img+'" alt="'+esc(c.alt)+'">'
    +'<h4 class="center" style="font-size:21px;font-weight:900;margin-top:6px">'+esc(c.name)+"</h4>"+'<div style="text-align:left">'+paras(c.text,"mt2")+"</div></li>";
}
function charactersHtml(){
  const screens = [];
  screens.push(zoneBackLink("靜觀花園目錄") + screenHead("芽芽花園","🌱 人物介紹")
    +'<h3 style="font-size:21px;font-weight:900">🌱 芽芽 (Sprout)</h3>'
    +'<img class="lesson-img" src="assets/asset-004.webp" alt="芽芽平靜坐好，內心那顆安靜的種子">'
    +paras("芽芽並非時刻感到開心；它亦會有疲倦、憤怒或低落的時候，這些感受均屬正常。","mt4"));
  YAYA_MOODS.forEach(function(m){
    screens.push(screenHead("人物介紹 · 芽芽的感受","")
      +'<div class="card center"><img class="char-soft" src="'+m.img+'" alt="'+esc(m.alt)+'" style="width:auto;max-width:100%;height:clamp(128px,28dvh,205px)">'
      +'<h3 style="font-size:21px;font-weight:900;margin-top:6px">'+esc(m.name)+"</h3>"
      +'<div style="text-align:left">'+paras(m.text,"mt2")+"</div></div>");
  });
  FAMILY_CHARACTERS.forEach(function(c){
    screens.push(screenHead("人物介紹 · 家庭：根與土","")+'<ul class="char-grid" style="margin-top:0">'+characterCardHtml(c)+"</ul>");
  });
  PARTNER_CHARACTERS.forEach(function(c){
    screens.push(screenHead("人物介紹 · 夥伴：流動的相遇","")+'<ul class="char-grid" style="margin-top:0">'+characterCardHtml(c)+"</ul>");
  });
  screens.push(screenHead("人物介紹","🌿 認識完喇")
    + '<section class="card">' + paras("芽芽同朋友們會喺花園陪你。想再睇邊個，返目錄再入嚟就得。") + "</section>"
    + finishChoicesHtml("last"));
  return screens;
}
function recordingsHtml(){
  const screens = recordingsScreens(screenHead("靜觀錄音","🎧 靜觀練習錄音")
      +'<p class="small dim" style="margin-bottom:6px">'+sents("揀一段就得，撳播放即刻聽。唔舒服可以停、開眼。")+"</p>");
  if(screens.length) screens[0] = zoneBackLink() + screens[0];
  return screens.concat([screenHead("靜觀錄音","🌿 聽完之後")
      +'<section class="card">'+paras("留意下而家身體同呼吸嘅感覺，唔使急住起身。")+"</section>"
      + finishChoicesHtml("last")]);
}
function practiceHtml(){
  return [
    zoneBackLink("靜觀花園目錄") + screenHead("靜觀花園 · 靜心草坪","🧘 通用靜觀練習")
      +paras("揀一段錄音，或者跟住呼吸。唔舒服可以停、開眼，可隨時停止。","mt2")
      +breathingHtml(),
    ...recordingsScreens(screenHead("通用靜觀練習","🎧 靜觀練習錄音")),
    screenHead("通用靜觀練習","🌿 揀一個練習即刻做")
      +'<div class="tool-dir">'
      +'<article class="tool-dir-card"><h3>🎧 身體掃描錄音</h3><p class="small dim mt2">'+sents("由頭到腳逐一留意感覺，唔使改變，知道就好。")+'</p><button type="button" class="btn btn-primary" data-action="tab" data-tab="recordings">開始練習 →</button></article>'
      +'<article class="tool-dir-card"><h3>🌉 停頓橋呼吸</h3><p class="small dim mt2">'+sents("吸 4 秒、停 1 秒、呼 6 秒，跟住圓圈呼吸。")+'</p><button type="button" class="btn btn-primary" data-action="tab" data-tab="breath">開始練習 →</button></article>'
      +'<article class="tool-dir-card"><h3>✊ 身體放鬆</h3><p class="small dim mt2">'+sents("逐步用力再放鬆，有計時引導。練習期間感到不適，可以隨時停低、睜開眼。")+'</p><button type="button" class="btn btn-primary" data-action="tab" data-tab="relaxbody">開始練習 →</button></article>'
      + "</div>"
  ];
}


