"use strict";
(self["webpackChunkcrystal_sport_web_app"] = self["webpackChunkcrystal_sport_web_app"] || []).push([["assets_js_login_login_js"],{

/***/ "./assets/js/login/login.js":
/*!**********************************!*\
  !*** ./assets/js/login/login.js ***!
  \**********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/networkapi.js */ "./assets/js/api/networkapi.js");
/* harmony import */ var _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/networkservice.js */ "./assets/js/api/networkservice.js");
/* harmony import */ var _util_alert_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../util/alert.js */ "./assets/js/util/alert.js");
/* harmony import */ var _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/cookie.js */ "./assets/js/util/cookie.js");
/* harmony import */ var _util_router_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../util/router.js */ "./assets/js/util/router.js");
/* harmony import */ var _util_storage_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../util/storage.js */ "./assets/js/util/storage.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }






function initLogin() {
  setLineLogin();
}
function setLineLogin() {
  var backBtn = document.querySelector('.back-btn');
  var loginBottom = document.querySelector('.login-bottom');
  var loginChange = document.querySelector('.login-change.mobile');
  var loginButton = document.querySelector('.login-button.line');
  backBtn.style.display = 'none';
  loginBottom.style.display = 'none';
  loginChange.addEventListener('click', function () {
    setLogin();
  });
  loginButton.addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          lineLogin();
        case 1:
        case "end":
          return _context.stop();
      }
    }, _callee);
  })));
}
window.addEventListener('load', function () {
  var urlParams = new URLSearchParams(window.location.search);
  var sessionid = urlParams.get('sessionid');
  console.log(sessionid);
  if (sessionid) {
    window.history.replaceState({}, document.title, window.location.pathname);
    fetchAccessToken(sessionid);
  }
});
function lineLogin() {
  return _lineLogin.apply(this, arguments);
}
function _lineLogin() {
  _lineLogin = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
    var service, param, response;
    return _regeneratorRuntime().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          param = _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].queryStringFromJson({
            redirectUrl: window.location.href
          });
          _context4.prev = 2;
          _context4.next = 5;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].lineLogin + param
          });
        case 5:
          response = _context4.sent;
          if (!response.error) {
            console.log(response.data);
            window.location.href = response.data;
          }
          console.log('Response:', response);
          _context4.next = 13;
          break;
        case 10:
          _context4.prev = 10;
          _context4.t0 = _context4["catch"](2);
          console.error('Login failed:', _context4.t0);
        case 13:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[2, 10]]);
  }));
  return _lineLogin.apply(this, arguments);
}
function fetchAccessToken(_x) {
  return _fetchAccessToken.apply(this, arguments);
}
function _fetchAccessToken() {
  _fetchAccessToken = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5(sessionid) {
    var service, param, response;
    return _regeneratorRuntime().wrap(function _callee5$(_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          param = _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].queryStringFromJson({
            sessionId: sessionid
          });
          _context5.prev = 2;
          _context5.next = 5;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].lineVerify + param
          });
        case 5:
          response = _context5.sent;
          _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].setCookie({
            key: 'accessToken',
            value: response.data.accessToken
          });
          pushToHome();
          console.log('Response:', response);
          _context5.next = 14;
          break;
        case 11:
          _context5.prev = 11;
          _context5.t0 = _context5["catch"](2);
          console.error('Login failed:', _context5.t0);
        case 14:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[2, 11]]);
  }));
  return _fetchAccessToken.apply(this, arguments);
}
function setLogin() {
  var backBtn = document.querySelector('.back-btn');
  var inputField = document.querySelector('.input-field');
  var inputDesc = document.querySelector('.input-desc');
  var inputLoginM = document.querySelector('.input-login.mobile');
  var inputLoginL = document.querySelector('.input-login.line');
  var loginInput = document.querySelector('.login-input');
  var loginPolicy = document.querySelector('#policy');
  var loginButton = document.querySelector('.login-button.mobile');
  var loginBottom = document.querySelector('.login-bottom');
  var loginChange = document.querySelector('.login-change.line');
  var otpInput = document.querySelector('.otp-input');
  var otpMobile = document.querySelector('.otp-mobile');
  var otpTimer = document.querySelector('.otp-timer');
  var otpCode = document.querySelector('.otp-code');
  console.log('in login setting');

  // console.log('readOnly:', inputField.readOnly)
  // console.log('disabled:', inputField.disabled)

  var policyVal = false;
  var mobileNumber = '';
  inputField.removeEventListener;
  loginPolicy.removeEventListener;
  loginButton.removeEventListener;
  backBtn.style.display = 'none';
  inputLoginM.style.display = 'block';
  inputLoginL.style.display = 'none';
  otpMobile.style.display = 'none';
  loginBottom.style.display = 'block';
  loginInput.style.display = 'flex';
  inputDesc.innerHTML = 'Please verify your phone number then accept Privacy Policy and Term &amp; Conditions';
  otpInput.style.display = 'none';
  otpTimer.style.display = 'none';
  otpCode.style.display = 'none';
  loginButton.disabled = true;
  console.log(inputField);
  inputField.addEventListener('input', function () {
    inputField.value = inputField.value.replace(/\D/g, '').slice(0, 10);
    mobileNumber = inputField.value;
    if (mobileNumber.length === 10 && mobileNumber.startsWith('0')) {
      mobileNumber = mobileNumber.slice(1);
    }
    console.log(mobileNumber);
  });
  loginPolicy.addEventListener('click', function () {
    policyVal = loginPolicy.checked;
    loginButton.disabled = false;
  });
  loginButton.addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
    var otpFields;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          console.log('c');
          loginButton.disabled = true;
          if (!(policyVal && mobileNumber.length >= 9)) {
            _context2.next = 14;
            break;
          }
          _context2.next = 5;
          return sendMobileLogin({
            isCheck: policyVal,
            mobileNumber: mobileNumber
          });
        case 5:
          loginInput.style.display = 'none';
          inputDesc.innerHTML = 'Please check your sms on your phone \n and verify OTP number 6 digits';
          otpInput.style.display = 'flex';
          otpMobile.innerHTML = 'Your mobile number : 0' + mobileNumber.slice(0, 1) + 'xxxxx' + mobileNumber.slice(mobileNumber.length - 2);
          otpMobile.style.display = 'block';
          loginBottom.style.display = 'none';
          otpFields = Array.from(document.querySelectorAll('.otp-field'));
          otpFields.forEach(function (field, index) {
            field.value = '';
            field.style.border = 'calc((0.3 * var(--perwidth))) solid #dddddd';
          });
          setOTP();
        case 14:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  })));
  loginChange.addEventListener('click', function () {
    inputLoginM.style.display = 'none';
    inputLoginL.style.display = 'block';
    loginBottom.style.display = 'none';
  });
}
function sendMobileLogin(_x2) {
  return _sendMobileLogin.apply(this, arguments);
}
function _sendMobileLogin() {
  _sendMobileLogin = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6(_ref3) {
    var isCheck, mobileNumber, service, response;
    return _regeneratorRuntime().wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          isCheck = _ref3.isCheck, mobileNumber = _ref3.mobileNumber;
          mobileNumber = '+66' + mobileNumber;
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          _context6.prev = 3;
          _context6.next = 6;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].mobileLogin,
            body: {
              mobileNo: mobileNumber
            }
          });
        case 6:
          response = _context6.sent;
          console.log('Response:', response);
          _util_storage_js__WEBPACK_IMPORTED_MODULE_5__["default"].setLogin({
            mobile: mobileNumber,
            code: response.data.otp.refno,
            token: response.data.otp.token
          });
          _context6.next = 14;
          break;
        case 11:
          _context6.prev = 11;
          _context6.t0 = _context6["catch"](3);
          console.error('Login failed:', _context6.t0);
        case 14:
          console.log(isCheck, mobileNumber);
        case 15:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[3, 11]]);
  }));
  return _sendMobileLogin.apply(this, arguments);
}
var remaining = 60;
function setOTP() {
  var backBtn = document.querySelector('.back-btn');
  var otpTimer = document.querySelector('.otp-timer');
  var otpCode = document.querySelector('.otp-code');
  var otpFields = Array.from(document.querySelectorAll('.otp-field'));
  backBtn.style.display = 'block';
  otpTimer.style.display = 'block';
  otpCode.style.display = 'block';
  remaining = 60;
  var loginData = _util_storage_js__WEBPACK_IMPORTED_MODULE_5__["default"].getLogin();
  otpCode.innerHTML = 'Ref Code : ' + loginData.code;
  otpTimer.innerHTML = 'Expire in ' + remaining + ' sec';
  var interval = setInterval(function () {
    remaining--;
    otpTimer.innerHTML = 'Expire in ' + remaining + ' sec';
    if (remaining <= 0) {
      clearInterval(interval);
      otpTimer.innerHTML = 'Code expired <span>Resend code</span>';
      var _handleResend = /*#__PURE__*/function () {
        var _ref4 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
          var mobile;
          return _regeneratorRuntime().wrap(function _callee3$(_context3) {
            while (1) switch (_context3.prev = _context3.next) {
              case 0:
                mobile = loginData.mobile.slice(3);
                _context3.next = 3;
                return sendMobileLogin({
                  isCheck: true,
                  mobileNumber: mobile
                });
              case 3:
                remaining = 60;
                setOTP();
                otpTimer.removeEventListener('click', _handleResend);
              case 6:
              case "end":
                return _context3.stop();
            }
          }, _callee3);
        }));
        return function handleResend() {
          return _ref4.apply(this, arguments);
        };
      }();
      otpTimer.addEventListener('click', _handleResend);
    }
  }, 1000);
  backBtn.addEventListener('click', function () {
    setLogin();
  });
  otpFields.forEach(function (field, index) {
    field.removeEventListener;
    field.addEventListener('input', function (e) {
      var value = e.target.value;
      field.value = value.slice(0, 1);
      if (value.length === 1 && index < otpFields.length - 1) {
        otpFields[index + 1].focus();
      }
      var otpValue = otpFields.map(function (f) {
        return f.value;
      }).join('');
      if (otpValue.length === otpFields.length && otpFields.every(function (f) {
        return f.value.length === 1;
      })) {
        handleOtpSubmit(otpValue);
      }
    });
    field.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
        otpFields[index - 1].focus();
      }
    });
  });
}
function handleOtpSubmit(_x3) {
  return _handleOtpSubmit.apply(this, arguments);
}
function _handleOtpSubmit() {
  _handleOtpSubmit = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee7(otpValue) {
    var otpFields, service, loginData, response, alert;
    return _regeneratorRuntime().wrap(function _callee7$(_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          otpFields = Array.from(document.querySelectorAll('.otp-field'));
          console.log('OTP Submitted:', otpValue);
          service = new _api_networkservice_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
          loginData = _util_storage_js__WEBPACK_IMPORTED_MODULE_5__["default"].getLogin();
          _context7.prev = 4;
          _context7.next = 7;
          return service.postMethod({
            api: _api_networkapi_js__WEBPACK_IMPORTED_MODULE_0__["default"].mobileVerify,
            body: {
              mobileNo: loginData.mobile,
              token: loginData.token,
              pin: "".concat(otpValue)
            }
          });
        case 7:
          response = _context7.sent;
          console.log('Response:', response);
          if (response.code == 'USR001') {
            otpFields.forEach(function (field, index) {
              field.value = '';
            });
            _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].setCookie({
              key: 'accessToken',
              value: response.data.accessToken
            });
            (0,_util_router_js__WEBPACK_IMPORTED_MODULE_4__.push)({
              route: '/register'
            });
          } else if (response.code == 'OTP002') {
            otpFields.forEach(function (field, index) {
              field.style.border = 'calc((0.3 * var(--perwidth))) solid #ef1414';
            });
            alert = new _util_alert_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
            alert.setError({
              header: 'Error Topic',
              desc: response.message
            });
          } else {
            _util_cookie_js__WEBPACK_IMPORTED_MODULE_3__["default"].setCookie({
              key: 'accessToken',
              value: response.data.accessToken
            });
            pushToHome();
          }
          _context7.next = 15;
          break;
        case 12:
          _context7.prev = 12;
          _context7.t0 = _context7["catch"](4);
          console.error('Login failed:', _context7.t0);
        case 15:
        case "end":
          return _context7.stop();
      }
    }, _callee7, null, [[4, 12]]);
  }));
  return _handleOtpSubmit.apply(this, arguments);
}
function pushToHome() {
  window.scrollTo(0, 0);
  (0,_util_router_js__WEBPACK_IMPORTED_MODULE_4__.push)({
    route: '/'
  });
}
window.addEventListener('DOMContentLoaded', function () {
  console.log('b');
  initLogin();
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (initLogin);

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
//# sourceMappingURL=assets_js_login_login_js.bundle.js.map