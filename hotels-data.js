// 官網查核與編輯判斷見 HOTELS.md。以固定 id 分享單館。
const hotels = [
  {
    "id": "lakeshore",
    "region": "新竹",
    "area": "新竹市",
    "name": "煙波大飯店新竹湖濱館",
    "title": "兩寶各有遊戲區，午間安排要留白",
    "baby": "嬰幼兒區明列 0–3 歲，可預約限量嬰兒床、澡盆及消毒鍋。",
    "kid": "卡樂次元有家家酒、迷宮和賽車主題區，各遊具仍看現場限制。",
    "adult": "兒童區須全程陪同。先問大寶能否和家長一起進幼兒區。",
    "time": "入住日 13:00 起可先玩，16:00 入房。卡樂次元 08:30–21:30，官網寫 11:00–13:00 清場，另份 PDF 寫 12:00–14:00，當天再確認。",
    "late": "",
    "plan": "13:00 報到前確認清場，開放後先家家酒，16:00 回房讓小寶休息，晚餐前再換一區。",
    "fee": "部分活動要預約，確認專案是否含兩位孩子的設施費。",
    "flags": [
      "baby",
      "half",
      "early"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "嬰幼兒區",
        "https://hsinchu.lakeshore.com.tw/faq/color-dimensio"
      ],
      [
        "住房須知",
        "https://hsinchu.lakeshore.com.tw/news-detail/accommodation-notice"
      ],
      [
        "時段異本",
        "https://hsinchu.lakeshore.com.tw/wp-content/uploads/sites/12/2026/01/%E5%AE%98%E7%B6%B2%E6%96%B0%E5%A2%9EQA%E9%A0%81%E9%9D%A2-%E5%8D%A1%E6%A8%82%E6%AC%A1%E5%85%83.pdf#page=1"
      ]
    ]
  },
  {
    "id": "magi",
    "region": "宜蘭",
    "area": "羅東",
    "name": "雀客童媽吉親子旅館",
    "title": "想讓寶寶自在爬，先看這間",
    "baby": "明列 0–2 歲專用嬰幼兒遊樂室。",
    "kid": "有環狀電動車道與互動投影球池，先問車種身高與場次。",
    "adult": "兩區分開。若大寶不能進嬰幼兒室，一位大人不宜安排分區同玩。",
    "time": "先確認遊樂室清場及電動車分場時間。",
    "late": "",
    "plan": "兩位大人可分組，寶寶爬行、大寶搭車。回房一起吃點心，休息後再看投影。",
    "fee": "先問房價包含哪些區域、電動車是否需另付費。",
    "flags": [
      "baby",
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "分齡設施",
        "https://magiresort.com/"
      ]
    ]
  },
  {
    "id": "royal",
    "region": "宜蘭",
    "area": "礁溪",
    "name": "礁溪老爺酒店",
    "title": "想退房再玩一下午，這間最有餘裕",
    "baby": "未見專屬爬行區規則。先問圖書館能否推車入內。",
    "kid": "遊戲室要穿襪，另有圖書館及需事先確認的手作活動。",
    "adult": "先問遊戲室能否抱嬰兒陪同。手作時若需大人動手，提前安排輪班。",
    "time": "11:00 前退房。圖書館 24 小時開放，活動場次另計。",
    "late": "退房當天休閒設施可免費用至 18:00，個別活動仍依場次。",
    "plan": "早上先玩遊戲室，退房寄放行李後用餐，午後選書或預約手作。沒有房間午睡，寶寶想睡就提早回程。",
    "fee": "官網另列年滿 6 歲或身高達 115 公分、未滿 12 歲不佔床的加價條件。中班也要先量身高並核對方案。",
    "flags": [
      "half",
      "late"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "退房與加價",
        "https://www.hotelroyal.com.tw/zh-tw/chiaohsi/Rooms"
      ],
      [
        "育樂設施",
        "https://www.hotelroyal.com.tw/zh-tw/chiaohsi/facility/1074"
      ]
    ]
  },
  {
    "id": "yehliu",
    "region": "新北",
    "area": "萬里",
    "name": "薆悅酒店野柳渡假館",
    "title": "提早到也能玩，退房後還有一小時",
    "baby": "先確認二館遊戲屋是否有獨立軟墊區及推車停放點。",
    "kid": "二館一樓 Ocean Land 有航海主題遊戲屋。",
    "adult": "家長須陪同、脫鞋穿襪。問清楚一館還卡時，兩寶如何一起進出。",
    "time": "入住日 13:00 可先登記。平常分 09:30–12:00、13:00–18:00、18:30–22:00。",
    "late": "11:00 先到一館交房卡，遊戲區可用到中午 12:00。",
    "plan": "下午先登記玩一輪，15:00 後回房休息。晚餐後 18:30 再入場，隔天退房留時間走回二館。",
    "fee": "未滿 6 歲不佔床不強制收費，先核對房型人數、餐費和設施憑證。",
    "flags": [
      "half",
      "early",
      "late"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "遊戲屋",
        "https://yehliu.inhousehotel.com/facility/ocean-land-2/"
      ],
      [
        "入住問答",
        "https://yehliu.inhousehotel.com/qa/"
      ]
    ]
  },
  {
    "id": "fame",
    "region": "桃園",
    "area": "龍潭",
    "name": "名人堂花園大飯店",
    "title": "從大型積木玩到迷你廚房",
    "baby": "未見 0 歲分區規定，先問能否在親子館內抱嬰陪玩。",
    "kid": "童樂空間有大型積木和蜂巢爬梯，親子館有迷你廚房。",
    "adult": "未滿 12 歲須家長陪同。帶防滑襪，打擊場另須運動鞋。",
    "time": "08:00–22:00，12:00–14:00 清潔。",
    "late": "",
    "plan": "先玩積木，午間清場去用餐。午後再開小廚房，若寶寶想睡就回房。",
    "fee": "官網列房客專屬，非住客另有一日券，先確認球具費。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "兒童俱樂部",
        "https://hotel.fhgh.com.tw/fac-detail/kidsclub/"
      ]
    ]
  },
  {
    "id": "south",
    "region": "桃園",
    "area": "中壢",
    "name": "南方莊園渡假飯店",
    "title": "喜歡開小車、塗鴉和扮家家酒",
    "baby": "嬰兒床與浴盆可在訂房時預訂。未確認可爬行區。",
    "kid": "Dino 親子館有情境車道、塗鴉及角色扮演。",
    "adult": "車道和靜態區活動不同，先問抱嬰大人能否在同一區陪玩。",
    "time": "09:00–21:00，12:00–13:30 消毒。15:00 後入住，11:00 前退房。",
    "late": "",
    "plan": "抵達後先看車道，再回房小睡，晚餐前留一段安靜塗鴉時間。",
    "fee": "電動車是否另收費、是否限次，訂房前先問。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "親子館",
        "https://www.southgarden.com.tw/zh_TW/recreation"
      ],
      [
        "嬰兒備品",
        "https://www.southgarden.com.tw/zh_TW/guide"
      ]
    ]
  },
  {
    "id": "regent",
    "region": "台北",
    "area": "中山",
    "name": "台北晶華酒店",
    "title": "市區短住，先確認遊戲室當天安排",
    "baby": "部分房型可事先預約嬰兒床，視房況供應，可能收費。",
    "kid": "五樓雲天廊設兒童遊戲室，假日主題活動非固定舉行。",
    "adult": "未列可同時帶兩個年齡的條件，先問入場名額和陪同比。",
    "time": "15:00 入住、11:00 退房。另問遊戲室時段。",
    "late": "",
    "plan": "先去五樓確認規則，再決定是否回房讀繪本。不把假日活動算進必玩清單。",
    "fee": "先核對房型能否住兩大兩小及嬰兒床費。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "家庭服務問答",
        "https://www.regenttaiwan.com/news/faq"
      ]
    ]
  },
  {
    "id": "sheraton-tp",
    "region": "台北",
    "area": "中正",
    "name": "台北寒舍喜來登大飯店",
    "title": "手拉手樂園優先留給親子主題房",
    "baby": "遊戲室介紹未明列 0 歲區，先問嬰兒能否進場。",
    "kid": "手拉手樂園有娃娃廚房、小車積木與樹洞滑梯。",
    "adult": "兒童票含一位大人，先確認帶著 9 個月寶寶是否需要另一位成人及門票。",
    "time": "09:00–12:00、13:00–17:30、18:30–21:00。每日名額有限。",
    "late": "",
    "plan": "入場後請孩子找一個喜歡的角色，回房接著編故事。先預留替代遊戲。",
    "fee": "官網全日票孩童 800 元含一位大人，成人 200 元。親子主題房優先，其他房型視當天名額加購。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "手拉手樂園",
        "https://www.sheratongrandtaipei.com/websev?lang=zh-tw&ref=pages&cat=3&id=305"
      ]
    ]
  },
  {
    "id": "asia",
    "region": "台北",
    "area": "北投",
    "name": "北投亞太飯店",
    "title": "適合短回合桌檯遊戲，先問身高",
    "baby": "娛樂頁未列嬰兒區，另問哺乳和休息空間。",
    "kid": "有手足球和漂浮球，需核對桌面高度。此處不把 VR 當作中班玩法。",
    "adult": "操作桌檯時需要雙手，單獨帶嬰兒先確認能否一起觀賽。",
    "time": "桌檯區 09:00–22:00，現場預約，每次半小時，不連續登記。",
    "late": "",
    "plan": "先看孩子是否搆得到，再約一場。其餘時間帶一本喜歡的書回房。",
    "fee": "桌檯憑房卡免費，其他體驗有不同限制。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "樂活天地",
        "https://apresort.com.tw/ar-vr.php"
      ]
    ]
  },
  {
    "id": "fullon",
    "region": "新北",
    "area": "淡水",
    "name": "福容大飯店淡水漁人碼頭店",
    "title": "一般遊戲區和 POPA 要分開查",
    "baby": "POPA 列有爬行區，未明列 9 個月可否使用，不能當成嬰兒專區。",
    "kid": "三樓有益智遊具，POPA 另有迷宮及平衡木。",
    "adult": "一般遊戲區 12 歲以下須至少一名家長或監護人陪同並穿襪。未證實一人能帶兩寶。",
    "time": "依休閒公告及 POPA 場次，兩區分別確認。",
    "late": "",
    "plan": "先玩三樓益智遊具，回房小睡，再依票種決定要不要去 POPA。",
    "fee": "一般遊戲區收費依專案，另問 POPA 是否含門票和陪同費。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "三樓遊戲區",
        "https://www.fullon-hotels.com.tw/fw/tw/fac-detail/children-playground/"
      ],
      [
        "POPA",
        "https://www.fullon-hotels.com.tw/fw/tw/fac-detail/344/"
      ]
    ]
  },
  {
    "id": "fulong",
    "region": "新北",
    "area": "貢寮",
    "name": "福容大飯店福隆店",
    "title": "雨天留在館內玩積木、看書",
    "baby": "未列嬰兒地墊區，先問能否同入圖書區。",
    "kid": "一樓遊戲室有遊戲、積木與圖書區。",
    "adult": "6 歲以下需至少一名父母或監護人陪同。親子皆穿襪，飲食留在外面。",
    "time": "遊戲室 08:00–22:00。",
    "late": "",
    "plan": "先搭積木，離場吃點心，再回來挑圖書。小零件和寶寶分開。",
    "fee": "先確認住房方案是否含入場與重複進出。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "遊戲室規則",
        "https://www.fullon-hotels.com.tw/fl/tw/fac-detail/gamingroom/"
      ]
    ]
  },
  {
    "id": "silks",
    "region": "宜蘭",
    "area": "宜蘭市",
    "name": "蘭城晶英酒店",
    "title": "下雨改看廊道車與室內的好樂窩",
    "baby": "不能使用氣墊溜滑梯。請確認好樂窩有無適合爬行的空間。",
    "kid": "電動車標示適合 3–8 歲，另核身高體重。好樂窩有幼兒玩具與讀物。",
    "adult": "3 至未滿 6 歲玩氣墊溜滑梯要家長看護。不要預設能抱著寶寶同玩。",
    "time": "2026 設施表列天候不佳時芬朵奇堡改以 8 樓廊道電動車體驗，出發前重查。",
    "late": "",
    "plan": "先問廊道候位，再去 9 樓選書，休息後依天候決定是否回車道。",
    "fee": "確認入住樓層、用車資格與幼兒陪伴服務名額，勿將陪伴服務算作保證托育。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "2026",
        "https://www.silksplace-yilan.com.tw/n/download/lefoon_calendar.pdf?121909=#page=1"
      ]
    ]
  },
  {
    "id": "dance",
    "region": "宜蘭",
    "area": "五結",
    "name": "綠舞國際觀光飯店",
    "title": "中班能玩超市，寶寶不在適用年齡",
    "baby": "Kids Club 限 3–12 歲，請另外安排寶寶的遊戲空間。",
    "kid": "有超市、廚房扮演和球池。入場需穿襪。",
    "adult": "一人帶兩寶先問能否抱嬰旁觀，未確認前不要安排分開活動。",
    "time": "07:00–22:00，13:00–14:00 清潔。",
    "late": "",
    "plan": "若有兩位大人，一人陪大寶扮店長，另一人陪寶寶休息。清場時再會合。",
    "fee": "問清楚專案是否含親子館及園區費用。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "Kids",
        "https://www.dwsresort.com.tw/facilities/kids-club/"
      ]
    ]
  },
  {
    "id": "evergreen",
    "region": "宜蘭",
    "area": "礁溪",
    "name": "長榮鳳凰酒店",
    "title": "體感賽車先問限制，別只看有遊戲室",
    "baby": "未見嬰兒專區資料，先詢問安靜空間。",
    "kid": "三樓有體感賽車、球類機台，先確認中班可用項目。",
    "adult": "詢問能否帶推車及抱嬰陪同，注意聲光刺激。",
    "time": "08:00–22:00，12:00–13:00 保養。須至現場預約。",
    "late": "",
    "plan": "先向櫃檯確認適用設施，有合適選項才安排短場遊戲。",
    "fee": "住宿券餐別和假日加價分開核對，舊券價不能當現價。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "複合娛樂室",
        "https://jiaosi.evergreen-hotels.com/facilities/3F/recreation-room"
      ]
    ]
  },
  {
    "id": "hsr",
    "region": "新竹",
    "area": "竹北",
    "name": "新竹豐邑喜來登大飯店",
    "title": "遊戲室之外，還可以安排閱讀",
    "baby": "波波冒險介紹的適用範圍從 2 歲開始，未列嬰兒區。",
    "kid": "波波冒險分區適合 2–12 歲，東館五樓夢幻島有閱讀與手作。",
    "adult": "詢問抱嬰能否陪同進場，以及兩館之間能否走室內通道。",
    "time": "先查兩區當日分場與材料預約時間。",
    "late": "",
    "plan": "大寶先選一區玩，回房和寶寶休息後再一起選書。需先確認夢幻島入場限制。",
    "fee": "確認各區住房權益與 DIY 材料費。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "喜波波樂園",
        "https://www.sheraton-hsinchu.com/zh-tw/websev?cat=page&id=34"
      ]
    ]
  },
  {
    "id": "leo",
    "region": "新竹",
    "area": "關西",
    "name": "關西六福莊",
    "title": "遊戲間另有一段路，下雨先問接駁",
    "baby": "僅寫幼童玩樂區，沒有 0 歲專區證據。",
    "kid": "獅子王遊戲間提供幼童遊戲組和親子手作。",
    "adult": "手作需家長協助，先問嬰兒可否在旁及推車動線。",
    "time": "官網說遊戲間離六福莊約五分鐘路程，別預設能全程避雨。",
    "late": "",
    "plan": "先確認接駁與手作場次。若遇雨且沒有遮蔽，改成回房畫動物。",
    "fee": "手作課程及交通費待確認。",
    "flags": [
      "outside"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "獅子王遊戲間",
        "https://www.leofooresort.com.tw/zh-TW/facilities/indoor-facilities"
      ]
    ]
  }
]
