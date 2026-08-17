// @title 第三方信息共享清单
const thirdParties = [
  {
    name: '活动主办方',
    service: '活动组织',
    info: '报名信息（姓名、手机号）',
    purpose: '活动签到与组织',
    scene: '用户报名对应活动',
    method: '接口传输',
    policy: '详见各活动主办方隐私政策'
  }
]

export default function ThirdPartyListPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="space-y-4">
        {thirdParties.map((item, index) => (
          <div key={index} className="rounded-2xl bg-card p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <div className="text-base font-bold text-foreground">{item.name}</div>
              <div className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground">{item.service}</div>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>共享信息：{item.info}</div>
              <div>使用目的：{item.purpose}</div>
              <div>使用场景：{item.scene}</div>
              <div>共享方式：{item.method}</div>
              <div>隐私政策：{item.policy}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
