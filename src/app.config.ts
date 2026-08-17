const pages = [
  'pages/home/index',
  'pages/activities/index',
  'pages/activities/detail/index',
  'pages/member/index',
  'pages/publish/index',
  'pages/profile/index',
  'pages/profile/registrations/index',
  'pages/profile/messages/index',
  'pages/profile/privacy/index',
  'pages/profile/agreement/index',
  'pages/profile/data-list/index',
  'pages/profile/third-party-list/index'
]

export default defineAppConfig({
  pages,
  tabBar: {
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页',
        iconPath: './assets/icons/home_unselected.png',
        selectedIconPath: './assets/icons/home_selected.png'
      },
      {
        pagePath: 'pages/activities/index',
        text: '活动',
        iconPath: './assets/icons/activity_unselected.png',
        selectedIconPath: './assets/icons/activity_selected.png'
      },
      {
        pagePath: 'pages/member/index',
        text: '会员',
        iconPath: './assets/icons/member_unselected.png',
        selectedIconPath: './assets/icons/member_selected.png'
      },
      {
        pagePath: 'pages/publish/index',
        text: '添加',
        iconPath: './assets/icons/add_unselected.png',
        selectedIconPath: './assets/icons/add_selected.png'
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
        iconPath: './assets/icons/profile_unselected.png',
        selectedIconPath: './assets/icons/profile_selected.png'
      }
    ],
    color: '#8C8C8C',
    selectedColor: '#F8A13D'
  },
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '汇佳集',
    navigationBarTextStyle: 'black'
  }
})
