// @title 已收集个人信息清单
import { useState } from 'react'

const ranges = ['近7天', '近30天', '近1年']

const items = [
  { type: '账户信息', name: '微信头像', purpose: '展示用户头像', scene: '个人中心', collected: '首次授权', content: '***' },
  { type: '账户信息', name: '微信昵称', purpose: '展示用户昵称', scene: '个人中心', collected: '首次授权', content: '汇佳集会员' },
  { type: '活动信息', name: '报名信息', purpose: '活动签到与统计', scene: '活动报名', collected: '报名时', content: '报名活动名称与时间' },
  { type: '联系信息', name: '手机号码', purpose: '活动通知与紧急联系', scene: '活动报名', collected: '报名时', content: '138****8888' }
]

export default function DataListPage() {
  const [range, setRange] = useState('近7天')

  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="mb-4 flex gap-3">
        {ranges.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${range === r ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground border border-border'}`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="rounded-2xl bg-card p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <div className="text-base font-bold text-foreground">{item.name}</div>
              <div className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground">{item.type}</div>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>使用目的：{item.purpose}</div>
              <div>使用场景：{item.scene}</div>
              <div>收集情况：{item.collected}</div>
              <div>信息内容：{item.content}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
