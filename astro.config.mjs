// @ts-check
import { defineConfig } from 'astro/config';

// 2026-12-06 起对齐自定义域名：site 指向 store.imagrove.com，base 回到 '/'。
// 此前是 GitHub Pages 项目页形态（site=imagrove.github.io，base=/store.imagrove.com），
// 会让 canonical 与站内链接都带项目页前缀。
// 注意：本站内容已于 2026-11-27 并入主站 /products/，该域名现 308 到阿里国际站，
// 本仓仅作历史参考；改这里是为了下次谁打开仓时不看到自相矛盾的配置。
export default defineConfig({
  site: 'https://store.imagrove.com',
  trailingSlash: 'ignore',
});
