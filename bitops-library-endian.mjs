import {
  VOID3gxj6tk5isa35 as VOID,
  toByte4i43936u611k as toByte,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  getKClass3t8tygqu4lcxf as getKClass,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  noWhenBranchMatchedException2a6r7ubxgky5j as noWhenBranchMatchedException,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class Endian {
  toString() {
    var tmp;
    if (this instanceof Endian$Big) {
      tmp = 'Endian.Big';
    } else {
      if (this instanceof Endian$Little) {
        tmp = 'Endian.Little';
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  }
}
class Endian$Big extends Endian {
  constructor() {
    Endian$Big$instance = null;
    super();
    Endian$Big$instance = this;
  }
  p9b(source, dest, destOffset) {
    // Inline function 'org.kotlincrypto.bitops.endian.internal.packBEInt' call
    dest[destOffset] = toByte(source >>> 24 | 0);
    dest[destOffset + 1 | 0] = toByte(source >>> 16 | 0);
    dest[destOffset + 2 | 0] = toByte(source >>> 8 | 0);
    dest[destOffset + 3 | 0] = toByte(source);
    return dest;
  }
  q9b(source, dest, destOffset, sourceIndexStart, sourceIndexEnd) {
    // Inline function 'org.kotlincrypto.bitops.endian.internal.packArray' call
    var destPos = destOffset;
    var sourcePos = sourceIndexStart;
    while (sourcePos < sourceIndexEnd) {
      var tmp0 = sourcePos;
      sourcePos = tmp0 + 1 | 0;
      var destPos_0 = destPos;
      // Inline function 'org.kotlincrypto.bitops.endian.internal.packBEInt' call
      var source_0 = source[tmp0];
      dest[destPos_0] = toByte(source_0 >>> 24 | 0);
      dest[destPos_0 + 1 | 0] = toByte(source_0 >>> 16 | 0);
      dest[destPos_0 + 2 | 0] = toByte(source_0 >>> 8 | 0);
      dest[destPos_0 + 3 | 0] = toByte(source_0);
      destPos = destPos + 4 | 0;
    }
    return dest;
  }
  r9b(source, dest, destOffset, sourceIndexStart, sourceIndexEnd) {
    // Inline function 'org.kotlincrypto.bitops.endian.internal.packArray' call
    var destPos = destOffset;
    var sourcePos = sourceIndexStart;
    while (sourcePos < sourceIndexEnd) {
      var tmp2 = sourcePos;
      var tmp0 = destPos;
      destPos = tmp0 + 1 | 0;
      // Inline function 'org.kotlincrypto.bitops.endian.internal.unpackBEInt' call
      var tmp0_0 = B0$__init__impl__xrxqrb(source[tmp2]);
      var tmp2_0 = source[tmp2 + 1 | 0];
      var tmp4 = source[tmp2 + 2 | 0];
      // Inline function 'org.kotlincrypto.bitops.endian.internal.toBEInt' call
      var b3 = source[tmp2 + 3 | 0];
      dest[tmp0] = B0$__get_b0__impl__l9toic(tmp0_0) << 24 | (tmp2_0 & 255) << 16 | (tmp4 & 255) << 8 | b3 & 255;
      sourcePos = sourcePos + 4 | 0;
    }
    return dest;
  }
  equals(other) {
    return other instanceof Endian$Big;
  }
  hashCode() {
    return 527 + getKClass(Endian$Big).hashCode() | 0;
  }
}
class Endian$Little extends Endian {}
class Endian$Companion {}
//endregion
var Endian$Big$instance;
function Endian$Big$getInstance() {
  if (Endian$Big$instance === VOID)
    new Endian$Big();
  return Endian$Big$instance;
}
var Endian$Companion$instance;
function B0$__init__impl__xrxqrb(b0) {
  return b0;
}
function B0$__get_b0__impl__l9toic($this) {
  return $this;
}
//region block: post-declaration
initMetadataForClass(Endian, 'Endian');
initMetadataForObject(Endian$Big, 'Big');
initMetadataForObject(Endian$Little, 'Little');
initMetadataForCompanion(Endian$Companion);
//endregion
//region block: init
Endian$Companion$instance = new Endian$Companion();
//endregion
//region block: exports
export {
  Endian$Big$getInstance as Endian$Big$getInstance1v51w3qf17ptw,
};
//endregion

//# sourceMappingURL=bitops-library-endian.mjs.map
