// 編輯維護說明見 HOTELS.md。null 表示未評。
const criteria=[
 ['大寶玩樂',20,'多種玩法 20，單一玩法或只列遊戲空間 10。仍須核對身高與場次。'],
 ['嬰兒友善',15,'明列涵蓋 9 個月的專區 15，可預約嬰兒床或遊戲床 8，僅見換尿布台 4。'],
 ['家長喘息',15,'房內可玩或可借回房 15，有閱讀空間或讀物 10。仍須照看孩子。'],
 ['雨天安排',15,'編輯可排兩段活動含休息 15，可排一段室內遊戲 8。'],
 ['預算符合度',15,'將同日全家總價與自訂預算比較，八成內 15、預算內 10、超支 0。請用住宿費試算。'],
 ['兒童餐食',10,'明列兩個年齡的餐食供應 10，僅確認兒童含餐方案 5。'],
 ['入住彈性',5,'入房前及退房後皆可用設施 5，只確認一端 3。'],
 ['交通停車',5,'明列住客免費停車 5，車位仍須確認。']
]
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
    ],
    "points": [
      20,
      15,
      null,
      15,
      null,
      null,
      3,
      null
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
    ],
    "points": [
      20,
      15,
      null,
      15,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      3,
      null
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
    ],
    "points": [
      10,
      null,
      null,
      15,
      null,
      null,
      5,
      null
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
    ],
    "points": [
      20,
      null,
      null,
      15,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      8,
      null,
      15,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      10,
      8,
      null,
      8,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      null,
      8,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      null,
      null,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      null,
      15,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      null,
      8,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      20,
      null,
      null,
      null,
      null,
      null,
      null,
      null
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
    "time": "波波夢幻島週二至四暫停（國定假日除外）。每日 12:00–13:00、18:00–18:30 消毒，先確認當日場次。",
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
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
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
    ],
    "points": [
      10,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "chuang",
    "region": "宜蘭",
    "area": "礁溪",
    "name": "川湯春天溫泉酒店旗艦館",
    "title": "想少帶行李，又有室內球池",
    "baby": "嬰兒遊戲床、浴盆、奶瓶消毒器可預約免費借用。",
    "kid": "卡茲童樂園有球池滑梯和互動遊戲，先問卡丁車身高門檻。",
    "adult": "問推車停放處與能否抱嬰陪大寶進區。",
    "time": "遊戲區當日場次待問。",
    "late": "",
    "plan": "球池與互動遊戲分兩段，午睡回房，把賽車留作備案。",
    "fee": "先核對住房方案含哪些遊戲。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.chuang-tang.com.tw/family-hotel-hot-spring-bathing/"
      ]
    ],
    "points": [
      20,
      8,
      null,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "mu",
    "region": "宜蘭",
    "area": "礁溪",
    "name": "礁溪寒沐酒店",
    "title": "先分清楚兒童休憩區與電競室",
    "baby": "未滿 1 歲免收費，未確認有爬行專區。",
    "kid": "樂未央有室內外空間，高爾夫推桿和九宮格在戶外。",
    "adult": "須成人陪伴，入區脫鞋，大人穿襪。",
    "time": "兒童休憩區 07:00–22:00。",
    "late": "",
    "plan": "下雨先留在休憩區，放晴再依年齡挑一項戶外活動。",
    "fee": "休憩區房客免費，電競室與賽車權益另問。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.muhotels.com/zh-tw/pages/17"
      ]
    ],
    "points": [
      10,
      null,
      null,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "rsl",
    "region": "宜蘭",
    "area": "蘇澳",
    "name": "瓏山林蘇澳冷熱泉度假飯店",
    "title": "童書與玩具可以輪著玩",
    "baby": "有幼兒玩具，未列 0 歲獨立空間。",
    "kid": "二樓親子遊戲室可閱讀童書、玩遊具。",
    "adult": "先問閱讀區是否能看到大寶的遊具。",
    "time": "遊戲室每日 09:00–22:00。",
    "late": "",
    "plan": "先玩遊具，回房休息，午後再讓孩子選書講故事。",
    "fee": "遊戲室入場費與重入規則待詢。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.suao.rslhotel.com/fac/other-facility/"
      ]
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "fourpoints",
    "region": "宜蘭",
    "area": "礁溪",
    "name": "宜蘭礁溪福朋喜來登酒店",
    "title": "愛搭積木的孩子，記得避開中午清場",
    "baby": "先問有沒有與小積木分開的軟墊區。",
    "kid": "Fun 樂園有發光積木牆、球池及可借桌遊。",
    "adult": "兒童要有成人陪同，入場穿襪。",
    "time": "08:30–12:00、13:00–21:30，中午清潔一小時。",
    "late": "",
    "plan": "先搭積木，午間離場用餐，第二輪選桌遊。",
    "fee": "限房客，積木、桌遊免費借用。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.fourpointsbysheraton-jiaoxi.com/fac-detail/Fun_Paradise/"
      ]
    ],
    "points": [
      20,
      null,
      null,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "westin-yilan",
    "region": "宜蘭",
    "area": "員山",
    "name": "宜蘭力麗威斯汀度假酒店",
    "title": "喜歡扮家家酒，也想做一份手作",
    "baby": "沒查到分齡爬行區，先問能否帶嬰陪玩。",
    "kid": "兒童俱樂部有家家酒、互動桌遊、書籍和球池。",
    "adult": "兒童須成人隨時陪同，親子都要穿防滑襪。",
    "time": "每日 09:00–21:00，活動場次另查。",
    "late": "",
    "plan": "先玩扮演區，休息後做手作。若只有一位成人，改成一起看書。",
    "fee": "房客免費使用俱樂部，官網列每房一份 DIY 免費，第二份起 200 元，請確認當日品項。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.westin-yilan.com.tw/facility.php?facilityId=15&language=tw"
      ]
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "pin",
    "region": "宜蘭",
    "area": "礁溪",
    "name": "品文旅礁溪",
    "title": "想訂小閣樓，先確認嬰兒床放哪裡",
    "baby": "床圍、嬰兒床、浴盆和消毒鍋免費限量預約。",
    "kid": "連住方案列手足球與投籃機，先核對操作高度。",
    "adult": "先問閣樓臥榻適用年齡與嬰兒床配置。",
    "time": "該方案 15:00 入住，11:00 退房。",
    "late": "",
    "plan": "入住先看房內動線，再決定是否安排短場投籃。",
    "fee": "樂旅小閣樓至多兩大兩名 12 歲以下兒童，核對訂單餐別。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.hotel-pin.com/pin_tw/contact/7/11/35"
      ]
    ],
    "points": [
      10,
      8,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "suao",
    "region": "宜蘭",
    "area": "蘇澳",
    "name": "煙波大飯店蘇澳四季雙泉館",
    "title": "能先使用設施，別和新竹館混淆",
    "baby": "可提前提出嬰兒床、澡盆和消毒鍋需求。",
    "kid": "親子活動不定期，這間不套用新竹館的卡樂次元。",
    "adult": "問當天活動是否接受抱嬰旁聽。",
    "time": "入住日先到櫃檯辦妥手續，可提前使用設施。",
    "late": "",
    "plan": "有活動再提早抵達，若無活動，留時間陪孩子看港景。",
    "fee": "官網列 6 歲以下免收加人費，訂房時核對房型上限。",
    "flags": [
      "early"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://suao.lakeshore.com.tw/faq/hotel"
      ]
    ],
    "points": [
      null,
      8,
      null,
      null,
      null,
      null,
      3,
      null
    ]
  },
  {
    "id": "sofun",
    "region": "宜蘭",
    "area": "五結",
    "name": "松風文旅",
    "title": "遊戲館分三場，午睡放在場次之間",
    "baby": "FAQ 列有嬰兒床及兒童澡盆租借。",
    "kid": "十樓松兒樂有火車球池、玩具和攀岩區，先問身高。",
    "adult": "詢問能否從靜態區看見大寶，別預設能分區照顧。",
    "time": "09:00–11:30、14:00–17:30、18:30–21:00。",
    "late": "",
    "plan": "午睡結束再上十樓，傍晚清場用餐，飯後視體力決定是否再入場。",
    "fee": "備品租費及再次入場權益要問清楚。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.sofun-hotel.tw/facilities-sno-2"
      ],
      [
        "官方資料 2",
        "https://www.sofun-hotel.tw/facilities"
      ],
      [
        "官方資料 3",
        "https://www.sofun-hotel.tw/about/faq?appDefId=14c92d28-031e-7910-c9a8-a670011e062d&categoryId=6c6a9707-a64e-46ec-ab90-92f48bf3359a"
      ]
    ],
    "points": [
      20,
      8,
      null,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "lysv",
    "region": "宜蘭",
    "area": "頭城",
    "name": "蘭陽烏石港海景酒店",
    "title": "中班先別把球池列入必玩",
    "baby": "未查到嬰兒專區。",
    "kid": "虎船長親子天地的球池是為 6–12 歲設計，5 歲不列作確定可玩。",
    "adult": "先問兩寶能否共用其他區域。",
    "time": "平日 09:00–11:00、15:00–21:00，週末及連假 09:00–21:00。",
    "late": "",
    "plan": "若主要為球池而來，建議先改看其他館。",
    "fee": "確認低齡替代設施是否收費。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.lysvhotel.com/fac-detail/playroom/"
      ]
    ],
    "points": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "cuncyue",
    "region": "宜蘭",
    "area": "羅東",
    "name": "村却國際溫泉酒店",
    "title": "遊戲室開到晚上，別忘了襪子",
    "baby": "官網未列專用爬行區。",
    "kid": "設有兒童遊戲室，入內要穿襪。",
    "adult": "先問陪同者能否帶嬰兒及推車。",
    "time": "兒童遊樂區 07:00–22:00，保養另看公告。",
    "late": "",
    "plan": "晚餐前先看現場分區，孩子還有精神再短玩一次。",
    "fee": "核對是否需憑房卡、另購或分場。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.cuncyue.com/facility-detail/kid-ground/"
      ]
    ],
    "points": [
      10,
      null,
      null,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "garden",
    "region": "台北",
    "area": "中正",
    "name": "台北花園大酒店",
    "title": "親子房標示三人，先確認四人入住",
    "baby": "嬰兒床、浴盆、消毒鍋及床圍免費限量。",
    "kid": "雅緻親子房為一大床加一小床，頁面沒有保證遊戲設施。",
    "adult": "問放入嬰兒床後的走道及推車空間。",
    "time": "15:00 入住，12:00 退房。",
    "late": "",
    "plan": "適合作為午睡據點，先取得四人入住確認再訂。",
    "fee": "房價另加一成服務費，兒童餐費另問。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.taipeigarden.com.tw/rooms/premier-family-room/"
      ]
    ],
    "points": [
      null,
      8,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "palais",
    "region": "台北",
    "area": "大同",
    "name": "君品酒店",
    "title": "官方列有遊戲室，先問今天有沒有開",
    "baby": "客房說明列限量免費嬰兒床及備品，要預約。",
    "kid": "設施頁有君品繽紛遊戲室，未載可確認的當日玩法。",
    "adult": "確認能否抱嬰進入及一房入場名額。",
    "time": "客房頁列 15:00 入住、11:00 退房，遊戲時段另問。",
    "late": "",
    "plan": "先確認遊戲室開放再排室內活動，備一本共讀書。",
    "fee": "備品免費不代表遊戲室也免費，需核對專案。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.palaisdechinehotel.com/pdc-tw/pages/28/26/75"
      ],
      [
        "官方資料 2",
        "https://www.palaisdechinehotel.com/p/pdc-tw/rooms/superior-room"
      ]
    ],
    "points": [
      10,
      8,
      null,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "metro",
    "region": "台北",
    "area": "萬華",
    "name": "台北凱達大飯店",
    "title": "小孩不佔床免房費，餐食要另看",
    "baby": "嬰兒床、浴盆和奶瓶消毒鍋可提前預約。",
    "kid": "中文 FAQ 列中班可不佔床，沒有據此推定有遊戲區。",
    "adult": "先問雙人房是否接受兩名不佔床兒童。",
    "time": "15:00 入住、12:00 退房。",
    "late": "",
    "plan": "以房內休息為主，不要只看含早字樣就先買餐券。",
    "fee": "不佔床兒童不另附早餐或備品，專用嬰兒用品須另約。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.caesarmetro.com/news-detail/QA/"
      ]
    ],
    "points": [
      null,
      8,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "finders",
    "region": "台北",
    "area": "中正",
    "name": "路境行旅府前館",
    "title": "市區有遊戲室，借嬰兒床要看房型",
    "baby": "僅特定房型提供嬰兒床和澡盆。",
    "kid": "館內設兒童遊戲室，先查中班能玩的項目。",
    "adult": "確認是否可帶嬰兒進場。",
    "time": "自助吧 24 小時，遊戲室時間另問。",
    "late": "",
    "plan": "先放行李、確認遊戲室，寶寶午睡後再短玩。",
    "fee": "房型差價和備品費用先確認。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://fuqian.findershotel.com/"
      ]
    ],
    "points": [
      10,
      8,
      null,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "miramar",
    "region": "台北",
    "area": "中山",
    "name": "美麗信花園酒店",
    "title": "選對房型，房裡就有積木牆",
    "baby": "未明列房內嬰兒區，先確認遊戲零件能否分開收納。",
    "kid": "樂遊家庭房設樂高得寶積木牆及多功能空間。",
    "adult": "房內陪玩前先劃分寶寶和大寶的活動位置。",
    "time": "房內設施依入住權益，核對進退房時間。",
    "late": "",
    "plan": "請大寶搭出今天看到的建築，再輪流說故事。",
    "fee": "積木牆是指定房型特色，訂單需確認房名。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.miramargarden.com.tw/zh-tw/%E5%8F%B0%E5%8C%97%E7%BE%8E%E9%BA%97%E4%BF%A1/Room"
      ]
    ],
    "points": [
      10,
      null,
      15,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "banqiao",
    "region": "新北",
    "area": "板橋",
    "name": "板橋凱撒大飯店",
    "title": "需要溫奶器或開車過夜，先看這間",
    "baby": "可申請嬰兒床、浴盆、消毒鍋、溫奶器與洗澡椅，限量。",
    "kid": "FAQ 主要說明備品，不用它推定有遊戲室。",
    "adult": "先問能同住四人的房型和電梯位置。",
    "time": "15:00 入住、12:00 退房。",
    "late": "",
    "plan": "先辦退房再取車，別把停車權益當成設施延用。",
    "fee": "每房一個免費車位至退房日 13:00，先到先停。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://banqiao.caesarpark.com.tw/faq/0/"
      ]
    ],
    "points": [
      null,
      8,
      null,
      null,
      null,
      null,
      null,
      5
    ]
  },
  {
    "id": "platinum",
    "region": "新北",
    "area": "新店",
    "name": "白金花園酒店",
    "title": "主題家庭房適合扮演遊戲，但不能指定主題",
    "baby": "先問可否加放嬰兒床、車車玩具有無小零件。",
    "kid": "有烘焙、露營等房型，小熊房有小販賣部和車車。",
    "adult": "詢問房內遊具能否在嬰兒休息時收起。",
    "time": "客房內遊戲，依實際入住時段。",
    "late": "",
    "plan": "到房後讓大寶照主題編故事，事前不承諾一定住小熊房。",
    "fee": "官網註明恕無法指定主題，先查親子房總價。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.platinumhotel.com.tw/zh-tw/room/content/1973"
      ]
    ],
    "points": [
      20,
      null,
      15,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "cham",
    "region": "新北",
    "area": "板橋",
    "name": "趣淘漫旅台北",
    "title": "不想自帶推車，先確認能否預留",
    "baby": "推車、嬰兒床、浴盆和消毒鍋可免費借用，需早約。",
    "kid": "這是備品型住宿，未核實館內遊具。",
    "adult": "問推車適用體重及能否帶出館外。",
    "time": "先確認借用及歸還時段。",
    "late": "",
    "plan": "若未拿到推車預留確認，行程先保留回房休息空檔。",
    "fee": "嬰幼兒用品免費，另問四人房及兒童餐費。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://taipei.chamcham.com.tw/service/ins.php?index_id=28"
      ]
    ],
    "points": [
      null,
      8,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "yun",
    "region": "新北",
    "area": "淡水",
    "name": "蘊泉庄",
    "title": "3–7 歲可在童玩間開自己的小店",
    "baby": "童玩間建議年齡從 3 歲開始，先問抱嬰能否旁觀。",
    "kid": "有小超市、木工坊、廚房及圖書館。",
    "adult": "6 歲以下需家長陪同，若不能抱嬰進場就要輪班。",
    "time": "童玩間 09:00–21:00，手作時段另排。",
    "late": "",
    "plan": "先扮店長再去看書，午睡後再決定是否參加活動。",
    "fee": "確認房價包含的活動與 DIY 材料費。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.yunestatehotel.com/experience/"
      ]
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "roots",
    "region": "新北",
    "area": "三峽",
    "name": "大板根森林溫泉酒店",
    "title": "四口之家先量身高，別只看親子房名稱",
    "baby": "遊戲床與澡盆需在訂房時提出。",
    "kid": "親子主題房含兒童遊戲室及森林入園，主題不可指定。",
    "adult": "詢問遊戲室是否能陪同兩個年齡及雨天館間路線。",
    "time": "15:00 入住、11:00 退房，提早辦理手續可先用設施。",
    "late": "退房後仍可使用設施，截止時間與範圍請洽櫃檯。",
    "plan": "先確認住宿人數，雨天把戶外森林行程換成室內遊戲。",
    "fee": "定價含兩大一童，兒童達 110 公分須佔床，第二名孩子先請館方試算。",
    "flags": [
      "early",
      "late"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.thegreatroots.com/room-introduction/room-parent-child-new/"
      ]
    ],
    "points": [
      10,
      8,
      null,
      8,
      null,
      null,
      5,
      null
    ]
  },
  {
    "id": "jli",
    "region": "桃園",
    "area": "中壢",
    "name": "福容徠旅中壢",
    "title": "遊戲室內有簡易尿布台",
    "baby": "需自備尿布、濕紙巾，換尿布設施不等於爬行區。",
    "kid": "四樓遊戲室限 12 歲以下，建議每組遊玩一小時內。",
    "adult": "全程由家長或監護人陪同，室內不可飲食。",
    "time": "08:30–22:00，房客可使用。",
    "late": "",
    "plan": "先餵完奶，再安排一段短遊戲，別把一整個下午都排在這裡。",
    "fee": "先確認房型人數與兒童加價。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.fullon-hotels.com.tw/fullon-poshtels/jl/tw/fac-detail/33/"
      ]
    ],
    "points": [
      10,
      4,
      null,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "shihmen",
    "region": "桃園",
    "area": "龍潭",
    "name": "福華石門水庫渡假飯店",
    "title": "冬天先看三樓，別把夏季泳池算進去",
    "baby": "先問三樓有無嬰兒休息空間。",
    "kid": "市府旅遊頁列三樓遊樂設施、兒童遊戲車與球池。",
    "adult": "問各遊具年齡、身高及家長陪同規定。",
    "time": "戶外半露天泳池列 5–10 月，遊樂區場次另問。",
    "late": "",
    "plan": "先確認球池與車輛場次，兩段中間回房午睡。",
    "fee": "確認休閒館是否含在房價內。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "桃園市政府旅遊網",
        "https://travel.tycg.gov.tw/zh-tw/Accommodation/Detail/599"
      ]
    ],
    "points": [
      20,
      null,
      null,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "aspire",
    "region": "桃園",
    "area": "龍潭",
    "name": "渴望會館",
    "title": "去主題樂園前後的休息據點",
    "baby": "先確認嬰兒床和澡盆可否預約。",
    "kid": "桃園市旅遊頁列有遊戲遊憩區及泳池，分齡未列。",
    "adult": "問遊憩區能否推車入場。",
    "time": "旅宿全天營業不代表遊戲區全天開放。",
    "late": "",
    "plan": "以休息為主，先確認當日遊戲內容再安排大寶活動。",
    "fee": "問設施使用方式及兒童早餐是否含在內。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "桃園市政府旅遊網",
        "https://travel.tycg.gov.tw/zh-tw/accommodation/detail/527"
      ]
    ],
    "points": [
      10,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "fullon-ty",
    "region": "桃園",
    "area": "桃園區",
    "name": "福容大飯店桃園店",
    "title": "兒童按身高計費，先確認房型上限",
    "baby": "房型頁列 114 公分以下幼童免收費，嬰兒床另問。",
    "kid": "身高 115–150 公分適用兒童加人費。",
    "adult": "經典客房標示入住兩人，先問四人應訂哪一型。",
    "time": "15:00 後入住、11:00 前退房。",
    "late": "",
    "plan": "先確認兒童能用的設施，再判斷是否適合留在飯店。",
    "fee": "頁列兒童加人 700 元另加一成，含早餐與備品，設施另核。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.fullon-hotels.com.tw/ty/tw/room-detail/ClassicRoom/"
      ]
    ],
    "points": [
      null,
      null,
      null,
      null,
      null,
      5,
      null,
      null
    ]
  },
  {
    "id": "ambassador",
    "region": "新竹",
    "area": "新竹市",
    "name": "新竹國賓大飯店",
    "title": "室內沙坑限定一大一小",
    "baby": "沙坑限 3–8 歲孩童，9 個月不能參加。",
    "kid": "11 樓親子沙坑採預約制，親子都要穿襪。",
    "adult": "每組限一童配一位成人，需另有人陪寶寶。",
    "time": "09:00–21:00，14:00–15:00 清潔，每月最後一週的週一保養。房客預約另有限時。",
    "late": "",
    "plan": "兩位大人分工時，先確認預約場次，另一位陪寶寶回房。",
    "fee": "規章列每位每小時 250 元，住房憑卡預約優惠 150 元，確認陪同費。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.ambassador-hotels.com/images/files/hsinchu/announcemen/%E9%A4%A8%E5%85%A7%E6%B2%99%E5%9D%91%E4%BD%BF%E7%94%A8%E8%A6%8F%E7%AF%84/%E6%96%B0%E7%AB%B9%E5%9C%8B%E8%B3%93%E5%A4%A7%E9%A3%AF%E5%BA%9711%E6%A8%93%E5%85%92%E7%AB%A5%E6%B2%99%E5%9D%91%E4%BD%BF%E7%94%A8%E9%9C%80%E7%9F%A5_2026.pdf"
      ],
      [
        "官方資料 2",
        "https://www.ambassador-hotels.com/tc/hsinchu/services/fitness-facilities"
      ]
    ],
    "points": [
      10,
      null,
      null,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "aj",
    "region": "新竹",
    "area": "竹北",
    "name": "新竹安捷國際酒店",
    "title": "想在房內搭帳篷，先確認專案日期",
    "baby": "部分房型可預約嬰兒床。",
    "kid": "AJ 親子主題套房方案列遊戲帳篷和玩具，僅限房內用。",
    "adult": "先確認主題房能否增放嬰兒床。",
    "time": "專案頁列至 12 月 30 日，未標明年分，不能當常態供應。",
    "late": "",
    "plan": "先確認主題套房有供應再訂，普通房別預期附帳篷。",
    "fee": "方案列一份 110 公分以下兒童早餐，另核第二名孩子費用。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.ajhotel.com.tw/?p=3393"
      ],
      [
        "官方資料 2",
        "https://www.ajhotel.com.tw/?page_id=679"
      ]
    ],
    "points": [
      null,
      8,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "royal-hc",
    "region": "新竹",
    "area": "新竹市",
    "name": "新竹老爺酒店",
    "title": "寶寶想睡，大寶能把桌遊借回房",
    "baby": "未確認嬰兒專區，先問嬰兒用品。",
    "kid": "有適合 4 歲以上的外借桌遊，另有小遊戲機及書籍。",
    "adult": "借回房前先檢查零件，讓寶寶接觸不到。",
    "time": "休閒頁列小天地 10:00–21:30，借還時間另問。",
    "late": "",
    "plan": "大寶選一款短局桌遊，寶寶休息時回房輕聲玩。",
    "fee": "向櫃檯詢問押金與歸還方式。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.hotelroyal.com.tw/zh-tw/hsinchu/facility/1339"
      ]
    ],
    "points": [
      20,
      null,
      15,
      8,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "shangshun",
    "region": "苗栗",
    "area": "頭份",
    "name": "尚順君樂飯店",
    "title": "二樓空橋連通室內遊樂園",
    "baby": "未滿 90 公分須一位購票成人陪同，能玩項目有限。",
    "kid": "有旋轉木馬和碰碰車，先逐項核對身高限制。",
    "adult": "嬰兒需有人照看，大寶排隊時先安排另一位大人。",
    "time": "先核對育樂天地當日營業與設施保養。",
    "late": "",
    "plan": "從空橋前往，先排一項符合身高的遊戲，休息後再決定買不買其他票。",
    "fee": "未滿 90 公分有條件免費，住房不直接等於含樂園票。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.ss-plaza.com.tw/%E5%B0%9A%E9%A0%86%E8%82%B2%E6%A8%82%E5%A4%A9%E5%9C%B0/"
      ],
      [
        "官方資料 2",
        "https://www.ss-plaza.com.tw/%E5%B0%9A%E9%A0%86%E8%82%B2%E6%A8%82%E5%A4%A9%E5%9C%B0/%E6%94%B6%E8%B2%BB%E8%B3%87%E8%A8%8A/"
      ]
    ],
    "points": [
      20,
      null,
      null,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "shine",
    "region": "苗栗",
    "area": "苑裡",
    "name": "享沐時光莊園渡假酒店",
    "title": "喜歡看書與看風景的安靜行程",
    "baby": "先問閱讀區能否帶推車。",
    "kid": "飯店列有遊戲及閱讀區、室內觀景台。",
    "adult": "問兩區之間是否有台階或可搭電梯。",
    "time": "閱讀區與觀景台開放時間待詢。",
    "late": "",
    "plan": "先從觀景台找三種顏色，再回閱讀區找同色物品。",
    "fee": "先問遊戲與閱讀區是否隨住宿開放。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.shinemoodresort.com.tw/"
      ]
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "westlake",
    "region": "苗栗",
    "area": "三義",
    "name": "西湖渡假村",
    "title": "生態教室有維護公告，平日先別排滿",
    "baby": "園區移動前先問推車能走的路線。",
    "kid": "叢林生態教室有甲蟲展示和 DIY 課程。",
    "adult": "問手作年齡及抱嬰旁觀規則。",
    "time": "官網提醒教室維護期間平日暫停，訂房前重查。",
    "late": "",
    "plan": "有開放再安排觀察甲蟲，若遇雨且休館就縮短園區行程。",
    "fee": "核對住宿含哪些門票、手作材料是否另付。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.westlake.com.tw/"
      ]
    ],
    "points": [
      10,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "lihpaofullon",
    "region": "台中",
    "area": "后里",
    "name": "麗寶福容大飯店",
    "title": "不進樂園也能用一樓遊戲區",
    "baby": "先問益智遊具是否有適合爬行寶寶的分區。",
    "kid": "一樓兒童遊戲區有益智玩具。",
    "adult": "12 歲以下至少一位父母或監護人陪同。",
    "time": "遊戲區 08:00–22:00。",
    "late": "",
    "plan": "把遊戲區放在回房午睡前，避免為一小段空檔另外買樂園票。",
    "fee": "飯店房客免費使用遊戲區，住宿期間可免費停車。",
    "flags": [],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.fullon-hotels.com.tw/ym/tw/fac-detail/16__5/"
      ]
    ],
    "points": [
      10,
      null,
      null,
      8,
      null,
      null,
      null,
      5
    ]
  },
  {
    "id": "ballet",
    "region": "台中",
    "area": "南屯",
    "name": "台中芭蕾城堡酒店",
    "title": "房裡就能玩，訂前先確認是哪一型",
    "baby": "先問房內地墊及能否把嬰兒與球池分開。",
    "kid": "市府介紹列球池、積木牆、攀岩及溜滑梯，設備因房型而異。",
    "adult": "確認遊具下方動線與嬰兒休息區是否分隔。",
    "time": "房內設施依取得房間後的時間使用。",
    "late": "",
    "plan": "選有靜態和動態遊戲的房型，寶寶午睡時改玩安靜積木。",
    "fee": "要求確認訂單房型對應的遊具，不假設全房型都有。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "臺中市政府旅遊網",
        "https://travel.taichung.gov.tw/zh-tw/shop/consume/5863"
      ]
    ],
    "points": [
      20,
      null,
      15,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "fresh",
    "region": "台中",
    "area": "烏日",
    "name": "清新溫泉飯店",
    "title": "先玩球池，再去閱讀區挑書",
    "baby": "俱樂部有閱讀區，未查到嬰兒專區。",
    "kid": "B 棟二樓兒童俱樂部有球池、繪本與積木。",
    "adult": "供 12 歲以下使用，需家長陪同，最多兩位家長。",
    "time": "08:00–22:00，最後入場 21:30。週一 15:00–16:00 球池清潔。",
    "late": "",
    "plan": "週一下午先讀書，清場結束再進球池。",
    "fee": "住客免費，離場再進權益先問櫃檯。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://freshfields.com.tw/facilities?id=5"
      ]
    ],
    "points": [
      20,
      null,
      10,
      15,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "phoenix",
    "region": "台中",
    "area": "中區",
    "name": "台中鳳凰酒店",
    "title": "星際樂園要另算大人票",
    "baby": "9 個月可免門票，需大人陪同，不代表有爬行區。",
    "kid": "九樓有角色扮演、競賽車道與探索區，先看各項限制。",
    "adult": "親子入場都要穿襪，問能否一位大人同帶兩寶。",
    "time": "09:00–12:00、13:30–21:00。",
    "late": "",
    "plan": "先玩角色扮演，中午離場用餐，確認可否再次入場再排下午。",
    "fee": "限住客加購。中班 350 元，成人每人 100 元，兩大加 5 歲與 9 個月合計 550 元。",
    "flags": [
      "half"
    ],
    "checked": "2026-12-30",
    "sources": [
      [
        "官方資料 1",
        "https://www.hotelphoenix.com.tw/facility-detail/Starland/"
      ]
    ],
    "points": [
      20,
      null,
      null,
      15,
      null,
      null,
      null,
      null
    ]
  }
]
