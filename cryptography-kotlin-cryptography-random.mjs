import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  Random$static_initkrtie7v954jl as Random$static_init,
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  Random24dxadk52mliy as Random,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class CryptographyRandom extends Random {
  constructor() {
    return new.target.cpl();
  }
  static cpl() {
    CryptographyRandom$Default$getInstance();
    CryptographyRandom$static_init();
    return this.gs();
  }
}
class AbstractRandom extends CryptographyRandom {
  constructor() {
    return new.target.bpl();
  }
  static bpl() {
    AbstractRandom$static_init();
    return this.cpl();
  }
  hs(bitCount) {
    var numBytes = (bitCount + 7 | 0) / 8 | 0;
    var b = this.os(numBytes);
    var next = 0;
    var inductionVariable = 0;
    if (inductionVariable < numBytes)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        next = (next << 8) + (b[i] & 255) | 0;
      }
       while (inductionVariable < numBytes);
    return next >>> (imul(numBytes, 8) - bitCount | 0) | 0;
  }
  ns(array) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    if (!(array.length === 0)) {
      this.dpl(array);
    }
    return array;
  }
}
class CryptographyRandom$Default extends CryptographyRandom {
  constructor() {
    return new.target.fpl();
  }
  static fpl() {
    CryptographyRandom$Default$instance = null;
    var $this = this.cpl();
    CryptographyRandom$Default$instance = $this;
    $this.epl_1 = defaultCryptographyRandom();
    return $this;
  }
  hs(bitCount) {
    return this.epl_1.hs(bitCount);
  }
  un() {
    return this.epl_1.un();
  }
  x4(until) {
    return this.epl_1.x4(until);
  }
  is(from, until) {
    return this.epl_1.is(from, until);
  }
  js() {
    return this.epl_1.js();
  }
  ks(until) {
    return this.epl_1.ks(until);
  }
  ls(from, until) {
    return this.epl_1.ls(from, until);
  }
  ms() {
    return this.epl_1.ms();
  }
  ns(array) {
    return this.epl_1.ns(array);
  }
  os(size) {
    return this.epl_1.os(size);
  }
  ps(array, fromIndex, toIndex) {
    return this.epl_1.ps(array, fromIndex, toIndex);
  }
}
class WebCryptoCryptographyRandom extends AbstractRandom {
  constructor() {
    return new.target.ipl();
  }
  static ipl() {
    WebCryptoCryptographyRandom$instance = null;
    WebCryptoCryptographyRandom$static_init();
    var $this = this.bpl();
    WebCryptoCryptographyRandom$instance = $this;
    $this.gpl_1 = 65536;
    $this.hpl_1 = getCrypto();
    return $this;
  }
  dpl(array) {
    // Inline function 'dev.whyoleg.cryptography.random.useAsInt8Array' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    WebCryptoCryptographyRandom$fillBytes(this, array);
    return Unit$instance;
  }
}
//endregion
var AbstractRandom$static_init_state;
function AbstractRandom$static_init() {
  var state = AbstractRandom$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(AbstractRandom);
  }
  AbstractRandom$static_init_state = 0;
  try {
    CryptographyRandom$static_init();
  } catch ($p) {
    var reason = $p;
    AbstractRandom$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var CryptographyRandom$Default$static_init_state;
var CryptographyRandom$Default$instance;
function CryptographyRandom$Default$getInstance() {
  CryptographyRandom$static_init();
  return CryptographyRandom$Default$instance;
}
var CryptographyRandom$static_init_state;
function CryptographyRandom$static_init() {
  var state = CryptographyRandom$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(CryptographyRandom);
  }
  CryptographyRandom$static_init_state = 0;
  try {
    Random$static_init();
    if (CryptographyRandom$Default$instance === VOID)
      CryptographyRandom$Default.fpl();
  } catch ($p) {
    var reason = $p;
    CryptographyRandom$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function defaultCryptographyRandom() {
  return WebCryptoCryptographyRandom$getInstance();
}
var WebCryptoCryptographyRandom$static_init_state;
function WebCryptoCryptographyRandom$static_init() {
  var state = WebCryptoCryptographyRandom$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoCryptographyRandom);
  }
  WebCryptoCryptographyRandom$static_init_state = 0;
  try {
    AbstractRandom$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoCryptographyRandom$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoCryptographyRandom$instance;
function WebCryptoCryptographyRandom$getInstance() {
  WebCryptoCryptographyRandom$static_init();
  if (WebCryptoCryptographyRandom$instance === VOID)
    WebCryptoCryptographyRandom.ipl();
  return WebCryptoCryptographyRandom$instance;
}
function WebCryptoCryptographyRandom$fillBytes($this, jsArray) {
  var size = jsArray.length;
  if (size <= 65536) {
    $this.hpl_1.getRandomValues(jsArray);
  } else {
    var filled = 0;
    do {
      // Inline function 'kotlin.comparisons.minOf' call
      var b = size - filled | 0;
      var chunkSize = Math.min(65536, b);
      $this.hpl_1.getRandomValues(jsArray.subarray(filled, filled + chunkSize | 0));
      filled = filled + chunkSize | 0;
    }
     while (filled < size);
  }
}
function getCrypto() {
  return globalThis ? globalThis.crypto : window.crypto || window.msCrypto;
}
//region block: post-declaration
initMetadataForClass(CryptographyRandom, 'CryptographyRandom');
initMetadataForClass(AbstractRandom, 'AbstractRandom');
initMetadataForObject(CryptographyRandom$Default, 'Default');
initMetadataForObject(WebCryptoCryptographyRandom, 'WebCryptoCryptographyRandom');
//endregion
//region block: init
AbstractRandom$static_init_state = 1;
CryptographyRandom$Default$static_init_state = 1;
CryptographyRandom$static_init_state = 1;
WebCryptoCryptographyRandom$static_init_state = 1;
//endregion
//region block: exports
export {
  CryptographyRandom$Default$getInstance as CryptographyRandom$Default$getInstance1zramwb175hhz,
};
//endregion

//# sourceMappingURL=cryptography-kotlin-cryptography-random.mjs.map
