const locale = (() => {
  const url = new URL(window.location.href);
  const chinese = document.documentElement.lang === "zh-CN";
  const link = document.querySelector("[data-language-switch]");
  const alternate = new URL(link.href);
  alternate.search = url.search;
  alternate.searchParams.delete("lang");
  alternate.hash = url.hash;
  link.href = alternate.href;
  if (!chinese && url.searchParams.get("lang") === "zh") {
    window.location.replace(alternate.href);
  }
  return (english, translated) => chinese ? translated : english;
})();
