(function () {
  var header = document.querySelector(".site-header");
  if (header) {
    function syncHeaderOffset() {
      var height = Math.ceil(header.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty("--header-h", height + "px");
      }
    }
    syncHeaderOffset();
    window.addEventListener("resize", syncHeaderOffset);
    window.addEventListener("orientationchange", syncHeaderOffset);
    if (window.ResizeObserver) {
      new ResizeObserver(syncHeaderOffset).observe(header);
    }
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {}
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error("copy failed"));
    });
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    var original = btn.textContent;
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy-email") || "";
      copyText(value).then(function () {
        btn.textContent = "Copied";
        btn.setAttribute("aria-live", "polite");
        window.setTimeout(function () {
          btn.textContent = original;
        }, 2000);
      }).catch(function () {
        btn.textContent = "Copy the address above";
        btn.setAttribute("aria-live", "polite");
        window.setTimeout(function () {
          btn.textContent = original;
        }, 2500);
      });
    });
  });
})();
