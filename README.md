# Rightrans Inc. — 公司网站 / Company website (v2)

rightrans.com 的网站源文件。纯静态 HTML，托管在 GitHub Pages。

## 页面结构

| 英文 | 中文 | 页面 |
|---|---|---|
| `index.html` | `zh/index.html` | 首页：标语、六条产品线、发零件号询价、服务、订购流程、关于我们 |
| `products.html` | `zh/products.html` | 产品：六条产品线的介绍、类型和应用 |
| `services.html` | `zh/services.html` | 服务：老旧件替代、中国采购、维修与修复 |
| `manufacturers.html` | `zh/manufacturers.html` | 厂家合作：经销和代理两种模式 |
| `quote.html` | `zh/quote.html` | 在线询价表单 |
| `privacy.html` | `zh/privacy.html` | 隐私政策 |
| `thanks.html` | `zh/thanks.html` | 提交询价后的感谢页（不被搜索引擎收录） |

- 共用样式：`assets/site.css`；共用脚本：`assets/site.js`（手机侧边菜单、页内平滑滚动、切换语言保持阅读位置）
- 图片：`assets/img/`；英文字体自托管在 `assets/fonts/`（不从 Google 加载，保证国内访问），中文用系统字体
- 动画时长沿用第一版：入场上浮 1.2 秒、间隔 0.25 秒、28px；常规过渡 0.8 秒；页内滚动 1.2 秒；系统开启"减少动态效果"时关闭
- 顶部导航栏滚动时固定在页面顶部
- 搜索引擎：`sitemap.xml`、`robots.txt`；每页有标题、描述和中英文对应关系
- `CNAME`：自定义域名 rightrans.com
- `design/`：第一版的设计稿源文件，网站不使用

## 询价表单

表单通过 FormSubmit（formsubmit.co）发到 info@rightrans.com，不需要注册。
**第一次有人提交后，FormSubmit 会发一封确认邮件到 info@（进 zyu@ 收件箱），点里面的链接激活后才开始正常转发。**

Zoho 里要加一条过滤规则：发件人包含 formsubmit.co 的邮件直接进收件箱（第一版给 Formspree 加过同样的规则）。

## 待办

- 正通授权书签好后：加品牌名和"授权经销商"字样
- 换高清产品图（现在的图来自正通 2023 英文画册）
- 有了正通的英文样本后，在产品页挂规格资料 PDF
- 修改域名 DNS 时只动网站的 A / CNAME 记录，**不要动 MX、SPF、DKIM、DMARC 等邮件记录**
