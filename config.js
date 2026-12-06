// PROTOTYPE - NOT FOR PRODUCTION
// Question: 一週養下來，轉輪戰鬥是不是讓人覺得「組出來的」而不是「賭出來的」，而且看得到自己變強？
// Date: 2026-12-04
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- 一週的節奏 ----
  days:            { value: 36, min: 7, max: 60, step: 1 },   // 一世幾天；最後一天過完沒逃出去就問斬
  season_len:      { value: 9,  min: 2, max: 15, step: 1 },   // 一季幾天（春夏秋冬）
  steps_per_day:   { value: 8,  min: 6, max: 12, step: 1 },   // 一天幾步（早上 0-2、午後 3-5、晚上 6-7）
  noon_step:       { value: 3,  min: 2, max: 5,  step: 1 },   // 第幾步進入午後
  dusk_step:       { value: 6,  min: 4, max: 9,  step: 1 },   // 第幾步進入晚上

  // ---- 素質與養成 ----
  start_stat:      { value: 5,  min: 1, max: 20, step: 1 },   // 力／體／氣 起始
  train_gain:      { value: 2,  min: 1, max: 6,  step: 1 },   // 練功一次加幾點
  train_steps:     { value: 2,  min: 1, max: 4,  step: 1 },   // 練功花幾步
  drill_exp:       { value: 3,  min: 1, max: 10, step: 1 },   // 練招一次加的熟練經驗（每門一天一次）
  drill_steps:     { value: 1,  min: 1, max: 3,  step: 1 },
  fatigue_train:   { value: 2,  min: 0, max: 5,  step: 1 },   // 練功加的疲勞
  fatigue_drill:   { value: 1,  min: 0, max: 5,  step: 1 },   // 練招加的疲勞
  fatigue_half:    { value: 3,  min: 1, max: 10, step: 1 },   // 疲勞到這裡起，練的效果減半
  fatigue_max:     { value: 5,  min: 2, max: 12, step: 1 },   // 疲勞到這裡就不能再練
  hp_base:         { value: 35, min: 5, max: 80, step: 1 },   // 氣血 = hp_base + 體 × hp_per_body + hp_per_lvl × max(0, 學會的武學最高熟練級 − 2)
  hp_per_body:     { value: 2,  min: 1, max: 10, step: 1 },
  hp_per_lvl:      { value: 24, min: 0, max: 60, step: 1 },   // 精通起每級氣血（取學會的武學裡最高熟練級，不加總）
  qi_base:         { value: 10, min: 0, max: 60, step: 1 },   // 內力 = qi_base + 氣 × qi_per_qi
  qi_per_qi:       { value: 4,  min: 1, max: 10, step: 1 },

  // ---- 銀兩、藥材、傷勢、警戒 ----
  start_silver:    { value: 10, min: 0, max: 50, step: 1 },
  work_silver:     { value: 6,  min: 1, max: 20, step: 1 },   // 做工賺幾兩
  work_steps:      { value: 2,  min: 1, max: 4,  step: 1 },
  work_alert:      { value: 5,  min: 0, max: 20, step: 1 },   // 做工降幾點警戒
  herb_price:      { value: 8,  min: 1, max: 30, step: 1 },   // 一份藥材幾兩
  herb_heal:       { value: 3,  min: 1, max: 10, step: 1 },   // 敷一次藥降幾點傷勢
  sleep_heal:      { value: 1,  min: 0, max: 5,  step: 1 },   // 睡一晚降幾點傷勢
  injury_max:      { value: 10, min: 4, max: 20, step: 1 },   // 傷勢到頂再受傷就死
  injury_hp_pct:   { value: 5,  min: 0, max: 10, step: 1 },   // 每點傷勢，開打時氣血少幾 %
  fight_alert:     { value: 10, min: 0, max: 30, step: 1 },   // 找碴打架（小架）每場加幾點警戒；警戒高了晚上會查房、越獄起始疑心也高

  // ---- 轉輪 ----
  reel_total:      { value: 20, min: 10, max: 40, step: 1 },  // 每格抽的總權重（每解一層心結少 1：去掉一格虛招）
  fist_w:          { value: 5,  min: 0, max: 10, step: 1 },   // 拳腳權重
  dodge_w:         { value: 2,  min: 0, max: 10, step: 1 },   // 閃身權重
  scrap_w:         { value: 1,  min: 1, max: 4,  step: 1 },   // 一張殘招的權重（換掉一格虛招）
  feint_min:       { value: 1,  min: 0, max: 5,  step: 1 },   // 虛招至少留幾
  scrap_max:       { value: 6,  min: 1, max: 6,  step: 1 },   // 殘招最多幾張
  slots_base:      { value: 5,  min: 1, max: 8,  step: 1 },   // 武學欄最多幾格（一格一門；格數＝min(這個, 學會門數)，規則 2a）
  line_min:        { value: 3,  min: 2, max: 5,  step: 1 },   // 從左連幾格以上成立
  len4_mul:        { value: 1.25, min: 1, max: 3, step: 0.1 }, // 連 4 格的倍率
  len5_mul:        { value: 1.5,  min: 1, max: 4,  step: 0.1 }, // 連 5 格的倍率
  pure_mul:        { value: 2,  min: 1, max: 4,  step: 0.1 }, // 整條同門的倍率
  bet_qi_unit:     { value: 4,  min: 1, max: 20, step: 1 },   // 催勁扣的內力 = 檔位（0～4）× 這個

  // ---- 符號的效果 ----
  fist_dmg:        { value: 2,  min: 0, max: 10, step: 1 },   // 拳腳每格傷害
  dodge_block:     { value: 3,  min: 0, max: 10, step: 1 },   // 閃身每格擋下幾點
  sword_dmg:       { value: 5,  min: 1, max: 15, step: 1 },   // 劍：每格傷害
  palm_dmg:        { value: 4,  min: 1, max: 15, step: 1 },   // 拳掌：每格傷害，整條線破防
  step_dmg:        { value: 3,  min: 0, max: 15, step: 1 },   // 身法：每格傷害
  art_lvl_dmg:     { value: 1,  min: 0, max: 4,  step: 1 },   // 熟練每升一級每格多幾點
  scrap1_dmg:      { value: 6,  min: 1, max: 15, step: 1 },   // 殘招「斷石」每格傷害
  scrap2_dmg:      { value: 3,  min: 1, max: 15, step: 1 },   // 殘招「回馬」每格傷害
  scrap2_bonus:    { value: 8,  min: 0, max: 30, step: 1 },   // 「回馬」在連滿 5 格的線上再加
  scrap3_block:    { value: 4,  min: 0, max: 15, step: 1 },   // 殘招「封穴」對手這拉少打幾點
  scrap4_heal:     { value: 3,  min: 0, max: 15, step: 1 },   // 殘招「養息」回幾點氣血
  scrap6_dmg:      { value: 2,  min: 0, max: 10, step: 1 },   // 殘招「迷蹤」每格傷害（算任何符號）

  // ---- 戰鬥長度 ----
  quick_pulls:     { value: 5,  min: 1, max: 10, step: 1 },   // 找碴快打最多幾拉
  full_pulls:      { value: 20, min: 5, max: 40, step: 1 },   // 擂台最多幾拉

  // ---- 找碴 ----（iteration 37：gang_on 0 時只剩放風場黑三與排名代表對手用 gangFoe）
  gang_on:         { value: 0,  min: 0, max: 1, step: 1 },    // 1＝照舊午後找碴與記仇回來；0＝關掉（iteration 37）
  gang_chance:     { value: 0.6, min: 0, max: 1, step: 0.05 },// 第 2 天起，午後有人找碴的機率（第 1 天一定有）
  gang_pay:        { value: 5,  min: 0, max: 20, step: 1 },   // 付多少銀兩打發
  rogue_from_day:  { value: 4,  min: 1, max: 7,  step: 1 },   // 潑皮第幾天起出現
  lackey_hp:       { value: 70,  min: 3, max: 120, step: 1 },  // 嘍囉氣血 = lackey_hp + 天數 × lackey_hp_day（growth F6）
  lackey_hp_day:   { value: 32, min: 0, max: 50, step: 1 },
  rogue_hp_mul:    { value: 1.2, min: 1, max: 3, step: 0.05 },  // 潑皮氣血 = 嘍囉 × 這個
  thug_hp_mul:     { value: 1.25, min: 1, max: 3, step: 0.05 }, // 幫眾氣血 = 嘍囉 × 這個
  lackey_atk:      { value: 9,  min: 1, max: 15, step: 1 },
  rogue_atk:       { value: 11,  min: 1, max: 15, step: 1 },
  gang_atk_day:    { value: 0.3, min: 0, max: 2, step: 0.1 }, // 找碴的對手每過一天出手 +幾（四捨五入）
  rogue_steal:     { value: 3,  min: 0, max: 10, step: 1 },   // 潑皮打中你搶走幾兩
  quick_lose_injury:{ value: 2, min: 0, max: 6,  step: 1 },   // 快打輸了加幾點傷勢

  // ---- 擂台 ----
  rank_start:      { value: 20, min: 12, max: 40, step: 1 },  // 開局擂台名次
  rank_floor:      { value: 2,  min: 1, max: 20, step: 1 },   // 平常最高爬到第幾名（頭名要走「生死擂連勝」）
  elite_rank:      { value: 11, min: 3, max: 19, step: 1 },   // 爬到這一名時，下一場是精英「第十名・鐵臂」
  rank_win_up:     { value: 3,  min: 1, max: 6,  step: 1 },   // 打贏往上爬幾名
  rank_lose_down:  { value: 1,  min: 0, max: 4,  step: 1 },
  brute_hp:        { value: 130, min: 10, max: 150, step: 1 }, // 擂台第 19 名的氣血
  brute_hp_rank:   { value: 15,  min: 0, max: 40, step: 1 },   // 每往上一名多幾點氣血
  brute_atk:       { value: 12,  min: 1, max: 30, step: 1 },
  brute_atk_rank:  { value: 1, min: 0, max: 3, step: 0.1 },
  brute_guard:     { value: 16, min: 0, max: 60, step: 1 },   // 格擋擋下幾點（再隨名次加）
  heavy_mul:       { value: 2.5, min: 1, max: 5, step: 0.1 }, // 蓄力之後重擊是普通攻擊的幾倍
  arena_reward:    { value: 6,  min: 0, max: 30, step: 1 },   // 打贏的賞銀（再加名次差）
  arena_lose_injury:{ value: 3, min: 0, max: 8,  step: 1 },
  low_hp_injury:   { value: 1,  min: 0, max: 4,  step: 1 },   // 打贏但氣血剩不到三成，加幾點傷勢
  // 第十名・鐵臂（擂台中段的精英關）
  boss_hp:         { value: 1000, min: 50, max: 2000, step: 10 },// 擂台第十名・鐵臂
  boss_atk:        { value: 28, min: 3, max: 40, step: 1 },
  boss_guard:      { value: 50, min: 0, max: 120, step: 1 },

  // 第 9～6 名：鐵臂往上接；第 5 名精英擋路；第 4～2 名（growth-and-foe-curve 規則 7、F5）
  top_hp_rank:     { value: 20, min: 0, max: 100, step: 1 },   // 第 9～6 名：每往上一名比鐵臂多幾點氣血
  top_atk_rank:    { value: 1,  min: 0, max: 3, step: 1 },     // 第 9～2 名：每往上一名出手 +幾
  top_guard_rank:  { value: 3,  min: 0, max: 10, step: 1 },    // 第 9～2 名：每往上一名格擋 +幾
  elite5_rank:     { value: 5,  min: 2, max: 9, step: 1 },     // 第幾名是第二個精英（擋路、精英固定循環）
  elite5_mul:      { value: 1.08, min: 1, max: 1.3, step: 0.01 },// 第 5 名氣血 = 第 6 名 × 這個
  elite5_atk:      { value: 5,  min: 0, max: 15, step: 1 },    // 第 5 名出手 = 第 6 名 + 這個
  elite5_guard:    { value: 65, min: 0, max: 120, step: 1 },   // 第 5 名格擋（第 4～2 名再隨名次加）
  top_hp_rank_hi:  { value: 15, min: 0, max: 60, step: 1 },    // 第 4～2 名：每往上一名比第 5 名多幾點氣血
  champ_hp:        { value: 1400, min: 100, max: 3000, step: 10 }, // 擂台頭名（生死擂連勝的最後一戰）
  champ_atk:       { value: 40, min: 5, max: 80, step: 1 },
  champ_guard:     { value: 80, min: 0, max: 300, step: 5 },
  deputy_hp:       { value: 1500, min: 100, max: 4000, step: 10 },// 副典獄長（殺穿獄卒隊）
  deputy_atk:      { value: 45, min: 5, max: 90, step: 1 },
  deputy_guard:    { value: 100, min: 0, max: 400, step: 5 },
  warden_hp:       { value: 3800, min: 300, max: 9999, step: 50 },// 典獄長（冬天下戰書；一世之內本來就很難打）
  warden_atk:      { value: 60, min: 5, max: 150, step: 1 },
  warden_guard:    { value: 200, min: 0, max: 800, step: 10 },
  thug_from_day:   { value: 8,  min: 2, max: 36, step: 1 },   // 幫眾（找碴的硬手）第幾天起出現
  thug_only_day:   { value: 21, min: 2, max: 36, step: 1 },   // 第幾天起找碴的都是幫眾
  thug_atk:        { value: 16,  min: 1, max: 40, step: 1 },

  // ---- 越獄 ----
  stage2_day:      { value: 10, min: 1, max: 36, step: 1 },   // 關鍵物階段第幾天起做得了（夏）
  stage3_day:      { value: 19, min: 1, max: 36, step: 1 },   // 準備階段第幾天起做得了（秋）；執行接著準備做
  winter_day:      { value: 28, min: 1, max: 36, step: 1 },   // 冬天第幾天起：下戰書、殺穿獄卒隊
  escape_steps:    { value: 2,  min: 1, max: 4,  step: 1 },   // 白天做一步越獄準備花幾步；夜裡的步驟用掉今晚
  explore_steps:   { value: 2,  min: 1, max: 4,  step: 1 },   // 探索一次花幾步
  risk_pct:        { value: 4,  min: 0, max: 15, step: 0.5 }, // 被發現機率 = 風險 × 這個 % ＋ 警戒 × alert_pct %
  alert_pct:       { value: 0.4, min: 0, max: 2, step: 0.1 },
  detect_cap:      { value: 95, min: 10, max: 100, step: 1 },
  act_fail_alert:  { value: 60, min: 10, max: 100, step: 1 }, // 動手時警戒超過這個，每多 1 點失敗率 +1%
  fail_alert:      { value: 15, min: 0, max: 50, step: 1 },   // 動手失敗加幾點警戒
  solitary_days:   { value: 2,  min: 0, max: 7,  step: 1 },   // 失敗關幾天禁閉
  search_alert:    { value: 60, min: 10, max: 100, step: 1 }, // 警戒到這裡，夜裡會查房、可能沒收東西
  alert_warn:      { value: 30, min: 5, max: 100, step: 1 },  // 警戒到這裡變燈黃（逃亡夜起始疑心到頂）；到 search_alert 變紅（HUD 與人物面板同用）
  alert_decay:     { value: 2,  min: 0, max: 10, step: 1 },   // 每晚警戒自然降幾點
  e24_alert:       { value: 40, min: 0, max: 100, step: 1 },  // 「被趕出去」動手時警戒至少要到這裡
  rich_silver:     { value: 100, min: 10, max: 500, step: 5 },// 富貴脫身：逃出去時身上至少幾兩
  rating_day:      { value: 30, min: 1, max: 36, step: 1 },   // 第幾天以前逃出去，評價加一分
  mid_lvl:         { value: 3,  min: 1, max: 5,  step: 1 },   // 中難度方法要一門武學到幾級（3 = 熟練）
  high_lvl:        { value: 4,  min: 1, max: 5,  step: 1 },   // 高難度方法要一門武學到幾級（4 = 大成）

  // ---- 對手越打越兇、擂台連戰 ----
  rage_pct:        { value: 6,  min: 0, max: 30, step: 1 },    // 對手每拉出手 +%（越打越兇）
  arena_steps:     { value: 1,  min: 1, max: 4, step: 1 },     // 擂台一場花幾步（午後可以連打）
  streak_silver:   { value: 3,  min: 0, max: 20, step: 1 },    // 連戰每多贏一場多給幾兩

  // ---- 高人與心結 ----
  knot_nights:     { value: 2,  min: 1, max: 5,  step: 1 },   // 陪幾晚解第 1 層
  first_master_head:{ value: 1, min: 0, max: 3,  step: 1 },   // 先親近的那位，開局已經陪過幾晚

  // ---- 稱號 ----
  title_master_lvl:{ value: 3,  min: 2, max: 5,  step: 1 },   // 一代宗師／未竟之劍要一門武學練到幾級（3 = 熟練）
  title_master_knots:{ value: 2, min: 1, max: 3, step: 1 },   // 一代宗師要解開幾位高人的心結

  // ---- 動畫（秒） ----
  shake_line:      { value: 4,  min: 0, max: 20, step: 0.5 },  // 打中對手時畫面震多大（像素，依傷害放大）
  shake_hurt:      { value: 7,  min: 0, max: 30, step: 0.5 },  // 被打中時震多大（重擊 ×1.8）
  hitstop:         { value: 0.05, min: 0, max: 0.3, step: 0.01 },// 打中時停格幾秒
  bigwin_lines:    { value: 5,  min: 3, max: 8,  step: 1 },    // 一拉幾條線以上算大招（8 條 = 八線全中）
  banner_time:     { value: 1.5, min: 0.5, max: 4, step: 0.1 },// 大招橫幅停多久（點一下可跳過）
  caption_time:    { value: 2.6, min: 0.5, max: 6, step: 0.1 },
  spin_time:       { value: 0.45, min: 0.1, max: 2, step: 0.05 },
  line_time:       { value: 0.38, min: 0.1, max: 1.5, step: 0.02 },
  enemy_time:      { value: 0.55, min: 0.1, max: 2, step: 0.05 },
  auto_speed:      { value: 2.5, min: 1, max: 6, step: 0.5 },  // 一鍵打完時動畫快幾倍
  // ---- 遊戲感（iteration 11）----
  caught_bribe:    { value: 4,  min: 0, max: 20, step: 1 },   // 被撞見時塞錢：這個數 + 風險
  caught_bluff_pct:{ value: 50, min: 0, max: 100, step: 5 },  // 裝傻混過去的機會 %
  jailer_hp:       { value: 16, min: 5, max: 60, step: 1 },   // 巡夜獄卒氣血（再加天數）
  jailer_atk:      { value: 7,  min: 1, max: 30, step: 1 },   // 巡夜獄卒出手
  esc_alert_mul:   { value: 2,  min: 0, max: 5, step: 0.5 },  // 逃亡夜起始警覺 = 警戒 × 這個
  esc_start_cap:   { value: 60, min: 0, max: 90, step: 5 },   // 起始警覺最多
  esc_sneak_min:   { value: 8,  min: 0, max: 40, step: 1 },   // 悄悄摸過去：警覺最少加
  esc_sneak_max:   { value: 30, min: 5, max: 60, step: 1 },   // 悄悄摸過去：警覺最多加（難度每級再 +10）
  esc_wait_max:    { value: 10, min: 0, max: 30, step: 1 },   // 等巡夜走遠：警覺最多加（多花一刻）
  esc_item_sus:    { value: 3,  min: 0, max: 20, step: 1 },   // 用上準備的東西：警覺加
  esc_bribe:       { value: 8,  min: 0, max: 40, step: 1 },   // 塞給守夜的銀兩
  esc_fight_sus:   { value: 5,  min: 0, max: 30, step: 1 },   // 打昏守夜的贏了：警覺加
  esc_time_spare:  { value: 2,  min: 0, max: 6, step: 1 },    // 天亮前多出幾刻（站數之外）
  esc_dawn_sus:    { value: 20, min: 0, max: 50, step: 5 },   // 天亮後每一步警覺再加
  quest_on:        { value: 0,  min: 0, max: 1, step: 1 },    // 1＝照舊每天早上的短委託；0＝關掉（iteration 37）
  scrap_book_on:   { value: 0,  min: 0, max: 1, step: 1 },    // 1＝第一場勝仗掉一本殘譜（挑一門入門武學）；0＝關掉（使用者 2026-12-06：「突然獲得殘篇這段也拉掉」）
  scrap_pick_on:   { value: 0,  min: 0, max: 1, step: 1 },    // 1＝每晚睡前三選一殘招（換掉一格虛招）；0＝關掉（使用者 2026-12-06：「睡醒也會獲得」也拉掉；舊存檔已有的殘招保留）
  quest_from_day:  { value: 2,  min: 1, max: 10, step: 1 },   // 第幾天起有委託
  quest_chance:    { value: 0.8, min: 0, max: 1, step: 0.05 },// 早上有人來委託的機會
  quest_silver:    { value: 8,  min: 0, max: 40, step: 1 },   // 委託沒東西可給時的銀兩
  grudge_days:     { value: 2,  min: 1, max: 10, step: 1 },   // 記仇的人幾天後回來
  grudge_chance:   { value: 0.6, min: 0, max: 1, step: 0.05 },// 到期後每天午後回來的機會
  grudge_hp_mul:   { value: 1.3, min: 1, max: 3, step: 0.1 }, // 被你打過的人帶人回來：氣血倍數
  grudge_silver:   { value: 10, min: 0, max: 40, step: 1 },   // 打贏回來尋仇的人：賞銀
  night_event_chance: { value: 0.35, min: 0, max: 1, step: 0.05 }, // 夜裡出事的機會
  fire_silver:     { value: 5,  min: 0, max: 30, step: 1 },   // 救火的賞銀
  dream_exp:       { value: 2,  min: 0, max: 10, step: 1 },   // 偷學夢話招式的熟練
  patrol_alert:    { value: 8,  min: 2, max: 30, step: 1 },   // 警戒每多這麼多，走廊多一個獄卒
  anim_time:       { value: 1.2, min: 0.3, max: 3, step: 0.1 },// 練功、做工動作演多久
  // ---- 武學成就感與挑戰榜（iteration 12）----
  ult_lvl:         { value: 4,  min: 2, max: 5, step: 1 },    // 熟練到第幾級解鎖成名絕技（4＝大成）
  ult_len:         { value: 4,  min: 3, max: 5, step: 1 },    // 成名絕技要同一門連幾格（整條同門）
  ult_mul:         { value: 1.5, min: 1, max: 3, step: 0.1 }, // 成名絕技那條線的威力倍數（上限也乘）
  board_size:      { value: 3,  min: 1, max: 6, step: 1 },    // 挑戰榜列出上面幾名
  // ---- 潛入放風場（iteration 14）----
  sneak_speed:       { value: 90,  min: 40, max: 200, step: 5 },   // 主角走路速度（像素／秒）
  guard_speed:       { value: 55,  min: 20, max: 150, step: 5 },   // 獄卒巡邏速度
  guard_speed_alert: { value: 0.8, min: 0, max: 3, step: 0.1 },    // 警戒每點加多少巡邏速度
  guard_chase_mul:   { value: 1.5, min: 1, max: 3, step: 0.1 },    // 起疑追過來時的速度倍數
  guard_pause:       { value: 1.4, min: 0, max: 4, step: 0.1 },    // 走到定點停下來左右看幾秒
  sneak_view:        { value: 150, min: 60, max: 300, step: 10 },  // 燈照得到多遠
  sneak_view_alert:  { value: 2,   min: 0, max: 8, step: 0.5 },    // 警戒每點加多少照明距離
  sneak_fov:         { value: 70,  min: 30, max: 140, step: 5 },   // 燈照的角度（度）
  sneak_near:        { value: 26,  min: 0, max: 60, step: 2 },     // 貼這麼近，背對也會發現
  sneak_sus_rate:    { value: 70,  min: 10, max: 200, step: 5 },   // 被照到時疑心每秒漲多少
  sneak_sus_decay:   { value: 25,  min: 5, max: 100, step: 5 },    // 沒被照到疑心每秒退多少
  sneak_chase:       { value: 45,  min: 10, max: 95, step: 5 },    // 疑心到這裡獄卒就追過來
  sneak_pick_time:   { value: 1.2, min: 0.2, max: 4, step: 0.1 },  // 站著不動幾秒拿到東西
  sneak_pick_mul:    { value: 1.6, min: 1, max: 4, step: 0.1 },    // 拿東西時被照到，疑心漲得更快
  sneak_coin:        { value: 4,   min: 0, max: 20, step: 1 },     // 井邊銅板幾兩
  sneak_clean:       { value: 30,  min: 0, max: 100, step: 5 },    // 疑心最高沒超過這裡算乾淨，警戒 -2
  sneak_caught_risk: { value: 3,   min: 0, max: 10, step: 1 },     // 被逮到時的風險（認了警戒加多少）
  yard_dusk:         { value: 0.42, min: 0, max: 0.8, step: 0.02 }, // 放風場底圖蓋多暗（燈光才看得出來）
  yard_hero_h:       { value: 50, min: 24, max: 90, step: 2 },   // 放風場主角畫多高（像素）
  yard_jailer_h:     { value: 56, min: 24, max: 90, step: 2 },   // 放風場獄卒畫多高（像素）
  main_dusk:         { value: 0.3, min: 0, max: 0.8, step: 0.02 },  // 主畫面牢房底圖蓋多暗
  main_master_h:     { value: 112, min: 60, max: 160, step: 2 },   // 坐著的高人畫多高（站著的單腳仙 ×1.3）
  main_hero_h:       { value: 124, min: 60, max: 180, step: 2 },   // 主畫面小蝦米畫多高
  main_patrol_h:     { value: 78, min: 40, max: 140, step: 2 },    // 走廊巡邏獄卒畫多高
  // ---- 入獄出身（iteration 17）----
  bias_start:        { value: 2,   min: 0, max: 6, step: 1 },     // 出身偏向的素質開局多幾點
  bias_train:        { value: 1,   min: 0, max: 3, step: 1 },     // 練偏向那項素質時多長幾點
  qian_work_mul:     { value: 1.5, min: 1, max: 3, step: 0.1 },   // 錢六做工銀兩倍數
  qian_bribe_mul:    { value: 0.5, min: 0.1, max: 1, step: 0.05 },// 錢六塞錢打幾折
  shi_rank:          { value: 16,  min: 10, max: 20, step: 1 },   // 石鐵牛擂台起始名次
  liu_sneak_mul:     { value: 0.7, min: 0.2, max: 1, step: 0.05 },// 柳三更潛入時疑心漲速倍數
  wish_knots:        { value: 2,   min: 1, max: 3, step: 1 },     // 一代宗師心願顯示的心結目標
  // ---- 戰鬥畫面美術（iteration 18）----
  fight_dusk:        { value: 0.25, min: 0, max: 0.8, step: 0.02 }, // 戰鬥背景蓋多暗
  fight_hero_h:      { value: 150, min: 80, max: 220, step: 2 },    // 戰鬥中自己畫多高
  fight_foe_h:       { value: 158, min: 80, max: 220, step: 2 },    // 戰鬥中對手畫多高（壯漢 ×1.05、典獄長 ×1.12）
  // ---- 放風場的人（iteration 19）----
  yard_npc_h:        { value: 52,  min: 30, max: 90, step: 2 },     // 放風場犯人畫多高
  yard_crowd_r:      { value: 40,  min: 20, max: 80, step: 2 },     // 站多近算混進人堆（燈照到也不起疑）
  sneak_walk_mul:    { value: 0.6, min: 0.1, max: 1, step: 0.05 },  // 只是走路被照到，疑心漲速倍數（拿東西另算）
  yard_watch_cost:   { value: 3,   min: 0, max: 15, step: 1 },      // 請老鬼望風要幾兩
  yard_watch_view:   { value: 0.6, min: 0.2, max: 1, step: 0.05 },  // 望風時獄卒的燈照多遠（倍數）
  yard_trade_price:  { value: 8,   min: 1, max: 30, step: 1 },      // 胖貨郎賣路線東西幾兩一件
  yard_black_hp:     { value: 1.3, min: 0.5, max: 3, step: 0.1 },   // 黑三比一般找碴的耐打幾倍
  // ---- 成名絕技動畫（iteration 20）----
  cutin_time:        { value: 1.9, min: 0.8, max: 4, step: 0.1 },   // 成名絕技動畫整段幾秒（點一下跳過）
  cutin_lines:       { value: 8,   min: 3, max: 8, step: 1 },       // 一拉連到幾條線、有武學就演動畫
  // ---- 伙房與火頭（燎原）（iteration 21）----
  // ---- 古牢深處與苗嬸（十指蠍）（iteration 23）----
  old_light:         { value: 100, min: 50, max: 250, step: 5 },    // 古牢深處看得到身邊多遠
  poison_dmg:        { value: 2,   min: 1, max: 6, step: 1 },       // 每層毒每回合扣幾點（不會退；martial-schools 規則 5）
  // ---- 獄卒房（iteration 24）----
  guardroom_coin:    { value: 6,   min: 0, max: 20, step: 1 },      // 獄卒房桌上的銅板幾兩
  // ---- 井底與寒勁（iteration 25）----
  cold_cut:          { value: 2,   min: 0, max: 6,  step: 1 },      // 對手下一次出手每層寒氣少打多少；出手後寒氣減半
  well_cold_rate:    { value: 4,   min: 1, max: 20, step: 1 },      // 井底每秒冷多少（滿 100 就得爬上去）
  well_coin:         { value: 4,   min: 0, max: 20, step: 1 },      // 井底撿到的銅錢幾兩
  // ---- 轉輪試打與等級章（iteration 28）：只用來顯示，不改戰鬥 ----
  power_samples:     { value: 240, min: 60, max: 1000, step: 20 }, // 試打幾個盤面算平均（越多越準、越慢）
  power_burn_mul:    { value: 2,   min: 0, max: 4,  step: 0.5 },   // 著火折算傷害：燒一次後減半，總共約 2 倍（毒改照 (R＋1)÷2 × poison_dmg）
  // ---- 流派、點數、品階與上限（iteration 29；design/gdd/martial-schools-and-power.md、growth-and-foe-curve.md）----
  // 每條線上限 = cap_base + 線上武學最高熟練級 × cap_per_lvl（＋火候提前量）+ ⌊力量 ÷ cap_str_div⌋ + 線上最高品階 grade_cap + 劍點數 × sword_cap_per_jin
  //   （拳掌另加點數 × palm_cap_per_jin，對手格擋／蓄力那回合再 × palm_guard_cap_per_jin）；成名絕技再 × ult_mul；最後才 × 催勁
  cap_base:          { value: 6,   min: 0, max: 30, step: 1 },      // 上限底數（線上沒有武學時熟練級算 0）
  cap_per_lvl:       { value: 4,   min: 0, max: 12, step: 1 },      // 線上最高熟練級每級上限 +幾
  cap_str_div:       { value: 2,   min: 1, max: 20, step: 1 },      // 力量每幾點上限 +1（力量不再加每格傷害）
  // 每格點數（iteration 37：一門武學＝一種符號；照這門熟練，固定、可小數；× 品階倍率；拳腳、閃身、殘招 0 點）
  jin_lv_1:          { value: 1.5, min: 0.5, max: 4, step: 0.1 },   // 入門每格幾點
  jin_lv_2:          { value: 1.8, min: 0.5, max: 4, step: 0.1 },   // 小成
  jin_lv_3:          { value: 2,   min: 0.5, max: 4, step: 0.1 },   // 精通
  jin_lv_4:          { value: 2.1, min: 0.5, max: 4, step: 0.1 },   // 大成
  jin_lv_5:          { value: 2.2, min: 0.5, max: 4, step: 0.1 },   // 圓滿
  // 品階：1 粗淺功夫（墨灰）、2 上乘武學（苔青）、3 絕世神功（燈金，切片外）
  grade_dmg_1:       { value: 0,   min: 0, max: 10, step: 1 },      // 粗淺功夫每格傷害 +幾
  grade_dmg_2:       { value: 2,   min: 0, max: 10, step: 1 },      // 上乘武學每格傷害 +幾
  grade_dmg_3:       { value: 4,   min: 0, max: 10, step: 1 },      // 絕世神功每格傷害 +幾
  grade_mul_1:       { value: 1,   min: 0.5, max: 4, step: 0.1 },   // 粗淺功夫點數倍率
  grade_mul_2:       { value: 1.5, min: 0.5, max: 4, step: 0.1 },   // 上乘武學點數倍率
  grade_mul_3:       { value: 2,   min: 0.5, max: 4, step: 0.1 },   // 絕世神功點數倍率
  grade_cap_1:       { value: 0,   min: 0, max: 20, step: 1 },      // 線上最高品階是粗淺功夫：上限 +幾
  grade_cap_2:       { value: 3,   min: 0, max: 20, step: 1 },      // …上乘武學
  grade_cap_3:       { value: 6,   min: 0, max: 20, step: 1 },      // …絕世神功
  // 六流派每點效果（點數已含品階倍率；每條線每門算完後四捨五入）
  sword_dmg_per_jin: { value: 1,   min: 0, max: 5, step: 0.5 },     // 劍：這條線原始傷害 +幾
  sword_cap_per_jin: { value: 2,   min: 0, max: 8, step: 0.5 },     // 劍：這條線上限 +幾
  duanzhu_jin:       { value: 1,   min: 0, max: 5, step: 1 },       // 斷竹劍：一整條都是劍時，斷竹劍多算幾點
  gufeng_cap_per_jin:{ value: 2.5, min: 2, max: 10, step: 0.5 },    // 孤燈劍：連滿 5 格的線每點上限 +幾（取代 sword_cap_per_jin）
  palm_cap_per_jin:  { value: 2,   min: 0, max: 6, step: 0.5 },     // 拳掌：這條線上限每點 +幾（平時）
  palm_guard_cap_per_jin: { value: 3, min: 0, max: 10, step: 0.5 }, // 拳掌：對手格擋或蓄力那回合，上限每點再 +幾
  palm_break_jin:    { value: 3,   min: 1, max: 10, step: 1 },      // 拳掌：一條線拳掌幾點打斷蓄力
  suohou_break_jin:  { value: 1.5, min: 0.5, max: 10, step: 0.5 },  // 鎖喉手：打斷蓄力只要幾點（iteration 37：1.5＝一格就打斷）
  luoshi_guard_pct:  { value: 0.5, min: 0, max: 1, step: 0.05 },    // 落石掌：對手格擋那回合，他擋的幾成變傷害（每回合一次，不受上限）
  tiebi_def_per_jin: { value: 2.2, min: 0, max: 6, step: 0.1 },     // 鐵臂拳：每點另給防禦幾（iteration 37 2→2.2：補「最高一條線」的變異損失）
  step_def_per_jin:  { value: 2.2, min: 0, max: 6, step: 0.1 },     // 身法：每點防禦 +幾（iteration 37 2→2.2）
  step_counter:      { value: 0.5, min: 0, max: 1, step: 0.05 },    // 身法：這回合擋下的幾成，下回合第一條成立的線還手（不受上限；驚鶴步全數、無視格擋）
  crane_counter:     { value: 1,   min: 0, max: 2, step: 0.05 },    // 驚鶴步：擋下的幾成還手（而且無視格擋）
  burn_per_jin:      { value: 1,   min: 0, max: 5, step: 0.5 },     // 炎勁：每點著火幾（對手出手前燒一次、之後減半）
  poison_per_jin:    { value: 0.62, min: 0, max: 3, step: 0.01 },   // 毒蠱（iteration 37 0.6→0.62：補入門四捨五入）：每點下毒幾層（整條線加總後四捨五入；每層每回合 poison_dmg、不會退）
  cold_per_jin:      { value: 1.1, min: 0, max: 4, step: 0.1 },     // 寒勁：每點凍住幾層（iteration 37 1→1.1）（對手下一下每層少打 cold_cut）
  cold_def_per_jin:  { value: 1.1, min: 0, max: 4, step: 0.1 },     // 寒勁：每點防禦 +幾（iteration 37 1→1.1）
  def_stack:         { value: 1,   min: 0, max: 1, step: 1 },       // 1＝防禦、凍住只算這回合最高的一條線（max）；0＝每條線相加（sum，不要用）
  // 熟練度門檻（累計）、火候、每場熟練
  exp_lv2:           { value: 28,  min: 1, max: 800, step: 1 },     // 小成
  exp_lv3:           { value: 56,  min: 2, max: 800, step: 1 },     // 精通
  exp_lv4:           { value: 84,  min: 3, max: 800, step: 1 },     // 大成（解鎖成名絕技）
  exp_lv5:           { value: 168, min: 4, max: 800, step: 1 },     // 圓滿
  huohou_1:          { value: 14,  min: 1, max: 800, step: 1 },     // 火候：累計熟練到這裡，這門的線上限提前 +huohou_gain_lo（介於門檻之間）
  huohou_2:          { value: 42,  min: 1, max: 800, step: 1 },
  huohou_3:          { value: 70,  min: 1, max: 800, step: 1 },
  huohou_4:          { value: 105, min: 1, max: 800, step: 1 },     // 大成→圓滿之間的火候，每次 +huohou_gain_hi
  huohou_5:          { value: 126, min: 1, max: 800, step: 1 },
  huohou_6:          { value: 147, min: 1, max: 800, step: 1 },
  huohou_gain_lo:    { value: 2,   min: 0, max: 6, step: 1 },       // 入門～精通的火候：上限提前 +幾（升級時補足到 cap_per_lvl）
  huohou_gain_hi:    { value: 1,   min: 0, max: 6, step: 1 },       // 大成～圓滿的火候：上限提前 +幾
  exp_per_fight:     { value: 2,   min: 1, max: 6, step: 1 },       // 每打完一場（輸贏都算），有成立過帶這門的線，這門 +幾
  exp_fight_day_cap: { value: 2,   min: 1, max: 5, step: 1 },       // 每天戰鬥熟練最多計幾場（第 3 場起照打，熟練不加）
  // 催勁五檔倍率（內力花費 = 檔位 0～4 × bet_qi_unit）
  bet_mul_1:         { value: 1,   min: 1, max: 2, step: 0.5 },     // 不催勁
  bet_mul_2:         { value: 1.5, min: 1, max: 10, step: 0.5 },
  bet_mul_3:         { value: 2,   min: 1, max: 10, step: 0.5 },
  bet_mul_4:         { value: 2.5, min: 1, max: 10, step: 0.5 },
  bet_mul_5:         { value: 3,   min: 1, max: 10, step: 0.5 },
  // ---- 勝算、高手排名、切磋（iteration 29 第二步；martial-schools 規則 7～9、growth 規則 7、9、10）----
  odds_win:          { value: 2,   min: 0.5, max: 4, step: 0.1 },   // 勝算比（他打倒你的回合 ÷ 你打倒他的回合）≥ 這個：穩贏
  odds_good:         { value: 1.2, min: 0.5, max: 4, step: 0.1 },   // ≥ 這個：有機會（排名、切磋、進度條的門檻）
  odds_even:         { value: 0.8, min: 0.5, max: 4, step: 0.1 },   // ≥ 這個：硬拚；再低是打不過
  est_max_rounds:    { value: 40,  min: 10, max: 80, step: 1 },     // 回合預估最多算幾回合（算不到就是打不完／打不死）
  rank_rf_max_1:     { value: 5,   min: 1, max: 40, step: 1 },      // 練家子：對代表對手（嘍囉）Rf 最多幾回合（找碴快打上限）
  rank_rf_max_2:     { value: 20,  min: 1, max: 40, step: 1 },      // 好手（第 11 名）
  rank_rf_max_3:     { value: 20,  min: 1, max: 40, step: 1 },      // 豪俠（鐵臂）
  rank_rf_max_4:     { value: 20,  min: 1, max: 40, step: 1 },      // 絕頂高手（擂台頭名）
  rank_rf_max_5:     { value: 20,  min: 1, max: 40, step: 1 },      // 武神（典獄長）
  rank_rep_lackey_day: { value: 4, min: 1, max: 36, step: 1 },      // 練家子的代表對手：第幾天的嘍囉
  rank_bet_top:      { value: 1,   min: 0, max: 1, step: 1 },       // 1：武神那階把開打內力撐得起的催勁算進去
  foe_rank_slack:    { value: 1.5, min: 1, max: 2, step: 0.05 },    // 對手排名：威脅值 ≤ 這個 × 代表對手的威脅值就算同一階
  progress_cap_before_rank: { value: 0.99, min: 0.9, max: 0.99, step: 0.01 }, // 還沒升階前進度條最多顯示到這裡
  spar_fights:       { value: 2,   min: 1, max: 4, step: 1 },       // 「切磋」一鍵打幾場
  // ---- 流派特效效能上限（iteration 31；design/art/vfx-schools.md 第 4 節）----
  fx_parts_max:      { value: 120, min: 40, max: 400, step: 10 },  // 戰鬥粒子總數上限（burst 先檢查）
  cutin_brush_max:   { value: 60,  min: 20, max: 200, step: 5 },   // 切入動畫每幀最多畫幾筆
  status_items_max:  { value: 45,  min: 15, max: 120, step: 5 },   // 狀態特效（火＋毒＋寒）每幀最多畫幾個元件

  // ---- 一格一門（iteration 33；martial-schools 規則 2、2a）：第 k 格權重＝份量 × T(熟練)；iteration 37 起一門只有一種符號 ----
  art_w_lv_1: { value: 10.4, min: 5, max: 20, step: 0.1 },  // 一門獨佔時的總權重：入門。GDD 定 10.6，實測全練體第 3 天就好手（驗收 19 要求跟照常養差 ≤ 1 天），照 GDD 備案降到 10.4
  art_w_lv_2: { value: 15,   min: 5, max: 30, step: 0.5 },  // 小成
  art_w_lv_3: { value: 20,   min: 5, max: 40, step: 0.5 },  // 精通
  art_w_lv_4: { value: 25,   min: 5, max: 50, step: 0.5 },  // 大成
  art_w_lv_5: { value: 30,   min: 5, max: 60, step: 0.5 },  // 圓滿
  slot_share_1_1: { value: 100, min: 50, max: 100, step: 1 },  // 帶 1 門時第 1 格（主修）的份量 %
  slot_share_2_1: { value: 85, min: 50, max: 100, step: 1 },  // 帶 2 門時第 1 格（主修）的份量 %
  slot_share_2_2: { value: 25, min: 5, max: 30, step: 1 },  // 帶 2 門時第 2 格的份量 %
  slot_share_3_1: { value: 70, min: 50, max: 100, step: 1 },  // 帶 3 門時第 1 格（主修）的份量 %
  slot_share_3_2: { value: 25, min: 5, max: 30, step: 1 },  // 帶 3 門時第 2 格的份量 %
  slot_share_3_3: { value: 20, min: 5, max: 30, step: 1 },  // 帶 3 門時第 3 格的份量 %
  slot_share_4_1: { value: 60, min: 50, max: 100, step: 1 },  // 帶 4 門時第 1 格（主修）的份量 %
  slot_share_4_2: { value: 25, min: 5, max: 30, step: 1 },  // 帶 4 門時第 2 格的份量 %
  slot_share_4_3: { value: 20, min: 5, max: 30, step: 1 },  // 帶 4 門時第 3 格的份量 %
  slot_share_4_4: { value: 15, min: 5, max: 30, step: 1 },  // 帶 4 門時第 4 格的份量 %
  slot_share_5_1: { value: 50, min: 50, max: 100, step: 1 },  // 帶 5 門時第 1 格（主修）的份量 %
  slot_share_5_2: { value: 25, min: 5, max: 30, step: 1 },  // 帶 5 門時第 2 格的份量 %
  slot_share_5_3: { value: 20, min: 5, max: 30, step: 1 },  // 帶 5 門時第 3 格的份量 %
  slot_share_5_4: { value: 15, min: 5, max: 30, step: 1 },  // 帶 5 門時第 4 格的份量 %
  slot_share_5_5: { value: 10, min: 5, max: 30, step: 1 },  // 帶 5 門時第 5 格的份量 %

  // ---- 每條連線的出招動畫（iteration 34；design/art/vfx-moves.md 第 3 節）：只改畫面與節奏，不改數值 ----
  move_len_0:      { value: 1,    min: 0.5, max: 2, step: 0.05 },  // 「一」級的線長倍率（線長＝line_time × 這個）
  move_len_1:      { value: 1,    min: 0.5, max: 2, step: 0.05 },  // 「十」級
  move_len_2:      { value: 1.15, min: 0.5, max: 2, step: 0.05 },  // 「米」級（長 15%）
  move_hold_0:     { value: 1,    min: 0, max: 3, step: 0.1 },     // 打中停格＝hitstop × 這個：「一」級
  move_hold_1:     { value: 1.3,  min: 0, max: 3, step: 0.1 },     // 「十」級
  move_hold_2:     { value: 1.5,  min: 0, max: 3, step: 0.1 },     // 「米」級
  move_shake_0:    { value: 1,    min: 0, max: 3, step: 0.1 },     // 震幅倍率：「一」級
  move_shake_1:    { value: 1.3,  min: 0, max: 3, step: 0.1 },     // 「十」級
  move_shake_2:    { value: 1.7,  min: 0, max: 3, step: 0.1 },     // 「米」級
  move_tier_pts_1: { value: 6,    min: 1, max: 20, step: 0.5 },    // iteration 37：這條線主武學點數 ≥ 這個 → 外形「十」級（以下「一」）
  move_tier_pts_2: { value: 10,   min: 2, max: 30, step: 0.5 },    // iteration 37：≥ 這個 → 外形「米」級
  move_late_from:  { value: 4,    min: 0, max: 8, step: 1 },       // 第幾條線起加速（從 0 算；4＝第 5 條起）
  move_late_mul:   { value: 0.8,  min: 0.3, max: 1, step: 0.05 },  // 加速的線長倍率
  move_name_time:  { value: 0.6,  min: 0.2, max: 2, step: 0.05 },  // 招名停留秒數（再 0.15 秒淡出）
  move_brush_max:  { value: 40,   min: 10, max: 120, step: 5 },    // 出招動畫每幀最多畫幾筆，超過就不畫
};
