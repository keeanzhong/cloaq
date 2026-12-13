const messages = {
  en: {
    uiLanguage: 'UI Language',
    autoUiLanguage: 'Follow Time Zone',
    extensionEnabled: 'Enable Cloaq',
    extensionEnabledDescription:
      "Off uses your browser's local environment without Cloaq overrides.",
    debuggerMode: 'Browser overrides',
    debuggerModeDescription:
      'Turn off to end debugger sessions and stop page overrides. Background IP checks can continue.',
    debuggerStatusExtensionDisabled:
      'Cloaq is off. Browser overrides and IP checks are paused.',
    debuggerStatusPaused:
      'Browser overrides are off. Pages use browser defaults; background IP checks can continue.',
    debuggerStatusActive:
      'Debugger is active on {count} tab(s). Chrome may show its security notice.',
    debuggerStatusWaiting:
      'Browser overrides are enabled. No eligible tab is currently being overridden.',
    debuggerStatusUnavailable:
      'Browser override mode is enabled, but its live status is unavailable.',
    excludedSites: 'Excluded Sites',
    excludedSitePlaceholder: 'example.com',
    addSite: 'Add',
    excludeCurrentSite: 'Exclude Current Site',
    invalidExcludedSite: 'Enter a valid HTTP or HTTPS website.',
    noExcludedSites: 'No excluded sites.',
    removeExcludedSite: 'Remove excluded site',
    configuration: 'Configuration',
    browserDefault: 'Browser Default',
    custom: 'Custom',
    ipAddress: 'Match IP Address',
    locations: 'Locations',
    timeZone: 'Time Zone',
    locale: 'Locale',
    languages: 'Languages',
    languagesPlaceholder: 'en-US,en',
    ipCheckInterval: 'IP Check Interval',
    secondsUnit: 'seconds',
    latitude: 'Latitude',
    longitude: 'Longitude',
    rateUs: 'Star',
    contact: 'Issues',
    github: 'GitHub',
    reloadTitle: 'Reload current page',
    infoTitle: 'Info',
    startUsingTitle: 'Start Using Cloaq',
    startUsingStep1:
      "1. Pin the extension by opening your browser's extensions menu and selecting the thumbtack icon.",
    startUsingStep2: '2. Click the extension icon on your toolbar.',
    startUsingStep3: '3. Adjust the options to your desired values.',
    howWorksTitle: 'How Cloaq Works',
    howWorksText:
      'Cloaq uses the chrome.debugger API to change data directly at the browser level, making it effective across frames and web workers during the initial page load.',
    ipAddressTitle: 'IP Address',
    ipAddressText:
      'Cloaq does not change your IP address. To change your IP address you will need a VPN or proxy.',
    debuggingTitle: 'Chrome Debugger Notice',
    debuggingText:
      "Chrome controls this security notice. While debugger overrides are active, the notice cannot be hidden by the extension. Turn off Browser overrides in the popup to end debugger sessions and stop page spoofing; background IP checks can continue. Clicking Chrome's Cancel button pauses debugger mode until you turn it on again.",
    flagInstructions: 'Instructions on how to run Chrome with flags.',
  },
  'zh-CN': {
    uiLanguage: '界面语言',
    autoUiLanguage: '跟随当前时区',
    extensionEnabled: '启用 Cloaq',
    extensionEnabledDescription:
      '关闭后撤销 Cloaq 覆盖，网页跟随浏览器本地环境。',
    debuggerMode: '网页环境覆盖',
    debuggerModeDescription:
      '关闭后结束调试会话并停止网页伪装；启用 Cloaq 时，IP 后台检查仍可继续。',
    debuggerStatusExtensionDisabled: 'Cloaq 已关闭，网页覆盖和 IP 检查均已暂停。',
    debuggerStatusPaused:
      '网页覆盖已关闭，网页使用浏览器默认环境；启用 Cloaq 时仍可后台检查 IP。',
    debuggerStatusActive: '正在为 {count} 个标签页启用调试覆盖，Chrome 可能显示安全提示。',
    debuggerStatusWaiting: '网页覆盖已启用，当前没有正在覆盖的普通网页。',
    debuggerStatusUnavailable: '网页覆盖模式已启用，但暂时无法读取实时调试状态。',
    excludedSites: '排除网站',
    excludedSitePlaceholder: 'example.com',
    addSite: '添加',
    excludeCurrentSite: '排除当前网站',
    invalidExcludedSite: '请输入有效的 HTTP 或 HTTPS 网站。',
    noExcludedSites: '暂无排除的网站。',
    removeExcludedSite: '移除排除网站',
    configuration: '配置',
    browserDefault: '浏览器默认',
    custom: '自定义',
    ipAddress: '匹配 IP 地址',
    locations: '位置',
    timeZone: '时区',
    locale: '区域格式',
    languages: '语言',
    languagesPlaceholder: 'zh-CN,zh',
    ipCheckInterval: 'IP 检查间隔',
    secondsUnit: '秒',
    latitude: '纬度',
    longitude: '经度',
    rateUs: '点星',
    contact: '反馈',
    github: 'GitHub',
    reloadTitle: '重新加载当前页面',
    infoTitle: '说明',
    startUsingTitle: '开始使用 Cloaq',
    startUsingStep1: '1. 打开浏览器扩展菜单，点击图钉图标固定 Cloaq。',
    startUsingStep2: '2. 点击工具栏右上角的扩展图标。',
    startUsingStep3: '3. 按需要调整配置。',
    howWorksTitle: 'Cloaq 如何工作',
    howWorksText:
      'Cloaq 使用 chrome.debugger API 在浏览器层面修改数据，可在初始页面加载时覆盖 frame 和 web worker。',
    ipAddressTitle: 'IP 地址',
    ipAddressText:
      'Cloaq 不会改变你的真实 IP 地址。如需改变 IP，请使用 VPN 或代理。',
    debuggingTitle: 'Chrome 调试提示',
    debuggingText:
      '该安全提示由 Chrome 控制。调试覆盖启用时，扩展不能单独隐藏提示。可在插件弹窗关闭“网页环境覆盖”以结束调试会话并停止网页伪装；启用 Cloaq 时，IP 后台检查仍可继续。点击 Chrome 的“取消”会暂停调试模式，直到你在插件中重新开启。',
    flagInstructions: '查看如何使用 Chrome 启动参数。',
  },
}

const defaultUiLanguage = 'en'
const autoUiLanguage = 'auto'
const chineseTimeZones = new Set([
  'Asia/Shanghai',
  'Asia/Chongqing',
  'Asia/Harbin',
  'Asia/Urumqi',
  'Asia/Hong_Kong',
  'Asia/Macau',
  'Asia/Taipei',
])

const getSupportedUiLanguage = (language) =>
  Object.prototype.hasOwnProperty.call(messages, language)
    ? language
    : defaultUiLanguage

const getUiLanguageMode = (language) =>
  language === autoUiLanguage ||
  Object.prototype.hasOwnProperty.call(messages, language)
    ? language
    : autoUiLanguage

const detectUiLanguageFromTimeZone = (timeZone) => {
  let effectiveTimeZone = timeZone

  if (!effectiveTimeZone) {
    try {
      effectiveTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch (error) {
      effectiveTimeZone = ''
    }
  }

  return chineseTimeZones.has(effectiveTimeZone)
    ? 'zh-CN'
    : defaultUiLanguage
}

const resolveUiLanguage = (mode, timeZone) =>
  mode === autoUiLanguage
    ? detectUiLanguageFromTimeZone(timeZone)
    : getSupportedUiLanguage(mode)

const translate = (language, key) =>
  messages[getSupportedUiLanguage(language)][key] || messages.en[key] || key

const applyTranslations = (language) => {
  const uiLanguage = getSupportedUiLanguage(language)
  document.documentElement.lang = uiLanguage

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = translate(uiLanguage, element.dataset.i18n)
  })

  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    element.title = translate(uiLanguage, element.dataset.i18nTitle)
  })

  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.alt = translate(uiLanguage, element.dataset.i18nAlt)
  })

  document.querySelectorAll('[data-i18n-label]').forEach((element) => {
    element.label = translate(uiLanguage, element.dataset.i18nLabel)
  })

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = translate(
      uiLanguage,
      element.dataset.i18nPlaceholder
    )
  })
}

const applyPopupTranslations = applyTranslations

export {
  applyTranslations,
  applyPopupTranslations,
  autoUiLanguage,
  defaultUiLanguage,
  detectUiLanguageFromTimeZone,
  getUiLanguageMode,
  getSupportedUiLanguage,
  resolveUiLanguage,
  translate,
}
