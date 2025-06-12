"use strict";
(self["webpackChunkcrystal_sport_web_app"] = self["webpackChunkcrystal_sport_web_app"] || []).push([["assets_js_login_register_js"],{

/***/ "./assets/js/login/register.js":
/*!*************************************!*\
  !*** ./assets/js/login/register.js ***!
  \*************************************/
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

// DOM Elements
var calendarBody = document.getElementById('calendarBody');
var occupationBody = document.getElementById('occupationBody');
var channelBody = document.getElementById('channelBody');
var monthYear = document.getElementById('monthYear');
function render() {
  mode === 'month' ? renderMonth() : renderYear();
}
function renderChannel() {
  var html = registerCon.channel.map(function (channel) {
    return "<div class=\"channel-text\">".concat(channel.chanValue, "</div>");
  }).join('');
  channelBody.innerHTML = "<div class=\"channel-divider\"></div>".concat(html);
}
function renderOccupation() {
  var html = registerCon.occupation.map(function (occupation) {
    return "<div class=\"occupation-text\">".concat(occupation.ocptValue, "</div>");
  }).join('');
  occupationBody.innerHTML = "<div class=\"occupation-divider\"></div>".concat(html);
}
function renderMonth() {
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

// Calendar Event
calendarBody.addEventListener('click', function (e) {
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
document.getElementById('occupationBody').addEventListener('click', function (e) {
  var _e$target$closest;
  var val = (_e$target$closest = e.target.closest('div')) === null || _e$target$closest === void 0 ? void 0 : _e$target$closest.textContent;
  if (val) selectedOccupation = val;
  renderOccupation();
});
document.getElementById('channelBody').addEventListener('click', function (e) {
  var _e$target$closest2;
  var val = (_e$target$closest2 = e.target.closest('div')) === null || _e$target$closest2 === void 0 ? void 0 : _e$target$closest2.textContent;
  if (val) selectedChannel = val;
  renderChannel();
});
render();
function initRegister() {
  return _initRegister.apply(this, arguments);
}
function _initRegister() {
  _initRegister = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
    var calendarContainer, occupationContainer, channelContainer, dateInput, occupationInput, howdidyouhearaboutusInput, mobilenumberInput, form, backBtn, loginData, service, response, alert;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          calendarContainer = document.querySelector('.calendar-container');
          occupationContainer = document.querySelector('.occupation-container');
          channelContainer = document.querySelector('.channel-container');
          dateInput = document.getElementById('dateofbirth');
          occupationInput = document.getElementById('occupation');
          howdidyouhearaboutusInput = document.getElementById('howdidyouhearaboutus');
          mobilenumberInput = document.getElementById('mobilenumber');
          form = document.querySelector('form');
          backBtn = document.querySelector('.back-btn');
          loginData = _util_storage_js__WEBPACK_IMPORTED_MODULE_2__["default"].getLogin();
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          console.log(loginData);
          _context3.prev = 12;
          _context3.next = 15;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].registerCon
          });
        case 15:
          response = _context3.sent;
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
          renderChannel();
          renderOccupation();
          _context3.next = 25;
          break;
        case 22:
          _context3.prev = 22;
          _context3.t0 = _context3["catch"](12);
          console.error('Login failed:', _context3.t0);
        case 25:
          mobilenumberInput.value = loginData.mobile;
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
            pushToLogin();
          });
          form.addEventListener('submit', /*#__PURE__*/function () {
            var _ref2 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(e) {
              var formData, rawData, _iterator, _step, _step$value, key, value, body, accessToken, _response, _alert;
              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    e.preventDefault(); // ป้องกันการ reload หน้า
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
                    rawData.policy = form.querySelector('#policy').checked;
                    body = {
                      mobile: rawData.mobilenumber,
                      accept: rawData.policy.toString(),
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
                    if (!rawData.policy) {
                      _context2.next = 21;
                      break;
                    }
                    _context2.prev = 10;
                    _context2.next = 13;
                    return service.postMethod({
                      api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].register,
                      header: {
                        Authorization: "bearer ".concat(accessToken)
                      },
                      body: body
                    });
                  case 13:
                    _response = _context2.sent;
                    if (!_response.error) {
                      console.log(_response.data);
                      pushToHome();
                    } else {
                      _alert = new _util_alert_js__WEBPACK_IMPORTED_MODULE_5__["default"]();
                      _alert.setError({
                        header: 'Error Topic',
                        desc: _response.message
                      });
                    }
                    console.log('Response:', _response);
                    _context2.next = 21;
                    break;
                  case 18:
                    _context2.prev = 18;
                    _context2.t0 = _context2["catch"](10);
                    console.error('Login failed:', _context2.t0);
                  case 21:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, null, [[10, 18]]);
            }));
            return function (_x) {
              return _ref2.apply(this, arguments);
            };
          }());
        case 32:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[12, 22]]);
  }));
  return _initRegister.apply(this, arguments);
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
        initRegister();
      case 1:
      case "end":
        return _context.stop();
    }
  }, _callee);
})));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (initRegister);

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

/***/ "./assets/js/util/storage.js":
/*!***********************************!*\
  !*** ./assets/js/util/storage.js ***!
  \***********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Storage)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var Storage = /*#__PURE__*/function () {
  function Storage() {
    _classCallCheck(this, Storage);
  }
  return _createClass(Storage, null, [{
    key: "setLogin",
    value: function setLogin(_ref) {
      var mobile = _ref.mobile,
        code = _ref.code,
        token = _ref.token;
      Storage.loginData = {
        mobile: mobile,
        code: code,
        token: token
      };
    }
  }, {
    key: "getLogin",
    value: function getLogin() {
      return Storage.loginData;
    }
  }]);
}();
_defineProperty(Storage, "loginData", {
  mobile: '',
  code: '',
  token: ''
});


/***/ })

}]);
//# sourceMappingURL=assets_js_login_register_js.bundle.js.map