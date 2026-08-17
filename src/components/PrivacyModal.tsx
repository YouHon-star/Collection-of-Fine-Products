// [compliance] M01 隐私政策弹窗
import { useState } from 'react'
import Taro from '@tarojs/taro'
import { setPrivacyAgreed } from '@/utils/storage'

interface Props {
  visible: boolean
  onClose: () => void
}

export function PrivacyModal({ visible, onClose }: Props) {
  const [showRetain, setShowRetain] = useState(false)

  if (!visible) return null

  const handleAgree = () => {
    setPrivacyAgreed(true)
    onClose()
  }

  const handleDisagree = () => {
    setShowRetain(true)
  }

  const handleRetainClose = () => {
    setShowRetain(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-6">
      <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl">
        <div className="mb-4 text-center text-xl font-bold text-foreground">服务协议与隐私政策</div>
        <div className="mb-6 max-h-48 overflow-y-auto text-sm text-muted-foreground leading-relaxed">
          欢迎使用汇佳集。在使用本小程序基本功能或服务前，请您仔细阅读
          <span className="text-primary" onClick={() => Taro.navigateTo({ url: '/pages/profile/agreement/index' })}>《用户协议》</span>
          及
          <span className="text-primary" onClick={() => Taro.navigateTo({ url: '/pages/profile/privacy/index' })}>《隐私政策》</span>
          。汇佳集仅会将您的信息用于提供会员活动与好物服务、改善使用体验及必要的身份验证，我们将全力保障您的信息安全。
          您同意上述协议，仅代表您已了解本产品提供的基本业务功能及其运行所需的必要个人信息。如您拒绝，将无法使用报名等需要身份识别的功能，但可继续浏览公开信息。
        </div>
        <div className="flex flex-row gap-3">
          <button type="button" className="flex-1 flex items-center justify-center leading-none break-keep rounded-xl bg-secondary" onClick={handleDisagree}>
            <div className="py-3 text-base font-medium text-foreground">不同意</div>
          </button>
          <button type="button" className="flex-1 flex items-center justify-center leading-none break-keep rounded-xl bg-primary" onClick={handleAgree}>
            <div className="py-3 text-base font-medium text-primary-foreground">同意</div>
          </button>
        </div>
      </div>

      {showRetain && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-6">
          <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl">
            <div className="mb-4 text-center text-xl font-bold text-foreground">温馨提示</div>
            <div className="mb-6 text-base text-muted-foreground leading-relaxed">
              汇佳集仅会将信息用于提供服务和改善体验，我们将全力保障您的信息安全，请同意协议后使用。
            </div>
            <button type="button" className="w-full flex items-center justify-center leading-none break-keep rounded-xl bg-primary" onClick={handleRetainClose}>
              <div className="py-3 text-base font-medium text-primary-foreground">知道了</div>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
