import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/avatar.avif", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "秋生",
	/**
	 * 手机导航抽屉底部插画。默认使用内置插画，设为 "" 后不请求图片、不预留位置。
	 * 推荐使用透明背景的横向 WebP 或 PNG，短屏下随导航滚动。
	 * 例如 "assets/images/drawer.webp"（相对 src）、"/images/drawer.webp"（相对 public），
	 * 也可以填写完整的 HTTPS 图片地址。头像和社交按钮直接复用 avatar 和 links。
	 */
	drawerIllustration: "assets/images/drawer.avif",
	bio: "live today？",
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/Aran-suki",
		},
		{
			name: "抖音",
			icon: "fa7-brands:tiktok", // Visit https://icones.js.org/ for icon codes
			// You will need to install the corresponding icon set if it's not already included
			// `pnpm add @iconify-json/<icon-set-name>`
			url: "https://v.douyin.com/7HyKoX2MIHA/",
		},
	],
});
