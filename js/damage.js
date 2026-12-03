/* 激战太平洋 · 关键舰艇中弹与损管演示
 * 时间为中途岛当地时间（美方战报所用），东京时间 = 当地时间 + 21 小时。
 * 主要依据 Parshall & Tully《Shattered Sword》与约克城号战斗报告；个别时刻各家记载相差数分钟，标“≈”者为约数。
 * at: [距舰艏比例 0→1, 舷侧 -1 左舷 … 0 中线 … +1 右舷]；命中位置为示意。
 * 事件 type: hit 炸弹命中 | near 近失弹 | torp 鱼雷 | dud 哑弹 | boom 殉爆 | fire 火势 | dc 损管 | move 航行状态 | list 倾斜 | info 说明 | abandon 弃舰 | sunk 沉没
 * set: { fire:0-3, speed:节 或 null, moving:true/false, list:度, status:'ok'|'hit'|'fire'|'stopped'|'abandoned'|'sunk' }
 */
(function () {
  const L = (zh, ja, en) => ({ zh, ja, en });

  const SHIPS = [
    {
      id: 'akagi', battle: 'midway', side: 'jp',
      name: L('赤城', '赤城', 'Akagi'), type: L('航空母舰（天城级战列巡洋舰改装）', '航空母艦（天城型巡洋戦艦改装）', 'Aircraft carrier (converted Amagi-class battlecruiser)'),
      shape: { len: 260.7, island: { side: -1, at: 0.45 }, elev: [0.16, 0.47, 0.8] },
      killed: 267, fate: L('6月5日黎明由己方驱逐舰鱼雷自沉', '6月5日未明、味方駆逐艦の魚雷で自沈処分', 'Scuttled by Japanese destroyer torpedoes at dawn on 5 June'),
      summary: L('南云忠一的旗舰。只被一枚炸弹直接命中，却因机库里挂好鱼雷、加满油的飞机连锁殉爆而无法挽救——是“一弹致命”的典型。',
        '南雲忠一の旗艦。直撃弾はわずか1発だったが、格納庫で魚雷を装着し燃料を満載した艦攻が次々に誘爆し、救えなかった。「一弾致命」の典型。',
        'Nagumo\'s flagship. Only one bomb hit her directly, but the torpedo-armed, fully fuelled aircraft in her hangar exploded in a chain reaction — a single bomb proved fatal.'),
      events: [
        { t: '06-04 10:26', type: 'hit', at: [0.53, 0], set: { fire: 2, status: 'fire' },
          text: L('企业号VB-6的迪克·贝斯特投下的1,000磅炸弹命中中部升降机后缘，穿入上层机库，在挂好鱼雷待命的九七舰攻之间爆炸。',
            'エンタープライズVB-6のディック・ベストが投下した1,000ポンド爆弾が中部昇降機の後縁に命中、上部格納庫に飛び込み、魚雷を装着した九七艦攻の間で爆発した。',
            'A 1,000-lb bomb from Dick Best of Enterprise\'s VB-6 hit the aft edge of the midships elevator and burst in the upper hangar among torpedo-armed Type 97 bombers.') },
        { t: '06-04 10:26', type: 'near', at: [0.99, -1.5],
          text: L('另一枚近失弹在舰尾左舷附近落水爆炸，震伤了舵机。', 'もう1発の至近弾が艦尾左舷付近の海面で炸裂し、舵機を損傷させた。', 'A near miss exploded in the water off the port quarter, damaging the steering gear.') },
        { t: '06-04 10:29', type: 'boom', at: [0.5, 0], set: { fire: 3 },
          text: L('机库内的鱼雷、炸弹与航空汽油接连殉爆，火势迅速蔓延到上下两层机库；消防总管被炸断，损管队难以接近。',
            '格納庫の魚雷・爆弾・航空燃料が次々に誘爆し、火災は上下2層の格納庫に急速に広がった。消火主管が破断し、応急班は近づけなかった。',
            'Torpedoes, bombs and aviation fuel in the hangar cooked off one after another; fire raced through both hangar decks. With the fire main severed, damage-control parties could not get close.') },
        { t: '06-04 10:42', type: 'move', set: { moving: true },
          text: L('舵卡死在偏左位置，赤城一边燃烧一边原地兜圈。', '舵が左に取られたまま固着し、赤城は燃えながらその場で旋回を続けた。', 'Her rudder jammed to port; Akagi circled helplessly as she burned.') },
        { t: '06-04 10:46', type: 'info',
          text: L('舰桥被浓烟包围，南云忠一与参谋从舰桥前窗吊绳下到飞行甲板，转移到轻巡长良。', '艦橋は黒煙に包まれ、南雲忠一と幕僚は艦橋前面の窓からロープで飛行甲板に降り、軽巡長良に移乗した。', 'With the bridge engulfed in smoke, Nagumo and his staff climbed down a rope from the bridge windows and transferred to the light cruiser Nagara.') },
        { t: '06-04 13:50', approx: true, type: 'move', set: { moving: false, speed: 0, status: 'stopped' },
          text: L('火势和浓烟侵入机舱上方，主机停止，赤城失去动力。', '火災と煙が機関室上部に及び、主機が停止して赤城は動力を失った。', 'Fire and smoke reached the machinery spaces; her engines stopped and Akagi lay dead in the water.') },
        { t: '06-04 19:20', approx: true, type: 'abandon', set: { status: 'abandoned', fire: 2 },
          text: L('天皇御真影移往驱逐舰野分；青木泰二郎舰长下令大部分乘员离舰，损管人员仍在舰上灭火。', '御真影を駆逐艦野分に移し、青木泰二郎艦長は大部分の乗員に退艦を命じた。応急員はなお艦上で消火を続けた。', 'The Emperor\'s portrait was moved to the destroyer Nowaki; Captain Aoki Taijirō ordered most of the crew off while firefighters stayed aboard.') },
        { t: '06-05 04:50', approx: true, type: 'torp', own: true, at: [0.45, 1],
          text: L('山本五十六下令自沉。驱逐舰岚、野分、萩风、舞风各向赤城发射一枚鱼雷。', '山本五十六が自沈を命じ、駆逐艦嵐・野分・萩風・舞風がそれぞれ1本ずつ魚雷を発射した。', 'Yamamoto ordered her scuttled. The destroyers Arashi, Nowaki, Hagikaze and Maikaze each fired one torpedo into Akagi.') },
        { t: '06-05 05:20', approx: true, type: 'sunk', set: { status: 'sunk', fire: 0 },
          text: L('赤城沉没。舰上阵亡267人，是四艘航母中伤亡最少的一艘。', '赤城沈没。戦死267人で、4隻の空母のうち最も少なかった。', 'Akagi sank. 267 of her crew died — the fewest of the four carriers.') }
      ]
    },
    {
      id: 'kaga', battle: 'midway', side: 'jp',
      name: L('加贺', '加賀', 'Kaga'), type: L('航空母舰（加贺级战列舰改装）', '航空母艦（加賀型戦艦改装）', 'Aircraft carrier (converted Kaga-class battleship)'),
      shape: { len: 247.6, island: { side: 1, at: 0.32 }, elev: [0.15, 0.45, 0.8] },
      killed: 811, fate: L('6月4日19:25沉没', '6月4日19時25分沈没', 'Sank at 19:25 on 4 June'),
      summary: L('四艘航母中第一个被命中、损失人员最多的一艘。一枚炸弹引爆了舰桥前的加油车，舰桥上的冈田次作舰长等人几乎全部阵亡。',
        '4隻の中で最初に被弾し、最も多くの戦死者を出した。艦橋前の燃料車に命中した爆弾で、岡田次作艦長ら艦橋の人員はほぼ全滅した。',
        'The first of the four to be hit and the costliest in lives. A bomb that struck a fuel cart in front of the island wiped out Captain Okada Jisaku and almost everyone on the bridge.'),
      events: [
        { t: '06-04 10:22', type: 'hit', at: [0.82, 0.2], set: { fire: 2, status: 'fire' },
          text: L('企业号VS-6、VB-6的俯冲轰炸机首先扑向加贺。第一枚炸弹命中后部升降机附近，穿入机库。', 'エンタープライズのVS-6・VB-6がまず加賀に殺到。1発目は後部昇降機付近に命中し、格納庫に達した。', 'Enterprise\'s VS-6 and VB-6 dived on Kaga first. The first bomb struck near the after elevator and penetrated to the hangar.') },
        { t: '06-04 10:23', type: 'hit', at: [0.29, 0.75],
          text: L('第二枚命中舰桥前方，引爆停在那里的加油车，烈焰吞没舰桥，冈田次作舰长与舰桥人员几乎全部阵亡。', '2発目は艦橋前方に命中して燃料補給車を誘爆させ、炎が艦橋を包み、岡田次作艦長と艦橋要員はほぼ全員戦死した。', 'The second hit just forward of the island and set off a parked fuel cart; flames swallowed the bridge, killing Captain Okada and nearly all the bridge crew.') },
        { t: '06-04 10:24', type: 'hit', at: [0.16, 0],
          text: L('第三枚命中前部升降机附近，炸穿飞行甲板。', '3発目は前部昇降機付近に命中し、飛行甲板を貫いた。', 'The third hit near the forward elevator, holing the flight deck.') },
        { t: '06-04 10:24', type: 'hit', at: [0.5, -0.1], set: { fire: 3 },
          text: L('第四枚命中舰体中部。机库中挂弹待命的飞机连锁爆炸，两层机库全部起火。', '4発目は艦の中央部に命中。格納庫で待機中の爆装機が連鎖爆発し、2層の格納庫全体が炎上した。', 'The fourth struck amidships. Armed aircraft in the hangar exploded in sequence and both hangar decks were ablaze.') },
        { t: '06-04 10:30', approx: true, type: 'fire', set: { fire: 3, moving: false, speed: 0, status: 'stopped' },
          text: L('航空汽油管路破裂，火势失控；加贺失去动力停在海上，幸存的军官接替指挥。', '航空燃料の管系が破れて火災は手に負えなくなり、加賀は動力を失って停止した。生き残った士官が指揮を引き継いだ。', 'Ruptured aviation fuel lines fed the fire beyond control; Kaga lost power and stopped. Surviving officers took command.') },
        { t: '06-04 13:59', approx: true, type: 'dud', at: [0.55, 1],
          text: L('美军潜艇鹦鹉螺号向加贺发射鱼雷，一枚命中却没有爆炸，弹体断成两截，落水的日军水兵抱着它当浮具。', '米潜水艦ノーチラスが加賀に魚雷を発射。1本が命中したが不発で、折れた魚雷の胴体に海に落ちた日本兵がすがりついた。', 'The submarine Nautilus fired at Kaga. One torpedo hit but failed to explode; it broke apart and Japanese sailors in the water clung to it as a float.') },
        { t: '06-04 16:40', approx: true, type: 'abandon', set: { status: 'abandoned' },
          text: L('损管无望，幸存者陆续转移到护卫的驱逐舰荻风、舞风。', '消火の見込みが立たず、生存者は護衛の駆逐艦萩風・舞風に移乗した。', 'With no hope of saving her, survivors transferred to the escorting destroyers Hagikaze and Maikaze.') },
        { t: '06-04 19:25', type: 'sunk', set: { status: 'sunk', fire: 0 },
          text: L('两次巨大的内部爆炸之后，加贺沉没。舰上阵亡约811人，四艘航母中最多。', '2度の大爆発ののち加賀は沈没した。戦死約811人で、4隻の中で最も多い。', 'After two huge internal explosions Kaga sank. Some 811 of her crew died — the most of the four carriers.') }
      ]
    },
    {
      id: 'soryu', battle: 'midway', side: 'jp',
      name: L('苍龙', '蒼龍', 'Sōryū'), type: L('航空母舰（苍龙级）', '航空母艦（蒼龍型）', 'Aircraft carrier (Sōryū class)'),
      shape: { len: 227.5, island: { side: 1, at: 0.3 }, elev: [0.17, 0.48, 0.8] },
      killed: 711, fate: L('6月4日19:13沉没', '6月4日19時13分沈没', 'Sank at 19:13 on 4 June'),
      summary: L('约克城VB-3的三枚炸弹沿飞行甲板从前到后均匀命中，二十分钟内即下令弃舰。柳本柳作舰长拒绝离舰。',
        'ヨークタウンVB-3の爆弾3発が飛行甲板を前から後ろまで均等に貫き、20分足らずで総員退去が命じられた。柳本柳作艦長は艦を離れなかった。',
        'Three bombs from Yorktown\'s VB-3 struck evenly from bow to stern; abandon ship was ordered within twenty minutes. Captain Yanagimoto Ryūsaku refused to leave.'),
      events: [
        { t: '06-04 10:25', type: 'hit', at: [0.15, 0], set: { fire: 2, status: 'fire' },
          text: L('马克斯·莱斯利率约克城VB-3从高空俯冲。第一枚1,000磅炸弹命中前部升降机前方，穿入机库。', 'マックス・レスリー率いるヨークタウンVB-3が急降下。1発目の1,000ポンド爆弾は前部昇降機の前方に命中し、格納庫に達した。', 'Max Leslie\'s VB-3 from Yorktown dived from high altitude. The first 1,000-lb bomb hit forward of the forward elevator and penetrated to the hangar.') },
        { t: '06-04 10:25', type: 'hit', at: [0.48, 0.1],
          text: L('第二枚命中中部升降机附近，炸穿飞行甲板。', '2発目は中部昇降機付近に命中し、飛行甲板を貫いた。', 'The second hit near the midships elevator, blowing through the flight deck.') },
        { t: '06-04 10:26', type: 'hit', at: [0.8, -0.1], set: { fire: 3 },
          text: L('第三枚命中后部升降机附近。三处弹孔同时起火，机库里的飞机和弹药连锁爆炸，火焰从升降机井口喷出。', '3発目は後部昇降機付近に命中。3か所同時に火災が起き、格納庫の機体と弾薬が連鎖爆発して昇降機の穴から炎が噴き出した。', 'The third hit near the after elevator. All three holes burst into flame; aircraft and ordnance in the hangar exploded in sequence, with fire jetting from the elevator wells.') },
        { t: '06-04 10:40', approx: true, type: 'move', set: { moving: false, speed: 0, status: 'stopped' },
          text: L('蒸汽管路破裂，主机停止，苍龙停在海上。', '蒸気管が破れて主機が止まり、蒼龍は停止した。', 'Steam lines ruptured; her engines stopped and Sōryū came to a halt.') },
        { t: '06-04 10:45', type: 'abandon', set: { status: 'abandoned' },
          text: L('柳本柳作舰长下令弃舰，本人留在舰桥上。幸存者转移到驱逐舰矶风、滨风。', '柳本柳作艦長は総員退去を命じ、自らは艦橋に残った。生存者は駆逐艦磯風・浜風に移った。', 'Captain Yanagimoto ordered abandon ship and stayed on the bridge himself. Survivors were taken off by the destroyers Isokaze and Hamakaze.') },
        { t: '06-04 19:13', type: 'sunk', set: { status: 'sunk', fire: 0 },
          text: L('苍龙沉没，阵亡约711人。', '蒼龍沈没、戦死約711人。', 'Sōryū sank with about 711 men.') }
      ]
    },
    {
      id: 'hiryu', battle: 'midway', side: 'jp',
      name: L('飞龙', '飛龍', 'Hiryū'), type: L('航空母舰（飞龙级）', '航空母艦（飛龍型）', 'Aircraft carrier (Hiryū class)'),
      shape: { len: 227.4, island: { side: -1, at: 0.45 }, elev: [0.17, 0.48, 0.8] },
      killed: 389, fate: L('6月5日约09:00沉没（己方鱼雷自沉后）', '6月5日9時ごろ沈没（味方魚雷による処分後）', 'Sank around 09:00 on 5 June after being scuttled'),
      summary: L('上午幸免于难，两次放出攻击队重创约克城。傍晚被四枚炸弹集中命中前部，前部升降机板被掀起抛向舰桥。',
        '午前の攻撃を免れ、2度攻撃隊を出してヨークタウンを大破させた。夕刻、前部に爆弾4発が集中し、前部昇降機の床板が吹き上がって艦橋に叩きつけられた。',
        'Spared in the morning, she launched two strikes that crippled Yorktown. That evening four bombs struck her forward deck; the forward elevator platform was blown up against the island.'),
      events: [
        { t: '06-04 10:54', type: 'info', set: { status: 'ok' },
          text: L('另外三艘航母起火时，飞龙位于北方未被发现。山口多闻放出小林道雄的18架九九舰爆，13:31又放出友永丈市的10架九七舰攻。', '他の3隻が炎上するなか、北方にいた飛龍は発見されなかった。山口多聞は10時54分に小林道雄の艦爆18機、13時31分に友永丈市の艦攻10機を発進させた。', 'While the other three burned, Hiryū, farther north, went unseen. Yamaguchi launched Kobayashi Michio\'s 18 dive-bombers at 10:54 and Tomonaga Jōichi\'s 10 torpedo planes at 13:31.') },
        { t: '06-04 17:03', type: 'hit', at: [0.18, 0], set: { fire: 2, status: 'fire' },
          text: L('企业号（含约克城借降的VB-3）的俯冲轰炸机找到飞龙。第一枚命中前部升降机，升降机板被掀起抛向舰桥。', 'エンタープライズ（ヨークタウンから移ったVB-3を含む）の急降下爆撃隊が飛龍を発見。1発目は前部昇降機に命中し、昇降機の床板が吹き上がって艦橋に叩きつけられた。', 'Enterprise\'s dive-bombers (with Yorktown\'s VB-3 aboard) found Hiryū. The first bomb hit the forward elevator, hurling its platform against the island.') },
        { t: '06-04 17:04', type: 'hit', at: [0.25, -0.2] , text: L('第二枚命中前部飞行甲板。', '2発目は前部飛行甲板に命中。', 'The second hit the forward flight deck.') },
        { t: '06-04 17:04', type: 'hit', at: [0.31, 0.2], text: L('第三枚命中前部飞行甲板。', '3発目は前部飛行甲板に命中。', 'The third hit the forward flight deck.') },
        { t: '06-04 17:05', type: 'hit', at: [0.4, 0], set: { fire: 3 },
          text: L('第四枚命中舰体中前部。前部机库燃起大火，但主机未受损，飞龙仍以高速航行。', '4発目は艦の中央前寄りに命中。前部格納庫が大火災となったが主機は無事で、飛龍は高速で航行を続けた。', 'The fourth struck forward of amidships. The forward hangar was ablaze, but her engines were intact and Hiryū kept steaming at high speed.') },
        { t: '06-04 21:23', approx: true, type: 'move', set: { moving: false, speed: 0, status: 'stopped' },
          text: L('火势和浓烟侵入机舱，主机停止。损管队仍在通宵灭火。', '火災と煙が機関室に及んで主機が止まった。応急班は夜通し消火を続けた。', 'Fire and smoke reached the engine rooms and her engines stopped. Damage-control teams fought the fires through the night.') },
        { t: '06-05 02:30', approx: true, type: 'abandon', set: { status: 'abandoned' },
          text: L('山口多闻与加来止男舰长向全舰训话后下令弃舰，两人留在舰上。', '山口多聞と加来止男艦長は総員に訓示したのち退艦を命じ、2人は艦に残った。', 'Yamaguchi and Captain Kaku Tomeo addressed the crew, ordered abandon ship, and stayed aboard.') },
        { t: '06-05 05:10', approx: true, type: 'torp', own: true, at: [0.5, 1], set: { fire: 1 },
          text: L('驱逐舰卷云发射鱼雷自沉处置。但飞龙没有立即沉没——机舱里仍有被困的乘员。', '駆逐艦巻雲が魚雷で処分したが、飛龍はすぐには沈まなかった。機関室にはまだ取り残された乗員がいた。', 'The destroyer Makigumo torpedoed her, but Hiryū did not sink at once — men were still trapped in her engine rooms.') },
        { t: '06-05 07:00', approx: true, type: 'info',
          text: L('轻航母凤翔的侦察机发现飞龙仍浮在海上，甲板上有人。机舱里的约39人后来乘小艇逃生，14天后被美军救起。', '軽空母鳳翔の偵察機が、まだ浮いている飛龍と甲板上の人影を発見した。機関室にいた約39人は後に短艇で脱出し、14日後に米軍に救助された。', 'A scout from the light carrier Hōshō found Hiryū still afloat with men on deck. About 39 engine-room survivors later escaped in a cutter and were picked up by the Americans 14 days later.') },
        { t: '06-05 09:00', approx: true, type: 'sunk', set: { status: 'sunk', fire: 0 },
          text: L('飞龙沉没，山口多闻、加来止男随舰殉没，阵亡约389人。', '飛龍沈没。山口多聞・加来止男は艦と運命を共にし、戦死約389人。', 'Hiryū sank, taking Yamaguchi and Kaku with her; about 389 of her crew died.') }
      ]
    },
    {
      id: 'yorktown', battle: 'midway', side: 'us',
      name: L('约克城号（CV-5）', 'ヨークタウン（CV-5）', 'USS Yorktown (CV-5)'), type: L('航空母舰（约克城级）', '航空母艦（ヨークタウン級）', 'Aircraft carrier (Yorktown class)'),
      shape: { len: 246.7, island: { side: 1, at: 0.42 }, elev: [0.2, 0.47, 0.8] },
      killed: L('约克城约140人，哈曼号约80人', 'ヨークタウン約140人、ハムマン約80人', 'about 140 on Yorktown, about 80 on Hammann'),
      fate: L('6月6日被伊-168击中，6月7日05:01沉没', '6月6日伊168の雷撃を受け、6月7日5時01分沈没', 'Torpedoed by I-168 on 6 June; sank at 05:01 on 7 June'),
      summary: L('美军损管的范例：第一次空袭后一小时多就扑灭火灾、修好甲板、恢复约20节航速，以至日军第二波以为攻击的是另一艘完好的航母。',
        '米海軍の応急作業の手本。最初の空襲から1時間余りで消火し、甲板を補修し、約20ノットまで回復したため、日本の第二次攻撃隊は無傷の別の空母を攻撃していると思い込んだ。',
        'A model of American damage control: little more than an hour after the first attack her fires were out, her deck patched and her speed back to about 20 knots — so the second Japanese wave believed it was attacking a different, undamaged carrier.'),
      events: [
        { t: '06-04 12:05', approx: true, type: 'info', set: { moving: true, status: 'ok' },
          text: L('雷达发现飞龙的小林队来袭。约克城排空油管、注入二氧化碳，护航战斗机拦截，18架九九舰爆中约7架突破。', 'レーダーが飛龍の小林隊を探知。ヨークタウンは燃料管を空にして炭酸ガスを充填し、戦闘機が迎撃したが、艦爆18機のうち約7機が突破した。', 'Radar picked up Kobayashi\'s strike from Hiryū. Yorktown drained her fuel lines and filled them with CO₂; fighters intercepted, but about 7 of the 18 dive-bombers got through.') },
        { t: '06-04 12:11', approx: true, type: 'hit', at: [0.58, 0.3], set: { fire: 2, status: 'fire' },
          text: L('第一枚炸弹命中二号升降机后方的飞行甲板，弹片杀伤了附近的防空炮手，机库起火。', '1発目は第2昇降機後方の飛行甲板に命中し、破片が近くの対空砲員を殺傷、格納庫で火災が起きた。', 'The first bomb hit the flight deck aft of No. 2 elevator; splinters cut down nearby AA gunners and started a hangar fire.') },
        { t: '06-04 12:12', approx: true, type: 'hit', at: [0.44, 0.65],
          text: L('第二枚穿透飞行甲板在烟道内爆炸，多座锅炉熄火，航速迅速下降。', '2発目は飛行甲板を貫いて煙路内で爆発し、複数の缶が消火、速力が急落した。', 'The second pierced the flight deck and burst in the uptakes, snuffing out several boilers; her speed fell away.') },
        { t: '06-04 12:13', approx: true, type: 'hit', at: [0.2, 0],
          text: L('第三枚从前部一号升降机附近穿入，在第四层甲板爆炸，于弹药库旁的储物舱引起大火；前部弹药库被注水防爆。', '3発目は前部第1昇降機付近から第4甲板まで突き抜けて爆発し、弾薬庫隣の倉庫で火災を起こした。前部弾薬庫には注水された。', 'The third went in near the forward No. 1 elevator and exploded on the fourth deck, setting a fire in a storeroom next to the magazines; the forward magazines were flooded as a precaution.') },
        { t: '06-04 12:20', type: 'move', set: { speed: 0, moving: false, status: 'stopped' },
          text: L('锅炉熄火，约克城停在海上。弗莱彻随后移旗重巡阿斯托利亚。', '缶が消え、ヨークタウンは停止した。フレッチャーはのちに旗艦を重巡アストリアに移した。', 'With her boilers out, Yorktown went dead in the water. Fletcher later shifted his flag to the heavy cruiser Astoria.') },
        { t: '06-04 12:40', approx: true, type: 'dc', set: { fire: 0, status: 'hit' },
          text: L('损管队扑灭机库与下层舱室的火灾，用木梁和钢板在约20分钟内补好飞行甲板的弹孔。', '応急班は格納庫と下層の火災を消し止め、木材と鋼板で飛行甲板の弾孔を約20分で塞いだ。', 'Damage-control parties put out the hangar and lower-deck fires and patched the flight-deck hole with timber and steel plate in about twenty minutes.') },
        { t: '06-04 13:40', type: 'move', set: { speed: 19, moving: true },
          text: L('锅炉陆续恢复，航速回升到约19—20节，开始为战斗机加油——日军第二波因此以为找到的是另一艘完好的航母。', '缶が次々に復旧し、速力は約19〜20ノットに回復、戦闘機への給油も始まった。このため日本の第二次攻撃隊は、無傷の別の空母を見つけたと考えた。', 'Boilers came back one by one; she worked up to 19–20 knots and began refuelling fighters — which is why the second Japanese wave thought it had found a different, undamaged carrier.') },
        { t: '06-04 14:42', approx: true, type: 'torp', at: [0.43, -1], set: { speed: 0, moving: false, status: 'stopped' },
          text: L('友永丈市率九七舰攻突入，从左舷投雷。第一枚鱼雷命中左舷中部。', '友永丈市の九七艦攻が突入し左舷から雷撃。1本目が左舷中央部に命中した。', 'Tomonaga\'s torpedo bombers pressed in from the port side. The first torpedo struck her port side amidships.') },
        { t: '06-04 14:43', approx: true, type: 'torp', at: [0.55, -1], set: { list: 17 },
          text: L('第二枚鱼雷命中左舷稍后位置。电力全失、舵卡死，舰体向左倾斜。友永本人在攻击中阵亡。', '2本目が左舷やや後方に命中。電源をすべて失い舵も固着し、艦は左に傾いた。友永自身もこの攻撃で戦死した。', 'A second torpedo hit a little farther aft. All power failed, the rudder jammed and she heeled to port. Tomonaga himself was killed in the attack.') },
        { t: '06-04 14:55', approx: true, type: 'list', set: { list: 26 },
          text: L('左倾迅速增至约26度，失去电力的水泵无法反注水平衡。', '左傾斜は約26度まで急速に増し、電力を失ったポンプでは逆注水ができなかった。', 'Her port list quickly reached about 26 degrees; without power the pumps could not counter-flood.') },
        { t: '06-04 15:00', type: 'abandon', set: { status: 'abandoned' },
          text: L('巴克马斯特舰长担心翻覆，下令弃舰，护航驱逐舰救起乘员。', 'バックマスター艦長は転覆を恐れて総員退去を命じ、護衛の駆逐艦が乗員を救助した。', 'Fearing she would capsize, Captain Buckmaster ordered abandon ship; escorting destroyers picked up the crew.') },
        { t: '06-06 06:00', approx: true, type: 'dc', set: { list: 24, status: 'stopped' },
          text: L('约克城整夜没有沉没。约170人的打捞队登舰，抛弃火炮和重物、扑灭残火，倾斜开始减小；扫雷舰维里奥拖曳，驱逐舰哈曼靠在右舷提供电力和水泵。', 'ヨークタウンは夜を越しても沈まなかった。約170人の救難班が乗り込み、砲や重量物を投棄して残り火を消し、傾斜は減り始めた。掃海艇ヴィレオが曳航し、駆逐艦ハムマンが右舷に横付けして電力とポンプを提供した。', 'Yorktown was still afloat. A salvage party of about 170 went aboard, jettisoning guns and weights and putting out remaining fires; her list began to ease. The minesweeper Vireo took her in tow and the destroyer Hammann lay alongside to starboard supplying power and pumps.') },
        { t: '06-06 13:31', approx: true, type: 'torp', at: [0.5, 1], set: { list: 22 },
          text: L('日军潜艇伊-168（田边弥八）突破警戒线，发射4枚鱼雷：1枚命中哈曼，哈曼断成两截，数分钟内沉没，其深水炸弹在水中爆炸，杀伤大批落水者；2枚从哈曼舰底穿过，命中约克城右舷。', '伊168（田辺弥八）が警戒線を突破して魚雷4本を発射。1本はハムマンに命中し、同艦は真っ二つに折れて数分で沈み、爆雷が水中で爆発して多くの者が死傷した。2本はハムマンの艦底を抜けてヨークタウン右舷に命中した。', 'The submarine I-168 (Tanabe Yahachi) slipped through the screen and fired four torpedoes: one broke Hammann in two and she sank within minutes, her depth charges exploding among the men in the water; two passed under Hammann and hit Yorktown\'s starboard side.') },
        { t: '06-06 13:32', approx: true, type: 'torp', at: [0.62, 1],
          text: L('右舷新的破口反而使倾斜一度减小，但进水已无法控制。', '右舷の新たな破孔でかえって傾斜はいったん減ったが、浸水はもはや止められなかった。', 'The new starboard holes briefly reduced her list, but the flooding was now beyond control.') },
        { t: '06-07 05:01', type: 'sunk', set: { status: 'sunk', fire: 0, list: 0 },
          text: L('约克城向左翻覆沉没。', 'ヨークタウンは左舷に転覆して沈没した。', 'Yorktown rolled over to port and sank.') }
      ]
    }
  ];

  /* ---------- 界面文字 ---------- */
  const UI = {
    zh: { title: '中弹与损管演示', section: '关键舰艇 · 中弹与损管', hint: '点击查看逐步动画', local: '当地时间', tokyo: '东京时间', approx: '约', speed: '航速', list: '倾斜', fire: '火势', status: '状态', killed: '阵亡', fate: '结局', kn: '节', moving: '航行中', stopped: '停车', circling: '原地打转',
      st: { ok: '正常', hit: '受创', fire: '起火', stopped: '停航', abandoned: '已弃舰', sunk: '沉没' }, fireLv: ['无', '小', '大', '失控'], play: '▶ 播放', pause: '❚❚ 暂停', close: '关闭', prev: '上一步', next: '下一步', bow: '舰艏', stern: '舰尾', port: '左舷', stb: '右舷', note: '命中位置为示意；标“约”的时刻为约数。', hits: '命中', killedUnit: '人', nBombs: '炸弹命中 {0} 枚', nTorps: '鱼雷命中 {0} 枚',
      leg: { hit: '炸弹命中', near: '近失弹', torp: '鱼雷', dud: '哑弹', fireL: '火灾' } },
    ja: { title: '被弾と応急の再現', section: '主要艦艇 · 被弾と応急', hint: 'クリックで段階ごとのアニメーション', local: '現地時間', tokyo: '東京時間', approx: '約', speed: '速力', list: '傾斜', fire: '火災', status: '状態', killed: '戦死', fate: '最期', kn: 'ノット', moving: '航行中', stopped: '停止', circling: 'その場で旋回',
      st: { ok: '健在', hit: '損傷', fire: '炎上', stopped: '航行不能', abandoned: '総員退去', sunk: '沈没' }, fireLv: ['なし', '小', '大', '制御不能'], play: '▶ 再生', pause: '❚❚ 一時停止', close: '閉じる', prev: '前へ', next: '次へ', bow: '艦首', stern: '艦尾', port: '左舷', stb: '右舷', note: '命中位置は概略。「約」の時刻はおおよその値。', hits: '命中', killedUnit: '人', nBombs: '爆弾命中 {0}', nTorps: '魚雷命中 {0}', nBombs: '炸弹命中 {0} 枚', nTorps: '鱼雷命中 {0} 枚',
      leg: { hit: '爆弾命中', near: '至近弾', torp: '魚雷', dud: '不発魚雷', fireL: '火災' } },
    en: { title: 'Hits & damage control', section: 'Key ships · hits & damage control', hint: 'click for a step-by-step animation', local: 'local time', tokyo: 'Tokyo time', approx: '≈', speed: 'Speed', list: 'List', fire: 'Fire', status: 'Status', killed: 'Killed', fate: 'Fate', kn: 'kn', moving: 'under way', stopped: 'stopped', circling: 'circling',
      st: { ok: 'Operational', hit: 'Damaged', fire: 'On fire', stopped: 'Dead in water', abandoned: 'Abandoned', sunk: 'Sunk' }, fireLv: ['none', 'small', 'major', 'out of control'], play: '▶ Play', pause: '❚❚ Pause', close: 'Close', prev: 'Previous', next: 'Next', bow: 'bow', stern: 'stern', port: 'port', stb: 'starboard', note: 'Hit positions are schematic; times marked ≈ are approximate.', hits: 'hits', killedUnit: '', nBombs: '{0} bomb hit(s)', nTorps: '{0} torpedo hit(s)',
      leg: { hit: 'Bomb hit', near: 'Near miss', torp: 'Torpedo', dud: 'Dud torpedo', fireL: 'Fire' } }
  };

  const lang = (window.I18N && window.I18N.lang) || 'zh';
  const U = UI[lang];
  const tx = (o) => (o && typeof o === 'object' ? o[lang] || o.zh : o);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmt(t, plus = 0) {
    const [md, hm] = t.split(' ');
    const [m, d] = md.split('-').map(Number), [h, mi] = hm.split(':').map(Number);
    const dt = new Date(Date.UTC(1942, m - 1, d, h + plus, mi));
    const M = dt.getUTCMonth() + 1, D = dt.getUTCDate(), HH = String(dt.getUTCHours()).padStart(2, '0'), MM = String(dt.getUTCMinutes()).padStart(2, '0');
    return lang === 'en' ? `${MON[M - 1]} ${D} ${HH}:${MM}` : `${M}月${D}日 ${HH}:${MM}`;
  }
  const COL = { us: '#1f5fa8', jp: '#c0392b' };

  /* ---------- 状态累积 ---------- */
  function stateAt(ship, i) {
    const s = { fire: 0, speed: null, moving: true, list: 0, status: 'ok', hits: [] };
    ship.events.slice(0, i + 1).forEach((e, k) => {
      if (['hit', 'near', 'torp', 'dud', 'boom'].includes(e.type)) s.hits.push({ ...e, k });
      if (e.set) Object.assign(s, e.set);
    });
    return s;
  }

  /* ---------- 弹窗 ---------- */
  let root, ship, idx = 0, timer = null;
  function build() {
    root = document.createElement('div');
    root.id = 'dmg';
    root.hidden = true;
    root.innerHTML = `
      <div class="dmg-box" role="dialog" aria-modal="true">
        <header class="dmg-head"><div><div class="dmg-kicker"></div><h2></h2><div class="dmg-type"></div></div>
          <button class="dmg-x" aria-label="${U.close}">✕</button></header>
        <div class="dmg-main">
          <div class="dmg-stage"><svg viewBox="0 0 900 300" preserveAspectRatio="xMidYMid meet"></svg></div>
          <aside class="dmg-gauges">
            <div class="g"><em>${U.status}</em><b class="g-status"></b></div>
            <div class="g"><em>${U.speed}</em><b class="g-speed"></b></div>
            <div class="g"><em>${U.fire}</em><div class="g-firebar"><i></i></div><b class="g-fire"></b></div>
            <div class="g"><em>${U.list}</em><svg class="g-listsvg" viewBox="-60 -40 120 80"><path class="sea" d="M-60,8H60V40H-60Z"/><g class="hullx"><path d="M-30,-14H30L24,14Q0,22 -24,14Z"/><path class="deck" d="M-34,-18H34V-14H-34Z"/></g><line class="wl" x1="-60" x2="60" y1="8" y2="8"/></svg><b class="g-list"></b></div>
            <div class="g g-small"><em>${U.killed}</em><b class="g-killed"></b></div>
            <div class="g g-small"><em>${U.fate}</em><b class="g-fate"></b></div>
          </aside>
        </div>
        <div class="dmg-now"><div class="dmg-time"></div><p class="dmg-text"></p></div>
        <div class="dmg-ctl"><button data-d="-1" aria-label="${U.prev}">◀</button><button class="dmg-play">${U.play}</button><button data-d="1" aria-label="${U.next}">▶</button><ol class="dmg-steps"></ol></div>
        <footer class="dmg-note"></footer>
      </div>`;
    document.body.appendChild(root);
    root.addEventListener('click', (e) => {
      if (e.target === root || e.target.closest('.dmg-x')) return close();
      const d = e.target.closest('[data-d]'); if (d) { stop(); go(idx + +d.dataset.d); }
      const st = e.target.closest('[data-i]'); if (st) { stop(); go(+st.dataset.i); }
      if (e.target.closest('.dmg-play')) (timer ? stop() : play());
    });
    document.addEventListener('keydown', (e) => {
      if (root.hidden) return;
      if (e.key === 'Escape') { close(); e.stopImmediatePropagation(); }
      else if (e.key === 'ArrowRight') { stop(); go(idx + 1); e.stopImmediatePropagation(); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { stop(); go(idx - 1); e.stopImmediatePropagation(); e.preventDefault(); }
      else if (e.key === ' ') { timer ? stop() : play(); e.stopImmediatePropagation(); e.preventDefault(); }
    }, true);
  }

  /* 舰体几何：舰艏朝右 */
  const X0 = 80, X1 = 820, CY = 150;
  let geo;
  function shipGeo(sh) {
    const maxLen = 262, len = ((X1 - X0) * sh.len) / maxLen;
    const bow = X0 + (X1 - X0 + len) / 2, stern = bow - len;
    const half = len * 0.075;
    return { len, bow, stern, half, x: (f) => bow - f * len, y: (s) => CY + s * half };
  }
  function hullPath(g) {
    const { bow, stern, half, len } = g, taper = len * 0.16;
    return `M${stern},${CY - half * 0.85} Q${stern - 6},${CY} ${stern},${CY + half * 0.85} L${bow - taper},${CY + half} Q${bow - taper * 0.3},${CY + half * 0.75} ${bow},${CY} Q${bow - taper * 0.3},${CY - half * 0.75} ${bow - taper},${CY - half} Z`;
  }

  function drawStatic() {
    const svg = d3.select(root).select('.dmg-stage svg');
    svg.selectAll('*').remove();
    geo = shipGeo(ship.shape);
    const g = geo, sh = ship.shape;
    const defs = svg.append('defs');
    const rg = defs.append('radialGradient').attr('id', 'fireGrad');
    rg.append('stop').attr('offset', '0%').attr('stop-color', '#fff3b0');
    rg.append('stop').attr('offset', '35%').attr('stop-color', '#ff9b2f');
    rg.append('stop').attr('offset', '75%').attr('stop-color', '#d8361b').attr('stop-opacity', 0.75);
    rg.append('stop').attr('offset', '100%').attr('stop-color', '#d8361b').attr('stop-opacity', 0);
    const fg = defs.append('radialGradient').attr('id', 'floodGrad');
    fg.append('stop').attr('offset', '0%').attr('stop-color', '#2f6db0').attr('stop-opacity', 0.75);
    fg.append('stop').attr('offset', '100%').attr('stop-color', '#2f6db0').attr('stop-opacity', 0);
    svg.append('rect').attr('class', 'sea').attr('width', 900).attr('height', 300);
    const wake = svg.append('g').attr('class', 'wake');
    wake.append('path').attr('d', `M${g.stern - 4},${CY - g.half * 0.7} L${X0 - 70},${CY - g.half * 1.8} M${g.stern - 4},${CY + g.half * 0.7} L${X0 - 70},${CY + g.half * 1.8}`);
    const hull = svg.append('g').attr('class', 'hullg');
    hull.append('path').attr('class', 'hull').attr('d', hullPath(g));
    const fdA = g.x(0.04), fdB = g.x(0.97);
    hull.append('rect').attr('class', 'fdeck').attr('x', fdB).attr('y', CY - g.half * 0.82).attr('width', fdA - fdB).attr('height', g.half * 1.64);
    hull.append('line').attr('class', 'cl').attr('x1', fdB + 4).attr('x2', fdA - 4).attr('y1', CY).attr('y2', CY);
    sh.elev.forEach((f) => hull.append('rect').attr('class', 'elev').attr('x', g.x(f) - g.half * 0.55).attr('y', CY - g.half * 0.5).attr('width', g.half * 1.1).attr('height', g.half));
    const iy = sh.island.side < 0 ? CY - g.half * 1.12 : CY + g.half * 0.62;
    hull.append('rect').attr('class', 'island').attr('x', g.x(sh.island.at) - g.len * 0.035).attr('y', iy).attr('width', g.len * 0.07).attr('height', g.half * 0.5).attr('rx', 2);
    // 标注
    const ann = svg.append('g').attr('class', 'ann');
    ann.append('text').attr('x', g.bow + 10).attr('y', CY + 4).text(U.bow);
    ann.append('text').attr('x', g.stern - 10).attr('y', CY + 4).attr('text-anchor', 'end').text(U.stern);
    ann.append('text').attr('x', (g.bow + g.stern) / 2).attr('y', CY - g.half - 22).attr('text-anchor', 'middle').text(`▲ ${U.port}`);
    ann.append('text').attr('x', (g.bow + g.stern) / 2).attr('y', CY + g.half + 32).attr('text-anchor', 'middle').text(`▼ ${U.stb}`);
    ann.append('text').attr('class', 'len').attr('x', 890).attr('y', 290).attr('text-anchor', 'end').text(`${sh.len} m`);
    svg.append('g').attr('class', 'flood');
    svg.append('g').attr('class', 'fires');
    svg.append('g').attr('class', 'marks');
    svg.append('g').attr('class', 'fx');
    svg.append('g').attr('class', 'boats');
  }

  function render(animate) {
    const s = stateAt(ship, idx), e = ship.events[idx];
    const svg = d3.select(root).select('.dmg-stage svg'), g = geo;
    const hp = (at) => [g.x(at[0]), g.y(at[1])];
    const sunk = s.status === 'sunk';

    svg.select('.hullg').transition().duration(animate ? 1200 : 0).attr('opacity', sunk ? 0.12 : 1);
    svg.select('.wake').attr('opacity', s.moving && !sunk ? 1 : 0);

    // 命中标记
    const marks = svg.select('.marks').selectAll('g.mk').data(s.hits, (d) => d.k);
    const en = marks.enter().append('g').attr('class', (d) => 'mk t-' + d.type);
    en.each(function (d) {
      const m = d3.select(this), [x, y] = hp(d.at);
      m.attr('transform', `translate(${x},${y})`);
      if (d.type === 'near') m.append('circle').attr('class', 'splash').attr('r', 9);
      else if (d.type === 'torp' || d.type === 'dud') {
        const side = d.at[1] < 0 ? -1 : 1;
        m.append('line').attr('class', 'track').attr('x1', -40).attr('y1', side * 70).attr('x2', 0).attr('y2', 0);
        m.append('path').attr('class', 'tstar').attr('d', d.type === 'dud' ? 'M-4,-4L4,4M4,-4L-4,4' : d3.symbol(d3.symbolStar, 120)());
      } else if (d.type === 'boom') m.append('circle').attr('class', 'boomring').attr('r', 4);
      else { m.append('path').attr('class', 'crater').attr('d', d3.symbol(d3.symbolStar, 150)()); }
      if (d.type !== 'boom') {
        const n = s.hits.filter((h) => h.type !== 'boom' && h.k <= d.k).length;
        m.append('text').attr('class', 'num').attr('x', 9).attr('y', -8).text(n);
      }
    });
    marks.exit().remove();
    if (animate && ['hit', 'near', 'torp', 'dud', 'boom'].includes(e.type)) {
      const [x, y] = e.at ? hp(e.at) : [(g.bow + g.stern) / 2, CY];
      const fx = svg.select('.fx');
      if (e.type === 'hit' || e.type === 'near') {
        fx.append('circle').attr('class', 'shadow').attr('cx', x).attr('cy', y).attr('r', 46).attr('opacity', 0)
          .transition().duration(650).attr('r', 3).attr('opacity', 0.7).remove();
      }
      if (e.type === 'torp' || e.type === 'dud') {
        const side = e.at[1] < 0 ? -1 : 1;
        fx.append('line').attr('class', 'tmove').attr('x1', x - 140).attr('y1', y + side * 240).attr('x2', x - 140).attr('y2', y + side * 240)
          .transition().duration(700).attr('x2', x).attr('y2', y).transition().duration(400).attr('opacity', 0).remove();
      }
      const delay = e.type === 'torp' || e.type === 'dud' ? 700 : e.type === 'boom' ? 0 : 650;
      if (e.type !== 'dud') {
        const big = e.type === 'boom' ? 80 : e.type === 'torp' ? 46 : 34;
        fx.append('circle').attr('class', e.type === 'near' || e.type === 'torp' ? 'spray' : 'flash').attr('cx', x).attr('cy', y).attr('r', 2).attr('opacity', 0)
          .transition().delay(delay).duration(80).attr('opacity', 1).transition().duration(600).attr('r', big).attr('opacity', 0).remove();
      }
      svg.select('.marks').selectAll('g.mk').filter((d) => d.k === idx).attr('opacity', 0).transition().delay(delay).duration(200).attr('opacity', 1);
      d3.select(root).select('.dmg-stage').classed('shake', false);
      if (e.type !== 'near' && e.type !== 'dud') setTimeout(() => { const st = root.querySelector('.dmg-stage'); st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake'); }, delay);
    }

    // 进水
    const floods = sunk ? [] : s.hits.filter((h) => h.type === 'torp');
    svg.select('.flood').selectAll('ellipse').data(floods, (d) => d.k).join(
      (en2) => en2.append('ellipse').attr('fill', 'url(#floodGrad)').attr('cx', (d) => hp(d.at)[0]).attr('cy', (d) => CY + d.at[1] * g.half * 0.55).attr('rx', 0).attr('ry', 0)
        .call((sel) => sel.transition().delay(animate ? 800 : 0).duration(animate ? 900 : 0).attr('rx', g.len * 0.09).attr('ry', g.half * 0.7)),
      (up) => up, (ex) => ex.remove());

    // 火势
    const lvl = sunk ? 0 : s.fire;
    const seeds = [];
    s.hits.filter((h) => h.type === 'hit' || h.type === 'boom').forEach((h) => {
      seeds.push({ id: 'f' + h.k, x: hp(h.at)[0], y: hp([h.at[0], h.at[1] * 0.6])[1] });
      if (lvl >= 3) [-0.06, 0.06].forEach((o, j) => seeds.push({ id: `f${h.k}s${j}`, x: g.x(Math.min(0.97, Math.max(0.03, h.at[0] + o))), y: CY + (j ? 1 : -1) * g.half * 0.3 }));
    });
    const fires = lvl ? seeds : [];
    const R = [0, 14, 26, 38][lvl];
    svg.select('.fires').selectAll('g.fire').data(fires, (d) => d.id).join(
      (en3) => {
        const fgp = en3.append('g').attr('class', 'fire').attr('transform', (d) => `translate(${d.x},${d.y})`);
        fgp.append('circle').attr('class', 'flame').attr('fill', 'url(#fireGrad)').attr('r', 0);
        for (let k = 0; k < 3; k++) fgp.append('circle').attr('class', 'smoke s' + k).attr('r', 6 + k * 3);
        return fgp;
      },
      (up) => up,
      (ex) => ex.transition().duration(animate ? 700 : 0).attr('opacity', 0).remove()
    ).select('.flame').transition().delay(animate && e.type === 'hit' ? 700 : 0).duration(animate ? 900 : 0).attr('r', (d, i) => R * (0.8 + ((i * 37) % 5) / 10));

    // 弃舰：救生艇离开
    const boats = svg.select('.boats');
    boats.selectAll('*').remove();
    if (s.status === 'abandoned' || s.status === 'sunk') {
      d3.range(9).forEach((k) => {
        const x0 = g.x(0.15 + k * 0.09), side = k % 2 ? 1 : -1;
        const c = boats.append('circle').attr('class', 'boat').attr('r', 2.6).attr('cx', x0).attr('cy', CY + side * g.half * 1.05);
        const ty = CY + side * (g.half * 1.05 + 30 + (k % 3) * 12);
        if (animate && e.type === 'abandon') c.transition().duration(2200).attr('cy', ty); else c.attr('cy', ty);
      });
    }
    if (animate && sunk) {
      svg.select('.fx').append('ellipse').attr('class', 'ripple').attr('cx', (g.bow + g.stern) / 2).attr('cy', CY).attr('rx', g.len * 0.3).attr('ry', g.half)
        .attr('opacity', 0.8).transition().duration(2200).attr('rx', g.len * 0.62).attr('ry', g.half * 2.6).attr('opacity', 0).remove();
    }

    // 仪表
    const q = (c) => root.querySelector(c);
    q('.g-status').textContent = U.st[s.status];
    q('.g-status').className = 'g-status st-' + s.status;
    q('.g-speed').textContent = sunk ? '—' : !s.moving ? U.stopped : s.speed ? `≈${s.speed} ${U.kn}` : ship.id === 'akagi' && s.status !== 'ok' && idx >= 3 ? U.circling : U.moving;
    q('.g-fire').textContent = U.fireLv[lvl];
    q('.g-firebar i').style.width = (lvl / 3) * 100 + '%';
    q('.g-list').textContent = `${s.list}°`;
    d3.select(q('.hullx')).transition().duration(animate ? 900 : 0).attr('transform', `rotate(${sunk ? 0 : -s.list}) translate(0,${sunk ? 30 : 0})`).attr('opacity', sunk ? 0.25 : 1);

    // 文字
    q('.dmg-time').innerHTML = `<b>${e.approx ? U.approx + ' ' : ''}${fmt(e.t)}</b> <span>${U.local}</span> · <small>${U.tokyo} ${fmt(e.t, 21)}</small>`;
    q('.dmg-text').textContent = tx(e.text);
    root.querySelectorAll('.dmg-steps li').forEach((li, k) => { li.classList.toggle('cur', k === idx); li.classList.toggle('past', k < idx); });
    const cur = root.querySelector('.dmg-steps li.cur'); if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    q('.dmg-play').textContent = timer ? U.pause : U.play;
  }

  function go(i) {
    const n = ship.events.length;
    i = Math.max(0, Math.min(n - 1, i));
    const forward = i === idx + 1;
    idx = i;
    render(forward);
  }
  function play() {
    if (idx >= ship.events.length - 1) { idx = -1; drawStatic(); }
    const step = () => {
      if (idx >= ship.events.length - 1) { stop(); return; }
      go(idx + 1);
      timer = setTimeout(step, 3600);
      root.querySelector('.dmg-play').textContent = U.pause;
    };
    timer = 1; step();
  }
  function stop() { if (timer && timer !== 1) clearTimeout(timer); timer = null; if (root) root.querySelector('.dmg-play').textContent = U.play; }

  function open(id) {
    const s = SHIPS.find((x) => x.id === id); if (!s) return;
    if (!root) build();
    ship = s; idx = 0;
    const q = (c) => root.querySelector(c);
    q('.dmg-kicker').textContent = U.title;
    q('h2').textContent = tx(s.name);
    q('h2').style.color = COL[s.side];
    q('.dmg-type').textContent = tx(s.type);
    q('.g-killed').textContent = typeof s.killed === 'number' ? `${s.killed.toLocaleString()} ${U.killedUnit}` : tx(s.killed);
    q('.g-fate').textContent = tx(s.fate);
    q('.dmg-note').textContent = `${tx(s.summary)}  ${U.note}`;
    q('.dmg-steps').innerHTML = s.events.map((e, k) => {
      const [md, hm] = e.t.split(' '), prev = k ? s.events[k - 1].t.split(' ')[0] : null;
      const day = md !== prev ? `<small>${+md.split('-')[0]}/${+md.split('-')[1]}</small>` : '';
      return `<li data-i="${k}" class="k-${e.type}" title="${tx(e.text).slice(0, 60)}…">${day}<time>${e.approx ? '≈' : ''}${hm}</time><i></i></li>`;
    }).join('');
    root.hidden = false;
    document.body.classList.add('dmg-open');
    drawStatic();
    render(false);
    setTimeout(play, 600);
    const u = new URLSearchParams(location.search); u.set('ship', id); history.replaceState(null, '', '?' + u);
  }
  function close() {
    stop(); root.hidden = true; document.body.classList.remove('dmg-open');
    const u = new URLSearchParams(location.search); u.delete('ship'); history.replaceState(null, '', '?' + u);
  }

  /* 面板卡片 */
  function cards(battleId) {
    const list = SHIPS.filter((s) => s.battle === battleId);
    if (!list.length) return '';
    return `<h3 class="p-sec">${U.section} <small>${U.hint}</small></h3><div class="dmg-cards">${list.map((s) => {
      const bombs = s.events.filter((e) => e.type === 'hit').length, torps = s.events.filter((e) => e.type === 'torp' && !e.own).length;
      const tally = [bombs && U.nBombs.replace('{0}', bombs), torps && U.nTorps.replace('{0}', torps)].filter(Boolean).join(' · ');
      return `<button data-ship="${s.id}" style="--c:${COL[s.side]}"><b>${tx(s.name)}</b><span>${tally}</span><span>${tx(s.fate)}</span></button>`;
    }).join('')}</div>`;
  }

  window.DAMAGE = { SHIPS, open, close, cards };
})();
