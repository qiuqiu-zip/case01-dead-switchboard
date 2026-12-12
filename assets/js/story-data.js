(function () {
  "use strict";

  var COPY = {
    en: {
      studio: "CASEBOARD STUDIO · CASE 01",
      title: "DEAD SWITCHBOARD",
      subtitle: "Blackrock Island Emergency Relay · Nov 14, 1989",
      hook: "At 23:47, Harbor Master Arthur Vance calls your switchboard begging for help. Seven minutes later, Dr. Clara Lin pulls his body from the jetty — dead for at least thirty minutes. Before the Coast Guard cutter docks at 04:00, uncover how a dead man placed a live call.",
      startNew: "Begin Shift (23:42)",
      continueRun: "Resume Shift",
      dossierBtn: "Case Archive",
      replayBtn: "Act Replay Sandbox",
      vaultBtn: "Save Vault",
      privacyBtn: "Offline Privacy",
      hintBtn: "Desk Note",
      muteOn: "Sound Off",
      muteOff: "Sound On",
      sandboxBanner: "SANDBOX REPLAY — Main auto-save is isolated & untouched",
      exitSandbox: "Exit Sandbox",
      ageRating: "12+ · Mild Mystery",
      offlineNotice: "100% Offline · Zero Tracking · 4 Endings",
      actLabels: {
        1: "ACT I · 23:54 · THE IMPOSSIBLE CALL",
        2: "ACT II · 00:38 · THE ALTERED MANIFEST",
        3: "ACT III · 01:45 · THE CORKBOARD CONTRADICTIONS",
        4: "ACT IV · 02:50 · THE MIDNIGHT PATCH"
      },
      apparatusSolved: "VERIFIED",
      apparatusPending: "INSPECT ON DESK",
      lockedToast: "Finish inspecting the desk apparatus before deciding.",
      savedToast: "Shift log secured locally.",
      privacyTitle: "Offline Privacy Notice",
      privacyBody: "Case 01: Dead Switchboard runs 100% locally on your device. No analytics, no external network calls, no account tracking, and no personal data collection. Progress is stored solely in your local browser storage (with IndexedDB backup).",
      dossierTitle: "Case 01 Ending Archive",
      dossierEmpty: "Endings unlock only after you live through them. Unseen outcomes stay sealed.",
      vaultTitle: "Shift Save Vault & Emergency Code",
      vaultDesc: "Your main shift auto-saves to dual localStorage + IndexedDB layers. Copy an emergency code below to transfer or recover your archive on any device.",
      copyCode: "Copy Save Code",
      importCode: "Restore From Code",
      clearSave: "Wipe All Saves",
      clearConfirm: "Confirm Wipe? (Cannot Undo)",
      replayTitle: "Act Replay Sandbox",
      replayDesc: "Jump into any unlocked act to test alternate lines without overwriting or rolling back your main shift save.",
      actNames: {
        1: "Act I — Tape Acoustic Analyzer",
        2: "Act II — Thermal Fax UV Table",
        3: "Act III — Corkboard Red Strings",
        4: "Act IV — Brass Patch-Cord Confrontation"
      },
      hints: {
        1: "Desk Note: Arthur spoke at 23:47, yet the island foghorn only blasts at the top of the hour. Scrub near 00:18 and tune the filter between 650–1050 Hz.",
        2: "Desk Note: Drag the ultraviolet lamp slowly across the top time stamp, the bottom-right corner stain, and the clinic authorization seal at lower-left.",
        3: "Desk Note: Match each caller's alibi on the left against the physical artifact that breaks it on the right. Read timestamps and grease stains carefully.",
        4: "Desk Note: Look at the Tape Monitor toggle before patching two live lines. If you want a confession on record, patch suspect to witness with Monitor ON. If you allied with Clara and spotted her margin ink, patching Line 3 to Line 4 reveals what she hid."
      },
      acts: {
        1: {
          clock: "23:54",
          heading: "A Dead Man on Line 2",
          beats: [
            {
              speaker: "LINE 2 · HARBOR OFFICE (23:47 RECORDING)",
              caller: true,
              text: "\"Operator! Someone cut my VHF radio—they're jamming the boat-shed latch from outside! Get Owen at the lighthouse, hurry—\""
            },
            {
              speaker: "LINE 4 · DR. CLARA LIN (23:54 LIVE)",
              caller: true,
              text: "\"Stop ringing the harbor office. Arthur Vance just washed up under the east jetty. Hypothermia plus blunt trauma to the skull. Rigid jaw—he's been dead since at least 23:15.\""
            },
            {
              speaker: "YOUR DESK",
              caller: false,
              text: "Rain lashes the relay glass. The mainland trunk is dead until dawn. If Arthur Vance died around 23:15, what exactly spoke to you over Line 2 thirty-two minutes later? Load the 23:47 reel onto the acoustic deck."
            }
          ],
          apparatusTitle: "REEL-TO-REEL ACOUSTIC ANALYZER",
          apparatusInst: "Scrub the 30-second tape reel and tune the low-pass filter to isolate background sound hidden beneath Arthur's panic.",
          tapePosLabel: "Tape Position",
          filterLabel: "Low-Pass Filter",
          lockText: "SIGNAL LOCKED (00:18 · 840 Hz): Three-blast 23:00 Lighthouse Foghorn + mechanical cassette splice click. The 23:47 call was a pre-recorded loop triggered by a timer relay!",
          unlockPrompt: "Tune until the hidden background waveform stabilizes...",
          choices: [
            {
              id: "c1_covert",
              text: "Keep the spliced-tape proof off the open party line and ring Dock Mechanic Tomas on Line 3.",
              effect: { strategy: "covert" },
              reply: "Tomas answers breathless in the rain. Relieved you aren't accusing him blindly, he admits he snuck to the pier at 23:35 for spare diesel—and swears the harbor shed was already dark, except someone's lantern bobbed along the cliff stairs toward the lighthouse."
            },
            {
              id: "c1_direct",
              text: "Ring Keeper Owen on Line 1 right now and confront him about the 23:00 foghorn on the tape.",
              effect: { strategy: "direct" },
              reply: "A long silence hums down Line 1. \"Cheap cassette decks pick up stray radio hum,\" Owen mutters, his voice tightening. You hear a heavy metal drawer slide shut before the line clicks dead. He knows you're onto the timer."
            },
            {
              id: "c1_allied",
              text: "Bring Dr. Clara Lin on Line 4 into confidence and verify the 23:00 foghorn time window together.",
              effect: { strategy: "allied" },
              reply: "Clara exhales sharply. \"23:00 matches his body temperature to the minute.\" After a pause, she lowers her voice: \"Before the storm, Arthur forced me to inspect two unmarked crates. Check the harbor fax tray—look closely at the left margin under your UV bulb.\""
            }
          ]
        },
        2: {
          clock: "00:38",
          heading: "The Thermal Fax in Tray B",
          beatsByStrategy: {
            covert: [
              {
                speaker: "LINE 3 · TOMAS GREER",
                caller: true,
                text: "\"I'm telling you, Arthur wasn't at his desk at 23:35. Look at the midnight trawler fax—the boat left early before the gale peaked.\""
              },
              {
                speaker: "YOUR DESK",
                caller: false,
                text: "A curled sheet of thermal fax paper rests in Tray B, smudged with storm dampness. Under normal tungsten light the departure log looks clean—too clean. Switch on the Ultraviolet Inspection Lamp and sweep the paper."
              }
            ],
            direct: [
              {
                speaker: "LINE 1 · OWEN HALE",
                caller: true,
                text: "\"Check the harbor manifest yourself if you don't trust me! The trawler didn't depart until 00:30, and I was up in the lantern room the entire shift.\""
              },
              {
                speaker: "YOUR DESK",
                caller: false,
                text: "Owen sounded too eager to point you toward the midnight manifest in Tray B. Thermal paper reacts strangely to chemical solvent. Sweep the Ultraviolet Lamp over the fax to see what was scrubbed."
              }
            ],
            allied: [
              {
                speaker: "LINE 4 · DR. CLARA LIN",
                caller: true,
                text: "\"The harbor manifest came through at 23:25. If someone altered the sailing window or reused my clinic seal, thermal UV will catch the ink bleed.\""
              },
              {
                speaker: "YOUR DESK",
                caller: false,
                text: "You smooth the damp thermal manifest onto the dark inspection mat. Switch on the UV beam and scan every corner—including the left margin Clara hinted at."
              }
            ]
          },
          apparatusTitle: "THERMAL FAX UV INSPECTION TABLE",
          apparatusInst: "Drag or sweep the UV light across the fax sheet to uncover all 3 chemically altered zones.",
          uvHotspots: [
            { id: "time", label: "Time Stamp: '23:15' overwritten to '00:30'", short: "Altered Sailing Time" },
            { id: "oil", label: "Corner Smudge: Lighthouse lamp-oil & diesel thumbprint", short: "Lighthouse Oil Thumbprint" },
            { id: "stamp", label: "Lower Margin: Forged Dr. Lin Seal on Crate K-09 + faint pencil '23:28'", short: "Forged Seal & Margin Ink" }
          ],
          deductionPrompt: "Based on the UV reveal, what actually happened to the midnight manifest—and how do you handle the forged clinic seal?",
          choices: [
            {
              id: "c2_wrong_tomas",
              text: "Tomas altered the manifest at 00:30 to hide his stolen diesel; flag Tomas's fuel debt in the harbor ledger.",
              effect: { deducedCorrectly: false, protectedClara: false },
              reply: "Wait—diesel alone doesn't glow pale amber like lighthouse kerosene, and Tomas doesn't have access to the clinic seal. Still, logging his debt puts him on edge for the rest of the night."
            },
            {
              id: "c2_right_protect",
              text: "The trawler actually sailed at 23:15 with Crate K-09 stamped by someone with lighthouse oil on their hands. Note the oil smudge, and keep Clara's compromised seal out of the public log for now.",
              effect: { deducedCorrectly: true, protectedClara: true },
              reply: "Exact match. The killer needed the trawler gone at 23:15 right after silencing Arthur, then forged the 00:30 fax so the lighthouse shift looked airtight. Keeping Clara's seal quiet buys you leverage."
            },
            {
              id: "c2_right_log",
              text: "The trawler sailed at 23:15 with lighthouse oil on the fax. Officially log BOTH the oil thumbprint AND the irregular clinic seal + '23:28' margin note.",
              effect: { deducedCorrectly: true, protectedClara: false, spottedMargin: true },
              reply: "You ink both findings into the permanent shift binder. Something about that tiny '23:28' pencil mark beside Clara's seal nagged at you: if she didn't find Arthur until 23:54, why was a clinic tally jotted down twenty-six minutes earlier?"
            }
          ]
        },
        3: {
          clock: "01:45",
          heading: "Three Lies on One Corkboard",
          beats: [
            {
              speaker: "STORM INTERCOM",
              caller: false,
              text: "Wind shrieks past the steel shutters. The relay room's generator dips once, twice—someone out on the island just tested the auxiliary breaker."
            },
            {
              speaker: "YOUR DESK",
              caller: false,
              text: "Before the trunk loses main power, pin every contradiction cleanly onto the desk corkboard. Match each caller's sworn statement to the physical evidence that breaks it."
            }
          ],
          apparatusTitle: "DESK CORKBOARD · RED-STRING CONTRADICTIONS",
          apparatusInst: "Tap one Testimony card (left), then tap the Physical Artifact (right) that disproves it to stretch a crimson string.",
          colLeft: "SWORN TESTIMONY",
          colRight: "PHYSICAL ARTIFACT",
          testimonies: [
            { id: "t_owen", text: "Owen (Line 1): \"I never stepped outside the lighthouse lantern room after 22:30.\"" },
            { id: "t_call", text: "Harbor Log (Line 2): \"Arthur Vance called live from the boat shed at 23:47.\"" },
            { id: "t_shed", text: "Owen (Line 1): \"Tomas must have robbed the shed at 00:30 right as the trawler left.\"" }
          ],
          evidences: [
            { id: "e_splice", match: "t_call", text: "23:00 Foghorn + Tape Splice Click on the 23:47 reel", explain: "Proves Arthur's 23:47 cry for help was recorded 47 minutes earlier on a timer loop." },
            { id: "e_time", match: "t_shed", text: "UV Fax Reveal: Trawler departed at 23:15, not 00:30", explain: "Destroys Owen's 00:30 timeline—Crate K-09 left the island before Tomas even reached the pier." },
            { id: "e_oil", match: "t_owen", text: "Lighthouse Kerosene Oil Thumbprint on Pier Fax Tray", explain: "Only the lighthouse keeper's lantern lamp uses that amber kerosene blend—Owen was on the pier." }
          ],
          mismatchToast: "Those two cards don't directly contradict each other. Check the exact timestamp or residue.",
          continueBtn: "Lock Evidence Board & Power Up Patch Panel ->"
        },
        4: {
          clock: "02:50",
          heading: "The Midnight Patch",
          beats: [
            {
              speaker: "COAST GUARD CH.16 (STATIC)",
              caller: true,
              text: "\"Blackrock Relay, Cutter Osprey is 70 minutes out. We can hold one emergency voice patch through the squall—state who is on the line.\""
            },
            {
              speaker: "YOUR DESK",
              caller: false,
              text: "Three brass indicator lamps blink on the board at once: Line 1 (Owen Hale), Line 3 (Tomas Greer), and Line 4 (Dr. Clara Lin). Owen is walking toward the relay shed's breaker box—you only have time for ONE decisive brass patch-cord connection."
            }
          ],
          apparatusTitle: "1989 BRASS PATCH-CORD SWITCHBOARD",
          apparatusInst: "Tap two sockets to bridge them with the red patch cord, choose whether to engage the Relay Tape Monitor, then throw the Commit Lever.",
          jacks: [
            { id: "line1", code: "LINE 01", name: "Owen Hale (Lighthouse)" },
            { id: "line3", code: "LINE 03", name: "Tomas Greer (Dock)" },
            { id: "line4", code: "LINE 04", name: "Dr. Clara Lin (Clinic)" },
            { id: "cg16", code: "VHF CH.16", name: "Coast Guard Cutter" }
          ],
          monitorLabel: "Engage Relay Tape Monitor (Records Live Patch)",
          commitBtn: "Throw Brass Commit Lever",
          needTwoToast: "Plug both ends of the red patch cord into two different sockets first."
        }
      },
      endings: {
        true_dawn: {
          code: "ENDING I · TRUE ENDING",
          badgeClass: "",
          title: "SIGNAL AT DAWN",
          summary: "You silently bridged Owen (Line 1) and Clara (Line 4) while rolling the Relay Tape Monitor.",
          epilogue: [
            "Believing the line is private and the storm has swallowed the island, Owen snaps when Clara quotes the 23:15 UV sailing time. \"Arthur wanted double his cut for Crate K-09—I had to shut him in the shed and run the cassette loop!\"",
            "The copper VU needle spikes cleanly across the magnetic tape. Ten seconds later, you flip the recording straight onto Coast Guard Channel 16.",
            "At 04:04, Cutter Osprey's searchlight pins Owen on the wet breakwater. The relay room stays lit until sunrise—and the dead switchboard finally goes quiet."
          ]
        },
        hidden_fourth: {
          code: "ENDING II · HIDDEN TRUTH",
          badgeClass: "hidden",
          title: "THE FOURTH LINE",
          summary: "Because you caught Clara's 23:28 margin clue and patched Tomas (Line 3) directly to Clara (Line 4) on tape, the hidden second layer broke wide open.",
          epilogue: [
            "When Tomas blurts out that he saw a medical lantern beside the jetty at 23:28—twenty-six minutes before Clara claimed she found Arthur—Clara's composure cracks on the live reel.",
            "She didn't kill Arthur, yet she had signed off on Crate K-09's first manifest months ago. She found his body at 23:28 and spent twenty-six minutes burning the clinic copy of the ledger before calling you.",
            "When you transmit the complete dual-confession reel to Cutter Osprey, both Owen's murder plot and Clara's cover-up land on the magistrate's desk before dawn. No loose ends survive the storm."
          ]
        },
        sealed_harbor: {
          code: "ENDING III · BITTERSWEET",
          badgeClass: "",
          title: "SEALED HARBOR",
          summary: "You routed Owen or the island lines directly to Coast Guard Channel 16 without catching an unguarded confession on the Relay Monitor.",
          epilogue: [
            "Hearing the Coast Guard radio tone immediately, Owen shifts into cool composure. He admits to an 'irregular cargo manifest' and smoothly blames the boat-shed scuffle on Tomas's unpaid debts.",
            "Cutter Osprey detains Owen for smuggling at dawn, yet without a live admission of the 23:00 cassette trap, the harbor murder file stalls in maritime court.",
            "The storm clears over Blackrock Island, leaving the lighthouse dark and half the truth still beneath the tide."
          ]
        },
        dead_line: {
          code: "ENDING IV · DARK ENDING",
          badgeClass: "dark",
          title: "DEAD LINE",
          summary: "Patching Owen directly to Tomas—or confronting an alerted killer without recording leverage—handed Owen the exact opening he needed.",
          epilogue: [
            "Owen hears Tomas's voice, feigns panic about a generator short, and lures the dock mechanic straight out of the shed. Thirty seconds later, the outside breaker snaps with a metallic bang.",
            "Every brass bulb on your board flickers amber and dies. In the sudden quiet, only the rain and heavy footsteps climbing the relay stairs remain.",
            "When the Coast Guard docks at 04:00, the switchboard sits unplugged—and Reel #2 is missing from the deck."
          ]
        }
      }
    },

    zh: {
      studio: "CASEBOARD STUDIO · 01号卷宗",
      title: "断线总机",
      subtitle: "黑礁岛海事应急总机房 · 1989年11月14日",
      hook: "23:47，港务长亚瑟·万斯在暴雨中打进总机求救；7分钟后，驻岛医师林清在东栈桥捞起他的遗体——法医判断他至少已死亡半小时。在凌晨04:00海警巡逻艇靠岸前，查出死人是如何打通这通电话的。",
      startNew: "开始值班（23:42）",
      continueRun: "继续值班",
      dossierBtn: "结局档案",
      replayBtn: "章节回看沙盒",
      vaultBtn: "存档金库",
      privacyBtn: "离线隐私说明",
      hintBtn: "值班提示",
      muteOn: "静音",
      muteOff: "音效开",
      sandboxBanner: "回看沙盒模式 — 主线自动存档已物理隔离，绝不被覆盖",
      exitSandbox: "退出沙盒",
      ageRating: "12+ · 轻度悬疑推理",
      offlineNotice: "纯单机离线 · 零联网收集 · 4重自然结局",
      actLabels: {
        1: "第一幕 · 23:54 · 死人来电",
        2: "第二幕 · 00:38 · 篡改的船班传真",
        3: "第三幕 · 01:45 · 桌案红线拆谎",
        4: "第四幕 · 02:50 · 午夜总机插线"
      },
      apparatusSolved: "已核验",
      apparatusPending: "待操作桌案器物",
      lockedToast: "请先完成桌案器物的现场勘查，再做出判断。",
      savedToast: "值班进度已双层安全落盘。",
      privacyTitle: "离线隐私保护说明",
      privacyBody: "《01号卷宗：断线总机》为纯单机离线推理作品，不发起任何联网请求，不收集设备识别码、定位、通讯录或任何个人隐私数据。您的进度仅保存在本机浏览器存储与 IndexedDB 离线库中。",
      dossierTitle: "01号卷宗 · 结局档案",
      dossierEmpty: "结局档案仅随真实通关逐步解锁，未达成的真相将保持封存。",
      vaultTitle: "多层存档金库 & 应急存档码",
      vaultDesc: "主线进度自动双写至本机存储与 IndexedDB 离线库。您也可复制下方应急存档码，在更换设备或清理缓存后一键恢复。",
      copyCode: "复制存档码",
      importCode: "粘贴恢复存档",
      clearSave: "清空全部存档",
      clearConfirm: "确认彻底清空？（不可撤销）",
      replayTitle: "章节回看沙盒",
      replayDesc: "可随时跳入已解锁的任意幕次推演不同分支，沙盒进度与主线自动存档物理隔离，退出绝不影响主线。",
      actNames: {
        1: "第一幕 — 磁带声纹降噪分析仪",
        2: "第二幕 — 热敏传真 UV 显影台",
        3: "第三幕 — 软木板红线矛盾比对",
        4: "第四幕 — 黄铜插线总机生死对质"
      },
      hints: {
        1: "值班提示：亚瑟来电是23:47，但灯塔雾号只在整点鸣响。试着把磁带拖到 00:18 附近，把低通滤波旋钮调到 650~1050 Hz 之间。",
        2: "值班提示：按住紫外灯缓慢扫过传真纸的顶部发船时间、右下角油渍污痕，以及左下角诊所印章边缘。",
        3: "值班提示：先点左侧一句证词，再点右侧能直接戳穿它的物证。重点对照「整点雾号」「23:15发船」与「灯塔煤油」三条矛盾。",
        4: "值班提示：插线前先留意「总机录音监听开关」。要抓现行口供，请开启监听并接通嫌疑人与关键证人；若前期与林清合作或发现了她23:28的铅笔批注，先接通3号线与4号线可触发隐藏暗线。"
      },
      acts: {
        1: {
          clock: "23:54",
          heading: "2号线的死人来电",
          beats: [
            {
              speaker: "2号线 · 港务所（23:47 录音回放）",
              caller: true,
              text: "「总机！有人剪断了我的高频电台——外面有人在反锁船坞铁闩！快叫灯塔的欧文下来，快——」"
            },
            {
              speaker: "4号线 · 驻岛医师林清（23:54 实时通话）",
              caller: true,
              text: "「别再拨港务所了。亚瑟·万斯的遗体刚被浪拍到东栈桥下，失温加后脑钝器重击，下颌已经僵硬——他最晚在 23:15 就已经断气了。」"
            },
            {
              speaker: "总机桌案",
              caller: false,
              text: "暴雨拍打着值班室铁窗，通往大陆的主干线已被狂风扯断。如果亚瑟 23:15 就已遇害，32分钟后在 2 号线里呼救的究竟是什么？立刻把 23:47 的值班磁带装上声纹仪。"
            }
          ],
          apparatusTitle: "1989 盘式磁带声纹降噪仪",
          apparatusInst: "拖动磁带时间轴并调节低通滤波频率，剥离背景雨噪，听清亚瑟呼救声背后藏着的真实环境音。",
          tapePosLabel: "磁带进度",
          filterLabel: "低通滤波频率",
          lockText: "信号锁定（00:18 · 840 Hz）：清晰听见 23:00 灯塔整点三声雾号 + 机械磁带剪辑卡扣声！23:47 的求救是用定时继电器重放的录音！",
          unlockPrompt: "继续微调进度与频率，捕捉隐藏底噪波形……",
          choices: [
            {
              id: "c1_covert",
              text: "先按兵不动，不惊动灯塔，悄悄拨通3号线询问船坞技师托马斯。",
              effect: { strategy: "covert" },
              reply: "托马斯在雨声里气喘吁吁地接起电话。听你没有胡乱扣帽子，他终于吐了实话：自己 23:35 确实摸黑去码头偷抽了柴油，但那时船坞早已漆黑空无一人，只看见一盏提灯正沿着悬崖台阶往灯塔方向晃上去。"
            },
            {
              id: "c1_direct",
              text: "立刻拨通1号线质问灯塔守塔人欧文：为什么 23:47 的通话里会有 23:00 的雾号。",
              effect: { strategy: "direct" },
              reply: "1号线陷入长达五秒的死寂。「廉价磁带机串台杂音而已。」欧文的声音骤然压低。话筒里传来沉重的铁皮抽屉推合声，随即断线。他已经意识到你识破了定时录音。"
            },
            {
              id: "c1_allied",
              text: "向4号线的林清交底，和她交叉核对 23:00 整点雾号与死亡时间窗。",
              effect: { strategy: "allied" },
              reply: "林清倒吸一口冷气：「23:00 和尸温推断分秒不差。」停顿两秒后，她压低声音补充：「暴风雨前，亚瑟逼我核验过两只无标货箱。去查传真槽里的船班单——记得用紫外灯照一照纸张左下角边缘。」"
            }
          ]
        },
        2: {
          clock: "00:38",
          heading: "B槽里的热敏船班传真",
          beatsByStrategy: {
            covert: [
              {
                speaker: "3号线 · 托马斯",
                caller: true,
                text: "「我发誓 23:35 码头早就没人了。你翻翻午夜那班拖网渔船的离港传真——船根本没等到半夜，风还没最大就提前跑了。」"
              },
              {
                speaker: "总机桌案",
                caller: false,
                text: "B号接收槽里卷着一张潮湿的热敏传真单。普通台灯下，离港时间干干净净得反常。打开桌上的紫外显影灯，缓慢扫过纸面。"
              }
            ],
            direct: [
              {
                speaker: "1号线 · 欧文",
                caller: true,
                text: "「不信你就自己看港务所的离港传真！渔船 00:30 才离港，整晚我都待在灯塔灯室里校准雾号。」"
              },
              {
                speaker: "总机桌案",
                caller: false,
                text: "欧文太急着把你引向这张传真单了。热敏纸被化学涂改液擦拭后，在紫外光下会泛出淡蓝荧光。打开 UV 显影灯逐寸查验。"
              }
            ],
            allied: [
              {
                speaker: "4号线 · 林清",
                caller: true,
                text: "「离港传真是在 23:25 发进来的。如果有人改了发船时间，或者偷盖了我的诊所检疫章，紫外灯一照就能看出墨迹渗色。」"
              },
              {
                speaker: "总机桌案",
                caller: false,
                text: "你将潮湿的热敏货单铺平在暗色勘验垫上。开启紫外灯束，扫查纸面每一处角落——别漏掉林清提到的左下角边缘。"
              }
            ]
          },
          apparatusTitle: "热敏传真 UV 紫外显影台",
          apparatusInst: "按住并拖动紫外灯束扫过传真纸，找出全部 3 处被化学掩盖的暗痕。",
          uvHotspots: [
            { id: "time", label: "发船时间：原字迹「23:15」被篡改为「00:30」", short: "篡改发船时间" },
            { id: "oil", label: "纸角污痕：灯塔专用煤油混合柴油指纹", short: "灯塔煤油指纹" },
            { id: "stamp", label: "左下边距：K-09货箱伪造诊所印章 + 淡铅笔迹「23:28」", short: "伪造印章与边距字迹" }
          ],
          deductionPrompt: "结合紫外显影发现，这张传真究竟隐藏了什么真相？你打算如何登记那枚异常的诊所印章？",
          choices: [
            {
              id: "c2_wrong_tomas",
              text: "是托马斯在 00:30 改单掩盖偷油账目，直接在值班记录里重点标记托马斯。",
              effect: { deducedCorrectly: false, protectedClara: false },
              reply: "不对——普通柴油不会在紫外光下泛出灯塔煤油特有的琥珀荧光，托马斯也拿不到诊所印章。但你把怀疑记在册子上，让托马斯彻底紧张起来。"
            },
            {
              id: "c2_right_protect",
              text: "渔船实际在 23:15 就载着 K-09 货箱离港，篡改者手上沾着灯塔煤油。先记下煤油指纹，暂时压住林清印章异常以免打草惊蛇。",
              effect: { deducedCorrectly: true, protectedClara: true },
              reply: "严丝合缝。凶手在 23:15 灭口后立刻放船离港，再伪造 00:30 发船传真给自己做时间证词。暂不公开诊所印章问题，替你保住了林清这条关键合作线。"
            },
            {
              id: "c2_right_log",
              text: "渔船 23:15 离港且纸角留有灯塔煤油。如实将「灯塔煤油指纹」与「伪造印章旁的 23:28 铅笔批注」全部登记入册。",
              effect: { deducedCorrectly: true, protectedClara: false, spottedMargin: true },
              reply: "你将两条疑点一并写进值班日志。印章旁边那行极淡的「23:28」铅笔字越看越不对劲：如果林清 23:54 才发现遗体，是谁在26分钟前就在船单边角记过账？"
            }
          ]
        },
        3: {
          clock: "01:45",
          heading: "软木板上的三重谎言",
          beats: [
            {
              speaker: "值班室对讲杂音",
              caller: false,
              text: "狂风撞得铁百叶嘎吱作响。头顶钨丝台灯骤然暗了两次——外面有人刚试着拉过备用电闸。"
            },
            {
              speaker: "总机桌案",
              caller: false,
              text: "趁主电源还没被切断，把今晚所有人的口供和物证钉上软木板，拉出红线彻底锁死矛盾。"
            }
          ],
          apparatusTitle: "桌案软木板 · 红线矛盾连线",
          apparatusInst: "先点左侧一条口供卡片，再点右侧能直接推翻它的物证卡片，拉上红线确认矛盾。",
          colLeft: "当事人证词",
          colRight: "现场物证",
          testimonies: [
            { id: "t_owen", text: "欧文（1号线）：「22:30 之后我一步都没离开过灯塔灯室。」" },
            { id: "t_call", text: "值班记录（2号线）：「亚瑟·万斯 23:47 在船坞实时拨通了求救电话。」" },
            { id: "t_shed", text: "欧文（1号线）：「肯定是托马斯 00:30 趁渔船离港去船坞行窃杀人。」" }
          ],
          evidences: [
            { id: "e_splice", match: "t_call", text: "23:47 磁带中检出 23:00 整点雾号与剪辑卡扣声", explain: "证实 23:47 的呼救是提前47分钟录好的定时循环带。" },
            { id: "e_time", match: "t_shed", text: "UV 传真显影：渔船 23:15 已离港，并非 00:30", explain: "击碎欧文编造的 00:30 时间线——K-09 货箱早在托马斯到码头前就运走了。" },
            { id: "e_oil", match: "t_owen", text: "码头传真纸角检出灯塔专用煤油指纹", explain: "全岛只有灯塔灯室使用该配比煤油，欧文当时就在码头。" }
          ],
          mismatchToast: "这两张卡片还构不成直接矛盾，再核对一下时间点或油渍来源。",
          continueBtn: "锁定证据板，切入黄铜插线总机 ->"
        },
        4: {
          clock: "02:50",
          heading: "午夜最后一根插线",
          beats: [
            {
              speaker: "海警 16 频道（暴风静电音）",
              caller: true,
              text: "「黑礁岛总机，鱼鹰号巡逻艇距岸还有70分钟。风暴窗口只够维持一次应急语音桥接——请接通关键通话方。」"
            },
            {
              speaker: "总机桌案",
              caller: false,
              text: "黄铜面板上三盏信号灯同时急闪：1号线（欧文）、3号线（托马斯）、4号线（林清）。欧文正拎着扳手往总机房配电箱走来——你只剩一次插线定胜负的机会。"
            }
          ],
          apparatusTitle: "1989 黄铜插线总机面板",
          apparatusInst: "点击任意两个插孔接入红色编织插线，决定是否拨下「总机录音监听开关」，随后拉下接通手柄。",
          jacks: [
            { id: "line1", code: "LINE 01", name: "欧文（灯塔守塔人）" },
            { id: "line3", code: "LINE 03", name: "托马斯（船坞技师）" },
            { id: "line4", code: "LINE 04", name: "林清（驻岛医师）" },
            { id: "cg16", code: "VHF CH.16", name: "海警鱼鹰号巡逻艇" }
          ],
          monitorLabel: "开启总机录音监听（同步录制实时对质口供）",
          commitBtn: "拉下黄铜接通手柄",
          needTwoToast: "请先点击两个不同的黄铜插孔，接好红色跨接线两端。"
        }
      },
      endings: {
        true_dawn: {
          code: "结局 I · 真结局",
          badgeClass: "",
          title: "黎明通频",
          summary: "你开启总机录音监听，将 1 号线（欧文）与 4 号线（林清）暗中桥接对质。",
          epilogue: [
            "以为暴风雨已经隔绝外界，欧文在听到林清一口报出 23:15 真实离港时间时彻底失控：「亚瑟要拿 K-09 货箱双倍分成——我只能把他锁进船坞、用磁带定时循环拖时间！」",
            "盘式录音机的铜质指针剧烈跳动，一字不差地刻下认罪口供。十秒后，你将这段原声直接推上海警 16 频道。",
            "04:04，鱼鹰号巡逻艇的探照灯将欧文钉死在防波堤上。值班室的琥珀台灯一直亮到天明，断线总机终于重归宁静。"
          ]
        },
        hidden_fourth: {
          code: "结局 II · 隐藏真结局",
          badgeClass: "hidden",
          title: "第四路暗线",
          summary: "凭借前期识破的「23:28」边距线索，你开启监听并率先桥接 3 号线（托马斯）与 4 号线（林清），撬开了更深一层的共谋真相。",
          epilogue: [
            "当托马斯脱口说出自己在 23:28 见过栈桥边晃动的医疗提灯——比林清声称发现遗体整整早了 26 分钟——林清的冷静在录音磁带前瞬间瓦解。",
            "她没有动手杀人，但她早在几个月前就默许了 K-09 走私货箱的检疫签章；23:28 发现亚瑟遇害后，她故意拖延 26 分钟回诊所烧毁底账，才打通总机报警。",
            "你将双线实录完整传上鱼鹰号巡逻艇。黎明前，欧文的谋杀与林清的包庇同时归案，暴雨没能替任何人冲走证据。"
          ]
        },
        sealed_harbor: {
          code: "结局 III · 冷峻结局",
          badgeClass: "",
          title: "封港沉默",
          summary: "你在没有录到放松警惕的实时口供前，直接把岛内线路切上了海警 16 频道。",
          epilogue: [
            "话筒里一响起海警频段提示音，欧文立刻恢复滴水不漏的镇定。他只承认「货单登记疏漏」，并顺水推舟把船坞冲突甩给背负赌债的托马斯。",
            "黎明时海警以走私嫌疑带走了欧文，但因缺少 23:00 磁带骗局的当场认罪记录，港务长遇害案在海事法庭陷入漫长扯皮。",
            "风暴散去，黑礁岛灯塔熄灭，一半真相永远留在了潮水底下。"
          ]
        },
        dead_line: {
          code: "结局 IV · 暗黑结局",
          badgeClass: "dark",
          title: "全线静默",
          summary: "你将已生警觉的欧文直接接通给了托马斯，或在毫无录音兜底的情况下错失了唯一桥接窗口。",
          epilogue: [
            "听出对面是托马斯，欧文假称配电箱短路，几句话便把船坞技师骗出躲避点。三十秒后，窗外铁闸猛地一震——总机房外线被彻底拉断。",
            "面板上所有黄铜指示灯闪过最后一丝暗红，随即归于死寂。雨声骤然清晰，沉重的雨靴脚步声正一级级踏上值班室楼梯。",
            "凌晨 04:00 海警靠岸时，总机盘上空无一根插线，2号录音盘也不翼而飞。"
          ]
        }
      }
    }
  };

  window.CaseStory = COPY;
})();
