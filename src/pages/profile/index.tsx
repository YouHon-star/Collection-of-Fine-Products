// @title 我的
import Taro from '@tarojs/taro'
import { Image } from '@tarojs/components'
import { clearPrivacyAgreed } from '@/utils/storage'

const menuItems = [
  { icon: 'i-mdi-clipboard-list', title: '我的报名', path: '/pages/profile/registrations/index' },
  { icon: 'i-mdi-bell', title: '消息中心', path: '/pages/profile/messages/index' },
  { icon: 'i-mdi-file-document', title: '隐私政策', path: '/pages/profile/privacy/index' },
  { icon: 'i-mdi-clipboard-check', title: '已收集个人信息清单', path: '/pages/profile/data-list/index' },
  { icon: 'i-mdi-share-variant', title: '第三方信息共享清单', path: '/pages/profile/third-party-list/index' },
  { icon: 'i-mdi-file-sign', title: '用户协议', path: '/pages/profile/agreement/index' }
]

export default function ProfilePage() {
  const handleResetPrivacy = () => {
    clearPrivacyAgreed()
    Taro.showToast({ title: '已重置隐私授权', icon: 'none' })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-warm px-4 pb-12 pt-12">
        <div className="text-2xl font-bold text-white">个人中心</div>
      </div>

      <div className="-mt-6 px-4">
        <div className="rounded-3xl bg-card p-5 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-primary/20">
              <Image className="h-full w-full" src="https://api.dicebear.com/7.x/avataaars/svg?seed=guest" mode="aspectFill" />
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">汇佳集会员</div>
              <div className="mt-1 inline-block rounded-full bg-gradient-silver px-3 py-1 text-sm font-medium text-slate-700">
                银卡会员
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xl font-bold text-foreground">3</div>
              <div className="text-sm text-muted-foreground">已报名</div>
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">120</div>
              <div className="text-sm text-muted-foreground">已省钱</div>
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">560</div>
              <div className="text-sm text-muted-foreground">积分</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 px-4 pb-24">
        <div className="rounded-2xl bg-card shadow-sm">
          {menuItems.map((item, index) => (
            <div
              key={item.title}
              className={`flex items-center justify-between px-4 py-4 ${index !== menuItems.length - 1 ? 'border-b border-border' : ''}`}
              onClick={() => Taro.navigateTo({ url: item.path })}
            >
              <div className="flex items-center gap-3">
                <div className={`${item.icon} text-2xl text-primary`} />
                <div className="text-base font-medium text-foreground">{item.title}</div>
              </div>
              <div className="i-mdi-chevron-right text-2xl text-muted-foreground" />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-6 w-full flex items-center justify-center leading-none break-keep rounded-xl bg-secondary"
          onClick={handleResetPrivacy}
        >
          <div className="py-4 text-base font-medium text-foreground">重置隐私授权</div>
        </button>
      </div>
    </div>
  )
}
