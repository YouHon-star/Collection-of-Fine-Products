// @title 消息中心
import { useCallback, useEffect, useState } from 'react'
import { useDidShow } from '@tarojs/taro'
import { getMessages } from '@/db/messages'
import type { Message } from '@/types'

const typeMap: Record<string, string> = {
  registration: '报名通知',
  reminder: '活动提醒',
  change: '活动变更'
}

const typeColor: Record<string, string> = {
  registration: 'bg-primary',
  reminder: 'bg-blue-400',
  change: 'bg-orange-400'
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])

  const loadData = useCallback(async () => {
    const list = await getMessages('guest')
    setMessages(list)
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  useDidShow(() => {
    loadData()
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-background px-4 py-3 shadow-sm">
        <div className="text-xl font-bold text-foreground">消息中心</div>
      </div>

      <div className="px-4 pb-24">
        {messages.map((item) => (
          <div key={item.id} className="mb-4 rounded-2xl bg-card p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`rounded-md px-2 py-1 text-xs text-white ${typeColor[item.type]}`}>{typeMap[item.type]}</div>
                <div className="text-base font-bold text-foreground">{item.title}</div>
              </div>
              {!item.read && <div className="h-2 w-2 rounded-full bg-primary" />}
            </div>
            <div className="text-base text-muted-foreground leading-relaxed">{item.content}</div>
            <div className="mt-2 text-sm text-muted-foreground">{item.createdAt}</div>
          </div>
        ))}

        {messages.length === 0 && (
          <div className="py-16 text-center text-base text-muted-foreground">
            <div className="i-mdi-bell-off-outline mx-auto mb-3 text-5xl text-muted-foreground" />
            <div>暂无消息</div>
          </div>
        )}
      </div>
    </div>
  )
}
