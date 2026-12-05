const guideContact = window.HAOBUSIKA_CONTACT && typeof window.HAOBUSIKA_CONTACT === "object"
  ? window.HAOBUSIKA_CONTACT
  : {};
document.documentElement.dataset.guideScript = "ready";

function normalizeGuideWechat(value) {
  const wechat = String(value || "").trim().replace(/^(weixin|wechat|微信)\s*[:：]\s*/i, "");
  return /^[A-Za-z][A-Za-z0-9_-]{5,19}$/.test(wechat) ? wechat : "";
}

const guideWechat = normalizeGuideWechat(guideContact.wechat);
document.querySelectorAll("[data-guide-wechat]").forEach(element => {
  element.textContent = guideWechat || "微信号待设置";
});

document.querySelectorAll("[data-guide-copy-wechat]").forEach(button => {
  const status = button.closest(".guide-cta")?.querySelector(".guide-copy-status") || null;
  button.addEventListener("click", async () => {
    if (!guideWechat) {
      if (status) status.textContent = "微信号暂未配置，请稍后重试。";
      return;
    }
    try {
      await navigator.clipboard.writeText(guideWechat);
      if (status) status.textContent = "微信号已复制。";
    } catch {
      if (status) status.textContent = `复制失败，请手动记下：${guideWechat}`;
    }
  });
});

document.querySelectorAll("[data-guide-copy-booking]").forEach(button => {
  const status = button.closest(".guide-cta")?.querySelector(".guide-copy-status") || null;
  const message = button.dataset.guideCopyBooking;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message);
      if (status) status.textContent = "预约问题已复制，发送给门店即可。";
    } catch {
      if (status) status.textContent = "浏览器未允许复制，请手动选中页面中的预约清单。";
    }
  });
});
