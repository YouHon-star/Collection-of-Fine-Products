import Taro from '@tarojs/taro'
import type { PendingActivity } from '@/types'

const STORAGE_KEY = 'pending_activities'

function readAll(): PendingActivity[] {
  try {
    const value = Taro.getStorageSync(STORAGE_KEY)
    return Array.isArray(value) ? (value as PendingActivity[]) : []
  } catch {
    return []
  }
}

function writeAll(list: PendingActivity[]): void {
  try {
    Taro.setStorageSync(STORAGE_KEY, list)
  } catch {
    // ignore
  }
}

export async function submitActivity(data: {
  title: string
  organizer: string
  description: string
  location: string
  fee: number
  imageUrl: string
  submittedBy: string
}): Promise<PendingActivity> {
  const pending: PendingActivity = {
    id: `${Date.now()}`,
    title: data.title,
    organizer: data.organizer,
    description: data.description,
    location: data.location,
    fee: data.fee,
    imageUrl: data.imageUrl,
    submittedBy: data.submittedBy,
    submittedAt: new Date().toLocaleString('zh-CN'),
    status: 'pending'
  }

  const list = readAll()
  list.unshift(pending)
  writeAll(list)

  return pending
}

export async function getPendingActivitiesByUser(userId: string): Promise<PendingActivity[]> {
  return readAll().filter((item) => item.submittedBy === userId)
}
