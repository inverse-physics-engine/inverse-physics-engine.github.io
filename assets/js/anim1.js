(function () {
  "use strict";
  window.IPE_IN_VIEW = function (e) { var r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight; };
})();
