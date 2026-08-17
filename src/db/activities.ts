import type { Activity, ActivityCategory, Registration } from '@/types'

const mockActivities: Activity[] = [
  {
    id: '1',
    title: '周末亲子烘焙课堂',
    location: '汇佳集体验中心',
    date: '2026-08-20',
    time: '09:30',
    description: '邀请专业烘焙师现场教学，家长与孩子共同制作甜品，不同等级会员享不同专享价。',
    requirements: '适合家庭参与，需提前预约',
    fee: 0,
    category: '精选活动',
    capacity: 50,
    enrolled: 36,
    status: 'open',
    imageUrl: 'https://placehold.co/600x400/png'
  },
  {
    id: '2',
    title: '高端护肤体验沙龙',
    location: '汇佳集体验中心',
    date: '2026-08-22',
    time: '14:00',
    description: '联合知名品牌开展护肤体验沙龙，现场试用产品并享会员专享折扣价。',
    requirements: '限会员本人参加',
    fee: 29,
    category: '精选活动',
    capacity: 20,
    enrolled: 18,
    status: 'open',
    imageUrl: 'https://placehold.co/600x400/png'
  },
  {
    id: '3',
    title: '进口零食大礼包',
    location: '汇佳集优选商城',
    date: '2026-08-25',
    time: '10:00',
    description: '精选进口零食组合礼包，会员等级越高价格越低，支持包邮到家。',
    requirements: '会员专享，数量有限',
    fee: 59,
    category: '好物分享',
    capacity: 30,
    enrolled: 30,
    status: 'full',
    imageUrl: 'https://placehold.co/600x400/png'
  },
  {
    id: '4',
    title: '秋冬保湿精华套装',
    location: '汇佳集优选商城',
    date: '2026-08-28',
    time: '09:00',
    description: '秋冬换季保湿精华套装，会员专享价，黑卡会员可享折上折优惠。',
    requirements: '数量有限，先到先得',
    fee: 199,
    category: '好物分享',
    capacity: 40,
    enrolled: 12,
    status: 'open',
    imageUrl: 'https://placehold.co/600x400/png'
  },
  {
    id: '5',
    title: '居家香薰蜡烛礼盒',
    location: '汇佳集优选商城',
    date: '2026-09-01',
    time: '13:30',
    description: '天然大豆蜡香薰礼盒，限时优惠，会员尊享更低折扣。',
    requirements: '限时抢购，售完即止',
    fee: 39,
    category: '优惠专区',
    capacity: 25,
    enrolled: 8,
    status: 'open',
    imageUrl: 'https://placehold.co/600x400/png'
  },
  {
    id: '6',
    title: '会员专属福利券包',
    location: '汇佳集会员中心',
    date: '2026-09-05',
    time: '08:00',
    description: '会员专属福利券包，含活动抵用券与好物折扣券，不同等级会员券额不同。',
    requirements: '限会员领取',
    fee: 0,
    category: '专属福利',
    capacity: 60,
    enrolled: 60,
    status: 'full',
    imageUrl: 'https://placehold.co/600x400/png'
  }
]

let registrations: Registration[] = []

export async function getActivities(params: { keyword?: string; category?: string } = {}): Promise<Activity[]> {
  const { keyword, category } = params
  let result = [...mockActivities]

  if (category && category !== '全部') {
    result = result.filter((item) => item.category === category)
  }

  if (keyword) {
    const lower = keyword.toLowerCase()
    result = result.filter((item) =>
      item.title.toLowerCase().includes(lower) ||
      item.location.toLowerCase().includes(lower) ||
      item.description.toLowerCase().includes(lower)
    )
  }

  return result
}

export async function getActivityById(id: string): Promise<Activity | null> {
  return mockActivities.find((item) => item.id === id) || null
}

export async function registerActivity(data: {
  userId: string
  activityId: string
  tier: string
}): Promise<Registration | null> {
  const activity = await getActivityById(data.activityId)
  if (!activity) return null

  const exists = registrations.find((r) => r.userId === data.userId && r.activityId === data.activityId)
  if (exists) return null

  const registration: Registration = {
    id: `${Date.now()}`,
    userId: data.userId,
    activityId: data.activityId,
    registeredAt: new Date().toISOString(),
    status: 'confirmed',
    activity
  }
  registrations.push(registration)

  activity.enrolled += 1
  if (activity.enrolled >= activity.capacity) {
    activity.status = 'full'
  }

  return registration
}

export async function getRegistrationsByUser(userId: string): Promise<Registration[]> {
  return registrations.filter((r) => r.userId === userId)
}

export async function hasRegistered(userId: string, activityId: string): Promise<boolean> {
  return registrations.some((r) => r.userId === userId && r.activityId === activityId)
}

export function getActivityCategories(): ActivityCategory[] {
  return ['好物分享', '优惠专区', '精选活动', '专属福利']
}
