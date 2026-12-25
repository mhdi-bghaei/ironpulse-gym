export const SITE_CONFIG = {
  brandFa: "آیرون‌پالس",
  brandEn: "IronPulse",
  repoName: "ironpulse-gym",
  siteUrl: "https://mhdi-bghaei.github.io/ironpulse-gym",
  phone: "۰۲۱-۸۸۵۵۴۴۳۳",
  phoneHref: "tel:+982188554433",
  address: "تهران، سعادت‌آباد، بلوار دریا، پلاک ۴۲، مجتمع ورزشی آیرون‌پالس",
  hours: "شنبه تا پنج‌شنبه: ۶:۰۰ تا ۲۳:۳۰ | جمعه: ۱۰:۰۰ تا ۲۰:۰۰",
};

export const BASE_PATH =
  process.env.NODE_ENV === "production" ? `/${SITE_CONFIG.repoName}` : "";

export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}