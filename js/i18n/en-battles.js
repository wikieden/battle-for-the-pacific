/* English · naval battles (battles.js, battles2.js) */
(function () {
  const R = (window.PW_I18N = window.PW_I18N || {});
  const en = (R.en = R.en || {});

  en.labels = Object.assign(en.labels || {}, {
    // Pearl Harbor
    '南云机动部队（6航母）': 'Nagumo Striking Force (6 carriers)', '11/26 出航': '11/26 sails', '12/1 越过日期变更线前': '12/1 nearing date line', '12/3 洋上加油': '12/3 refuels at sea', '12/2 收到开战暗号': '12/2 war signal received',
    '先遣潜艇部队': 'Advance submarine force', '南云机动部队': 'Nagumo Striking Force', '企业号（自威克岛返航）': 'Enterprise (returning from Wake)', '列克星敦号（赴中途岛）': 'Lexington (bound for Midway)',
    '第一波 183架': '1st wave · 183 aircraft', '甲标的（06:37 被沃德号击沉）': 'Midget sub (sunk by Ward 06:37)', '第二波 167架': '2nd wave · 167 aircraft',
    '亚利桑那、俄克拉何马': 'Arizona, Oklahoma', '西弗吉尼亚、加利福尼亚坐沉；内华达搁浅': 'West Virginia, California settle; Nevada beached', '南云机动部队（返航）': 'Nagumo Striking Force (homeward)',
    // Coral Sea
    'MO攻略部队（运输船队）': 'MO Invasion Force (transports)', 'MO机动部队（翔鹤、瑞鹤）': 'MO Striking Force (Shōkaku, Zuikaku)', '第17特混舰队（约克城）': 'TF 17 (Yorktown)', '约克城舰载机': 'Yorktown air group', '菊月': 'Kikuzuki',
    'MO机动部队': 'MO Striking Force', '第17特混舰队（约克城、列克星敦）': 'TF 17 (Yorktown, Lexington)', '运输船队折返': 'Invasion convoy turns back', '5/7 午后折返': '5/7 afternoon, turns back', '克雷斯支援群（封锁若马尔水道）': 'Crace\'s Support Group (Jomard Passage)',
    '翔鹤、瑞鹤机群': 'Shōkaku & Zuikaku aircraft', '93架': '93 aircraft', '西姆斯': 'Sims', '尼奥肖（11日自沉）': 'Neosho (scuttled 11th)', '祥凤': 'Shōhō',
    '69架': '69 aircraft', '75架': '75 aircraft', '翔鹤（中弹3枚）': 'Shōkaku (3 bomb hits)', '约克城（中弹1枚）': 'Yorktown (1 bomb hit)', '列克星敦（爆炸后自沉）': 'Lexington (explodes, scuttled)',
    '翔鹤回国修理': 'Shōkaku home for repairs', '约克城返航': 'Yorktown withdraws',
    // Midway
    '南云机动部队（4航母）': 'Nagumo Striking Force (4 carriers)', '5/27 出航': '5/27 sails', '6/2 进入浓雾': '6/2 into fog', '6/4 04:30': '6/4 04:30', '北方部队（龙骧、隼鹰）': 'Northern Force (Ryūjō, Jun\'yō)', '6/3 空袭荷兰港': '6/3 strikes Dutch Harbor',
    '主力部队（大和）': 'Main Body (Yamato)', '攻略部队（运输船队）': 'Invasion Force (transports)', '第16特混舰队（企业、大黄蜂）': 'TF 16 (Enterprise, Hornet)',
    '友永队 108架': 'Tomonaga · 108 aircraft', '中途岛岸基机群': 'Midway-based aircraft', '南云机动部队（转向东北）': 'Nagumo (turns northeast)', '09:17 北转': '09:17 turns north', '鹦鹉螺号潜艇': 'Submarine Nautilus', '驱逐舰岚（追猎潜艇后归队）': 'Destroyer Arashi (rejoining after sub hunt)',
    '企业、大黄蜂 116架': 'Enterprise & Hornet · 116', '约克城 35架': 'Yorktown · 35', '麦克拉斯基俯冲轰炸机': 'McClusky\'s dive-bombers', '莱斯利 VB-3': 'Leslie\'s VB-3',
    '赤城（次日自沉）': 'Akagi (scuttled next day)', '加贺': 'Kaga', '苍龙': 'Sōryū', '飞龙': 'Hiryū', '飞龙机群': 'Hiryū\'s aircraft', '企业号 24架': 'Enterprise · 24',
    '约克城（弃舰）': 'Yorktown (abandoned)', '飞龙（山口多闻殉舰）': 'Hiryū (Yamaguchi goes down with her)', '日军撤退': 'Japanese withdraw', '第16特混舰队追击': 'TF 16 pursues',
    '三隈（6月6日）': 'Mikuma (June 6)', '哈曼（6月6日）、约克城（6月7日）': 'Hammann (Jun 6), Yorktown (Jun 7)',
    // Savo
    '第八舰队（5重巡、2轻巡、1驱逐）': 'Eighth Fleet (5 CA, 2 CL, 1 DD)', '南群（堪培拉、芝加哥）': 'Southern group (Canberra, Chicago)', '北群（文森斯、昆西、阿斯托利亚）': 'Northern group (Vincennes, Quincy, Astoria)',
    '登陆船队（伦加角）': 'Transports (Lunga Point)', '雷达哨舰（未发现日舰）': 'Radar pickets (miss the Japanese)', '第八舰队': 'Eighth Fleet', '堪培拉（瘫痪）': 'Canberra (crippled)', '芝加哥（中雷）': 'Chicago (torpedoed)',
    '昆西': 'Quincy', '文森斯': 'Vincennes', '阿斯托利亚': 'Astoria', '堪培拉（次晨自沉）': 'Canberra (scuttled at dawn)', '第八舰队（撤回）': 'Eighth Fleet (withdraws)', '加古（8月10日）': 'Kako (Aug 10)',
    // Santa Cruz
    '南云本队（翔鹤、瑞鹤、瑞凤）': 'Nagumo Main Body (Shōkaku, Zuikaku, Zuihō)', '近藤前进部队（隼鹰等）': 'Kondō Advance Force (Jun\'yō etc.)', '第61特混舰队（企业、大黄蜂）': 'TF 61 (Enterprise, Hornet)',
    '第一波 64架': '1st wave · 64', '三批 73架': 'Three groups · 73', '瑞凤（甲板被炸）': 'Zuihō (flight deck bombed)', '大黄蜂（瘫痪）': 'Hornet (crippled)', '翔鹤（重创）': 'Shōkaku (badly damaged)', '筑摩（重创）': 'Chikuma (badly damaged)',
    '企业号（中弹2枚）': 'Enterprise (2 bomb hits)', '波特（驱逐舰）': 'Porter (destroyer)', '企业号南撤': 'Enterprise withdraws south', '隼鹰机群': 'Jun\'yō\'s aircraft', '大黄蜂（夜间被日舰击沉）': 'Hornet (finished off by Japanese destroyers)',
    // Naval Battle of Guadalcanal
    '卡拉汉编队（5巡、8驱）': 'Callaghan (5 cruisers, 8 DD)', '阿部挺身攻击队（比叡、雾岛）': 'Abe\'s Raiding Force (Hiei, Kirishima)', '比叡（舵机损坏）': 'Hiei (steering wrecked)', '亚特兰大（斯科特阵亡）': 'Atlanta (Scott killed)',
    '旧金山（卡拉汉阵亡）': 'San Francisco (Callaghan killed)', '4艘驱逐舰': '4 destroyers', '晓、夕立': 'Akatsuki, Yūdachi', '亨德森机场“仙人掌航空队”': 'Henderson Field "Cactus Air Force"', '比叡（自沉）': 'Hiei (scuttled)', '朱诺（伊-26）': 'Juneau (I-26)',
    '田中运输船队（11艘）': 'Tanaka\'s convoy (11 ships)', '威利斯·李编队（华盛顿、南达科他）': 'Willis Lee (Washington, South Dakota)', '亨德森机场': 'Henderson Field', '企业号机群': 'Enterprise air group', '7艘运输船': '7 transports', '衣笠': 'Kinugasa',
    '近藤舰队（雾岛等）': 'Kondō (Kirishima etc.)', '李编队': 'Lee\'s force', '剩余4艘运输船': 'Last 4 transports', '南达科他（中弹26发）': 'South Dakota (26 hits)', '雾岛': 'Kirishima', '沃克、普雷斯顿、本哈姆': 'Walke, Preston, Benham', '冲滩运输船（被炸毁）': 'Beached transports (destroyed)',
    // Philippine Sea
    '小泽机动舰队（甲、乙部队）': 'Ozawa\'s Mobile Fleet (Forces A & B)', '6/13 塔威塔威出发': '6/13 leaves Tawi-Tawi', '6/14 吉马拉斯加油': '6/14 refuels at Guimaras', '6/15 傍晚 圣贝纳迪诺海峡': '6/15 evening, San Bernardino Strait', '6/19 晨': '6/19 morning',
    '前卫（栗田，3轻航母）': 'Van Force (Kurita, 3 light carriers)', '浑作战部队（大和、武藏，自巴占赶来会合）': 'KON force (Yamato, Musashi, from Batjan)', '6/13 巴占': '6/13 Batjan', '6/16 会合': '6/16 joins',
    '第58特混舰队（15航母）': 'TF 58 (15 carriers)', '四波攻击 约370架': 'Four raids · ~370', '压制关岛机场': 'Suppress Guam airfields', '大青花鱼号潜艇': 'Submarine Albacore', '棘鳍号潜艇': 'Submarine Cavalla', '大凤': 'Taihō', '翔鹤': 'Shōkaku',
    '小泽舰队（撤退）': 'Ozawa (withdrawing)', '第58特混舰队西进': 'TF 58 heads west', '216架（超远程）': '216 aircraft (extreme range)', '飞鹰': 'Hiyō', '瑞鹤、千代田受伤': 'Zuikaku, Chiyoda damaged', '小泽舰队残部': 'Ozawa\'s remnants',
    // Leyte Gulf
    '栗田中央舰队（大和、武藏等）': 'Kurita Center Force (Yamato, Musashi…)', '西村舰队（山城、扶桑）': 'Nishimura (Yamashiro, Fusō)', '小泽诱饵舰队（4航母）': 'Ozawa decoy force (4 carriers)', '海鲂、鲦鱼（潜艇）': 'Darter, Dace (submarines)',
    '第三舰队（哈尔西）': 'Third Fleet (Halsey)', '第七舰队（金凯德）': 'Seventh Fleet (Kinkaid)', '爱宕（栗田旗舰）': 'Atago (Kurita\'s flagship)', '摩耶': 'Maya', '高雄': 'Takao',
    '栗田中央舰队': 'Kurita Center Force', '小泽诱饵舰队': 'Ozawa decoy force', '哈尔西率第38特混舰队北上': 'Halsey takes TF 38 north', '5批 约260架次': '5 strikes · ~260 sorties', '陆基飞机': 'Land-based aircraft', '武藏': 'Musashi', '普林斯顿': 'Princeton',
    '西村舰队': 'Nishimura', '志摩舰队（折返）': 'Shima (turns back)', '10/21 马公': '10/21 Mako', '科隆湾': 'Coron Bay', '04:25 掉头': '04:25 reverses', '鱼雷艇与驱逐舰伏击线': 'PT boat & destroyer gauntlet', '奥尔登多夫战列线': 'Oldendorf\'s battle line',
    '扶桑': 'Fusō', '山城（西村阵亡）': 'Yamashiro (Nishimura killed)', '00:35 驶出海峡': '00:35 exits strait', '06:45 遭遇塔菲3': '06:45 meets Taffy 3', '塔菲3（6艘护航航母）': 'Taffy 3 (6 escort carriers)', '09:11 日舰转向': '09:11 Japanese turn away',
    '塔菲2': 'Taffy 2', '塔菲1': 'Taffy 1', '敷岛队（神风）': 'Shikishima unit (kamikaze)', '甘比尔湾': 'Gambier Bay', '约翰斯顿、霍埃尔、罗伯茨': 'Johnston, Hoel, Roberts', '鸟海、筑摩、铃谷': 'Chōkai, Chikuma, Suzuya', '圣洛（神风）': 'St. Lo (kamikaze)',
    '第34特混舰队（回援）': 'TF 34 (sent back south)', '6波 527架次': '6 strikes · 527 sorties', '瑞鹤': 'Zuikaku', '瑞凤': 'Zuihō', '千岁': 'Chitose', '千代田': 'Chiyoda', '栗田中央舰队（撤回）': 'Kurita (retiring)',
    // Ten-Go
    '第二舰队（大和、矢矧、8驱逐）': 'Second Fleet (Yamato, Yahagi, 8 DD)', '第58特混舰队': 'TF 58', '第二舰队': 'Second Fleet', '约386架 三个攻击波': '~386 aircraft in three waves', '大和': 'Yamato',
    '大和（左舷中雷约10枚）': 'Yamato (~10 torpedoes to port)', '矢矧': 'Yahagi', '滨风、朝霜、霞、矶风': 'Hamakaze, Asashimo, Kasumi, Isokaze', '原定航线（未能抵达）': 'Intended course (never reached)', '大和（爆炸沉没）': 'Yamato (explodes and sinks)',
    // Eastern Solomons
    '南云机动部队（翔鹤、瑞鹤）': 'Nagumo Striking Force (Shōkaku, Zuikaku)', '8/21 出航': '8/21 sails', '田中增援船队': 'Tanaka\'s reinforcement convoy', '8/23 北转避让': '8/23 turns north', '第61特混舰队': 'TF 61', '黄蜂号南下加油': 'Wasp detached south to refuel',
    '支队（龙骧）': 'Detached Force (Ryūjō)', '12:20 放飞': '12:20 launches', '龙骧机群': 'Ryūjō\'s aircraft', '萨拉托加 38架': 'Saratoga · 38', '龙骧': 'Ryūjō', '第一波 27架俯冲轰炸机': '1st wave · 27 dive-bombers', '企业号侦察轰炸机': 'Enterprise scout bombers',
    '企业号（中弹3枚）': 'Enterprise (3 bomb hits)', '千岁': 'Chitose', '8/25 遭空袭': '8/25 bombed', '撤回肖特兰': 'Back to the Shortlands', '南云机动部队北撤': 'Nagumo withdraws north', '亨德森机场 SBD': 'Henderson SBDs', 'B-17': 'B-17s', '神通': 'Jintsū', '金龙丸': 'Kinryū Maru', '睦月': 'Mutsuki',
    // Cape Esperance
    '第64特混舰队': 'TF 64', '22:30 抵达': '22:30 on station', '五藤炮击队': 'Gotō\'s Bombardment Group', '22:00': '22:00', '城岛增援队': 'Jōjima\'s Reinforcement Group', '22:00 卸载': '22:00 unloading', '第64特混舰队（掉头）': 'TF 64 (countermarch)', '23:45': '23:45',
    '雷达火控齐射': 'Radar-directed salvos', '青叶（五藤重伤）': 'Aoba (Gotō mortally wounded)', '古鹰': 'Furutaka', '吹雪': 'Fubuki', '邓肯（次日沉没）': 'Duncan (sank next day)', '日舰撤退': 'Japanese retire',
    '博伊西（重创）': 'Boise (badly damaged)', '丛云、夏云（12日被炸沉）': 'Murakumo, Natsugumo (bombed on 12th)',
    // Tassafaronga
    '第67特混舰队': 'TF 67', '23:06': '23:06', '田中驱逐舰队（8艘）': 'Tanaka\'s destroyers (8)', '田中驱逐舰队（转向）': 'Tanaka\'s destroyers (turning)', '巡洋舰齐射': 'Cruiser salvos', '约44枚鱼雷': '~44 torpedoes', '高波': 'Takanami',
    '明尼阿波利斯、新奥尔良（舰艏断裂）': 'Minneapolis, New Orleans (bows blown off)', '彭萨科拉': 'Pensacola', '北安普顿': 'Northampton', '伤舰驶往图拉吉': 'Damaged ships limp to Tulagi',
    // Bismarck Sea
    '木村护航船队（16艘）': 'Kimura\'s convoy (16 ships)', '2/28 出发': '2/28 departs', '3/1 被发现': '3/1 sighted', '船队': 'Convoy', '旭盛丸': 'Kyokusei Maru', 'B-25 跳弹轰炸': 'B-25 skip bombing', '澳军英俊战士': 'RAAF Beaufighters',
    '白雪、荒潮、朝潮、时津风': 'Shirayuki, Arashio, Asashio, Tokitsukaze', '残余驱逐舰撤回': 'Surviving destroyers withdraw',
    // Komandorski
    '细萱舰队（2重巡、2轻巡）': 'Hosogaya (2 CA, 2 CL)', '3/22 幌筵出发': '3/22 leaves Paramushiro', '08:40': '08:40', '麦克莫里斯编队': 'McMorris\'s group', '运输船北避': 'Transports flee north', '美舰西南撤退': 'US ships retire southwest', '日舰追击': 'Japanese pursue',
    '那智、摩耶主炮': 'Nachi & Maya main guns', '盐湖城主炮': 'Salt Lake City main guns', '那智（舰桥中弹）': 'Nachi (bridge hit)', '驱逐舰鱼雷冲锋': 'Destroyer torpedo attack', '盐湖城（一度停车）': 'Salt Lake City (dead in the water)',
    '日舰撤回幌筵': 'Japanese return to Paramushiro', '美舰撤往荷兰港方向': 'US ships head for Dutch Harbor',
    // Truk
    '联合舰队主力撤往帕劳': 'Combined Fleet leaves for Palau', '武藏回横须贺': 'Musashi to Yokosuka', '第58特混舰队（自马朱罗）': 'TF 58 (from Majuro)', '2/12 出航': '2/12 sails', '2/17 黎明': '2/17 dawn', '72架地狱猫': '72 Hellcats', '轰炸机群': 'Bomber waves',
    '约250架飞机被毁': '~250 aircraft destroyed', '约32艘运输船、油船': '~32 transports & tankers', '斯普鲁恩斯战列舰编队': 'Spruance\'s battleship group', '香取、舞风': 'Katori, Maikaze', '那珂': 'Naka', '阿贺野（2月16日，鳐鱼号）': 'Agano (Feb 16, USS Skate)',
    '第58特混舰队撤离': 'TF 58 retires', '夜间鱼雷机': 'Night torpedo bombers', '无畏号（舰尾中雷）': 'Intrepid (torpedoed aft)',
    // Iwo Jima
    '2/10 乌利西': '2/10 Ulithi', '2/16 东京外海': '2/16 off Tokyo', '火力支援群（6艘战列舰）': 'Gunfire support (6 battleships)', '2/16 炮击开始': '2/16 bombardment begins', '空袭东京 约1,000架次': 'Strikes on Tokyo · ~1,000 sorties', 'LCI(G)炮艇12艘受创': '12 LCI(G) gunboats hit',
    '第5陆战师': '5th Marine Div.', '09:02 登陆': '09:02 lands', '第4陆战师': '4th Marine Div.', '第28陆战团横断': '28th Marines cut across', '10:35 抵达西岸': '10:35 reach west coast', '折钵山炮火': 'Fire from Suribachi', '北部高地炮火': 'Fire from northern heights',
    '滩头：火山灰与交叉火力': 'Beach: volcanic ash & crossfire', '第二御盾特攻队 32架': '2nd Mitate unit · 32 aircraft', '萨拉托加': 'Saratoga', '俾斯麦海（护航航母）': 'Bismarck Sea (escort carrier)', '第28陆战团': '28th Marines', '10:20 登顶': '10:20 summit',
    '折钵山升旗': 'Flag on Suribachi', '第3、4、5陆战师北进': '3rd, 4th, 5th Marine Divs. push north', '3月4日 首架B-29迫降': 'Mar 4 · first B-29 emergency landing', '3月26日 最后夜袭': 'Mar 26 · last night attack',
    '硫磺岛': 'Iwo Jima', '折钵山': 'Mt. Suribachi', '1号机场（千鸟）': 'Airfield No. 1', '2号机场（元山）': 'Airfield No. 2 (Motoyama)', '东海岸登陆滩': 'Southeast landing beaches',
    // Okinawa
    '登陆船队（特纳）': 'Invasion fleet (Turner)', '3/21 乌利西': '3/21 Ulithi', '4/1 登陆': '4/1 lands', '英国太平洋舰队': 'British Pacific Fleet', '压制先岛机场': 'Suppress Sakishima airfields', '庆良间（3月26日）': 'Kerama (Mar 26)',
    '雷达哨舰警戒圈': 'Radar picket ring', '鹿屋 特攻队': 'Kanoya kamikazes', '知览 特攻队': 'Chiran kamikazes', '布什、科尔洪（1号哨位）': 'Bush, Colhoun (Station 1)', '大和（4月7日）': 'Yamato (Apr 7)', '22架攻击': '22 attackers',
    '拉菲（中6架特攻仍未沉没）': 'Laffey (6 kamikaze hits, stays afloat)', '特攻机': 'Kamikazes', '邦克山（346人死亡）': 'Bunker Hill (346 killed)', '企业号（5月14日）': 'Enterprise (May 14)', '首里（5月29日攻占）': 'Shuri (taken May 29)', '摩文仁（牛岛自尽）': 'Mabuni (Ushijima\'s suicide)'
  });

  en.battles = {
    pearl: {
      result: 'Japanese tactical victory; America enters the war', tag: 'US: 8 battleships hit (4 sunk) | Japan: 29 aircraft',
      summary: 'To secure its southern advance by knocking out the US Pacific Fleet in advance, Japan sent six carriers on a long-range raid on Hawaii. The surprise was a tactical triumph, but the US carriers, fuel farms and dockyards survived — and the attack without a declaration of war united America.',
      meaning: 'Battleships proved helpless against aircraft and the carrier took centre stage. Yamamoto himself admitted the raid could buy Japan only "six months to a year".',
      cmd: ['Kimmel (Pacific Fleet), Short (Hawaiian Department)', 'Yamamoto Isoroku (planner), Nagumo Chūichi (Striking Force)'],
      force: ['8 battleships plus cruisers and destroyers in harbour; ~390 aircraft (no carriers in port)', '6 carriers, 2 battleships, 2 heavy cruisers, 1 light cruiser, 9 destroyers; 353 strike aircraft'],
      loss: ['4 battleships sunk (Arizona and Oklahoma total losses), 4 more damaged; 188 aircraft; 2,403 killed', '29 aircraft, 5 midget submarines; 64 killed'],
      oob: {
        us: [['Battleship Row (east of Ford Island)', 'Arizona✝, Oklahoma✝, West Virginia (sunk, raised), California (sunk, raised), Nevada (beached), Tennessee, Maryland, Pennsylvania (in drydock)'], ['Not in harbour', 'Carriers Enterprise (returning), Lexington (to Midway), Saratoga (US West Coast)'], ['Harbour patrol', 'Destroyer Ward (sank a midget submarine)']],
        jp: [['1st Carrier Division', 'Akagi, Kaga'], ['2nd Carrier Division', 'Sōryū, Hiryū'], ['5th Carrier Division', 'Shōkaku, Zuikaku'], ['Support & screen', 'Battleships Hiei, Kirishima; heavy cruisers Tone, Chikuma; light cruiser Abukuma; 9 destroyers; 3 submarines and 8 tankers'], ['Advance Force', 'About 25 I-boats, five carrying Type A midget submarines✝']]
      },
      phases: [
        ['Secret departure from Hitokappu Bay', 'The Striking Force left Hitokappu Bay on Etorofu in the Kurils by the rough, little-travelled northern route, under total radio silence, refuelling at sea in heavy swells. On 2 December it received the signal "Climb Mount Niitaka 1208" confirming the date. Some 25 I-boats had gone ahead to Hawaii, five of them carrying two-man midget submarines.'],
        ['First wave launches', 'About 230 miles north of Oahu, Fuchida Mitsuo led 183 aircraft aloft. At 06:37 the destroyer Ward sank a midget sub off the harbour — America\'s first shot of the Pacific War — but the report was not acted on. At 07:02 the Opana radar station saw a huge formation and it was taken for expected B-17s.'],
        ['"Tora! Tora! Tora!"', 'At 07:53 Fuchida signalled that surprise was achieved. Torpedo bombers with modified shallow-water torpedoes hit Battleship Row; an armour-piercing bomb detonated Arizona\'s magazine, killing 1,177, and Oklahoma capsized. At 08:54 a second wave of 167 aircraft followed.'],
        ['No third wave', 'Uncertain where the US carriers were, Nagumo declined a third strike on the fuel tanks and dockyards and turned north. That decision let Pearl Harbor recover quickly as the base for the American counter-offensive.']
      ]
    },
    coralsea: {
      result: 'Japanese tactical edge; Allied strategic victory', tag: 'US lost Lexington | Japan lost Shōhō; Port Moresby landing called off',
      summary: 'Operation MO aimed to take Port Moresby on New Guinea\'s south coast by sea and cut the US–Australia lifeline. Forewarned by codebreaking, the Americans sent two carriers to meet it; the fleets fought at a hundred miles\' range entirely with aircraft.',
      meaning: 'The first carrier battle in which the ships never saw each other. Japan\'s expansion was checked for the first time; Shōkaku\'s damage and Zuikaku\'s air-group losses kept both out of Midway a month later.',
      cmd: ['Fletcher (TF 17), Fitch', 'Inoue Shigeyoshi (Fourth Fleet), Takagi Takeo, Hara Chūichi'],
      force: ['2 carriers (Lexington, Yorktown), 9 cruisers, 13 destroyers; ~128 carrier aircraft', '2 fleet carriers (Shōkaku, Zuikaku), 1 light carrier (Shōhō), 9 cruisers, 15 destroyers; ~139 carrier aircraft'],
      loss: ['Carrier Lexington, destroyer Sims and oiler Neosho sunk; Yorktown damaged; 66 aircraft; 656 killed', 'Light carrier Shōhō, destroyer Kikuzuki and small craft sunk; Shōkaku badly damaged; 92 aircraft; 966 killed'],
      oob: {
        us: [['TF 17 (Fletcher)', 'Yorktown; heavy cruisers Astoria, Chester, Portland; destroyers incl. Sims✝'], ['TG 11 (Fitch)', 'Lexington✝; heavy cruisers Minneapolis, New Orleans; 5 destroyers'], ['Support Group (RAdm Crace, RN)', 'Heavy cruisers Australia, Chicago, light cruiser Hobart; 2 destroyers'], ['Fueling Group', 'Oiler Neosho✝']],
        jp: [['MO Striking Force (Takagi, Hara)', 'Shōkaku, Zuikaku; heavy cruisers Myōkō, Haguro; 6 destroyers'], ['MO Main Force (Gotō Aritomo)', 'Light carrier Shōhō✝; heavy cruisers Aoba, Kinugasa, Furutaka, Kako'], ['MO Invasion Force', '11 transports with the South Seas Detachment; light cruiser Yūbari and destroyers'], ['Tulagi Invasion Force', 'Destroyer Kikuzuki✝ and others']]
      },
      phases: [
        ['Strike on Tulagi', 'Japan occupied Tulagi in the Solomons on 3 May. Next day Yorktown\'s aircraft surprised the ships in harbour and sank the destroyer Kikuzuki. Meanwhile the MO Striking Force was rounding the eastern Solomons to enter the Coral Sea from behind.'],
        ['Mistaken identities', 'Both sides hunted for the other\'s carriers. A Japanese scout reported the oiler Neosho as a carrier; Shōkaku and Zuikaku threw everything at it and sank the destroyer Sims. The Americans in turn stumbled on the light carrier Shōhō — "Scratch one flattop!" — the first Japanese carrier sunk by the US. The invasion convoy turned back. Fletcher sent Crace\'s cruisers west to block the Jomard Passage; heavily bombed, they came through untouched.'],
        ['Carrier duel', 'At dawn both sides found each other almost at once; the strike groups passed in the air. Three US bombs left Shōkaku unable to operate aircraft; the Japanese put two torpedoes into Lexington and a bomb into Yorktown. In the afternoon gasoline vapour set off a chain of explosions in Lexington and she was scuttled.'],
        ['Both sides withdraw', 'Inoue postponed the Port Moresby landing for lack of air cover. Yorktown limped back to Pearl Harbor, where dockyard workers patched her in 72 hours — just in time for Midway.']
      ]
    },
    midway: {
      result: 'Decisive US victory; turning point of the Pacific War', tag: 'Japan lost 4 fleet carriers | US lost Yorktown',
      summary: 'After the Doolittle Raid, Yamamoto resolved to take Midway and draw out the US carriers for destruction. Rochefort\'s codebreakers confirmed the target with a fake "AF is short of water" message, and Nimitz hid his only three carriers at "Point Luck" northeast of Midway.',
      meaning: 'In one day Japan lost four fleet carriers and many veteran airmen, and with them the strategic initiative at sea. With intelligence, boldness and luck, a weaker US force turned the Pacific war around.',
      cmd: ['Nimitz (overall), Fletcher (TF 17), Spruance (TF 16)', 'Yamamoto Isoroku (Combined Fleet), Nagumo Chūichi (First Striking Force)'],
      force: ['3 carriers (Enterprise, Hornet, Yorktown), 8 cruisers, 15 destroyers; 233 carrier aircraft plus ~127 on Midway', 'Striking Force: 4 carriers (Akagi, Kaga, Sōryū, Hiryū), 2 battleships; 248 carrier aircraft; 7 more battleships incl. Yamato astern'],
      loss: ['Carrier Yorktown and destroyer Hammann sunk; ~150 aircraft; 307 killed', '4 carriers and heavy cruiser Mikuma sunk; 248 aircraft; ~3,057 killed (incl. many skilled aircrew and mechanics)'],
      oob: {
        us: [['TF 16 (Spruance)', 'Enterprise, Hornet; 5 heavy cruisers, 1 light cruiser, 9 destroyers'], ['TF 17 (Fletcher)', 'Yorktown✝; heavy cruisers Astoria, Portland; 6 destroyers incl. Hammann✝'], ['Midway air', 'PBY, B-17, B-26, TBF, SB2U, SBD, F2A — about 127 aircraft'], ['Submarines', '19 boats incl. Nautilus']],
        jp: [['First Striking Force (Nagumo)', 'Akagi✝, Kaga✝, Sōryū✝, Hiryū✝; battleships Haruna, Kirishima; heavy cruisers Tone, Chikuma; 12 destroyers'], ['Main Body (Yamamoto)', '7 battleships incl. Yamato, Nagato, Mutsu; light carrier Hōshō'], ['Invasion Force (Kondō)', 'Battleships Kongō, Hiei; light carrier Zuihō; heavy cruisers Mikuma✝, Mogami etc.; 12 transports'], ['Northern Force (Hosogaya)', 'Light carriers Ryūjō, Jun\'yō — diversion to the Aleutians']]
      },
      phases: [
        ['Forces in position', 'Nagumo\'s carriers closed on Midway from the northwest under cover of fog; Yamato and the Main Body trailed hundreds of miles astern. The Northern Force struck Dutch Harbor in the Aleutians as a diversion, but Nimitz was not fooled. TF 16 and TF 17 had met at "Point Luck" on 2 June. On 3 June a PBY spotted the invasion transports to the southwest.'],
        ['Strike on Midway', 'Tomonaga Jōichi led 108 aircraft against Midway but failed to knock out the runways and radioed "a second attack is needed". Midway\'s assorted aircraft attacked the carriers in relays, were nearly wiped out and scored no hits. Nagumo ordered his reserve rearmed with land bombs — just as Tone\'s No. 4 scout belatedly reported US ships.'],
        ['US carriers launch', 'Spruance caught the Japanese recovering and refuelling and launched everything early. The squadrons lost touch and arrived piecemeal: all 15 planes of Torpedo 8 were shot down and only George Gay survived. But the torpedo attacks pulled the Zeros down to sea level. The submarine Nautilus also penetrated the screen; the destroyer Arashi stayed behind to hunt her — and her wake as she raced to rejoin became McClusky\'s signpost.'],
        ['Five fateful minutes', 'Following Arashi\'s wake, Enterprise\'s McClusky found the carriers and dived almost simultaneously with Leslie\'s squadron from Yorktown. Hangars full of fuelled, armed aircraft turned Akagi, Kaga and Sōryū into blazing wrecks within five or six minutes.'],
        ['Hiryū strikes back', 'The surviving Hiryū under Yamaguchi Tamon launched twice, hitting Yorktown with three bombs and two torpedoes; she was abandoned. At 17:00 Enterprise\'s dive-bombers found Hiryū and hit her four times. She was scuttled next morning; Yamaguchi and Captain Kaku Tomeo went down with her.'],
        ['Yamamoto withdraws', 'Yamamoto cancelled the Midway operation. Spruance pulled east at night to avoid a battleship night action, then pursued and sank the heavy cruiser Mikuma. On 6 June I-168 torpedoed the crippled Yorktown under tow; the destroyer Hammann alongside sank at once, and Yorktown finally rolled over and sank early on 7 June.']
      ]
    },
    savo: {
      result: 'Decisive Japanese victory — but the transports were spared', tag: 'Allies lost 4 heavy cruisers | Japan lost no ships in the battle',
      summary: 'Two days after the Guadalcanal landing, Mikawa Gun\'ichi led a cruiser force from Rabaul down "the Slot" for a night attack. Allied sighting reports were delayed, the radar pickets missed him, and the screen commander Crutchley had just left for a conference.',
      meaning: 'One of the worst defeats in US Navy history, displaying Japanese night-fighting skill and the Type 93 oxygen torpedo. But fearing daylight air attack, Mikawa withdrew without touching the unprotected transports, and the landing force survived.',
      cmd: ['Crutchley (RN, screen), Turner (amphibious force)', 'Mikawa Gun\'ichi (Eighth Fleet)'],
      force: ['6 heavy cruisers, 2 light cruisers, 15 destroyers (southern and northern groups and radar pickets)', '5 heavy cruisers, 2 light cruisers, 1 destroyer'],
      loss: ['Heavy cruisers Quincy, Vincennes, Astoria and HMAS Canberra sunk; 1,077 killed', '3 cruisers lightly damaged; heavy cruiser Kako sunk by a submarine on the way home; ~130 killed'],
      oob: {
        us: [['Southern group (Crutchley, absent)', 'Heavy cruisers Australia (detached), Canberra✝, Chicago; destroyers Patterson, Bagley'], ['Northern group (Riefkohl)', 'Heavy cruisers Vincennes✝, Quincy✝, Astoria✝; destroyers Helm, Wilson'], ['Radar pickets', 'Destroyers Blue, Ralph Talbot'], ['Eastern group (Scott)', 'Light cruisers San Juan, Hobart (not engaged)']],
        jp: [['Eighth Fleet (Mikawa)', 'Heavy cruisers Chōkai (flag), Aoba, Kako✝, Kinugasa, Furutaka; light cruisers Tenryū, Yūbari; destroyer Yūnagi']]
      },
      phases: [
        ['Mikawa heads south', 'Mikawa left Rabaul on the afternoon of the 7th. On the morning of the 8th an Australian Hudson spotted him but misreported the force as including seaplane tenders, and the report was delayed for hours. The same day Fletcher withdrew his carriers, citing fuel.'],
        ['Surprise on the southern group', 'The Japanese slipped in between Savo and Guadalcanal while floatplanes dropped flares. Canberra took over 20 shells in two minutes and lost power; Chicago was torpedoed in the bow and steamed west without raising the alarm.'],
        ['Around the island, the northern group destroyed', 'The Japanese turned to circle Savo counter-clockwise and caught the northern group\'s three heavy cruisers in their searchlights. Unready, the US ships burned under crossfire; Quincy and Vincennes sank within half an hour, Astoria at noon, Canberra was scuttled at dawn.'],
        ['Withdrawal', 'Fearing carrier aircraft at daybreak, Mikawa left without attacking the transports. On the way home the heavy cruiser Kako was sunk off New Ireland on the 10th by the submarine S-44. The Allied transports left that afternoon, leaving the Marines short of supplies.']
      ]
    },
    santacruz: {
      result: 'Japanese tactical victory; US held Guadalcanal', tag: 'US lost Hornet | Japan lost 99 aircraft and many veteran aircrew',
      summary: 'The Japanese army planned a great assault on Henderson Field for late October, and the Combined Fleet sent four carriers to cruise north of Guadalcanal in support. Halsey, newly in command, signalled: "Attack — repeat — attack!"',
      meaning: 'For a time Enterprise was the only operational US carrier in the Pacific, and her crew put up a sign: "Enterprise vs Japan". But Japan could not replace its lost veteran aviators, and its carrier air arm was long unable to mount a major offensive.',
      cmd: ['Halsey (South Pacific), Kinkaid (TF 61)', 'Kondō Nobutake (Advance Force), Nagumo Chūichi (Striking Force)'],
      force: ['2 carriers (Enterprise, Hornet), 1 battleship, 6 cruisers, 14 destroyers; 136 carrier aircraft', '4 carriers (Shōkaku, Zuikaku, Zuihō, Jun\'yō), 4 battleships, 10 cruisers, 22 destroyers; 199 carrier aircraft'],
      loss: ['Carrier Hornet and destroyer Porter sunk; Enterprise and others damaged; 81 aircraft; 266 killed', 'Shōkaku, Zuihō and Chikuma badly damaged; 99 aircraft; ~400–500 killed incl. 148 aircrew'],
      oob: {
        us: [['TF 16 (Kinkaid)', 'Enterprise; battleship South Dakota; heavy cruiser Portland, light cruiser San Juan; 8 destroyers (Porter✝)'], ['TF 17 (Murray)', 'Hornet✝; heavy cruisers Northampton, Pensacola; light cruisers San Diego, Juneau; 6 destroyers']],
        jp: [['Striking Force Main Body (Nagumo)', 'Shōkaku, Zuikaku, Zuihō; heavy cruiser Kumano; 8 destroyers'], ['Vanguard (Abe)', 'Battleships Hiei, Kirishima; heavy cruisers Tone, Chikuma, Suzuya'], ['Advance Force (Kondō)', 'Jun\'yō; battleships Kongō, Haruna; heavy cruisers Atago, Takao, Myōkō, Maya']]
      },
      phases: [
        ['Closing in', 'The Japanese army\'s assault on Henderson Field failed. Two Japanese fleets waited north of the Santa Cruz Islands; TF 61 swung north around the islands to search for them.'],
        ['Strikes pass in mid-air', 'Two Enterprise scout bombers struck first, hitting Zuihō\'s flight deck. Both sides launched almost simultaneously, and the strike groups even clashed en route.'],
        ['Mutual damage', 'Japanese aircraft hit Hornet with bombs and torpedoes and a damaged bomber crashed into her; she went dead in the water. Minutes later US dive-bombers hit Shōkaku with at least four bombs, putting her out for nine months. A second Japanese wave then damaged Enterprise.'],
        ['Hornet lost', 'Jun\'yō\'s aircraft hit the Hornet under tow again; she was abandoned but would not sink. Kinkaid withdrew south with Enterprise, and that night Japanese destroyers finished off the carrier that had launched Doolittle.']
      ]
    },
    guadalcanal: {
      result: 'Decisive US victory; the fight for Guadalcanal is settled', tag: 'Japan lost 2 battleships, 7 transports | US lost 2 cruisers, 7 destroyers',
      summary: 'Japan planned to shell Henderson Field with battleships by night and push a large convoy into Guadalcanal. The US intercepted three times — with cruisers, new battleships and land-based aircraft — in two nights of close-range melee in Ironbottom Sound.',
      meaning: 'Japan could never again reinforce Guadalcanal in strength and decided at the end of December to withdraw. It was one of only two battleship-versus-battleship actions of the Pacific War.',
      cmd: ['Halsey, Callaghan (killed), Scott (killed), Willis Lee', 'Yamamoto Isoroku, Kondō Nobutake, Abe Hiroaki, Tanaka Raizō'],
      force: ['First night: 5 cruisers, 8 destroyers; second night: 2 new battleships (Washington, South Dakota), 4 destroyers; Henderson Field and Enterprise aircraft', 'Battleships Hiei and Kirishima with a dozen-plus cruisers and destroyers; Tanaka escorting 11 transports with ~7,000 men'],
      loss: ['2 light cruisers and 7 destroyers sunk; 36 aircraft; ~1,700 killed', 'Battleships Hiei and Kirishima, heavy cruiser Kinugasa, 3 destroyers and 7 transports sunk; 64 aircraft; ~1,900 killed'],
      oob: {
        us: [['TG 67.4 (Callaghan)', 'Heavy cruisers San Francisco, Portland; light cruisers Atlanta✝, Juneau✝, Helena; 8 destroyers incl. Cushing✝, Laffey✝, Barton✝, Monssen✝'], ['TF 64 (Lee)', 'Battleships Washington, South Dakota; destroyers Walke✝, Benham✝, Preston✝, Gwin'], ['Air', 'Henderson Field "Cactus Air Force"; Enterprise air group']],
        jp: [['Raiding Force (Abe)', 'Battleships Hiei✝, Kirishima; light cruiser Nagara; destroyers Akatsuki✝, Yūdachi✝ and others'], ['Second-night bombardment (Kondō)', 'Kirishima✝; heavy cruisers Atago, Takao; destroyer Ayanami✝ and others'], ['Reinforcement convoy (Tanaka)', '11 transports (7 bombed and sunk✝, 4 beached✝); 11 destroyers'], ['Outer South Seas Force (Mikawa)', 'Heavy cruisers Chōkai, Kinugasa✝, Maya and others']]
      },
      phases: [
        ['First night: melee in the dark', 'Callaghan\'s cruisers ran head-on into Abe\'s bombardment force; the columns intermingled and fired at point-blank range. Hiei took over 80 hits and lost her steering; Admirals Callaghan and Scott were killed and Atlanta and others sank. The bombardment of Henderson Field was called off.'],
        ['Hiei sinks; Juneau lost', 'Unable to manoeuvre north of Savo, Hiei was attacked again and again by aircraft from Henderson Field and Enterprise and scuttled at dusk — Japan\'s first battleship loss of the war. The damaged light cruiser Juneau, retiring, was sunk by I-26; the five Sullivan brothers died aboard.'],
        ['Slaughter of the convoy', 'Tanaka\'s 11 transports came down the Slot in daylight; aircraft from Henderson Field and Enterprise struck in relays and sank seven. The heavy cruiser Kinugasa also went down. Tanaka pressed on with the remaining four.'],
        ['Second night: battleship duel', 'Kondō returned with Kirishima. South Dakota suffered an electrical failure and took over 20 hits; Washington, firing by radar at about 7,600 m, hit Kirishima with nine 16-inch shells and wrecked her. Before dawn the last four transports beached at Tassafaronga and were soon destroyed.']
      ]
    },
    philsea: {
      result: 'Decisive US victory; Japan\'s carrier air arm destroyed', tag: 'Japan lost 3 carriers and ~600 aircraft | US lost 123 aircraft',
      summary: 'When the Americans landed on Saipan on 15 June 1944, Japan launched Operation A-Go, concentrating nearly all its carriers for a decisive battle. Ozawa used the longer range of his aircraft to strike first from beyond the US reach.',
      meaning: 'Poorly trained Japanese aviators were massacred by radar-directed Hellcats, proximity-fused flak and the US screen — "the Great Marianas Turkey Shoot". Afterwards Japan\'s carriers could serve only as decoys.',
      cmd: ['Spruance (Fifth Fleet), Mitscher (TF 58)', 'Toyoda Soemu (Combined Fleet), Ozawa Jisaburō (First Mobile Fleet)'],
      force: ['15 carriers (7 fleet, 8 light), 7 battleships, 21 cruisers, 69 destroyers; ~900 carrier aircraft', '9 carriers (5 fleet, 4 light), 5 battleships, 13 cruisers, 28 destroyers; ~450 carrier aircraft plus land-based aircraft on Guam and elsewhere'],
      loss: ['No ships sunk (South Dakota and others damaged); 123 aircraft (~80 lost in night landings); 109 killed', 'Carriers Taihō, Shōkaku and Hiyō sunk; ~550–645 aircraft; ~3,000 killed'],
      oob: {
        us: [['TG 58.1 (Clark)', 'Hornet (II), Yorktown (II), Belleau Wood, Bataan'], ['TG 58.2 (Montgomery)', 'Bunker Hill, Wasp (II), Monterey, Cabot'], ['TG 58.3 (Reeves)', 'Enterprise, Lexington (II, Mitscher\'s flag), San Jacinto, Princeton'], ['TG 58.4 (Harrill)', 'Essex, Langley, Cowpens'], ['TG 58.7 (Lee)', '7 fast battleships'], ['Submarines', 'Albacore, Cavalla, Flying Fish and others']],
        jp: [['Force A (Ozawa)', 'Taihō✝, Shōkaku✝, Zuikaku'], ['Force B (Jōjima)', 'Jun\'yō, Hiyō✝, Ryūhō; battleship Nagato'], ['Van Force (Kurita)', 'Chitose, Chiyoda, Zuihō; battleships Yamato, Musashi, Kongō, Haruna']]
      },
      phases: [
        ['Operation A-Go', 'Ozawa sailed from Tawi-Tawi and entered the Philippine Sea through San Bernardino Strait, sighted that evening by the submarine Flying Fish; Yamato and Musashi, diverted from the Biak operation, came north to join. Ozawa placed three light carriers 100 miles ahead as a flak screen. Fearing an end-run against the Saipan beachhead, Spruance chose to wait west of the Marianas rather than steam west.'],
        ['The Marianas Turkey Shoot', 'Ozawa launched four raids, some 370 aircraft. US radar picked them up 150 miles out; layered Hellcat interceptions and then the fleet\'s flak cut them down. The Japanese scored a single bomb hit on South Dakota and lost over 300 aircraft that day.'],
        ['Submarines sink Taihō and Shōkaku', 'One torpedo from the submarine Albacore hit the new armoured carrier Taihō; leaking gasoline vapour set off a huge explosion at 14:32. Cavalla hit Shōkaku with three torpedoes and she sank at 14:01. Ozawa had to shift his flag.'],
        ['Mission beyond darkness', 'Mitscher found the retiring Ozawa nearly 300 miles off and gambled on a 216-plane strike, sinking Hiyō and damaging Zuikaku and others. The planes returned after dark; Mitscher ordered the fleet\'s lights turned on, but about 80 were still lost to empty tanks or crash landings, most crews rescued.'],
        ['Retreat to Okinawa', 'Ozawa retired to Nakagusuku Bay on Okinawa with only about 35 carrier aircraft left among nine carriers. Saipan, now beyond help, fell on 9 July.']
      ]
    },
    leytegulf: {
      result: 'Decisive US victory; the Combined Fleet ceases to exist as a fighting force', tag: 'Japan lost 4 carriers, 3 battleships, 10 cruisers | US lost 3 small carriers',
      summary: 'After the US landed on Leyte, Japan gambled everything on Operation Shō-Ichi-Gō: Ozawa\'s carriers would lure Halsey north while Kurita\'s and Nishimura\'s battleships converged on Leyte Gulf from north and south to destroy the invasion fleet.',
      meaning: 'The largest naval battle in history. The decoy plan briefly worked, but Kurita turned back on the verge of success. The Japanese navy never again fought as an organised fleet, and the kamikaze, first used here, became its main weapon.',
      cmd: ['Halsey (Third Fleet), Kinkaid (Seventh Fleet), Oldendorf, Clifton Sprague', 'Toyoda Soemu (Combined Fleet), Kurita Takeo, Nishimura Shōji, Shima Kiyohide, Ozawa Jisaburō'],
      force: ['8 fleet and 8 light carriers, 18 escort carriers, 12 battleships, 24 cruisers, ~160 destroyers and escorts; ~1,500 aircraft', '1 fleet and 3 light carriers, 9 battleships (incl. Yamato and Musashi), 14 heavy and 6 light cruisers, 35 destroyers; ~300 aircraft'],
      loss: ['Light carrier Princeton, escort carriers Gambier Bay and St. Lo, 2 destroyers and 1 destroyer escort sunk; ~200 aircraft; ~3,000 killed', '4 carriers, 3 battleships (Musashi, Yamashiro, Fusō), 10 cruisers and 11 destroyers sunk; ~300 aircraft; ~12,500 killed'],
      oob: {
        us: [['Third Fleet (Halsey) · TF 38 (Mitscher)', 'Four carrier groups: Essex, Intrepid, Lexington (II), Enterprise, Franklin, Wasp (II), Hornet (II), Hancock, light carrier Princeton✝ and others'], ['TF 34 (Lee — formed too late)', 'Fast battleships Iowa, New Jersey, Washington, Alabama, Massachusetts, South Dakota'], ['Seventh Fleet (Kinkaid) · Oldendorf\'s fire support group', 'Battleships West Virginia, Maryland, Tennessee, California, Pennsylvania, Mississippi; 8 cruisers'], ['Taffy 3 (Sprague)', 'Escort carriers Fanshaw Bay, St. Lo✝, White Plains, Kalinin Bay, Kitkun Bay, Gambier Bay✝; destroyers Johnston✝, Hoel✝, destroyer escort Samuel B. Roberts✝ and others'], ['Submarines', 'Darter, Dace']],
        jp: [['First Striking Force (Kurita)', 'Yamato, Musashi✝, Nagato, Kongō, Haruna; heavy cruisers Atago✝, Maya✝, Takao, Chōkai✝, Chikuma✝, Suzuya✝, Kumano, Haguro, Myōkō, Tone'], ['Force C (Nishimura)', 'Yamashiro✝, Fusō✝; heavy cruiser Mogami✝; 4 destroyers (3✝)'], ['Second Striking Force (Shima)', 'Heavy cruisers Nachi, Ashigara; light cruiser Abukuma✝; 4 destroyers'], ['Main Body (Ozawa)', 'Zuikaku✝, Zuihō✝, Chitose✝, Chiyoda✝; hybrid battleships Ise, Hyūga'], ['First Air Fleet (Ōnishi Takijirō)', 'Shikishima special attack unit and others']]
      },
      phases: [
        ['Ambush in the Palawan Passage', 'Kurita\'s Center Force came north from Brunei and was ambushed in the Palawan Passage by the submarines Darter and Dace: his flagship Atago and the heavy cruiser Maya sank, Takao was crippled, and Kurita swam to Yamato. Nishimura headed through the Sulu Sea while Ozawa\'s decoys sailed south from Japan.'],
        ['Sibuyan Sea: Musashi sinks', 'Halsey\'s aircraft hammered the Center Force all day; the super-battleship Musashi sank after some 19 torpedoes and 17 bombs and Kurita turned back for a time. Japanese land-based aircraft sank the light carrier Princeton. Seeing Ozawa\'s carriers that evening and believing Kurita beaten, Halsey took all three carrier groups north, leaving San Bernardino Strait unguarded.'],
        ['Surigao Strait: crossing the T', 'Nishimura forced Surigao Strait at night. PT boats and destroyers attacked first and a torpedo broke Fusō in two. At the northern exit Oldendorf\'s six old battleships — five of them Pearl Harbor survivors — crossed his T and sank Yamashiro with radar-directed fire; Nishimura died. It was the last battleship-versus-battleship action in history.'],
        ['Off Samar: Taffy 3\'s last stand', 'Kurita came through San Bernardino by night and off Samar ran into Sprague\'s "Taffy 3" — six slow escort carriers and seven destroyers and escorts. Johnston, Hoel, Samuel B. Roberts and other small ships charged the battleships with torpedoes, and aircraft kept making dummy runs after their ammunition ran out. Gambier Bay sank, as did three Japanese heavy cruisers. At 09:11 Kurita unexpectedly broke off. Then a kamikaze sank St. Lo — the first US ship lost to one.'],
        ['Cape Engaño: the price of the decoy', 'Halsey\'s aircraft attacked Ozawa all day, sinking Zuikaku, Zuihō, Chitose and Chiyoda — Zuikaku the last survivor of the Pearl Harbor carriers. Nimitz signalled "Where is, repeat, where is Task Force 34? The world wonders"; Halsey sent his battleships south only at 11:15, too late.'],
        ['Kurita retires', 'Kurita retired through San Bernardino to Brunei, losing the light cruiser Noshiro and others to further air attack. The Japanese navy could never again mount a major fleet operation.']
      ]
    },
    yamato: {
      result: 'Overwhelming US victory', tag: 'Japan lost Yamato, Yahagi and 4 destroyers | US lost 10 aircraft',
      summary: 'After the US landed on Okinawa, Japan ordered the world\'s largest battleship, Yamato, to lead the Second Fleet into the waters off Okinawa and, if need be, beach herself as an "unsinkable battery", in concert with the mass kamikaze attack Kikusui No. 1.',
      meaning: 'The Imperial Navy\'s last organised sortie, without any air cover. Yamato\'s loss symbolised the end of the big-gun battleship era.',
      cmd: ['Spruance (Fifth Fleet), Mitscher (TF 58)', 'Itō Seiichi (Second Fleet, went down with Yamato)'],
      force: ['~386 aircraft from TF 58 (with a battleship force standing by)', 'Battleship Yamato, light cruiser Yahagi, 8 destroyers; no air cover'],
      loss: ['10 aircraft; 12 killed', 'Yamato, Yahagi and 4 destroyers sunk; ~3,700 killed'],
      oob: {
        us: [['TF 58 (Mitscher)', 'TG 58.1, 58.3, 58.4: Hornet (II), Belleau Wood, San Jacinto, Bennington, Essex, Bunker Hill, Intrepid, Yorktown (II), Langley, Bataan, Cabot and others'], ['Reserve', 'Deyo\'s TF 54 (6 old battleships)'], ['Submarines', 'Threadfin, Hackleback (sighted and reported the force)']],
        jp: [['Second Fleet (Itō)', 'Yamato✝; light cruiser Yahagi✝; destroyers Fuyutsuki, Suzutsuki, Yukikaze, Hatsushimo, and Hamakaze✝, Asashimo✝, Kasumi✝, Isokaze✝']]
      },
      phases: [
        ['Sortie', 'The Second Fleet left Tokuyama Bay and headed south through the Bungo Strait, where US submarines sighted and reported it that night. It rounded Kyushu through the Ōsumi Strait and turned west to confuse the Americans.'],
        ['Sighted', 'At 08:23 a US carrier scout found Yamato. Without waiting for Spruance\'s battleships, Mitscher launched some 386 aircraft from 10:00 in three waves against the Japanese steaming southwest.'],
        ['Torpedoes to port', 'The Americans concentrated on Yamato\'s port side, increasing her list beyond what counter-flooding could correct. Yahagi sank after 7 torpedoes and 12 bombs; four destroyers were sunk or scuttled.'],
        ['Yamato explodes', 'Yamato capsized and her magazines exploded, sending smoke 6 km high. Itō Seiichi and Captain Aruga Kōsaku went down with her; some 3,055 died aboard and only about 270 were saved — some 350 km short of Okinawa.']
      ]
    },
    eastsol: {
      result: 'US tactical victory; Japanese reinforcement of Guadalcanal thwarted', tag: 'Japan lost light carrier Ryūjō | Enterprise badly damaged',
      summary: 'After the US landing on Guadalcanal, Japan sent the Ichiki Detachment\'s second echelon and its carriers to retake Henderson Field. Nagumo again used a light carrier, Ryūjō, as bait while keeping Shōkaku and Zuikaku hidden behind.',
      meaning: 'The first carrier battle of the Guadalcanal campaign. Japan\'s daylight convoy route was cut, and it turned to fast night runs by destroyers — the Americans called them the "Tokyo Express".',
      cmd: ['Fletcher (TF 61)', 'Kondō Nobutake (Advance Force), Nagumo Chūichi (Striking Force), Tanaka Raizō (Reinforcement Force)'],
      force: ['3 carriers (Saratoga, Enterprise, Wasp — Wasp left to refuel before the battle), 1 battleship, 6 cruisers, 18 destroyers; 176 carrier aircraft', '2 fleet carriers (Shōkaku, Zuikaku), 1 light carrier (Ryūjō), seaplane carrier Chitose, 3 battleships; 177 carrier aircraft; a convoy with ~1,500 troops'],
      loss: ['Enterprise damaged; 25 aircraft; ~90 killed', 'Light carrier Ryūjō, destroyer Mutsuki and transport Kinryū Maru sunk; Chitose and Jintsū damaged; ~75 aircraft; ~290 killed'],
      oob: {
        us: [['TF 11 (Fletcher)', 'Saratoga; heavy cruisers Minneapolis, New Orleans; 5 destroyers'], ['TF 16 (Kinkaid)', 'Enterprise; battleship North Carolina; heavy cruiser Portland, light cruiser Atlanta; 6 destroyers'], ['TF 18 (Noyes)', 'Wasp (refuelling to the south, not engaged)'], ['Henderson Field', 'Marine "Cactus Air Force"']],
        jp: [['Striking Force Main Body (Nagumo)', 'Shōkaku, Zuikaku; 6 destroyers'], ['Detached Force (Hara Chūichi)', 'Ryūjō✝; heavy cruiser Tone; 2 destroyers'], ['Advance Force (Kondō)', 'Battleship Mutsu; heavy cruisers Atago, Takao, Maya and others; seaplane carrier Chitose'], ['Reinforcement Force (Tanaka)', 'Light cruiser Jintsū; transport Kinryū Maru✝ and others; destroyer Mutsuki✝ and others']]
      },
      phases: [
        ['Closing in', 'A US PBY found Tanaka\'s convoy; Saratoga launched a strike that found nothing — the convoy had temporarily turned north. Thinking the Japanese carriers were not yet near, Fletcher sent Wasp\'s TF 18 south to refuel, losing a third of his strength.'],
        ['Ryūjō as bait', 'Ryūjō left the main body, headed south and launched a strike on Henderson Field. US scouts found her and 30 dive-bombers and 8 torpedo planes from Saratoga sank her — just as Nagumo intended.'],
        ['Enterprise hit', 'Dive-bombers from Shōkaku and Zuikaku broke through and hit Enterprise with three bombs, killing 74; at 17:00 her rudder jammed and she circled helplessly, but the second Japanese wave failed to find her. Two US scouts damaged the seaplane carrier Chitose.'],
        ['The convoy turns back', 'At daybreak dive-bombers from Henderson Field badly damaged Jintsū and sank the transport Kinryū Maru; B-17s from Espiritu Santo sank the destroyer Mutsuki as she rescued survivors — one of the few ships ever sunk by B-17s. Tanaka retired to the Shortlands.']
      ]
    },
    esperance: {
      result: 'US tactical victory; Japanese reinforcements still landed', tag: 'Japan lost heavy cruiser Furutaka and 3 destroyers | US lost destroyer Duncan',
      summary: 'The Japanese planned a night bombardment of Henderson Field while seaplane carriers delivered heavy artillery. Norman Scott, who had rehearsed night action, lay in wait west of Savo with his cruisers.',
      meaning: 'The US Navy\'s first night victory in the Solomons, with radar starting to tell. But the Japanese reinforcement group still landed its guns and troops, paving the way for the mid-October battleship bombardment of the airfield.',
      cmd: ['Norman Scott (TF 64)', 'Gotō Aritomo (6th Cruiser Division, killed), Jōjima Takatsugu (Reinforcement Group)'],
      force: ['Heavy cruisers San Francisco, Salt Lake City; light cruisers Boise, Helena; 5 destroyers', 'Bombardment Group: heavy cruisers Aoba, Furutaka, Kinugasa and 2 destroyers; Reinforcement Group: seaplane carriers Nisshin, Chitose and 6 destroyers'],
      loss: ['Destroyer Duncan sunk, Boise badly damaged; 163 killed', 'Heavy cruiser Furutaka and destroyers Fubuki, Murakumo, Natsugumo sunk; Aoba badly damaged; ~450 killed'],
      oob: {
        us: [['TF 64 (Scott)', 'San Francisco, Salt Lake City, Boise, Helena; destroyers Farenholt, Duncan✝, Laffey, Buchanan, McCalla']],
        jp: [['Bombardment Group (Gotō)', 'Aoba, Furutaka✝, Kinugasa; destroyers Fubuki✝, Hatsuyuki'], ['Reinforcement Group (Jōjima)', 'Nisshin, Chitose; 6 destroyers (Murakumo✝, Natsugumo✝ bombed next day)']]
      },
      phases: [
        ['The ambush', 'B-17s spotted Japanese ships coming south; Scott steamed north from Rennell Island, rounded Guadalcanal\'s western tip and patrolled between Cape Esperance and Savo. The Japanese reinforcement group went ahead to unload at Tassafaronga.'],
        ['The countermarch', 'Scott ordered the whole column to reverse course; the formation became confused and three leading destroyers ended up between the two fleets. But the turn placed the US column squarely across Gotō\'s course — crossing his T.'],
        ['Helena opens fire', 'Helena opened fire by radar and the others followed. Gotō, thinking Jōjima\'s ships were firing on him by mistake, ordered recognition signals and was mortally wounded on Aoba\'s bridge. Furutaka and Fubuki sank; the US destroyer Duncan was set ablaze in the crossfire.'],
        ['Kinugasa strikes back; withdrawal', 'Kinugasa hit Boise, nearly detonating her magazine, as Salt Lake City shielded her. The Japanese retired northwest. Next day US aircraft sank the destroyers Murakumo and Natsugumo — but Jōjima had already landed heavy guns and troops at Tassafaronga.']
      ]
    },
    tassafaronga: {
      result: 'Japanese tactical victory — but the supplies did not get through', tag: 'US lost Northampton, 3 more heavy cruisers crippled | Japan lost 1 destroyer',
      summary: 'To feed the starving garrison, Tanaka Raizō took destroyers loaded with floating supply drums to Tassafaronga by night. The Americans detected him early by radar, but precious minutes were lost asking permission to fire torpedoes.',
      meaning: 'The classic demonstration of the Type 93 "Long Lance": a weaker force crippled a US cruiser squadron. But almost no drums reached shore and hunger on Guadalcanal deepened.',
      cmd: ['Carleton Wright (TF 67)', 'Tanaka Raizō (2nd Destroyer Squadron)'],
      force: ['Heavy cruisers Minneapolis, New Orleans, Pensacola, Northampton; light cruiser Honolulu; 6 destroyers', '8 destroyers (6 carrying supply drums with fewer reload torpedoes)'],
      loss: ['Northampton sunk; Minneapolis, New Orleans and Pensacola crippled; 395 killed', 'Destroyer Takanami sunk; 197 killed'],
      oob: {
        us: [['TF 67 (Wright)', 'Minneapolis, New Orleans, Pensacola, Northampton✝, Honolulu; 6 destroyers']],
        jp: [['2nd Destroyer Squadron (Tanaka)', 'Naganami (flag), Takanami✝, Makinami, Kagerō, Kuroshio, Oyashio, Kawakaze, Suzukaze']]
      },
      phases: [
        ['Radar contact', 'Wright\'s force entered Ironbottom Sound from Lengo Channel and at 23:06 Minneapolis\'s radar found the Japanese. The lead destroyers asked to fire torpedoes at once; Wright hesitated about four minutes before agreeing, and the best moment was gone.'],
        ['Takanami hit; the Long Lances fly', 'The US ships opened fire and Takanami, the outlying picket, drew it all. Using the muzzle flashes to fix the Americans, the other Japanese ships turned and fired about 44 torpedoes.'],
        ['Four cruisers torpedoed', 'Torpedoes struck in quick succession: the bows of Minneapolis and New Orleans were blown off, Pensacola burned, and finally Northampton took two and sank in the early hours.'],
        ['Tanaka withdraws', 'Tanaka did not risk dropping his drums and returned to the Shortlands; the damaged US cruisers struggled into Tulagi. Further "drum runs" followed, most of them intercepted by PT boats and aircraft.']
      ]
    },
    bismarcksea: {
      result: 'Decisive Allied victory', tag: 'Japan lost 8 transports and 4 destroyers | Allies lost 4 aircraft',
      summary: 'Japan tried to ship an entire division from Rabaul to Lae on New Guinea. Kenney\'s airmen had converted B-25s into strafers and rehearsed low-level skip bombing over and over.',
      meaning: 'A devastating demonstration of air power against sea transport. Japan never again sent large convoys to New Guinea, relying on barges and submarines, and its forces there were starved of supplies.',
      cmd: ['Kenney (US Fifth Air Force), Whitehead', 'Kimura Masatomi (3rd Destroyer Squadron), Adachi Hatazō (18th Army)'],
      force: ['About 330 USAAF and RAAF aircraft (B-17, B-25, A-20, Beaufighter and others)', '8 transports and 8 destroyers carrying ~6,900 men of the 51st Division; ~100 escorting fighters'],
      loss: ['4 aircraft; 13 killed', 'All 8 transports and 4 destroyers (Shirayuki, Asashio, Arashio, Tokitsukaze) sunk; ~3,000 killed'],
      oob: {
        us: [['US Fifth Air Force', 'B-17, B-25 (strafer conversions), A-20, P-38'], ['Royal Australian Air Force', 'Beaufighter, Beaufort, Boston']],
        jp: [['Escort (Kimura)', 'Destroyers Shirayuki✝, Asashio✝, Arashio✝, Tokitsukaze✝, Uranami, Shikinami, Asagumo, Yukikaze'], ['Convoy', 'Kyokusei Maru✝ and 8 transports in all✝']]
      },
      phases: [
        ['The convoy sails', 'The convoy left Rabaul late on 28 February and headed west along New Britain\'s north coast under cover of bad weather. On the afternoon of 1 March a B-24 spotted it.'],
        ['First day\'s attacks', 'High-flying B-17s sank the transport Kyokusei Maru. The destroyers Yukikaze and Asagumo picked up about 950 men, raced them to Lae and came back to the convoy.'],
        ['Skip bombing', 'The convoy rounded Cape Cretin toward the Huon Gulf. About 90 Allied aircraft struck at once from every altitude: B-17s drew fire from above while B-25s and Beaufighters strafed at mast height, their bombs skipping like stones into the ships\' sides. Within about 15 minutes nearly the whole convoy was ablaze.'],
        ['The remnant withdraws', 'The four surviving destroyers picked up some of the men in the water and returned to Rabaul; PT boats sank the last drifting hulks. Allied aircraft and boats strafed survivors in the water over the following days, which remains controversial. Only about 1,200 men reached Lae.']
      ]
    },
    komandorski: {
      result: 'Tactical draw; US strategic victory', tag: 'No ships sunk | Japan gives up surface resupply of Attu',
      summary: 'A Japanese convoy escort trying to resupply Attu met McMorris\'s cruisers south of the Komandorski Islands. With no carriers or land-based aircraft involved, the two sides fought a three-and-a-half-hour daylight gun battle in subarctic seas.',
      meaning: 'A rare pure surface gunnery duel in daylight. Hosogaya withdrew despite superior strength and was relieved of command; Japan stopped resupplying Attu by surface ship, and the Americans retook Attu in May.',
      cmd: ['McMorris (TG 16.6)', 'Hosogaya Boshirō (Fifth Fleet)'],
      force: ['Heavy cruiser Salt Lake City, light cruiser Richmond, 4 destroyers', 'Heavy cruisers Nachi, Maya; light cruisers Tama, Abukuma; 4 destroyers escorting 3 transports'],
      loss: ['Salt Lake City badly damaged, destroyer Bailey damaged; 7 killed', 'Nachi damaged; 14 killed'],
      oob: {
        us: [['TG 16.6 (McMorris)', 'Salt Lake City, Richmond; destroyers Bailey, Coghlan, Dale, Monaghan']],
        jp: [['Fifth Fleet (Hosogaya)', 'Nachi, Maya, Tama, Abukuma; destroyers Wakaba, Hatsushimo, Ikazuchi, Inazuma'], ['Transports', 'Asaka Maru, Sakito Maru, Sankō Maru']]
      },
      phases: [
        ['Contact', 'Patrolling west of Attu, McMorris expected lightly escorted transports — but radar showed two heavy cruisers. The Japanese transports turned north while Hosogaya led his cruisers at the Americans.'],
        ['A running gun battle', 'Outgunned, the US ships turned southwest, firing from their after turrets. The two sides exchanged fire at nearly 20 km; Nachi\'s bridge was hit and Salt Lake City was struck several times.'],
        ['Salt Lake City stops', 'Seawater flooded her boiler rooms and Salt Lake City went dead in the water. The destroyers laid smoke and charged the Japanese heavy cruisers with torpedoes to cover her repairs.'],
        ['Hosogaya withdraws', 'Fearing US bombers from Adak, and low on ammunition and fuel, Hosogaya ordered a withdrawal — one step short of sinking Salt Lake City.']
      ]
    },
    truk: {
      result: 'Decisive US victory; Truk ceases to be a usable base', tag: 'Japan lost ~40 ships and ~250 aircraft | US lost 25 aircraft',
      summary: 'Truk was Japan\'s key fleet anchorage in the Central Pacific. After taking Kwajalein, Mitscher\'s fast carriers raided Truk to cover the landing on Eniwetok.',
      meaning: '"Japan\'s Pearl Harbor" was wrecked in two days. The Combined Fleet lost its forward base and fell back to Palau and Singapore, and the Americans bypassed Truk, leaving it isolated until the end. Today Truk Lagoon is a world-famous wreck-diving site.',
      cmd: ['Spruance (Fifth Fleet), Mitscher (TF 58)', 'Kobayashi Masami (Fourth Fleet)'],
      force: ['5 fleet carriers, 4 light carriers, 7 battleships, 10 cruisers, 28 destroyers; ~560 carrier aircraft', 'About 50 ships in harbour (the main fleet had left on 10 February); ~350 aircraft'],
      loss: ['Intrepid torpedoed; 25 aircraft; 40 killed', 'Light cruisers Agano, Naka and Katori, 4 destroyers, ~32 transports and tankers (~200,000 tons) sunk; ~250 aircraft destroyed; ~4,500 killed'],
      oob: {
        us: [['TG 58.1', 'Enterprise, Yorktown (II), Belleau Wood'], ['TG 58.2', 'Essex, Intrepid, Cabot'], ['TG 58.3', 'Bunker Hill, Monterey, Cowpens'], ['Battleship group (Spruance in person)', 'Iowa, New Jersey; 2 heavy cruisers, 4 destroyers']],
        jp: [['Warships in harbour', 'Light cruisers Naka✝, Agano✝ (sunk by submarine Feb 16), training cruiser Katori✝; destroyers Maikaze✝, Oite✝, Tachikaze✝, Fumizuki✝'], ['Transports & tankers', 'Fujikawa Maru✝, Aikoku Maru✝ and ~32 others✝']]
      },
      phases: [
        ['The fleet leaves; the Americans sortie', 'After a US reconnaissance plane overflew Truk on 4 February, Koga Mineichi expected an air raid and on the 10th took Musashi and the main fleet to Palau and Japan, leaving only light warships and many transports. Mitscher\'s carriers sailed from Majuro.'],
        ['Fighter sweep', '72 Hellcats swept the skies over Truk first, shooting down and destroying many Japanese aircraft and seizing control of the air. Torpedo and dive-bombers then attacked the ships in the lagoon in relays.'],
        ['Battleships circle the atoll', 'Spruance personally led Iowa, New Jersey and others around the atoll to catch ships escaping through North Pass, sinking the training cruiser Katori and the destroyer Maikaze. The light cruiser Naka was sunk by carrier aircraft west of the atoll; Agano had been sunk the night before by the submarine Skate.'],
        ['Night attack and withdrawal', 'That night Japanese torpedo bombers struck back, hitting Intrepid aft and damaging her steering. Mitscher withdrew after a final strike on the 18th; further raids followed and Truk was reduced to an isolated outpost.']
      ]
    },
    iwojima: {
      result: 'US captures Iwo Jima at enormous cost', tag: 'US casualties over 26,000, exceeding Japan\'s for the first time | ~20,000 defenders almost all killed',
      summary: 'Iwo Jima lies between the Marianas and Tokyo; its airfields could intercept B-29s, or serve them as an emergency field and a base for escort fighters. Kuribayashi Tadamichi abandoned beach defence and turned the island into an underground fortress, ordering every man to "kill ten of the enemy before dying".',
      meaning: 'The first battle of the Pacific War in which US casualties exceeded Japanese. About 2,250 B-29 landings on Iwo Jima afterwards saved some 24,000 airmen. Rosenthal\'s photograph of the flag on Suribachi became an icon of the war.',
      cmd: ['Spruance (Fifth Fleet), Turner (Expeditionary Force), Holland Smith (Expeditionary Troops), Harry Schmidt (V Amphibious Corps)', 'Kuribayashi Tadamichi (Ogasawara Army Group), Ichimaru Toshinosuke (navy)'],
      force: ['3rd, 4th and 5th Marine Divisions — ~70,000 landed, ~110,000 in all; ~500 ships incl. TF 58 and 6 old battleships', '~21,000 men; ~18 km of tunnels and over 1,500 fortified positions'],
      loss: ['6,821 killed, ~19,200 wounded; escort carrier Bismarck Sea sunk, Saratoga badly damaged', '~18,000–19,000 killed; only 216 captured'],
      oob: {
        us: [['TF 58 (Mitscher)', '11 fleet carriers, 5 light carriers; struck Tokyo to cover the landing'], ['Gunfire support (Rodgers)', 'Battleships Tennessee, Idaho, Nevada, Texas, New York, Arkansas; 5 heavy cruisers'], ['Landing force (Schmidt)', '4th and 5th Marine Divisions (3rd in reserve)'], ['Escort carrier groups', 'Saratoga (damaged), Bismarck Sea✝ and others']],
        jp: [['Ogasawara Army Group (Kuribayashi)', '109th Division, 2nd Mixed Brigade etc., ~14,000 men'], ['Navy (Ichimaru)', '~7,000 men'], ['Special attack', '2nd Mitate unit (from Katori air base)']]
      },
      phases: [
        ['Tokyo strikes and preliminary bombardment', 'Mitscher\'s fast carriers struck airfields and aircraft plants around Tokyo for the first time, pinning down Japanese air power. The gunfire support group shelled Iwo Jima for three days, but most Japanese positions were deep underground. On the 17th, as frogmen surveyed the beaches, 12 covering LCI(G) gunboats came under heavy fire from hidden batteries, revealing some gun positions.'],
        ['Landing on the southeast beaches', 'The 4th and 5th Marine Divisions landed on the southeast coast. Soft black volcanic ash bogged down vehicles and men alike. Kuribayashi waited until the beach was packed with men and vehicles, then opened fire from Suribachi and the northern heights together. At 10:35 the 28th Marines crossed the island\'s narrow neck to the west coast, cutting off Suribachi. About 30,000 men landed that day, with some 2,400 casualties.'],
        ['Kamikaze attack', 'The 2nd Mitate special attack unit flew from Katori in Chiba, refuelled on Hachijōjima and dived on the fleet off Iwo Jima: Saratoga was hit by five kamikazes, lost 123 dead and was out of the war; the escort carrier Bismarck Sea blew up and sank with 318 dead.'],
        ['Flag over Suribachi', 'A 28th Marines patrol reached the summit of Mount Suribachi and raised the first flag as ships\' whistles sounded across the anchorage. At midday a larger flag replaced it and Rosenthal took his famous photograph. The hardest fighting on the island had only begun.'],
        ['The northern meat grinder and the last attack', 'The Marines cleared the north cave by cave; at "the Meat Grinder", Hill 382 and "Bloody Gorge" every hundred metres cost dearly. On 4 March the first B-29 made an emergency landing on Airfield No. 1; on the 16th the island was declared secure. Before dawn on the 26th about 300 Japanese attacked a camp near Airfield No. 2; Kuribayashi probably died there.']
      ]
    },
    okinawa: {
      result: 'US takes Okinawa; the US Navy\'s costliest campaign', tag: 'US Navy: 36 ships sunk, 4,907 killed | Japan: ~1,900 kamikaze aircraft',
      summary: 'Okinawa was the last stepping stone before the Japanese home islands. Under the name "Kikusui" (Floating Chrysanthemums), Japan sent waves of kamikazes from bases on Kyushu to crash into the US and British fleets around Okinawa.',
      meaning: 'The bloodiest campaign in US Navy history, with radar picket destroyers taking the brunt. The appalling losses on Okinawa weighed heavily as US leaders estimated the cost of invading Japan — one of the factors behind the decision to use the atomic bomb.',
      cmd: ['Spruance (Fifth Fleet, relieved by Halsey on 27 May), Mitscher, Turner; British Pacific Fleet (Rawlings)', 'Toyoda Soemu (Combined Fleet), Ugaki Matome (Fifth Air Fleet), Ushijima Mitsuru (32nd Army)'],
      force: ['About 1,300 ships incl. over 40 carriers and 18 battleships; ~180,000 landing troops', '32nd Army ~100,000 men; ~1,465 kamikaze aircraft in Kikusui Nos. 1–10, ~1,900 in all'],
      loss: ['Navy: 36 ships sunk, 368 damaged, 4,907 killed; ~7,600 killed ashore', '~77,000–110,000 military dead; ~1,900 kamikaze aircraft; Yamato and other ships sunk'],
      oob: {
        us: [['TF 58 (Mitscher)', 'Bunker Hill, Enterprise, Essex, Intrepid, Yorktown and others'], ['British Pacific Fleet (TF 57)', 'Armoured carriers Indomitable, Illustrious, Victorious, Formidable, Indefatigable'], ['Joint Expeditionary Force (Turner)', 'Tenth Army (Buckner), invasion transports and fire support groups'], ['Radar pickets', '~16 stations; destroyers Bush✝, Colhoun✝, Laffey (6 hits, survived) and others']],
        jp: [['Fifth Air Fleet (Ugaki)', 'Kanoya, Chiran, Bansei and other Kyushu bases'], ['32nd Army (Ushijima)', '~100,000 men holding the Shuri line'], ['Second Fleet', 'Yamato✝ (Operation Ten-Go)']]
      },
      phases: [
        ['Landing at Hagushi', 'On 26 March US troops seized the Kerama Islands as an anchorage. On 1 April they landed on the Hagushi (Toguchi) beaches on Okinawa\'s west coast almost unopposed — Ushijima had pulled his main strength back to the Shuri line in the south. The British Pacific Fleet suppressed the airfields of the Sakishima Islands.'],
        ['Kikusui No. 1 and Yamato\'s sortie', 'About 355 kamikazes and hundreds of conventional aircraft flew from Kyushu. The outermost picket stations 1 and 2 took the first blows; the destroyers Bush and Colhoun were sunk by multiple kamikazes. The next day Yamato was sunk on her way south.'],
        ['The radar pickets\' ordeal', 'At Station 1 the destroyer Laffey was attacked by 22 aircraft, hit by six kamikazes and four bombs — and stayed afloat. Picket sailors pleaded to "give this station to someone else". The Americans then added gunboats and fighter cover at every station.'],
        ['Bunker Hill hit', 'Two kamikazes struck Mitscher\'s flagship Bunker Hill within 30 seconds; her hangar burned and 346 men died. Three days later Enterprise was hit too, her forward elevator blown away, ending her war.'],
        ['The campaign ends', 'On 29 May the Marines took Shuri Castle and the Japanese fell back to the southern tip. On 22 June Ushijima killed himself at Mabuni and organised resistance ended. Over 100,000 Okinawan civilians — about a quarter of the population — died in the fighting, in forced mass suicides and of hunger and disease.']
      ]
    }
  };
})();
