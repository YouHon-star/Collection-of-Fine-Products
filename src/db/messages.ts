import type { Message } from '@/types'

const mockMessages: Message[] = [
  {
    id: '1',
    userId: 'guest',
    title: '报名成功',
    content: '您已成功报名"周末亲子烘焙课堂"活动，请准时参加。',
    createdAt: '2026-08-13 09:30',
    read: false,
    type: 'registration'
  },
  {
    id: '2',
    userId: 'guest',
    title: '活动提醒',
    content: '您报名的"高端护肤体验沙龙"活动将于明天开始。',
    createdAt: '2026-08-12 18:00',
    read: true,
    type: 'reminder'
  },
  {
    id: '3',
    userId: 'guest',
    title: '活动变更',
    content: '"秋冬保湿精华套装"提货地点调整为汇佳集体验中心。',
    createdAt: '2026-08-10 14:00',
    read: true,
    type: 'change'
  }
]

export async function getMessages(userId: string): Promise<Message[]> {
  return mockMessages.filter((m) => m.userId === userId || m.userId === 'guest')
}

export async function createMessage(data: Omit<Message, 'id' | 'createdAt'>): Promise<Message> {
  const message: Message = {
    ...data,
    id: `${Date.now()}`,
    createdAt: new Date().toLocaleString('zh-CN')
  }
  mockMessages.unshift(message)
  return message
}
