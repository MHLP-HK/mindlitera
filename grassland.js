/* 心靈草原：八課內容、分支劇場、心靈草原頁面 */
const DISTRICTS = [
  { id: "aware", step: "覺察", name: "覺察塔", tagline: "先睇清楚自己發生緊咩事", color: "#B85A32", soft: "#F7E3D7" },
  { id: "pause", step: "停頓", name: "停頓橋", tagline: "唔急住反應，俾自己一啖氣", color: "#9C6B24", soft: "#F3E8D2" },
  { id: "choose", step: "選擇", name: "選擇路", tagline: "今日，你可以自由選擇點回應", color: "#2F6F5E", soft: "#DCE9E2" },
  { id: "repair", step: "修復", name: "修復花園", tagline: "整返好關係，亦整返好自己", color: "#3E6B7A", soft: "#DEE8EA" },
];

const LESSONS = [
  {
    id: "l1-emotion-words",
    districtId: "aware",
    title: "情緒識字：俾感受一個名",
    subtitle: "識字唔止讀書，仲要識讀自己",
    minutes: 5,
    why: "好多時我哋只識講「唔開心」「好煩」，但感受其實有好多種：失望、委屈、尷尬、擔心、妒忌、孤單……有研究提示，講得出準確嘅感受名，有時令人較易理解自己發生咩事，情緒亦可能慢慢平復落嚟——但效果因人而異，唔係即刻消失。呢個就係精神健康素養（mental health literacy）嘅第一步：識認、識講、識求助。",
    body: [
      "情緒唔係敵人，係訊息。憤怒可能話你知「有啲嘢唔公平」；焦慮可能話你知「我好在乎呢件事」；傷心可能話你知「我失去咗啲重要嘅嘢」。如果我哋一律用「煩」嚟概括，就好似成個城市得一盞燈，睇唔清邊條街出事，自然唔知點處理。",
      "試下分三層去睇：第一層係大類（開心／唔開心／嬲／驚）；第二層係細分（唔開心入面，係失望定委屈定孤單？）；第三層係強度（1 至 10 分，而家幾多分？）。講得出「我有啲委屈，大約 6 分」，已經比「我唔開心」行前咗一大步——因為你開始知道自己需要啲乜：委屈嘅人需要被聽見，孤單嘅人需要陪伴，擔心嘅人需要資訊同計劃。",
      "記住：有情緒唔等於有問題。每個人每日都有情緒起伏，好似天氣咁。需要留意的，係情緒持續好耐、強到影響瞓覺食慾同返學，或者令你想傷害自己——嗰陣就唔係「忍下就得」，而係要去自助園區嘅求助方法搵人幫手（第 8 課會教你點搵）。",
    ],
    example: {
      title: "阿澄嘅一日",
      text: "阿澄放學後感到煩躁。停低諗一諗：小息時朋友冇等佢一齊食飯（孤單＋失望，5 分）；測驗派卷低過預期（失望＋擔心，7 分）。原來這份煩躁包含兩件事。佢決定今晚先同朋友傳訊息講清楚，測驗就聽日問老師邊度出錯——煩惱即刻變成兩個可以處理嘅小任務。",
    },
    flow: ["停一停，問自己：而家咩感受？", "俾佢一個準確嘅名", "評一評強度（1–10 分）", "問：呢個感受想話我知啲乜？"],
    practice: "前往工具工坊的情緒日記，選擇一個最接近目前感受的詞彙。",
    quiz: {
      q: "點解俾情緒一個準確嘅名會有幫助？",
      options: ["因為咁樣情緒會即刻消失", "因為講得出名，較易理解自己發生咩事，仲知自己需要啲乜", "因為咁樣別人會覺得你好叻"],
      answer: 1,
      explain: "正確。命名唔會令情緒消失，但會令你睇清楚發生咩事、同自己需要啲乜，呢個就係覺察嘅力量。",
    },
    worksheetTitle: "今日感受記錄",
    worksheetQuestions: ["發生咩事？", "我嘅感受係咩名？", "感受強度幾多分？", "佢想話我知啲乜？"],
  },
  {
    id: "l2-body-signals",
    districtId: "aware",
    title: "身體訊號雷達",
    subtitle: "身體通常比個腦早一步知道",
    minutes: 5,
    why: "情緒唔止喺個腦，仲喺身體：心跳快、手心出汗、膊頭繃緊、胃唔舒服、面紅耳熱。好多人話「我唔知自己嬲，直到爆咗先知」——其實身體一早有訊號，只係我哋冇留意。識讀身體訊號，就等於喺情緒爆發之前收到預警。",
    body: [
      "壓力大嘅時候，身體會進入「作戰或逃跑」狀態：心跳加速、呼吸變淺、肌肉繃緊，準備應付危險。呢個系統本身係保護我哋嘅，但如果考試、吵架、被誤解都觸發佢，我哋就會好易衝口而出、或者成個人僵住講唔出聲。呢啲唔係你「脾氣差」或者「冇用」，係身體嘅警報系統太敏感。",
      "每個人嘅訊號都唔同：有人一緊張就胃痛，有人一嬲就拳頭握實，有人一傷心就喉嚨哽住。搵出你自己嘅「早期訊號」，就好似喺城市裝咗雷達——訊號一出現，你就知道要行去停頓橋，而唔係等到火山爆發先算。",
      "留意身體唔需要好耐：由頭到腳掃描一次（面、膊頭、手、心口、肚、腳），問自己邊度最繃緊、最熱、最重。每日練習一分鐘，雷達就會愈來愈靈敏。",
    ],
    example: {
      title: "子軒嘅拳頭",
      text: "子軒打機輸咗會摔手掣，之後又後悔。佢發現原來爆發之前，佢嘅拳頭會握實、牙關咬緊。之後每次感覺到拳頭實，佢就知「雷達響喇」，即刻放低手掣去飲啖水。一個月入面，摔東西的次數由成日變到好少。",
    },
    flow: ["由頭到腳掃描一次身體", "搵出邊度最繃緊／最唔舒服", "認住你嘅早期訊號", "訊號出現 → 行去停頓橋"],
    practice: "由頭到腳慢慢留意一次，邊度最緊？唔舒服可以開眼、停低，可隨時停止。",
    quiz: {
      q: "考試前心跳快、手心出汗，代表啲乜？",
      options: ["代表你唔適合讀書", "身體嘅警報系統啟動咗，準備應付挑戰，係正常反應", "代表你一定會考得差"],
      answer: 1,
      explain: "正確。心跳快係身體幫你集中精神嘅方式。識認佢，就唔使俾佢嚇親，仲可以用停頓練習幫身體降溫。",
    },
    worksheetQuestions: ["我嘅早期訊號係咩？（例如：拳頭握實、胃唔舒服、面紅）", "佢通常喺咩情況出現？", "出現嗰陣我可以點做？"],
  },
  {
    id: "l3-pause-breath",
    districtId: "pause",
    title: "停一停：呼吸同落地",
    subtitle: "反應同回應之間，有一條橋",
    minutes: 6,
    why: "嬲到爆嗰陣講嘅說話，往往係最傷人、最後悔嘅。停頓唔係逃避，而係俾自己一個空隙：情緒高漲時，人好難冷靜思考；慢慢呼吸幾下，有助身體慢慢放鬆，諗清楚先再回應。停一停，你先有得揀。",
    body: [
      "最簡單嘅停頓法係「呼吸錨」：吸氣約 4 秒，停 1 秒，呼氣約 6 秒，呼氣慢慢呼出。做大約 5 個回合，約一分鐘（工具箱嘅「停頓橋呼吸」就係呢個節奏）。唔使追求「咩都唔諗」，諗法走嚟走去好正常，留意到就輕輕帶返注意力去呼吸，呢個「帶返嚟」嘅動作本身就係訓練緊大腦嘅彈性。",
      "如果情緒太強，淨係呼吸唔夠，可以加「落地法」：講出你睇到嘅 5 樣嘢、聽到嘅 4 種聲、摸到嘅 3 種感覺、聞到嘅 2 種味、嚐到嘅 1 種味。將注意力拉返去而家呢一刻，唔好俾個腦不停重播啱啱發生嘅事、或者預演最差嘅結局。呢個就係「活在當下」嘅實際做法。",
      "停頓可以好短：去洗手間洗個面、飲啖水、行去窗邊望一望。重點唔係時間長短，而係喺「刺激」同「反應」之間插入一個空隙。空隙愈大，你嘅選擇就愈多。",
    ],
    example: {
      title: "媽媽嗰句說話",
      text: "媽媽話「你成日掛住部電話」，阿欣即刻想頂嘴。佢感覺到面熱（雷達響），去廚房倒水，跟住停頓橋呼吸嘅節奏做咗幾個回合。返到客廳，佢講：「我啱啱做完功課先睇電話㗎。」媽媽語氣即刻軟咗。同一句說話，停一停之後，結果完全唔同。",
    },
    flow: ["感覺到身體訊號", "停：唔講、唔打、唔send", "吸氣約 4 秒、停 1 秒、呼氣約 6 秒", "情緒跌到 5 分以下先回應"],
    practice: "去自助園區工具箱，用「停頓橋呼吸」工具，跟住圓圈擴大收縮呼吸一分鐘，感受下身體有咩變化。",
    quiz: {
      q: "停頓嘅目的係咩？",
      options: ["逃避問題，唔使處理", "俾自己一個空隙冷靜落嚟，令自己有得揀點回應", "等對方先道歉"],
      answer: 1,
      explain: "正確。停頓唔係唔處理，而係唔好喺情緒最高嗰陣處理。冷靜之後，你嘅回應會準確好多。",
    },
    worksheetQuestions: ["諗一次你衝口而出之後後悔嘅經驗：如果當時停一分鐘，你會點講？", "你嘅停頓方法係咩？（呼吸／飲水／行開一陣……）"],
  },
  {
    id: "l4-thoughts-not-facts",
    districtId: "pause",
    title: "想法唔係事實",
    subtitle: "個腦講嘅嘢，唔一定係真",
    minutes: 6,
    why: "「佢一定係討厭我」「我做咩都失敗」「冇人會明我」——呢啲想法出現嗰陣感覺好真，但想法只係大腦嘅猜測，唔係事實。識得分辨「事實」同「想法」，就唔會俾一句腦入面嘅說話拖住走。彈性唔係獨自承受，支援同環境都好重要。",
    body: [
      "大腦鍾意走捷徑，於是出現「想法陷阱」：讀心術（「佢冇覆我訊息，一定係嬲我」）、災難化（「測驗不合格，我的人生就完了」）、非黑即白（「唔係最好就係最差」）、標籤自己（「我一無是處」）。呢啲陷阱人人都有，唔係你有問題；問題係我哋當佢哋係事實，仲跟住佢哋做決定。",
      "破解方法係做個小偵探：第一，寫低個想法；第二，問「有咩證據支持？有咩證據反對？」；第三，諗一個更平衡嘅講法。例如「佢冇覆訊息＝討厭我」→ 證據：佢昨日仲約我食飯；可能佢忙緊、瞓咗、部電話冇電。平衡講法：「佢未覆，我有啲擔心，但未必係討厭我，我聽日再問下。」",
      "留意用字：喺想法前面加「我留意到我有個想法，覺得……」，距離即刻拉開。你唔係嗰個想法，你係留意到想法嘅人。凡是過往，皆為序章——昨日嘅失敗係序章，唔係結局；今日，你可以自由選擇點諗、點做。",
    ],
    example: {
      title: "已讀不回",
      text: "阿晴傳訊息俾好朋友，兩個鐘冇回覆，個腦即刻彈出「佢唔想理我」。佢用偵探法：證據反對——上星期佢先送咗生日卡俾我；其他可能——佢補習中。心情由 8 分跌到 4 分。夜晚朋友覆：「啱啱補完習！」原來真係咁簡單。",
    },
    flow: ["寫低腦入面嗰句說話", "問：證據支持定反對？", "諗其他可能嘅解釋", "寫一句更平衡嘅講法"],
    practice: "留意一個令你唔開心嘅想法，在個人筆記記錄佢。唔使急住相信佢。",
    quiz: {
      q: "「我今次測驗唔合格，所以我一無是處」係邊種想法陷阱？",
      options: ["讀心術", "標籤自己＋非黑即白", "災難化"],
      answer: 1,
      explain: "正確。一次表現唔等於成個人。更平衡嘅講法：「今次測驗我未掌握到啲內容，我可以睇下邊度出錯。」",
    },
    worksheetQuestions: ["最近困擾你嘅想法係咩？", "支持嘅證據係咩？", "反對嘅證據係咩？", "一句更平衡嘅講法可以點寫？"],
  },
  {
    id: "l5-choose-response",
    districtId: "choose",
    title: "選擇回應，唔係自動反應",
    subtitle: "你唔可以控制天氣，但可以揀着咩衫",
    minutes: 6,
    why: "我哋控制唔到別人講咩、考試幾難、屋企發生咩事；但我哋永遠有一樣嘢可以揀：點樣回應。自動反應係俾情緒推住走（大叫、摔東西、逃避、長時間使用電話）；選擇回應係停一停之後，揀一個對自己同關係都好啲嘅做法。呢個就係「今日，你可以自由選擇」嘅意思。",
    body: [
      "選擇之前，先問三條問題：第一，我而家最需要咩？（冷靜、被聽見、休息、幫手）第二，邊個做法幫到我達到呢個需要，又唔傷害人？第三，聽日嘅我，會唔會多謝今日嘅我咁揀？呢三條問題好似路牌，幫你喺交叉路口睇清楚方向。",
      "俾自己一個「選擇清單」好有用，情緒高嗰陣唔使即場諗：行開飲水、寫低感受、聽一首歌、沖涼、做運動、搵朋友傾、瞓一陣。清單入面嘅嘢要係你真係做得到、又唔會後悔嘅。使用電話本身並非不可，但如使用後更感焦慮，佢就唔係好選擇。",
      "揀錯咗都唔緊要，彈性就係跌低再起身。重要嘅係事後回顧：「嗰陣我揀咗咩？效果點？下次可以點揀？」每一次回顧，都係練習緊新嘅回應方式；練得多，新方式會愈嚟愈自然。",
    ],
    example: {
      title: "被笑嘅時候",
      text: "同學笑阿朗嘅髮型，佢第一反應想鬧返轉頭。停一停，佢問自己：我需要咩？——唔想俾人睇低，但又唔想打交。佢揀咗笑住講：「新造型嚟㗎，你唔識欣賞啫。」同學不再取笑，話題亦告一段落。他既維護了自尊，又冇升級衝突。",
    },
    flow: ["停頓，情緒先降溫", "問：我最需要咩？", "諗 2–3 個做法同後果", "揀一個，事後回顧"],
    practice: "在個人筆記記錄你嘅選擇清單，情緒高嗰陣唔使即場諗。",
    quiz: {
      q: "邊個係「選擇回應」而唔係「自動反應」？",
      options: ["俾人激嬲即刻鬧返轉頭", "停一停飲啖水，諗清楚先講", "整晚不睡，長時間使用電話逃避"],
      answer: 1,
      explain: "正確。停一停、諗清楚先行動，就係重新掌握回應的主導權。",
    },
    worksheetQuestions: ["你嘅選擇清單（5 樣嘢）係咩？", "諗一個最近嘅情況：你當時點反應？", "下次你想點揀？"],
  },
  {
    id: "l6-communication",
    districtId: "choose",
    title: "講出需要：溝通四步",
    subtitle: "唔講，人哋真係唔會知",
    minutes: 6,
    why: "好多衝突唔係因為唔愛、唔在乎，而係需要冇講出口，變成埋怨同冷戰。同屋企人、朋友之間尤其常見：你覺得「佢應該明」，佢覺得「你又唔講」。學識清楚、溫和咁講出需要，係一生受用嘅技能。",
    body: [
      "溝通四步：第一步講事實（唔加評判）：「呢個星期你有三晚好夜先覆我訊息。」第二步講感受：「我有啲擔心同失落。」第三步講需要：「我需要知道你係咪冇事，仲在唔在乎呢段友誼。」第四步講請求（具體、做得到）：「如果你忙，可唔可以覆一句『忙緊，夜啲講』？」",
      "留意分別：「你成日都唔理我！」（指責）對比「你冇覆訊息嗰陣，我有啲擔心」（講自己感受）。前者令人想反擊，後者令人想聽落去。用「我」開頭，唔係軟弱，係有效。",
      "講咗都唔保證對方即刻改變，但你已經做咗你控制到嘅部分。如果對方持續唔尊重你嘅界線，或者溝通變成辱罵、威脅，嗰陣要搵大人或者輔導員幫手，唔好獨自承受。",
    ],
    example: {
      title: "同媽媽講功課",
      text: "以前阿慧會講：「你成日催我做功課，令人感到很大壓力！」媽媽即刻鬧返。學咗四步之後，佢講：「你每晚問我三次功課做完未（事實），我覺得好大壓力（感受），我需要你信我會自己安排（需要）。可唔可以改為瞓覺前問一次就夠（請求）？」媽媽諗咗陣，答應試下。",
    },
    flow: ["事實：發生咩事（唔評判）", "感受：我覺得點", "需要：我需要咩", "請求：具體想對方點做"],
    practice: "揀一件想講又未講嘅事，在個人筆記整理一次四個步驟，無須即時說出。",
    quiz: {
      q: "邊句最接近「講感受」而唔係指責？",
      options: ["你成日都唔聽我講嘢！", "你打斷我嗰陣，我覺得唔被尊重，有啲唔開心。", "你真係好自私。"],
      answer: 1,
      explain: "正確。用「我覺得」講自己嘅感受，對方比較聽得入耳，溝通先有機會行落去。",
    },
    worksheetQuestions: ["事實係咩？", "我嘅感受係咩？", "我需要咩？", "我嘅請求係咩？"],
  },
  {
    id: "l7-repair",
    districtId: "repair",
    title: "修復：關係同自己",
    subtitle: "吵完架唔係結局，修復先係功夫",
    minutes: 5,
    why: "再好嘅關係都會有摩擦，重點唔係永遠唔吵，而係吵完識唔識修復。修復包括向人道歉、原諒人，同埋——好多人忽略嘅——原諒自己。彈性唔係硬撐唔跌，而係跌低之後識得起身、整返好，再行落去。",
    body: [
      "有效道歉有三部分：承認自己做咗咩（「我唔應該大聲鬧你」），講出明白對方感受（「你應該好難受」），講下次會點做（「下次我嬲嗰陣會行開冷靜先」）。「對唔住囉，但係你都有錯」唔係道歉，係反擊。道歉唔代表你全錯，只代表你重視呢段關係多過贏嗰場交。",
      "修復自己同樣重要。做錯事之後不停鬧自己（「我真係冇用」）唔會令你進步，只會令你冇力。試下用對好朋友嘅語氣對自己講：「今次我處理得唔好，但我可以學，下次做得好啲。」自我同情唔係縱容，係俾自己有力再試。",
      "修復亦包括日常保養：瞓夠、食好、運動、陽光、同人傾偈。身體同心情係連住嘅，瞓得差嗰幾日，情緒雷達會特別敏感，想法陷阱特別多。照顧好身體，就係照顧好情緒嘅地基。",
    ],
    example: {
      title: "同好朋友冷戰之後",
      text: "阿朗同好朋友因為一場波吵大鑊，三日冇講嘢。佢先傳訊息：「嗰日我推你係我唔啱，你應該好嬲。下次我會行開冷靜先。仲做唔做朋友？」朋友覆：「我都有份講嘢難聽。做返朋友啦。」一條訊息，修復咗三年友誼。",
    },
    flow: ["冷靜之後先修復", "承認自己嗰部分", "明白對方感受", "講下次會點做"],
    practice: "諗一個想修復嘅關係，在個人筆記記下一句你希望表達的說話。",
    quiz: {
      q: "邊個係有效嘅道歉？",
      options: ["對唔住囉，但係你都有錯㗎。", "我唔應該大聲鬧你，你應該好難受，下次我會冷靜咗先講。", "算啦，唔好再提。"],
      answer: 1,
      explain: "正確。承認、明白感受、講下次點做，三樣齊先係真修復。",
    },
    worksheetQuestions: ["你想修復嘅事係咩？", "你想向邊個講咩？", "或者，你想點樣原諒自己？", "你嘅下一步係咩？"],
  },
  {
    id: "l8-help-map",
    districtId: "repair",
    title: "求助地圖：搵支援唔係軟弱",
    subtitle: "識求助，係最強嘅技能之一",
    minutes: 5,
    why: "有啲重量，一個人擔唔起，唔係因為你弱，而係因為佢真係重。精神健康素養嘅最後一步，就係識得幾時求助、向邊個求助、點開口。好似身體唔舒服要睇醫生，心情持續唔好一樣值得專業幫忙，唔使等到「好嚴重」先去。",
    body: [
      "幾時要搵人幫？留意呢啲訊號：情緒低落或者焦慮持續兩星期以上；瞓唔到或者瞓太多；冇胃口或者暴食；對以前鍾意嘅嘢冇興趣；返學專心唔到；唔想見人；或者有傷害自己嘅諗法。出現呢啲情況，唔係「諗多咗」，係身體同心情俾你嘅求助訊號，要認真對待。呢啲只係一般資訊，唔係用嚟判斷自己或者其他人嘅精神健康狀況；有擔心，就搵信任嘅大人或者專業人士傾下。",
      "求助地圖有幾層：第一層係身邊人——父母、信任嘅老師、學校社工、輔導員、好朋友嘅家長；第二層係社區同熱線（自助園區嘅求助方法有齊）；第三層係專業人士——醫生、臨床心理學家、精神科護士。開口可以好簡單：「我最近心情好差，想同你傾下，你有冇時間？」講唔出口，寫訊息都得。",
      "如果你或者朋友有即時傷害自己嘅念頭或者計劃，唔好等、唔好保密——即刻話俾大人知，或者打 999，或者去急症室。保護生命永遠行先，呢個唔係「告密」，係救人。你值得被幫，你嘅朋友都值得。",
    ],
    example: {
      title: "阿晴開口嗰一日",
      text: "阿晴連續三星期瞓唔好、上堂喊，佢以為係自己做得唔夠好。上完呢課，佢傳訊息俾學校社工：「我最近成日喊，瞓唔到，想傾下。」社工好快約佢見面，仲幫佢同父母溝通。原來開口，冇想像中咁難。",
    },
    flow: ["留意持續嘅警號", "揀一個信任嘅人", "簡單講：我需要幫手", "唔得就試下一層支援"],
    practice: "在個人筆記記錄三個你可以搵嘅人。真係需要嗰陣，唔使臨急諗。",
    quiz: {
      q: "朋友話俾你知佢想傷害自己，叫你保密，你應該點做？",
      options: ["答應保密，陪佢傾就夠", "即刻話俾信任嘅大人知，必要時打 999，保護佢安全行先", "等佢自己諗通"],
      answer: 1,
      explain: "正確。涉及生命安全，保密要讓路俾保護。話俾大人知唔係出賣朋友，係救朋友。",
    },
    worksheetQuestions: ["邊三個人我可以搵？", "如果佢哋唔喺度，我可以打邊條熱線？", "我開口第一句會點講？"],
  },
];


const EMOTION_ROUNDS = [
  { s: "小息時，好朋友冇等你一齊食飯，你自己一個坐喺度。", opts: [
    { t: "孤單＋失望", out: "被留低嘅感覺，講得出名，就知自己想要陪伴同講清楚。" },
    { t: "嬲，覺得佢故意", out: "嬲都好合理。停一停諗：係事實，定係我嘅猜測？冷靜咗先問佢。" },
    { t: "冇嘢，習慣咗", out: "講「冇嘢」有時係保護自己。留意下身體有冇緊，感受可能收埋咗。" },
  ]},
  { s: "聽日測驗，溫極都唔入腦，心跳好快。", opts: [
    { t: "緊張＋擔心", out: "心跳快係身體警報，代表你好在乎，唔代表你會失敗。" },
    { t: "煩躁，想摔書本", out: "煩躁底下多數係攰同壓力。停低飲水、呼吸幾下，再決定溫唔溫落去。" },
    { t: "麻木，乜都唔想諗", out: "麻木都係一種反應，個腦想休息。俾自己停一停，毋須獨自承受。" },
  ]},
  { s: "你俾心機做嘅作品，俾同學笑咗一句。", opts: [
    { t: "委屈＋嬲", out: "俾心機嘅嘢俾人笑，委屈好正常。留意到，先唔會即刻爆發。" },
    { t: "尷尬，想匿埋", out: "尷尬唔代表你做得差。笑你嘅人，講嘅係佢嘅態度，唔係你嘅價值。" },
    { t: "笑住帶過，心入面唔舒服", out: "表面冇事，心入面記住咗。之後同信任嘅人講下，唔使自己吞晒。" },
  ]},
  { s: "傳訊息俾朋友，兩個鐘都冇回覆。", opts: [
    { t: "擔心＋不安", out: "未覆唔等於討厭你。擔心係感受，「佢討厭我」只係想法。" },
    { t: "嬲，覺得佢唔重視我", out: "嬲背後可能係在乎。等一等，睇下證據，唔好急住定罪。" },
    { t: "冇所謂，去做自己嘢", out: "放得低都係一種彈性。真係有事，佢會覆；冇覆，你嘅生活照樣行。" },
  ]},
  { s: "跑完步沖完涼，坐喺窗邊吹風。", opts: [
    { t: "平靜＋滿足", out: "好感受都值得留意。記住呢種感覺，辛苦嗰陣知自己想返去邊。" },
    { t: "攰，但幾舒服", out: "攰同舒服可以一齊存在。感受唔使二揀一。" },
    { t: "開始諗聽日嘅嘢", out: "個腦好快跳去聽日。留意返而家嘅風，呢一刻就夠。" },
  ]},
];
const THOUGHT_ROUNDS = [
  { s: "「佢冇覆訊息，一定係討厭我。」", opts: [
    { t: "💭 想法（腦入面嘅猜測）", out: "未覆可以有好多原因：忙、瞓咗、冇電。猜測唔係證據。" },
    { t: "📌 事實（真係發生咗）", out: "真係發生嘅係「未覆」；「討厭我」係加落去嘅解讀。分開兩樣，心就鬆啲。" },
  ]},
  { s: "「今次測驗我唔合格。」", opts: [
    { t: "💭 想法", out: "唔合格係發生咗嘅事。之後點諗自己，先係想法嗰部分。" },
    { t: "📌 事實", out: "事實唔等於結局。唔合格之後，仲有好多選擇同下一步。" },
  ]},
  { s: "「我做甚麼都失敗，我一無是處。」", opts: [
    { t: "💭 想法", out: "標籤自己嘅想法。一次表現，唔等於成個人。" },
    { t: "📌 事實", out: "諗深一層：「做咩都」真係全部？搵一個你做到嘅例子，標籤就會鬆動。" },
  ]},
  { s: "「冇人會明我，講都冇用。」", opts: [
    { t: "💭 想法", out: "你未試過講俾每一個人知。想法唔係事實，唔使急住相信。" },
    { t: "📌 事實", out: "以前講過冇人明，嗰種失望係真嘅。但「冇人」同「永遠」係個腦加嘅，值得再試一位信任嘅人。" },
  ]},
  { s: "「我而家心跳好快，手心出汗。」", opts: [
    { t: "💭 想法", out: "呢個係身體俾你嘅訊號，唔係想像。留意到佢，就趕得切停一停。" },
    { t: "📌 事實", out: "身體事實，係雷達訊號。佢唔係敵人，係提醒你慢落嚟。" },
  ]},
];
const CHOICE_ROUNDS = [
  { s: "同學笑你新髮型，全班望住你。", opts: [
    { t: "即刻鬧返轉頭，鬧到佢收聲", out: "鬧交升級，老師入嚟，兩個都要留堂。當下或許感到痛快，事後卻身心疲累。這正是衝動回應的代價。" },
    { t: "笑住講：「新造型嚟㗎，你唔識欣賞啫。」", out: "同學不再取笑，話題亦告一段落。唔使升級，都保得住自己。" },
    { t: "低頭唔出聲，成日都唔開心", out: "冇衝突，但委屈收埋喺心。下次可以試下輕鬆回一句，或者同朋友講下。" },
  ]},
  { s: "媽媽話：「你成日掛住部電話！」你啱啱做完功課。", opts: [
    { t: "頂嘴：「你成日都鬧我！」", out: "兩邊都嬲，電話俾人收咗。自動反應嗰下，冇人贏。" },
    { t: "去廚房飲啖水，呼吸幾下先返嚟講", out: "「我做完功課先睇㗎。」媽媽語氣軟咗。停一停，結果可以好唔同。" },
    { t: "不予理會，繼續使用電話", out: "表面冇事，但媽媽更嬲，夜晚又再鬧過。問題仲喺度。" },
  ]},
  { s: "好朋友三日冇同你講嘢，之前因為一場波吵過。", opts: [
    { t: "等佢先道歉，唔等就唔做朋友", out: "等咗一個星期，友誼愈嚟愈淡。修復，有時要有人先行一步——唔一定係你，但可以係你。" },
    { t: "傳訊息：「嗰日我推你係我唔啱，仲做唔做朋友？」", out: "朋友覆：「我都有份講嘢難聽。做返朋友啦。」一條訊息，修復到三年友誼。" },
    { t: "喺班群公開鬧佢", out: "公開指責會令關係進一步惡化，亦令修復更困難。" },
  ]},
  { s: "連續三星期瞓唔好，上堂成日想喊。", opts: [
    { t: "獨自承受，擔心說出來會被看輕", out: "獨自承受只會令情況更辛苦，專心唔到。這並非你的不足，而是負擔確實沉重，值得有人分擔。" },
    { t: "傳訊息俾學校社工：「我最近成日喊，想傾下。」", out: "社工好快約你見面，仲幫你同父母溝通。開口冇想像中咁難。" },
    { t: "打 18111 或者打字俾 Open Up 傾下先", out: "有人聽你講，仲話你知下一步點做。求助係技能，唔係軟弱。" },
  ]},
  { s: "朋友話俾你知佢想傷害自己，叫你保密。", opts: [
    { t: "答應保密，陪佢傾就夠", out: "陪伴好重要，但涉及生命安全，保密要讓路俾保護。一個人擔唔起呢個秘密，唔係你嘅錯。" },
    { t: "即刻話俾信任嘅大人知，必要時打 999", out: "話俾大人知唔係出賣朋友，係救朋友。你可以陪住佢，一齊搵大人。" },
    { t: "等佢自己諗通", out: "等，風險好大。即時危險要即刻搵大人或者打 999，唔好等。" },
  ]},
];

function lessonsHtml(){
  const doneCount = LESSONS.filter(l=>state.completed.has(l.id)).length;
  /* 八站同一頁一屏：2 列 × 4 行，編號＋名＋完成狀態，唔分 1–4／5–8 */
  const menus = [
    screenHead("園區 2","🌾 心靈草原 · 八站目錄")
    +'<p class="small dim" style="margin-bottom:6px">揀一站入去，做完返嚟呢個目錄。每站：故事圖 → 情境練習 → 重點 → 個人筆記。下一頁有四個小區互動練習。</p>'
    +'<p class="small" style="font-weight:900;color:#C24E2E;margin-bottom:8px">已完成 '+doneCount+" / "+LESSONS.length+" 站"
    +(doneCount===LESSONS.length?" · 已完成全部八站 🎉":"")+"</p>"
    +'<ol class="station-grid">'+LESSONS.map(function(l,i){
        const d = DISTRICTS.find(x=>x.id===l.districtId);
        const done = state.completed.has(l.id);
        const shortName = l.title.split("：")[0];
        return '<li><button type="button" class="station-cell'+(done?" done":"")+'" data-action="lesson" data-id="'+l.id+'" aria-label="第 '+(i+1)+' 站：'+esc(l.title)+"，"+(done?"已完成":"未完成")+'">'
          +'<span class="station-top"><span class="station-num">'+(done?"✓":i+1)+'</span>'
          +'<span class="station-step">'+esc(d.step)+"</span>"
          +'<span class="station-status">'+(done?"✓ 已完成":"未完成")+"</span></span>"
          +'<span class="station-name">'+esc(shortName)+"</span>"
          +"</button></li>";
      }).join("")+"</ol>"
  ];
  const districtScreens = [0,2].map(function(start){
    return zoneBackLink("心靈草原目錄") + screenHead("心靈草原","四個小區互動練習")
    +'<div class="menu-list">'+DISTRICTS.slice(start,start+2).map(function(d){
        const lessons = LESSONS.filter(l=>l.districtId===d.id);
        const done = lessons.filter(l=>state.completed.has(l.id)).length;
        const gid = {aware:"emotion",pause:"pausebridge",choose:"choiceroad",repair:"stars"}[d.id];
        return '<div class="card" style="border-color:'+d.color+'"><h4 class="card-title">'+esc(d.step)+" · "+esc(d.name)
          +' <span class="tiny" style="color:'+d.color+'">'+done+"/"+lessons.length+"</span></h4>"
          +'<p class="small dim mt2">'+sents(d.tagline)+"</p>"
          +'<button type="button" class="btn btn-plain mt3" style="padding:11px 16px" data-action="open-game" data-game="'+gid+'" aria-label="開始練習：'+esc(GAMES[gid].title)+'">'+GAMES[gid].icon+" "+esc(GAMES[gid].title)+(state.game.stamps[gid]?" ✓":"")+" →</button></div>";
      }).join("")+"</div>";
  });
  return menus.concat(districtScreens);
}
/* 個人筆記：可選擇貼紙或詞彙，亦可填寫文字。
   靜觀家長保留原有工作紙同小練習，只執排版。 */
function noteDraftFor(id){
  if(!state.noteDraft[id]) state.noteDraft[id] = { sticker:"", chips:[], energy:5, text:"" };
  return state.noteDraft[id];
}
function teenNoteHtml(lesson, kicker){
  const d = noteDraftFor(lesson.id);
  const stickers = ["🌱","💧","☁️","⭐","🌧️","🔥","🫥","🌙"];
  const chips = ["身體繃緊","思緒紛亂","需要休息","希望有人傾談","尚未確定","感覺舒適"];
  return screenHead(kicker,"個人筆記")
    +'<p class="small dim">可選擇貼紙或詞彙作記錄，亦可填寫文字。<br>紀錄只會留在自己的裝置，不會上載。</p>'
    +'<div class="note-stickers" role="group" aria-label="揀一張貼紙">'
    +stickers.map(function(st){
      return '<button type="button" aria-label="貼紙 '+st+'" aria-pressed="'+(d.sticker===st)+'" data-action="note-sticker" data-id="'+lesson.id+'" data-sticker="'+st+'">'+st+"</button>";
    }).join("")+"</div>"
    +'<div class="flexwrap mt4" role="group" aria-label="而家點">'
    +chips.map(function(c){
      return '<button type="button" class="chipbtn" aria-pressed="'+(d.chips.indexOf(c)>=0)+'" data-action="note-chip" data-id="'+lesson.id+'" data-chip="'+c+'">'+c+"</button>";
    }).join("")+"</div>"
    +'<label for="note-energy" class="small" style="display:block;font-weight:700;margin-top:18px">今日精力狀態：<span id="note-energy-val">'+d.energy+"</span> / 10</label>"
    +'<input id="note-energy" type="range" min="1" max="10" step="1" aria-label="今日精力狀態，1 至 10" value="'+d.energy+'" data-input="note-energy" data-id="'+lesson.id+'">'
    +'<input type="text" aria-label="想寫先寫，可選" placeholder="想寫先寫（可選，唔寫都得）" value="'+esc(d.text)+'" data-input="note-text" data-id="'+lesson.id+'" style="margin-top:6px">'
    +'<button type="button" class="btn btn-primary mt4" data-action="save-note" data-id="'+lesson.id+'">儲存筆記</button>';
}
function lessonHtml(lesson){
  const isMbip = lesson.districtId === "mbip";
  const district = DISTRICTS.concat([MBIP_DISTRICT]).find(d=>d.id===lesson.districtId) || MBIP_DISTRICT;
  const course = isMbip ? MBIP_LESSONS : LESSONS;
  const idx = course.indexOf(lesson);
  const next = course[idx+1];
  const picked = state.quizPicked[lesson.id];
  const saved = state.worksheets.filter(w=>w.lessonId===lesson.id);
  const img = LESSON_IMAGE[lesson.id];
  const done = state.completed.has(lesson.id);
  const kicker = district.name+" · 第 "+(idx+1)+(isMbip?" 課":" 站");
  const chunk = isMbip ? 150 : 95; /* 靜觀家長長文每屏約150字，唔再250字塞一屏 */
  const screens = [];
  storyScreens(lesson.id, district.color, district.soft,
    '<button type="button" class="back" data-action="back-lesson">← 返' + (isMbip ? "靜觀家長" : "心靈草原") + '目錄</button>'
    + '<div class="screen-head" style="margin-bottom:10px">'
    +'<h2 class="page-title" style="font-size:22px;line-height:1.4">'+esc(lesson.title)+'</h2>'
    +'<p class="dim" style="font-size:14.5px;line-height:1.55;margin-top:3px">'+sents(lesson.subtitle)+"</p></div>"
  ).forEach(function(x){ screens.push(x); });
  if(!isMbip){
    screens.push(screenHead(kicker+" · "+lesson.title,"")+gameSectionHtmlFor(gameForLesson(lesson),"lesson"));
  }
  textScreens(kicker+(isMbip?" · 今節重點":" · 重點"), isMbip?"💡 點解咁做":"本節重點",[lesson.why],chunk).forEach(function(x){ screens.push(x); });
  textScreens(kicker+(isMbip?" · 今節重點":" · 重點"),"",lesson.body,chunk).forEach(function(x){ screens.push(x); });
  if(isMbip){
    textScreens(kicker+" · 例子","📖 "+esc(lesson.example.title),[lesson.example.text],chunk).forEach(function(x){ screens.push(x); });
  }
  screens.push(screenHead(kicker, isMbip?"🗺️ 一圖看懂":"四個步驟")
    +'<ol class="flow" style="margin-top:4px">'+lesson.flow.map(function(step,i){
      return '<li><div class="stepbox"><span style="font-family:\'Noto Serif TC\',serif;font-weight:900;color:'+district.color+'">'+(i+1)+"</span>"+sents(step)+"</div>"
        +(i<lesson.flow.length-1?'<span class="farrow" aria-hidden="true">→</span>':"")+"</li>";
    }).join("")+"</ol>"
    +(img&&img.src?'<img class="lesson-img" src="'+img.src+'" alt="'+esc(img.alt)+'">':""));
  screens.push(screenHead(kicker, isMbip?"🎯 今日練習":"今日練習")
    +'<div class="card">'+paras(lesson.practice)+"</div>"
    +RECORDINGS.filter(r=>r.lessonId===lesson.id).map(r=>'<ul class="mt4">'+recordingHtml(r)+"</ul>").join("")
    +(RECORDINGS.some(r=>r.lessonId===lesson.id)
      ? '<p class="small dim mt3">練習期間感到不適，可以隨時停低、睜開眼，望下周圍。</p>' : ""));
  if(isMbip){
    screens.push(screenHead(kicker,"✏️ 小練習：諗一諗")
      +'<p class="small dim" style="margin-bottom:10px">'+sents("只係幫你回顧今課內容，冇分數㗎。")+"</p>"
      +'<p style="font-weight:700;font-size:18px;line-height:1.55">'+sents(lesson.quiz.q)+"</p>"
      +'<div class="stack mt4" style="gap:10px">'+lesson.quiz.options.map(function(o,i){
          const isAnswer = i===lesson.quiz.answer, show = picked!==undefined && picked!==null;
          const cls = show&&isAnswer?" right":show&&picked===i?" wrong":"";
          return '<button type="button" class="quiz-opt'+cls+'" aria-label="選項 '+(i+1)+"："+esc(o)+'" data-action="quiz" data-id="'+lesson.id+'" data-i="'+i+'">'
            +sents(o, show&&isAnswer?" ✓":show&&picked===i?" ✕":"")+"</button>";
        }).join("")+"</div>"
      +(picked!==undefined&&picked!==null?'<div role="status" class="game-feedback">'+paras(lesson.quiz.explain)+"</div>":""));
    lesson.worksheetQuestions.forEach(function(q,i){
      const draft = state.worksheetDraft[lesson.id] || [];
      const fid = "ws-"+lesson.id+"-"+i;
      const last = i===lesson.worksheetQuestions.length-1;
      screens.push(screenHead(kicker+" · 工作紙"+(lesson.worksheetTitle?"："+lesson.worksheetTitle:""),"📝 工作紙 "+(i+1)+" / "+lesson.worksheetQuestions.length)
        +'<p class="small dim" style="margin-bottom:12px">'+sents("一條問題，寫一欄。唔使全部寫晒，慢慢寫，冇啱錯。")+"</p>"
        +'<div class="ws-q"><label for="'+fid+'"><span class="ws-no" aria-hidden="true">'+(i+1)+"</span><span>"+esc(q)+"</span></label>"
        +'<textarea id="'+fid+'" rows="6" placeholder="喺呢度寫……" data-input="worksheet" data-id="'+lesson.id+'" data-i="'+i+'">'+esc(draft[i]||"")+"</textarea></div>"
        +(state.worksheetError&&last?'<p role="alert" class="small mt3" style="font-weight:700;color:var(--coral)">'+esc(state.worksheetError)+"</p>":"")
        +(last?'<button type="button" class="btn btn-primary mt4" data-action="save-worksheet" data-id="'+lesson.id+'">儲存工作紙</button>':""));
    });
  } else {
    screens.push(teenNoteHtml(lesson, kicker));
  }
  screens.push(screenHead(kicker, isMbip?"🏁 完成呢一課":"完成這一站")
    +(saved.length
      ? '<div class="card"><p style="font-weight:900">'+(isMbip?"📝 你寫咗嘅工作紙":"✏️ 你的個人筆記")+'</p><ul class="stack mt3">'+saved.map(w=>'<li>'+worksheetSavedHtml(w)
          +'<p class="tiny dim mt2">'+fmtTime(w.at)+"</p></li>").join("")+"</ul></div>"
      : '<div class="card">'+paras(isMbip
          ? "工作紙未記低都唔緊要，可以按上一頁返去寫，或者直接完成呢一課。"
          : "如未有記錄，亦可稍後再作整理。")+"</div>")
    +(done
      ? '<p class="done-banner" role="status">✓ 已完成呢一'+(isMbip?"課":"站")+" · 進度 "
        + course.filter(l=>state.completed.has(l.id)).length+" / "+course.length+(isMbip?" 課":" 站")
        + (next?"":" · 全部完成 🎉")+"</p>"
      : "")
    +'<div class="mt4" style="display:grid;gap:12px">'
    +(done
      ? '<button type="button" class="btn btn-primary" data-action="back-lesson">返'+(isMbip?"靜觀家長":"心靈草原")+"目錄</button>"
      : '<button type="button" class="btn btn-primary" data-action="complete-lesson" data-id="'+lesson.id+'">'
        +(isMbip?"完成呢一課，返靜觀家長目錄 ✓":"完成這一站，返心靈草原目錄 ✓")+"</button>")
    +(next?'<button type="button" class="btn btn-plain" data-action="lesson" data-id="'+next.id+'">'+(isMbip?"下一課：":"下一站：")+esc(next.title)+" →</button>":"")
    +(done
      ? '<button type="button" class="btn btn-plain" data-action="toggle-done" data-id="'+lesson.id+'">取消完成標記</button>'
      : '<button type="button" class="btn btn-plain" data-action="back-lesson">← 未完成，返'+(isMbip?"靜觀家長":"心靈草原")+"目錄</button>")
    +"</div>");
  return screens;
}

