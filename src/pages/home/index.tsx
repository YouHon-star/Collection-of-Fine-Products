// @title 首页
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { Image } from '@tarojs/components'
import { useDidShow } from '@tarojs/taro'
import { getActivities, getActivityCategories, registerActivity } from '@/db/activities'
import { createMessage } from '@/db/messages'
import { getPrivacyAgreed } from '@/utils/storage'
import { PrivacyModal } from '@/components/PrivacyModal'
import type { Activity, ActivityCategory } from '@/types'

const categories: { name: ActivityCategory; icon: string; color: string }[] = [
  { name: '好物分享', icon: 'i-mdi-map-marker-heart', color: 'bg-red-400' },
  { name: '优惠专区', icon: 'i-mdi-clipboard-text', color: 'bg-blue-400' },
  { name: '精选活动', icon: 'i-mdi-thumb-up', color: 'bg-orange-400' },
  { name: '专属福利', icon: 'i-mdi-shield-plus', color: 'bg-green-500' }
]

const memberBadges = [
  { name: '铜卡会员', color: 'bronze', label: '新会员专享', bg: 'bg-gradient-bronze' },
  { name: '银卡会员', color: 'silver', label: '低至 9 折', bg: 'bg-gradient-silver' },
  { name: '金卡会员', color: 'gold', label: '低至 7 折', bg: 'bg-gradient-gold' },
  { name: '黑卡会员', color: 'black', label: '专属活动优先购', bg: 'bg-gradient-dark' }
]

export default function HomePage() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [keyword, setKeyword] = useState('')
  const [activeCategory, setActiveCategory] = useState<ActivityCategory | '全部'>('全部')
  const [loading, setLoading] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

  const loadData = useCallback(async () => {
    setLoading(true)
    const list = await getActivities({ keyword, category: activeCategory })
    setActivities(list)
    setLoading(false)
  }, [keyword, activeCategory])

  useEffect(() => {
    if (!getPrivacyAgreed()) {
      setShowPrivacy(true)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  useDidShow(() => {
    loadData()
  })

  const handleSearch = (e: any) => {
    const ev = e as any
    const value = ev.detail?.value ?? ev.target?.value ?? ''
    setKeyword(value)
  }

  const handleCategory = (name: ActivityCategory) => {
    setActiveCategory((prev) => (prev === name ? '全部' : name))
  }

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

  const formatDisplayDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
  }

  return (
    <div className="min-h-screen bg-background">
      <PrivacyModal visible={showPrivacy} onClose={() => setShowPrivacy(false)} />

      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-warm px-4 pt-12 pb-8">
        <div className="relative z-10 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-md">
              <div className="i-mdi-hand-heart text-3xl text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white drop-shadow-sm">汇佳集</div>
              <div className="text-sm text-white/90">会员活动与好物精选平台</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm" onClick={() => Taro.navigateTo({ url: '/pages/profile/messages/index' })}>
              <div className="i-mdi-message-text-outline text-2xl text-primary" />
            </div>
            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm" onClick={() => Taro.switchTab({ url: '/pages/profile/index' })}>
              <Image className="h-full w-full" src="https://api.dicebear.com/7.x/avataaars/svg?seed=guest" mode="aspectFill" />
            </div>
          </div>
        </div>

        {/* Green hills decoration */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16">
          <svg viewBox="0 0 375 64" className="h-full w-full" preserveAspectRatio="none">
            <path d="M0 64 L0 40 Q60 10 120 35 T250 30 Q320 10 375 40 L375 64 Z" fill="#7BC67E" />
            <path d="M0 64 L0 50 Q80 25 160 45 T280 38 Q340 30 375 50 L375 64 Z" fill="#4CAF50" />
          </svg>
        </div>
      </div>

      {/* Member Benefits Card */}
      <div className="-mt-4 px-4 relative z-20">
        <div className="rounded-3xl bg-card p-5 shadow-lg">
          <div className="mb-4">
            <div className="text-xl font-bold text-foreground">会员等级权益</div>
            <div className="text-base text-muted-foreground">等级越高，专享价格越优惠</div>
          </div>
          <div className="mb-4 flex gap-6 overflow-x-auto">
            {memberBadges.map((badge) => (
              <div key={badge.name} className="flex w-32 flex-shrink-0 flex-col items-center">
                <div className={`relative mb-2 flex h-20 w-20 items-center justify-center rounded-full ${badge.bg} shadow-md`}>
                  <div className="i-mdi-shield-star text-4xl text-white" />
                </div>
                <div className="mb-2 text-sm font-bold text-foreground">{badge.name}</div>
                <div className="w-full rounded-xl bg-secondary px-2 py-2 text-center">
                  <div className="text-xs font-medium text-muted-foreground">{badge.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-3 rounded-full bg-card px-4 py-3 shadow-sm border border-border">
          <div className="i-mdi-magnify text-2xl text-muted-foreground" />
          <input
            className="flex-1 text-base text-foreground bg-transparent outline-none"
            placeholder="搜索活动、好物"
            value={keyword}
            onInput={handleSearch}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-4 gap-4 px-4 pb-4">
        {categories.map((cat) => (
          <div key={cat.name} className="flex flex-col items-center gap-2" onClick={() => handleCategory(cat.name)}>
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${cat.color} shadow-sm transition-transform active:scale-95`}>
              <div className={`${cat.icon} text-3xl text-white`} />
            </div>
            <div className={`text-sm font-medium ${activeCategory === cat.name ? 'text-primary' : 'text-foreground'}`}>
              {cat.name}
            </div>
          </div>
        ))}
      </div>

      {/* Activity List */}
      <div className="px-4 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {activities.map((activity) => (
            <div key={activity.id} className="overflow-hidden rounded-2xl bg-card shadow-sm" onClick={() => Taro.navigateTo({ url: `/pages/activities/detail/index?id=${activity.id}` })}>
              <div className="relative h-32 w-full">
                <Image className="h-full w-full" src={activity.imageUrl} mode="aspectFill" />
                <div className="absolute left-2 top-2 rounded-lg bg-primary/90 px-2 py-1">
                  <div className="text-xs font-medium text-white">{activity.category}</div>
                </div>
              </div>
              <div className="p-3">
                <div className="mb-2 line-clamp-2 text-base font-bold text-foreground">{activity.title}</div>
                <div className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <div className="i-mdi-map-marker text-primary" />
                  <div className="truncate">{activity.location}</div>
                </div>
                <div className="mb-3 text-xs text-muted-foreground">
                  {formatDisplayDate(activity.date)} {activity.time}
                </div>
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
        {loading && (
          <div className="py-6 text-center text-base text-muted-foreground">加载中...</div>
        )}
        {!loading && activities.length === 0 && (
          <div className="py-12 text-center text-base text-muted-foreground">暂无相关活动</div>
        )}
      </div>
    </div>
  )
}
