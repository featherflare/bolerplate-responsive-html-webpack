/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./assets/js/util/router.js":
/*!**********************************!*\
  !*** ./assets/js/util/router.js ***!
  \**********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   pop: () => (/* binding */ pop),
/* harmony export */   push: () => (/* binding */ push),
/* harmony export */   router: () => (/* binding */ router)
/* harmony export */ });
var routes = {
  '/': 'index.html',
  '/booking': 'screen/booking/booking.html',
  '/booking/confirm': 'booking-confirm.html',
  '/booking/select': 'booking-select.html',
  '/booking/select-coach': 'booking-select-coach.html',
  '/login': 'screen/login/login.html',
  '/register': 'screen/login/register.html',
  '/payment': 'screen/payment/payment.html',
  '/proclass': 'screen/proclass/proclass.html',
  '/propack': 'screen/propack/propack.html',
  '/topup': 'screen/topup/topup.html'
};
function router() {
  var path = location.hash.replace('#', '') || '/';
  var route = routes[path];
  if (route) {
    fetch(route).then(function (res) {
      return res.text();
    }).then(function (html) {
      document.body.innerHTML = html;
    });
  } else {
    document.body.innerHTML = "<h1>404 Not Found</h1>";
  }
}
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
function push(_ref) {
  var route = _ref.route,
    event = _ref.event;
  if (event) event.preventDefault();
  location.hash = route;
}
function pop(_ref2) {
  var steps = _ref2.steps,
    event = _ref2.event;
  if (event) event.preventDefault();
  history.go(-steps);
}


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _assets_js_util_router_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../assets/js/util/router.js */ "./assets/js/util/router.js");

console.log('test');
function init() {
  (0,_assets_js_util_router_js__WEBPACK_IMPORTED_MODULE_0__.push)({
    route: '/login'
  });
}
init();
})();

/******/ })()
;
//# sourceMappingURL=main.bundle.js.map