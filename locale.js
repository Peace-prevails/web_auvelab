const locale = (() => {
  const url = new URL(window.location.href);
  let chinese = url.searchParams.get("lang") === "zh";
  const switchLink = document.querySelector("[data-language-switch]");
  const bindings = [];

  for (const [translation, attribute] of [
    ["data-zh", null],
    ["data-zh-label", "aria-label"],
    ["data-zh-alt", "alt"],
    ["data-zh-content", "content"]
  ]) {
    for (const element of document.querySelectorAll(`[${translation}]`)) {
      bindings.push({
        element,
        attribute,
        english: attribute ? element.getAttribute(attribute) : element.textContent,
        chinese: element.getAttribute(translation)
      });
    }
  }

  function render() {
    document.documentElement.lang = chinese ? "zh-CN" : "en";

    for (const binding of bindings) {
      const value = chinese ? binding.chinese : binding.english;
      if (binding.attribute) binding.element.setAttribute(binding.attribute, value);
      else binding.element.textContent = value;
    }

    for (const link of document.querySelectorAll("[data-language-page]")) {
      const [path, fragment] = link.getAttribute("data-language-page").split("#");
      const separator = path.includes("?") ? "&" : "?";
      link.href = path + (chinese ? separator + "lang=zh" : "") + (fragment ? "#" + fragment : "");
    }

    switchLink.href = chinese ? "?" : "?lang=zh";
    switchLink.lang = chinese ? "en" : "zh-CN";
    switchLink.hreflang = switchLink.lang;
    switchLink.textContent = chinese ? "EN" : "中文";
    switchLink.setAttribute("aria-label", chinese ? "Switch to English" : "切换到中文");
  }

  switchLink.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    chinese = !chinese;
    if (chinese) url.searchParams.set("lang", "zh");
    else url.searchParams.delete("lang");

    // A directly opened local HTML file can still switch when history is unavailable.
    try {
      window.history.replaceState(null, "", url);
    } catch (error) {
      if (error.name !== "SecurityError") throw error;
    }

    render();
    document.dispatchEvent(new Event("localechange"));
  });

  render();
  return (english, translated) => chinese ? translated : english;
})();
