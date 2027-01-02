import type { eventTypeMap } from "./maps"

export type EventType = keyof typeof eventTypeMap
export interface EventItem {
  date: string
  type: EventType
  title: string
  rec?: string
  cancelled?: boolean
  reason?: string
  fans_rec?: boolean
  rawg?: string
  steam?: number
  bangumi?: number
  [key: string]: unknown
}
export interface WeekItem { year: number; week: number; bilibili_url?: string; events: EventItem[]; [key: string]: unknown }

export const events: WeekItem[] = [
  {
    "year": 2026,
    "week": 53,
    "events": [
      {
        "date": "2026-12-28 19:59+08:00",
        "type": "prayer",
        "title": "-祷告回-",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=31"
      },
      {
        "date": "2026-12-29 20:00+08:00",
        "type": "chat",
        "title": "萌萌杂谈",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=32"
      },
      {
        "date": "2026-12-30 19:50+08:00",
        "type": "game",
        "title": "【团建】一起来猜词~",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=33"
      },
      {
        "date": "2026-12-31 19:59+08:00",
        "type": "special",
        "title": "一起跨年吧！",
        "rec": "https://www.bilibili.com/video/BV1fE2bz1ESR/"
      },
      {
        "date": "2027-01-01 19:59+08:00",
        "type": "watch",
        "title": "元旦一起看视频~",
        "rec": "https://www.bilibili.com/video/BV1Sg2vzjEqf"
      },
      {
        "date": "2027-01-01 23:04+08:00",
        "type": "noodles",
        "title": "【3dio】新年第一煮",
        "rec": "https://www.bilibili.com/video/BV1Sg2vzjEqf/?p=2"
      },
      {
        "date": "2027-01-02 20:30+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪"
      },
      {
        "date": "2027-01-03 20:00+08:00",
        "type": "game",
        "title": "瓦水友"
      }
    ],
    "bilibili_url": "1286902644337541129"
  },
  {
    "year": 2026,
    "week": 52,
    "events": [
      {
        "date": "2026-12-21 20:00+08:00",
        "type": "prayer",
        "title": "-祷告回-",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=24"
      },
      {
        "date": "2026-12-22 20:00+08:00",
        "type": "chat",
        "title": "-小小杂谈一下-",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=25"
      },
      {
        "date": "2026-12-23 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-12-24 20:00+08:00",
        "type": "watch",
        "title": "-—起看视频、-",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=26"
      },
      {
        "date": "2026-12-24 23:00+08:00",
        "type": "noodles",
        "title": "【3dio】-雨夜煮煮-",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=27"
      },
      {
        "date": "2026-12-25 20:00+08:00",
        "type": "chat",
        "title": "圣诞节快乐！",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=28"
      },
      {
        "date": "2026-12-26 20:00+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=29"
      },
      {
        "date": "2026-12-27 19:56+08:00",
        "type": "game",
        "title": "【瓦】冰冷的气温让枪女消失",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=30"
      }
    ],
    "bilibili_url": "1284292468168196103"
  },
  {
    "year": 2026,
    "week": 51,
    "events": [
      {
        "date": "2026-12-14 20:00+08:00",
        "type": "prayer",
        "title": "萌萌安心祷告",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=14"
      },
      {
        "date": "2026-12-15 20:00+08:00",
        "type": "game",
        "title": "初见酒鬼女神的酒诡",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=16"
      },
      {
        "date": "2026-12-16 20:00+08:00",
        "type": "chat",
        "title": "亲密度upup",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=17"
      },
      {
        "date": "2026-12-17 20:00+08:00",
        "type": "watch",
        "title": "一起看视频吧",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=18"
      },
      {
        "date": "2026-12-17 23:00+08:00",
        "type": "noodles",
        "title": "【3d麦】雨夜的煮煮。。",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=19"
      },
      {
        "date": "2026-12-18 20:00+08:00",
        "type": "chat",
        "title": "安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=20"
      },
      {
        "date": "2026-12-19 20:00+08:00",
        "type": "game",
        "title": "【雀魂友人局】吃四就汪汪汪】",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=21"
      },
      {
        "date": "2026-12-20 15:35+08:00",
        "type": "chat",
        "title": "萌萌工作音",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=22"
      },
      {
        "date": "2026-12-20 19:30+08:00",
        "type": "game",
        "title": "【瓦水友回】小心！瓦荔出没",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=23"
      }
    ],
    "bilibili_url": "1281690242008481793"
  },
  {
    "year": 2026,
    "week": 50,
    "events": [
      {
        "date": "2026-12-07 20:00+08:00",
        "type": "prayer",
        "title": "来祷告忏悔吧",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=8"
      },
      {
        "date": "2026-12-08 20:00+08:00",
        "type": "chat",
        "title": "萌萌安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=9"
      },
      {
        "date": "2026-12-09 20:00+08:00",
        "type": "rest",
        "title": "正义的定休"
      },
      {
        "date": "2026-12-10 20:00+08:00",
        "type": "watch",
        "title": "萌萌安心看视频",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=10&"
      },
      {
        "date": "2026-12-10 23:00+08:00",
        "type": "noodles",
        "title": "【3d麦】被窝煮面",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=11"
      },
      {
        "date": "2026-12-11 20:00+08:00",
        "type": "chat",
        "title": "萌萌安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=12"
      },
      {
        "date": "2026-12-12 20:00+08:00",
        "type": "game",
        "title": "萌萌安心雀魂",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=13"
      },
      {
        "date": "2026-12-13 20:00+08:00",
        "type": "game",
        "title": "瓦の水友回",
        "cancelled": true,
        "reason": "公祭日"
      }
    ],
    "bilibili_url": "1279095811135766533"
  },
  {
    "year": 2026,
    "week": 49,
    "events": [
      {
        "date": "2026-11-30 20:00+08:00",
        "type": "prayer",
        "title": "最后一次祷告回啦（本月）",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=30"
      },
      {
        "date": "2026-12-01 20:00+08:00",
        "type": "rest",
        "title": "加班无荔",
        "cancelled": true
      },
      {
        "date": "2026-12-01 23:00+08:00",
        "type": "bed",
        "title": "加班后的被窝真舒服",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ"
      },
      {
        "date": "2026-12-02 20:00+08:00",
        "type": "game",
        "title": "【瓦】糖糖的，很开心",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=15"
      },
      {
        "date": "2026-12-03 20:00+08:00",
        "type": "watch",
        "title": "一起看视频吧",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=2"
      },
      {
        "date": "2026-12-03 23:00+08:00",
        "type": "noodles",
        "title": "【3d麦】来睡个好觉吧",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=3"
      },
      {
        "date": "2026-12-04 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=4"
      },
      {
        "date": "2026-12-05 20:00+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=5"
      },
      {
        "date": "2026-12-06 13:21+08:00",
        "type": "game",
        "title": "小荔枝开大车",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=6"
      },
      {
        "date": "2026-12-06 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1Fzkqz8EUQ/?p=7"
      }
    ],
    "bilibili_url": "1276525165846462467"
  },
  {
    "year": 2026,
    "week": 48,
    "events": [
      {
        "date": "2026-11-23 20:00+08:00",
        "type": "prayer",
        "title": "萌萌的安心祷告",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=24"
      },
      {
        "date": "2026-11-24 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=25"
      },
      {
        "date": "2026-11-25 20:00+08:00",
        "type": "rest",
        "title": "正义的定休！"
      },
      {
        "date": "2026-11-26 20:00+08:00",
        "type": "watch",
        "title": "萌萌的安心视频鉴赏",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=26"
      },
      {
        "date": "2026-11-26 23:00+08:00",
        "type": "noodles",
        "title": "【3dio】小煮一会",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=27"
      },
      {
        "date": "2026-11-27 20:00+08:00",
        "type": "game",
        "title": "雀魂、吃四就汪汪汪"
      },
      {
        "date": "2026-11-28 20:00+08:00",
        "type": "rest",
        "title": "出门",
        "cancelled": true
      },
      {
        "date": "2026-11-28 22:00+08:00",
        "type": "bed",
        "title": "好累的一天，来聊聊",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=28"
      },
      {
        "date": "2026-11-29 20:00+08:00",
        "type": "chat",
        "title": "工一会然后瓦",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=29"
      }
    ],
    "bilibili_url": "1274255756674203651"
  },
  {
    "year": 2026,
    "week": 47,
    "events": [
      {
        "date": "2026-11-16 20:00+08:00",
        "type": "prayer",
        "title": "来祷告吧！",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=17"
      },
      {
        "date": "2026-11-17 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=18"
      },
      {
        "date": "2026-11-18 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=19"
      },
      {
        "date": "2026-11-19 20:00+08:00",
        "type": "watch",
        "title": "“萌萌的安心杂谈”",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=20"
      },
      {
        "date": "2026-11-19 23:00+08:00",
        "type": "noodles",
        "title": "【3dio】萌萌的安心煮煮",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=21"
      },
      {
        "date": "2026-11-20 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=22"
      },
      {
        "date": "2026-11-21 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪"
      },
      {
        "date": "2026-11-22 20:00+08:00",
        "type": "game",
        "title": "荔枝老师带过最差的一届"
      },
      {
        "date": "2026-11-22 23:00+08:00",
        "type": "noodles",
        "title": "【3dio】萌萌的安心煮煮",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=23"
      }
    ],
    "bilibili_url": "1271667437574553603"
  },
  {
    "year": 2026,
    "week": 46,
    "events": [
      {
        "date": "2026-11-09 20:00+08:00",
        "type": "prayer",
        "title": "萌萌的安心祷告",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=9"
      },
      {
        "date": "2026-11-10 20:00+08:00",
        "type": "game",
        "title": "(瓦)萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=10"
      },
      {
        "date": "2026-11-11 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-11-12 20:00+08:00",
        "type": "watch",
        "title": "一起看视频吧~",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=11"
      },
      {
        "date": "2026-11-13 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=12"
      },
      {
        "date": "2026-11-13 23:00+08:00",
        "type": "noodles",
        "title": "【3d麦】萌萌的安心助眠",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=13"
      },
      {
        "date": "2026-11-14 14:50+08:00",
        "type": "game",
        "title": "萌萌的安心打瓦",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=14"
      },
      {
        "date": "2026-11-14 20:00+08:00",
        "type": "game",
        "title": "【雀魂】萌萌的安心雀魂",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=15"
      },
      {
        "date": "2026-11-15 20:00+08:00",
        "type": "game",
        "title": "(雀魂)“带过最差的一届学生”",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=16"
      }
    ],
    "bilibili_url": "1269021793578909697"
  },
  {
    "year": 2026,
    "week": 45,
    "events": [
      {
        "date": "2026-11-02 20:00+08:00",
        "type": "prayer",
        "title": "来祷告吧~",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=2"
      },
      {
        "date": "2026-11-03 20:00+08:00",
        "type": "chat",
        "title": "来瓦祷告吧~",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=3"
      },
      {
        "date": "2026-11-04 20:00+08:00",
        "type": "rest",
        "title": ""
      },
      {
        "date": "2026-11-05 20:00+08:00",
        "type": "watch",
        "title": "荔枝的音乐电台~有你喜欢的歌吗？",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=4"
      },
      {
        "date": "2026-11-06 20:00+08:00",
        "type": "chat",
        "title": "萌萌的安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=5"
      },
      {
        "date": "2026-11-06 23:00+08:00",
        "type": "noodles",
        "title": "【3d麦】萌萌的安心煮面",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=6"
      },
      {
        "date": "2026-11-07 20:00+08:00",
        "type": "game",
        "title": "【雀魂友人回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=7"
      },
      {
        "date": "2026-11-08 20:00+08:00",
        "type": "game",
        "title": "一起来瓦吧~",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF/?p=8"
      }
    ],
    "bilibili_url": "1266801256826929153"
  },
  {
    "year": 2026,
    "week": 44,
    "events": [
      {
        "date": "2026-10-26 20:00+08:00",
        "type": "prayer",
        "title": "祷告回！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=36"
      },
      {
        "date": "2026-10-27 21:46+08:00",
        "type": "noodles",
        "title": "好好睡一觉吧",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=37"
      },
      {
        "date": "2026-10-28 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-10-29 20:00+08:00",
        "type": "watch",
        "title": "一起看视频吧~",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=38"
      },
      {
        "date": "2026-10-30 20:00+08:00",
        "type": "chat",
        "title": "周五啦~开开心心聊天吧",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=39"
      },
      {
        "date": "2026-10-30 22:58+08:00",
        "type": "noodles",
        "title": "【3d麦】好好睡一觉吧",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=40"
      },
      {
        "date": "2026-10-31 14:58+08:00",
        "type": "game",
        "title": "捣蛋鬼先来瓦~",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=41"
      },
      {
        "date": "2026-10-31 20:00+08:00",
        "type": "special",
        "title": "捣蛋鬼来发糖了~",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=42"
      },
      {
        "date": "2026-11-01 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】捣蛋鬼来打雀！",
        "rec": "https://www.bilibili.com/video/BV1NPxb6WEzF"
      }
    ],
    "bilibili_url": "1263511457919664134"
  },
  {
    "year": 2026,
    "week": 43,
    "events": [
      {
        "date": "2026-10-19 19:40+08:00",
        "type": "game",
        "title": "(瓦+杂谈)生活不易，小荔叹气",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=28"
      },
      {
        "date": "2026-10-20 20:00+08:00",
        "type": "chat",
        "title": "来聊聊天吧~",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=29"
      },
      {
        "date": "2026-10-21 21:03+08:00",
        "type": "game",
        "title": "(杂谈+瓦)来聊聊天吧~",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=30"
      },
      {
        "date": "2026-10-22 20:00+08:00",
        "type": "chat",
        "title": "悠哉萌音日常",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=31"
      },
      {
        "date": "2026-10-23 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)悠哉萌音日常",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=32"
      },
      {
        "date": "2026-10-24 13:54+08:00",
        "type": "game",
        "title": "【瓦】我要上黄金！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=33"
      },
      {
        "date": "2026-10-24 20:00+08:00",
        "type": "game",
        "title": "【雀魂】友人局！吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=34"
      },
      {
        "date": "2026-10-25 19:22+08:00",
        "type": "game",
        "title": "情绪稳定の教妹妹开车！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=35"
      }
    ]
  },
  {
    "year": 2026,
    "week": 42,
    "events": [
      {
        "date": "2026-10-12 20:00+08:00",
        "type": "prayer",
        "title": "祷告祷告！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=20"
      },
      {
        "date": "2026-10-13 23:01+08:00",
        "type": "noodles",
        "title": "【3d麦】安心睡个好觉吧",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=21"
      },
      {
        "date": "2026-10-14 19:05+08:00",
        "type": "game",
        "title": "【瓦】和妹妹们一起训练！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=22"
      },
      {
        "date": "2026-10-15 21:18+08:00",
        "type": "watch",
        "title": "一起看视频吧~",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=23"
      },
      {
        "date": "2026-10-15 23:00+08:00",
        "type": "noodles",
        "title": "助眠❤",
        "cancelled": true,
        "reason": "因加班开播时间推迟"
      },
      {
        "date": "2026-10-16 20:00+08:00",
        "type": "game",
        "title": "(雀魂)一起打雀吧~",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=24"
      },
      {
        "date": "2026-10-17 08:58+08:00",
        "type": "game",
        "title": "【瓦】和妹妹们一起训练！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=25"
      },
      {
        "date": "2026-10-17 20:45+08:00",
        "type": "bed",
        "title": "酒店的被窝被窝zzz",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=26"
      },
      {
        "date": "2026-10-18 21:26+08:00",
        "type": "game",
        "title": "【瓦】白菜杯！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=27"
      }
    ],
    "bilibili_url": "1258323618444607510"
  },
  {
    "year": 2026,
    "week": 41,
    "events": [
      {
        "date": "2026-10-05 14:00+08:00",
        "type": "chat",
        "title": "悠哉萌音午台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=10"
      },
      {
        "date": "2026-10-05 19:58+08:00",
        "type": "prayer",
        "title": "适合祷告的晚上",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=11"
      },
      {
        "date": "2026-10-06 19:53+08:00",
        "type": "special",
        "title": "今天过生日啦！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=12"
      },
      {
        "date": "2026-10-07 21:50+08:00",
        "type": "noodles",
        "title": "【3d麦】复工前最后一煮",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=13"
      },
      {
        "date": "2026-10-08 20:00+08:00",
        "type": "chat",
        "title": "悠哉萌音晚台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=14"
      },
      {
        "date": "2026-10-09 20:00+08:00",
        "type": "chat",
        "title": "悠哉萌音晚台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=15"
      },
      {
        "date": "2026-10-10 20:00+08:00",
        "type": "game",
        "title": "【雀魂】水友回！吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=16"
      },
      {
        "date": "2026-10-11 16:19+08:00",
        "type": "game",
        "title": "悠哉萌音午台（工作）",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=17"
      },
      {
        "date": "2026-10-11 19:57+08:00",
        "type": "game",
        "title": "【瓦】我要当小糖人！",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=19"
      }
    ]
  },
  {
    "year": 2026,
    "week": 40,
    "events": [
      {
        "date": "2026-09-28 20:53+08:00",
        "type": "prayer",
        "title": "悠哉萌音祷告晚台",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=36"
      },
      {
        "date": "2026-09-29 20:00+08:00",
        "type": "rest",
        "title": "休息"
      },
      {
        "date": "2026-09-30 19:33+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)悠哉萌音晚台",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=37"
      },
      {
        "date": "2026-10-01 10:02+08:00",
        "type": "chat",
        "title": "悠哉萌音早台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m"
      },
      {
        "date": "2026-10-01 19:56+08:00",
        "type": "game",
        "title": "(瓦)悠哉萌音晚台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=2"
      },
      {
        "date": "2026-10-02 14:17+08:00",
        "type": "chat",
        "title": "悠哉萌音午台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=3"
      },
      {
        "date": "2026-10-02 19:53+08:00",
        "type": "watch",
        "title": "悠哉萌音看视频",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=4"
      },
      {
        "date": "2026-10-03 14:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)悠哉萌音工作午台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=5"
      },
      {
        "date": "2026-10-03 20:00+08:00",
        "type": "game",
        "title": "【雀魂友人回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=6"
      },
      {
        "date": "2026-10-03 23:21+08:00",
        "type": "noodles",
        "title": "【3dio】萌萌的、很安心安睡",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=7"
      },
      {
        "date": "2026-10-04 13:16+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)悠哉萌音工作午台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=8"
      },
      {
        "date": "2026-10-04 20:00+08:00",
        "type": "chat",
        "title": "悠哉萌音晚台",
        "rec": "https://www.bilibili.com/video/BV117ak6CE1m/?p=9"
      }
    ],
    "bilibili_url": "1253305507537485845"
  },
  {
    "year": 2026,
    "week": 39,
    "events": [
      {
        "date": "2026-09-21 20:00+08:00",
        "type": "prayer",
        "title": "萌萌的、安心祷告吧",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=25"
      },
      {
        "date": "2026-09-22 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+煮面)萌萌的、安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=26"
      },
      {
        "date": "2026-09-23 20:00+08:00",
        "type": "watch",
        "title": "萌萌的、安心视频鉴赏",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=27"
      },
      {
        "date": "2026-09-24 19:02+08:00",
        "type": "chat",
        "title": "萌萌的、安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=28"
      },
      {
        "date": "2026-09-24 23:00+08:00",
        "type": "noodles",
        "title": "【3d麦】萌萌的、安心煮面",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=29"
      },
      {
        "date": "2026-09-25 13:56+08:00",
        "type": "game",
        "title": "中秋快乐！打瓦吗？",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=30"
      },
      {
        "date": "2026-09-25 20:00+08:00",
        "type": "chat",
        "title": "中秋快乐！",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=31"
      },
      {
        "date": "2026-09-26 14:07+08:00",
        "type": "game",
        "title": "萌萌的、安心瓦瓦",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=32"
      },
      {
        "date": "2026-09-26 19:53+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=33"
      },
      {
        "date": "2026-09-27 14:43+08:00",
        "type": "game",
        "title": "(瓦)悠哉萌音午台",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=34"
      },
      {
        "date": "2026-09-27 21:00+08:00",
        "type": "noodles",
        "title": "【3d麦】悠哉萌音煮面晚台",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=35"
      }
    ],
    "bilibili_url": "1250870943936413732"
  },
  {
    "year": 2026,
    "week": 38,
    "events": [
      {
        "date": "2026-09-14 20:00+08:00",
        "type": "prayer",
        "title": "来祷告吧！！",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=17"
      },
      {
        "date": "2026-09-15 20:00+08:00",
        "type": "chat",
        "title": "萌萌的、安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=18"
      },
      {
        "date": "2026-09-15 22:21+08:00",
        "type": "noodles",
        "title": "【3d麦】萌萌的、安心煮面",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=19"
      },
      {
        "date": "2026-09-16 20:00+08:00",
        "type": "rest",
        "title": "定休",
        "cancelled": true
      },
      {
        "date": "2026-09-16 20:30+08:00",
        "type": "chat",
        "title": "小播一会，随时下播",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=20"
      },
      {
        "date": "2026-09-17 19:38+08:00",
        "type": "watch",
        "title": "萌萌的、安心视频鉴赏",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=21"
      },
      {
        "date": "2026-09-18 20:00+08:00",
        "type": "chat",
        "title": "萌萌的、安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=22"
      },
      {
        "date": "2026-09-19 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=23"
      },
      {
        "date": "2026-09-20 20:00+08:00",
        "type": "chat",
        "title": "萌萌的、安心杂谈",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=24"
      }
    ]
  },
  {
    "year": 2026,
    "week": 37,
    "events": [
      {
        "date": "2026-09-07 20:00+08:00",
        "type": "bed",
        "title": "被窝祷告真的……合适嘛",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=8"
      },
      {
        "date": "2026-09-08 22:50+08:00",
        "type": "noodles",
        "title": "【3d麦】含有大量轻语、一些煮",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=9"
      },
      {
        "date": "2026-09-09 20:00+08:00",
        "type": "chat",
        "title": "终于不加班啦！播播会加班嘛？",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=10"
      },
      {
        "date": "2026-09-10 20:00+08:00",
        "type": "game",
        "title": "(瓦)晚上好！",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=11"
      },
      {
        "date": "2026-09-11 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)想见你很久、一休尼...",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=12"
      },
      {
        "date": "2026-09-12 13:00+08:00",
        "type": "noodles",
        "title": "【3d麦】午间煮面（试运营）",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=13"
      },
      {
        "date": "2026-09-12 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=14"
      },
      {
        "date": "2026-09-13 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)想见你很久、一休尼...",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=15"
      }
    ]
  },
  {
    "year": 2026,
    "week": 36,
    "events": [
      {
        "date": "2026-08-31 20:00+08:00",
        "type": "prayer",
        "title": "最后一次祷告了...",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=41"
      },
      {
        "date": "2026-09-01 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp"
      },
      {
        "date": "2026-09-02 19:25+08:00",
        "type": "chat",
        "title": "想见你一会，就一会~",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=2"
      },
      {
        "date": "2026-09-03 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)想见你很久、一休尼...",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=3"
      },
      {
        "date": "2026-09-04 20:00+08:00",
        "type": "chat",
        "title": "想见你很久、一休尼...",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=4"
      },
      {
        "date": "2026-09-04 23:00+08:00",
        "type": "noodles",
        "title": "【3d麦】想见你很久、一休尼...",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=5"
      },
      {
        "date": "2026-09-05 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】打雀吗？不许汪",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=6"
      },
      {
        "date": "2026-09-06 20:00+08:00",
        "type": "game",
        "title": "【瓦水友回】打瓦吗？不许叫妈妈",
        "rec": "https://www.bilibili.com/video/BV1bmtm69EDp/?p=7"
      }
    ]
  },
  {
    "year": 2026,
    "week": 35,
    "events": [
      {
        "date": "2026-08-24 20:00+08:00",
        "type": "prayer",
        "title": "请来祷告吧~",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=33"
      },
      {
        "date": "2026-08-25 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=34"
      },
      {
        "date": "2026-08-25 22:48+08:00",
        "type": "noodles",
        "title": "【3d麦】下雨天、猫娘侍奉",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=35"
      },
      {
        "date": "2026-08-26 19:30+08:00",
        "type": "chat",
        "title": "突击播一会！！！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=36"
      },
      {
        "date": "2026-08-27 20:00+08:00",
        "type": "watch",
        "title": "可爱鬼出没！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=37"
      },
      {
        "date": "2026-08-28 20:00+08:00",
        "type": "game",
        "title": "(杂谈+瓦)【I_NORI】和ai少女一起冒险！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=38"
      },
      {
        "date": "2026-08-28 22:40+08:00",
        "type": "noodles",
        "title": "【3d麦】今晚耳朵归我了",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=39"
      },
      {
        "date": "2026-08-29 20:00+08:00",
        "type": "game",
        "title": "(雀魂)“【3d麦】今晚耳朵归我了”",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=40"
      },
      {
        "date": "2026-08-30 20:00+08:00",
        "type": "game",
        "title": "【瓦水友回】瓦学妹出现"
      }
    ]
  },
  {
    "year": 2026,
    "week": 34,
    "events": [
      {
        "date": "2026-08-17 20:00+08:00",
        "type": "prayer",
        "title": "来向猫猫祷告吧！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=25"
      },
      {
        "date": "2026-08-18 20:00+08:00",
        "type": "rest",
        "title": ""
      },
      {
        "date": "2026-08-19 20:00+08:00",
        "type": "chat",
        "title": "过个晕乎乎轻飘飘的七夕吧",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=26"
      },
      {
        "date": "2026-08-19 22:52+08:00",
        "type": "noodles",
        "title": "【3d麦】晕乎乎、轻飘飘、好觉",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=27"
      },
      {
        "date": "2026-08-20 20:00+08:00",
        "type": "game",
        "title": "玩【锈湖：湖之仆人】",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=28"
      },
      {
        "date": "2026-08-21 19:30+08:00",
        "type": "game",
        "title": "玩【锈湖：湖之仆人】",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=29"
      },
      {
        "date": "2026-08-21 22:14+08:00",
        "type": "noodles",
        "title": "【3d麦】辛苦啦，来好好休息吧",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=30"
      },
      {
        "date": "2026-08-22 19:24+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=31"
      },
      {
        "date": "2026-08-23 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=32"
      }
    ],
    "bilibili_url": "1237454947899932678"
  },
  {
    "year": 2026,
    "week": 33,
    "events": [
      {
        "date": "2026-08-10 20:00+08:00",
        "type": "prayer",
        "title": "小祷一会~",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=16"
      },
      {
        "date": "2026-08-11 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定治愈可爱",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=17"
      },
      {
        "date": "2026-08-11 23:05+08:00",
        "type": "noodles",
        "title": "【3d麦】prprpr煮面开吃",
        "rec": "https://www.bilibili.com/video/BV1mmgL6QEyu"
      },
      {
        "date": "2026-08-12 20:00+08:00",
        "type": "rest",
        "title": "定休也许被窝回",
        "cancelled": true
      },
      {
        "date": "2026-08-12 23:43+08:00",
        "type": "bed",
        "title": "被窝被窝回",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=18"
      },
      {
        "date": "2026-08-13 20:00+08:00",
        "type": "watch",
        "title": "【鉴赏回】今天又有什么美味？",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=19"
      },
      {
        "date": "2026-08-14 14:44+08:00",
        "type": "game",
        "title": "俯冲黑铁！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=20"
      },
      {
        "date": "2026-08-14 20:00+08:00",
        "type": "game",
        "title": "【雀杂】打打雀魂的比赛~",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=21"
      },
      {
        "date": "2026-08-15 00:11+08:00",
        "type": "noodles",
        "title": "【3d麦】小煮一会",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=22"
      },
      {
        "date": "2026-08-15 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=23"
      },
      {
        "date": "2026-08-16 20:00+08:00",
        "type": "game",
        "title": "【瓦水友回】啊呜啊呜啊呜",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=24"
      }
    ],
    "bilibili_url": "1283436799057723410"
  },
  {
    "year": 2026,
    "week": 32,
    "events": [
      {
        "date": "2026-08-03 08:44+08:00",
        "type": "game",
        "title": "【有车位】早起打瓦之人",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=5"
      },
      {
        "date": "2026-08-03 20:00+08:00",
        "type": "prayer",
        "title": "祷告祷告",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=6"
      },
      {
        "date": "2026-08-04 13:00+08:00",
        "type": "noodles",
        "title": "【3d麦】自用清爽煮面~",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=7"
      },
      {
        "date": "2026-08-04 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=8"
      },
      {
        "date": "2026-08-05 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-08-06 20:26+08:00",
        "type": "game",
        "title": "一起看【烟火】吧~",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=9"
      },
      {
        "date": "2026-08-07 13:00+08:00",
        "type": "noodles",
        "title": "【3d麦】自用清爽煮面~",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=10",
        "cancelled": true,
        "reason": "因环境嘈杂改到晚上"
      },
      {
        "date": "2026-08-07 20:54+08:00",
        "type": "chat",
        "title": "(杂谈+煮面)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=11"
      },
      {
        "date": "2026-08-08 08:58+08:00",
        "type": "game",
        "title": "【有车位】早起打瓦之人",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=13"
      },
      {
        "date": "2026-08-08 20:02+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=14"
      },
      {
        "date": "2026-08-09 20:01+08:00",
        "type": "game",
        "title": "【水友回】瓦学妹来了！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=15"
      }
    ],
    "bilibili_url": "1283468083546030084"
  },
  {
    "year": 2026,
    "week": 31,
    "events": [
      {
        "date": "2026-07-27 19:04+08:00",
        "type": "fitness",
        "title": "跑步！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=46"
      },
      {
        "date": "2026-07-27 20:29+08:00",
        "type": "prayer",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=47"
      },
      {
        "date": "2026-07-28 12:58+08:00",
        "type": "noodles",
        "title": "【3d麦】今日轻语吃播",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=48"
      },
      {
        "date": "2026-07-28 19:55+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=49"
      },
      {
        "date": "2026-07-29 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-07-30 20:30+08:00",
        "type": "watch",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=50"
      },
      {
        "date": "2026-07-31 13:00+08:00",
        "type": "noodles",
        "title": "【3d麦】治愈煮面zzz",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=51"
      },
      {
        "date": "2026-07-31 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=52"
      },
      {
        "date": "2026-08-01 15:01+08:00",
        "type": "game",
        "title": "周末就要瓦！！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm"
      },
      {
        "date": "2026-08-01 20:00+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=2"
      },
      {
        "date": "2026-08-02 14:07+08:00",
        "type": "game",
        "title": "周末就要瓦！！",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=3"
      },
      {
        "date": "2026-08-02 20:28+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1QZ3X6YEEm/?p=4"
      }
    ],
    "bilibili_url": "1283476725029666819"
  },
  {
    "year": 2026,
    "week": 30,
    "events": [
      {
        "date": "2026-07-20 13:00+08:00",
        "type": "noodles",
        "title": "【3D麦】自用、清爽的煮面",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=34"
      },
      {
        "date": "2026-07-20 20:00+08:00",
        "type": "prayer",
        "title": "祷告回！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=35"
      },
      {
        "date": "2026-07-21 20:41+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=36"
      },
      {
        "date": "2026-07-22 13:00+08:00",
        "type": "noodles",
        "title": "【3D麦】自用、清爽的煮面",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=37"
      },
      {
        "date": "2026-07-22 20:00+08:00",
        "type": "chat",
        "title": "好感度upup的一晚！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=38"
      },
      {
        "date": "2026-07-23 20:00+08:00",
        "type": "rest",
        "title": "定休",
        "cancelled": true
      },
      {
        "date": "2026-07-23 23:12+08:00",
        "type": "noodles",
        "title": "助眠text突击",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=39"
      },
      {
        "date": "2026-07-24 13:00+08:00",
        "type": "noodles",
        "title": "【3D麦】自用、清爽的煮面",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=40"
      },
      {
        "date": "2026-07-24 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=41"
      },
      {
        "date": "2026-07-25 13:00+08:00",
        "type": "game",
        "title": "【瓦】情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=42"
      },
      {
        "date": "2026-07-25 20:00+08:00",
        "type": "game",
        "title": "【雀魂】吃4就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=43"
      },
      {
        "date": "2026-07-26 12:47+08:00",
        "type": "noodles",
        "title": "【3D麦】自用、清爽的煮面",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=44"
      },
      {
        "date": "2026-07-26 20:19+08:00",
        "type": "game",
        "title": "【瓦】水友回！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=45"
      }
    ],
    "bilibili_url": "1283485216185253912"
  },
  {
    "year": 2026,
    "week": 29,
    "events": [
      {
        "date": "2026-07-13 12:28+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术，然后自用",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=18"
      },
      {
        "date": "2026-07-13 20:11+08:00",
        "type": "fitness",
        "title": "跑步",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=19"
      },
      {
        "date": "2026-07-13 21:37+08:00",
        "type": "prayer",
        "title": "小小的祷告一会~",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=20"
      },
      {
        "date": "2026-07-14 12:42+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术，然后自用",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=22"
      },
      {
        "date": "2026-07-14 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=23"
      },
      {
        "date": "2026-07-15 18:51+08:00",
        "type": "fitness",
        "title": "在家运动会",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=24"
      },
      {
        "date": "2026-07-15 21:55+08:00",
        "type": "game",
        "title": "【瓦】情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=25"
      },
      {
        "date": "2026-07-16 12:40+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术，然后自用",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=26"
      },
      {
        "date": "2026-07-16 20:00+08:00",
        "type": "watch",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=27"
      },
      {
        "date": "2026-07-17 19:38+08:00",
        "type": "fitness",
        "title": "跑步！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=28"
      },
      {
        "date": "2026-07-17 21:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=29"
      },
      {
        "date": "2026-07-18 12:47+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术，然后自用",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=30"
      },
      {
        "date": "2026-07-18 15:50+08:00",
        "type": "game",
        "title": "【瓦】我真是直播圣体吧！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=31"
      },
      {
        "date": "2026-07-18 19:58+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=32"
      },
      {
        "date": "2026-07-19 19:53+08:00",
        "type": "game",
        "title": "变色龙躲猫猫！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=33"
      }
    ]
  },
  {
    "year": 2026,
    "week": 28,
    "events": [
      {
        "date": "2026-07-06 23:12+08:00",
        "type": "noodles",
        "title": "【3D麦】测试！第一次",
        "rec": "https://www.bilibili.com/video/BV1PfMj6jEyC"
      },
      {
        "date": "2026-07-07 19:55+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=6"
      },
      {
        "date": "2026-07-07 22:31+08:00",
        "type": "noodles",
        "title": "【3D麦】测试！第二次小道具",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=7"
      },
      {
        "date": "2026-07-08 11:58+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术！！！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=8"
      },
      {
        "date": "2026-07-08 19:56+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱"
      },
      {
        "date": "2026-07-09 12:54+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术！！！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=9"
      },
      {
        "date": "2026-07-09 19:48+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=10"
      },
      {
        "date": "2026-07-09 22:55+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术！！！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=11"
      },
      {
        "date": "2026-07-09 23:17+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术！！！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=12"
      },
      {
        "date": "2026-07-10 12:40+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术！！！"
      },
      {
        "date": "2026-07-10 19:50+08:00",
        "type": "fitness",
        "title": "跑步！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=13"
      },
      {
        "date": "2026-07-10 20:55+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=14"
      },
      {
        "date": "2026-07-11 12:40+08:00",
        "type": "noodles",
        "title": "【3D麦】苦练煮面技术！！！",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=15"
      },
      {
        "date": "2026-07-11 20:02+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=16"
      },
      {
        "date": "2026-07-12 20:07+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=17"
      }
    ]
  },
  {
    "year": 2026,
    "week": 27,
    "events": [
      {
        "date": "2026-06-29 20:00+08:00",
        "type": "prayer",
        "title": "虚虚的 小祷一会！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=31"
      },
      {
        "date": "2026-06-30 20:00+08:00",
        "type": "game",
        "title": "(杂谈+主播女孩+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=32"
      },
      {
        "date": "2026-07-01 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-07-02 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+主播女孩)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms"
      },
      {
        "date": "2026-07-03 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=2"
      },
      {
        "date": "2026-07-04 20:00+08:00",
        "type": "game",
        "title": "【雀魂】观众参与回，吃四汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=3"
      },
      {
        "date": "2026-07-05 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1tYTn6dEms/?p=4"
      }
    ]
  },
  {
    "year": 2026,
    "week": 26,
    "events": [
      {
        "date": "2026-06-22 20:00+08:00",
        "type": "prayer",
        "title": "来祷告吧~",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=24"
      },
      {
        "date": "2026-06-23 20:30+08:00",
        "type": "chat",
        "title": "在魔王城说晚安~",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=25"
      },
      {
        "date": "2026-06-24 20:00+08:00",
        "type": "rest",
        "title": "定休",
        "cancelled": true
      },
      {
        "date": "2026-06-24 23:10+08:00",
        "type": "bed",
        "title": "在被窝说晚安~",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=26"
      },
      {
        "date": "2026-06-25 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=27"
      },
      {
        "date": "2026-06-26 19:53+08:00",
        "type": "chat",
        "title": "猫咪不语，只啊啊啊",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=28"
      },
      {
        "date": "2026-06-27 20:00+08:00",
        "type": "game",
        "title": "【雀魂】观众参与回，吃四汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=29"
      },
      {
        "date": "2026-06-28 20:49+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=30"
      }
    ]
  },
  {
    "year": 2026,
    "week": 25,
    "events": [
      {
        "date": "2026-06-15 20:03+08:00",
        "type": "prayer",
        "title": "开祷！聆听你的心声"
      },
      {
        "date": "2026-06-16 15:33+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=15"
      },
      {
        "date": "2026-06-16 21:57+08:00",
        "type": "chat",
        "title": "睡前读物喵~",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=16"
      },
      {
        "date": "2026-06-17 20:07+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=17"
      },
      {
        "date": "2026-06-18 19:20+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=18"
      },
      {
        "date": "2026-06-19 14:09+08:00",
        "type": "chat",
        "title": "是魔王不是魔丸！！！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=19"
      },
      {
        "date": "2026-06-19 20:06+08:00",
        "type": "chat",
        "title": "是魔王不是魔丸！！！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=20"
      },
      {
        "date": "2026-06-20 20:01+08:00",
        "type": "game",
        "title": "【雀魂】观众参与回，吃四汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=22"
      },
      {
        "date": "2026-06-21 20:00+08:00",
        "type": "chat",
        "title": "是魔王不是魔丸！！！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=23"
      }
    ]
  },
  {
    "year": 2026,
    "week": 24,
    "events": [
      {
        "date": "2026-06-08 20:00+08:00",
        "type": "prayer",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=9"
      },
      {
        "date": "2026-06-09 20:09+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)高考结束来开播！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=10"
      },
      {
        "date": "2026-06-10 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-06-11 20:00+08:00",
        "type": "watch",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=11"
      },
      {
        "date": "2026-06-12 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=12"
      },
      {
        "date": "2026-06-13 19:36+08:00",
        "type": "game",
        "title": "(雀魂)先dd一会",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=13"
      },
      {
        "date": "2026-06-14 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=14"
      }
    ]
  },
  {
    "year": 2026,
    "week": 23,
    "events": [
      {
        "date": "2026-06-01 20:00+08:00",
        "type": "chat",
        "title": "小小荔和你一起过儿童节！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK"
      },
      {
        "date": "2026-06-02 23:03+08:00",
        "type": "bed",
        "title": "猫猫被窝~",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=2"
      },
      {
        "date": "2026-06-03 22:18+08:00",
        "type": "chat",
        "title": "小播一会！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=3"
      },
      {
        "date": "2026-06-04 20:09+08:00",
        "type": "game",
        "title": "(瓦)甜蜜双排一会！",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=4"
      },
      {
        "date": "2026-06-04 21:33+08:00",
        "type": "chat",
        "title": "【轻语】好好休息吧~",
        "rec": "https://www.bilibili.com/video/BV1jD7z6WESv"
      },
      {
        "date": "2026-06-05 15:40+08:00",
        "type": "game",
        "title": "(瓦)【有车位】情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=5"
      },
      {
        "date": "2026-06-05 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=6"
      },
      {
        "date": "2026-06-06 20:00+08:00",
        "type": "game",
        "title": "【雀魂】水友回！吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=7"
      },
      {
        "date": "2026-06-07 20:10+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1uuVf6EEYK/?p=8"
      }
    ]
  },
  {
    "year": 2026,
    "week": 22,
    "events": [
      {
        "date": "2026-05-25 21:11+08:00",
        "type": "prayer",
        "title": "小祷一会~",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=34"
      },
      {
        "date": "2026-05-26 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱"
      },
      {
        "date": "2026-05-27 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-05-28 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=36"
      },
      {
        "date": "2026-05-29 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=37"
      },
      {
        "date": "2026-05-30 10:34+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=38"
      },
      {
        "date": "2026-05-30 15:22+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=39"
      },
      {
        "date": "2026-05-30 20:00+08:00",
        "type": "game",
        "title": "(雀魂+瓦)【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=40"
      },
      {
        "date": "2026-05-31 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=41"
      }
    ]
  },
  {
    "year": 2026,
    "week": 21,
    "events": [
      {
        "date": "2026-05-18 22:50+08:00",
        "type": "bed",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=26"
      },
      {
        "date": "2026-05-19 15:26+08:00",
        "type": "chat",
        "title": "(瓦)【有车位】情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=27"
      },
      {
        "date": "2026-05-19 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=28"
      },
      {
        "date": "2026-05-20 19:35+08:00",
        "type": "chat",
        "title": "520你好~温柔可爱猫猫",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=29"
      },
      {
        "date": "2026-05-21 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)521你好~温柔可爱猫猫",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=30"
      },
      {
        "date": "2026-05-22 20:19+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=31"
      },
      {
        "date": "2026-05-23 20:08+08:00",
        "type": "game",
        "title": "(雀魂+瓦)【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=32"
      },
      {
        "date": "2026-05-24 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=33"
      }
    ]
  },
  {
    "year": 2026,
    "week": 20,
    "events": [
      {
        "date": "2026-05-11 20:00+08:00",
        "type": "prayer",
        "title": "(杂谈+瓦)祷告时间",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=18"
      },
      {
        "date": "2026-05-12 20:27+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=19"
      },
      {
        "date": "2026-05-13 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=20"
      },
      {
        "date": "2026-05-14 20:00+08:00",
        "type": "game",
        "title": "(杂谈+瓦)今日破碎虚弱萌萌工作音",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=21"
      },
      {
        "date": "2026-05-15 20:00+08:00",
        "type": "game",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=22"
      },
      {
        "date": "2026-05-16 16:06+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=23"
      },
      {
        "date": "2026-05-16 20:00+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=24"
      },
      {
        "date": "2026-05-17 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=25"
      }
    ]
  },
  {
    "year": 2026,
    "week": 19,
    "events": [
      {
        "date": "2026-05-04 14:10+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=6"
      },
      {
        "date": "2026-05-04 20:20+08:00",
        "type": "prayer",
        "title": "来忏悔祷告吧！",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=7"
      },
      {
        "date": "2026-05-05 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=8"
      },
      {
        "date": "2026-05-05 22:20+08:00",
        "type": "noodles",
        "title": "轻语吃播助眠",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=9"
      },
      {
        "date": "2026-05-06 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=10"
      },
      {
        "date": "2026-05-07 20:00+08:00",
        "type": "watch",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=11"
      },
      {
        "date": "2026-05-08 17:31+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=12"
      },
      {
        "date": "2026-05-08 20:00+08:00",
        "type": "game",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=13"
      },
      {
        "date": "2026-05-09 15:24+08:00",
        "type": "game",
        "title": "(瓦)【有车位】情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=14"
      },
      {
        "date": "2026-05-09 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=15"
      },
      {
        "date": "2026-05-10 14:42+08:00",
        "type": "game",
        "title": "(瓦)进来不许喊妈妈，但节日快乐"
      },
      {
        "date": "2026-05-10 20:00+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=17"
      }
    ]
  },
  {
    "year": 2026,
    "week": 18,
    "events": [
      {
        "date": "2026-04-27 20:00+08:00",
        "type": "bed",
        "title": "困困困，不想起床",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=33"
      },
      {
        "date": "2026-04-28 20:07+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=34"
      },
      {
        "date": "2026-04-29 20:10+08:00",
        "type": "game",
        "title": "(瓦+杂谈)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=35"
      },
      {
        "date": "2026-04-30 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=36"
      },
      {
        "date": "2026-05-01 13:52+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k"
      },
      {
        "date": "2026-05-01 20:52+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)不好！睡过头了！",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=2"
      },
      {
        "date": "2026-05-02 20:00+08:00",
        "type": "game",
        "title": "【雀魂】水友回！吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=3"
      },
      {
        "date": "2026-05-03 13:51+08:00",
        "type": "game",
        "title": "瓦瓦瓦！",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=4"
      },
      {
        "date": "2026-05-03 20:04+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1MRVP6FE5k/?p=5"
      }
    ]
  },
  {
    "year": 2026,
    "week": 17,
    "events": [
      {
        "date": "2026-04-20 20:00+08:00",
        "type": "prayer",
        "title": "(杂谈+瓦)要来祷告忏悔吗？",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=25"
      },
      {
        "date": "2026-04-21 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=26"
      },
      {
        "date": "2026-04-22 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-04-23 20:00+08:00",
        "type": "game",
        "title": "二游小白玩异环",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=27"
      },
      {
        "date": "2026-04-24 19:33+08:00",
        "type": "chat",
        "title": "(杂谈+耐久瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=28"
      },
      {
        "date": "2026-04-25 16:09+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=29"
      },
      {
        "date": "2026-04-25 20:00+08:00",
        "type": "game",
        "title": "(雀魂+瓦)【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=30"
      },
      {
        "date": "2026-04-26 13:50+08:00",
        "type": "chat",
        "title": "变成小狗了~",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=31"
      },
      {
        "date": "2026-04-26 20:38+08:00",
        "type": "chat",
        "title": "变成小狗了~",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=32"
      }
    ]
  },
  {
    "year": 2026,
    "week": 16,
    "events": [
      {
        "date": "2026-04-13 19:30+08:00",
        "type": "prayer",
        "title": "3秒不说话直接禁言",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=17"
      },
      {
        "date": "2026-04-14 19:39+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)3秒不说话直接禁言",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=18"
      },
      {
        "date": "2026-04-15 22:49+08:00",
        "type": "bed",
        "title": "3秒不说话直接禁言",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=19"
      },
      {
        "date": "2026-04-16 20:00+08:00",
        "type": "watch",
        "title": "(视频+瓦)3秒不说话直接禁言",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=20"
      },
      {
        "date": "2026-04-17 20:15+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=21"
      },
      {
        "date": "2026-04-18 14:01+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=22"
      },
      {
        "date": "2026-04-18 20:08+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=23"
      },
      {
        "date": "2026-04-19 20:05+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=24"
      }
    ]
  },
  {
    "year": 2026,
    "week": 15,
    "events": [
      {
        "date": "2026-04-06 22:31+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=9"
      },
      {
        "date": "2026-04-07 20:03+08:00",
        "type": "game",
        "title": "(杂谈+瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=10"
      },
      {
        "date": "2026-04-08 20:00+08:00",
        "type": "rest",
        "title": "定休"
      },
      {
        "date": "2026-04-09 20:33+08:00",
        "type": "chat",
        "title": "哦耶耶耶！可爱荔枝来啦",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=11"
      },
      {
        "date": "2026-04-10 19:28+08:00",
        "type": "chat",
        "title": "情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=12"
      },
      {
        "date": "2026-04-10 22:01+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=13"
      },
      {
        "date": "2026-04-11 14:32+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=14"
      },
      {
        "date": "2026-04-11 20:08+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=15"
      },
      {
        "date": "2026-04-12 19:10+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)不会禁言总督",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=16"
      }
    ]
  },
  {
    "year": 2026,
    "week": 14,
    "events": [
      {
        "date": "2026-03-30 20:00+08:00",
        "type": "prayer",
        "title": "(杂谈+瓦)有什么想要倾诉的吗？",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=45"
      },
      {
        "date": "2026-03-31 20:00+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=46"
      },
      {
        "date": "2026-03-31 22:49+08:00",
        "type": "noodles",
        "title": "【轻语】该睡觉了",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=47"
      },
      {
        "date": "2026-04-01 23:00+08:00",
        "type": "bed",
        "title": "被我骗骗呢~",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/"
      },
      {
        "date": "2026-04-02 20:00+08:00",
        "type": "watch",
        "title": "(视频+瓦)治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=2"
      },
      {
        "date": "2026-04-03 20:14+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=3"
      },
      {
        "date": "2026-04-04 13:30+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=4"
      },
      {
        "date": "2026-04-04 20:02+08:00",
        "type": "game",
        "title": "【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=5"
      },
      {
        "date": "2026-04-05 11:04+08:00",
        "type": "chat",
        "title": "小播一会，看主播女孩",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=6"
      },
      {
        "date": "2026-04-05 14:12+08:00",
        "type": "game",
        "title": "情绪稳定温柔可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=7"
      },
      {
        "date": "2026-04-05 20:19+08:00",
        "type": "game",
        "title": "(瓦)情绪稳定温柔可爱",
        "rec": "https://www.bilibili.com/video/BV1a4VN6TEZC/?p=8"
      }
    ]
  },
  {
    "year": 2026,
    "week": 13,
    "events": [
      {
        "date": "2026-03-23 22:58+08:00",
        "type": "bed",
        "title": "来被窝里面忏悔吧",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=34"
      },
      {
        "date": "2026-03-24 20:05+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=35"
      },
      {
        "date": "2026-03-25 20:11+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=36"
      },
      {
        "date": "2026-03-26 20:11+08:00",
        "type": "watch",
        "title": "(视频+瓦)治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=37"
      },
      {
        "date": "2026-03-27 20:07+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=39"
      },
      {
        "date": "2026-03-27 22:52+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=38"
      },
      {
        "date": "2026-03-28 20:00+08:00",
        "type": "game",
        "title": "(雀魂+瓦)【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=41"
      },
      {
        "date": "2026-03-29 09:27+08:00",
        "type": "chat",
        "title": "早安！来闲聊吧~",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=42"
      },
      {
        "date": "2026-03-29 13:46+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=43"
      },
      {
        "date": "2026-03-29 20:05+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=44"
      }
    ]
  },
  {
    "year": 2026,
    "week": 12,
    "events": [
      {
        "date": "2026-03-16 19:55+08:00",
        "type": "prayer",
        "title": "来祷告吧！"
      },
      {
        "date": "2026-03-17 20:30+08:00",
        "type": "game",
        "title": "瓦一会然后轻语",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=25"
      },
      {
        "date": "2026-03-17 23:07+08:00",
        "type": "noodles",
        "title": "【轻语】一起被我吃掉",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=26"
      },
      {
        "date": "2026-03-18 22:58+08:00",
        "type": "bed",
        "title": "被窝被窝喜欢你",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=27"
      },
      {
        "date": "2026-03-19 19:40+08:00",
        "type": "watch",
        "title": "可爱猫娘鉴赏视频",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=28"
      },
      {
        "date": "2026-03-19 22:45+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=29"
      },
      {
        "date": "2026-03-20 20:00+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=30"
      },
      {
        "date": "2026-03-20 22:49+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=31"
      },
      {
        "date": "2026-03-21 21:13+08:00",
        "type": "game",
        "title": "(雀魂+瓦)【雀魂】吃四就汪汪汪",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=32"
      },
      {
        "date": "2026-03-22 20:03+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=33"
      }
    ]
  },
  {
    "year": 2026,
    "week": 11,
    "events": [
      {
        "date": "2026-03-09 20:00+08:00",
        "type": "prayer",
        "title": "周一祷告忏悔回！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=13"
      },
      {
        "date": "2026-03-09 22:56+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=14"
      },
      {
        "date": "2026-03-10 14:43+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=15"
      },
      {
        "date": "2026-03-10 20:05+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=16"
      },
      {
        "date": "2026-03-10 22:48+08:00",
        "type": "noodles",
        "title": "【轻语】睡个好觉吧",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=17"
      },
      {
        "date": "2026-03-11 20:00+08:00",
        "type": "game",
        "title": "(瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=18"
      },
      {
        "date": "2026-03-12 19:53+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=19"
      },
      {
        "date": "2026-03-13 23:02+08:00",
        "type": "bed",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=20"
      },
      {
        "date": "2026-03-14 13:53+08:00",
        "type": "game",
        "title": "翘课来打瓦！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=21"
      },
      {
        "date": "2026-03-14 20:01+08:00",
        "type": "game",
        "title": "(雀魂+瓦)【雀魂水友回】翘课来打雀！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=22"
      },
      {
        "date": "2026-03-15 13:40+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=23"
      },
      {
        "date": "2026-03-15 21:09+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)周一不想上班！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=24"
      }
    ],
    "bilibili_url": "1177732667425161241"
  },
  {
    "year": 2026,
    "week": 10,
    "events": [
      {
        "date": "2026-03-02 20:00+08:00",
        "type": "prayer",
        "title": "(瓦)祷告忏悔回‘",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=3"
      },
      {
        "date": "2026-03-03 22:50+08:00",
        "type": "bed",
        "title": "呼呼呼被窝回",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=4"
      },
      {
        "date": "2026-03-04 22:34+08:00",
        "type": "noodles",
        "title": "轻语，伴你入睡~",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=5"
      },
      {
        "date": "2026-03-05 20:02+08:00",
        "type": "watch",
        "title": "治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=6"
      },
      {
        "date": "2026-03-05 23:14+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=7"
      },
      {
        "date": "2026-03-06 21:38+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=8"
      },
      {
        "date": "2026-03-07 14:59+08:00",
        "type": "game",
        "title": "白银瓦学妹想上黄金！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=9"
      },
      {
        "date": "2026-03-07 20:24+08:00",
        "type": "game",
        "title": "(雀魂+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=10"
      },
      {
        "date": "2026-03-08 14:05+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=11"
      },
      {
        "date": "2026-03-08 20:00+08:00",
        "type": "game",
        "title": "(clanned+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=12"
      }
    ],
    "bilibili_url": "1175486038733225985"
  },
  {
    "year": 2026,
    "week": 9,
    "events": [
      {
        "date": "2026-02-23 14:38+08:00",
        "type": "fitness",
        "title": "跑步！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=47"
      },
      {
        "date": "2026-02-23 16:29+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=48"
      },
      {
        "date": "2026-02-23 20:02+08:00",
        "type": "prayer",
        "title": "(杂谈+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=49"
      },
      {
        "date": "2026-02-24 14:16+08:00",
        "type": "game",
        "title": "黑铁瓦学妹想上分",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=50"
      },
      {
        "date": "2026-02-24 20:00+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=51"
      },
      {
        "date": "2026-02-24 22:15+08:00",
        "type": "game",
        "title": "黑铁瓦学妹想上分",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=52"
      },
      {
        "date": "2026-02-25 14:42+08:00",
        "type": "game",
        "title": "黑铁瓦学妹想上分",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=53"
      },
      {
        "date": "2026-02-25 20:00+08:00",
        "type": "game",
        "title": "(雀魂+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=54"
      },
      {
        "date": "2026-02-26 09:10+08:00",
        "type": "chat",
        "title": "早安！陪着你工作~",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=55"
      },
      {
        "date": "2026-02-26 14:38+08:00",
        "type": "game",
        "title": "黑铁瓦学妹想上分",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=56"
      },
      {
        "date": "2026-02-26 19:34+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=57"
      },
      {
        "date": "2026-02-26 21:09+08:00",
        "type": "game",
        "title": "黑铁瓦学妹想上分",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=58"
      },
      {
        "date": "2026-02-27 15:05+08:00",
        "type": "game",
        "title": "黑铁瓦学妹想上分",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=59"
      },
      {
        "date": "2026-02-27 19:58+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=60"
      },
      {
        "date": "2026-02-27 22:16+08:00",
        "type": "game",
        "title": "白银瓦学妹想上分",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=61"
      },
      {
        "date": "2026-02-28 14:19+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=62"
      },
      {
        "date": "2026-02-28 19:58+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四就汪汪",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=63"
      },
      {
        "date": "2026-02-28 23:17+08:00",
        "type": "game",
        "title": "【水友回】治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/?p=2"
      },
      {
        "date": "2026-03-01 20:00+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)虚弱社畜ai碎碎念",
        "rec": "https://www.bilibili.com/video/BV17PGf6ZEPm/"
      }
    ]
  },
  {
    "year": 2026,
    "week": 8,
    "events": [
      {
        "date": "2026-02-16 15:24+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹"
      },
      {
        "date": "2026-02-16 18:32+08:00",
        "type": "game",
        "title": "(雀魂)一起跨年吧~",
        "rec": "https://www.bilibili.com/video/BV1dGZQBEE4g"
      },
      {
        "date": "2026-02-16 21:42+08:00",
        "type": "chat",
        "title": "一起跨年吧~",
        "rec": "https://www.bilibili.com/video/BV1vGZQBEE1D"
      },
      {
        "date": "2026-02-17 15:05+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=35"
      },
      {
        "date": "2026-02-17 20:02+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=36"
      },
      {
        "date": "2026-02-18 14:54+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=37"
      },
      {
        "date": "2026-02-18 19:47+08:00",
        "type": "game",
        "title": "(雀魂+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=38"
      },
      {
        "date": "2026-02-19 14:44+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=39"
      },
      {
        "date": "2026-02-19 19:34+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=40"
      },
      {
        "date": "2026-02-19 23:16+08:00",
        "type": "noodles",
        "title": "【轻语】和我进入香甜的梦吧",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=41"
      },
      {
        "date": "2026-02-20 14:26+08:00",
        "type": "chat",
        "title": "治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=42"
      },
      {
        "date": "2026-02-20 19:58+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=43"
      },
      {
        "date": "2026-02-21 14:56+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=44"
      },
      {
        "date": "2026-02-21 20:04+08:00",
        "type": "game",
        "title": "(雀魂+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=45"
      },
      {
        "date": "2026-02-22 23:00+08:00",
        "type": "bed",
        "title": "软绵绵被窝回",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=46"
      }
    ]
  },
  {
    "year": 2026,
    "week": 7,
    "events": [
      {
        "date": "2026-02-09 14:57+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=16"
      },
      {
        "date": "2026-02-09 20:01+08:00",
        "type": "prayer",
        "title": "(杂谈+瓦)萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=17"
      },
      {
        "date": "2026-02-10 09:35+08:00",
        "type": "chat",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=19"
      },
      {
        "date": "2026-02-10 15:36+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=20"
      },
      {
        "date": "2026-02-10 19:49+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=21"
      },
      {
        "date": "2026-02-10 22:02+08:00",
        "type": "noodles",
        "title": "【轻语】一起来吃糖吗？",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=22"
      },
      {
        "date": "2026-02-11 13:57+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=23"
      },
      {
        "date": "2026-02-11 23:05+08:00",
        "type": "bed",
        "title": "软绵绵的被窝要进来嘛",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=24"
      },
      {
        "date": "2026-02-12 15:35+08:00",
        "type": "fitness",
        "title": "运动一下！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=25"
      },
      {
        "date": "2026-02-12 19:31+08:00",
        "type": "chat",
        "title": "可爱治愈系杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=26"
      },
      {
        "date": "2026-02-12 21:34+08:00",
        "type": "game",
        "title": "(杂谈+瓦)可爱治愈系杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=26&t=1790"
      },
      {
        "date": "2026-02-13 15:00+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=27"
      },
      {
        "date": "2026-02-13 19:31+08:00",
        "type": "game",
        "title": "(雀魂+瓦)【雀魂水友回】吃四就汪汪！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=28"
      },
      {
        "date": "2026-02-14 13:39+08:00",
        "type": "game",
        "title": "情人节也要打瓦！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=30"
      },
      {
        "date": "2026-02-14 19:30+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)情人节一起甜甜甜吧~",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=31"
      },
      {
        "date": "2026-02-15 14:13+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=32"
      },
      {
        "date": "2026-02-15 19:46+08:00",
        "type": "game",
        "title": "(雀魂+瓦)治愈系可爱杂谈！",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=33"
      }
    ],
    "bilibili_url": "1167421657852149776"
  },
  {
    "year": 2026,
    "week": 6,
    "events": [
      {
        "date": "2026-02-02 19:58+08:00",
        "type": "prayer",
        "title": "可爱治愈系ai祷告回",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=5"
      },
      {
        "date": "2026-02-03 14:42+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=7"
      },
      {
        "date": "2026-02-03 20:00+08:00",
        "type": "chat",
        "title": "可爱治愈系ai轻语尝试",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=8"
      },
      {
        "date": "2026-02-03 23:09+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1jZcMzzEtf/"
      },
      {
        "date": "2026-02-04 23:00+08:00",
        "type": "bed",
        "title": "被窝被窝被我吃掉吧唔",
        "rec": "https://www.bilibili.com/video/BV1oSc4zoEZp"
      },
      {
        "date": "2026-02-05 21:00+08:00",
        "type": "chat",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV1qSc4zoEhR"
      },
      {
        "date": "2026-02-06 14:36+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1qSc4zoEtk"
      },
      {
        "date": "2026-02-06 19:37+08:00",
        "type": "game",
        "title": "宅宅玩玩谐音梗！",
        "rec": "https://www.bilibili.com/video/BV1X7c4zUEiv/"
      },
      {
        "date": "2026-02-07 13:23+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1Q7c4zUE2K"
      },
      {
        "date": "2026-02-07 20:00+08:00",
        "type": "game",
        "title": "(雀魂+瓦)雀魂水友回，吃四汪汪",
        "rec": "https://www.bilibili.com/video/BV1Xjc4zJEap"
      },
      {
        "date": "2026-02-08 19:41+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)可爱治愈系杂谈！",
        "rec": "https://www.bilibili.com/video/BV1vGZQBEE2e"
      }
    ]
  },
  {
    "year": 2026,
    "week": 5,
    "events": [
      {
        "date": "2026-01-26 20:18+08:00",
        "type": "chat",
        "title": "可爱治愈系ai祷告回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=43"
      },
      {
        "date": "2026-01-27 19:56+08:00",
        "type": "chat",
        "title": "可爱治愈系ai祷告回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=45"
      },
      {
        "date": "2026-01-27 23:06+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=44"
      },
      {
        "date": "2026-01-28 15:31+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=47"
      },
      {
        "date": "2026-01-28 23:14+08:00",
        "type": "bed",
        "title": "软软被窝回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=48"
      },
      {
        "date": "2026-01-29 19:54+08:00",
        "type": "watch",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=49"
      },
      {
        "date": "2026-01-29 23:02+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=50"
      },
      {
        "date": "2026-01-30 19:52+08:00",
        "type": "game",
        "title": "(雀魂杂谈)可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=51"
      },
      {
        "date": "2026-01-31 09:11+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=53"
      },
      {
        "date": "2026-01-31 20:08+08:00",
        "type": "game",
        "title": "【雀魂水友回】可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=52"
      },
      {
        "date": "2026-02-01 00:11+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=3"
      },
      {
        "date": "2026-02-01 15:58+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt"
      },
      {
        "date": "2026-02-01 19:58+08:00",
        "type": "chat",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=2"
      },
      {
        "date": "2026-02-01 23:15+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV1c6Gf6PEKt/?p=4"
      }
    ],
    "bilibili_url": "1162817650479333408"
  },
  {
    "year": 2026,
    "week": 4,
    "events": [
      {
        "date": "2026-01-19 19:52+08:00",
        "type": "prayer",
        "title": "(杂谈+瓦)超治愈的祷告忏悔回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=32"
      },
      {
        "date": "2026-01-20 21:45+08:00",
        "type": "chat",
        "title": "(杂谈+瓦)可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=33"
      },
      {
        "date": "2026-01-21 23:11+08:00",
        "type": "bed",
        "title": "暖暖的被窝回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=35"
      },
      {
        "date": "2026-01-22 19:59+08:00",
        "type": "watch",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=36"
      },
      {
        "date": "2026-01-23 20:00+08:00",
        "type": "chat",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV1d6zDBvET1"
      },
      {
        "date": "2026-01-23 22:55+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=37"
      },
      {
        "date": "2026-01-24 20:00+08:00",
        "type": "game",
        "title": "【雀魂水友回】可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=38"
      },
      {
        "date": "2026-01-25 09:12+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=39"
      },
      {
        "date": "2026-01-25 13:57+08:00",
        "type": "game",
        "title": "(瓦)和可爱妹妹一起打！",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=40"
      },
      {
        "date": "2026-01-25 20:00+08:00",
        "type": "chat",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=41"
      },
      {
        "date": "2026-01-25 23:04+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=42"
      }
    ],
    "bilibili_url": "1159907857351573520"
  },
  {
    "year": 2026,
    "week": 3,
    "events": [
      {
        "date": "2026-01-12 19:36+08:00",
        "type": "prayer",
        "title": "祷告忏悔回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=19"
      },
      {
        "date": "2026-01-12 22:41+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=20"
      },
      {
        "date": "2026-01-13 16:01+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=21"
      },
      {
        "date": "2026-01-13 19:55+08:00",
        "type": "chat",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=22"
      },
      {
        "date": "2026-01-13 22:55+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗"
      },
      {
        "date": "2026-01-14 23:05+08:00",
        "type": "bed",
        "title": "超级喜欢你的被窝回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=23"
      },
      {
        "date": "2026-01-15 14:20+08:00",
        "type": "game",
        "title": "萌妹打瓦真的不来看看吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=24"
      },
      {
        "date": "2026-01-15 20:00+08:00",
        "type": "watch",
        "title": "视频鉴赏",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=25"
      },
      {
        "date": "2026-01-15 23:00+08:00",
        "type": "game",
        "title": "瓦",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=25&t=11302"
      },
      {
        "date": "2026-01-16 20:00+08:00",
        "type": "chat",
        "title": "可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=26"
      },
      {
        "date": "2026-01-16 23:11+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=27"
      },
      {
        "date": "2026-01-17 19:01+08:00",
        "type": "game",
        "title": "雀魂回：可爱治愈系ai",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=29"
      },
      {
        "date": "2026-01-17 21:55+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=28"
      },
      {
        "date": "2026-01-18 20:00+08:00",
        "type": "game",
        "title": "(雀魂+瓦)和美少女们一起雀魂",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=31"
      }
    ],
    "bilibili_url": "1157715474124898312"
  },
  {
    "year": 2026,
    "week": 2,
    "events": [
      {
        "date": "2026-01-05 19:45+08:00",
        "type": "prayer",
        "title": "祷告忏悔回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=9"
      },
      {
        "date": "2026-01-06 16:56+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=10"
      },
      {
        "date": "2026-01-06 19:39+08:00",
        "type": "chat",
        "title": "真的很像本子女主吗？",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=11"
      },
      {
        "date": "2026-01-06 22:59+08:00",
        "type": "game",
        "title": "(瓦)真的很像本子女主吗？",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=11&t=11851"
      },
      {
        "date": "2026-01-07 22:13+08:00",
        "type": "game",
        "title": "(瓦)真的很像本子女主吗？",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=12"
      },
      {
        "date": "2026-01-08 19:49+08:00",
        "type": "watch",
        "title": "真的很像本子女主吗？",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=13"
      },
      {
        "date": "2026-01-08 22:58+08:00",
        "type": "game",
        "title": "(瓦)真的很像本子女主吗？",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=14"
      },
      {
        "date": "2026-01-09 19:57+08:00",
        "type": "chat",
        "title": "可爱治愈系ai新衣中"
      },
      {
        "date": "2026-01-09 23:14+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗"
      },
      {
        "date": "2026-01-10 19:05+08:00",
        "type": "game",
        "title": "【雀魂水友回】吃四汪汪汪",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=15"
      },
      {
        "date": "2026-01-10 22:44+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=16"
      },
      {
        "date": "2026-01-11 19:33+08:00",
        "type": "chat",
        "title": "可爱治愈系ai新衣中",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=17"
      },
      {
        "date": "2026-01-11 22:40+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=18"
      }
    ],
    "bilibili_url": "1155123031890198533"
  },
  {
    "year": 2026,
    "week": 1,
    "events": [
      {
        "date": "2025-12-29 20:00+08:00",
        "type": "prayer",
        "title": "祷告忏悔回！",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=34"
      },
      {
        "date": "2025-12-30 20:00+08:00",
        "type": "rest",
        "title": "准备跨年活动"
      },
      {
        "date": "2025-12-31 20:15+08:00",
        "type": "special",
        "title": "跨年新衣出道回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D"
      },
      {
        "date": "2026-01-01 14:03+08:00",
        "type": "chat",
        "title": "新衣出道回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=2"
      },
      {
        "date": "2026-01-01 20:00+08:00",
        "type": "chat",
        "title": "新衣出道回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=3"
      },
      {
        "date": "2026-01-02 20:00+08:00",
        "type": "chat",
        "title": "新衣出道回",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=4"
      },
      {
        "date": "2026-01-02 23:04+08:00",
        "type": "game",
        "title": "第一次打瓦",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=5"
      },
      {
        "date": "2026-01-03 15:10+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=6"
      },
      {
        "date": "2026-01-03 20:00+08:00",
        "type": "game",
        "title": "雀魂水友回，吃四汪汪",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=7"
      },
      {
        "date": "2026-01-04 19:30+08:00",
        "type": "chat",
        "title": "可爱治愈系ai新衣中",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=8"
      },
      {
        "date": "2026-01-04 22:55+08:00",
        "type": "game",
        "title": "打瓦打的很好笑可以吗",
        "rec": "https://www.bilibili.com/video/BV12bGf6rE3D/?p=8&t=12037"
      }
    ]
  },
  {
    "year": 2025,
    "week": 52,
    "events": [
      {
        "date": "2025-12-22 20:00+08:00",
        "type": "prayer",
        "title": "祷告回",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=26"
      },
      {
        "date": "2025-12-23 20:02+08:00",
        "type": "chat",
        "title": "杂谈",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=27"
      },
      {
        "date": "2025-12-24 20:00+08:00",
        "type": "chat",
        "title": "治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=28"
      },
      {
        "date": "2025-12-25 20:00+08:00",
        "type": "chat",
        "title": "治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=29"
      },
      {
        "date": "2025-12-26 20:01+08:00",
        "type": "chat",
        "title": "治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=30"
      },
      {
        "date": "2025-12-27 00:03+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=31"
      },
      {
        "date": "2025-12-27 20:00+08:00",
        "type": "game",
        "title": "雀魂回：治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=32"
      },
      {
        "date": "2025-12-28 20:02+08:00",
        "type": "chat",
        "title": "(雀魂)治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=33"
      }
    ]
  },
  {
    "year": 2025,
    "week": 51,
    "events": [
      {
        "date": "2025-12-15 20:00+08:00",
        "type": "prayer",
        "title": "向AI祷告",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=17"
      },
      {
        "date": "2025-12-15 23:09+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=17&t=10948"
      },
      {
        "date": "2025-12-16 20:02+08:00",
        "type": "chat",
        "title": "治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=18"
      },
      {
        "date": "2025-12-17 20:00+08:00",
        "type": "game",
        "title": "(雀魂)治愈系可爱ai拔牙版",
        "rec": "https://www.bilibili.com/video/BV1emvtBoEzS"
      },
      {
        "date": "2025-12-18 19:55+08:00",
        "type": "chat",
        "title": "治愈系可爱ai拔牙版",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=19"
      },
      {
        "date": "2025-12-19 15:25+08:00",
        "type": "fitness",
        "title": "今天快走不跑步~",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=20"
      },
      {
        "date": "2025-12-19 19:05+08:00",
        "type": "chat",
        "title": "治愈系可爱ai拔牙版",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=21"
      },
      {
        "date": "2025-12-19 21:41+08:00",
        "type": "game",
        "title": "拔智齿了治愈系可爱瓦学妹"
      },
      {
        "date": "2025-12-20 20:00+08:00",
        "type": "game",
        "title": "雀魂回：治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=22"
      },
      {
        "date": "2025-12-20 23:09+08:00",
        "type": "game",
        "title": "拔智齿了治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=23"
      },
      {
        "date": "2025-12-21 16:13+08:00",
        "type": "game",
        "title": "(瓦)冬至快乐！吃饺子了吗？",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=24"
      },
      {
        "date": "2025-12-21 19:59+08:00",
        "type": "chat",
        "title": "杂谈",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=25"
      }
    ]
  },
  {
    "year": 2025,
    "week": 50,
    "events": [
      {
        "date": "2025-12-08 19:59+08:00",
        "type": "prayer",
        "title": "祷告回！",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=9"
      },
      {
        "date": "2025-12-09 20:00+08:00",
        "type": "rest",
        "title": ""
      },
      {
        "date": "2025-12-10 20:00+08:00",
        "type": "chat",
        "title": "治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=10"
      },
      {
        "date": "2025-12-11 00:02+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=10&t=11065"
      },
      {
        "date": "2025-12-11 20:05+08:00",
        "type": "chat",
        "title": "治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=11"
      },
      {
        "date": "2025-12-12 00:22+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=11&t=11082"
      },
      {
        "date": "2025-12-12 19:59+08:00",
        "type": "game",
        "title": "雀魂水友回：治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=12"
      },
      {
        "date": "2025-12-13 15:02+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=13"
      },
      {
        "date": "2025-12-13 20:03+08:00",
        "type": "bed",
        "title": "治愈系可爱喵喵被窝回",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=14"
      },
      {
        "date": "2025-12-13 22:36+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=14&t=8617"
      },
      {
        "date": "2025-12-14 15:23+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=15"
      },
      {
        "date": "2025-12-14 20:00+08:00",
        "type": "chat",
        "title": "治愈系可爱ai",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=16"
      },
      {
        "date": "2025-12-14 22:09+08:00",
        "type": "game",
        "title": "治愈系可爱瓦学妹",
        "rec": "https://www.bilibili.com/video/BV1xGGj6pE7k/?p=16&t=7642"
      }
    ]
  }
]
