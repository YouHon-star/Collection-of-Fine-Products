export type ActivityCategory = '好物分享' | '优惠专区' | '精选活动' | '专属福利'

export type ActivityStatus = 'open' | 'full' | 'ended'

export interface Activity {
  id: string
  title: string
  location: string
  date: string
  time: string
  description: string
  requirements: string
  fee: number
  category: ActivityCategory
  capacity: number
  enrolled: number
  status: ActivityStatus
  imageUrl: string
}

export type MemberTier = 'bronze' | 'silver' | 'gold' | 'black' | 'none'

export interface MemberBenefit {
  tier: MemberTier
  name: string
  badgeColor: string
  discount: string
  description: string
}

export interface Registration {
  id: string
  userId: string
  activityId: string
  registeredAt: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  activity: Activity
}

export interface Message {
  id: string
  userId: string
  title: string
  content: string
  createdAt: string
  read: boolean
  type: 'registration' | 'reminder' | 'change'
}

export interface UserProfile {
  id: string
  nickname: string
  avatarUrl: string
  tier: MemberTier
  points: number
}

export type PendingActivityStatus = 'pending' | 'approved' | 'rejected'

export interface PendingActivity {
  id: string
  title: string
  organizer: string
  description: string
  location: string
  fee: number
  imageUrl: string
  submittedBy: string
  submittedAt: string
  status: PendingActivityStatus
  rejectReason?: string
}
