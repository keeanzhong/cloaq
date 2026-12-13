# Cloaq 浏览器扩展

Cloaq 是 keeanzhong 维护的浏览器扩展，用来伪装网页能读取到的时区、地理位置、区域格式和语言信息。本版本在 GPL-3.0 开源基础上增加了更可靠的 IP 自动匹配、中文界面切换，以及语言注入能力。

- 项目主页：`https://github.com/keeanzhong/cloaq`
- 当前版本：`1.3.8`

## 主要功能

- 自动匹配当前 IP：优先使用 `ipapi.co`，失败时回退到 `ip-api.com`。
- 自动填充时区、经纬度、区域格式和语言列表。
- 支持手动填写 `Time Zone`、`Locale`、`Languages`、纬度和经度。
- 支持总开关：默认开启；关闭后保留配置、停止 IP 轮询、撤销 Cloaq 覆盖，网页跟随浏览器本地环境。
- 支持独立的“网页环境覆盖”开关：关闭后断开 debugger 并停止网页伪装，但在总开关保持开启且使用 IP 匹配时仍继续后台检查 IP。
- 支持排除网站：可以一键排除当前标签页，也可以手动输入域名或 URL；排除主域名时同时排除其子域名，并可在列表中随时移除。
- 支持调整 IP 检查间隔，默认 5 秒；后台发现出口 IP 变化后会同步时区、语言和经纬度覆盖，但不会自动刷新网页。
- 界面语言支持跟随当前时区，也可以固定为 English 或简体中文。启用时按已配置的时区判断，关闭或使用浏览器默认配置时按本地时区判断；中国大陆、香港、澳门和台湾时区显示简体中文，其他时区显示 English。
- 通过 Chrome Debugger API 注入：
  - `Intl.DateTimeFormat().resolvedOptions().timeZone`
  - `navigator.language`
  - `navigator.languages`
  - HTTP `Accept-Language`
  - Geolocation 经纬度
- 标签页关闭、切换或进入 `chrome://` 等受限页面时，会串行清理 debugger 状态并忽略预期的生命周期错误，避免扩展错误页持续累积无效报错。

## 重要限制

Cloaq 不会改变你的真实 IP 地址。要改变 IP，需要使用 VPN 或代理。Cloaq 的作用是让浏览器暴露给网页的时区、语言、区域格式和地理位置尽量匹配你的出口 IP。

## 调试横幅说明

启用 Cloaq 后，Chrome/Edge 顶部可能出现类似：

> Cloaq - Location Guard & Locale Switcher 已开始调试此浏览器

这是浏览器在扩展使用 `chrome.debugger` API 时显示的安全提示。扩展本身不能在代码里关闭这个横幅，因为它是浏览器级别的安全提示。

可在插件弹窗中关闭“网页环境覆盖”：Cloaq 会断开 debugger，安全提示随调试会话结束而消失；网页时区、语言、区域格式和地理位置覆盖也会同时停止。只要总开关仍开启，匹配 IP 模式下的后台 IP 检查会继续。

Chrome 提示中的“取消”会结束当前调试会话。Cloaq 会把“网页环境覆盖”自动切到关闭，避免下次标签页事件又自动开启调试并再次弹出提示；需要恢复伪装时，在插件弹窗中重新开启该选项。浏览器提示右侧的关闭按钮由 Chrome 自己控制，扩展不能在保持 debugger 运行时隐藏提示。

其他处理方式：

1. 接受提示，保留当前浏览器级伪装效果。
2. 用启动参数隐藏调试提示：

   ```powershell
   chrome.exe --silent-debugger-extension-api
   ```

   或 Edge：

   ```powershell
   msedge.exe --silent-debugger-extension-api
   ```

   注意：这个参数是否完全生效取决于浏览器版本和启动方式。

3. 改成非 debugger 的脚本注入方案。这个方案可以避免调试横幅，但通常不如 Debugger API 稳定，页面初始加载、iframe、worker 和请求头覆盖能力都会变弱。

## 安装到 Chrome

1. 打开 `chrome://extensions/`。
2. 打开右上角 `Developer mode`。
3. 点击 `Load unpacked`。
4. 选择本项目目录，或选择构建后的 `build` 目录。
5. 点击扩展图标，选择 `Match IP Address` 或手动配置。

## 安装到 Edge

1. 打开 `edge://extensions/`。
2. 打开 `Developer mode`。
3. 点击 `Load unpacked`。
4. 选择本项目目录，或选择构建后的 `build` 目录。

Edge 也可能显示开发者模式或调试相关提示，这是浏览器安全策略的一部分。

## Firefox 支持

当前版本主要面向 Chromium 内核浏览器，例如 Chrome、Edge、Brave、Opera、Vivaldi。Firefox 的扩展 API 与 Chromium 不完全一致，尤其是 `chrome.debugger` 相关能力不同，因此不能保证直接可用。

要支持 Firefox，需要单独做兼容适配，通常包括：

- 替换或降级 Debugger API 相关能力。
- 调整 manifest 和权限。
- 使用 `about:debugging` 临时加载扩展进行测试。

## 构建

项目使用 JavaScript 和 Tailwind CSS。

安装依赖：

```bash
yarn
```

构建扩展：

```bash
yarn build
```

构建结果会输出到 `build` 目录。

## 本地测试

加载扩展后，选择 `Match IP Address`，刷新一个普通网页，然后在页面控制台检查：

```js
Intl.DateTimeFormat().resolvedOptions().timeZone
navigator.language
navigator.languages
```

如需检查请求头，可以打开开发者工具的 Network 面板，查看请求中的 `Accept-Language`。

运行自动化回归测试：

```bash
npm test
```

## 权限说明

- `debugger`：用于通过 Chrome Debugger API 修改时区、地理位置、区域格式、语言和请求头。
- `webNavigation`：用于在页面导航时重新附加调试配置。
- `tabs`：用于在标签页创建、切换、刷新和跳转时尽早应用配置，减少页面先读取真实本机环境的窗口。
- `alarms`：用于启用且选择匹配 IP 时，后台定时检查出口 IP 是否变化，并自动更新配置和重新应用浏览器覆盖；不会自动刷新网页。
- `storage`：用于保存总开关、排除网站列表、配置、界面语言模式和手动填写的参数。

## 许可证

本项目基于 GPL-3.0 许可证发布，并保留上游开源项目要求的必要许可证声明。
