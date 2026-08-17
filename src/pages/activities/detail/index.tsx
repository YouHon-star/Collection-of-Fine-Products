// @title 活动详情
import { useCallback, useEffect, useMemo, useState } from 'react'
import Taro from '@tarojs/taro'
import { Image } from '@tarojs/components'
import { getActivityById, registerActivity, hasRegistered } from '@/db/activities'
import { createMessage } from '@/db/messages'
import type { Activity } from '@/types'

export default function ActivityDetailPage() {
  const id = useMemo(() => Taro.getCurrentInstance().router?.params?.id || '', [])
  const [activity, setActivity] = useState<Activity | null>(null)
  const [registered, setRegistered] = useState(false)
  const [loading, setLoading] = useState(false)

  const loadData = useCallback(async () => {
    if (!id) return
    setLoading(true)
    const data = await getActivityById(id)
    setActivity(data)
    setRegistered(await hasRegistered('guest', id))
    setLoading(false)
  }, [id])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleRegister = async () => {
    if (!activity) return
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
      setRegistered(true)
      loadData()
    } else {
      Taro.showToast({ title: '已报名或失败', icon: 'none' })
    }
  }

  const getButtonState = () => {
    if (!activity) return { text: '加载中', disabled: true }
    if (registered) return { text: '已报名', disabled: true }
    if (activity.status === 'ended') return { text: '已结束', disabled: true }
    if (activity.status === 'full') return { text: '已满员', disabled: true }
    return { text: '立即报名', disabled: false }
  }

  const buttonState = getButtonState()

  return (
    <div className="min-h-screen bg-background">
      {activity && (
        <>
          <div className="relative h-56 w-full">
            <Image className="h-full w-full" src={activity.imageUrl} mode="aspectFill" />
          </div>

          <div className="-mt-4 rounded-t-3xl bg-card px-5 py-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-primary/10 px-3 py-1">
                <div className="text-sm font-medium text-primary">{activity.category}</div>
              </div>
              <div className="text-sm text-muted-foreground">
                {activity.enrolled}/{activity.capacity} 人已报名
              </div>
            </div>

            <div className="mb-4 text-2xl font-bold text-foreground">{activity.title}</div>

            <div className="mb-4 space-y-3">
              <div className="flex items-center gap-3 text-base text-foreground">
                <div className="i-mdi-map-marker text-primary text-xl" />
                <div>{activity.location}</div>
              </div>
              <div className="flex items-center gap-3 text-base text-foreground">
                <div className="i-mdi-calendar text-primary text-xl" />
                <div>{activity.date} {activity.time}</div>
              </div>
              <div className="flex items-center gap-3 text-base text-foreground">
                <div className="i-mdi-cash text-primary text-xl" />
                <div>{activity.fee > 0 ? `¥${activity.fee}` : '免费'}</div>
              </div>
            </div>

            <div className="mb-4 rounded-2xl bg-secondary p-4">
              <div className="mb-2 text-lg font-bold text-foreground">活动介绍</div>
              <div className="text-base text-muted-foreground leading-relaxed">{activity.description}</div>
            </div>

            <div className="mb-24 rounded-2xl bg-secondary p-4">
              <div className="mb-2 text-lg font-bold text-foreground">报名要求</div>
              <div className="text-base text-muted-foreground leading-relaxed">{activity.requirements}</div>
            </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card px-5 py-4">
            <button
              type="button"
              disabled={buttonState.disabled}
              className={`w-full flex items-center justify-center leading-none break-keep rounded-xl ${buttonState.disabled ? 'bg-muted' : 'bg-primary'}`}
              onClick={handleRegister}
            >
              <div className={`py-4 text-xl font-medium ${buttonState.disabled ? 'text-muted-foreground' : 'text-primary-foreground'}`}>
                {buttonState.text}
              </div>
            </button>
          </div>
        </>
      )}

      {loading && !activity && (
        <div className="flex min-h-screen items-center justify-center text-base text-muted-foreground">加载中...</div>
      )}
    </div>
  )
}
