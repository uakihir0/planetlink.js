import {
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString,
  VOID3gxj6tk5isa35 as VOID,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  equals2au1ep9vhcato as equals,
  FunctionAdapter3lcrrz3moet5b as FunctionAdapter,
  isInterface3d6p8outrmvmk as isInterface,
  Comparator2b3maoeh98xtg as Comparator,
  hashCodeq5arwsb9dgti as hashCode,
  compareValues1n2ayl87ihzfk as compareValues,
  sortedWith2csnbbb21k0lg as sortedWith,
  ArrayList3it5z8td81qkl as ArrayList,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  first58ocm7j58k3q as first,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  lazy2hsh8ze7j6ikd as lazy,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  KtMap140uvy3s5zad8 as KtMap,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  closeFinally1sadm0w9gt3u4 as closeFinally,
  AutoCloseable1l5p57f9lp7kv as AutoCloseable,
} from './kotlin-kotlin-stdlib.mjs';
import { CryptographyRandom$Default$getInstance1zramwb175hhz as CryptographyRandom$Default$getInstance } from './cryptography-kotlin-cryptography-random.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class CryptographyAlgorithm {}
class CryptographyAlgorithmId {
  constructor(name) {
    this.jpl_1 = name;
  }
}
class CryptographyProvider$Companion {
  kpl() {
    return CryptographySystem$getInstance().mpl();
  }
}
class CryptographyProvider {
  opl(identifier) {
    var tmp0_elvis_lhs = this.npl(identifier);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException.k1('Algorithm not found: ' + toString(identifier));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
}
class CryptographySystem {
  constructor() {
    CryptographySystem$instance = this;
    this.lpl_1 = new CryptographySystemImpl();
    loadProviders(this);
  }
  mpl() {
    return this.lpl_1.mpl();
  }
  vpl(provider, priority) {
    return this.lpl_1.vpl(provider, priority);
  }
}
class CryptographySystemImpl$CompositeProvider extends CryptographyProvider {
  constructor(providers) {
    super();
    this.wpl_1 = providers;
  }
  npl(identifier) {
    var tmp0 = this.wpl_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
      var _iterator__ex2g4s = tmp0.z3();
      while (_iterator__ex2g4s.a4()) {
        var element = _iterator__ex2g4s.b4();
        var result = element.npl(identifier);
        if (!(result == null)) {
          tmp$ret$0 = result;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
}
class CryptographySystemImpl$sam$kotlin_Comparator$0 {
  constructor(function_0) {
    this.xpl_1 = function_0;
  }
  hk(a, b) {
    return this.xpl_1(a, b);
  }
  compare(a, b) {
    return this.hk(a, b);
  }
  f7() {
    return this.xpl_1;
  }
  equals(other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.f7(), other.f7());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  hashCode() {
    return hashCode(this.f7());
  }
}
class CryptographySystemImpl {
  constructor() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.ppl_1 = LinkedHashMap.u7();
    this.qpl_1 = lazy(CryptographySystemImpl$CryptographySystemImpl$lazyRegisteredProviders$lambda(this));
    this.rpl_1 = null;
    this.spl_1 = lazy(CryptographySystemImpl$CryptographySystemImpl$lazyDefaultProvider$lambda(this));
    this.tpl_1 = null;
    this.upl_1 = lazy(CryptographySystemImpl$CryptographySystemImpl$lazyDefaultRandom$lambda(this));
  }
  mpl() {
    return this.spl_1.f5();
  }
  vpl(provider, priority) {
    // Inline function 'kotlin.require' call
    if (!(priority >= 0)) {
      var message = 'Priority must be greater or equal to 0';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_0 = this.ppl_1;
    // Inline function 'kotlin.require' call
    if (!!(isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).j6(priority)) {
      var message_0 = 'Provider with priority ' + priority + ' already registered. Every registered provider should have unique priority.';
      throw IllegalArgumentException.t(toString(message_0));
    }
    // Inline function 'kotlin.check' call
    if (!!this.qpl_1.mx()) {
      var message_1 = 'Cannot register provider after `getRegisteredProviders` was called';
      throw IllegalStateException.k1(toString(message_1));
    }
    // Inline function 'kotlin.collections.set' call
    this.ppl_1.w6(priority, provider);
  }
}
class AES$GCM$Companion extends CryptographyAlgorithmId {
  constructor() {
    AES$GCM$Companion$instance = null;
    super('AES-GCM');
    AES$GCM$Companion$instance = this;
  }
}
class AES$CTR$Companion extends CryptographyAlgorithmId {
  constructor() {
    AES$CTR$Companion$instance = null;
    super('AES-CTR');
    AES$CTR$Companion$instance = this;
  }
}
class AES$CBC$Companion extends CryptographyAlgorithmId {
  constructor() {
    AES$CBC$Companion$instance = null;
    super('AES-CBC');
    AES$CBC$Companion$instance = this;
  }
}
class AES$GCM {}
class AES$CTR {}
class AES$CBC {}
class SHA256 extends CryptographyAlgorithmId {
  constructor() {
    SHA256$instance = null;
    super('SHA-256');
    SHA256$instance = this;
  }
}
class SHA1 extends CryptographyAlgorithmId {
  constructor() {
    SHA1$instance = null;
    super('SHA-1');
    SHA1$instance = this;
  }
}
class SHA384 extends CryptographyAlgorithmId {
  constructor() {
    SHA384$instance = null;
    super('SHA-384');
    SHA384$instance = this;
  }
}
class SHA512 extends CryptographyAlgorithmId {
  constructor() {
    SHA512$instance = null;
    super('SHA-512');
    SHA512$instance = this;
  }
}
class ECDH$Companion extends CryptographyAlgorithmId {
  constructor() {
    ECDH$Companion$instance = null;
    super('ECDH');
    ECDH$Companion$instance = this;
  }
}
class ECDH {}
class ECDSA$Companion extends CryptographyAlgorithmId {
  constructor() {
    ECDSA$Companion$instance = null;
    super('ECDSA');
    ECDSA$Companion$instance = this;
  }
}
class ECDSA {}
class EdDSA$Companion extends CryptographyAlgorithmId {
  constructor() {
    EdDSA$Companion$instance = null;
    super('EdDSA');
    EdDSA$Companion$instance = this;
  }
}
class EdDSA {}
class HKDF$Companion extends CryptographyAlgorithmId {
  constructor() {
    HKDF$Companion$instance = null;
    super('HKDF');
    HKDF$Companion$instance = this;
  }
}
class HKDF {}
class HMAC$Companion extends CryptographyAlgorithmId {
  constructor() {
    HMAC$Companion$instance = null;
    super('HMAC');
    HMAC$Companion$instance = this;
  }
}
class HMAC {}
class PBKDF2$Companion extends CryptographyAlgorithmId {
  constructor() {
    PBKDF2$Companion$instance = null;
    super('PBKDF2');
    PBKDF2$Companion$instance = this;
  }
}
class PBKDF2 {}
class RSA$OAEP$Companion extends CryptographyAlgorithmId {
  constructor() {
    RSA$OAEP$Companion$instance = null;
    super('RSA-OAEP');
    RSA$OAEP$Companion$instance = this;
  }
}
class RSA$PSS$Companion extends CryptographyAlgorithmId {
  constructor() {
    RSA$PSS$Companion$instance = null;
    super('RSA-PSS');
    RSA$PSS$Companion$instance = this;
  }
}
class RSA$PKCS1$Companion extends CryptographyAlgorithmId {
  constructor() {
    RSA$PKCS1$Companion$instance = null;
    super('RSA-PKCS1-V1.5');
    RSA$PKCS1$Companion$instance = this;
  }
}
class RSA$OAEP {}
class RSA$PSS {}
class RSA$PKCS1 {}
class XDH$Companion extends CryptographyAlgorithmId {
  constructor() {
    XDH$Companion$instance = null;
    super('XDH');
    XDH$Companion$instance = this;
  }
}
class XDH {}
class Hasher {}
function hashBlocking(data) {
  var tmp0 = this.ypl();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.use' call
    var exception = null;
    try {
      tmp0.apm(data);
      tmp$ret$0 = tmp0.bpm();
      break $l$block;
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        exception = e;
        throw e;
      } else {
        throw $p;
      }
    }
    finally {
      closeFinally(tmp0, exception);
    }
  }
  return tmp$ret$0;
}
class UpdateFunction {}
function update$default(source, startIndex, endIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  endIndex = endIndex === VOID ? source.length : endIndex;
  var tmp;
  if ($super === VOID) {
    this.cpm(source, startIndex, endIndex);
    tmp = Unit$instance;
  } else {
    tmp = $super.cpm.call(this, source, startIndex, endIndex);
  }
  return tmp;
}
//endregion
var CryptographyProvider$Companion$instance;
var CryptographySystem$instance;
function CryptographySystem$getInstance() {
  if (CryptographySystem$instance === VOID)
    new CryptographySystem();
  return CryptographySystem$instance;
}
function CryptographySystemImpl$CryptographySystemImpl$lazyRegisteredProviders$lambda$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.e5();
  var tmp$ret$2 = b.e5();
  return compareValues(tmp, tmp$ret$2);
}
function CryptographySystemImpl$CryptographySystemImpl$lazyRegisteredProviders$lambda(this$0) {
  return () => {
    // Inline function 'kotlin.collections.sortedBy' call
    var this_0 = this$0.ppl_1.d5();
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp = CryptographySystemImpl$CryptographySystemImpl$lazyRegisteredProviders$lambda$lambda;
    var tmp$ret$1 = new CryptographySystemImpl$sam$kotlin_Comparator$0(tmp);
    // Inline function 'kotlin.collections.map' call
    var this_1 = sortedWith(this_0, tmp$ret$1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.o4(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s = this_1.z3();
    while (_iterator__ex2g4s.a4()) {
      var item = _iterator__ex2g4s.b4();
      var tmp$ret$4 = item.f5().f5();
      destination.p4(tmp$ret$4);
    }
    return destination;
  };
}
function CryptographySystemImpl$CryptographySystemImpl$lazyDefaultProvider$lambda(this$0) {
  return () => {
    var tmp0_elvis_lhs = this$0.rpl_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.let' call
      var it = this$0.qpl_1.f5();
      switch (it.r4()) {
        case 0:
          // Inline function 'kotlin.error' call

          var message = 'No providers registered. Please provide a dependency or register provider explicitly';
          throw IllegalStateException.k1(toString(message));
        case 1:
          var tmp_0 = first(it);
          break;
        default:
          tmp_0 = new CryptographySystemImpl$CompositeProvider(it);
          break;
      }
      tmp = tmp_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
}
function CryptographySystemImpl$CryptographySystemImpl$lazyDefaultRandom$lambda(this$0) {
  return () => {
    var tmp0_elvis_lhs = this$0.tpl_1;
    return tmp0_elvis_lhs == null ? CryptographyRandom$Default$getInstance() : tmp0_elvis_lhs;
  };
}
var AES$Key$Format$static_init_state;
var AES$GCM$Companion$instance;
function AES$GCM$Companion$getInstance() {
  AES$GCM$static_init();
  return AES$GCM$Companion$instance;
}
var AES$GCM$static_init_state;
function AES$GCM$static_init() {
  var state = AES$GCM$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(AES$GCM);
  }
  AES$GCM$static_init_state = 0;
  try {
    if (AES$GCM$Companion$instance === VOID)
      new AES$GCM$Companion();
  } catch ($p) {
    var reason = $p;
    AES$GCM$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var AES$CCM$static_init_state;
var AES$CTR$Companion$instance;
function AES$CTR$Companion$getInstance() {
  AES$CTR$static_init();
  return AES$CTR$Companion$instance;
}
var AES$CTR$static_init_state;
function AES$CTR$static_init() {
  var state = AES$CTR$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(AES$CTR);
  }
  AES$CTR$static_init_state = 0;
  try {
    if (AES$CTR$Companion$instance === VOID)
      new AES$CTR$Companion();
  } catch ($p) {
    var reason = $p;
    AES$CTR$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var AES$CBC$Companion$instance;
function AES$CBC$Companion$getInstance() {
  AES$CBC$static_init();
  return AES$CBC$Companion$instance;
}
var AES$CBC$static_init_state;
function AES$CBC$static_init() {
  var state = AES$CBC$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(AES$CBC);
  }
  AES$CBC$static_init_state = 0;
  try {
    if (AES$CBC$Companion$instance === VOID)
      new AES$CBC$Companion();
  } catch ($p) {
    var reason = $p;
    AES$CBC$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var AES$CMAC$static_init_state;
var AES$ECB$static_init_state;
var AES$OFB$static_init_state;
var AES$CFB$static_init_state;
var AES$CFB8$static_init_state;
var SHA256$instance;
function SHA256$getInstance() {
  if (SHA256$instance === VOID)
    new SHA256();
  return SHA256$instance;
}
var SHA1$instance;
function SHA1$getInstance() {
  if (SHA1$instance === VOID)
    new SHA1();
  return SHA1$instance;
}
var SHA384$instance;
function SHA384$getInstance() {
  if (SHA384$instance === VOID)
    new SHA384();
  return SHA384$instance;
}
var SHA512$instance;
function SHA512$getInstance() {
  if (SHA512$instance === VOID)
    new SHA512();
  return SHA512$instance;
}
var EC$PublicKey$Format$RAW$Uncompressed$static_init_state;
var EC$PublicKey$Format$RAW$Compressed$static_init_state;
var EC$PublicKey$Format$RAW$static_init_state;
var EC$PrivateKey$Format$DER$Generic$static_init_state;
var EC$PrivateKey$Format$DER$SEC1$static_init_state;
var EC$PrivateKey$Format$DER$static_init_state;
var EC$PrivateKey$Format$PEM$Generic$static_init_state;
var EC$PrivateKey$Format$PEM$SEC1$static_init_state;
var EC$PrivateKey$Format$PEM$static_init_state;
var ECDH$Companion$instance;
function ECDH$Companion$getInstance() {
  ECDH$static_init();
  return ECDH$Companion$instance;
}
var ECDH$static_init_state;
function ECDH$static_init() {
  var state = ECDH$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(ECDH);
  }
  ECDH$static_init_state = 0;
  try {
    if (ECDH$Companion$instance === VOID)
      new ECDH$Companion();
  } catch ($p) {
    var reason = $p;
    ECDH$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var ECDSA$Companion$instance;
function ECDSA$Companion$getInstance() {
  ECDSA$static_init();
  return ECDSA$Companion$instance;
}
var ECDSA$SignatureFormat$static_init_state;
var ECDSA$static_init_state;
function ECDSA$static_init() {
  var state = ECDSA$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(ECDSA);
  }
  ECDSA$static_init_state = 0;
  try {
    if (ECDSA$Companion$instance === VOID)
      new ECDSA$Companion();
  } catch ($p) {
    var reason = $p;
    ECDSA$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var EdDSA$Companion$instance;
function EdDSA$Companion$getInstance() {
  EdDSA$static_init();
  return EdDSA$Companion$instance;
}
var EdDSA$Curve$static_init_state;
var EdDSA$static_init_state;
function EdDSA$static_init() {
  var state = EdDSA$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(EdDSA);
  }
  EdDSA$static_init_state = 0;
  try {
    if (EdDSA$Companion$instance === VOID)
      new EdDSA$Companion();
  } catch ($p) {
    var reason = $p;
    EdDSA$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var HKDF$Companion$instance;
function HKDF$Companion$getInstance() {
  HKDF$static_init();
  return HKDF$Companion$instance;
}
var HKDF$static_init_state;
function HKDF$static_init() {
  var state = HKDF$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HKDF);
  }
  HKDF$static_init_state = 0;
  try {
    if (HKDF$Companion$instance === VOID)
      new HKDF$Companion();
  } catch ($p) {
    var reason = $p;
    HKDF$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var HMAC$Companion$instance;
function HMAC$Companion$getInstance() {
  HMAC$static_init();
  return HMAC$Companion$instance;
}
var HMAC$Key$Format$static_init_state;
var HMAC$static_init_state;
function HMAC$static_init() {
  var state = HMAC$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HMAC);
  }
  HMAC$static_init_state = 0;
  try {
    if (HMAC$Companion$instance === VOID)
      new HMAC$Companion();
  } catch ($p) {
    var reason = $p;
    HMAC$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var PBKDF2$Companion$instance;
function PBKDF2$Companion$getInstance() {
  PBKDF2$static_init();
  return PBKDF2$Companion$instance;
}
var PBKDF2$static_init_state;
function PBKDF2$static_init() {
  var state = PBKDF2$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(PBKDF2);
  }
  PBKDF2$static_init_state = 0;
  try {
    if (PBKDF2$Companion$instance === VOID)
      new PBKDF2$Companion();
  } catch ($p) {
    var reason = $p;
    PBKDF2$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var RSA$PublicKey$Format$DER$Generic$static_init_state;
var RSA$PublicKey$Format$DER$PKCS1$static_init_state;
var RSA$PublicKey$Format$DER$static_init_state;
var RSA$PublicKey$Format$PEM$Generic$static_init_state;
var RSA$PublicKey$Format$PEM$PKCS1$static_init_state;
var RSA$PublicKey$Format$PEM$static_init_state;
var RSA$PrivateKey$Format$DER$Generic$static_init_state;
var RSA$PrivateKey$Format$DER$PKCS1$static_init_state;
var RSA$PrivateKey$Format$DER$static_init_state;
var RSA$PrivateKey$Format$PEM$Generic$static_init_state;
var RSA$PrivateKey$Format$PEM$PKCS1$static_init_state;
var RSA$PrivateKey$Format$PEM$static_init_state;
var RSA$OAEP$Companion$instance;
function RSA$OAEP$Companion$getInstance() {
  RSA$OAEP$static_init();
  return RSA$OAEP$Companion$instance;
}
var RSA$OAEP$static_init_state;
function RSA$OAEP$static_init() {
  var state = RSA$OAEP$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(RSA$OAEP);
  }
  RSA$OAEP$static_init_state = 0;
  try {
    if (RSA$OAEP$Companion$instance === VOID)
      new RSA$OAEP$Companion();
  } catch ($p) {
    var reason = $p;
    RSA$OAEP$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var RSA$PSS$Companion$instance;
function RSA$PSS$Companion$getInstance() {
  RSA$PSS$static_init();
  return RSA$PSS$Companion$instance;
}
var RSA$PSS$static_init_state;
function RSA$PSS$static_init() {
  var state = RSA$PSS$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(RSA$PSS);
  }
  RSA$PSS$static_init_state = 0;
  try {
    if (RSA$PSS$Companion$instance === VOID)
      new RSA$PSS$Companion();
  } catch ($p) {
    var reason = $p;
    RSA$PSS$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var RSA$PKCS1$Companion$instance;
function RSA$PKCS1$Companion$getInstance() {
  RSA$PKCS1$static_init();
  return RSA$PKCS1$Companion$instance;
}
var RSA$PKCS1$static_init_state;
function RSA$PKCS1$static_init() {
  var state = RSA$PKCS1$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(RSA$PKCS1);
  }
  RSA$PKCS1$static_init_state = 0;
  try {
    if (RSA$PKCS1$Companion$instance === VOID)
      new RSA$PKCS1$Companion();
  } catch ($p) {
    var reason = $p;
    RSA$PKCS1$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var RSA$RAW$static_init_state;
var XDH$Companion$instance;
function XDH$Companion$getInstance() {
  XDH$static_init();
  return XDH$Companion$instance;
}
var XDH$Curve$static_init_state;
var XDH$static_init_state;
function XDH$static_init() {
  var state = XDH$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(XDH);
  }
  XDH$static_init_state = 0;
  try {
    if (XDH$Companion$instance === VOID)
      new XDH$Companion();
  } catch ($p) {
    var reason = $p;
    XDH$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function loadProviders(_this__u8e3s4) {
}
//region block: post-declaration
initMetadataForInterface(CryptographyAlgorithm, 'CryptographyAlgorithm');
initMetadataForClass(CryptographyAlgorithmId, 'CryptographyAlgorithmId');
initMetadataForCompanion(CryptographyProvider$Companion);
initMetadataForClass(CryptographyProvider, 'CryptographyProvider');
initMetadataForObject(CryptographySystem, 'CryptographySystem');
initMetadataForClass(CryptographySystemImpl$CompositeProvider, 'CompositeProvider');
initMetadataForClass(CryptographySystemImpl$sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(CryptographySystemImpl, 'CryptographySystemImpl', CryptographySystemImpl);
initMetadataForCompanion(AES$GCM$Companion);
initMetadataForCompanion(AES$CTR$Companion);
initMetadataForCompanion(AES$CBC$Companion);
initMetadataForInterface(AES$GCM, 'GCM', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForInterface(AES$CTR, 'CTR', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForInterface(AES$CBC, 'CBC', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForObject(SHA256, 'SHA256');
initMetadataForObject(SHA1, 'SHA1');
initMetadataForObject(SHA384, 'SHA384');
initMetadataForObject(SHA512, 'SHA512');
initMetadataForCompanion(ECDH$Companion);
initMetadataForInterface(ECDH, 'ECDH', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForCompanion(ECDSA$Companion);
initMetadataForInterface(ECDSA, 'ECDSA', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForCompanion(EdDSA$Companion);
initMetadataForInterface(EdDSA, 'EdDSA', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForCompanion(HKDF$Companion);
initMetadataForInterface(HKDF, 'HKDF', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForCompanion(HMAC$Companion);
initMetadataForInterface(HMAC, 'HMAC', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForCompanion(PBKDF2$Companion);
initMetadataForInterface(PBKDF2, 'PBKDF2', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForCompanion(RSA$OAEP$Companion);
initMetadataForCompanion(RSA$PSS$Companion);
initMetadataForCompanion(RSA$PKCS1$Companion);
initMetadataForInterface(RSA$OAEP, 'OAEP', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForInterface(RSA$PSS, 'PSS', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForInterface(RSA$PKCS1, 'PKCS1', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForCompanion(XDH$Companion);
initMetadataForInterface(XDH, 'XDH', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForInterface(Hasher, 'Hasher', VOID, VOID, VOID, [1]);
initMetadataForInterface(UpdateFunction, 'UpdateFunction', VOID, VOID, [AutoCloseable]);
//endregion
//region block: init
CryptographyProvider$Companion$instance = new CryptographyProvider$Companion();
AES$Key$Format$static_init_state = 1;
AES$GCM$static_init_state = 1;
AES$CCM$static_init_state = 1;
AES$CTR$static_init_state = 1;
AES$CBC$static_init_state = 1;
AES$CMAC$static_init_state = 1;
AES$ECB$static_init_state = 1;
AES$OFB$static_init_state = 1;
AES$CFB$static_init_state = 1;
AES$CFB8$static_init_state = 1;
EC$PublicKey$Format$RAW$Uncompressed$static_init_state = 1;
EC$PublicKey$Format$RAW$Compressed$static_init_state = 1;
EC$PublicKey$Format$RAW$static_init_state = 1;
EC$PrivateKey$Format$DER$Generic$static_init_state = 1;
EC$PrivateKey$Format$DER$SEC1$static_init_state = 1;
EC$PrivateKey$Format$DER$static_init_state = 1;
EC$PrivateKey$Format$PEM$Generic$static_init_state = 1;
EC$PrivateKey$Format$PEM$SEC1$static_init_state = 1;
EC$PrivateKey$Format$PEM$static_init_state = 1;
ECDH$static_init_state = 1;
ECDSA$SignatureFormat$static_init_state = 1;
ECDSA$static_init_state = 1;
EdDSA$Curve$static_init_state = 1;
EdDSA$static_init_state = 1;
HKDF$static_init_state = 1;
HMAC$Key$Format$static_init_state = 1;
HMAC$static_init_state = 1;
PBKDF2$static_init_state = 1;
RSA$PublicKey$Format$DER$Generic$static_init_state = 1;
RSA$PublicKey$Format$DER$PKCS1$static_init_state = 1;
RSA$PublicKey$Format$DER$static_init_state = 1;
RSA$PublicKey$Format$PEM$Generic$static_init_state = 1;
RSA$PublicKey$Format$PEM$PKCS1$static_init_state = 1;
RSA$PublicKey$Format$PEM$static_init_state = 1;
RSA$PrivateKey$Format$DER$Generic$static_init_state = 1;
RSA$PrivateKey$Format$DER$PKCS1$static_init_state = 1;
RSA$PrivateKey$Format$DER$static_init_state = 1;
RSA$PrivateKey$Format$PEM$Generic$static_init_state = 1;
RSA$PrivateKey$Format$PEM$PKCS1$static_init_state = 1;
RSA$PrivateKey$Format$PEM$static_init_state = 1;
RSA$OAEP$static_init_state = 1;
RSA$PSS$static_init_state = 1;
RSA$PKCS1$static_init_state = 1;
RSA$RAW$static_init_state = 1;
XDH$Curve$static_init_state = 1;
XDH$static_init_state = 1;
//endregion
//region block: exports
export {
  AES$CBC as AES$CBC2h2h8s8tnsyrv,
  AES$CTR as AES$CTRvt7y0f8sa7ru,
  AES$GCM as AES$GCM1wgezbeyqt6ek,
  ECDH as ECDH17qsxfyh2w2kx,
  ECDSA as ECDSA2k4h5dy13ymhd,
  EdDSA as EdDSA1o9g8iwezbad1,
  HKDF as HKDF3esr2gg2i2i1w,
  HMAC as HMACyk6yj2a8emt0,
  PBKDF2 as PBKDF23th21sw2r56lb,
  RSA$OAEP as RSA$OAEP1wqbcfon16n7a,
  RSA$PKCS1 as RSA$PKCS11yl69stm7ik9c,
  RSA$PSS as RSA$PSS31bzeflfm4ta8,
  XDH as XDH1b5ej3lhg5pg4,
  Hasher as Hashera1nteuzom60c,
  CryptographyAlgorithm as CryptographyAlgorithmhhdrgo7p9qei,
  CryptographyProvider as CryptographyProviderwgv0x40nzvjc,
  AES$CBC$Companion$getInstance as AES$CBC$Companion$getInstance1har8a7t18iqu,
  AES$CTR$Companion$getInstance as AES$CTR$Companion$getInstanceg8lp1ei5pw1i,
  AES$GCM$Companion$getInstance as AES$GCM$Companion$getInstance1hhiq6dkqkxmn,
  ECDH$Companion$getInstance as ECDH$Companion$getInstance2bz1ki9klkifr,
  ECDSA$Companion$getInstance as ECDSA$Companion$getInstance38xsqxw2twd8s,
  EdDSA$Companion$getInstance as EdDSA$Companion$getInstance3uo1munv0897j,
  HKDF$Companion$getInstance as HKDF$Companion$getInstance3rel27rzmvldh,
  HMAC$Companion$getInstance as HMAC$Companion$getInstance3n2d9r31tjmkn,
  PBKDF2$Companion$getInstance as PBKDF2$Companion$getInstance5z6vvchdk8hn,
  RSA$OAEP$Companion$getInstance as RSA$OAEP$Companion$getInstancely5gjzor8ajf,
  RSA$PKCS1$Companion$getInstance as RSA$PKCS1$Companion$getInstance10llrkthwp34h,
  RSA$PSS$Companion$getInstance as RSA$PSS$Companion$getInstance3tnz80l6pgyha,
  SHA1$getInstance as SHA1$getInstance1rjs1ojrxlu80,
  SHA256$getInstance as SHA256$getInstance2a5z243btaw78,
  SHA384$getInstance as SHA384$getInstance3debhkblmoqb,
  SHA512$getInstance as SHA512$getInstance1jn3pm22cl2h,
  XDH$Companion$getInstance as XDH$Companion$getInstance2bdqr44yo2gig,
  CryptographyProvider$Companion$instance as CryptographyProvider$Companion$instance3n246glqc666k,
  CryptographySystem$getInstance as CryptographySystem$getInstance4e2ihcoisse,
  AES$CBC$static_init as AES$CBC$static_init37eduy9o425kg,
  AES$CTR$static_init as AES$CTR$static_init2ndgezaizskf2,
  AES$GCM$static_init as AES$GCM$static_init2w0mcssz8h2ep,
  ECDH$static_init as ECDH$static_init2oks0z8b6n9m9,
  ECDSA$static_init as ECDSA$static_initwo1ugd76eafy,
  EdDSA$static_init as EdDSA$static_init2rn7m828pxq61,
  HKDF$static_init as HKDF$static_init2adej39kfqyeh,
  HMAC$static_init as HMAC$static_initevh9cgw5d10n,
  PBKDF2$static_init as PBKDF2$static_init19eq0e9sj9xkb,
  RSA$OAEP$static_init as RSA$OAEP$static_init1pn4ptyzc0wzt,
  RSA$PKCS1$static_init as RSA$PKCS1$static_init2k3adojdfewl8,
  RSA$PSS$static_init as RSA$PSS$static_init170a1xfwl2dth,
  XDH$static_init as XDH$static_init18b8wtnvfbegd,
};
//endregion

//# sourceMappingURL=cryptography-kotlin-cryptography-core.mjs.map
