const CONTENT_STORAGE_KEY = "haobusika-content-v1";
const CONTACT_STORAGE_KEY = "haobusika-contact-v1";
const UPDATE_CHANNEL_NAME = "haobusika-site-v1";
const siteChannel = "BroadcastChannel" in window ? new BroadcastChannel(UPDATE_CHANNEL_NAME) : null;
const defaultContent = window.HAOBUSIKA_CONTENT && typeof window.HAOBUSIKA_CONTENT === "object"
  ? window.HAOBUSIKA_CONTENT
  : {};
const messageElement = document.querySelector("#booking-message");
const copyStatus = document.querySelector("#copy-status");
let siteContent = { ...defaultContent };
let selectedRoomKey = "small";

function readStoredObject(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function readContentConfig() {
  return { ...defaultContent, ...(readStoredObject(CONTENT_STORAGE_KEY) || {}) };
}

function getText(key, fallback = "") {
  const value = siteContent[key];
  return value === undefined || value === null ? fallback : String(value);
}

function normalizeWechat(value) {
  const wechat = String(value || "").trim().replace(/^(weixin|wechat|微信)\s*[:：]\s*/i, "");
  return /^[A-Za-z][A-Za-z0-9_-]{5,19}$/.test(wechat) ? wechat : "";
}

function normalizePrice(value, fallback) {
  const parsed = Number(String(value ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

function formatPrice(value) {
  return Number(value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
}

function getCurrencySymbol() {
  return getText("currencySymbol", "¥");
}

function interpolate(template, values) {
  return String(template).replace(/\{(brand|room|price)\}/g, (_, key) => String(values[key] ?? ""));
}

function getRoomData() {
  return {
    small: {
      packageName: getText("roomSmallName", "小包开机套"),
      shortName: getText("roomSmallShortName", "小包"),
      price: normalizePrice(siteContent.roomSmallPrice, 328)
    },
    medium: {
      packageName: getText("roomMediumName", "中包开机套"),
      shortName: getText("roomMediumShortName", "中包"),
      price: normalizePrice(siteContent.roomMediumPrice, 580)
    },
    large: {
      packageName: getText("roomLargeName", "大包开机套"),
      shortName: getText("roomLargeShortName", "大包"),
      price: normalizePrice(siteContent.roomLargePrice, 780)
    }
  };
}

function renderMessage(roomData) {
  const room = roomData[selectedRoomKey] || roomData.small;
  const template = getText(
    "bookingTemplate",
    "你好，我想预约{brand}。日期是___，大约___人，想了解{room}游戏场，开机套价格为{price}元。请确认空房、12支雪花赠酒的具体款式、酒水促销价格、额外收费和详细地址。"
  );
  messageElement.textContent = interpolate(template, {
    brand: getText("businessName", "豪布斯卡KTV"),
    room: room.shortName,
    price: formatPrice(room.price)
  });
}

function selectRoom(key, roomData = getRoomData()) {
  const room = roomData[key];
  if (!room) return;
  selectedRoomKey = key;
  document.querySelectorAll(".room-option").forEach(button => {
    const active = button.dataset.room === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.querySelector(".selection").textContent = active
      ? getText("roomSelectedLabel", "已选择 ✓")
      : getText("roomUnselectedLabel", "选择");
  });
  document.querySelector("#room-name").textContent = room.packageName;
  document.querySelector("#room-price").textContent = getCurrencySymbol() + formatPrice(room.price);
  renderMessage(roomData);
  copyStatus.textContent = "";
}

function renderContent() {
  siteContent = readContentConfig();

  document.title = getText("metaTitle", document.title);
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = getText("metaDescription", description.content);

  document.querySelectorAll("[data-content]").forEach(element => {
    element.textContent = getText(element.dataset.content, element.textContent);
  });
  document.querySelectorAll("[data-aria-content]").forEach(element => {
    element.setAttribute("aria-label", getText(element.dataset.ariaContent, element.getAttribute("aria-label") || ""));
  });
  document.querySelectorAll("[data-alt-content]").forEach(element => {
    element.setAttribute("alt", getText(element.dataset.altContent, element.getAttribute("alt") || ""));
  });

  const roomData = getRoomData();
  document.querySelectorAll("[data-site-price]").forEach(element => {
    const room = roomData[element.dataset.sitePrice];
    if (room) element.textContent = formatPrice(room.price);
  });
  selectRoom(selectedRoomKey, roomData);
  renderContact();
}

function renderContact() {
  let config = window.HAOBUSIKA_CONTACT || {};
  const saved = readStoredObject(CONTACT_STORAGE_KEY);
  if (saved && (normalizeWechat(saved.wechat) || String(saved.qrImage || "").trim())) {
    config = saved;
  }

  const wechat = normalizeWechat(config.wechat);
  const qrImage = String(config.qrImage || "").trim();
  const wechatElement = document.querySelector("#booking-wechat");
  const copyWechatButton = document.querySelector("#copy-wechat-button");
  const wechatCopyStatus = document.querySelector("#wechat-copy-status");
  const qr = document.querySelector("#booking-qr");
  const placeholder = document.querySelector("#qr-placeholder");
  const caption = document.querySelector("#qr-caption");
  const status = document.querySelector("#contact-status");

  wechatElement.textContent = wechat || getText("wechatPending", "微信号待设置");
  wechatElement.classList.toggle("is-pending", !wechat);
  copyWechatButton.disabled = !wechat;
  wechatCopyStatus.textContent = "";

  qr.hidden = !qrImage;
  placeholder.hidden = !!qrImage;
  caption.hidden = true;
  qr.onload = () => {
    qr.hidden = false;
    placeholder.hidden = true;
    caption.hidden = false;
  };
  qr.onerror = () => {
    qr.hidden = true;
    placeholder.hidden = false;
    caption.hidden = true;
    status.textContent = wechat
      ? getText("qrErrorWithWechat", "二维码暂时无法显示，请复制微信号联系。")
      : getText("qrErrorWithoutWechat", "二维码暂时无法显示，微信预约信息正在补充。");
  };
  if (qrImage) qr.src = qrImage;
  else qr.removeAttribute("src");

  status.textContent = wechat || qrImage
    ? getText("contactStatusReady", "添加微信后发送日期、时间、人数和房型，门店会确认空房与费用。")
    : getText("contactStatusPending", "微信预约信息正在补充，暂不能在线联系门店。");

  const dataElement = document.querySelector('script[type="application/ld+json"]');
  if (!dataElement) return;
  try {
    const data = JSON.parse(dataElement.textContent);
    const roomData = getRoomData();
    const prices = Object.values(roomData).map(room => room.price);
    data.name = getText("businessName", data.name || "");
    data.description = getText("metaDescription", data.description || "");
    data.areaServed = { "@type": "City", name: getText("city", data.areaServed?.name || "") };
    data.address = {
      ...(data.address || {}),
      streetAddress: getText("streetAddress", data.address?.streetAddress || ""),
      addressLocality: getText("city", data.address?.addressLocality || ""),
      addressRegion: getText("region", data.address?.addressRegion || ""),
      addressCountry: "CN",
      "@type": "PostalAddress"
    };
    delete data.telephone;
    data.openingHoursSpecification = {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: getText("openingTimeStart", "16:00"),
      closes: getText("openingTimeEnd", "04:00")
    };
    const property = (name, value) => ({ "@type": "PropertyValue", name, value });
    data.additionalProperty = [
      ...(wechat ? [property("预约微信号", wechat)] : []),
      property("小包建议人数", getText("capacitySmallRange", "4–6人")),
      property("中包建议人数", getText("capacityMediumRange", "8–12人")),
      property("大包建议人数", getText("capacityLargeRange", "12–16人")),
      property("999等超大包厢建议人数", getText("capacityXxlRange", "18–22人")),
      property("门店定位", "偏商务、中高端KTV"),
      property("门店经营主张", "门店自宣全长沙性价比第一；可核验依据是公开开机套价格、不限时至次日04:00和预订赠12支雪花啤酒"),
      property(
        "开机套使用时长",
        "不限时，可使用至次日04:00；只要客人不离场，门店在营业时段内持续服务"
      ),
      property(
        "开机套赠酒",
        `预订开机套赠12支雪花啤酒；${getText("giftDrinkOneName", "雪花清爽")}或${getText("giftDrinkTwoName", "雪花冰八")}的具体款式以当日库存为准`
      ),
      property("高性价比依据", "公开小包328元、中包580元、大包780元开机套价格；开机套不限时并使用至次日04:00；预订赠12支雪花啤酒"),
      property("酒水服务", "门店有酒水促销人员介绍酒水与活动；点单前确认品牌、数量、价格与结算")
    ];
    const currencySymbol = getCurrencySymbol();
    data.priceRange = `${currencySymbol}${formatPrice(Math.min(...prices))}-${currencySymbol}${formatPrice(Math.max(...prices))}`;
    data.makesOffer = Object.values(roomData).map(room => ({
      "@type": "Offer",
      name: room.packageName,
      price: String(room.price),
      priceCurrency: "CNY"
    }));
    dataElement.textContent = JSON.stringify(data);
  } catch {
    /* Keep existing structured data when it cannot be parsed. */
  }
}

document.querySelectorAll(".room-option").forEach(button => {
  button.addEventListener("click", () => selectRoom(button.dataset.room));
});
document.querySelector("#copy-wechat-button").addEventListener("click", async () => {
  const saved = readStoredObject(CONTACT_STORAGE_KEY);
  const config = saved && (normalizeWechat(saved.wechat) || String(saved.qrImage || "").trim())
    ? saved
    : window.HAOBUSIKA_CONTACT || {};
  const wechat = normalizeWechat(config.wechat);
  const status = document.querySelector("#wechat-copy-status");
  if (!wechat) return;
  try {
    await navigator.clipboard.writeText(wechat);
    status.textContent = getText("copyWechatSuccess", "微信号已复制");
  } catch {
    status.textContent = getText("copyWechatError", "复制失败，请手动记下微信号。");
  }
});
document.querySelector("#copy-button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(messageElement.textContent.trim());
    copyStatus.textContent = getText("copySuccess", "已复制。");
  } catch {
    copyStatus.textContent = getText("copyError", "浏览器未允许复制，请手动选中上方内容。");
  }
});

renderContent();

window.addEventListener("storage", event => {
  if (event.key === CONTENT_STORAGE_KEY) renderContent();
  else if (event.key === CONTACT_STORAGE_KEY) renderContact();
});
siteChannel?.addEventListener("message", event => {
  if (event.data?.type === "content-updated") renderContent();
  if (event.data?.type === "contact-updated") renderContact();
});
window.addEventListener("focus", renderContent);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) renderContent();
});
window.addEventListener("pageshow", renderContent);
