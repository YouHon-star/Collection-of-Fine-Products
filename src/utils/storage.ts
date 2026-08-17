import Taro from '@tarojs/taro'

const KEY_AGREEMENT = 'huijiaji_privacy_agreed'

export function getPrivacyAgreed(): boolean {
  try {
    const value = Taro.getStorageSync(KEY_AGREEMENT)
    return value === true || value === 'true'
  } catch {
    return false
  }
}

export function setPrivacyAgreed(agreed: boolean): void {
  try {
    Taro.setStorageSync(KEY_AGREEMENT, agreed)
  } catch {
    // ignore
  }
}

export function clearPrivacyAgreed(): void {
  try {
    Taro.removeStorageSync(KEY_AGREEMENT)
  } catch {
    // ignore
  }
}
