import {
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  toString1pkumu07cwy4m as toString,
  Unit_instance3kz1zqli6gr1r as Unit_instance,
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
class Companion {
  constructor() {
    this.b9a_1 = 1048576;
  }
}
class Final {
  static h9a(isBits) {
    var $this = createThis(this);
    $this.g9a_1 = isBits;
    return $this;
  }
  equals(other) {
    var tmp;
    if (other instanceof Final) {
      tmp = hashCode(other) === this.hashCode();
    } else {
      tmp = false;
    }
    return tmp;
  }
  hashCode() {
    var result = 17;
    if (this instanceof Final_0) {
      result = imul(result, 31) + this.d9a_1 | 0;
      result = imul(result, 31) + this.e9a_1 | 0;
    } else {
      if (this instanceof Final_1) {
        result = imul(result, 31) + getBigIntHashCode(this.w9a_1) | 0;
        result = imul(result, 31) + getBigIntHashCode(this.x9a_1) | 0;
      }
    }
    result = imul(result, 31) + getBooleanHashCode(this.g9a_1) | 0;
    return result;
  }
  toString() {
    var tmp;
    if (this instanceof Final_0) {
      tmp = 'Counter.Bit32.Final[lo=' + this.d9a_1 + ', hi=' + this.e9a_1 + ']';
    } else {
      if (this instanceof Final_1) {
        tmp = 'Counter.Bit64.Final[lo=' + this.w9a_1.toString() + ', hi=' + this.x9a_1.toString() + ']';
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  }
}
class Final_0 extends Final {
  constructor(lo, hi, isBits) {
    return new.target.f9a(lo, hi, isBits);
  }
  static f9a(lo, hi, isBits) {
    var $this = this.h9a(isBits);
    $this.d9a_1 = lo;
    $this.e9a_1 = hi;
    return $this;
  }
  static i9a(lo, hi) {
    return this.f9a(lo, hi, false);
  }
  tm() {
    return this.d9a_1;
  }
  um() {
    return this.e9a_1;
  }
  j9a() {
    if (this.g9a_1)
      return this;
    return Final_0.f9a(this.d9a_1 << 3, this.e9a_1 << 3 | (this.d9a_1 >>> 29 | 0), true);
  }
}
class Final_1 extends Final {}
class Counter {
  static q9a() {
    var $this = createThis(this);
    $this.p9a_1 = new Object();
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
    return 527 + hashCode(this.p9a_1) | 0;
  }
  toString() {
    var tmp;
    if (this instanceof Bit32) {
      tmp = 'Bit32[lo=' + this.m9a_1 + ', hi=' + this.n9a_1 + ', incrementBy=' + this.l9a_1 + ']';
    } else {
      if (this instanceof Bit64) {
        tmp = 'Bit64[lo=' + this.a9b_1.toString() + ', hi=' + this.b9b_1.toString() + ', incrementBy=' + this.z9a_1.toString() + ']';
      } else {
        noWhenBranchMatchedException();
      }
    }
    // Inline function 'kotlin.let' call
    return 'Counter.' + tmp + '@' + this.hashCode();
  }
}
class Bit32 extends Counter {
  static o9a(lo, hi, incrementBy) {
    var $this = this.q9a();
    init_org_kotlincrypto_bitops_bits_Counter_Bit32($this);
    // Inline function 'kotlin.require' call
    if (!(incrementBy > 0)) {
      var message = 'incrementBy[' + incrementBy + '] must be greater than 0';
      throw IllegalArgumentException.b2(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(incrementBy <= 1048576)) {
      var message_0 = 'incrementBy[' + incrementBy + '] must be less than or equal to 1048576';
      throw IllegalArgumentException.b2(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!((incrementBy % 8 | 0) === 0)) {
      var message_1 = 'incrementBy[' + incrementBy + '] must be a factor of 8';
      throw IllegalArgumentException.b2(toString(message_1));
    }
    // Inline function 'kotlin.require' call
    if (!((-2147483648 % incrementBy | 0) === 0)) {
      var message_2 = 'Int.MIN_VALUE % incrementBy[' + incrementBy + '] != 0';
      throw IllegalArgumentException.b2(toString(message_2));
    }
    // Inline function 'kotlin.require' call
    if (!((lo % incrementBy | 0) === 0)) {
      var message_3 = 'lo must be a factor of incrementBy[' + incrementBy + ']';
      throw IllegalArgumentException.b2(toString(message_3));
    }
    $this.l9a_1 = incrementBy;
    $this.m9a_1 = lo;
    $this.n9a_1 = hi;
    return $this;
  }
  static r9a(incrementBy) {
    return this.o9a(0, 0, incrementBy);
  }
  s9a() {
    this.m9a_1 = this.m9a_1 + this.l9a_1 | 0;
    if (this.m9a_1 === 0) {
      this.n9a_1 = this.n9a_1 + 1 | 0;
    }
  }
  t9a(additional) {
    var lo = this.m9a_1;
    var hi = this.n9a_1;
    var lt0 = lo < 0;
    lo = lo + additional | 0;
    if (lt0 && lo >= 0) {
      hi = hi + 1 | 0;
    }
    return Final_0.i9a(lo, hi);
  }
  u9a() {
    this.m9a_1 = 0;
    this.n9a_1 = 0;
  }
}
class Bit64 extends Counter {}
//endregion
var Companion_instance;
function Companion_getInstance() {
  return Companion_instance;
}
function init_org_kotlincrypto_bitops_bits_Counter_Bit32(_this__u8e3s4) {
}
//region block: post-declaration
initMetadataForCompanion(Companion);
initMetadataForClass(Final, 'Final');
initMetadataForClass(Final_0, 'Final');
initMetadataForClass(Final_1, 'Final');
initMetadataForClass(Counter, 'Counter');
initMetadataForClass(Bit32, 'Bit32');
initMetadataForClass(Bit64, 'Bit64');
//endregion
//region block: init
Companion_instance = new Companion();
//endregion
//region block: exports
export {
  Bit32 as Bit3217m1n1f00xdaa,
};
//endregion

//# sourceMappingURL=bitops-library-bits.mjs.map
