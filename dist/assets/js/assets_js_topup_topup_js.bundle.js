"use strict";
(self["webpackChunkcrystal_sport_web_app"] = self["webpackChunkcrystal_sport_web_app"] || []).push([["assets_js_topup_topup_js"],{

/***/ "./assets/js/topup/topup.js":
/*!**********************************!*\
  !*** ./assets/js/topup/topup.js ***!
  \**********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _util_router_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../util/router.js */ "./assets/js/util/router.js");
/* harmony import */ var _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/networkapi.js */ "./assets/js/api/networkapi.js");
/* harmony import */ var _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/networkservice.js */ "./assets/js/api/networkservice.js");
/* harmony import */ var _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/cookie.js */ "./assets/js/util/cookie.js");
/* harmony import */ var _util_math_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../util/math.js */ "./assets/js/util/math.js");
/* harmony import */ var _util_storage_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../util/storage.js */ "./assets/js/util/storage.js");
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/format.js");
/* harmony import */ var date_fns_locale__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! date-fns/locale */ "./node_modules/date-fns/locale/en-US.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }








var selectBox = 'P0';
var amountTopup = 0;
var myWalletTotal = 0;
function initTopup(_ref) {
  var topupPackage = _ref.topupPackage;
  var backBtn = document.querySelector('.appbar-back');
  var topupSelectType = document.querySelector('.topup-select-type');
  var topupSelect = document.querySelector('.topup-select');
  var topupSum = document.querySelector('.topup-sum');
  topupSelect.style.display = 'flex';
  topupSum.style.display = 'none';
  backBtn.removeEventListener('click', initSelect);
  backBtn.addEventListener('click', pushToHome);
  topupSelectType.innerHTML = '';
  topupPackage.forEach(function (pack) {
    var amount = pack.desc.replace(' THB', '').split(', ').join('/ ');
    topupSelectType.innerHTML += "<div class=\"topup-select-type-box ".concat(pack.code == selectBox ? 'selected' : '', "\" data-id=\"").concat(pack.code, "\">\n                <div class=\"topup-select-type-box-row\">\n                  <div class=\"topup-select-type-box-title\">").concat(pack.name, "</div>\n                  <div class=\"topup-select-type-box-icon\"></div>\n                </div>\n                <div class=\"topup-select-type-box-amount\">").concat(amount, "</div>\n              </div>\n              ");
  });
  var topupSelectTypeBoxs = document.querySelectorAll('.topup-select-type-box');
  topupSelectTypeBoxs.forEach(function (typeBox) {
    function handleClick(e) {
      selectBox = typeBox.getAttribute('data-id');
      selectedPackage(e);
    }
    typeBox.removeEventListener('click', handleClick);
    typeBox.addEventListener('click', handleClick);
  });
  var topupSelectAddBox = document.querySelectorAll('.topup-select-add-box');
  topupSelectAddBox.forEach(function (addBox) {
    var selectAmount = addBox.getAttribute('data-amount');
    addBox.addEventListener('click', function () {
      addAmount(selectAmount);
    });
  });
  var topupSelectBtn = document.querySelector('.topup-select-btn');
  topupSelectBtn.addEventListener('click', function () {
    console.log(myWalletTotal);
    console.log(topupPackage);
    console.log(selectBox);
    initSummary(topupPackage.find(function (pack) {
      return pack.code === selectBox;
    }));
  });
}
function initSummary(pack) {
  var backBtn = document.querySelector('.appbar-back');
  var topupSelect = document.querySelector('.topup-select');
  var topupSum = document.querySelector('.topup-sum');
  var topupSumBodyPackHeader = document.querySelector('.topup-sum-body-pack-header');
  var headerSpan = topupSumBodyPackHeader.querySelector('span');
  var topupSumBodyAmount = document.querySelector('.topup-sum-body-amount');
  var topupSumBodyDate = document.querySelector('.topup-sum-body-date');
  var topupSumBodyTime = document.querySelector('.topup-sum-body-time');
  var topupSumBodyWalletAmount = document.querySelector('.topup-sum-body-wallet-amount');
  topupSelect.style.display = 'none';
  topupSum.style.display = 'flex';
  console.log(pack);
  headerSpan.innerText = pack.name;
  topupSumBodyAmount.innerText = (0,_util_math_js__WEBPACK_IMPORTED_MODULE_4__.currencyConvert)(amountTopup) + ' B.';
  topupSumBodyWalletAmount.innerText = myWalletTotal;
  topupSumBodyDate.innerText = (0,date_fns__WEBPACK_IMPORTED_MODULE_6__.format)(new Date(), 'dd MMMM yy', {
    locale: date_fns_locale__WEBPACK_IMPORTED_MODULE_7__.enUS
  });
  topupSumBodyTime.innerText = (0,date_fns__WEBPACK_IMPORTED_MODULE_6__.format)(new Date(), 'HH.mm', {
    locale: date_fns_locale__WEBPACK_IMPORTED_MODULE_7__.enUS
  });
  backBtn.removeEventListener('click', pushToHome);
  backBtn.addEventListener('click', initSelect);
  var topupSumBtn = document.querySelector('.topup-sum-btn');
  topupSumBtn.addEventListener('click', function () {
    sendTopup();
  });
}
function sendTopup() {
  return _sendTopup.apply(this, arguments);
}
function _sendTopup() {
  _sendTopup = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
    var accessToken, service, response;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          console.log('✅ index.js default function running');
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
          _context.prev = 3;
          _context.next = 6;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__["default"].setTopup,
            header: {
              Authorization: "bearer ".concat(accessToken)
            },
            body: {
              mobileNo: _util_storage_js__WEBPACK_IMPORTED_MODULE_5__["default"].profileData.mobile,
              amount: amountTopup,
              packageCode: selectBox
            }
          });
        case 6:
          response = _context.sent;
          console.log('Response:', response);
          (0,_util_router_js__WEBPACK_IMPORTED_MODULE_0__.push)({
            route: "/payment?transaction=".concat(response.data.transRef)
          });
          _context.next = 14;
          break;
        case 11:
          _context.prev = 11;
          _context.t0 = _context["catch"](3);
          console.error('Login failed:', _context.t0);
          // pushToLogin()
        case 14:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[3, 11]]);
  }));
  return _sendTopup.apply(this, arguments);
}
function initSelect() {
  var backBtn = document.querySelector('.appbar-back');
  var topupSelect = document.querySelector('.topup-select');
  var topupSum = document.querySelector('.topup-sum');
  topupSelect.style.display = 'flex';
  topupSum.style.display = 'none';
  selectBox = 'P0';
  amountTopup = 0;
  backBtn.removeEventListener('click', initSelect);
  backBtn.addEventListener('click', pushToHome);
}
function addAmount(selectAmount) {
  console.log(selectAmount);
  amountTopup = amountTopup + parseInt(selectAmount);
  var inputField = document.querySelector('.input-field');
  var topupSelectCardAmount = document.querySelector('.topup-select-card-amount');
  var currency = (0,_util_math_js__WEBPACK_IMPORTED_MODULE_4__.currencyConvert)(amountTopup);
  inputField.value = "+".concat(currency);
  var myWallet = parseInt(_util_storage_js__WEBPACK_IMPORTED_MODULE_5__["default"].profileData.walletBalance.split('.')[0]);
  myWalletTotal = (0,_util_math_js__WEBPACK_IMPORTED_MODULE_4__.currencyConvert)(myWallet + amountTopup);
  console.log(myWalletTotal);
  topupSelectCardAmount.innerHTML = currency;
}
function selectedPackage(e) {
  var topupSelectTypeBoxs = document.querySelectorAll('.topup-select-type-box');
  topupSelectTypeBoxs.forEach(function (typeBox) {
    typeBox.classList.remove('selected');
    if (typeBox.getAttribute('data-id') == selectBox) {
      typeBox.classList.add('selected');
    }
  });
  checkedPackageType();
}
function checkedPackageType() {
  var inputField = document.querySelector('.input-field');
  var topupSelectAdd = document.querySelector('.topup-select-add');
  var topupSelectCardAmount = document.querySelector('.topup-select-card-amount');
  console.log(topupSelectCardAmount);
  if (selectBox == 'P0') {
    topupSelectAdd.style.display = 'flex';
    inputField.value = '+000';
    topupSelectCardAmount.innerHTML = '0';
    myWalletTotal = '0';
  } else {
    topupSelectAdd.style.display = 'none';
    inputField.value = '+50,000';
    topupSelectCardAmount.innerHTML = '50,000';
    myWalletTotal = '50,000';
  }
}
function loadPackage() {
  return _loadPackage.apply(this, arguments);
}
function _loadPackage() {
  _loadPackage = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
    var accessToken, service, response;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          console.log('✅ index.js default function running');
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
          _context3.prev = 3;
          _context3.next = 6;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__["default"].getPackage,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 6:
          response = _context3.sent;
          console.log('Response:', response);
          setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
            return _regeneratorRuntime().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  initTopup({
                    topupPackage: response
                  });
                case 1:
                case "end":
                  return _context2.stop();
              }
            }, _callee2);
          })), 0);
          _context3.next = 15;
          break;
        case 11:
          _context3.prev = 11;
          _context3.t0 = _context3["catch"](3);
          console.error('Login failed:', _context3.t0);
          pushToLogin();
        case 15:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[3, 11]]);
  }));
  return _loadPackage.apply(this, arguments);
}
function pushToHome() {
  window.scrollTo(0, 0);
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_0__.push)({
    route: '/'
  });
}
function pushToLogin() {
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_0__.push)({
    route: '/login'
  });
}

// window.addEventListener('DOMContentLoaded', async () => {
//   await loadPackage()
// })

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadPackage);

/***/ }),

/***/ "./assets/js/util/math.js":
/*!********************************!*\
  !*** ./assets/js/util/math.js ***!
  \********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   currencyConvert: () => (/* binding */ currencyConvert),
/* harmony export */   formatThaiDateTime: () => (/* binding */ formatThaiDateTime)
/* harmony export */ });
/* harmony import */ var date_fns__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! date-fns */ "./node_modules/date-fns/format.js");
/* harmony import */ var date_fns_locale__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! date-fns/locale */ "./node_modules/date-fns/locale/th.js");


function currencyConvert(val) {
  var currency = Number(val).toLocaleString('en-US');
  return currency;
}
function formatThaiDateTime(_ref) {
  var input = _ref.input,
    _ref$lo = _ref.lo,
    lo = _ref$lo === void 0 ? date_fns_locale__WEBPACK_IMPORTED_MODULE_0__.th : _ref$lo,
    _ref$dateFormat = _ref.dateFormat,
    dateFormat = _ref$dateFormat === void 0 ? 'd MMM' : _ref$dateFormat,
    _ref$timeFormat = _ref.timeFormat,
    timeFormat = _ref$timeFormat === void 0 ? 'HH:mm' : _ref$timeFormat,
    _ref$betweenFormat = _ref.betweenFormat,
    betweenFormat = _ref$betweenFormat === void 0 ? '|' : _ref$betweenFormat;
  var date = new Date(input);

  // แปลงปีเป็น พ.ศ.
  var buddhistYear = date.getFullYear() + 543;

  // แปลงวัน/เดือน/เวลา
  var dayMonth = (0,date_fns__WEBPACK_IMPORTED_MODULE_1__.format)(date, dateFormat, {
    locale: lo
  }); // 28 ก.พ.
  var time = (0,date_fns__WEBPACK_IMPORTED_MODULE_1__.format)(date, timeFormat, {
    locale: lo
  }); // 23:59

  return lo === date_fns_locale__WEBPACK_IMPORTED_MODULE_0__.th ? "".concat(dayMonth, " ").concat(buddhistYear, " ").concat(betweenFormat, " ").concat(time, " \u0E19.") : "".concat(dayMonth, " ").concat(buddhistYear, " ").concat(betweenFormat, " ").concat(time);
}


/***/ })

}]);
//# sourceMappingURL=assets_js_topup_topup_js.bundle.js.map