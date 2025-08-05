"use strict";
(self["webpackChunkcrystal_sport_web_app"] = self["webpackChunkcrystal_sport_web_app"] || []).push([["assets_js_booking_booking_js"],{

/***/ "./assets/js/booking/booking.js":
/*!**************************************!*\
  !*** ./assets/js/booking/booking.js ***!
  \**************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/startOfDay.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/addDays.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/format.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/isSameDay.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/addMonths.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/startOfWeek.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/startOfMonth.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/endOfWeek.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/endOfMonth.js");
/* harmony import */ var date_fns_locale__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! date-fns/locale */ "./node_modules/date-fns/locale/th.js");
/* harmony import */ var date_fns_locale__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! date-fns/locale */ "./node_modules/date-fns/locale/en-US.js");
/* harmony import */ var _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/networkapi.js */ "./assets/js/api/networkapi.js");
/* harmony import */ var _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/networkservice.js */ "./assets/js/api/networkservice.js");
/* harmony import */ var _util_storage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../util/storage.js */ "./assets/js/util/storage.js");
/* harmony import */ var _util_router_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/router.js */ "./assets/js/util/router.js");
/* harmony import */ var _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../util/cookie.js */ "./assets/js/util/cookie.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }








// Locale & State
var localeMap = {
  th: date_fns_locale__WEBPACK_IMPORTED_MODULE_5__.th,
  en: date_fns_locale__WEBPACK_IMPORTED_MODULE_6__.enUS
};
var currentDate = new Date();
var selectedDates = [];
var selectedCourt = [];
var selectedTime = [];
var selectedLocation;
var courtCon;
var timeCon;
var locationCon;
var currentLang = 'en';
var mode = 'month';
var yearBase = currentDate.getFullYear();

// DOM Elements
var calendarBody = document.getElementById('calendarBody');
var monthYear = document.getElementById('monthYear');
var locationBody = document.getElementById('locationBody');
var timeBody = document.getElementById('timeBody');
var courtBody = document.getElementById('courtBody');

// New logic: generate a list of allowed dates (14 days from today)
var today = (0,date_fns__WEBPACK_IMPORTED_MODULE_7__.startOfDay)(new Date());
var allowedDates = Array.from({
  length: 14
}, function (_, i) {
  return (0,date_fns__WEBPACK_IMPORTED_MODULE_8__.addDays)(today, i);
}).map(date_fns__WEBPACK_IMPORTED_MODULE_7__.startOfDay);
function render() {
  console.log('rendering');
  mode === 'month' ? renderMonth() : renderYear();
}
function formatSelectedDates() {
  if (selectedDates.length === 0) return '';
  var sorted = [].concat(selectedDates).sort(function (a, b) {
    return a - b;
  });
  var groupedByMonth = {};
  sorted.forEach(function (date) {
    var key = (0,date_fns__WEBPACK_IMPORTED_MODULE_9__.format)(date, 'MMM', {
      locale: localeMap[currentLang]
    });
    if (!groupedByMonth[key]) groupedByMonth[key] = [];
    groupedByMonth[key].push((0,date_fns__WEBPACK_IMPORTED_MODULE_9__.format)(date, 'd'));
  });
  return Object.entries(groupedByMonth).map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      month = _ref2[0],
      days = _ref2[1];
    return "".concat(days.join(', '), " ").concat(month);
  }).join(' | ');
}
function attachCalendarEvent() {
  var _document$querySelect;
  console.log('attachCalendarEvent');
  var calendarBody = document.getElementById('calendarBody');
  var selectDate = document.querySelector('.select-date');
  var valDate = selectDate.querySelector('.button');
  calendarBody.addEventListener('click', function (e) {
    e.stopPropagation();
    var cell = e.target.closest('td') || e.target.closest('.year-cell');
    if (!cell) return;
    if (mode === 'month') {
      var dateStr = cell.getAttribute('data-date');
      if (!dateStr) return;
      var date = (0,date_fns__WEBPACK_IMPORTED_MODULE_7__.startOfDay)(new Date(dateStr));
      var isInRange = allowedDates.some(function (d) {
        return (0,date_fns__WEBPACK_IMPORTED_MODULE_10__.isSameDay)(d, date);
      });
      if (!isInRange) return;
      var index = selectedDates.findIndex(function (d) {
        return (0,date_fns__WEBPACK_IMPORTED_MODULE_10__.isSameDay)(d, date);
      });
      if (index > -1) {
        selectedDates.splice(index, 1);
        console.log('Deselected:', date);
      } else {
        selectedDates.push(date);
        console.log('Selected:', date);
      }
      console.log('Selected Dates:', selectedDates);
      valDate.innerHTML = formatSelectedDates();
      valDate.setAttribute('data-selected', JSON.stringify(selectedDates));
      valDate.style.background = 'none';
      valDate.style.width = 'calc(36 * var(--perwidth) + 0%)';
      valDate.style.aspectRatio = '4';
      setTimeout(function () {
        renderMonth();
      }, 0);
    } else {
      var selectedYear = parseInt(cell.dataset.year, 10);
      currentDate = new Date(selectedYear, currentDate.getMonth(), 1);
      mode = 'month';
      render();
    }
  });
  (_document$querySelect = document.querySelector('.calendar-container')) === null || _document$querySelect === void 0 || _document$querySelect.addEventListener('click', function (e) {
    e.stopPropagation();
  });

  // Calendar Controls
  document.getElementById('prevMonth').onclick = function () {
    mode === 'month' ? currentDate = (0,date_fns__WEBPACK_IMPORTED_MODULE_11__.addMonths)(currentDate, -1) : yearBase -= 12;
    render();
  };
  document.getElementById('nextMonth').onclick = function () {
    mode === 'month' ? currentDate = (0,date_fns__WEBPACK_IMPORTED_MODULE_11__.addMonths)(currentDate, 1) : yearBase += 12;
    render();
  };
  monthYear.onclick = function () {
    if (mode === 'month') {
      mode = 'year';
      yearBase = currentDate.getFullYear() - currentDate.getFullYear() % 12;
      render();
    } else {
      mode = 'month';
      render();
    }
  };
}
function renderLocation() {
  //   if (!locationCon || locationCon.length < 5) {
  //     // Duplicate mock data to test pagination
  //     const template = locationCon[0] ?? {
  //       bgImage: 'https://via.placeholder.com/300x200',
  //       logo: 'https://via.placeholder.com/80',
  //       name: 'Mock Location',
  //       address: '@ Mock Address',
  //     }

  //     locationCon = Array.from({ length: 8 }, (_, i) => ({
  //       ...template,
  //       name: `Mock Location ${i + 1}`,
  //     }))
  //   }

  var locationBody = document.getElementById('locationBody');
  var dotContainer = document.createElement('div');
  dotContainer.className = 'location-dot-container';
  var locationsPerPage = 4;
  var totalPages = Math.ceil(locationCon.length / locationsPerPage);
  var wrapper = document.createElement('div');
  wrapper.className = 'location-slider-wrapper';
  wrapper.style.display = 'flex';
  wrapper.style.width = "".concat(100 * totalPages, "%");
  wrapper.style.transition = 'transform 0.3s ease-in-out';
  wrapper.style.willChange = 'transform';
  var currentPage = 0;
  var _loop = function _loop(i) {
    var page = document.createElement('div');
    page.className = 'location-page';
    page.style.width = '100%';
    page.style.flexShrink = '0';
    var start = i * locationsPerPage;
    var end = start + locationsPerPage;
    var pageData = locationCon.slice(start, end);
    page.innerHTML = pageData.map(function (loCon, idx) {
      var _loCon$address;
      return "\n            <div class=\"location-box\" data-index=\"".concat(i * locationsPerPage + idx, "\">\n            <div class=\"location-img\"><img src=\"").concat(loCon.bgImage, "\"/></div>\n            <div class=\"location-icon\"><img src=\"").concat(loCon.logo, "\"/></div>\n            <div class=\"location-text location-name\">").concat(loCon.name, "</div>\n            <div class=\"location-text\">").concat((_loCon$address = loCon.address) !== null && _loCon$address !== void 0 ? _loCon$address : ' ', "</div>\n            </div>");
    }).join('');
    wrapper.appendChild(page);
    var dot = document.createElement('span');
    dot.className = 'dot';
    if (i === 0) dot.classList.add('active');
    dot.dataset.page = i;
    dot.addEventListener('click', function () {
      return setActivePage(i);
    });
    dotContainer.appendChild(dot);
  };
  for (var i = 0; i < totalPages; i++) {
    _loop(i);
  }
  locationBody.innerHTML = '';
  locationBody.appendChild(wrapper);
  locationBody.appendChild(dotContainer);
  function setActivePage(index) {
    currentPage = index;
    var offset = -index * 100;
    wrapper.style.transform = "translateX(".concat(offset, "%)");
    document.querySelectorAll('.dot').forEach(function (el, i) {
      el.classList.toggle('active', i === index);
    });
  }

  // 🖐️ รองรับ swipe / drag
  var startX = 0;
  var isDown = false;
  wrapper.addEventListener('touchstart', function (e) {
    startX = e.touches[0].clientX;
  });
  wrapper.addEventListener('touchend', function (e) {
    var endX = e.changedTouches[0].clientX;
    handleSwipe(endX - startX);
  });
  wrapper.addEventListener('mousedown', function (e) {
    isDown = true;
    startX = e.clientX;
  });
  wrapper.addEventListener('mouseup', function (e) {
    if (!isDown) return;
    isDown = false;
    var endX = e.clientX;
    handleSwipe(endX - startX);
  });
  function handleSwipe(deltaX) {
    var threshold = 50;
    if (deltaX < -threshold && currentPage < totalPages - 1) {
      setActivePage(currentPage + 1);
    } else if (deltaX > threshold && currentPage > 0) {
      setActivePage(currentPage - 1);
    }
  }
  document.getElementById('locationBody').addEventListener('click', function (e) {
    var _locationCon;
    var box = e.target.closest('.location-box');
    if (!box) return;
    var index = box.dataset.index;
    if (index !== undefined && (_locationCon = locationCon) !== null && _locationCon !== void 0 && _locationCon[index]) {
      var _document$querySelect2;
      selectedLocation = locationCon[parseInt(index)];
      console.log('Selected Location:', selectedLocation);

      // ✅ แสดงผลใน select-location UI
      var selectLocation = document.querySelector('.select-location');
      selectLocation.innerHTML = "\n      <div><span class=\"location-icon\"></span> ".concat(selectedLocation.name, "</div>\n    ");
      changelocation();
      // ✅ ปิด location UI กลับหน้าหลัก
      (_document$querySelect2 = document.querySelector('.location-container')) === null || _document$querySelect2 === void 0 || _document$querySelect2.classList.remove('show');
    }
  });
}
function renderTime() {
  console.log('renderTime');
  var timeBody = document.getElementById('timeBody');
  var html = timeCon.map(function (time, idx) {
    return "<div class=\"time-text\" data-id=\"".concat(time.id, "\" data-index=\"").concat(idx, "\">").concat(time.name, "</div>");
  }).join('');
  timeBody.innerHTML = "".concat(html, "\n    <div class=\"time-btn\">Add</div>");
  document.querySelector('.time-btn').addEventListener('click', function (e) {
    var calendarContainer = document.querySelector('.calendar-container');
    var locationContainer = document.querySelector('.location-container');
    var timeContainer = document.querySelector('.time-container');
    var courtContainer = document.querySelector('.court-container');
    calendarContainer.classList.remove('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.remove('show');
    calendarContainer.classList.remove('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.remove('show');
  });
  document.getElementById('timeBody').addEventListener('click', function (e) {
    var timeText = e.target.closest('.time-text');
    if (!timeText) return;
    console.log(timeText);
    var index = parseInt(timeText.dataset.index);
    var id = timeText.dataset.id;
    var timeObj = timeCon[index];

    // toggle logic
    var foundIdx = selectedTime.findIndex(function (t) {
      return t.id == id;
    });
    if (foundIdx > -1) {
      selectedTime.splice(foundIdx, 1);
      timeText.classList.remove('select');
    } else {
      selectedTime.push(timeObj);
      timeText.classList.add('select');
    }
    selectedTime.sort(function (a, b) {
      return a.id - b.id;
    });

    // update UI
    var selectTime = document.querySelector('.select-time');
    var valTime = selectTime.querySelector('.button');
    valTime.innerHTML = selectedTime.map(function (t) {
      return t.name.replace(/\:00/g, '').replace('-', '–');
    }).join(', ');
    valTime.style.background = 'none';
    valTime.style.width = 'calc(36 * var(--perwidth) + 0%)';
    valTime.style.aspectRatio = '4';
  });
}
function renderCourt() {
  var courtBody = document.getElementById('courtBody');
  console.log(selectedLocation.locId);
  var html = courtCon.map(function (court, idx) {
    return "<div class=\"court-box ".concat(selectedLocation.locId === 'C1' ? 'crystal-sport' : 'default', "\" data-id=\"").concat(court.courtId, "\" data-index=\"").concat(idx, "\">\n            <div class=\"bg\"></div>\n            <div class=\"court-text\">").concat(court.name, "</div>\n        </div>");
  }).join('');
  courtBody.innerHTML = "".concat(html, "\n    <div class=\"court-btn\">Add</div>");
  document.querySelector('.court-btn').addEventListener('click', function (e) {
    var calendarContainer = document.querySelector('.calendar-container');
    var locationContainer = document.querySelector('.location-container');
    var timeContainer = document.querySelector('.time-container');
    var courtContainer = document.querySelector('.court-container');
    calendarContainer.classList.remove('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.remove('show');
    calendarContainer.classList.remove('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.remove('show');
  });

  // Occupation & Channel Selection
  document.getElementById('courtBody').addEventListener('click', function (e) {
    var courtBox = e.target.closest('.court-box');
    if (!courtBox) return;
    console.log(courtBox);
    var index = parseInt(courtBox.dataset.index);
    var id = courtBox.dataset.id;
    var courtObj = courtCon[index];

    // toggle logic
    var foundIdx = selectedCourt.findIndex(function (t) {
      return t.courtId == id;
    });
    if (foundIdx > -1) {
      selectedCourt.splice(foundIdx, 1);
      courtBox.classList.remove('select');
    } else {
      selectedCourt.push(courtObj);
      courtBox.classList.add('select');
    }
    selectedCourt.sort(function (a, b) {
      return a.sort - b.sort;
    });
    var selectCourt = document.querySelector('.select-court');
    var valCourt = selectCourt.querySelector('.button');
    valCourt.innerHTML = selectedCourt.map(function (t) {
      return t.name;
    }).join(', ');
    valCourt.style.background = 'none';
    valCourt.style.width = 'calc(36 * var(--perwidth) + 0%)';
    valCourt.style.aspectRatio = '4';
  });
}
function renderMonth() {
  var calendarBody = document.getElementById('calendarBody');
  var monthYear = document.getElementById('monthYear');
  var locale = localeMap[currentLang];
  monthYear.innerText = (0,date_fns__WEBPACK_IMPORTED_MODULE_9__.format)(currentDate, 'MMMM yyyy', {
    locale: locale
  });
  var start = (0,date_fns__WEBPACK_IMPORTED_MODULE_12__.startOfWeek)((0,date_fns__WEBPACK_IMPORTED_MODULE_13__.startOfMonth)(currentDate), {
    weekStartsOn: 1
  });
  var end = (0,date_fns__WEBPACK_IMPORTED_MODULE_14__.endOfWeek)((0,date_fns__WEBPACK_IMPORTED_MODULE_15__.endOfMonth)(currentDate), {
    weekStartsOn: 1
  });
  var day = start;
  var rows = [];
  while (day <= end) {
    var cells = Array.from({
      length: 7
    }, function () {
      var dayToCheck = (0,date_fns__WEBPACK_IMPORTED_MODULE_7__.startOfDay)(day);
      var isCurrentMonth = dayToCheck.getMonth() === currentDate.getMonth();
      var outOfRange = !allowedDates.some(function (d) {
        return (0,date_fns__WEBPACK_IMPORTED_MODULE_10__.isSameDay)(d, dayToCheck);
      }) || !isCurrentMonth;
      var isSelected = selectedDates.some(function (d) {
        return (0,date_fns__WEBPACK_IMPORTED_MODULE_10__.isSameDay)(d, dayToCheck);
      });
      var cell = "<td \n        class=\"".concat(outOfRange ? 'out' : '', " ").concat(isSelected ? 'select' : '', "\" \n        data-date=\"").concat(dayToCheck.toISOString(), "\"\n      >").concat(dayToCheck.getDate(), "</td>");
      day = (0,date_fns__WEBPACK_IMPORTED_MODULE_8__.addDays)(day, 1);
      return cell;
    });
    rows.push("<tr>".concat(cells.join(''), "</tr>"));
  }
  var localeDays = Array.from({
    length: 7
  }, function (_, i) {
    return (0,date_fns__WEBPACK_IMPORTED_MODULE_9__.format)((0,date_fns__WEBPACK_IMPORTED_MODULE_8__.addDays)((0,date_fns__WEBPACK_IMPORTED_MODULE_12__.startOfWeek)(new Date(), {
      weekStartsOn: 1
    }), i), 'EEE', {
      locale: locale
    });
  });
  calendarBody.innerHTML = "\n    <table class=\"calendar-table\">\n      <thead><tr class=\"calendar-table-header\">".concat(localeDays.map(function (d) {
    return "<th>".concat(d, "</th>");
  }).join(''), "</tr></thead>\n      <tbody>").concat(rows.join(''), "</tbody>\n    </table>\n    <div class=\"calendar-btn\">Add</div>");
  document.querySelector('.calendar-btn').addEventListener('click', function (e) {
    var calendarContainer = document.querySelector('.calendar-container');
    var locationContainer = document.querySelector('.location-container');
    var timeContainer = document.querySelector('.time-container');
    var courtContainer = document.querySelector('.court-container');
    calendarContainer.classList.remove('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.remove('show');
  });
}
function renderYear() {
  var startYear = yearBase;
  var endYear = startYear + 11;
  monthYear.innerText = "".concat(startYear, " \u2013 ").concat(endYear);
  var html = Array.from({
    length: 12
  }, function (_, i) {
    var y = startYear + i;
    var cls = [y === currentDate.getFullYear() ? 'active' : '', y === new Date().getFullYear() ? 'current-year' : ''].join(' ');
    return "<div class=\"year-cell ".concat(cls, "\" data-year=\"").concat(y, "\">").concat(y, "</div>");
  }).join('');
  calendarBody.innerHTML = "<div class=\"year-grid\">".concat(html, "</div>");
}
function initBooking() {
  var backBtn = document.querySelector('.appbar-back');
  backBtn.addEventListener('click', pushToHome);
  var calendarContainer = document.querySelector('.calendar-container');
  var locationContainer = document.querySelector('.location-container');
  var timeContainer = document.querySelector('.time-container');
  var courtContainer = document.querySelector('.court-container');
  var selectLocation = document.querySelector('.select-location');
  var selectDate = document.querySelector('.select-date');
  var selectTime = document.querySelector('.select-time');
  var selectCourt = document.querySelector('.select-court');
  var valDate = selectDate.querySelector('.button');
  var valTime = selectTime.querySelector('.button');
  var valCourt = selectCourt.querySelector('.button');
  if (_util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.currentLocation.locId != null && _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.currentLocation.locId != '') {
    selectLocation.innerHTML = "<div><span class=\"location-icon\"></span>  ".concat(_util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.currentLocation.name, "</div>");
  }
  selectLocation.addEventListener('click', function () {
    calendarContainer.classList.remove('show');
    locationContainer.classList.add('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.remove('show');
  });
  selectDate.addEventListener('click', function () {
    calendarContainer.classList.add('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.remove('show');
  });
  selectTime.addEventListener('click', function () {
    calendarContainer.classList.remove('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.add('show');
    courtContainer.classList.remove('show');
  });
  selectCourt.addEventListener('click', function () {
    calendarContainer.classList.remove('show');
    locationContainer.classList.remove('show');
    timeContainer.classList.remove('show');
    courtContainer.classList.add('show');
  });
  document.addEventListener('click', function (e) {
    var isClickInside = selectLocation.contains(e.target) || selectDate.contains(e.target) || selectTime.contains(e.target) || selectCourt.contains(e.target) || calendarContainer.contains(e.target) || locationContainer.contains(e.target) || timeContainer.contains(e.target) || courtContainer.contains(e.target);
    if (!isClickInside) {
      if (selectedLocation !== '' && selectedLocation !== null) selectLocation.innerHTML = "\n      <div><span class=\"location-icon\"></span> ".concat(selectedLocation.name, "</div>");
      if (selectedDates.length !== 0 && selectedDates !== null) valDate.innerHTML = formatSelectedDates();
      if (selectedTime !== '' && selectedTime !== null) valTime.innerHTML = selectedTime.map(function (t) {
        return t.name.replace(/\:00/g, '').replace('-', '–');
      }).join(', ');
      if (selectedCourt !== '' && selectedCourt !== null) valCourt.innerHTML = selectedCourt.map(function (t) {
        return t.name;
      }).join(', ');
      calendarContainer.classList.remove('show');
      locationContainer.classList.remove('show');
      timeContainer.classList.remove('show');
      courtContainer.classList.remove('show');
    }
  });
}
function loadProfile() {
  return _loadProfile.apply(this, arguments);
}
function _loadProfile() {
  _loadProfile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
    var accessToken, service, response;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context2.prev = 2;
          _context2.next = 5;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].profile,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 5:
          response = _context2.sent;
          console.log('Response:', response);
          _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].setProfile({
            birthday: response.birthday,
            channel: response.channel,
            currentLocation: response.currentLocation,
            email: response.email,
            gender: response.gender,
            lineId: response.lineId,
            lineuuid: response.lineuuid,
            maxBookdate: response.maxBookdate,
            memberId: response.memberId,
            memberNo: response.memberNo,
            memberTypeId: response.memberTypeId,
            mobile: response.mobile,
            name: response.name,
            nickName: response.nickName,
            occupations: response.occupations,
            role: response.role,
            surname: response.surname,
            topupDays: response.topupDays,
            totalbooking: response.totalbooking,
            totalcoach: response.totalcoach,
            totalcourse: response.totalcourse,
            totalcourt: response.totalcourt,
            walletBalance: response.walletBalance,
            zipcode: response.zipcode
          });
          loadStaticVal();
          _context2.next = 15;
          break;
        case 11:
          _context2.prev = 11;
          _context2.t0 = _context2["catch"](2);
          console.error('Login failed:', _context2.t0);
          (0,_util_router_js__WEBPACK_IMPORTED_MODULE_3__.push)({
            route: '/login'
          });
        case 15:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[2, 11]]);
  }));
  return _loadProfile.apply(this, arguments);
}
function loadStaticVal() {
  return _loadStaticVal.apply(this, arguments);
}
function _loadStaticVal() {
  _loadStaticVal = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
    var accessToken, service, response, selectedLo, _response, param, _response2;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context3.prev = 2;
          _context3.next = 5;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].getLocation,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 5:
          response = _context3.sent;
          console.log('Response:', response);
          locationCon = response;
          if (locationCon && Array.isArray(locationCon)) {
            selectedLo = locationCon.find(function (lo) {
              return lo.locId === _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.currentLocation.locId;
            });
            console.log(selectedLo);
            selectedLocation = selectedLo;
            renderLocation();
          }
          _context3.next = 15;
          break;
        case 11:
          _context3.prev = 11;
          _context3.t0 = _context3["catch"](2);
          console.error('Login failed:', _context3.t0);
          pushToLogin();
        case 15:
          _context3.prev = 15;
          _context3.next = 18;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].getTime,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 18:
          _response = _context3.sent;
          console.log('Response:', _response);
          setTimeout(function () {
            timeCon = _response;
            renderTime();
            initBooking();
          }, 0);
          _context3.next = 27;
          break;
        case 23:
          _context3.prev = 23;
          _context3.t1 = _context3["catch"](15);
          console.error('Login failed:', _context3.t1);
          pushToLogin();
        case 27:
          _context3.prev = 27;
          if (_util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.currentLocation.locId != null && _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.currentLocation.locId != '') {
            param = _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].queryStringFromJson({
              locId: _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.currentLocation.locId
            });
          }
          _context3.next = 31;
          return service.getMethod({
            api: param != '' && param != null ? _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].getCourt + param : _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].getCourt,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 31:
          _response2 = _context3.sent;
          console.log('Response:', _response2);
          setTimeout(function () {
            courtCon = _response2;
            renderCourt();
          }, 0);
          _context3.next = 40;
          break;
        case 36:
          _context3.prev = 36;
          _context3.t2 = _context3["catch"](27);
          console.error('Login failed:', _context3.t2);
          pushToLogin();
        case 40:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[2, 11], [15, 23], [27, 36]]);
  }));
  return _loadStaticVal.apply(this, arguments);
}
function clearAllEventListeners() {
  // ล้าง location
  var location = document.getElementById('locationBody');
  location === null || location === void 0 || location.replaceWith(location.cloneNode(true));

  // ล้าง time
  var time = document.getElementById('timeBody');
  time === null || time === void 0 || time.replaceWith(time.cloneNode(true));

  // ล้าง court
  var court = document.getElementById('courtBody');
  court === null || court === void 0 || court.replaceWith(court.cloneNode(true));
}
function changelocation() {
  return _changelocation.apply(this, arguments);
}
function _changelocation() {
  _changelocation = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
    var accessToken, service, param, response;
    return _regeneratorRuntime().wrap(function _callee5$(_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          clearAllEventListeners();
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context5.prev = 3;
          param = _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].queryStringFromJson({
            locId: selectedLocation.locId
          });
          _context5.next = 7;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].changelocation + param,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 7:
          response = _context5.sent;
          console.log('Response:', response);
          setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
            return _regeneratorRuntime().wrap(function _callee4$(_context4) {
              while (1) switch (_context4.prev = _context4.next) {
                case 0:
                  loadProfile();
                case 1:
                case "end":
                  return _context4.stop();
              }
            }, _callee4);
          })), 0);
          _context5.next = 15;
          break;
        case 12:
          _context5.prev = 12;
          _context5.t0 = _context5["catch"](3);
          console.error('Login failed:', _context5.t0);
          // pushToLogin()
        case 15:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[3, 12]]);
  }));
  return _changelocation.apply(this, arguments);
}
function loadStaticBookingValue() {
  return _loadStaticBookingValue.apply(this, arguments);
}
function _loadStaticBookingValue() {
  _loadStaticBookingValue = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
    return _regeneratorRuntime().wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          render();
          attachCalendarEvent();
          loadProfile();
        case 3:
        case "end":
          return _context6.stop();
      }
    }, _callee6);
  }));
  return _loadStaticBookingValue.apply(this, arguments);
}
function pushToHome() {
  window.scrollTo(0, 0);
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_3__.push)({
    route: '/'
  });
}
function pushToLogin() {
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_3__.push)({
    route: '/login'
  });
}
window.addEventListener('DOMContentLoaded', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
  return _regeneratorRuntime().wrap(function _callee$(_context) {
    while (1) switch (_context.prev = _context.next) {
      case 0:
        console.log(locationBody);
        //   await loadStaticBookingValue()
        //   render()
        //   attachCalendarEvent()
      case 1:
      case "end":
        return _context.stop();
    }
  }, _callee);
})));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadStaticBookingValue);

/***/ })

}]);
//# sourceMappingURL=assets_js_booking_booking_js.bundle.js.map