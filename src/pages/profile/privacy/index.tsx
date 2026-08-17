// @title 隐私政策
export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="rounded-2xl bg-card p-5 shadow-sm">
        <div className="mb-4 text-center text-xl font-bold text-foreground">隐私政策</div>
        <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
          <p>欢迎您使用「汇佳集」小程序（以下简称"本小程序"）。我们非常重视您的个人信息和隐私保护，在您使用本小程序前，请仔细阅读本隐私政策。</p>
          <p className="font-bold text-foreground">一、信息收集</p>
          <p>为了提供会员活动与好物服务，我们可能会收集您的昵称、头像、手机号码、报名信息及参与记录。上述信息仅在提供服务所必需的范围内使用。</p>
          <p className="font-bold text-foreground">二、信息使用</p>
          <p>我们使用您的信息用于：活动报名、通知提醒、身份验证、服务优化。未经您的同意，我们不会向第三方出售您的个人信息。</p>
          <p className="font-bold text-foreground">三、信息共享</p>
          <p>我们可能与合作商家共享您的报名信息，用于活动组织与好物履约。具体共享信息见《第三方信息共享清单》。</p>
          <p className="font-bold text-foreground">四、信息安全</p>
          <p>我们采用合理的安全措施保护您的个人信息，防止未经授权的访问、使用或泄露。</p>
          <p className="font-bold text-foreground">五、您的权利</p>
          <p>您有权查阅、更正、删除您的个人信息，也可通过账号注销功能终止我们对您个人信息的使用。</p>
        </div>
      </div>
    </div>
  )
}
