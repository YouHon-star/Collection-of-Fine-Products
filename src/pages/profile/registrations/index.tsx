// @title 我的报名
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { Image } from '@tarojs/components'
import { useDidShow } from '@tarojs/taro'
import { getRegistrationsByUser } from '@/db/activities'
import type { Registration } from '@/types'

const statusMap: Record<string, string> = {
  pending: '待确认',
  confirmed: '已确认',
  completed: '已完成',
  cancelled: '已取消'
}

const statusColor: Record<string, string> = {
  pending: 'text-orange-500',
  confirmed: 'text-green-500',
  completed: 'text-blue-500',
  cancelled: 'text-muted-foreground'
}

export default function MyRegistrationsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])

  const loadData = useCallback(async () => {
    const list = await getRegistrationsByUser('guest')
    setRegistrations(list)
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
        <div className="text-xl font-bold text-foreground">我的报名</div>
      </div>

      <div className="px-4 pb-24">
        {registrations.map((item) => (
          <div key={item.id} className="mb-4 overflow-hidden rounded-2xl bg-card shadow-sm" onClick={() => Taro.navigateTo({ url: `/pages/activities/detail/index?id=${item.activityId}` })}>
            <div className="flex p-4">
              <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                <Image className="h-full w-full" src={item.activity.imageUrl} mode="aspectFill" />
              </div>
              <div className="ml-4 flex-1">
                <div className="mb-2 line-clamp-1 text-lg font-bold text-foreground">{item.activity.title}</div>
                <div className="mb-1 text-sm text-muted-foreground">{item.activity.location}</div>
                <div className="text-sm text-muted-foreground">{item.activity.date} {item.activity.time}</div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border px-4 py-3">
              <div className="text-sm text-muted-foreground">报名时间：{item.registeredAt}</div>
              <div className={`text-sm font-medium ${statusColor[item.status]}`}>{statusMap[item.status]}</div>
            </div>
          </div>
        ))}

        {registrations.length === 0 && (
          <div className="py-16 text-center text-base text-muted-foreground">
            <div className="i-mdi-clipboard-text-outline mx-auto mb-3 text-5xl text-muted-foreground" />
            <div>暂无报名记录</div>
          </div>
        )}
      </div>
    </div>
  )
}
