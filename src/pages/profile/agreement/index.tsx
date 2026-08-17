// @title 用户协议
export default function UserAgreementPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="rounded-2xl bg-card p-5 shadow-sm">
        <div className="mb-4 text-center text-xl font-bold text-foreground">用户协议</div>
        <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
          <p>欢迎使用「汇佳集」小程序！请您在使用本服务前仔细阅读并理解本协议。</p>
          <p className="font-bold text-foreground">一、服务说明</p>
          <p>本小程序为邀请制会员小程序，面向内部顾客群提供会员专属活动与好物的浏览、报名接龙与通知服务。用户可通过本小程序浏览活动与好物并完成报名接龙。</p>
          <p className="font-bold text-foreground">二、用户行为规范</p>
          <p>用户应遵守法律法规，真实填写报名信息，不得恶意报名、虚假报名或从事任何违法违规行为。</p>
          <p className="font-bold text-foreground">三、活动参与</p>
          <p>用户报名成功后，应按时参与活动。如因个人原因无法参加，请提前取消报名，避免占用名额。</p>
          <p className="font-bold text-foreground">四、知识产权</p>
          <p>本小程序中的文字、图片、标识等内容的知识产权归我们或相关权利人所有，未经授权不得转载或商业使用。</p>
          <p className="font-bold text-foreground">五、协议变更</p>
          <p>我们可能会根据业务发展和法律法规变化更新本协议，更新内容将在本页面公布。</p>
        </div>
      </div>
    </div>
  )
}
