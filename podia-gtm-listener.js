/* Podia listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnPodiaBasic) return;                // tag added twice: run once
  window.__mdnPodiaBasic = true;
  window.dataLayer = window.dataLayer || [];

  var DONE_KEY = 'mdn_podia_basic_orders';           // orders already pushed in this tab

  function str(v) { return (v === null || v === undefined) ? '' : String(v); }
  function isDone(id) {
    try { return !!JSON.parse(sessionStorage.getItem(DONE_KEY) || '{}')[id]; } catch (e) { return false; }
  }
  function markDone(id) {
    try {
      var d = JSON.parse(sessionStorage.getItem(DONE_KEY) || '{}');
      d[id] = 1;
      sessionStorage.setItem(DONE_KEY, JSON.stringify(d));
    } catch (e) {}
  }

  function pushPurchase(orderId) {
    var conv = (window.Podia && window.Podia.Conversion && typeof window.Podia.Conversion === 'object') ? window.Podia.Conversion : null;
    var obj = (conv && conv.object && typeof conv.object === 'object') ? conv.object : {};
    orderId = str(orderId || obj.order_id);
    if (!orderId || isDone(orderId)) return;          // no order or already counted (double-fire guard)
    markDone(orderId);

    window.dataLayer.push({
      event: 'podia_purchase',
      order_id: orderId,
      product_id: str(obj.id),
      product_name: str(obj.name),
      page_path: window.location.pathname
    });
  }

  // 1. Podia's own JavaScript event when a purchase completes
  document.addEventListener('podia:checkout:purchase', function (e) {
    var d = e && e.detail;
    if (!d || typeof d !== 'object' || !d.id) return;  // not a real Podia purchase
    pushPurchase(d.id);
  });

  // 2. Thank-you page: Podia.Conversion is there once per purchase
  pushPurchase('');
})();
