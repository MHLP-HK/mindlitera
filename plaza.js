/* 公告廣場：最新消息頁面 */
function newsHtml(){
  const story = storyScreens("news", "#8A5BA6", "#EAE1F2", zoneBackLink("公告廣場目錄"));
  const dir = dirHead("📣 公告廣場 · 目錄","講座與工作坊公布會放喺呢度。揀一項入去睇，做完返嚟呢個目錄。")
    + '<section class="card" style="margin-bottom:12px"><p style="font-weight:900">暫時未有新活動</p>'
    + '<p class="small dim mt2">有講座或者工作坊嗰陣，會喺呢度公布日期、時間同地點。</p></section>'
    + '<nav class="menu-list dir-list" aria-label="公告廣場目錄">'
    + menuRow({icon:"📣",name:"最新消息與活動",desc:"睇公布同報名留意事項。",color:"#8A5BA6",screen:1})
    + menuRow({icon:"📖",name:"故事圖",sub:"芽芽睇公布欄",desc:"芽芽企喺公布欄前面。",color:"#8A5BA6",screen:2})
    + '<a class="menu-row" href="https://www.instagram.com/mentalhealthliteracyprogram" target="_blank" rel="noopener" style="text-decoration:none"><span class="menu-ico">📷</span><span class="grow"><span class="menu-name">Instagram</span><span class="menu-desc">@mentalhealthliteracyprogram</span></span><span>→</span></a></nav>';
  const announce = zoneBackLink("公告廣場目錄") + screenHead("公告廣場","📣 最新消息與活動")
    + '<section class="card">' + paras("暫時未有新活動。有講座會喺度公布，寫明日期、時間同地點。") + "</section>"
    + '<section class="card mt4"><h3 class="card-title">報名前留意</h3>'
    + '<ul class="bullets mt3"><li>睇清楚活動對象同名額。</li><li>留意截止日期，唔好錯過。</li>'
    + '<li>未有活動嗰陣，可以先去其他園區睇故事圖、進行互動練習。</li></ul></section>'
    + '<div class="finish-choices"><button type="button" class="play-main" data-action="zone-menu">返公告廣場目錄</button></div>';
  const finish = screenHead("芽芽睇公布欄","🌿 故事睇完")
    + '<section class="card">' + paras("等消息嘅時候，都可以照顧好自己。慢慢嚟，今日都可以自由選擇去邊個園區。") + "</section>"
    + finishChoicesHtml("last");
  return [dir, announce].concat(story).concat([finish]);
}

