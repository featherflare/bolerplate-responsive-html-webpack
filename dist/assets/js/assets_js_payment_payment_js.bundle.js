"use strict";
(self["webpackChunkcrystal_sport_web_app"] = self["webpackChunkcrystal_sport_web_app"] || []).push([["assets_js_payment_payment_js"],{

/***/ "./assets/js/payment/payment.js":
/*!**************************************!*\
  !*** ./assets/js/payment/payment.js ***!
  \**************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _util_router_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../util/router.js */ "./assets/js/util/router.js");
/* harmony import */ var _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/networkapi.js */ "./assets/js/api/networkapi.js");
/* harmony import */ var _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/networkservice.js */ "./assets/js/api/networkservice.js");
/* harmony import */ var _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/cookie.js */ "./assets/js/util/cookie.js");
/* harmony import */ var _util_storage_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../util/storage.js */ "./assets/js/util/storage.js");
/* harmony import */ var _util_math_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../util/math.js */ "./assets/js/util/math.js");
/* harmony import */ var _util_snapQrImg_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../util/snapQrImg.js */ "./assets/js/util/snapQrImg.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }







var selectBox = 'QR';
var transRef;
function initPayment(_ref) {
  var paymentMethod = _ref.paymentMethod,
    transDetail = _ref.transDetail;
  var backBtn = document.querySelector('.appbar-back');
  var paymentMethodType = document.querySelector('.payment-method-type');
  var paymentMethodCardText = document.querySelector('.payment-method-card-text');
  var paymentMethodCardAmount = document.querySelector('.payment-method-card-amount');
  var paymentmethod = document.querySelector('.payment-method');
  var paymentQR = document.querySelector('.payment-QR');
  var paymentMethodBTN = document.querySelector('.payment-method-btn');
  paymentmethod.style.display = 'flex';
  paymentQR.style.display = 'none';
  backBtn.addEventListener('click', pushToHome);
  paymentMethodType.innerHTML = '';
  paymentMethodCardText.innerHTML = transDetail.data.description + ' : ' + transDetail.data.totalTrans;
  paymentMethodCardAmount.innerHTML = (0,_util_math_js__WEBPACK_IMPORTED_MODULE_5__.currencyConvert)(transDetail.data.totalAmount);
  paymentMethod.forEach(function (pack) {
    paymentMethodType.innerHTML += "<div class=\"payment-method-type-box ".concat(pack.code == selectBox ? 'selected' : '', "\" data-id=\"").concat(pack.code, "\">\n                <div class=\"payment-method-type-box-row\">\n                  <div class=\"payment-method-type-box-title\"></div>\n                  <div class=\"payment-method-type-box-icon\">\n                  ").concat(pack.icon, "</div>\n                </div>\n                <div class=\"payment-method-type-box-amount\">").concat(pack.name, "</div>\n              </div>\n              ");
  });
  var paymentMethodTypeBoxs = document.querySelectorAll('.payment-method-type-box');
  paymentMethodTypeBoxs.forEach(function (typeBox) {
    function handleClick(e) {
      selectBox = typeBox.getAttribute('data-id');
      selectedPackage(e);
    }
    typeBox.removeEventListener('click', handleClick);
    typeBox.addEventListener('click', handleClick);
  });
  paymentMethodBTN.addEventListener('click', function () {
    console.log(transRef);
    console.log(transDetail.data.totalAmount);
    console.log(selectBox);
    sendPaymentGen({
      amount: transDetail.data.totalAmount
    });
  });
}
function initQRGen(_ref2) {
  var qrData = _ref2.qrData;
  var backBtn = document.querySelector('.appbar-back');
  backBtn.addEventListener('click', pushToHome);
  var paymentmethod = document.querySelector('.payment-method');
  var paymentQR = document.querySelector('.payment-QR');
  paymentmethod.style.display = 'none';
  paymentQR.style.display = 'flex';
  var paymentQRimg = document.querySelector('.payment-QR-img');
  var paymentQRheader = document.querySelector('.payment-QR-header');
  var paymentQRamount = document.querySelector('.payment-QR-amount');
  var paymentQRexpire = document.querySelector('.payment-QR-expire');
  var paymentQRexpireSpan = paymentQRexpire.querySelector('span');
  var paymentQRBtn = document.querySelector('.payment-QR-btn');
  paymentQRimg.style.backgroundImage = "url('data:image/png;base64,".concat(qrData.qrImage, "')");
  paymentQRheader.innerHTML = "".concat(qrData.payto);
  paymentQRamount.innerHTML = "".concat((0,_util_math_js__WEBPACK_IMPORTED_MODULE_5__.currencyConvert)(qrData.amount), " \u0E1A\u0E32\u0E17");
  paymentQRexpireSpan.innerHTML = "".concat((0,_util_math_js__WEBPACK_IMPORTED_MODULE_5__.formatThaiDateTime)({
    input: qrData.expireDate
  }));
  paymentQRBtn.addEventListener('click', function () {
    var _qrData$bgColor, _qrData$header;
    var snapImg = new _util_snapQrImg_js__WEBPACK_IMPORTED_MODULE_6__["default"]({
      qrImg: "data:image/png;base64,".concat(qrData.qrImage),
      amount: "".concat((0,_util_math_js__WEBPACK_IMPORTED_MODULE_5__.currencyConvert)(qrData.amount), " \u0E1A\u0E32\u0E17"),
      expireTime: "\u0E04\u0E34\u0E27\u0E2D\u0E32\u0E23\u0E4C\u0E19\u0E35\u0E49\u0E21\u0E35\u0E2D\u0E32\u0E22\u0E38\u0E16\u0E36\u0E07 ".concat((0,_util_math_js__WEBPACK_IMPORTED_MODULE_5__.formatThaiDateTime)({
        input: qrData.expireDate
      })),
      payTo: "".concat(qrData.payto),
      bgColor: "".concat((_qrData$bgColor = qrData.bgColor) !== null && _qrData$bgColor !== void 0 ? _qrData$bgColor : '#10183f'),
      header: "".concat((_qrData$header = qrData.header) !== null && _qrData$header !== void 0 ? _qrData$header : '/assets/images/appicon.svg')
    });
    snapImg;
  });
}
function selectedPackage(e) {
  var paymentMethodTypeBoxs = document.querySelectorAll('.payment-method-type-box');
  paymentMethodTypeBoxs.forEach(function (typeBox) {
    typeBox.classList.remove('selected');
    if (typeBox.getAttribute('data-id') == selectBox) {
      typeBox.classList.add('selected');
    }
  });
}
function loadPaymentMethod() {
  return _loadPaymentMethod.apply(this, arguments);
}
function _loadPaymentMethod() {
  _loadPaymentMethod = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
    var accessToken, service, response;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          console.log('✅ index.js default function running');
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
          _context2.prev = 3;
          _context2.next = 6;
          return service.getMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__["default"].getPaymentMethod,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 6:
          response = _context2.sent;
          console.log('Response:', response);
          setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  loadPaymentDetail({
                    paymentMethod: response
                  });
                case 1:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          })), 0);
          _context2.next = 15;
          break;
        case 11:
          _context2.prev = 11;
          _context2.t0 = _context2["catch"](3);
          console.error('Login failed:', _context2.t0);
          pushToLogin();
        case 15:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[3, 11]]);
  }));
  return _loadPaymentMethod.apply(this, arguments);
}
function loadPaymentDetail(_x) {
  return _loadPaymentDetail.apply(this, arguments);
}
function _loadPaymentDetail() {
  _loadPaymentDetail = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4(_ref3) {
    var paymentMethod, accessToken, service, urlParams, response;
    return _regeneratorRuntime().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          paymentMethod = _ref3.paymentMethod;
          console.log('✅ index.js default function running');
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
          urlParams = new URLSearchParams(window.location.search);
          transRef = urlParams.get('transaction');
          _context4.prev = 6;
          _context4.next = 9;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__["default"].getPaymentDetail,
            header: {
              Authorization: "bearer ".concat(accessToken)
            },
            body: {
              transRef: transRef,
              mobileNo: _util_storage_js__WEBPACK_IMPORTED_MODULE_4__["default"].profileData.mobile
            }
          });
        case 9:
          response = _context4.sent;
          console.log('Response:', response);
          setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
            return _regeneratorRuntime().wrap(function _callee3$(_context3) {
              while (1) switch (_context3.prev = _context3.next) {
                case 0:
                  initPayment({
                    paymentMethod: paymentMethod,
                    transDetail: response
                  });
                case 1:
                case "end":
                  return _context3.stop();
              }
            }, _callee3);
          })), 0);
          _context4.next = 18;
          break;
        case 14:
          _context4.prev = 14;
          _context4.t0 = _context4["catch"](6);
          console.error('Login failed:', _context4.t0);
          pushToLogin();
        case 18:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[6, 14]]);
  }));
  return _loadPaymentDetail.apply(this, arguments);
}
function sendPaymentGen(_x2) {
  return _sendPaymentGen.apply(this, arguments);
}
function _sendPaymentGen() {
  _sendPaymentGen = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6(_ref4) {
    var amount, accessToken, service, response;
    return _regeneratorRuntime().wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          amount = _ref4.amount;
          console.log('✅ index.js default function running');
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
          _context6.prev = 4;
          _context6.next = 7;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__["default"].getPaymentGenerate,
            header: {
              Authorization: "bearer ".concat(accessToken)
            },
            body: {
              mobileNo: _util_storage_js__WEBPACK_IMPORTED_MODULE_4__["default"].profileData.mobile,
              transRef: transRef,
              paymentType: selectBox,
              amount: amount,
              callbackUrl: window.location.href
            }
          });
        case 7:
          response = _context6.sent;
          console.log('Response:', response);
          setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
            return _regeneratorRuntime().wrap(function _callee5$(_context5) {
              while (1) switch (_context5.prev = _context5.next) {
                case 0:
                  if (response.data.paymentType != 'QR') {
                    window.location.href = response.data.paymentLink;
                    // testupdatepayment()
                  } else {
                    console.log(response.data.paymentType);
                    initQRGen({
                      qrData: response.data
                    });
                  }
                case 1:
                case "end":
                  return _context5.stop();
              }
            }, _callee5);
          })), 0);
          _context6.next = 15;
          break;
        case 12:
          _context6.prev = 12;
          _context6.t0 = _context6["catch"](4);
          console.error('Login failed:', _context6.t0);
          // pushToLogin()
        case 15:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[4, 12]]);
  }));
  return _sendPaymentGen.apply(this, arguments);
}
function testupdatepayment() {
  return _testupdatepayment.apply(this, arguments);
}
function _testupdatepayment() {
  _testupdatepayment = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
    var accessToken, service, param, response;
    return _regeneratorRuntime().wrap(function _callee8$(_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          console.log('✅ index.js default function running');
          accessToken = _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].getCookie({
            key: 'accessToken'
          });
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
          _context8.prev = 3;
          param = _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__["default"].queryStringFromJson({
            transRef: transRef,
            success: true
          });
          _context8.next = 7;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_1__["default"].testupdatepayment + param,
            header: {
              Authorization: "bearer ".concat(accessToken)
            }
          });
        case 7:
          response = _context8.sent;
          console.log('Response:', response);
          setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee7() {
            return _regeneratorRuntime().wrap(function _callee7$(_context7) {
              while (1) switch (_context7.prev = _context7.next) {
                case 0:
                case "end":
                  return _context7.stop();
              }
            }, _callee7);
          })), 0);
          _context8.next = 15;
          break;
        case 12:
          _context8.prev = 12;
          _context8.t0 = _context8["catch"](3);
          console.error('Login failed:', _context8.t0);
          // pushToLogin()
        case 15:
        case "end":
          return _context8.stop();
      }
    }, _callee8, null, [[3, 12]]);
  }));
  return _testupdatepayment.apply(this, arguments);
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadPaymentMethod);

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


/***/ }),

/***/ "./assets/js/util/snapQrImg.js":
/*!*************************************!*\
  !*** ./assets/js/util/snapQrImg.js ***!
  \*************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SnapQRImage)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var SnapQRImage = /*#__PURE__*/function () {
  function SnapQRImage(_ref) {
    var qrImg = _ref.qrImg,
      amount = _ref.amount,
      expireTime = _ref.expireTime,
      payTo = _ref.payTo,
      _ref$bgColor = _ref.bgColor,
      bgColor = _ref$bgColor === void 0 ? '#10183f' : _ref$bgColor,
      _ref$header = _ref.header,
      header = _ref$header === void 0 ? '/assets/images/appicon.svg' : _ref$header;
    _classCallCheck(this, SnapQRImage);
    this.scale = 2;
    this.width = 478;
    this.height = 850;
    this.paddingTop = 23;
    this.headerIconHeight = 90;
    this.spacing1 = 16;
    this.text1size = 26;
    this.spacing2 = 8;
    this.text2size = 16;
    this.lineheight2 = 1.5;
    this.spacing3 = 20;
    this.qrSize = 327;
    this.squareWhiteHeight = 602;
    this.spacing4 = 8;
    this.text3size = 16;
    this.text4size = 14;
    this.text5size = 36;
    this.text6size = 16;
    this.text7size = 12;
    this.spacing5 = 32;
    this.spacing6 = 16;
    this.iconSize = 32;
    this.spacing7 = 8;
    this.rowGap = 50;
    this.bgColor = bgColor;
    this.header = header;
    this.qrImg = qrImg;
    this.amount = amount;
    this.expireTime = expireTime;
    this.payTo = payTo;
    this.imagePaths = ['/assets/images/footer-bg-2.png', header, qrImg, '/assets/images/mobile.svg', '/assets/images/arrowscan.svg', '/assets/images/scan.svg', '/assets/images/arrowscan.svg', '/assets/images/qrimg.svg'];
    this.loadedImages = [];
    this.loadedCount = 0;
    this.body = document.querySelector('body');
    this.canvas = document.createElement('canvas');
    this.canvas.setAttribute('id', 'myQRImg');
    this.canvas.setAttribute('width', this.width * this.scale);
    this.canvas.setAttribute('height', this.height * this.scale);
    this.canvas.style.width = this.width + 'px';
    this.canvas.style.height = this.height + 'px';
    this.ctx = this.canvas.getContext('2d');
    this.ctx.scale(this.scale, this.scale);
    this.ctx.fillStyle = this.bgColor;
    this.ctx.fillRect(0, 0, this.width, this.height);
    this.ctx.fillStyle = 'white';
    this.ctx.textAlign = 'center';
    this.ctx.font = "400 ".concat(this.text1size, "px Prompt, sans-serif");
    this.ctx.fillText('สแกนเพื่อจ่ายเงิน', this.width / 2, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size);
    this.ctx.font = "400 ".concat(this.text2size, "px Prompt, sans-serif");
    this.ctx.fillText('QR นี้ใช้สำหรับจ่ายเงินไปยังหมายเลขบัญชีผู้รับเงิน', this.width / 2, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size + this.spacing2 + this.text2size * this.lineheight2);
    this.ctx.fillText('โดยสแกนผ่านเเอพที่รองรับเท่านั้น', this.width / 2, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size + this.spacing2 + this.text2size * this.lineheight2 * 2);
    this.ctx.fillRect(0, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size + this.spacing2 + this.text2size * this.lineheight2 * 2 + this.spacing3, this.width, this.squareWhiteHeight);
    this.loadImages();
    this.body.appendChild(this.canvas);
  }
  return _createClass(SnapQRImage, [{
    key: "loadImages",
    value: function loadImages() {
      var _this = this;
      this.imagePaths.forEach(function (src, index) {
        var img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function () {
          _this.loadedImages[index] = img;
          _this.loadedCount++;
          if (_this.loadedCount === _this.imagePaths.length) {
            _this.drawAllImages();
          }
        };
        img.src = src;
      });
    }
  }, {
    key: "drawAllImages",
    value: function drawAllImages() {
      var _this2 = this;
      var x = 0;
      this.loadedImages.forEach(function (img, i) {
        var fixedHeight = 92;
        var ratio = img.width / img.height;
        var calculatedWidth = fixedHeight * ratio;
        if (i == 0) {
          var targetWidth = 327;
          var targetHeight = 250;
          var boxRatio = targetWidth / targetHeight;
          var sWidth, sHeight, sx, sy;
          sWidth = img.width;
          sHeight = sWidth / boxRatio;
          sx = 0;
          sy = 0;
          _this2.ctx.drawImage(img, sx, sy, sWidth, sHeight, 151, _this2.paddingTop + _this2.headerIconHeight + _this2.spacing1 + _this2.text1size + _this2.spacing2 + _this2.text2size * _this2.lineheight2 * 2 + _this2.spacing3 + _this2.qrSize + 24, targetWidth, targetHeight);
        } else if (i == 1) {
          x = (_this2.width - calculatedWidth) / 2;
          _this2.ctx.drawImage(img, x, _this2.paddingTop, calculatedWidth, fixedHeight);
        } else if (i == 2) {
          var zoom = 1.3;
          var _sx, _sy, _sWidth, _sHeight;
          _sWidth = img.width / zoom;
          _sHeight = _sWidth / 1;
          _sx = (img.width - _sWidth) / 2;
          _sy = (img.height - _sHeight) / 2;
          _this2.ctx.drawImage(img, _sx, _sy, _sWidth, _sHeight, (_this2.width - _this2.qrSize) / 2, _this2.paddingTop + _this2.headerIconHeight + _this2.spacing1 + _this2.text1size + _this2.spacing2 + _this2.text2size * _this2.lineheight2 * 2 + _this2.spacing3, _this2.qrSize, _this2.qrSize);
          var boxWidth = 343;
          var boxHeight = 94;
          var radius = 16;
          var squareX = (_this2.width - boxWidth) / 2;
          _this2.drawRoundedRect(squareX, _this2.paddingTop + _this2.headerIconHeight + _this2.spacing1 + _this2.text1size + _this2.spacing2 + _this2.text2size * _this2.lineheight2 * 2 + _this2.spacing3 + _this2.qrSize + _this2.spacing4 + _this2.text3size * _this2.lineheight2 + _this2.text5size * _this2.lineheight2 + _this2.text6size * 2 + _this2.spacing5, boxWidth, boxHeight, radius);
        } else if (i == 4 || i == 6) {
          if (i == 4) {
            x = _this2.width / 2 - _this2.iconSize / 6 / 2 - _this2.rowGap;
          } else if (i == 6) {
            x = _this2.width / 2 - _this2.iconSize / 6 / 2 + _this2.rowGap;
          }
          _this2.ctx.drawImage(img, x, _this2.paddingTop + _this2.headerIconHeight + _this2.spacing1 + _this2.text1size + _this2.spacing2 + _this2.text2size * _this2.lineheight2 * 2 + _this2.spacing3 + _this2.qrSize + _this2.spacing4 + _this2.text3size * _this2.lineheight2 + _this2.text5size * _this2.lineheight2 + _this2.text6size * 2 + _this2.spacing5 + _this2.spacing6, _this2.iconSize / 6, _this2.iconSize);
        } else {
          var text1, text2;
          _this2.ctx.fillStyle = '#333333';
          _this2.ctx.textAlign = 'center';
          _this2.ctx.font = "400 ".concat(_this2.text7size, "px Prompt, sans-serif");
          text1 = 'เลือก';
          text2 = 'แสกนจ่าย';
          x = _this2.width / 2 - _this2.iconSize / 2;
          if (i == 3) {
            x = _this2.width / 2 - _this2.iconSize / 2 - _this2.rowGap * 2;
            text1 = 'เปิดเเอพ';
            text2 = 'ธนาคาร';
          } else if (i == 7) {
            x = _this2.width / 2 - _this2.iconSize / 2 + _this2.rowGap * 2;
            text1 = 'เลือกรูป';
            text2 = 'QR code';
          }
          _this2.ctx.drawImage(img, x, _this2.paddingTop + _this2.headerIconHeight + _this2.spacing1 + _this2.text1size + _this2.spacing2 + _this2.text2size * _this2.lineheight2 * 2 + _this2.spacing3 + _this2.qrSize + _this2.spacing4 + _this2.text3size * _this2.lineheight2 + _this2.text5size * _this2.lineheight2 + _this2.text6size * 2 + _this2.spacing5 + _this2.spacing6, _this2.iconSize, _this2.iconSize);
          _this2.ctx.fillText(text1, x + _this2.iconSize / 2, _this2.paddingTop + _this2.headerIconHeight + _this2.spacing1 + _this2.text1size + _this2.spacing2 + _this2.text2size * _this2.lineheight2 * 2 + _this2.spacing3 + _this2.qrSize + _this2.spacing4 + _this2.text3size * _this2.lineheight2 + _this2.text5size * _this2.lineheight2 + _this2.text6size * 2 + _this2.spacing5 + _this2.spacing6 + _this2.iconSize + _this2.spacing7 + _this2.spacing7);
          _this2.ctx.fillText(text2, x + _this2.iconSize / 2, _this2.paddingTop + _this2.headerIconHeight + _this2.spacing1 + _this2.text1size + _this2.spacing2 + _this2.text2size * _this2.lineheight2 * 2 + _this2.spacing3 + _this2.qrSize + _this2.spacing4 + _this2.text3size * _this2.lineheight2 + _this2.text5size * _this2.lineheight2 + _this2.text6size * 2 + _this2.spacing5 + _this2.spacing6 + _this2.iconSize + _this2.spacing7 + _this2.text7size + _this2.spacing7);
        }
      });
      this.drawText();
    }
  }, {
    key: "downloadCanvas",
    value: function downloadCanvas() {
      this.body.removeChild(this.canvas);
      var link = document.createElement('a');
      link.href = this.canvas.toDataURL('image/png');
      link.download = 'my-canvas.png';
      link.click();
    }
  }, {
    key: "drawText",
    value: function drawText() {
      this.ctx.fillStyle = '#333333';
      this.ctx.textAlign = 'center';
      this.ctx.font = "600 ".concat(this.text3size, "px Prompt, sans-serif");
      this.ctx.fillText(this.payTo, this.width / 2, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size + this.spacing2 + this.text2size * this.lineheight2 * 2 + this.spacing3 + this.qrSize + this.spacing4);
      this.ctx.font = "400 ".concat(this.text4size, "px Prompt, sans-serif");
      this.ctx.fillText('ชำระเงินเข้า Wallet', this.width / 2, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size + this.spacing2 + this.text2size * this.lineheight2 * 2 + this.spacing3 + this.qrSize + this.spacing4 + this.text3size * this.lineheight2);
      this.ctx.font = "700 ".concat(this.text5size, "px Prompt, sans-serif");
      this.ctx.fillText(this.amount, this.width / 2, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size + this.spacing2 + this.text2size * this.lineheight2 * 2 + this.spacing3 + this.qrSize + this.spacing4 + this.text3size * this.lineheight2 + this.text5size * this.lineheight2);
      this.ctx.font = "600 ".concat(this.text6size, "px Prompt, sans-serif");
      this.ctx.fillText(this.expireTime, this.width / 2, this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size + this.spacing2 + this.text2size * this.lineheight2 * 2 + this.spacing3 + this.qrSize + this.spacing4 + this.text3size * this.lineheight2 + this.text5size * this.lineheight2 + this.text6size * 2);
      this.downloadCanvas();
    }
  }, {
    key: "drawRoundedRect",
    value: function drawRoundedRect(x, y, width, height, radius) {
      this.ctx.fillStyle = '#f3f3f3';
      this.ctx.strokeStyle = '#dddddd';
      this.ctx.lineWidth = 1;
      this.ctx.beginPath();
      this.ctx.moveTo(x + radius, y);
      this.ctx.lineTo(x + width - radius, y);
      this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
      this.ctx.lineTo(x + width, y + height - radius);
      this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      this.ctx.lineTo(x + radius, y + height);
      this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
      this.ctx.lineTo(x, y + radius);
      this.ctx.quadraticCurveTo(x, y, x + radius, y);
      this.ctx.closePath();
      this.ctx.fill();
      this.ctx.stroke();
    }
  }]);
}();


/***/ })

}]);
//# sourceMappingURL=assets_js_payment_payment_js.bundle.js.map