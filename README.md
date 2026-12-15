# Nora Jin · Skybound

[GitHub 仓库](https://github.com/njin0009/3Dportfolio_Nora)

一个纯前端的互动个人网站。访客可以旋转六个职业场景、体验五次工作决策，也可以直接打开项目案例和联系方式。网站正文沿用英文。

## 叙事与配乐

| 章节 | 访客面对的问题 | 场景与音乐 |
| --- | --- | --- |
| 序章 | 东风汽车财务实习 | 核对账本、盖章，66 BPM 的钟声 |
| Polestar | 发布意见不一致，应该先做什么 | 车机测试座舱和中瑞连线，84 BPM 的低音脉冲 |
| Discovery | 如何了解学生的职业选择 | 学生访谈圆桌和墨尔本电车，74 BPM 的旋律问答 |
| PathwayIQ | 推荐一个职业还是让学生比较 | 双栏职业比较和 238 个星点，94 BPM 的上行琶音 |
| Launch | AI 请求失败，怎样恢复服务 | 服务器和请求路径，114 BPM 的小调节奏 |
| Symphony3 | 发现网页遗漏后，怎样判断迁移是否就绪 | 市政厅和五个审核助手，70 BPM 的主题回归 |

选择用于引出取舍和实际经历，没有评分。访客随时可以重选或切换章节。点击右上角喇叭开启音乐，切换章节时配乐淡入淡出，阅读详情时自动降低音量。星图用一个点代表一种职业，位置为示意。

## 本地开发

使用 Node.js 22.12+ 或 24 和 npm。在项目根目录运行以下命令。

```sh
npm ci
npm run dev
```

打开 Vite 打印的地址。生产构建和预览使用以下命令。

```sh
npm run build
npm run preview
```

构建结果在 `dist/`，可直接交给静态网站托管服务。请用 HTTP 访问，直接双击本地 HTML 会受到浏览器模块加载限制。

## 更新内容

| 文件 | 用途 |
| --- | --- |
| `src/content/portfolio.ts` | 联系方式、项目资料和外部链接 |
| `src/content/journey.ts` | 首页、五个决策情境、每个选择的回应、完整案例和过渡句 |
| `src/ui/Cosmos.tsx` 和 `src/ui/StarMap.tsx` | 分章节背景与代表 238 个职业的星点 |
| `src/main.tsx` | 导航、决策和键盘操作 |
| `src/ui/Panels.tsx` | 职业地图、项目列表、案例、个人介绍、联系方式 |
| `src/ui/Island.tsx` | 共用三维画布、过场首帧和静态备用图 |
| `src/scene/kit.ts` | 几何体、合批和资源清理 |
| `src/scene/career.ts` | 六个工作场景的模型与动作 |
| `src/ui/SkyArt.tsx`、`src/ui/sky-art.css` | 背景原画，开发预览开启后运行 `node tests/render-art.mjs` 重新生成两套背景和六张首帧，使用与测试相同的 `CHROMIUM_PATH`，`APP` 指向 Vite 开发地址 |
| `src/scene/performer.ts` | 机器人的外观、视线、手臂与装备 |
| `src/scene/world.ts` | 渲染、光照、场景缓存、拖动和动画 |
| `src/sound.ts` | Web Audio 合成的音乐和音效，默认关闭 |
| `src/style.css` 和 `src/panels.css` | 响应式布局与面板样式 |
| `public/images/` | 项目素材、横屏和竖屏的职业背景和场景首帧 |

站点采用相对资源路径，无后端、数据库、密钥或运行时字体请求。邮箱由 `profile.email` 统一设置。

## 交互

- 拖动场景旋转视角。左下角的职业图标随场景变化，点击可打开地图。
- 使用左右方向键切换场景，按 M 打开地图，按 Esc 返回。
- 访客开启系统减少动态效果选项后，场景会停止自动播放，仍可手动旋转。
- 设备不支持 WebGL 2 时会显示各站静态渲染，导航和决策功能仍可使用。

## 测试

启动 `npm run preview` 后，在另一个终端运行 `npm test`。测试使用本机 Chromium。Linux 默认路径为 `/usr/bin/chromium`。其他安装位置可通过环境变量 `CHROMIUM_PATH` 指定浏览器可执行文件。若预览端口不同，可用 `APP` 设置完整网址。脚本检查各关选择、音频信号与静音、桌面 3D 版和模拟禁用 WebGL 的移动版，截图在 `test-results/`。

## 发布到 Cloudflare Pages

在 Cloudflare Pages 中连接 [本 GitHub 仓库](https://github.com/njin0009/3Dportfolio_Nora)，构建命令设为 `npm run build`，输出目录设为 `dist`。也可以直接用单独提供的静态 ZIP 创建 Direct Upload 项目。已有两个域名保持不变，绑定新域名前请先在预览地址检查。

## 内容来源

- [Microsoft_interview2](https://github.com/njin0009/Microsoft_interview2) 的 e5f4f59 版本提供了职业故事、PathwayIQ 案例、Symphony3 原型链接和叙事图片。
- [Referral-WEB-Templete](https://github.com/njin0009/Referral-WEB-Templete) 的 145eb6f 版本提供了项目截图、头像、实习经历和联系方式。
- 本版保留 GlowCheck 的案例和截图。原演示域名在制作环境中无法验证，未加入访问按钮。定向申请材料、个人证件和原站求职专用问答未收录。
- 字体、图标和运行时依赖的许可信息见 `public/licenses.txt`。
