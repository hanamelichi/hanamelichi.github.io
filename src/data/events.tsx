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
    "week": 51,
    "events": [
      {
        "date": "2026-12-14 20:00+08:00",
        "type": "prayer",
        "title": "萌萌安心祷告"
      },
      {
        "date": "2026-12-15 20:00+08:00",
        "type": "game",
        "title": "【酒鬼女神的酒诡】初见"
      },
      {
        "date": "2026-12-16 20:00+08:00",
        "type": "special",
        "title": "航海粉丝日！"
      },
      {
        "date": "2026-12-17 20:00+08:00",
        "type": "watch",
        "title": "视频鉴赏回"
      },
      {
        "date": "2026-12-17 23:00+08:00",
        "type": "noodles",
        "title": "煮面❤"
      },
      {
        "date": "2026-12-18 20:00+08:00",
        "type": "chat",
        "title": "杂谈"
      },
      {
        "date": "2026-12-19 20:00+08:00",
        "type": "game",
        "title": "雀魂水友回"
      },
      {
        "date": "2026-12-20 20:00+08:00",
        "type": "game",
        "title": "瓦水友回"
      }
    ],
    "bilibili_url": "1281690242008481793"
  }
]
