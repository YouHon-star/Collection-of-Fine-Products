// @title 会员
import Taro from '@tarojs/taro'

const tiers = [
  {
    key: 'bronze',
    name: '铜卡会员',
    discount: '新会员专享',
    description: '新注册用户即可获得的基础会员权益',
    gradient: 'bg-gradient-bronze',
    textColor: 'text-amber-700'
  },
  {
    key: 'silver',
    name: '银卡会员',
    discount: '低至 9 折',
    description: '活动与好物享 9 折优惠',
    gradient: 'bg-gradient-silver',
    textColor: 'text-slate-700'
  },
  {
    key: 'gold',
    name: '金卡会员',
    discount: '低至 7 折',
    description: '活动与好物低至 7 折优惠',
    gradient: 'bg-gradient-gold',
    textColor: 'text-amber-900'
  },
  {
    key: 'black',
    name: '黑卡会员',
    discount: '专属优先购',
    description: '专属活动优先购 + 7 折权益',
    gradient: 'bg-gradient-dark',
    textColor: 'text-white'
  }
]

const benefits = [
  { icon: 'i-mdi-ticket-percent', title: '专享优惠', desc: '会员尊享折扣价' },
  { icon: 'i-mdi-star-circle', title: '优先购', desc: '热门好物抢先入手' },
  { icon: 'i-mdi-gift', title: '专属活动', desc: '黑卡会员专属活动' }
]

export default function MemberPage() {
  const currentTier = 'silver'

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-warm px-4 pb-12 pt-12">
        <div className="text-2xl font-bold text-white">会员中心</div>
        <div className="text-sm text-white/90">加入会员，尊享更多专属权益</div>
      </div>

      <div className="-mt-6 px-4">
        <div className="rounded-3xl bg-card p-5 shadow-lg">
          <div className="mb-4 flex items-center gap-4">
            <div className="bg-gradient-silver flex h-16 w-16 items-center justify-center rounded-full">
              <div className="i-mdi-shield-star text-3xl text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">当前等级：银卡会员</div>
              <div className="text-base text-muted-foreground">专享低至 9 折</div>
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-secondary">
            <div className="h-2 w-1/3 rounded-full bg-primary" />
          </div>
          <div className="mt-2 text-sm text-muted-foreground">再参与 2 次活动即可升级为金卡会员</div>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="mb-4 text-xl font-bold text-foreground">会员等级</div>
        <div className="space-y-4">
          {tiers.map((tier) => (
            <div key={tier.key} className={`rounded-2xl ${tier.gradient} p-5 shadow-md ${tier.textColor}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="i-mdi-shield-star text-3xl" />
                  <div>
                    <div className="text-xl font-bold">{tier.name}</div>
                    <div className="text-sm opacity-90">{tier.description}</div>
                  </div>
                </div>
                <div className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium">{tier.discount}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 pb-24">
        <div className="mb-4 text-xl font-bold text-foreground">会员权益</div>
        <div className="grid grid-cols-3 gap-4">
          {benefits.map((item) => (
            <div key={item.title} className="rounded-2xl bg-card p-4 text-center shadow-sm">
              <div className={`${item.icon} mx-auto mb-2 text-3xl text-primary`} />
              <div className="text-base font-bold text-foreground">{item.title}</div>
              <div className="text-sm text-muted-foreground">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
