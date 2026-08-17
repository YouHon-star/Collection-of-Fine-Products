// @title 活动
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { Image } from '@tarojs/components'
import { useDidShow } from '@tarojs/taro'
import { getActivities, getActivityCategories, registerActivity } from '@/db/activities'
import { createMessage } from '@/db/messages'
import type { Activity, ActivityCategory } from '@/types'

const categories: ActivityCategory[] = ['好物分享', '优惠专区', '精选活动', '专属福利']

const categoryColors: Record<string, string> = {
  '好物分享': 'bg-red-400',
  '优惠专区': 'bg-blue-400',
  '精选活动': 'bg-orange-400',
  '专属福利': 'bg-green-500'
}

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [activeCategory, setActiveCategory] = useState<ActivityCategory | '全部'>('全部')

  const loadData = useCallback(async () => {
    const list = await getActivities({ category: activeCategory })
    setActivities(list)
  }, [activeCategory])

  useEffect(() => {
    loadData()
  }, [loadData])

  useDidShow(() => {
    loadData()
  })

  const handleRegister = async (activity: Activity, e: any) => {
    e?.stopPropagation?.()
    const registration = await registerActivity({ userId: 'guest', activityId: activity.id, tier: 'none' })
    if (registration) {
      await createMessage({
        userId: 'guest',
        title: '报名成功',
        content: `您已成功报名"${activity.title}"活动，请准时参加。`,
        read: false,
        type: 'registration'
      })
      Taro.showToast({ title: '报名成功', icon: 'success' })
      loadData()
    } else {
      Taro.showToast({ title: '已报名或失败', icon: 'none' })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-background px-4 py-3 shadow-sm">
        <div className="text-xl font-bold text-foreground">活动广场</div>
      </div>

      <div className="flex gap-3 overflow-x-auto px-4 py-3">
        <button
          type="button"
          onClick={() => setActiveCategory('全部')}
          className={`flex-shrink-0 rounded-full px-4 py-2 text-base font-medium ${activeCategory === '全部' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground border border-border'}`}
        >
          全部
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 rounded-full px-4 py-2 text-base font-medium ${activeCategory === cat ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground border border-border'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="px-4 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {activities.map((activity) => (
            <div key={activity.id} className="overflow-hidden rounded-2xl bg-card shadow-sm" onClick={() => Taro.navigateTo({ url: `/pages/activities/detail/index?id=${activity.id}` })}>
              <div className="relative h-36 w-full">
                <Image className="h-full w-full" src={activity.imageUrl} mode="aspectFill" />
                <div className={`absolute left-2 top-2 rounded-lg px-2 py-1 ${categoryColors[activity.category]}`}>
                  <div className="text-xs font-medium text-white">{activity.category}</div>
                </div>
              </div>
              <div className="p-3">
                <div className="mb-2 line-clamp-2 text-base font-bold text-foreground">{activity.title}</div>
                <div className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <div className="i-mdi-map-marker text-primary" />
                  <div className="truncate">{activity.location}</div>
                </div>
                <div className="mb-3 text-xs text-muted-foreground">{activity.date} {activity.time}</div>
                <button
                  type="button"
                  className="w-full flex items-center justify-center leading-none break-keep rounded-full bg-primary"
                  onClick={(e) => handleRegister(activity, e)}
                >
                  <div className="py-2 text-sm font-medium text-primary-foreground">立即报名</div>
                </button>
              </div>
            </div>
          ))}
        </div>
        {activities.length === 0 && (
          <div className="py-12 text-center text-base text-muted-foreground">暂无相关活动</div>
        )}
      </div>
    </div>
  )
}
