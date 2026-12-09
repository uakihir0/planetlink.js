import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  VOID3gxj6tk5isa35 as VOID,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  toCharArray32huqyw9tt7kx as toCharArray,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  createThis2j2avj17cvnv2 as createThis,
  copyOfRange3alro60z4hhf8 as copyOfRange,
  getKClassFromExpression348iqjl4fnx2f as getKClassFromExpression,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  contentEquals1cdp6c846cfdi as contentEquals,
  contentHashCode25jw6rgkgywwr as contentHashCode,
  IndexOutOfBoundsException1qfr429iumro0 as IndexOutOfBoundsException,
  UByte$__init__impl__jlrdug9zztd2brjj2m as UByte$__init__impl__jlrdug,
  UByte$__get_data__impl__8eji49100nrznmlnqj as UByte$__get_data__impl__8eji49,
  compareTo3ankvs086tmwq as compareTo,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  StringBuildermazzzhj6kkai as StringBuilder,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  Comparable198qfk8pnblz0 as Comparable,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  decodeToString1x4faah2liw2p as decodeToString,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class ByteString$Companion {
  constructor() {
    ByteString$Companion$instance = this;
    this.y23_1 = ByteString.c24(new Int8Array(0), null);
    this.z23_1 = toCharArray('0123456789abcdef');
  }
  d24(byteArray) {
    return ByteString.c24(byteArray, null);
  }
}
class ByteString {
  constructor(data, dummy) {
    return new.target.c24(data, dummy);
  }
  static c24(data, dummy) {
    ByteString$Companion$getInstance();
    ByteString$static_init();
    var $this = createThis(this);
    $this.a24_1 = data;
    $this.b24_1 = 0;
    return $this;
  }
  static e24(data, startIndex, endIndex) {
    ByteString$Companion$getInstance();
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? data.length : endIndex;
    ByteString$static_init();
    return this.c24(copyOfRange(data, startIndex, endIndex), null);
  }
  r4() {
    return this.a24_1.length;
  }
  equals(other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof ByteString))
      THROW_CCE();
    if (!(other.a24_1.length === this.a24_1.length))
      return false;
    if (!(other.b24_1 === 0) && !(this.b24_1 === 0) && !(other.b24_1 === this.b24_1))
      return false;
    return contentEquals(this.a24_1, other.a24_1);
  }
  hashCode() {
    var hc = this.b24_1;
    if (hc === 0) {
      hc = contentHashCode(this.a24_1);
      this.b24_1 = hc;
    }
    return hc;
  }
  s4(index) {
    if (index < 0 || index >= this.r4())
      throw IndexOutOfBoundsException.f1('index (' + index + ') is out of byte string bounds: [0..' + this.r4() + ')');
    return this.a24_1[index];
  }
  j23(startIndex, endIndex) {
    checkIndices(this, startIndex, endIndex);
    var tmp;
    if (startIndex === endIndex) {
      tmp = ByteString$Companion$getInstance().y23_1;
    } else {
      tmp = ByteString.e24(this.a24_1, startIndex, endIndex);
    }
    return tmp;
  }
  f24(startIndex, endIndex, $super) {
    endIndex = endIndex === VOID ? this.r4() : endIndex;
    return $super === VOID ? this.j23(startIndex, endIndex) : $super.j23.call(this, startIndex, endIndex);
  }
  g24(other) {
    if (other === this)
      return 0;
    var localData = this.a24_1;
    var otherData = other.a24_1;
    var inductionVariable = 0;
    var tmp0 = this.r4();
    // Inline function 'kotlin.math.min' call
    var b = other.r4();
    var last = Math.min(tmp0, b);
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.toUByte' call
        var this_0 = localData[i];
        var tmp0_0 = UByte$__init__impl__jlrdug(this_0);
        // Inline function 'kotlin.toUByte' call
        var this_1 = otherData[i];
        // Inline function 'kotlin.UByte.compareTo' call
        var other_0 = UByte$__init__impl__jlrdug(this_1);
        // Inline function 'kotlin.UByte.toInt' call
        var tmp = UByte$__get_data__impl__8eji49(tmp0_0) & 255;
        // Inline function 'kotlin.UByte.toInt' call
        var tmp$ret$5 = UByte$__get_data__impl__8eji49(other_0) & 255;
        var cmp = compareTo(tmp, tmp$ret$5);
        if (!(cmp === 0))
          return cmp;
      }
       while (inductionVariable < last);
    return compareTo(this.r4(), other.r4());
  }
  d(other) {
    var tmp = ensureNotNull(other);
    return this.g24(tmp instanceof ByteString ? tmp : THROW_CCE());
  }
  toString() {
    if (isEmpty(this)) {
      return 'ByteString(size=0)';
    }
    var sizeStr = this.r4().toString();
    var len = (22 + sizeStr.length | 0) + imul(this.r4(), 2) | 0;
    // Inline function 'kotlin.with' call
    var $this$with = StringBuilder.yd(len);
    $this$with.w3('ByteString(size=');
    $this$with.w3(sizeStr);
    $this$with.w3(' hex=');
    var localData = this.a24_1;
    var inductionVariable = 0;
    var last = this.r4();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var b = localData[i];
        $this$with.y3(ByteString$Companion$getInstance().z23_1[(b >>> 4 | 0) & 15]);
        $this$with.y3(ByteString$Companion$getInstance().z23_1[b & 15]);
      }
       while (inductionVariable < last);
    return $this$with.y3(Char$__init__impl__fq95zl(41)).toString();
  }
  h24() {
    return this.a24_1;
  }
}
class UnsafeByteStringOperations {
  i24(array) {
    return ByteString$Companion$getInstance().d24(array);
  }
}
//endregion
var ByteString$Companion$instance;
function ByteString$Companion$getInstance() {
  ByteString$static_init();
  return ByteString$Companion$instance;
}
var ByteString$static_init_state;
function ByteString$static_init() {
  var state = ByteString$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(ByteString);
  }
  ByteString$static_init_state = 0;
  try {
    if (ByteString$Companion$instance === VOID)
      new ByteString$Companion();
  } catch ($p) {
    var reason = $p;
    ByteString$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function ByteString_0(bytes) {
  var tmp;
  // Inline function 'kotlin.collections.isEmpty' call
  if (bytes.length === 0) {
    tmp = ByteString$Companion$getInstance().y23_1;
  } else {
    tmp = ByteString$Companion$getInstance().d24(bytes);
  }
  return tmp;
}
function decodeToString_0(_this__u8e3s4) {
  return decodeToString(_this__u8e3s4.h24());
}
function isEmpty(_this__u8e3s4) {
  return _this__u8e3s4.r4() === 0;
}
function checkIndices(_this__u8e3s4, startIndex, endIndex) {
  if (startIndex < 0 || endIndex > _this__u8e3s4.r4()) {
    throw IndexOutOfBoundsException.f1('startIndex (' + startIndex + ') and endIndex (' + endIndex + ') must be within ByteString bounds [0..' + _this__u8e3s4.r4() + ')');
  }
  if (startIndex > endIndex) {
    throw IllegalArgumentException.t('startIndex (' + startIndex + ') > endIndex (' + endIndex + ')');
  }
}
var UnsafeByteStringOperations$instance;
//region block: post-declaration
initMetadataForCompanion(ByteString$Companion);
initMetadataForClass(ByteString, 'ByteString', VOID, VOID, [Comparable]);
initMetadataForObject(UnsafeByteStringOperations, 'UnsafeByteStringOperations');
//endregion
//region block: init
ByteString$static_init_state = 1;
UnsafeByteStringOperations$instance = new UnsafeByteStringOperations();
//endregion
//region block: exports
export {
  UnsafeByteStringOperations$instance as UnsafeByteStringOperations$instance2qzwn5iz9dqfo,
  ByteString_0 as ByteString3c9fk8lsh3lvs,
  ByteString as ByteString10sanmoo66key,
  decodeToString_0 as decodeToString2ede220pr5xir,
};
//endregion

//# sourceMappingURL=kotlinx-io-kotlinx-io-bytestring.mjs.map
