const CONTENT_STORAGE_KEY = "haobusika-content-v1";
const CONTACT_STORAGE_KEY = "haobusika-contact-v1";
const UPDATE_CHANNEL_NAME = "haobusika-site-v1";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const siteChannel = "BroadcastChannel" in window ? new BroadcastChannel(UPDATE_CHANNEL_NAME) : null;
const defaultContent = window.HAOBUSIKA_CONTENT && typeof window.HAOBUSIKA_CONTENT === "object"
  ? window.HAOBUSIKA_CONTENT
  : {};

const textField = (key, label, maxLength = 180, options = {}) => ({
  key,
  label,
  type: "text",
  maxLength,
  ...options
});
const longField = (key, label, options = {}) => ({
  key,
  label,
  type: "textarea",
  maxLength: 2000,
  rows: 3,
  wide: true,
  ...options
});
const priceField = (key, label) => ({ key, label, type: "number", min: 0, max: 999999 });

const CONTENT_GROUPS = [
  {
    title: "基础与搜索信息",
    description: "门店名称、地区和浏览器搜索结果摘要。",
    fields: [
      textField("businessName", "门店完整名称", 80),
      textField("city", "城市", 40),
      textField("region", "省份 / 地区", 40),
      longField("streetAddress", "详细街道地址", { rows: 2 }),
      textField("openingHours", "营业时间展示文字", 100),
      textField("openingTimeStart", "结构化数据开始时间（如 16:00）", 5),
      textField("openingTimeEnd", "结构化数据结束时间（如 04:00）", 5),
      textField("metaTitle", "浏览器标签标题", 120),
      longField("metaDescription", "搜索摘要", { rows: 4 })
    ]
  },
  {
    title: "导航与品牌",
    description: "顶部品牌、栏目名称和预约按钮。",
    fields: [
      textField("skipLink", "跳过导航链接"),
      textField("brandHomeLabel", "品牌无障碍名称", 100),
      textField("brandMark", "品牌标记字母", 12),
      textField("brandMarkSeparator", "品牌标记分隔符", 12),
      textField("brandName", "品牌名称", 60),
      textField("brandCategory", "品牌类型", 30),
      textField("brandEnglish", "品牌副标题", 80),
      textField("navPrices", "房型价格导航"),
      textField("navPhotos", "实拍导航"),
      textField("navDrinks", "酒水单导航"),
      textField("navGame", "游戏场导航"),
      textField("navFaq", "常见问题导航"),
      textField("navGuides", "到店指南导航"),
      textField("navBooking", "顶部预约按钮")
    ]
  },
  {
    title: "首屏主文案",
    description: "顾客打开页面时最先看到的内容。主标题按三段组合显示。",
    fields: [
      textField("heroLocation", "门店地区小标题"),
      textField("heroStore", "门店游戏场称呼"),
      textField("heroTitleLine1", "主标题第一行"),
      textField("heroTitleLine2", "主标题第二行"),
      textField("heroTitleAccent", "金色主标题"),
      textField("heroLeadLine1", "介绍第一行"),
      longField("heroLeadLine2", "介绍第二行", { rows: 2 }),
      textField("heroPrimaryCta", "主预约按钮"),
      textField("heroSecondaryCta", "查看价格按钮"),
      textField("heroPriceLabel", "首屏价格名称"),
      textField("heroPriceSuffix", "首屏价格补充", 180),
      textField("introTitle", "横向提示标题"),
      longField("introItems", "横向提示内容", { rows: 2 })
    ]
  },
  {
    title: "首屏实拍文字",
    description: "首页包厢照片的说明文字和图片替代文本。",
    fields: [
      textField("heroPhotoBadge", "首屏照片标签"),
      textField("heroPhotoNote", "首屏照片说明"),
      textField("heroPhotoAlt", "首屏照片替代文本", 180)
    ]
  },
  {
    title: "房型与价格",
    description: "房型名称、价格、卡片说明和酒水赠送提示。价格会自动同步到预约话术。",
    fields: [
      textField("pricesEyebrow", "价格区小标题"),
      textField("pricesTitle", "价格区大标题"),
      longField("pricesIntroLine1", "价格区说明第一行", { rows: 2 }),
      longField("pricesIntroLine2", "价格区说明第二行", { rows: 2 }),
      textField("roomSmallName", "小包房型名称"),
      textField("roomSmallShortName", "小包话术简称", 60),
      priceField("roomSmallPrice", "小包价格（元）"),
      textField("roomSmallCaption", "小包卡片说明"),
      textField("roomSmallAction", "小包选择文字"),
      textField("roomMediumName", "中包房型名称"),
      textField("roomMediumShortName", "中包话术简称", 60),
      priceField("roomMediumPrice", "中包价格（元）"),
      textField("roomMediumCaption", "中包卡片说明"),
      textField("roomMediumAction", "中包选择文字"),
      textField("roomLargeName", "大包房型名称"),
      textField("roomLargeShortName", "大包话术简称", 60),
      priceField("roomLargePrice", "大包价格（元）"),
      textField("roomLargeCaption", "大包卡片说明"),
      textField("roomLargeAction", "大包选择文字"),
      textField("roomGroupAriaLabel", "房型选择无障碍名称", 100),
      textField("roomSelectedLabel", "选中状态文字", 80),
      textField("roomUnselectedLabel", "未选中状态文字", 80),
      textField("roomSummaryPrefix", "已选房型前缀", 60),
      textField("roomSummaryAction", "咨询该房型按钮"),
      textField("currencySymbol", "金额符号", 12),
      textField("offerTitle", "酒水赠送提示标题"),
      longField("offerDescription", "酒水赠送提示说明"),
      textField("capacityEyebrow", "人数区小标题"),
      textField("capacityTitle", "人数区大标题"),
      longField("capacityDescription", "人数区说明", { rows: 2 }),
      textField("capacitySmallName", "小包人数卡名称"),
      textField("capacitySmallRange", "小包建议人数"),
      textField("capacitySmallNote", "小包价格前缀"),
      textField("capacityMediumName", "中包人数卡名称"),
      textField("capacityMediumRange", "中包建议人数"),
      textField("capacityMediumNote", "中包价格前缀"),
      textField("capacityLargeName", "大包人数卡名称"),
      textField("capacityLargeRange", "大包建议人数"),
      textField("capacityLargeNote", "大包价格前缀"),
      textField("capacityXxlName", "超大包厢名称"),
      textField("capacityXxlRange", "超大包厢建议人数"),
      textField("capacityXxlNote", "超大包厢说明")
    ]
  },
  {
    title: "游戏场说明",
    description: "游戏场标题、介绍、入口和三张说明卡。",
    fields: [
      textField("gameEyebrow", "游戏场小标题"),
      longField("gameTitle", "游戏场大标题", { rows: 2, hint: "需要换行时直接按 Enter。" }),
      longField("gameDescription", "游戏场介绍"),
      textField("gameCta", "游戏场预约按钮"),
      textField("gameFeature1Title", "说明卡一标题"),
      longField("gameFeature1Description", "说明卡一内容"),
      textField("gameFeature2Title", "说明卡二标题"),
      longField("gameFeature2Description", "说明卡二内容"),
      textField("gameFeature3Title", "说明卡三标题"),
      longField("gameFeature3Description", "说明卡三内容")
    ]
  },
  {
    title: "真实照片",
    description: "首页门头、入口和包厢实拍图的标题、说明与图片替代文本。照片文件位于 assets 文件夹。",
    fields: [
      textField("photosEyebrow", "实拍区小标题"),
      textField("photosTitle", "实拍区大标题"),
      longField("photosDescription", "实拍区说明", { rows: 2 }),
      textField("photoStorefrontAlt", "门头照片替代文本"),
      textField("photoStorefrontCaption", "门头照片说明"),
      textField("photoEntranceAlt", "入口照片替代文本"),
      textField("photoEntranceCaption", "入口照片说明"),
      textField("photoRoomGoldAAlt", "金色包厢一替代文本"),
      textField("photoRoomGoldACaption", "金色包厢一说明"),
      textField("photoRoomGoldBAlt", "金色包厢二替代文本"),
      textField("photoRoomGoldBCaption", "金色包厢二说明"),
      textField("photoRoomBlueGrandAlt", "超大包厢替代文本"),
      textField("photoRoomBlueGrandCaption", "超大包厢说明"),
      textField("photoRoomBlueMainAlt", "蓝色包厢替代文本"),
      textField("photoRoomBlueMainCaption", "蓝色包厢说明")
    ]
  },
  {
    title: "酒水展示",
    description: "首页酒水区标题、12支雪花赠酒款式、完整酒水名称与价格，以及底部说明。",
    fields: [
      textField("drinksEyebrow", "酒水区小标题"),
      textField("drinksTitle", "酒水区大标题"),
      longField("drinksDescription", "酒水区说明", { rows: 2 }),
      textField("giftDrinkOneName", "开机套赠酒款式一名称"),
      textField("giftDrinkOnePrice", "酒水一价格"),
      textField("giftDrinkOneQuantity", "酒水一规格"),
      textField("giftDrinkOneNote", "酒水一赠送备注"),
      textField("giftDrinkTwoName", "开机套赠酒款式二名称"),
      textField("giftDrinkTwoPrice", "酒水二价格"),
      textField("giftDrinkTwoQuantity", "酒水二规格"),
      textField("giftDrinkTwoNote", "酒水二赠送备注"),
      textField("beerMenuTitle", "啤酒菜单标题"),
      textField("beerMenuMeta", "啤酒菜单说明"),
      textField("spiritsMenuTitle", "洋酒菜单标题"),
      textField("spiritsMenuMeta", "洋酒菜单说明"),
      textField("wineMenuTitle", "红酒菜单标题"),
      textField("wineMenuMeta", "红酒菜单说明"),
      textField("beerSnowClearName", "雪花清爽名称"),
      textField("beerSnowClearPrice", "雪花清爽价格"),
      textField("beerSnowIceEightName", "雪花冰八名称"),
      textField("beerSnowIceEightPrice", "雪花冰八价格"),
      textField("beerPureDraftName", "雪花纯生名称"),
      textField("beerPureDraftPrice", "雪花纯生价格"),
      textField("beerHarbinName", "哈啤名称"),
      textField("beerHarbinPrice", "哈啤价格"),
      textField("beerTsingtaoLightName", "青岛淡爽名称"),
      textField("beerTsingtaoLightPrice", "青岛淡爽价格"),
      textField("beerTsingtaoClassicName", "青岛经典名称"),
      textField("beerTsingtaoClassicPrice", "青岛经典价格"),
      textField("beerBudRedName", "百威红瓶名称"),
      textField("beerBudRedPrice", "百威红瓶价格"),
      textField("beerHainakenName", "海娜卡名称"),
      textField("beerHainakenPrice", "海娜卡价格"),
      textField("beerHeinekenName", "喜力啤酒名称"),
      textField("beerHeinekenPrice", "喜力啤酒价格"),
      textField("beerSnowCanName", "雪花铝罐名称"),
      textField("beerSnowCanPrice", "雪花铝罐价格"),
      textField("beerBudCanName", "百威铝罐名称"),
      textField("beerBudCanPrice", "百威铝罐价格"),
      textField("spiritDometName", "多美特白兰地名称"),
      textField("spiritDometPrice", "多美特白兰地价格"),
      textField("spiritHennessyName", "轩尼诗 VSOP 名称"),
      textField("spiritHennessyPrice", "轩尼诗 VSOP 价格"),
      textField("spiritBlueRibbonName", "蓝带马爹利名称"),
      textField("spiritBlueRibbonPrice", "蓝带马爹利价格"),
      textField("spiritDepoName", "帝魄干邑 XO 名称"),
      textField("spiritDepoPrice", "帝魄干邑 XO 价格"),
      textField("spiritSupremeName", "至尊干邑 XO 名称"),
      textField("spiritSupremePrice", "至尊干邑 XO 价格"),
      textField("spiritRoyalSaluteName", "皇家礼炮名称"),
      textField("spiritRoyalSalutePrice", "皇家礼炮价格"),
      textField("wineKangarooName", "大袋鼠红酒名称"),
      textField("wineKangarooPrice", "大袋鼠红酒价格"),
      textField("wineGoldenTigerName", "黄金虎标红酒名称"),
      textField("wineGoldenTigerPrice", "黄金虎标红酒价格"),
      textField("wineSaiqinName", "塞琴干红名称"),
      textField("wineSaiqinPrice", "塞琴干红价格"),
      textField("wineZeroSpaceName", "零度空间红酒名称"),
      textField("wineZeroSpacePrice", "零度空间红酒价格"),
      longField("drinksDisclaimer", "酒水区底部说明", { rows: 2 })
    ]
  },
  {
    title: "预约文案",
    description: "顾客复制后发给门店的完整话术和操作反馈。",
    fields: [
      textField("bookingEyebrow", "预约区小标题"),
      textField("bookingTitle", "预约区大标题"),
      longField("bookingDescription", "预约区说明", { rows: 2 }),
      textField("bookingTag", "预约助手标签"),
      textField("bookingHeading", "预约助手标题"),
      longField("bookingHelper", "预约助手说明", { rows: 2 }),
      longField("bookingTemplate", "复制的话术模板", {
        rows: 5,
        hint: "可用变量：{brand} 门店名、{room} 房型简称、{price} 当前价格。"
      }),
      textField("copyButton", "复制按钮"),
      textField("copySuccess", "复制成功提示"),
      textField("copyError", "复制失败提示"),
      longField("bookingFinePrint", "复制功能说明", { rows: 2 })
    ]
  },
  {
    title: "联系方式文案",
    description: "联系卡标题、二维码说明、微信标签和状态提示。",
    fields: [
      textField("contactEyebrow", "联系卡小标题"),
      textField("contactTag", "联系卡标签"),
      textField("contactTitle", "联系卡大标题"),
      textField("qrAlt", "二维码图片说明"),
      textField("qrPlaceholder", "二维码待设置文字"),
      textField("qrCaption", "二维码扫码提示"),
      textField("wechatLabel", "微信说明标签"),
      textField("wechatPending", "微信待设置文字"),
      textField("copyWechatButton", "复制微信号按钮"),
      textField("copyWechatSuccess", "复制微信号成功提示"),
      textField("copyWechatError", "复制微信号失败提示"),
      longField("contactStatusReady", "联系方式可用时的提示", { rows: 2 }),
      longField("contactStatusPending", "联系方式待设置时的提示", { rows: 2 }),
      longField("qrErrorWithWechat", "二维码异常且有微信时的提示", { rows: 2 }),
      longField("qrErrorWithoutWechat", "二维码异常且无微信时的提示", { rows: 2 })
    ]
  },
  {
    title: "位置与常见问题",
    description: "到店提示与五组问答。未确认的信息继续保留为预约时确认。",
    fields: [
      textField("locationEyebrow", "位置区小标题"),
      textField("locationTitle", "位置区标题"),
      textField("locationAddressLabel", "地址标签"),
      textField("openingHoursLabel", "营业时间标签"),
      longField("locationDescription", "位置说明", { rows: 2 }),
      textField("locationCta", "到店路线按钮"),
      textField("locationMapCta", "地图导航按钮"),
      textField("faqEyebrow", "FAQ 小标题"),
      textField("faqTitle", "FAQ 大标题"),
      textField("faq1Question", "问题一"),
      longField("faq1Answer", "答案一"),
      textField("faq2Question", "问题二"),
      longField("faq2Answer", "答案二"),
      textField("faq3Question", "问题三"),
      longField("faq3Answer", "答案三"),
      textField("faq4Question", "问题四"),
      longField("faq4Answer", "答案四"),
      textField("faq5Question", "问题五"),
      longField("faq5Answer", "答案五")
    ]
  },
  {
    title: "页脚与手机栏",
    description: "页面最底部的门店信息和手机固定预约栏。",
    fields: [
      textField("footerName", "页脚门店名称"),
      textField("footerLocation", "页脚地区"),
      longField("footerStatus", "页脚状态说明", { rows: 2 }),
      textField("footerAdminLink", "页脚后台链接"),
      textField("mobilePriceLabel", "手机预约栏价格名称"),
      textField("mobilePriceSuffix", "手机预约栏价格后缀", 30),
      textField("mobileBookingCta", "手机预约栏按钮")
    ]
  },
  {
    title: "知识指南入口",
    description: "首页“关于价格、玩法与到店”区域。这里只修改入口卡片文字；指南详情页正文位于 guides 文件夹。",
    fields: [
      textField("guidesEyebrow", "指南区小标题"),
      textField("guidesTitle", "指南区大标题"),
      longField("guidesDescription", "指南区说明", { rows: 2 }),
      textField("guideRouteTag", "路线卡标签"),
      textField("guideRouteTitle", "路线卡标题"),
      longField("guideRouteDescription", "路线卡说明", { rows: 2 }),
      textField("guideReadMore1", "路线卡链接文字"),
      textField("guidePackageTag", "选包卡标签"),
      textField("guidePackageTitle", "选包卡标题"),
      longField("guidePackageDescription", "选包卡说明", { rows: 2 }),
      textField("guideReadMore2", "选包卡链接文字"),
      textField("guideGameTag", "游戏场卡标签"),
      textField("guideGameTitle", "游戏场卡标题"),
      longField("guideGameDescription", "游戏场卡说明", { rows: 2 }),
      textField("guideReadMore3", "游戏场卡链接文字"),
      textField("guidePriceTag", "费用卡标签"),
      textField("guidePriceTitle", "费用卡标题"),
      longField("guidePriceDescription", "费用卡说明", { rows: 2 }),
      textField("guideReadMore4", "费用卡链接文字"),
      textField("guideDrinkTag", "赠酒卡标签"),
      textField("guideDrinkTitle", "赠酒卡标题"),
      longField("guideDrinkDescription", "赠酒卡说明", { rows: 2 }),
      textField("guideReadMore5", "赠酒卡链接文字"),
      textField("guideFirstVisitTag", "首次到店卡标签"),
      textField("guideFirstVisitTitle", "首次到店卡标题"),
      longField("guideFirstVisitDescription", "首次到店卡说明", { rows: 2 }),
      textField("guideReadMore6", "首次到店卡链接文字"),
      textField("guidePartyTag", "聚会卡标签"),
      textField("guidePartyTitle", "聚会卡标题"),
      longField("guidePartyDescription", "聚会卡说明", { rows: 2 }),
      textField("guideReadMore7", "聚会卡链接文字"),
      textField("guideBookingTag", "预约清单卡标签"),
      textField("guideBookingTitle", "预约清单卡标题"),
      longField("guideBookingDescription", "预约清单卡说明", { rows: 2 }),
      textField("guideReadMore8", "预约清单卡链接文字"),
      textField("guidePhotosTag", "实拍人数卡标签"),
      textField("guidePhotosTitle", "实拍人数卡标题"),
      longField("guidePhotosDescription", "实拍人数卡说明", { rows: 2 }),
      textField("guideReadMore9", "实拍人数卡链接文字")
    ]
  }
];

const contentFields = document.querySelector("#content-fields");
const contentForm = document.querySelector("#content-form");
const contentStatus = document.querySelector("#content-status");
const contentFieldCount = document.querySelector("#content-field-count");
const contentSearchInput = document.querySelector("#content-search-input");
const contentFilterStatus = document.querySelector("#content-filter-status");
const contentEmptyState = document.querySelector("#content-empty-state");
const expandContentButton = document.querySelector("#expand-content-button");
const collapseContentButton = document.querySelector("#collapse-content-button");
const clearContentButton = document.querySelector("#clear-content-button");
const downloadContentButton = document.querySelector("#download-content-button");
const previewContentBrand = document.querySelector("#preview-content-brand");
const previewContentTitle = document.querySelector("#preview-content-title");
const previewContentRoom = document.querySelector("#preview-content-room");
const previewContactEyebrow = document.querySelector("#preview-contact-eyebrow");
const previewContactTag = document.querySelector("#preview-contact-tag");
const previewContactTitle = document.querySelector("#preview-contact-title");
const previewWechatLabel = document.querySelector("#preview-wechat-label");

const form = document.querySelector("#contact-form");
const wechatInput = document.querySelector("#wechat-input");
const qrInput = document.querySelector("#qr-input");
const fileLabel = document.querySelector("#file-label");
const managerStatus = document.querySelector("#manager-status");
const previewWechat = document.querySelector("#preview-wechat");
const previewQrImage = document.querySelector("#preview-qr-image");
const previewQrPlaceholder = document.querySelector("#preview-qr-placeholder");
const previewQrCaption = document.querySelector("#preview-qr-caption");
const downloadButton = document.querySelector("#download-button");
const clearButton = document.querySelector("#clear-button");
const wechatError = document.querySelector("#wechat-error");
const qrError = document.querySelector("#qr-error");
const publishStatus = document.querySelector("#publish-status");
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
let processingImage = false;
let imageVersion = 0;
let qrData = "";
let uploadedFileName = "";

function fieldId(key) {
  return `content-${key}`;
}

function createContentFields() {
  const fragment = document.createDocumentFragment();
  CONTENT_GROUPS.forEach((group, groupIndex) => {
    const details = document.createElement("details");
    details.className = "content-group";
    details.open = groupIndex === 0;
    details.dataset.contentGroupTitle = group.title;
    const summary = document.createElement("summary");
    const summaryText = document.createElement("span");
    const count = document.createElement("span");
    summaryText.textContent = group.title;
    count.textContent = `${group.fields.length} 项`;
    summary.append(summaryText, count);
    const description = document.createElement("p");
    description.className = "content-group-description";
    description.textContent = group.description;
    const body = document.createElement("div");
    body.className = "content-group-body";

    group.fields.forEach(field => {
      const wrapper = document.createElement("div");
      wrapper.className = field.wide ? "content-field is-wide" : "content-field";
      wrapper.dataset.searchText = [group.title, group.description, field.label, field.key].join(" ").toLocaleLowerCase("zh-CN");
      const label = document.createElement("label");
      const id = fieldId(field.key);
      label.htmlFor = id;
      label.textContent = field.label;
      const control = field.type === "textarea" ? document.createElement("textarea") : document.createElement("input");
      control.id = id;
      control.name = field.key;
      control.dataset.contentKey = field.key;
      control.dataset.fieldType = field.type;
      control.autocomplete = "off";
      if (field.type === "textarea") {
        control.rows = field.rows || 3;
      } else {
        control.type = field.type;
      }
      if (field.maxLength) control.maxLength = field.maxLength;
      if (field.type === "number") {
        control.min = String(field.min ?? 0);
        control.max = String(field.max ?? 999999);
        control.step = "1";
        control.inputMode = "numeric";
      }
      const descriptions = [];
      if (field.hint) {
        const hint = document.createElement("p");
        hint.className = "field-help";
        hint.id = `${id}-hint`;
        hint.textContent = field.hint;
        descriptions.push(hint.id);
        wrapper.append(label, control, hint);
      } else {
        wrapper.append(label, control);
      }
      const error = document.createElement("p");
      error.className = "field-error";
      error.id = `${id}-error`;
      error.dataset.fieldError = field.key;
      descriptions.push(error.id);
      control.setAttribute("aria-describedby", descriptions.join(" "));
      wrapper.append(error);
      body.append(wrapper);
    });

    details.append(summary, description, body);
    fragment.append(details);
  });
  contentFields.replaceChildren(fragment);
  contentFieldCount.textContent = `${CONTENT_GROUPS.flatMap(group => group.fields).length} 个可编辑字段`;
}

function filterContentFields() {
  const query = contentSearchInput.value.trim().toLocaleLowerCase("zh-CN");
  let visibleFields = 0;
  let visibleGroups = 0;

  document.querySelectorAll(".content-group").forEach(group => {
    let groupFields = 0;
    group.querySelectorAll(".content-field").forEach(wrapper => {
      const control = wrapper.querySelector("[data-content-key]");
      const searchableValue = control ? control.value.toLocaleLowerCase("zh-CN") : "";
      const matches = !query || `${wrapper.dataset.searchText || ""} ${searchableValue}`.includes(query);
      wrapper.hidden = !matches;
      if (matches) groupFields += 1;
    });
    const groupMatches = !query || groupFields > 0;
    group.hidden = !groupMatches;
    if (query && groupMatches) group.open = true;
    if (groupMatches) visibleGroups += 1;
    visibleFields += groupFields;
  });

  contentEmptyState.hidden = visibleFields > 0;
  contentFilterStatus.textContent = query
    ? `找到 ${visibleFields} 个字段，位于 ${visibleGroups} 组`
    : `显示全部 ${CONTENT_GROUPS.flatMap(group => group.fields).length} 个文字字段`;
}

function normalizeContentConfig(value) {
  const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  const normalized = {};
  CONTENT_GROUPS.flatMap(group => group.fields).forEach(field => {
    const valueForKey = source[field.key] ?? defaultContent[field.key] ?? "";
    normalized[field.key] = String(valueForKey);
  });
  return normalized;
}

function readSavedContentConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONTENT_STORAGE_KEY));
    return normalizeContentConfig(saved || defaultContent);
  } catch {
    return normalizeContentConfig(defaultContent);
  }
}

function fillContentForm(config = defaultContent) {
  const normalized = normalizeContentConfig(config);
  document.querySelectorAll("[data-content-key]").forEach(control => {
    control.value = normalized[control.dataset.contentKey] ?? "";
    clearFieldError(control);
  });
  renderContentPreview();
}

function contentFieldValue(key) {
  return document.querySelector(`[data-content-key="${key}"]`)?.value ?? defaultContent[key] ?? "";
}

function buildContentConfig() {
  const config = {};
  document.querySelectorAll("[data-content-key]").forEach(control => {
    config[control.dataset.contentKey] = String(control.value).trim();
  });
  return config;
}

function clearFieldError(control) {
  control.removeAttribute("aria-invalid");
  const error = document.querySelector(`[data-field-error="${control.dataset.contentKey}"]`);
  if (error) error.textContent = "";
}

function validateContent() {
  let firstInvalid = null;
  const numericKeys = new Set(CONTENT_GROUPS.flatMap(group => group.fields).filter(field => field.type === "number").map(field => field.key));
  const timeKeys = new Set(["openingTimeStart", "openingTimeEnd"]);
  document.querySelectorAll("[data-content-key]").forEach(control => {
    clearFieldError(control);
    if (numericKeys.has(control.dataset.contentKey)) {
      const value = Number(control.value);
      if (control.value.trim() === "" || !Number.isFinite(value) || value < 0 || value > 999999) {
        control.setAttribute("aria-invalid", "true");
        const error = document.querySelector(`[data-field-error="${control.dataset.contentKey}"]`);
        if (error) error.textContent = "请输入 0 至 999999 之间的价格。";
        firstInvalid ||= control;
      }
    } else if (timeKeys.has(control.dataset.contentKey) && !/^([01]\d|2[0-3]):[0-5]\d$/.test(control.value.trim())) {
      control.setAttribute("aria-invalid", "true");
      const error = document.querySelector(`[data-field-error="${control.dataset.contentKey}"]`);
      if (error) error.textContent = "请使用 24 小时制时间，例如 16:00 或 04:00。";
      firstInvalid ||= control;
    }
  });
  if (firstInvalid) {
    firstInvalid.focus();
    contentStatus.textContent = "有价格或营业时间未填写正确，请检查后再保存。";
    return false;
  }
  return true;
}

function formatPrice(value) {
  const price = Number(value);
  return Number.isFinite(price) ? price.toLocaleString("zh-CN", { maximumFractionDigits: 2 }) : "0";
}

function renderContentPreview() {
  const brand = [contentFieldValue("brandName"), contentFieldValue("brandCategory")].filter(Boolean).join(" ") || "未填写门店名称";
  const title = [contentFieldValue("heroTitleLine1"), contentFieldValue("heroTitleLine2") + contentFieldValue("heroTitleAccent")]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim() || "未填写主标题";
  const roomName = contentFieldValue("roomSmallName") || "未填写房型";
  previewContentBrand.textContent = brand;
  previewContentTitle.textContent = title;
  previewContentRoom.textContent = `${roomName} · ${contentFieldValue("currencySymbol") || "¥"}${formatPrice(contentFieldValue("roomSmallPrice"))}`;
  previewContactEyebrow.textContent = contentFieldValue("contactEyebrow") || "未填写小标题";
  previewContactTag.textContent = contentFieldValue("contactTag") || "未填写标签";
  previewContactTitle.textContent = contentFieldValue("contactTitle") || "未填写联系标题";
  previewWechatLabel.textContent = contentFieldValue("wechatLabel") || "未填写微信标签";
  previewQrCaption.textContent = contentFieldValue("qrCaption");
  if (!qrData) previewQrPlaceholder.textContent = contentFieldValue("qrPlaceholder") || "未填写二维码提示";
}

function validateWechat() {
  const rawValue = wechatInput.value.trim();
  const wechat = normalizeWechat(rawValue);
  const valid = !rawValue || Boolean(wechat);
  wechatError.textContent = valid ? "" : "请输入有效微信号：以字母开头，6–20 位，可使用字母、数字、下划线或减号。";
  wechatInput.setAttribute("aria-invalid", String(!valid));
  return valid;
}

function setProcessing(value) {
  processingImage = value;
  form.querySelector('button[type="submit"]').disabled = value;
  downloadButton.disabled = value;
}

function normalizeWechat(value) {
  const wechat = String(value || "").trim().replace(/^(weixin|wechat|微信)\s*[:：]\s*/i, "");
  return /^[A-Za-z][A-Za-z0-9_-]{5,19}$/.test(wechat) ? wechat : "";
}

function normalizeConfig(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  return {
    wechat: normalizeWechat(value.wechat),
    qrImage: typeof value.qrImage === "string" ? value.qrImage.trim() : ""
  };
}

function contactIsEmpty(config) {
  return !config.wechat && !config.qrImage;
}

function readSavedConfig() {
  try {
    const saved = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (saved) {
      const localConfig = normalizeConfig(JSON.parse(saved));
      if (!contactIsEmpty(localConfig)) return localConfig;
    }
  } catch {
    /* Fall back to the file configuration. */
  }
  return normalizeConfig(window.HAOBUSIKA_CONTACT);
}

function buildConfig() {
  return {
    wechat: normalizeWechat(wechatInput.value),
    qrImage: qrData
  };
}

function renderPreview() {
  renderContentPreview();
  const wechat = normalizeWechat(wechatInput.value);
  previewWechat.textContent = wechat
    ? wechat
    : contentFieldValue("wechatPending") || "微信号待设置";
  previewQrImage.alt = contentFieldValue("qrAlt");

  if (qrData) {
    if (previewQrImage.getAttribute("src") !== qrData) previewQrImage.src = qrData;
    previewQrImage.hidden = false;
    previewQrPlaceholder.hidden = true;
    previewQrCaption.hidden = false;
  } else {
    previewQrImage.removeAttribute("src");
    previewQrImage.hidden = true;
    previewQrPlaceholder.textContent = contentFieldValue("qrPlaceholder") || "二维码待设置";
    previewQrPlaceholder.hidden = false;
    previewQrCaption.hidden = true;
  }
}

previewQrImage.addEventListener("error", () => {
  previewQrImage.hidden = true;
  previewQrPlaceholder.textContent = "二维码图片无法显示";
  previewQrPlaceholder.hidden = false;
  previewQrCaption.hidden = true;
  qrError.textContent = "当前二维码无法预览，请重新选择一张清晰图片。";
});

function resizeQrImage(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const maxSize = 800;
      const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight));
      const width = Math.max(1, Math.round(image.naturalWidth * scale));
      const height = Math.max(1, Math.round(image.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("当前浏览器无法处理这张图片，请换一张后重试。"));
        return;
      }
      canvas.width = width;
      canvas.height = height;
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);
      URL.revokeObjectURL(objectUrl);
      resolve(canvas.toDataURL("image/png"));
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("无法读取这张图片，请换一张 PNG、JPG 或 WebP 文件。"));
    };
    image.src = objectUrl;
  });
}

function downloadFile(filename, contents) {
  const blob = new Blob([contents], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function activateTab(tab, focus = false) {
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });
  panels.forEach(panel => {
    panel.hidden = panel.id !== tab.getAttribute("aria-controls");
  });
  if (focus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", event => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    activateTab(tabs[nextIndex], true);
  });
});

createContentFields();
const savedContent = readSavedContentConfig();
fillContentForm(savedContent);
const savedConfig = readSavedConfig();
wechatInput.value = savedConfig.wechat || "";
qrData = savedConfig.qrImage || "";
renderPreview();

contentForm.addEventListener("input", event => {
  const control = event.target.closest("[data-content-key]");
  if (!control) return;
  clearFieldError(control);
  renderContentPreview();
  if (contentSearchInput.value.trim()) filterContentFields();
  contentStatus.textContent = "有未保存的页面文字修改。";
});

contentSearchInput.addEventListener("input", filterContentFields);
contentSearchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") event.preventDefault();
  if (event.key === "Escape" && contentSearchInput.value) {
    contentSearchInput.value = "";
    filterContentFields();
  }
});
expandContentButton.addEventListener("click", () => {
  document.querySelectorAll(".content-group").forEach(group => {
    if (!group.hidden) group.open = true;
  });
});
collapseContentButton.addEventListener("click", () => {
  document.querySelectorAll(".content-group").forEach(group => {
    group.open = false;
  });
});

contentForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!validateContent()) return;
  const config = buildContentConfig();
  try {
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(config));
    siteChannel?.postMessage({ type: "content-updated" });
    contentStatus.textContent = "页面文字已保存到当前浏览器，门店页会同步更新。";
    publishStatus.textContent = "";
  } catch {
    contentStatus.textContent = "浏览器无法保存这组文字，请减少内容后重试。";
  }
});

clearContentButton.addEventListener("click", () => {
  try {
    localStorage.removeItem(CONTENT_STORAGE_KEY);
  } catch {
    contentStatus.textContent = "浏览器不允许修改保存的数据。";
    return;
  }
  fillContentForm(defaultContent);
  contentSearchInput.value = "";
  filterContentFields();
  siteChannel?.postMessage({ type: "content-updated" });
  contentStatus.textContent = "本机修改已清除，当前显示 content-config.js 中的文字。";
});

downloadContentButton.addEventListener("click", () => {
  if (!validateContent()) return;
  const config = buildContentConfig();
  const fileContent = `window.HAOBUSIKA_CONTENT = ${JSON.stringify(config, null, 2)};\n`;
  downloadFile("content-config.js", fileContent);
  publishStatus.textContent = "已导出 content-config.js。请替换网站中的同名文件并重新部署。";
});

wechatInput.addEventListener("input", () => {
  renderPreview();
  if (wechatInput.getAttribute("aria-invalid") === "true") validateWechat();
});
wechatInput.addEventListener("blur", validateWechat);

qrInput.addEventListener("change", async () => {
  const [file] = qrInput.files;
  if (!file) return;
  const version = ++imageVersion;
  setProcessing(false);
  qrError.textContent = "";
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    qrError.textContent = "请上传 PNG、JPG 或 WebP 图片。";
    qrInput.value = "";
    return;
  }
  if (file.size > MAX_FILE_SIZE) {
    qrError.textContent = "图片超过 5MB，请上传更小的二维码图片。";
    qrInput.value = "";
    return;
  }
  try {
    setProcessing(true);
    managerStatus.textContent = "正在处理二维码图片…";
    const resizedImage = await resizeQrImage(file);
    if (version !== imageVersion) return;
    qrData = resizedImage;
    uploadedFileName = file.name;
    fileLabel.textContent = file.name;
    renderPreview();
    managerStatus.textContent = "二维码已读取，保存后会同步到预约区域。";
  } catch (error) {
    if (version !== imageVersion) return;
    qrError.textContent = error.message;
    managerStatus.textContent = "图片未能读取，请重新上传。";
    qrInput.value = "";
  } finally {
    if (version === imageVersion) setProcessing(false);
  }
});

function reportContactExportIssue(message) {
  managerStatus.textContent = message;
  publishStatus.textContent = message;
  const contactTab = document.querySelector("#tab-contact");
  activateTab(contactTab);
  wechatInput.focus();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (processingImage) return;
  if (!validateWechat()) {
    managerStatus.textContent = "请输入有效微信号，例如 ak788399。";
    wechatInput.focus();
    return;
  }
  const config = buildConfig();
  if (contactIsEmpty(config)) {
    managerStatus.textContent = "请至少填写微信号或上传二维码。";
    return;
  }
  try {
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(config));
    siteChannel?.postMessage({ type: "contact-updated" });
    managerStatus.textContent = "联系方式已保存到当前浏览器。";
    renderPreview();
    publishStatus.textContent = "";
  } catch {
    managerStatus.textContent = "二维码图片较大，浏览器无法保存。请换一张更小的图片后重试。";
  }
});

downloadButton.addEventListener("click", () => {
  if (processingImage) return;
  if (!validateWechat()) {
    reportContactExportIssue("请先填写有效微信号。");
    return;
  }
  const config = buildConfig();
  if (contactIsEmpty(config)) {
    reportContactExportIssue("请先在“联系方式”中填写微信号或选择二维码。");
    return;
  }
  const fileContent = `window.HAOBUSIKA_CONTACT = ${JSON.stringify(config, null, 2)};\n`;
  downloadFile("contact-config.js", fileContent);
  managerStatus.textContent = `已导出${uploadedFileName ? `，二维码来源：${uploadedFileName}` : ""}。`;
  publishStatus.textContent = "已导出 contact-config.js。请替换网站中的同名文件并重新部署。";
});

clearButton.addEventListener("click", () => {
  ++imageVersion;
  setProcessing(false);
  try {
    localStorage.removeItem(CONTACT_STORAGE_KEY);
  } catch {
    managerStatus.textContent = "浏览器不允许修改保存的数据，请使用导出配置功能。";
    return;
  }
  siteChannel?.postMessage({ type: "contact-updated" });
  const fileConfig = normalizeConfig(window.HAOBUSIKA_CONTACT);
  wechatInput.value = fileConfig.wechat;
  qrInput.value = "";
  qrData = fileConfig.qrImage;
  uploadedFileName = "";
  fileLabel.textContent = "点击选择 PNG、JPG 或 WebP 图片";
  managerStatus.textContent = "本机联系方式已清除，当前显示 contact-config.js 中的配置。";
  renderPreview();
  validateWechat();
  qrError.textContent = "";
});
