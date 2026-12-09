import {
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  toString1pkumu07cwy4m as toString,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  createThis2j2avj17cvnv2 as createThis,
  hashCodeq5arwsb9dgti as hashCode,
  getBigIntHashCode294hi5bdhtj6e as getBigIntHashCode,
  getBooleanHashCode1bbj3u6b3v0a7 as getBooleanHashCode,
  noWhenBranchMatchedException2a6r7ubxgky5j as noWhenBranchMatchedException,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class Counter$Bit32$Companion {
  constructor() {
    this.o9a_1 = 1048576;
  }
}
class Counter$Final {
  static u9a(isBits) {
    var $this = createThis(this);
    $this.t9a_1 = isBits;
    return $this;
  }
  equals(other) {
    var tmp;
    if (other instanceof Counter$Final) {
      tmp = hashCode(other) === this.hashCode();
    } else {
      tmp = false;
    }
    return tmp;
  }
  hashCode() {
    var result = 17;
    if (this instanceof Counter$Bit32$Final) {
      result = imul(result, 31) + this.q9a_1 | 0;
      result = imul(result, 31) + this.r9a_1 | 0;
    } else {
      if (this instanceof Counter$Bit64$Final) {
        result = imul(result, 31) + getBigIntHashCode(this.j9b_1) | 0;
        result = imul(result, 31) + getBigIntHashCode(this.k9b_1) | 0;
      }
    }
    result = imul(result, 31) + getBooleanHashCode(this.t9a_1) | 0;
    return result;
  }
  toString() {
    var tmp;
    if (this instanceof Counter$Bit32$Final) {
      tmp = 'Counter.Bit32.Final[lo=' + this.q9a_1 + ', hi=' + this.r9a_1 + ']';
    } else {
      if (this instanceof Counter$Bit64$Final) {
        tmp = 'Counter.Bit64.Final[lo=' + this.j9b_1.toString() + ', hi=' + this.k9b_1.toString() + ']';
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  }
}
class Counter$Bit32$Final extends Counter$Final {
  constructor(lo, hi, isBits) {
    return new.target.s9a(lo, hi, isBits);
  }
  static s9a(lo, hi, isBits) {
    var $this = this.u9a(isBits);
    $this.q9a_1 = lo;
    $this.r9a_1 = hi;
    return $this;
  }
  static v9a(lo, hi) {
    return this.s9a(lo, hi, false);
  }
  in() {
    return this.q9a_1;
  }
  jn() {
    return this.r9a_1;
  }
  w9a() {
    if (this.t9a_1)
      return this;
    return Counter$Bit32$Final.s9a(this.q9a_1 << 3, this.r9a_1 << 3 | (this.q9a_1 >>> 29 | 0), true);
  }
}
class Counter$Bit64$Final extends Counter$Final {}
class Counter {
  static d9b() {
    var $this = createThis(this);
    $this.c9b_1 = new Object();
    return $this;
  }
  equals(other) {
    var tmp;
    if (other instanceof Counter) {
      tmp = hashCode(other) === this.hashCode();
    } else {
      tmp = false;
    }
    return tmp;
  }
  hashCode() {
    return 527 + hashCode(this.c9b_1) | 0;
  }
  toString() {
    var tmp;
    if (this instanceof Counter$Bit32) {
      tmp = 'Bit32[lo=' + this.z9a_1 + ', hi=' + this.a9b_1 + ', incrementBy=' + this.y9a_1 + ']';
    } else {
      if (this instanceof Counter$Bit64) {
        tmp = 'Bit64[lo=' + this.n9b_1.toString() + ', hi=' + this.o9b_1.toString() + ', incrementBy=' + this.m9b_1.toString() + ']';
      } else {
        noWhenBranchMatchedException();
      }
    }
    // Inline function 'kotlin.let' call
    return 'Counter.' + tmp + '@' + this.hashCode();
  }
}
class Counter$Bit32 extends Counter {
  static b9b(lo, hi, incrementBy) {
    var $this = this.d9b();
    Counter$Bit32$init_org_kotlincrypto_bitops_bits_Counter_Bit32($this);
    // Inline function 'kotlin.require' call
    if (!(incrementBy > 0)) {
      var message = 'incrementBy[' + incrementBy + '] must be greater than 0';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(incrementBy <= 1048576)) {
      var message_0 = 'incrementBy[' + incrementBy + '] must be less than or equal to ' + 1048576;
      throw IllegalArgumentException.t(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!((incrementBy % 8 | 0) === 0)) {
      var message_1 = 'incrementBy[' + incrementBy + '] must be a factor of 8';
      throw IllegalArgumentException.t(toString(message_1));
    }
    // Inline function 'kotlin.require' call
    if (!((-2147483648 % incrementBy | 0) === 0)) {
      var message_2 = 'Int.MIN_VALUE % incrementBy[' + incrementBy + '] != 0';
      throw IllegalArgumentException.t(toString(message_2));
    }
    // Inline function 'kotlin.require' call
    if (!((lo % incrementBy | 0) === 0)) {
      var message_3 = 'lo must be a factor of incrementBy[' + incrementBy + ']';
      throw IllegalArgumentException.t(toString(message_3));
    }
    $this.y9a_1 = incrementBy;
    $this.z9a_1 = lo;
    $this.a9b_1 = hi;
    return $this;
  }
  static e9b(incrementBy) {
    return this.b9b(0, 0, incrementBy);
  }
  f9b() {
    this.z9a_1 = this.z9a_1 + this.y9a_1 | 0;
    if (this.z9a_1 === 0) {
      this.a9b_1 = this.a9b_1 + 1 | 0;
    }
  }
  g9b(additional) {
    var lo = this.z9a_1;
    var hi = this.a9b_1;
    var lt0 = lo < 0;
    lo = lo + additional | 0;
    if (lt0 && lo >= 0) {
      hi = hi + 1 | 0;
    }
    return Counter$Bit32$Final.v9a(lo, hi);
  }
  h9b() {
    this.z9a_1 = 0;
    this.a9b_1 = 0;
  }
}
class Counter$Bit64 extends Counter {}
//endregion
var Counter$Bit32$Companion$instance;
var Counter$Bit32$static_init_state;
function Counter$Bit32$init_org_kotlincrypto_bitops_bits_Counter_Bit32(_this__u8e3s4) {
}
var Counter$Bit64$static_init_state;
//region block: post-declaration
initMetadataForCompanion(Counter$Bit32$Companion);
initMetadataForClass(Counter$Final, 'Final');
initMetadataForClass(Counter$Bit32$Final, 'Final');
initMetadataForClass(Counter$Bit64$Final, 'Final');
initMetadataForClass(Counter, 'Counter');
initMetadataForClass(Counter$Bit32, 'Bit32');
initMetadataForClass(Counter$Bit64, 'Bit64');
//endregion
//region block: init
Counter$Bit32$Companion$instance = new Counter$Bit32$Companion();
Counter$Bit32$static_init_state = 1;
Counter$Bit64$static_init_state = 1;
//endregion
//region block: exports
export {
  Counter$Bit32 as Counter$Bit3217m1n1f00xdaa,
};
//endregion

//# sourceMappingURL=bitops-library-bits.mjs.map
