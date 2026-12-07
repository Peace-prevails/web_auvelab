(() => {
  const button = document.getElementById("share-result");
  const status = document.getElementById("share-status");
  if (!button || !status) return;
  button.addEventListener("click", async () => {
    const zh = document.documentElement.lang === "zh-CN";
    const name = document.getElementById("result-title").textContent.trim();
    const url = new URL("https://auvelab.com/mythic-mirror");
    if (zh) url.searchParams.set("lang", "zh");
    url.searchParams.set("utm_source", "result_share");
    url.searchParams.set("utm_medium", "social");
    url.searchParams.set("utm_campaign", "mythic_mirror");
    const text = zh ? `我的希腊神话角色是${name}。做五道题，看看你会遇见谁！` : `My Greek myth counterpart is ${name}. Answer five questions to find yours!`;
    status.textContent = "";
    button.disabled = true;
    try {
      if (navigator.share) {
        await navigator.share({title: zh ? "神话之镜" : "The Mythic Mirror", text, url: url.href});
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(`${text} ${url.href}`);
        status.textContent = zh ? "结果和链接已复制，可以发给朋友了。" : "Result and link copied. Send them to a friend.";
      } else {
        window.prompt(zh ? "复制结果和链接" : "Copy your result and link", `${text} ${url.href}`);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        window.prompt(zh ? "复制结果和链接" : "Copy your result and link", `${text} ${url.href}`);
      }
    } finally {
      button.disabled = false;
    }
  });
})();
