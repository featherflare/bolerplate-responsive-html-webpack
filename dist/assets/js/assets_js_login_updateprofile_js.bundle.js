"use strict";
(self["webpackChunkcrystal_sport_web_app"] = self["webpackChunkcrystal_sport_web_app"] || []).push([["assets_js_login_updateprofile_js"],{

/***/ "./assets/js/login/updateprofile.js":
/*!******************************************!*\
  !*** ./assets/js/login/updateprofile.js ***!
  \******************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/format.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/startOfWeek.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/startOfMonth.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/endOfWeek.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/endOfMonth.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/isSameMonth.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/isSameDay.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/addDays.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/addMonths.js");
/* harmony import */ var date_fns_locale__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! date-fns/locale */ "./node_modules/date-fns/locale/th.js");
/* harmony import */ var date_fns_locale__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! date-fns/locale */ "./node_modules/date-fns/locale/en-US.js");
/* harmony import */ var _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/networkapi.js */ "./assets/js/api/networkapi.js");
/* harmony import */ var _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/networkservice.js */ "./assets/js/api/networkservice.js");
/* harmony import */ var _util_storage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../util/storage.js */ "./assets/js/util/storage.js");
/* harmony import */ var _util_router_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/router.js */ "./assets/js/util/router.js");
/* harmony import */ var _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../util/cookie.js */ "./assets/js/util/cookie.js");
/* harmony import */ var _util_alert_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../util/alert.js */ "./assets/js/util/alert.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }









// Locale & State
var localeMap = {
  th: date_fns_locale__WEBPACK_IMPORTED_MODULE_6__.th,
  en: date_fns_locale__WEBPACK_IMPORTED_MODULE_7__.enUS
};
var currentDate = new Date();
var selectedDate = new Date();
var selectedOccupation = '';
var selectedChannel = '';
var currentLang = 'en';
var mode = 'month';
var yearBase = currentDate.getFullYear();
var registerCon;
function render() {
  mode === 'month' ? renderMonth() : renderYear();
}
function renderChannel() {
  var channelBody = document.getElementById('channel-body'); // ดึงใหม่ทุกครั้ง
  if (!channelBody) return console.error('❌ channelBody not found');
  var html = registerCon.channel.map(function (channel) {
    return "<div class=\"channel-text\">".concat(channel.chanValue, "</div>");
  }).join('');
  channelBody.innerHTML = "<div class=\"channel-divider\"></div>".concat(html);
  console.log('✅ renderChannel called', channelBody);
}
function renderOccupation() {
  var occupationBody = document.getElementById('occupation-body');
  if (!occupationBody) return console.error('❌ channelBody not found');
  var html = registerCon.occupation.map(function (occupation) {
    return "<div class=\"occupation-text\">".concat(occupation.ocptValue, "</div>");
  }).join('');
  occupationBody.innerHTML = "<div class=\"occupation-divider\"></div>".concat(html);
}
function renderMonth() {
  var calendarBody = document.getElementById('calendar-body');
  var monthYear = document.getElementById('monthYear');
  console.log('🎯 calendarBody in renderMonth:', calendarBody);
  if (!calendarBody) return console.error('❌ calendarBody not found');
  if (!monthYear) return console.error('❌ monthYear not found');
  var locale = localeMap[currentLang];
  monthYear.innerText = (0,date_fns__WEBPACK_IMPORTED_MODULE_8__.format)(currentDate, 'MMMM yyyy', {
    locale: locale
  });
  var start = (0,date_fns__WEBPACK_IMPORTED_MODULE_9__.startOfWeek)((0,date_fns__WEBPACK_IMPORTED_MODULE_10__.startOfMonth)(currentDate), {
    weekStartsOn: 1
  });
  var end = (0,date_fns__WEBPACK_IMPORTED_MODULE_11__.endOfWeek)((0,date_fns__WEBPACK_IMPORTED_MODULE_12__.endOfMonth)(currentDate), {
    weekStartsOn: 1
  });
  var day = start;
  var rows = [];
  while (day <= end) {
    var cells = Array.from({
      length: 7
    }, function () {
      var out = !(0,date_fns__WEBPACK_IMPORTED_MODULE_13__.isSameMonth)(day, currentDate);
      var isSelected = (0,date_fns__WEBPACK_IMPORTED_MODULE_14__.isSameDay)(day, selectedDate);
      var cell = "<td class=\"".concat(out ? 'out' : '', " ").concat(isSelected ? 'select' : '', "\">").concat(day.getDate(), "</td>");
      day = (0,date_fns__WEBPACK_IMPORTED_MODULE_15__.addDays)(day, 1);
      return cell;
    });
    rows.push("<tr>".concat(cells.join(''), "</tr>"));
  }
  var localeDays = Array.from({
    length: 7
  }, function (_, i) {
    return (0,date_fns__WEBPACK_IMPORTED_MODULE_8__.format)((0,date_fns__WEBPACK_IMPORTED_MODULE_15__.addDays)((0,date_fns__WEBPACK_IMPORTED_MODULE_9__.startOfWeek)(new Date(), {
      weekStartsOn: 1
    }), i), 'EEE', {
      locale: locale
    });
  });
  calendarBody.innerHTML = "\n    <table class=\"calendar-table\">\n      <thead><tr class=\"calendar-table-header\">".concat(localeDays.map(function (d) {
    return "<th>".concat(d, "</th>");
  }).join(''), "</tr></thead>\n      <tbody>").concat(rows.join(''), "</tbody>\n    </table>");
}
function renderYear() {
  var calendarBody = document.getElementById('calendar-body');
  var monthYear = document.getElementById('monthYear');
  if (!calendarBody) return console.error('❌ calendarBody not found');
  if (!monthYear) return console.error('❌ monthYear not found');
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

// Calendar Controls
document.getElementById('prevMonth').onclick = function () {
  mode === 'month' ? currentDate = (0,date_fns__WEBPACK_IMPORTED_MODULE_16__.addMonths)(currentDate, -1) : yearBase -= 12;
  render();
};
document.getElementById('nextMonth').onclick = function () {
  mode === 'month' ? currentDate = (0,date_fns__WEBPACK_IMPORTED_MODULE_16__.addMonths)(currentDate, 1) : yearBase += 12;
  render();
};
monthYear.onclick = function () {
  mode === 'month' ? (yearBase = currentDate.getFullYear() - currentDate.getFullYear() % 12, renderYear()) : renderMonth();
};
function initUpdateProfile() {
  return _initUpdateProfile.apply(this, arguments);
}
function _initUpdateProfile() {
  _initUpdateProfile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
    var calendarContainer, occupationContainer, channelContainer, dateInput, occupationInput, howdidyouhearaboutusInput, form, inputs, backBtn, editProfile, textHeaderUpdate, inputButtonLine, connectText, paddingBox, orDivider, inputButtonLayout, btnRow, inputButtonCancle;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          calendarContainer = document.querySelector('.calendar-container');
          occupationContainer = document.querySelector('.occupation-container');
          channelContainer = document.querySelector('.channel-container');
          dateInput = document.getElementById('dateofbirth');
          occupationInput = document.getElementById('occupation');
          howdidyouhearaboutusInput = document.getElementById('howdidyouhearaboutus');
          form = document.querySelector('form');
          inputs = form.querySelectorAll('input');
          backBtn = document.querySelector('.back-btn');
          editProfile = document.querySelector('.edit-profile');
          textHeaderUpdate = document.querySelector('.text-header-update');
          inputButtonLine = document.querySelector('.input-button.line');
          connectText = document.querySelector('.connect-text');
          paddingBox = document.querySelector('.padding-box');
          orDivider = document.querySelector('.or-divider');
          inputButtonLayout = document.querySelector('.input-button.layout');
          btnRow = document.querySelector('.btn-row');
          inputButtonCancle = btnRow.querySelector('.input-button.width41.gray');
          editProfile.style.display = 'none';
          textHeaderUpdate.style.display = 'block';
          if (_util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.lineuuid != '' && _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.lineuuid != null) {
            inputButtonLine.style.display = 'none';
            connectText.style.display = 'block';
            paddingBox.style.display = 'block';
          } else {
            inputButtonLine.style.display = 'block';
            connectText.style.display = 'none';
            paddingBox.style.display = 'none';
          }
          paddingBox.style.display = 'block';
          orDivider.style.display = 'none';
          inputButtonLayout.style.display = 'none';
          btnRow.style.display = 'flex';
          inputs.forEach(function (input, index) {
            input.disabled = false;
          });
          dateInput.addEventListener('focus', function () {
            calendarContainer.classList.add('show');
            occupationContainer.classList.remove('show');
            channelContainer.classList.remove('show');
          });
          occupationInput.addEventListener('focus', function () {
            occupationContainer.classList.add('show');
            calendarContainer.classList.remove('show');
            channelContainer.classList.remove('show');
          });
          howdidyouhearaboutusInput.addEventListener('focus', function () {
            channelContainer.classList.add('show');
            occupationContainer.classList.remove('show');
            calendarContainer.classList.remove('show');
          });
          document.addEventListener('click', function (e) {
            var isClickInside = calendarContainer.contains(e.target) || dateInput.contains(e.target) || occupationInput.contains(e.target) || occupationContainer.contains(e.target) || howdidyouhearaboutusInput.contains(e.target) || channelContainer.contains(e.target);
            if (!isClickInside) {
              dateInput.value = (0,date_fns__WEBPACK_IMPORTED_MODULE_8__.format)(selectedDate, 'yyyy-MM-dd');
              occupationInput.value = selectedOccupation;
              howdidyouhearaboutusInput.value = selectedChannel;
              calendarContainer.classList.remove('show');
              occupationContainer.classList.remove('show');
              channelContainer.classList.remove('show');
            }
          });
          backBtn.addEventListener('click', function () {
            popToHome();
          });
          inputButtonCancle.addEventListener('click', function () {
            initProfile();
          });
          form.addEventListener('submit', /*#__PURE__*/function () {
            var _ref2 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(e) {
              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    e.preventDefault(); // ป้องกันการ reload หน้า
                    updateprofile();
                  case 2:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2);
            }));
            return function (_x) {
              return _ref2.apply(this, arguments);
            };
          }());
          inputButtonLayout.addEventListener('click', function () {
            popToLogin();
          });
        case 34:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return _initUpdateProfile.apply(this, arguments);
}
function updateprofile() {
  return _updateprofile.apply(this, arguments);
}
function _updateprofile() {
  _updateprofile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
    var form, formData, rawData, _iterator, _step, _step$value, key, value, body, accessToken, service, response, alert;
    return _regeneratorRuntime().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          form = document.querySelector('form');
          formData = new FormData(form);
          rawData = {};
          _iterator = _createForOfIteratorHelper(formData.entries());
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              _step$value = _slicedToArray(_step.value, 2), key = _step$value[0], value = _step$value[1];
              rawData[key] = value;
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          body = {
            mobile: rawData.mobilenumber,
            name: rawData.firstname,
            surname: rawData.lastName,
            gender: rawData.gender,
            birthday: rawData.dateofbirth,
            nickName: rawData.nickname,
            email: rawData.email,
            occupation: rawData.occupation,
            channel: rawData.howdidyouhearaboutus
          };
          console.log('🚀 Body to send:', body);
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context4.prev = 9;
          _context4.next = 12;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].updateprofile,
            header: {
              Authorization: "bearer ".concat(accessToken)
            },
            body: body
          });
        case 12:
          response = _context4.sent;
          if (response.error) {
            console.log(response.data);
            loadProfile();
          } else {
            alert = new _util_alert_js__WEBPACK_IMPORTED_MODULE_5__["default"]();
            alert.setError({
              header: 'Error Topic',
              desc: response.message
            });
          }
          console.log('Response:', response);
          _context4.next = 20;
          break;
        case 17:
          _context4.prev = 17;
          _context4.t0 = _context4["catch"](9);
          console.error('Login failed:', _context4.t0);
        case 20:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[9, 17]]);
  }));
  return _updateprofile.apply(this, arguments);
}
var step = 1;
function initProfile() {
  return _initProfile.apply(this, arguments);
}
function _initProfile() {
  _initProfile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
    var backBtn, form, inputs, editProfile, textHeaderUpdate, inputButtonLine, connectText, paddingBox, orDivider, inputButtonLayout, btnRow, genderValue, allGenders, genderInput, service, response, alert;
    return _regeneratorRuntime().wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          backBtn = document.querySelector('.back-btn');
          form = document.querySelector('form');
          inputs = form.querySelectorAll('input');
          editProfile = document.querySelector('.edit-profile');
          textHeaderUpdate = document.querySelector('.text-header-update');
          inputButtonLine = document.querySelector('.input-button.line');
          connectText = document.querySelector('.connect-text');
          paddingBox = document.querySelector('.padding-box');
          orDivider = document.querySelector('.or-divider');
          inputButtonLayout = document.querySelector('.input-button.layout');
          btnRow = document.querySelector('.btn-row');
          editProfile.style.display = 'block';
          textHeaderUpdate.style.display = 'none';
          if (_util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.lineuuid != '' && _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.lineuuid != null) {
            inputButtonLine.style.display = 'none';
            connectText.style.display = 'block';
          } else {
            inputButtonLine.style.display = 'block';
            connectText.style.display = 'none';
          }
          paddingBox.style.display = 'none';
          orDivider.style.display = 'block';
          inputButtonLayout.style.display = 'block';
          btnRow.style.display = 'none';
          inputs.forEach(function (input, index) {
            var key = input.id;
            console.log(key);
            switch (key) {
              case 'firstname':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.name;
                break;
              case 'lastName':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.surname;
                break;
              case 'nickname':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.nickName;
                break;
              case 'email':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.email;
                break;
              case 'mobilenumber':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.mobile;
                break;
              case 'dateofbirth':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.birthday;
                var birthdayStr = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.birthday;
                console.warn('birthday:', _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.birthday);
                var parsedDate = new Date(birthdayStr);
                if (!isNaN(parsedDate)) {
                  selectedDate = parsedDate;
                  currentDate = parsedDate;
                } else {
                  console.warn('⚠️ Invalid birthday:', birthdayStr);
                  selectedDate = new Date();
                  currentDate = new Date();
                }
                break;
              case 'occupation':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.occupations;
                selectedOccupation = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.occupations;
                break;
              case 'howdidyouhearaboutus':
                input.value = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.channel;
                selectedChannel = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.channel;
                break;
              default:
                break;
            }
            input.disabled = true;
          });
          genderValue = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].profileData.gender;
          allGenders = document.querySelectorAll('input[name="gender"]');
          allGenders.forEach(function (el) {
            return el.checked = false;
          });
          if (genderValue === 'Male' || genderValue === 'Female') {
            genderInput = document.querySelector("input[name=\"gender\"][value=\"".concat(genderValue, "\"]"));
            if (genderInput) genderInput.checked = true;
          } else {
            console.warn('❗ Unknown gender value (or null):', genderValue);
          }
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context6.prev = 24;
          _context6.next = 27;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].registerCon
          });
        case 27:
          response = _context6.sent;
          if (!response.error) {
            registerCon = response;
            console.log(registerCon);
          } else {
            alert = new _util_alert_js__WEBPACK_IMPORTED_MODULE_5__["default"]();
            alert.setError({
              header: 'Error Topic',
              desc: response.message
            });
          }
          console.log('Response:', response);
          render();
          renderChannel();
          renderOccupation();

          // Calendar Event
          document.getElementById('calendar-body').addEventListener('click', function (e) {
            var cell = e.target.closest('td') || e.target.closest('.year-cell');
            if (!cell) return;
            if (mode === 'month') {
              if (cell.classList.contains('out')) return;
              var selectedDay = parseInt(cell.textContent, 10);
              selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), selectedDay);
              renderMonth();
            } else {
              var selectedYear = parseInt(cell.dataset.year, 10);
              currentDate = new Date(selectedYear, currentDate.getMonth(), 1);
              renderMonth();
            }
          });

          // Occupation & Channel Selection
          document.getElementById('occupation-body').addEventListener('click', function (e) {
            var _e$target$closest;
            var val = (_e$target$closest = e.target.closest('div')) === null || _e$target$closest === void 0 ? void 0 : _e$target$closest.textContent;
            if (val) selectedOccupation = val;
            renderOccupation();
          });
          document.getElementById('channel-body').addEventListener('click', function (e) {
            var _e$target$closest2;
            var val = (_e$target$closest2 = e.target.closest('div')) === null || _e$target$closest2 === void 0 ? void 0 : _e$target$closest2.textContent;
            if (val) selectedChannel = val;
            renderChannel();
          });
          _context6.next = 41;
          break;
        case 38:
          _context6.prev = 38;
          _context6.t0 = _context6["catch"](24);
          console.error('Login failed:', _context6.t0);
        case 41:
          console.log('🔍 backBtn', backBtn);
          console.log('🔍 editProfile', editProfile);
          backBtn.addEventListener('click', function () {
            popToHome();
          });
          editProfile.addEventListener('click', function () {
            initUpdateProfile();
          });
          inputButtonLine.disabled = false;
          inputButtonLine.addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
            return _regeneratorRuntime().wrap(function _callee5$(_context5) {
              while (1) switch (_context5.prev = _context5.next) {
                case 0:
                  lineLogin();
                case 1:
                case "end":
                  return _context5.stop();
              }
            }, _callee5);
          })));
          console.log(inputButtonLayout);
          inputButtonLayout.disabled = false;
          inputButtonLayout.addEventListener('click', function () {
            popToLogin();
          });
        case 50:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[24, 38]]);
  }));
  return _initProfile.apply(this, arguments);
}
function lineLogin() {
  return _lineLogin.apply(this, arguments);
}
function _lineLogin() {
  _lineLogin = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee7() {
    var form, inputs, formData, rawData, _iterator2, _step2, _step2$value, key, value, body, accessToken, service, response, param, _response, alert;
    return _regeneratorRuntime().wrap(function _callee7$(_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          form = document.querySelector('form');
          inputs = form.querySelectorAll('input');
          inputs.forEach(function (input, index) {
            input.disabled = false;
          });
          formData = new FormData(form);
          rawData = {};
          _iterator2 = _createForOfIteratorHelper(formData.entries());
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              _step2$value = _slicedToArray(_step2.value, 2), key = _step2$value[0], value = _step2$value[1];
              rawData[key] = value;
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          console.log('🚀 Body to send:', form);
          body = {
            mobile: rawData.mobilenumber,
            name: rawData.firstname,
            surname: rawData.lastName,
            gender: rawData.gender,
            birthday: rawData.dateofbirth,
            nickName: rawData.nickname,
            email: rawData.email,
            occupation: rawData.occupation,
            channel: rawData.howdidyouhearaboutus
          };
          console.log('🚀 Body to send:', body);
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context7.prev = 12;
          _context7.next = 15;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].updateprofile,
            header: {
              Authorization: "bearer ".concat(accessToken)
            },
            body: body
          });
        case 15:
          response = _context7.sent;
          if (!response.error) {
            _context7.next = 32;
            break;
          }
          console.log(response.data);
          param = _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].queryStringFromJson({
            redirectUrl: window.location.href
          });
          _context7.prev = 19;
          _context7.next = 22;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].lineConnect + param,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 22:
          _response = _context7.sent;
          if (!_response.error) {
            console.log(_response.data);
            step = 3;
            window.location.href = _response.data;
          }
          console.log('Response:', _response);
          _context7.next = 30;
          break;
        case 27:
          _context7.prev = 27;
          _context7.t0 = _context7["catch"](19);
          console.error('Login failed:', _context7.t0);
        case 30:
          _context7.next = 34;
          break;
        case 32:
          alert = new _util_alert_js__WEBPACK_IMPORTED_MODULE_5__["default"]();
          alert.setError({
            header: 'Error Topic',
            desc: response.message
          });
        case 34:
          console.log('Response:', response);
          _context7.next = 40;
          break;
        case 37:
          _context7.prev = 37;
          _context7.t1 = _context7["catch"](12);
          console.error('Login failed:', _context7.t1);
        case 40:
        case "end":
          return _context7.stop();
      }
    }, _callee7, null, [[12, 37], [19, 27]]);
  }));
  return _lineLogin.apply(this, arguments);
}
function loadProfile() {
  return _loadProfile.apply(this, arguments);
}
function _loadProfile() {
  _loadProfile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee9() {
    var accessToken, service, response;
    return _regeneratorRuntime().wrap(function _callee9$(_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          console.log('✅ index.js default function running');
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_4__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context9.prev = 3;
          _context9.next = 6;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].profile,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 6:
          response = _context9.sent;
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
          setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
            return _regeneratorRuntime().wrap(function _callee8$(_context8) {
              while (1) switch (_context8.prev = _context8.next) {
                case 0:
                  _context8.next = 2;
                  return initProfile();
                case 2:
                case "end":
                  return _context8.stop();
              }
            }, _callee8);
          })), 0);
          _context9.next = 16;
          break;
        case 12:
          _context9.prev = 12;
          _context9.t0 = _context9["catch"](3);
          console.error('Login failed:', _context9.t0);
          popToLogin();
        case 16:
        case "end":
          return _context9.stop();
      }
    }, _callee9, null, [[3, 12]]);
  }));
  return _loadProfile.apply(this, arguments);
}
function pushToHome() {
  window.scrollTo(0, 0);
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_3__.push)({
    route: '/'
  });
}
function popToHome() {
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_3__.push)({
    route: '/',
    replace: true
  });
}
function popToLogin() {
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_3__.push)({
    route: '/login'
  });
}
window.addEventListener('DOMContentLoaded', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
  return _regeneratorRuntime().wrap(function _callee$(_context) {
    while (1) switch (_context.prev = _context.next) {
      case 0:
        console.log('🔍 .edit-profile found?', document.querySelector('.edit-profile'));
        _context.next = 3;
        return loadProfile();
      case 3:
      case "end":
        return _context.stop();
    }
  }, _callee);
})));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadProfile);

/***/ }),

/***/ "./assets/js/util/alert.js":
/*!*********************************!*\
  !*** ./assets/js/util/alert.js ***!
  \*********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Alert)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var Alert = /*#__PURE__*/function () {
  function Alert() {
    var _this = this;
    _classCallCheck(this, Alert);
    this.head = document.querySelector('head');
    this.body = document.querySelector('body');
    this.styleSheet = document.createElement('style');
    this.alertBG = document.createElement('div');
    this.alertBox = document.createElement('div');
    this.alertHeader = document.createElement('div');
    this.alertDivider = document.createElement('div');
    this.alertDesc = document.createElement('div');
    this.alertBtnContainer = document.createElement('div');
    this.alertBtn1 = document.createElement('div');
    this.alertBtn2 = document.createElement('div');
    this.alertBG.classList.add('alert-bg');
    this.alertBox.classList.add('alert-box');
    this.alertHeader.classList.add('alert-header');
    this.alertDivider.classList.add('alert-divider');
    this.alertDesc.classList.add('alert-desc');
    this.alertBtnContainer.classList.add('alert-btn-container');
    this.alertBtn1.classList.add('alert-btn');
    this.alertBtn2.classList.add('alert-btn');
    this.alertBtn2.classList.add('primary');
    this.alertBox.appendChild(this.alertHeader);
    this.alertBox.appendChild(this.alertDivider);
    this.alertBox.appendChild(this.alertDesc);
    this.alertBtnContainer.appendChild(this.alertBtn1);
    this.alertBox.appendChild(this.alertBtnContainer);
    this.alertBG.appendChild(this.alertBox);
    this.alertBtn1.addEventListener('click', function () {
      _this.body.removeChild(_this.alertBG);
    });
    this.styles = "\n        .alert-bg {\n            position: fixed;\n            top: 0;\n            width: 100dvw;\n            height: 100dvh;\n            z-index: 999;\n            background-color: #000000b7;\n        }\n\n        .alert-bg .alert-box {\n            position: absolute;\n            top: 50%;\n            left: 50%;\n            transform: translate(-50%, -50%);\n            width: calc(88 * var(--perwidth));\n            background-color: #fff;\n            border-radius: calc(4 * var(--perwidth));\n            text-align: center;\n            font-family: 'Prompt', sans-serif;\n            font-weight: 600;\n            font-style: normal;\n            font-size: calc(5.5 * var(--perwidth));\n            line-height: 1.5;\n            padding: calc(6 * var(--perwidth)) 0 calc(4 * var(--perwidth)) 0;\n            display: flex;\n            flex-direction: column;\n            gap: calc(4 * var(--perwidth));\n            align-items: center;\n        }\n        \n        .alert-bg .alert-box .alert-header{\n        }\n        \n        .alert-bg .alert-box .alert-divider{\n            width: 100%;\n            height: calc(0.25 * var(--perwidth));\n            background-color: #dddddd;\n        }\n        \n        .alert-bg .alert-box .alert-desc{\n            font-weight: 300;\n            font-size: calc(4.5 * var(--perwidth));\n        }\n        \n        .alert-bg .alert-box .alert-btn-container{\n            width: 100%;\n            display: flex;\n            justify-content: center;\n            gap: calc(4 * var(--perwidth));\n        }\n        \n        .alert-bg .alert-box  .alert-btn-container .alert-btn{\n            font-size: calc(4.5 * var(--perwidth));\n            border-radius: calc(10 * var(--perwidth));\n            display: flex;\n            padding: calc(3 * var(--perwidth)) calc(8 * var(--perwidth));\n            justify-content: center;\n            align-items: center;\n            white-space: nowrap;\n            background-color: #c7c7c7;\n            color: #fff;\n            width: 25%;\n        }\n        \n        .alert-bg .alert-box  .alert-btn-container .alert-btn.primary{\n            background-color: #10183f;\n        }\n    ";
    this.styleSheet.innerText = this.styles;
    this.head.appendChild(this.styleSheet);
    this.body.appendChild(this.alertBG);
  }
  return _createClass(Alert, [{
    key: "setError",
    value: function setError(_ref) {
      var header = _ref.header,
        desc = _ref.desc;
      this.alertHeader.innerHTML = header;
      this.alertDesc.innerHTML = desc;
      this.alertBtn1.innerHTML = 'Close';
      // this.alertBtn2.innerHTML = 'Error Topic'

      // this.alertBtnContainer.appendChild(this.alertBtn2)
    }
  }]);
}();


/***/ }),

/***/ "./node_modules/date-fns/isSameMonth.js":
/*!**********************************************!*\
  !*** ./node_modules/date-fns/isSameMonth.js ***!
  \**********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   isSameMonth: () => (/* binding */ isSameMonth)
/* harmony export */ });
/* harmony import */ var _lib_normalizeDates_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./_lib/normalizeDates.js */ "./node_modules/date-fns/_lib/normalizeDates.js");


/**
 * The {@link isSameMonth} function options.
 */

/**
 * @name isSameMonth
 * @category Month Helpers
 * @summary Are the given dates in the same month (and year)?
 *
 * @description
 * Are the given dates in the same month (and year)?
 *
 * @param laterDate - The first date to check
 * @param earlierDate - The second date to check
 * @param options - An object with options
 *
 * @returns The dates are in the same month (and year)
 *
 * @example
 * // Are 2 September 2014 and 25 September 2014 in the same month?
 * const result = isSameMonth(new Date(2014, 8, 2), new Date(2014, 8, 25))
 * //=> true
 *
 * @example
 * // Are 2 September 2014 and 25 September 2015 in the same month?
 * const result = isSameMonth(new Date(2014, 8, 2), new Date(2015, 8, 25))
 * //=> false
 */
function isSameMonth(laterDate, earlierDate, options) {
  const [laterDate_, earlierDate_] = (0,_lib_normalizeDates_js__WEBPACK_IMPORTED_MODULE_0__.normalizeDates)(
    options?.in,
    laterDate,
    earlierDate,
  );
  return (
    laterDate_.getFullYear() === earlierDate_.getFullYear() &&
    laterDate_.getMonth() === earlierDate_.getMonth()
  );
}

// Fallback for modularized imports:
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (isSameMonth);


/***/ })

}]);
//# sourceMappingURL=assets_js_login_updateprofile_js.bundle.js.map