// Google Ads ölçümü: WhatsApp ve telefon tıklamalarını dönüşüm olarak sayar.
// Etiket kimliği ve dönüşüm etiketleri Google Ads > Hedefler > Dönüşümler'den.
(function () {
  var AW = "AW-18623573328";
  var SEND_TO = {
    whatsapp: AW + "/09MWCK-mlcgdENDatLBF",
    phone: AW + "/ZAxOCLKmlcgdENDatLBF",
  };

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", AW);

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + AW;
  document.head.appendChild(s);

  // main.js'teki teklif sihirbazı WhatsApp'ı window.open ile açtığı için bunu çağırır
  window.bsConversion = function (kind) {
    if (SEND_TO[kind]) gtag("event", "conversion", { send_to: SEND_TO[kind], transport_type: "beacon" });
  };

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("wa.me/") !== -1 || href.indexOf("api.whatsapp.com") !== -1) window.bsConversion("whatsapp");
    else if (href.indexOf("tel:") === 0) window.bsConversion("phone");
  }, true);
})();
