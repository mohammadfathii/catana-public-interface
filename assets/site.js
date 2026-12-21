(() => {
  const switcher = document.getElementById("languageSwitch");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  if (!switcher) return;
  let language = "en";
  const applyLanguage = (next) => {
    language = next;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-fa]").forEach((element) => {
      const value = element.dataset[language];
      if (value !== undefined) element.innerHTML = value;
    });
    switcher.textContent = language === "en" ? "فارسی" : "English";
    switcher.setAttribute("aria-label", language === "en" ? "Switch to Persian" : "Switch to English");
    document.title = language === "en" ? "Catana — Connected commerce" : "کاتانا — تجارت یکپارچه";
  };
  switcher.addEventListener("click", () => applyLanguage(language === "en" ? "fa" : "en"));
})();