import {
  VOID3gxj6tk5isa35 as VOID,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  toString1pkumu07cwy4m as toString,
  toByte4i43936u611k as toByte,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  arrayCopytctsywo3h7gj as arrayCopy,
  last1x5hqf11b8kkw as last,
  copyOfRange3alro60z4hhf8 as copyOfRange,
  getProgressionLastElement2w30kdy2w5nkt as getProgressionLastElement,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  throwNoWhenBranchMatchedExceptionenz4uulbgji as throwNoWhenBranchMatchedException,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  primitiveArrayConcatwxgknw08pmlb as primitiveArrayConcat,
  copyOfwy6h3t5vzqpl as copyOf,
  ULongArray$__init__impl__fz0jjx9g76mgefo3i0 as ULongArray$__init__impl__fz0jjx,
  UIntArray$get_impl_5hlxjw9j53w29hfyue as UIntArray$get_impl_5hlxjw,
  UInt$__get_data__impl__yvdep030ojw38w2y6td as UInt$__get_data__impl__yvdep0,
  fromInt2ii0rejb1w62w as fromInt,
  ULong$__init__impl__fjierw1vasxel72m2l4 as ULong$__init__impl__fjierw,
  ULongArray$set_impl_iwotcpkfwz87ruujvs as ULongArray$set_impl_iwotcp,
  ULongArray$get_impl_9mm87h399vaqruv2nhv as ULongArray$get_impl_9mm87h,
  ULong$__get_data__impl__cmi1vpbo8lz7f8fnfy as ULong$__get_data__impl__cmi1vp,
  add2suhfggl4zvkk as add,
  multiply2k9eolhnz1bjv as multiply,
  shiftRightUnsigned1ga7wnvbv2qur as shiftRightUnsigned,
  convertToInty04h231mmjoh as convertToInt,
  UInt$__init__impl__unqkj95ip6p2ldulrs as UInt$__init__impl__unqkj9,
  UIntArray$__init__impl__z8af7q1ipdjtpvetv4q as UIntArray$__init__impl__z8af7q,
  ulongCompare29yg6v52hxi4l as ulongCompare,
  shiftLeft3tsh2sstjchzn as shiftLeft,
  UIntArray$__get_storage__impl__setvsg11llee1eit29k as UIntArray$__get_storage__impl__setvsg,
  UIntArray$set_impl_3sgnlctazd6l4qyq51 as UIntArray$set_impl_3sgnlc,
  UIntArray$__init__impl__z8af7q2fnuksf3r5j9k as UIntArray$__init__impl__z8af7q_0,
  UIntArrayrp6cv44n5v4y as UIntArray,
  convertToByte2t4hntblnhq2k as convertToByte,
  encodeToByteArray1onwao0uakjfh as encodeToByteArray,
  toString1n9qg6fb0b5i8 as toString_0,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  Char$minus_impl_uffpsbw2puetaduxyd as Char$minus_impl_uffpsb,
  padStart36w1507hs626a as padStart,
  charCodeAt1yspne1d8erbm as charCodeAt,
  UIntArray$__get_size__impl__b1m232363v3neofz6lm as UIntArray$__get_size__impl__b1m232,
  StringBuildermazzzhj6kkai as StringBuilder,
  UIntArray$iterator_impl_wi41462vjcth0i1vx8e as UIntArray$iterator_impl_wi4146,
  subtract2orl8z9upxd9l as subtract,
  Paire9pteg33gng7 as Pair,
  uintCompare18k97xs29243i as uintCompare,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  contentEqualsyjv9e7m9ptvn as contentEquals,
  contentHashCode1lahvqtycx55v as contentHashCode,
  Comparable198qfk8pnblz0 as Comparable,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
var clz32 = Math.clz32;
//endregion
//region block: pre-declaration
class Aes {
  constructor() {
    Aes$instance = this;
    this.iif_1 = 16;
    this.jif_1 = 8;
    this.kif_1 = 14;
    // Inline function 'kotlin.intArrayOf' call
    this.lif_1 = new Int32Array([99, 124, 119, 123, 242, 107, 111, 197, 48, 1, 103, 43, 254, 215, 171, 118, 202, 130, 201, 125, 250, 89, 71, 240, 173, 212, 162, 175, 156, 164, 114, 192, 183, 253, 147, 38, 54, 63, 247, 204, 52, 165, 229, 241, 113, 216, 49, 21, 4, 199, 35, 195, 24, 150, 5, 154, 7, 18, 128, 226, 235, 39, 178, 117, 9, 131, 44, 26, 27, 110, 90, 160, 82, 59, 214, 179, 41, 227, 47, 132, 83, 209, 0, 237, 32, 252, 177, 91, 106, 203, 190, 57, 74, 76, 88, 207, 208, 239, 170, 251, 67, 77, 51, 133, 69, 249, 2, 127, 80, 60, 159, 168, 81, 163, 64, 143, 146, 157, 56, 245, 188, 182, 218, 33, 16, 255, 243, 210, 205, 12, 19, 236, 95, 151, 68, 23, 196, 167, 126, 61, 100, 93, 25, 115, 96, 129, 79, 220, 34, 42, 144, 136, 70, 238, 184, 20, 222, 94, 11, 219, 224, 50, 58, 10, 73, 6, 36, 92, 194, 211, 172, 98, 145, 149, 228, 121, 231, 200, 55, 109, 141, 213, 78, 169, 108, 86, 244, 234, 101, 122, 174, 8, 186, 120, 37, 46, 28, 166, 180, 198, 232, 221, 116, 31, 75, 189, 139, 138, 112, 62, 181, 102, 72, 3, 246, 14, 97, 53, 87, 185, 134, 193, 29, 158, 225, 248, 152, 17, 105, 217, 142, 148, 155, 30, 135, 233, 206, 85, 40, 223, 140, 161, 137, 13, 191, 230, 66, 104, 65, 153, 45, 15, 176, 84, 187, 22]);
    // Inline function 'kotlin.intArrayOf' call
    this.mif_1 = new Int32Array([82, 9, 106, 213, 48, 54, 165, 56, 191, 64, 163, 158, 129, 243, 215, 251, 124, 227, 57, 130, 155, 47, 255, 135, 52, 142, 67, 68, 196, 222, 233, 203, 84, 123, 148, 50, 166, 194, 35, 61, 238, 76, 149, 11, 66, 250, 195, 78, 8, 46, 161, 102, 40, 217, 36, 178, 118, 91, 162, 73, 109, 139, 209, 37, 114, 248, 246, 100, 134, 104, 152, 22, 212, 164, 92, 204, 93, 101, 182, 146, 108, 112, 72, 80, 253, 237, 185, 218, 94, 21, 70, 87, 167, 141, 157, 132, 144, 216, 171, 0, 140, 188, 211, 10, 247, 228, 88, 5, 184, 179, 69, 6, 208, 44, 30, 143, 202, 63, 15, 2, 193, 175, 189, 3, 1, 19, 138, 107, 58, 145, 17, 65, 79, 103, 220, 234, 151, 242, 207, 206, 240, 180, 230, 115, 150, 172, 116, 34, 231, 173, 53, 133, 226, 249, 55, 232, 28, 117, 223, 110, 71, 241, 26, 113, 29, 41, 197, 137, 111, 183, 98, 14, 170, 24, 190, 27, 252, 86, 62, 75, 198, 210, 121, 32, 154, 219, 192, 254, 120, 205, 90, 244, 31, 221, 168, 51, 136, 7, 199, 49, 177, 18, 16, 89, 39, 128, 236, 95, 96, 81, 127, 169, 25, 181, 74, 13, 45, 229, 122, 159, 147, 201, 156, 239, 160, 224, 59, 77, 174, 42, 245, 176, 200, 235, 187, 60, 131, 83, 153, 97, 23, 43, 4, 126, 186, 119, 214, 38, 225, 105, 20, 99, 85, 33, 12, 125]);
    // Inline function 'kotlin.intArrayOf' call
    this.nif_1 = new Int32Array([0, 16777216, 33554432, 67108864, 134217728, 268435456, 536870912, 1073741824, -2147483648, 452984832, 905969664, 1811939328, -671088640, -1426063360, 1291845632]);
  }
  oif(input, key) {
    // Inline function 'kotlin.require' call
    if (!(input.length === 16)) {
      var message = 'Input must be 16 bytes';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(key.length === 32)) {
      var message_0 = 'Key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message_0));
    }
    var roundKeys = Aes$keyExpansion(this, key);
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = Array(4);
    while (tmp < 4) {
      var tmp_1 = tmp;
      var tmp_2 = 0;
      var tmp_3 = new Int32Array(4);
      while (tmp_2 < 4) {
        var tmp_4 = tmp_2;
        tmp_3[tmp_4] = input[imul(tmp_4, 4) + tmp_1 | 0] & 255;
        tmp_2 = tmp_2 + 1 | 0;
      }
      tmp_0[tmp_1] = tmp_3;
      tmp = tmp + 1 | 0;
    }
    var state = tmp_0;
    Aes$addRoundKey(this, state, roundKeys, 0);
    var inductionVariable = 1;
    if (inductionVariable < 14)
      do {
        var round = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        Aes$subBytes(this, state);
        Aes$shiftRows(this, state);
        Aes$mixColumns(this, state);
        Aes$addRoundKey(this, state, roundKeys, round);
      }
       while (inductionVariable < 14);
    Aes$subBytes(this, state);
    Aes$shiftRows(this, state);
    Aes$addRoundKey(this, state, roundKeys, 14);
    var output = new Int8Array(16);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 4)
      do {
        var c = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < 4)
          do {
            var r = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            output[imul(c, 4) + r | 0] = toByte(state[r][c]);
          }
           while (inductionVariable_1 < 4);
      }
       while (inductionVariable_0 < 4);
    return output;
  }
  pif(input, key) {
    // Inline function 'kotlin.require' call
    if (!(input.length === 16)) {
      var message = 'Input must be 16 bytes';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(key.length === 32)) {
      var message_0 = 'Key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message_0));
    }
    var roundKeys = Aes$keyExpansion(this, key);
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = Array(4);
    while (tmp < 4) {
      var tmp_1 = tmp;
      var tmp_2 = 0;
      var tmp_3 = new Int32Array(4);
      while (tmp_2 < 4) {
        var tmp_4 = tmp_2;
        tmp_3[tmp_4] = input[imul(tmp_4, 4) + tmp_1 | 0] & 255;
        tmp_2 = tmp_2 + 1 | 0;
      }
      tmp_0[tmp_1] = tmp_3;
      tmp = tmp + 1 | 0;
    }
    var state = tmp_0;
    Aes$addRoundKey(this, state, roundKeys, 14);
    var inductionVariable = 13;
    if (1 <= inductionVariable)
      do {
        var round = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        Aes$invShiftRows(this, state);
        Aes$invSubBytes(this, state);
        Aes$addRoundKey(this, state, roundKeys, round);
        Aes$invMixColumns(this, state);
      }
       while (1 <= inductionVariable);
    Aes$invShiftRows(this, state);
    Aes$invSubBytes(this, state);
    Aes$addRoundKey(this, state, roundKeys, 0);
    var output = new Int8Array(16);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 4)
      do {
        var c = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < 4)
          do {
            var r = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            output[imul(c, 4) + r | 0] = toByte(state[r][c]);
          }
           while (inductionVariable_1 < 4);
      }
       while (inductionVariable_0 < 4);
    return output;
  }
}
class AesCbc {
  constructor() {
    this.qif_1 = 16;
  }
  rif(plaintext, key, iv) {
    // Inline function 'kotlin.require' call
    if (!(key.length === 32)) {
      var message = 'Key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(iv.length === 16)) {
      var message_0 = 'IV must be 16 bytes';
      throw IllegalArgumentException.t(toString(message_0));
    }
    var padded = AesCbc$pkcs7Pad(this, plaintext);
    var output = new Int8Array(padded.length);
    var prevBlock = iv;
    var nestedLast = padded.length - 1 | 0;
    var inductionVariable = 0;
    var last = getProgressionLastElement(0, nestedLast, 16);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 16 | 0;
        var block = new Int8Array(16);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 16)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            block[j] = toByte(padded[i + j | 0] ^ prevBlock[j]);
          }
           while (inductionVariable_0 < 16);
        var encrypted = Aes$getInstance().oif(block, key);
        // Inline function 'kotlin.collections.copyInto' call
        var destinationOffset = i;
        var endIndex = encrypted.length;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        arrayCopy(encrypted, output, destinationOffset, 0, endIndex);
        prevBlock = encrypted;
      }
       while (!(i === last));
    return output;
  }
  sif(ciphertext, key, iv) {
    // Inline function 'kotlin.require' call
    if (!(key.length === 32)) {
      var message = 'Key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(iv.length === 16)) {
      var message_0 = 'IV must be 16 bytes';
      throw IllegalArgumentException.t(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!((ciphertext.length % 16 | 0) === 0)) {
      var message_1 = 'Ciphertext must be multiple of 16 bytes';
      throw IllegalArgumentException.t(toString(message_1));
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    // Inline function 'kotlin.require' call
    if (!!(ciphertext.length === 0)) {
      var message_2 = 'Ciphertext must not be empty';
      throw IllegalArgumentException.t(toString(message_2));
    }
    var output = new Int8Array(ciphertext.length);
    var prevBlock = iv;
    var nestedLast = ciphertext.length - 1 | 0;
    var inductionVariable = 0;
    var last = getProgressionLastElement(0, nestedLast, 16);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 16 | 0;
        var block = copyOfRange(ciphertext, i, i + 16 | 0);
        var decrypted = Aes$getInstance().pif(block, key);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 16)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            output[i + j | 0] = toByte(decrypted[j] ^ prevBlock[j]);
          }
           while (inductionVariable_0 < 16);
        prevBlock = block;
      }
       while (!(i === last));
    return AesCbc$pkcs7Unpad(this, output);
  }
}
class ChaCha20 {
  tif(data, key, nonce, counter) {
    // Inline function 'kotlin.require' call
    if (!(key.length === 32)) {
      var message = 'Key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(nonce.length === 12)) {
      var message_0 = 'Nonce must be 12 bytes';
      throw IllegalArgumentException.t(toString(message_0));
    }
    var output = new Int8Array(data.length);
    var numBlocks = (data.length + 63 | 0) / 64 | 0;
    var inductionVariable = 0;
    if (inductionVariable < numBlocks)
      do {
        var blockIdx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var keystream = ChaCha20$block(this, key, counter + blockIdx | 0, nonce);
        var offset = imul(blockIdx, 64);
        // Inline function 'kotlin.comparisons.minOf' call
        var b = data.length - offset | 0;
        var len = Math.min(64, b);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < len)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            output[offset + i | 0] = toByte(data[offset + i | 0] ^ keystream[i]);
          }
           while (inductionVariable_0 < len);
      }
       while (inductionVariable < numBlocks);
    return output;
  }
}
class ECMath {
  constructor() {
    ECMath$instance = this;
    this.cig_1 = Secp256k1Field$getInstance();
    this.dig_1 = Secp256k1Curve$getInstance().pig_1;
    this.eig_1 = UInt256$Companion$getInstance().yig('0000000000000000000000000000000000000000000000000000000000000007');
    this.fig_1 = new ECPoint$Affine(Secp256k1Curve$getInstance().tig_1, Secp256k1Curve$getInstance().uig_1);
  }
  zig(k, pt) {
    var tmp;
    if (k.nig()) {
      tmp = true;
    } else {
      tmp = pt instanceof ECPoint$Infinity;
    }
    if (tmp)
      return ECPoint$Infinity$getInstance();
    var jp = JacobianPoint$Companion$getInstance().aih(pt);
    var result = JacobianPoint$Companion$getInstance().jig_1;
    var bits = k.bih();
    var inductionVariable = bits - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        result = ECMath$jacobianDouble(this, result);
        if (k.cih(i)) {
          result = ECMath$jacobianAdd(this, result, jp);
        }
      }
       while (0 <= inductionVariable);
    return ECMath$jacobianToAffine(this, result);
  }
  dih(pt) {
    return pt.fih_1.gih();
  }
  hih(x) {
    if (x.iih(this.dig_1) >= 0)
      return null;
    var x3 = this.cig_1.iig(this.cig_1.iig(x, x), x);
    var c = this.cig_1.lig(x3, this.eig_1);
    var y = this.cig_1.jih(c, Secp256k1Curve$getInstance().vig_1);
    if (!this.cig_1.iig(y, y).equals(c))
      return null;
    var tmp;
    if (y.gih()) {
      tmp = new ECPoint$Affine(x, y);
    } else {
      tmp = new ECPoint$Affine(x, this.cig_1.kih(y));
    }
    return tmp;
  }
}
class ECPoint {}
class ECPoint$Affine extends ECPoint {
  constructor(x, y) {
    super();
    this.eih_1 = x;
    this.fih_1 = y;
  }
  toString() {
    return 'Affine(' + 'x=' + this.eih_1.toString() + ', ' + 'y=' + this.fih_1.toString() + ')';
  }
  hashCode() {
    var result = this.eih_1.hashCode();
    result = imul(result, 31) + this.fih_1.hashCode() | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof ECPoint$Affine))
      return false;
    if (!this.eih_1.equals(other.eih_1))
      return false;
    if (!this.fih_1.equals(other.fih_1))
      return false;
    return true;
  }
}
class ECPoint$Infinity extends ECPoint {
  constructor() {
    ECPoint$Infinity$instance = null;
    super();
    ECPoint$Infinity$instance = this;
  }
  toString() {
    return 'Infinity';
  }
  hashCode() {
    return 759377281;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof ECPoint$Infinity))
      return false;
    return true;
  }
}
class JacobianPoint$Companion {
  constructor() {
    JacobianPoint$Companion$instance = this;
    this.jig_1 = new JacobianPoint(UInt256$Companion$getInstance().zif_1, UInt256$Companion$getInstance().zif_1, UInt256$Companion$getInstance().yif_1);
  }
  aih(pt) {
    var tmp;
    if (pt instanceof ECPoint$Affine) {
      tmp = new JacobianPoint(pt.eih_1, pt.fih_1, UInt256$Companion$getInstance().zif_1);
    } else {
      if (pt instanceof ECPoint$Infinity) {
        tmp = this.jig_1;
      } else {
        throwNoWhenBranchMatchedException(pt);
      }
    }
    return tmp;
  }
}
class JacobianPoint {
  constructor(x, y, z) {
    JacobianPoint$Companion$getInstance();
    JacobianPoint$static_init();
    this.uif_1 = x;
    this.vif_1 = y;
    this.wif_1 = z;
  }
  xif() {
    return this.wif_1.nig();
  }
}
class Hkdf {
  constructor() {
    this.lih_1 = 32;
  }
  mih(salt, ikm) {
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (salt.length === 0) {
      tmp = new Int8Array(32);
    } else {
      tmp = salt;
    }
    var actualSalt = tmp;
    return HmacSha256$instance.oih(actualSalt, ikm);
  }
  pih(prk, info, length) {
    // Inline function 'kotlin.require' call
    if (!(length <= 8160)) {
      var message = 'Output length exceeds maximum (255 * 32)';
      throw IllegalArgumentException.t(toString(message));
    }
    var n = ((length + 32 | 0) - 1 | 0) / 32 | 0;
    var okm = new Int8Array(length);
    var t = new Int8Array(0);
    var offset = 0;
    var inductionVariable = 1;
    if (inductionVariable <= n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plus' call
        var this_0 = t;
        var tmp0 = primitiveArrayConcat([this_0, info]);
        // Inline function 'kotlin.byteArrayOf' call
        // Inline function 'kotlin.collections.plus' call
        var elements = new Int8Array([toByte(i)]);
        var tmp$ret$4 = primitiveArrayConcat([tmp0, elements]);
        t = HmacSha256$instance.oih(prk, tmp$ret$4);
        // Inline function 'kotlin.comparisons.minOf' call
        var b = length - offset | 0;
        var copyLen = Math.min(32, b);
        var tmp0_0 = t;
        // Inline function 'kotlin.collections.copyInto' call
        var destinationOffset = offset;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        arrayCopy(tmp0_0, okm, destinationOffset, 0, copyLen);
        offset = offset + copyLen | 0;
      }
       while (!(i === n));
    return okm;
  }
}
class HmacSha256 {
  constructor() {
    this.nih_1 = 64;
  }
  oih(key, data) {
    var tmp;
    if (key.length > 64) {
      tmp = copyOf(Sha256$getInstance().j9a(key), 64);
    } else if (key.length < 64) {
      tmp = copyOf(key, 64);
    } else {
      // Inline function 'kotlin.collections.copyOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = key.slice();
    }
    var paddedKey = tmp;
    var tmp_0 = 0;
    var tmp_1 = new Int8Array(64);
    while (tmp_0 < 64) {
      var tmp_2 = tmp_0;
      tmp_1[tmp_2] = toByte(paddedKey[tmp_2] ^ 54);
      tmp_0 = tmp_0 + 1 | 0;
    }
    var iPad = tmp_1;
    var tmp_3 = 0;
    var tmp_4 = new Int8Array(64);
    while (tmp_3 < 64) {
      var tmp_5 = tmp_3;
      tmp_4[tmp_5] = toByte(paddedKey[tmp_5] ^ 92);
      tmp_3 = tmp_3 + 1 | 0;
    }
    var oPad = tmp_4;
    var tmp_6 = Sha256$getInstance();
    // Inline function 'kotlin.collections.plus' call
    var tmp$ret$4 = primitiveArrayConcat([iPad, data]);
    var inner = tmp_6.j9a(tmp$ret$4);
    var tmp_7 = Sha256$getInstance();
    // Inline function 'kotlin.collections.plus' call
    var tmp$ret$5 = primitiveArrayConcat([oPad, inner]);
    return tmp_7.j9a(tmp$ret$5);
  }
}
class ModularArithmetic {
  constructor(modulus) {
    this.rih_1 = modulus;
  }
  sih(a) {
    var tmp;
    if (a.iih(this.rih_1) >= 0) {
      tmp = a.tih(this.rih_1).second;
    } else {
      tmp = a;
    }
    return tmp;
  }
  uih(high, low) {
    if (high.nig())
      return this.sih(low);
    var remainder = UInt256$Companion$getInstance().yif_1;
    var inductionVariable = 511;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var shifted = remainder.vih(1);
        var carry = remainder.cih(255);
        var bit = i >= 256 ? high.cih(i - 256 | 0) : low.cih(i);
        var withBit = bit ? shifted.wih(UInt256$Companion$getInstance().zif_1) : shifted;
        if (carry) {
          var sub = withBit.yih(this.rih_1).in();
          remainder = sub;
        } else {
          remainder = withBit.iih(this.rih_1) >= 0 ? withBit.xih(this.rih_1) : withBit;
        }
      }
       while (0 <= inductionVariable);
    return remainder;
  }
  lig(a, b) {
    var sum = a.zih(b);
    var overflow = sum.iih(a) < 0;
    if (!overflow) {
      return sum.iih(this.rih_1) >= 0 ? sum.xih(this.rih_1) : sum;
    }
    var r1 = sum.yih(this.rih_1).in();
    if (sum.iih(this.rih_1) >= 0) {
      var r2 = r1.yih(this.rih_1).in();
      return r2;
    }
    return r1;
  }
  iig(a, b) {
    var _destruct__k2r9zo = a.aii(b);
    var high = _destruct__k2r9zo.in();
    var low = _destruct__k2r9zo.jn();
    return this.uih(high, low);
  }
  kih(a) {
    return a.nig() ? UInt256$Companion$getInstance().yif_1 : this.rih_1.xih(a);
  }
}
class Secp256k1 {
  constructor() {
    Secp256k1$instance = this;
    this.bii_1 = Secp256k1Curve$getInstance().xig_1;
    this.cii_1 = Secp256k1Curve$getInstance().qig_1;
    this.dii_1 = Secp256k1Curve$getInstance().pig_1;
  }
  eii(privateKey) {
    // Inline function 'kotlin.require' call
    if (!(privateKey.length === 32)) {
      var message = 'Private key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message));
    }
    var d = UInt256$Companion$getInstance().fii(privateKey);
    // Inline function 'kotlin.require' call
    if (!(!d.nig() && d.iih(this.cii_1) < 0)) {
      var message_0 = 'Private key out of range';
      throw IllegalArgumentException.t(toString(message_0));
    }
    var point = ECMath$getInstance().zig(d, ECMath$getInstance().fig_1);
    // Inline function 'kotlin.require' call
    if (!(point instanceof ECPoint$Affine)) {
      var message_1 = 'Invalid key: produces point at infinity';
      throw IllegalArgumentException.t(toString(message_1));
    }
    var prefix = point.fih_1.gih() ? 2 : 3;
    // Inline function 'kotlin.byteArrayOf' call
    var tmp0 = new Int8Array([prefix]);
    // Inline function 'kotlin.collections.plus' call
    var elements = point.eih_1.z8y();
    return primitiveArrayConcat([tmp0, elements]);
  }
  gii(message, privateKey, auxRand) {
    // Inline function 'kotlin.require' call
    if (!(message.length === 32)) {
      var message_0 = 'Message must be 32 bytes';
      throw IllegalArgumentException.t(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!(privateKey.length === 32)) {
      var message_1 = 'Private key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message_1));
    }
    var dPrime = UInt256$Companion$getInstance().fii(privateKey);
    // Inline function 'kotlin.require' call
    if (!(!dPrime.nig() && dPrime.iih(this.cii_1) < 0)) {
      var message_2 = 'Private key out of range';
      throw IllegalArgumentException.t(toString(message_2));
    }
    var pPoint = ECMath$getInstance().zig(dPrime, ECMath$getInstance().fig_1);
    // Inline function 'kotlin.require' call
    if (!(pPoint instanceof ECPoint$Affine)) {
      var message_3 = 'Invalid key';
      throw IllegalArgumentException.t(toString(message_3));
    }
    var d = ECMath$getInstance().dih(pPoint) ? dPrime : this.bii_1.kih(dPrime);
    var aux = auxRand == null ? new Int8Array(32) : auxRand;
    // Inline function 'kotlin.require' call
    if (!(aux.length === 32)) {
      var message_4 = 'auxRand must be 32 bytes';
      throw IllegalArgumentException.t(toString(message_4));
    }
    var dBytes = d.z8y();
    var auxHash = TaggedHash$getInstance().kii('BIP0340/aux', aux);
    var tmp = 0;
    var tmp_0 = new Int8Array(32);
    while (tmp < 32) {
      var tmp_1 = tmp;
      tmp_0[tmp_1] = toByte(dBytes[tmp_1] ^ auxHash[tmp_1]);
      tmp = tmp + 1 | 0;
    }
    var t = tmp_0;
    var tmp_2 = TaggedHash$getInstance();
    // Inline function 'kotlin.collections.plus' call
    var elements = pPoint.eih_1.z8y();
    // Inline function 'kotlin.collections.plus' call
    var this_0 = primitiveArrayConcat([t, elements]);
    var tmp$ret$12 = primitiveArrayConcat([this_0, message]);
    var rand = tmp_2.kii('BIP0340/nonce', tmp$ret$12);
    var kPrime = this.bii_1.sih(UInt256$Companion$getInstance().fii(rand));
    // Inline function 'kotlin.require' call
    if (!!kPrime.nig()) {
      var message_5 = 'Nonce is zero';
      throw IllegalArgumentException.t(toString(message_5));
    }
    var rPoint = ECMath$getInstance().zig(kPrime, ECMath$getInstance().fig_1);
    // Inline function 'kotlin.require' call
    if (!(rPoint instanceof ECPoint$Affine)) {
      var message_6 = 'Invalid nonce';
      throw IllegalArgumentException.t(toString(message_6));
    }
    var k = ECMath$getInstance().dih(rPoint) ? kPrime : this.bii_1.kih(kPrime);
    var tmp_3 = TaggedHash$getInstance();
    var tmp0 = rPoint.eih_1.z8y();
    // Inline function 'kotlin.collections.plus' call
    var elements_0 = pPoint.eih_1.z8y();
    // Inline function 'kotlin.collections.plus' call
    var this_1 = primitiveArrayConcat([tmp0, elements_0]);
    var tmp$ret$18 = primitiveArrayConcat([this_1, message]);
    var eHash = tmp_3.kii('BIP0340/challenge', tmp$ret$18);
    var e = this.bii_1.sih(UInt256$Companion$getInstance().fii(eHash));
    var s = this.bii_1.lig(k, this.bii_1.iig(e, d));
    var tmp0_0 = rPoint.eih_1.z8y();
    // Inline function 'kotlin.collections.plus' call
    var elements_1 = s.z8y();
    return primitiveArrayConcat([tmp0_0, elements_1]);
  }
  lii(privateKey, publicKey) {
    // Inline function 'kotlin.require' call
    if (!(privateKey.length === 32)) {
      var message = 'Private key must be 32 bytes';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(publicKey.length === 32)) {
      var message_0 = 'Public key must be 32 bytes (x-only)';
      throw IllegalArgumentException.t(toString(message_0));
    }
    var d = UInt256$Companion$getInstance().fii(privateKey);
    // Inline function 'kotlin.require' call
    if (!(!d.nig() && d.iih(this.cii_1) < 0)) {
      var message_1 = 'Private key out of range';
      throw IllegalArgumentException.t(toString(message_1));
    }
    var tmp0_elvis_lhs = ECMath$getInstance().hih(UInt256$Companion$getInstance().fii(publicKey));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException.t('Invalid public key: not on curve');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var pubPoint = tmp;
    var result = ECMath$getInstance().zig(d, pubPoint);
    // Inline function 'kotlin.require' call
    if (!(result instanceof ECPoint$Affine)) {
      var message_2 = 'ECDH resulted in point at infinity';
      throw IllegalArgumentException.t(toString(message_2));
    }
    return result.eih_1.z8y();
  }
}
class Secp256k1Curve {
  constructor() {
    Secp256k1Curve$instance = this;
    this.pig_1 = UInt256$Companion$getInstance().yig('fffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f');
    this.qig_1 = UInt256$Companion$getInstance().yig('fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141');
    this.rig_1 = UInt256$Companion$getInstance().yig('0000000000000000000000000000000000000000000000000000000000000007');
    this.tig_1 = UInt256$Companion$getInstance().yig('79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798');
    this.uig_1 = UInt256$Companion$getInstance().yig('483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8');
    this.vig_1 = UInt256$Companion$getInstance().yig('3fffffffffffffffffffffffffffffffffffffffffffffffffffffffbfffff0c');
    this.wig_1 = new ModularArithmetic(this.pig_1);
    this.xig_1 = new ModularArithmetic(this.qig_1);
  }
}
class Secp256k1Field {
  constructor() {
    Secp256k1Field$instance = this;
    this.gig_1 = Secp256k1Curve$getInstance().pig_1;
  }
  sih(a) {
    var tmp;
    if (a.iih(this.gig_1) >= 0) {
      var r = a;
      while (r.iih(this.gig_1) >= 0) {
        r = r.xih(this.gig_1);
      }
      tmp = r;
    } else {
      tmp = a;
    }
    return tmp;
  }
  uih(high, low) {
    if (high.nig())
      return this.sih(low);
    var h = high.mig_1;
    var l = low.mig_1;
    var acc = ULongArray$__init__impl__fz0jjx(9);
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = i + 1 | 0;
        // Inline function 'kotlin.UInt.toULong' call
        var this_0 = UIntArray$get_impl_5hlxjw(l, i);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value = UInt$__get_data__impl__yvdep0(this_0);
        var tmp$ret$2 = fromInt(value) & 4294967295n;
        var tmp$ret$0 = ULong$__init__impl__fjierw(tmp$ret$2);
        ULongArray$set_impl_iwotcp(acc, tmp, tmp$ret$0);
      }
       while (inductionVariable < 8);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 8)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp0 = ULongArray$get_impl_9mm87h(acc, i_0);
        // Inline function 'kotlin.UInt.toULong' call
        var this_1 = UIntArray$get_impl_5hlxjw(h, i_0);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value_0 = UInt$__get_data__impl__yvdep0(this_1);
        var tmp$ret$5 = fromInt(value_0) & 4294967295n;
        // Inline function 'kotlin.ULong.plus' call
        var other = ULong$__init__impl__fjierw(tmp$ret$5);
        var tmp$ret$6 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0), ULong$__get_data__impl__cmi1vp(other)));
        ULongArray$set_impl_iwotcp(acc, i_0, tmp$ret$6);
      }
       while (inductionVariable_0 < 8);
    var carry = ULong$__init__impl__fjierw(0n);
    var inductionVariable_1 = 7;
    if (0 <= inductionVariable_1)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + -1 | 0;
        // Inline function 'kotlin.UInt.toULong' call
        var this_2 = UIntArray$get_impl_5hlxjw(h, i_1);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value_1 = UInt$__get_data__impl__yvdep0(this_2);
        var tmp$ret$9 = fromInt(value_1) & 4294967295n;
        var tmp0_0 = ULong$__init__impl__fjierw(tmp$ret$9);
        // Inline function 'kotlin.ULong.times' call
        var other_0 = ULong$__init__impl__fjierw(977n);
        var tmp0_1 = ULong$__init__impl__fjierw(multiply(ULong$__get_data__impl__cmi1vp(tmp0_0), ULong$__get_data__impl__cmi1vp(other_0)));
        // Inline function 'kotlin.ULong.plus' call
        var other_1 = carry;
        var prod = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_1), ULong$__get_data__impl__cmi1vp(other_1)));
        var tmp_0 = i_1 + 1 | 0;
        var tmp0_2 = ULongArray$get_impl_9mm87h(acc, i_1 + 1 | 0);
        // Inline function 'kotlin.ULong.and' call
        var other_2 = ULong$__init__impl__fjierw(4294967295n);
        // Inline function 'kotlin.ULong.plus' call
        var other_3 = ULong$__init__impl__fjierw(ULong$__get_data__impl__cmi1vp(prod) & ULong$__get_data__impl__cmi1vp(other_2));
        var tmp$ret$13 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_2), ULong$__get_data__impl__cmi1vp(other_3)));
        ULongArray$set_impl_iwotcp(acc, tmp_0, tmp$ret$13);
        // Inline function 'kotlin.ULong.shr' call
        carry = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(prod), 32));
      }
       while (0 <= inductionVariable_1);
    var tmp0_3 = ULongArray$get_impl_9mm87h(acc, 0);
    // Inline function 'kotlin.ULong.plus' call
    var other_4 = carry;
    var tmp$ret$15 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_3), ULong$__get_data__impl__cmi1vp(other_4)));
    ULongArray$set_impl_iwotcp(acc, 0, tmp$ret$15);
    var inductionVariable_2 = 8;
    if (1 <= inductionVariable_2)
      do {
        var i_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + -1 | 0;
        var tmp_1 = i_2 - 1 | 0;
        var tmp0_4 = ULongArray$get_impl_9mm87h(acc, i_2 - 1 | 0);
        // Inline function 'kotlin.ULong.shr' call
        var this_3 = ULongArray$get_impl_9mm87h(acc, i_2);
        // Inline function 'kotlin.ULong.plus' call
        var other_5 = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(this_3), 32));
        var tmp$ret$17 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_4), ULong$__get_data__impl__cmi1vp(other_5)));
        ULongArray$set_impl_iwotcp(acc, tmp_1, tmp$ret$17);
        var tmp0_5 = ULongArray$get_impl_9mm87h(acc, i_2);
        // Inline function 'kotlin.ULong.and' call
        var other_6 = ULong$__init__impl__fjierw(4294967295n);
        var tmp$ret$18 = ULong$__init__impl__fjierw(ULong$__get_data__impl__cmi1vp(tmp0_5) & ULong$__get_data__impl__cmi1vp(other_6));
        ULongArray$set_impl_iwotcp(acc, i_2, tmp$ret$18);
      }
       while (1 <= inductionVariable_2);
    var overflow = ULongArray$get_impl_9mm87h(acc, 0);
    // Inline function 'kotlin.UIntArray' call
    var tmp_2 = 0;
    var tmp_3 = new Int32Array(8);
    while (tmp_2 < 8) {
      var tmp_4 = tmp_2;
      // Inline function 'kotlin.ULong.toUInt' call
      var this_4 = ULongArray$get_impl_9mm87h(acc, tmp_4 + 1 | 0);
      // Inline function 'kotlin.toUInt' call
      var this_5 = ULong$__get_data__impl__cmi1vp(this_4);
      // Inline function 'kotlin.UInt.toInt' call
      var this_6 = UInt$__init__impl__unqkj9(convertToInt(this_5));
      tmp_3[tmp_4] = UInt$__get_data__impl__yvdep0(this_6);
      tmp_2 = tmp_2 + 1 | 0;
    }
    var words = UIntArray$__init__impl__z8af7q(tmp_3);
    var result = new UInt256(words);
    $l$loop: while (true) {
      var tmp0_6 = overflow;
      // Inline function 'kotlin.ULong.compareTo' call
      var other_7 = ULong$__init__impl__fjierw(0n);
      if (!(ulongCompare(ULong$__get_data__impl__cmi1vp(tmp0_6), ULong$__get_data__impl__cmi1vp(other_7)) > 0)) {
        break $l$loop;
      }
      var tmp0_7 = overflow;
      // Inline function 'kotlin.ULong.times' call
      var other_8 = ULong$__init__impl__fjierw(977n);
      var ov977 = ULong$__init__impl__fjierw(multiply(ULong$__get_data__impl__cmi1vp(tmp0_7), ULong$__get_data__impl__cmi1vp(other_8)));
      // Inline function 'kotlin.ULong.shl' call
      var this_7 = overflow;
      var ovShift = ULong$__init__impl__fjierw(shiftLeft(ULong$__get_data__impl__cmi1vp(this_7), 32));
      // Inline function 'kotlin.collections.copyOf' call
      var this_8 = result.mig_1;
      // Inline function 'kotlin.collections.copyOf' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$29 = UIntArray$__get_storage__impl__setvsg(this_8).slice();
      var rw = UIntArray$__init__impl__z8af7q(tmp$ret$29);
      // Inline function 'kotlin.UInt.toULong' call
      var this_9 = UIntArray$get_impl_5hlxjw(rw, 7);
      // Inline function 'kotlin.uintToULong' call
      // Inline function 'kotlin.uintToLong' call
      var value_2 = UInt$__get_data__impl__yvdep0(this_9);
      var tmp$ret$33 = fromInt(value_2) & 4294967295n;
      var tmp0_8 = ULong$__init__impl__fjierw(tmp$ret$33);
      // Inline function 'kotlin.ULong.and' call
      var other_9 = ULong$__init__impl__fjierw(4294967295n);
      // Inline function 'kotlin.ULong.plus' call
      var other_10 = ULong$__init__impl__fjierw(ULong$__get_data__impl__cmi1vp(ov977) & ULong$__get_data__impl__cmi1vp(other_9));
      var c = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_8), ULong$__get_data__impl__cmi1vp(other_10)));
      // Inline function 'kotlin.ULong.toUInt' call
      var this_10 = c;
      // Inline function 'kotlin.toUInt' call
      var this_11 = ULong$__get_data__impl__cmi1vp(this_10);
      var tmp$ret$36 = UInt$__init__impl__unqkj9(convertToInt(this_11));
      UIntArray$set_impl_3sgnlc(rw, 7, tmp$ret$36);
      // Inline function 'kotlin.ULong.shr' call
      var this_12 = c;
      var tmp0_9 = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(this_12), 32));
      // Inline function 'kotlin.UInt.toULong' call
      var this_13 = UIntArray$get_impl_5hlxjw(rw, 6);
      // Inline function 'kotlin.uintToULong' call
      // Inline function 'kotlin.uintToLong' call
      var value_3 = UInt$__get_data__impl__yvdep0(this_13);
      var tmp$ret$41 = fromInt(value_3) & 4294967295n;
      // Inline function 'kotlin.ULong.plus' call
      var other_11 = ULong$__init__impl__fjierw(tmp$ret$41);
      var tmp0_10 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_9), ULong$__get_data__impl__cmi1vp(other_11)));
      // Inline function 'kotlin.ULong.shr' call
      // Inline function 'kotlin.ULong.plus' call
      var other_12 = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(ov977), 32));
      var tmp0_11 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_10), ULong$__get_data__impl__cmi1vp(other_12)));
      var tmp0_12 = overflow;
      // Inline function 'kotlin.ULong.and' call
      var other_13 = ULong$__init__impl__fjierw(4294967295n);
      // Inline function 'kotlin.ULong.plus' call
      var other_14 = ULong$__init__impl__fjierw(ULong$__get_data__impl__cmi1vp(tmp0_12) & ULong$__get_data__impl__cmi1vp(other_13));
      c = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_11), ULong$__get_data__impl__cmi1vp(other_14)));
      // Inline function 'kotlin.ULong.toUInt' call
      var this_14 = c;
      // Inline function 'kotlin.toUInt' call
      var this_15 = ULong$__get_data__impl__cmi1vp(this_14);
      var tmp$ret$47 = UInt$__init__impl__unqkj9(convertToInt(this_15));
      UIntArray$set_impl_3sgnlc(rw, 6, tmp$ret$47);
      // Inline function 'kotlin.ULong.shr' call
      var this_16 = c;
      var tmp0_13 = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(this_16), 32));
      // Inline function 'kotlin.UInt.toULong' call
      var this_17 = UIntArray$get_impl_5hlxjw(rw, 5);
      // Inline function 'kotlin.uintToULong' call
      // Inline function 'kotlin.uintToLong' call
      var value_4 = UInt$__get_data__impl__yvdep0(this_17);
      var tmp$ret$52 = fromInt(value_4) & 4294967295n;
      // Inline function 'kotlin.ULong.plus' call
      var other_15 = ULong$__init__impl__fjierw(tmp$ret$52);
      var tmp0_14 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_13), ULong$__get_data__impl__cmi1vp(other_15)));
      // Inline function 'kotlin.ULong.shr' call
      var this_18 = overflow;
      // Inline function 'kotlin.ULong.plus' call
      var other_16 = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(this_18), 32));
      c = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_14), ULong$__get_data__impl__cmi1vp(other_16)));
      // Inline function 'kotlin.ULong.toUInt' call
      var this_19 = c;
      // Inline function 'kotlin.toUInt' call
      var this_20 = ULong$__get_data__impl__cmi1vp(this_19);
      var tmp$ret$56 = UInt$__init__impl__unqkj9(convertToInt(this_20));
      UIntArray$set_impl_3sgnlc(rw, 5, tmp$ret$56);
      // Inline function 'kotlin.ULong.shr' call
      var this_21 = c;
      c = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(this_21), 32));
      var j = 4;
      $l$loop_0: while (true) {
        var tmp_5;
        var tmp0_15 = c;
        // Inline function 'kotlin.ULong.compareTo' call
        var other_17 = ULong$__init__impl__fjierw(0n);
        if (ulongCompare(ULong$__get_data__impl__cmi1vp(tmp0_15), ULong$__get_data__impl__cmi1vp(other_17)) > 0) {
          tmp_5 = j >= 0;
        } else {
          tmp_5 = false;
        }
        if (!tmp_5) {
          break $l$loop_0;
        }
        var tmp0_16 = c;
        // Inline function 'kotlin.UInt.toULong' call
        var this_22 = UIntArray$get_impl_5hlxjw(rw, j);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value_5 = UInt$__get_data__impl__yvdep0(this_22);
        var tmp$ret$62 = fromInt(value_5) & 4294967295n;
        // Inline function 'kotlin.ULong.plus' call
        var other_18 = ULong$__init__impl__fjierw(tmp$ret$62);
        c = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_16), ULong$__get_data__impl__cmi1vp(other_18)));
        var tmp_6 = j;
        // Inline function 'kotlin.ULong.toUInt' call
        var this_23 = c;
        // Inline function 'kotlin.toUInt' call
        var this_24 = ULong$__get_data__impl__cmi1vp(this_23);
        var tmp$ret$64 = UInt$__init__impl__unqkj9(convertToInt(this_24));
        UIntArray$set_impl_3sgnlc(rw, tmp_6, tmp$ret$64);
        // Inline function 'kotlin.ULong.shr' call
        var this_25 = c;
        c = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(this_25), 32));
        j = j - 1 | 0;
      }
      overflow = c;
      result = new UInt256(rw);
    }
    return Secp256k1Field$finalReduce(this, result);
  }
  lig(a, b) {
    var sum = a.zih(b);
    var overflow = sum.iih(a) < 0;
    if (!overflow) {
      return sum.iih(this.gig_1) >= 0 ? sum.xih(this.gig_1) : sum;
    }
    // Inline function 'kotlin.also' call
    var this_0 = new UIntArray(UIntArray$__init__impl__z8af7q_0(8));
    var it = this_0.vm_1;
    UIntArray$set_impl_3sgnlc(it, 6, UInt$__init__impl__unqkj9(1));
    UIntArray$set_impl_3sgnlc(it, 7, UInt$__init__impl__unqkj9(977));
    var tmp$ret$0 = this_0.vm_1;
    var correction = new UInt256(tmp$ret$0);
    var corrected = sum.zih(correction);
    var tmp;
    if (corrected.iih(sum) < 0) {
      tmp = Secp256k1Field$finalReduce(this, corrected.zih(correction));
    } else {
      tmp = Secp256k1Field$finalReduce(this, corrected);
    }
    return tmp;
  }
  kig(a, b) {
    var _destruct__k2r9zo = a.yih(b);
    var result = _destruct__k2r9zo.in();
    var borrowed = _destruct__k2r9zo.jn();
    var tmp;
    if (borrowed) {
      tmp = result.zih(this.gig_1);
    } else {
      tmp = result;
    }
    return tmp;
  }
  iig(a, b) {
    var _destruct__k2r9zo = a.aii(b);
    var high = _destruct__k2r9zo.in();
    var low = _destruct__k2r9zo.jn();
    return this.uih(high, low);
  }
  kih(a) {
    return a.nig() ? UInt256$Companion$getInstance().yif_1 : this.gig_1.xih(a);
  }
  hig(a) {
    // Inline function 'kotlin.require' call
    if (!!a.nig()) {
      var message = 'Cannot invert zero';
      throw IllegalArgumentException.t(toString(message));
    }
    var exp = this.gig_1.xih(UInt256$Companion$getInstance().aig_1);
    return this.jih(a, exp);
  }
  jih(base, exp) {
    if (exp.nig())
      return UInt256$Companion$getInstance().zif_1;
    var result = UInt256$Companion$getInstance().zif_1;
    var b = this.sih(base);
    var bits = exp.bih();
    var inductionVariable = 0;
    if (inductionVariable < bits)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (exp.cih(i)) {
          result = this.iig(result, b);
        }
        if (i < (bits - 1 | 0)) {
          b = this.iig(b, b);
        }
      }
       while (inductionVariable < bits);
    return result;
  }
}
class Sha256 {
  constructor() {
    Sha256$instance = this;
    // Inline function 'kotlin.intArrayOf' call
    this.qih_1 = new Int32Array([1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998]);
  }
  j9a(data) {
    var padded = Sha256$pad(this, data);
    var h0 = 1779033703;
    var h1 = -1150833019;
    var h2 = 1013904242;
    var h3 = -1521486534;
    var h4 = 1359893119;
    var h5 = -1694144372;
    var h6 = 528734635;
    var h7 = 1541459225;
    var w = new Int32Array(64);
    var nestedLast = padded.length - 1 | 0;
    var inductionVariable = 0;
    var last = getProgressionLastElement(0, nestedLast, 64);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 64 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 16)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            w[j] = (padded[i + imul(j, 4) | 0] & 255) << 24 | (padded[(i + imul(j, 4) | 0) + 1 | 0] & 255) << 16 | (padded[(i + imul(j, 4) | 0) + 2 | 0] & 255) << 8 | padded[(i + imul(j, 4) | 0) + 3 | 0] & 255;
          }
           while (inductionVariable_0 < 16);
        var inductionVariable_1 = 16;
        if (inductionVariable_1 < 64)
          do {
            var j_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var s0 = Sha256$rotateRight(this, w[j_0 - 15 | 0], 7) ^ Sha256$rotateRight(this, w[j_0 - 15 | 0], 18) ^ (w[j_0 - 15 | 0] >>> 3 | 0);
            var s1 = Sha256$rotateRight(this, w[j_0 - 2 | 0], 17) ^ Sha256$rotateRight(this, w[j_0 - 2 | 0], 19) ^ (w[j_0 - 2 | 0] >>> 10 | 0);
            w[j_0] = ((w[j_0 - 16 | 0] + s0 | 0) + w[j_0 - 7 | 0] | 0) + s1 | 0;
          }
           while (inductionVariable_1 < 64);
        var a = h0;
        var b = h1;
        var c = h2;
        var d = h3;
        var e = h4;
        var f = h5;
        var g = h6;
        var h = h7;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < 64)
          do {
            var j_1 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var s1_0 = Sha256$rotateRight(this, e, 6) ^ Sha256$rotateRight(this, e, 11) ^ Sha256$rotateRight(this, e, 25);
            var ch = e & f ^ ~e & g;
            var temp1 = (((h + s1_0 | 0) + ch | 0) + this.qih_1[j_1] | 0) + w[j_1] | 0;
            var s0_0 = Sha256$rotateRight(this, a, 2) ^ Sha256$rotateRight(this, a, 13) ^ Sha256$rotateRight(this, a, 22);
            var maj = a & b ^ a & c ^ b & c;
            var temp2 = s0_0 + maj | 0;
            h = g;
            g = f;
            f = e;
            e = d + temp1 | 0;
            d = c;
            c = b;
            b = a;
            a = temp1 + temp2 | 0;
          }
           while (inductionVariable_2 < 64);
        h0 = h0 + a | 0;
        h1 = h1 + b | 0;
        h2 = h2 + c | 0;
        h3 = h3 + d | 0;
        h4 = h4 + e | 0;
        h5 = h5 + f | 0;
        h6 = h6 + g | 0;
        h7 = h7 + h | 0;
      }
       while (!(i === last));
    // Inline function 'kotlin.intArrayOf' call
    var tmp$ret$0 = new Int32Array([h0, h1, h2, h3, h4, h5, h6, h7]);
    return Sha256$toByteArray(this, tmp$ret$0);
  }
}
class TaggedHash {
  constructor() {
    TaggedHash$instance = this;
    this.hii_1 = Sha256$getInstance().j9a(encodeToByteArray('BIP0340/aux'));
    this.iii_1 = Sha256$getInstance().j9a(encodeToByteArray('BIP0340/nonce'));
    this.jii_1 = Sha256$getInstance().j9a(encodeToByteArray('BIP0340/challenge'));
  }
  kii(tag, msg) {
    var tagHash;
    switch (tag) {
      case 'BIP0340/aux':
        tagHash = this.hii_1;
        break;
      case 'BIP0340/nonce':
        tagHash = this.iii_1;
        break;
      case 'BIP0340/challenge':
        tagHash = this.jii_1;
        break;
      default:
        tagHash = Sha256$getInstance().j9a(encodeToByteArray(tag));
        break;
    }
    var tmp = Sha256$getInstance();
    var tmp0 = tagHash;
    // Inline function 'kotlin.collections.plus' call
    var elements = tagHash;
    // Inline function 'kotlin.collections.plus' call
    var this_0 = primitiveArrayConcat([tmp0, elements]);
    var tmp$ret$1 = primitiveArrayConcat([this_0, msg]);
    return tmp.j9a(tmp$ret$1);
  }
}
class UInt256$Companion {
  constructor() {
    UInt256$Companion$instance = this;
    this.yif_1 = new UInt256(UIntArray$__init__impl__z8af7q_0(8));
    // Inline function 'kotlin.also' call
    var this_0 = new UIntArray(UIntArray$__init__impl__z8af7q_0(8));
    var it = this_0.vm_1;
    UIntArray$set_impl_3sgnlc(it, 7, UInt$__init__impl__unqkj9(1));
    var tmp$ret$0 = this_0.vm_1;
    this.zif_1 = new UInt256(tmp$ret$0);
    // Inline function 'kotlin.also' call
    var this_1 = new UIntArray(UIntArray$__init__impl__z8af7q_0(8));
    var it_0 = this_1.vm_1;
    UIntArray$set_impl_3sgnlc(it_0, 7, UInt$__init__impl__unqkj9(2));
    var tmp$ret$2 = this_1.vm_1;
    this.aig_1 = new UInt256(tmp$ret$2);
    // Inline function 'kotlin.also' call
    var this_2 = new UIntArray(UIntArray$__init__impl__z8af7q_0(8));
    var it_1 = this_2.vm_1;
    UIntArray$set_impl_3sgnlc(it_1, 7, UInt$__init__impl__unqkj9(3));
    var tmp$ret$4 = this_2.vm_1;
    this.big_1 = new UInt256(tmp$ret$4);
  }
  oig(v) {
    // Inline function 'kotlin.require' call
    if (!(v >= 0)) {
      var message = 'fromInt requires non-negative value';
      throw IllegalArgumentException.t(toString(message));
    }
    // Inline function 'kotlin.also' call
    var this_0 = new UIntArray(UIntArray$__init__impl__z8af7q_0(8));
    var it = this_0.vm_1;
    // Inline function 'kotlin.toUInt' call
    var tmp$ret$4 = UInt$__init__impl__unqkj9(v);
    UIntArray$set_impl_3sgnlc(it, 7, tmp$ret$4);
    var tmp$ret$2 = this_0.vm_1;
    return new UInt256(tmp$ret$2);
  }
  fii(bytes) {
    // Inline function 'kotlin.require' call
    if (!(bytes.length === 32)) {
      var message = 'Expected 32 bytes, got ' + bytes.length;
      throw IllegalArgumentException.t(toString(message));
    }
    var w = UIntArray$__init__impl__z8af7q_0(8);
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var offset = imul(i, 4);
        // Inline function 'kotlin.toUInt' call
        var this_0 = bytes[offset] & 255;
        // Inline function 'kotlin.UInt.shl' call
        var this_1 = UInt$__init__impl__unqkj9(this_0);
        var tmp0 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_1) << 24);
        // Inline function 'kotlin.toUInt' call
        var this_2 = bytes[offset + 1 | 0] & 255;
        // Inline function 'kotlin.UInt.shl' call
        var this_3 = UInt$__init__impl__unqkj9(this_2);
        // Inline function 'kotlin.UInt.or' call
        var other = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_3) << 16);
        var tmp0_0 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0) | UInt$__get_data__impl__yvdep0(other));
        // Inline function 'kotlin.toUInt' call
        var this_4 = bytes[offset + 2 | 0] & 255;
        // Inline function 'kotlin.UInt.shl' call
        var this_5 = UInt$__init__impl__unqkj9(this_4);
        // Inline function 'kotlin.UInt.or' call
        var other_0 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_5) << 8);
        var tmp0_1 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0_0) | UInt$__get_data__impl__yvdep0(other_0));
        // Inline function 'kotlin.toUInt' call
        var this_6 = bytes[offset + 3 | 0] & 255;
        // Inline function 'kotlin.UInt.or' call
        var other_1 = UInt$__init__impl__unqkj9(this_6);
        var tmp$ret$11 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0_1) | UInt$__get_data__impl__yvdep0(other_1));
        UIntArray$set_impl_3sgnlc(w, i, tmp$ret$11);
      }
       while (inductionVariable < 8);
    return new UInt256(w);
  }
  yig(hex) {
    var padded = padStart(hex, 64, Char$__init__impl__fq95zl(48));
    // Inline function 'kotlin.require' call
    if (!(padded.length === 64)) {
      var message = 'Hex string too long for UInt256';
      throw IllegalArgumentException.t(toString(message));
    }
    var bytes = new Int8Array(32);
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        bytes[i] = toByte(UInt256$Companion$hexDigit(this, charCodeAt(padded, imul(i, 2))) << 4 | UInt256$Companion$hexDigit(this, charCodeAt(padded, imul(i, 2) + 1 | 0)));
      }
       while (inductionVariable < 32);
    return this.fii(bytes);
  }
}
class UInt256 {
  constructor(words) {
    UInt256$Companion$getInstance();
    UInt256$static_init();
    this.mig_1 = words;
    // Inline function 'kotlin.require' call
    if (!(UIntArray$__get_size__impl__b1m232(this.mig_1) === 8)) {
      var message = 'UInt256 requires exactly 8 words';
      throw IllegalArgumentException.t(toString(message));
    }
  }
  z8y() {
    var result = new Int8Array(32);
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = imul(i, 4);
        // Inline function 'kotlin.UInt.shr' call
        var this_0 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
        // Inline function 'kotlin.UInt.toByte' call
        var this_1 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_0) >>> 24 | 0);
        result[tmp] = toByte(UInt$__get_data__impl__yvdep0(this_1));
        var tmp_0 = imul(i, 4) + 1 | 0;
        // Inline function 'kotlin.UInt.shr' call
        var this_2 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
        // Inline function 'kotlin.UInt.toByte' call
        var this_3 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_2) >>> 16 | 0);
        result[tmp_0] = toByte(UInt$__get_data__impl__yvdep0(this_3));
        var tmp_1 = imul(i, 4) + 2 | 0;
        // Inline function 'kotlin.UInt.shr' call
        var this_4 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
        // Inline function 'kotlin.UInt.toByte' call
        var this_5 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_4) >>> 8 | 0);
        result[tmp_1] = toByte(UInt$__get_data__impl__yvdep0(this_5));
        var tmp_2 = imul(i, 4) + 3 | 0;
        // Inline function 'kotlin.UInt.toByte' call
        var this_6 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
        result[tmp_2] = toByte(UInt$__get_data__impl__yvdep0(this_6));
      }
       while (inductionVariable < 8);
    return result;
  }
  mii() {
    var hexChars = '0123456789abcdef';
    var bytes = this.z8y();
    var sb = StringBuilder.yd(64);
    var inductionVariable = 0;
    var last = bytes.length;
    while (inductionVariable < last) {
      var b = bytes[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var v = b & 255;
      sb.y3(charCodeAt(hexChars, v >>> 4 | 0));
      sb.y3(charCodeAt(hexChars, v & 15));
    }
    return sb.toString();
  }
  nig() {
    var tmp0 = this.mig_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.all' call
      var _iterator__ex2g4s = UIntArray$iterator_impl_wi4146(tmp0);
      while (_iterator__ex2g4s.a4()) {
        var element = _iterator__ex2g4s.b4().oy_1;
        if (!(element === UInt$__init__impl__unqkj9(0))) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  gih() {
    var tmp0 = UIntArray$get_impl_5hlxjw(this.mig_1, 7);
    // Inline function 'kotlin.UInt.and' call
    var other = UInt$__init__impl__unqkj9(1);
    return UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0) & UInt$__get_data__impl__yvdep0(other)) === UInt$__init__impl__unqkj9(0);
  }
  cih(n) {
    if (n < 0 || n >= 256)
      return false;
    var wordIndex = 7 - (n / 32 | 0) | 0;
    var bitIndex = n % 32 | 0;
    // Inline function 'kotlin.UInt.shr' call
    var this_0 = UIntArray$get_impl_5hlxjw(this.mig_1, wordIndex);
    var tmp0 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_0) >>> bitIndex | 0);
    // Inline function 'kotlin.UInt.and' call
    var other = UInt$__init__impl__unqkj9(1);
    return UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0) & UInt$__get_data__impl__yvdep0(other)) === UInt$__init__impl__unqkj9(1);
  }
  bih() {
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(UIntArray$get_impl_5hlxjw(this.mig_1, i) === UInt$__init__impl__unqkj9(0))) {
          // Inline function 'kotlin.countLeadingZeroBits' call
          // Inline function 'kotlin.UInt.toInt' call
          var this_0 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
          // Inline function 'kotlin.countLeadingZeroBits' call
          var this_1 = UInt$__get_data__impl__yvdep0(this_0);
          var topBits = 32 - clz32(this_1) | 0;
          return imul(7 - i | 0, 32) + topBits | 0;
        }
      }
       while (inductionVariable < 8);
    return 0;
  }
  zih(other) {
    var result = UIntArray$__init__impl__z8af7q_0(8);
    var carry = ULong$__init__impl__fjierw(0n);
    var inductionVariable = 7;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        // Inline function 'kotlin.UInt.toULong' call
        var this_0 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value = UInt$__get_data__impl__yvdep0(this_0);
        var tmp$ret$2 = fromInt(value) & 4294967295n;
        var tmp0 = ULong$__init__impl__fjierw(tmp$ret$2);
        // Inline function 'kotlin.UInt.toULong' call
        var this_1 = UIntArray$get_impl_5hlxjw(other.mig_1, i);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value_0 = UInt$__get_data__impl__yvdep0(this_1);
        var tmp$ret$5 = fromInt(value_0) & 4294967295n;
        // Inline function 'kotlin.ULong.plus' call
        var other_0 = ULong$__init__impl__fjierw(tmp$ret$5);
        var tmp0_0 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0), ULong$__get_data__impl__cmi1vp(other_0)));
        // Inline function 'kotlin.ULong.plus' call
        var other_1 = carry;
        var sum = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_0), ULong$__get_data__impl__cmi1vp(other_1)));
        // Inline function 'kotlin.ULong.toUInt' call
        // Inline function 'kotlin.toUInt' call
        var this_2 = ULong$__get_data__impl__cmi1vp(sum);
        var tmp$ret$8 = UInt$__init__impl__unqkj9(convertToInt(this_2));
        UIntArray$set_impl_3sgnlc(result, i, tmp$ret$8);
        // Inline function 'kotlin.ULong.shr' call
        carry = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(sum), 32));
      }
       while (0 <= inductionVariable);
    return new UInt256(result);
  }
  xih(other) {
    var result = this.yih(other).in();
    return result;
  }
  yih(other) {
    var result = UIntArray$__init__impl__z8af7q_0(8);
    var borrow = ULong$__init__impl__fjierw(0n);
    var inductionVariable = 7;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        // Inline function 'kotlin.UInt.toULong' call
        var this_0 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value = UInt$__get_data__impl__yvdep0(this_0);
        var tmp$ret$2 = fromInt(value) & 4294967295n;
        var a = ULong$__init__impl__fjierw(tmp$ret$2);
        // Inline function 'kotlin.UInt.toULong' call
        var this_1 = UIntArray$get_impl_5hlxjw(other.mig_1, i);
        // Inline function 'kotlin.uintToULong' call
        // Inline function 'kotlin.uintToLong' call
        var value_0 = UInt$__get_data__impl__yvdep0(this_1);
        var tmp$ret$5 = fromInt(value_0) & 4294967295n;
        var tmp0 = ULong$__init__impl__fjierw(tmp$ret$5);
        // Inline function 'kotlin.ULong.plus' call
        var other_0 = borrow;
        var b = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0), ULong$__get_data__impl__cmi1vp(other_0)));
        // Inline function 'kotlin.ULong.compareTo' call
        if (ulongCompare(ULong$__get_data__impl__cmi1vp(a), ULong$__get_data__impl__cmi1vp(b)) >= 0) {
          // Inline function 'kotlin.ULong.minus' call
          // Inline function 'kotlin.ULong.toUInt' call
          var this_2 = ULong$__init__impl__fjierw(subtract(ULong$__get_data__impl__cmi1vp(a), ULong$__get_data__impl__cmi1vp(b)));
          // Inline function 'kotlin.toUInt' call
          var this_3 = ULong$__get_data__impl__cmi1vp(this_2);
          var tmp$ret$9 = UInt$__init__impl__unqkj9(convertToInt(this_3));
          UIntArray$set_impl_3sgnlc(result, i, tmp$ret$9);
          borrow = ULong$__init__impl__fjierw(0n);
        } else {
          // Inline function 'kotlin.ULong.plus' call
          var other_1 = ULong$__init__impl__fjierw(4294967296n);
          // Inline function 'kotlin.ULong.minus' call
          var this_4 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(a), ULong$__get_data__impl__cmi1vp(other_1)));
          // Inline function 'kotlin.ULong.toUInt' call
          var this_5 = ULong$__init__impl__fjierw(subtract(ULong$__get_data__impl__cmi1vp(this_4), ULong$__get_data__impl__cmi1vp(b)));
          // Inline function 'kotlin.toUInt' call
          var this_6 = ULong$__get_data__impl__cmi1vp(this_5);
          var tmp$ret$13 = UInt$__init__impl__unqkj9(convertToInt(this_6));
          UIntArray$set_impl_3sgnlc(result, i, tmp$ret$13);
          borrow = ULong$__init__impl__fjierw(1n);
        }
      }
       while (0 <= inductionVariable);
    return new Pair(new UInt256(result), !(borrow === ULong$__init__impl__fjierw(0n)));
  }
  aii(other) {
    var result = ULongArray$__init__impl__fz0jjx(16);
    var inductionVariable = 7;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var carry = ULong$__init__impl__fjierw(0n);
        var inductionVariable_0 = 7;
        if (0 <= inductionVariable_0)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            // Inline function 'kotlin.UInt.toULong' call
            var this_0 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
            // Inline function 'kotlin.uintToULong' call
            // Inline function 'kotlin.uintToLong' call
            var value = UInt$__get_data__impl__yvdep0(this_0);
            var tmp$ret$2 = fromInt(value) & 4294967295n;
            var tmp0 = ULong$__init__impl__fjierw(tmp$ret$2);
            // Inline function 'kotlin.UInt.toULong' call
            var this_1 = UIntArray$get_impl_5hlxjw(other.mig_1, j);
            // Inline function 'kotlin.uintToULong' call
            // Inline function 'kotlin.uintToLong' call
            var value_0 = UInt$__get_data__impl__yvdep0(this_1);
            var tmp$ret$5 = fromInt(value_0) & 4294967295n;
            // Inline function 'kotlin.ULong.times' call
            var other_0 = ULong$__init__impl__fjierw(tmp$ret$5);
            var tmp0_0 = ULong$__init__impl__fjierw(multiply(ULong$__get_data__impl__cmi1vp(tmp0), ULong$__get_data__impl__cmi1vp(other_0)));
            // Inline function 'kotlin.ULong.plus' call
            var other_1 = ULongArray$get_impl_9mm87h(result, (i + j | 0) + 1 | 0);
            var tmp0_1 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_0), ULong$__get_data__impl__cmi1vp(other_1)));
            // Inline function 'kotlin.ULong.plus' call
            var other_2 = carry;
            var prod = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_1), ULong$__get_data__impl__cmi1vp(other_2)));
            var tmp = (i + j | 0) + 1 | 0;
            // Inline function 'kotlin.ULong.and' call
            var other_3 = ULong$__init__impl__fjierw(4294967295n);
            var tmp$ret$9 = ULong$__init__impl__fjierw(ULong$__get_data__impl__cmi1vp(prod) & ULong$__get_data__impl__cmi1vp(other_3));
            ULongArray$set_impl_iwotcp(result, tmp, tmp$ret$9);
            // Inline function 'kotlin.ULong.shr' call
            carry = ULong$__init__impl__fjierw(shiftRightUnsigned(ULong$__get_data__impl__cmi1vp(prod), 32));
          }
           while (0 <= inductionVariable_0);
        var tmp0_2 = ULongArray$get_impl_9mm87h(result, i);
        // Inline function 'kotlin.ULong.plus' call
        var other_4 = carry;
        var tmp$ret$11 = ULong$__init__impl__fjierw(add(ULong$__get_data__impl__cmi1vp(tmp0_2), ULong$__get_data__impl__cmi1vp(other_4)));
        ULongArray$set_impl_iwotcp(result, i, tmp$ret$11);
      }
       while (0 <= inductionVariable);
    // Inline function 'kotlin.UIntArray' call
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(8);
    while (tmp_0 < 8) {
      var tmp_2 = tmp_0;
      // Inline function 'kotlin.ULong.toUInt' call
      var this_2 = ULongArray$get_impl_9mm87h(result, tmp_2);
      // Inline function 'kotlin.toUInt' call
      var this_3 = ULong$__get_data__impl__cmi1vp(this_2);
      // Inline function 'kotlin.UInt.toInt' call
      var this_4 = UInt$__init__impl__unqkj9(convertToInt(this_3));
      tmp_1[tmp_2] = UInt$__get_data__impl__yvdep0(this_4);
      tmp_0 = tmp_0 + 1 | 0;
    }
    var high = UIntArray$__init__impl__z8af7q(tmp_1);
    // Inline function 'kotlin.UIntArray' call
    var tmp_3 = 0;
    var tmp_4 = new Int32Array(8);
    while (tmp_3 < 8) {
      var tmp_5 = tmp_3;
      // Inline function 'kotlin.ULong.toUInt' call
      var this_5 = ULongArray$get_impl_9mm87h(result, tmp_5 + 8 | 0);
      // Inline function 'kotlin.toUInt' call
      var this_6 = ULong$__get_data__impl__cmi1vp(this_5);
      // Inline function 'kotlin.UInt.toInt' call
      var this_7 = UInt$__init__impl__unqkj9(convertToInt(this_6));
      tmp_4[tmp_5] = UInt$__get_data__impl__yvdep0(this_7);
      tmp_3 = tmp_3 + 1 | 0;
    }
    var low = UIntArray$__init__impl__z8af7q(tmp_4);
    return new Pair(new UInt256(high), new UInt256(low));
  }
  tih(divisor) {
    // Inline function 'kotlin.require' call
    if (!!divisor.nig()) {
      var message = 'Division by zero';
      throw IllegalArgumentException.t(toString(message));
    }
    if (this.iih(divisor) < 0)
      return new Pair(UInt256$Companion$getInstance().yif_1, this);
    if (this.equals(divisor))
      return new Pair(UInt256$Companion$getInstance().zif_1, UInt256$Companion$getInstance().yif_1);
    var quotient = UIntArray$__init__impl__z8af7q_0(8);
    var remainder = UInt256$Companion$getInstance().yif_1;
    var bits = this.bih();
    var inductionVariable = bits - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        remainder = remainder.vih(1);
        if (this.cih(i)) {
          remainder = remainder.wih(UInt256$Companion$getInstance().zif_1);
        }
        if (remainder.iih(divisor) >= 0) {
          var sub = remainder.yih(divisor).in();
          remainder = sub;
          var wordIdx = 7 - (i / 32 | 0) | 0;
          var bitIdx = i % 32 | 0;
          var tmp0 = UIntArray$get_impl_5hlxjw(quotient, wordIdx);
          // Inline function 'kotlin.UInt.shl' call
          var this_0 = UInt$__init__impl__unqkj9(1);
          // Inline function 'kotlin.UInt.or' call
          var other = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_0) << bitIdx);
          var tmp$ret$3 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0) | UInt$__get_data__impl__yvdep0(other));
          UIntArray$set_impl_3sgnlc(quotient, wordIdx, tmp$ret$3);
        }
      }
       while (0 <= inductionVariable);
    return new Pair(new UInt256(quotient), remainder);
  }
  vih(n) {
    if (n === 0)
      return this;
    if (n >= 256)
      return UInt256$Companion$getInstance().yif_1;
    var wordShift = n / 32 | 0;
    var bitShift = n % 32 | 0;
    var result = UIntArray$__init__impl__z8af7q_0(8);
    if (bitShift === 0) {
      var inductionVariable = 0;
      var last = 8 - wordShift | 0;
      if (inductionVariable < last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          UIntArray$set_impl_3sgnlc(result, i, UIntArray$get_impl_5hlxjw(this.mig_1, i + wordShift | 0));
        }
         while (inductionVariable < last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = 8 - wordShift | 0;
      if (inductionVariable_0 < last_0)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          // Inline function 'kotlin.UInt.shl' call
          var this_0 = UIntArray$get_impl_5hlxjw(this.mig_1, i_0 + wordShift | 0);
          var tmp$ret$0 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(this_0) << bitShift);
          UIntArray$set_impl_3sgnlc(result, i_0, tmp$ret$0);
          if (((i_0 + wordShift | 0) + 1 | 0) < 8) {
            var tmp0 = UIntArray$get_impl_5hlxjw(result, i_0);
            var tmp0_0 = UIntArray$get_impl_5hlxjw(this.mig_1, (i_0 + wordShift | 0) + 1 | 0);
            // Inline function 'kotlin.UInt.shr' call
            var bitCount = 32 - bitShift | 0;
            // Inline function 'kotlin.UInt.or' call
            var other = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0_0) >>> bitCount | 0);
            var tmp$ret$2 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0) | UInt$__get_data__impl__yvdep0(other));
            UIntArray$set_impl_3sgnlc(result, i_0, tmp$ret$2);
          }
        }
         while (inductionVariable_0 < last_0);
    }
    return new UInt256(result);
  }
  wih(other) {
    var result = UIntArray$__init__impl__z8af7q_0(8);
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
        // Inline function 'kotlin.UInt.or' call
        var other_0 = UIntArray$get_impl_5hlxjw(other.mig_1, i);
        var tmp$ret$0 = UInt$__init__impl__unqkj9(UInt$__get_data__impl__yvdep0(tmp0) | UInt$__get_data__impl__yvdep0(other_0));
        UIntArray$set_impl_3sgnlc(result, i, tmp$ret$0);
      }
       while (inductionVariable < 8);
    return new UInt256(result);
  }
  iih(other) {
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(UIntArray$get_impl_5hlxjw(this.mig_1, i) === UIntArray$get_impl_5hlxjw(other.mig_1, i))) {
          var tmp0 = UIntArray$get_impl_5hlxjw(this.mig_1, i);
          // Inline function 'kotlin.UInt.compareTo' call
          var other_0 = UIntArray$get_impl_5hlxjw(other.mig_1, i);
          return uintCompare(UInt$__get_data__impl__yvdep0(tmp0), UInt$__get_data__impl__yvdep0(other_0));
        }
      }
       while (inductionVariable < 8);
    return 0;
  }
  d(other) {
    var tmp = ensureNotNull(other);
    return this.iih(tmp instanceof UInt256 ? tmp : THROW_CCE());
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof UInt256))
      return false;
    return contentEquals(this.mig_1, other.mig_1);
  }
  hashCode() {
    return contentHashCode(this.mig_1);
  }
  toString() {
    return 'UInt256(0x' + this.mii() + ')';
  }
}
//endregion
var Aes$instance;
function Aes$getInstance() {
  if (Aes$instance === VOID)
    new Aes();
  return Aes$instance;
}
function Aes$keyExpansion($this, key) {
  var w = new Int32Array(60);
  var inductionVariable = 0;
  if (inductionVariable < 8)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      w[i] = (key[imul(4, i)] & 255) << 24 | (key[imul(4, i) + 1 | 0] & 255) << 16 | (key[imul(4, i) + 2 | 0] & 255) << 8 | key[imul(4, i) + 3 | 0] & 255;
    }
     while (inductionVariable < 8);
  var inductionVariable_0 = 8;
  if (inductionVariable_0 < 60)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var temp = w[i_0 - 1 | 0];
      if ((i_0 % 8 | 0) === 0) {
        temp = Aes$subWord($this, Aes$rotWord($this, temp)) ^ $this.nif_1[i_0 / 8 | 0];
      } else if ((i_0 % 8 | 0) === 4) {
        temp = Aes$subWord($this, temp);
      }
      w[i_0] = w[i_0 - 8 | 0] ^ temp;
    }
     while (inductionVariable_0 < 60);
  var tmp = 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_0 = Array(15);
  while (tmp < 15) {
    var tmp_1 = tmp;
    var tmp_2 = 0;
    var tmp_3 = new Int32Array(4);
    while (tmp_2 < 4) {
      var tmp_4 = tmp_2;
      tmp_3[tmp_4] = w[imul(tmp_1, 4) + tmp_4 | 0];
      tmp_2 = tmp_2 + 1 | 0;
    }
    tmp_0[tmp_1] = tmp_3;
    tmp = tmp + 1 | 0;
  }
  return tmp_0;
}
function Aes$subWord($this, word) {
  return $this.lif_1[(word >>> 24 | 0) & 255] << 24 | $this.lif_1[(word >>> 16 | 0) & 255] << 16 | $this.lif_1[(word >>> 8 | 0) & 255] << 8 | $this.lif_1[word & 255];
}
function Aes$rotWord($this, word) {
  return word << 8 | (word >>> 24 | 0);
}
function Aes$addRoundKey($this, state, roundKeys, round) {
  var rk = roundKeys[round];
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var c = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      state[0][c] = state[0][c] ^ (rk[c] >>> 24 | 0) & 255;
      state[1][c] = state[1][c] ^ (rk[c] >>> 16 | 0) & 255;
      state[2][c] = state[2][c] ^ (rk[c] >>> 8 | 0) & 255;
      state[3][c] = state[3][c] ^ rk[c] & 255;
    }
     while (inductionVariable < 4);
}
function Aes$subBytes($this, state) {
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < 4)
        do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          state[r][c] = $this.lif_1[state[r][c]];
        }
         while (inductionVariable_0 < 4);
    }
     while (inductionVariable < 4);
}
function Aes$invSubBytes($this, state) {
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < 4)
        do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          state[r][c] = $this.mif_1[state[r][c]];
        }
         while (inductionVariable_0 < 4);
    }
     while (inductionVariable < 4);
}
function Aes$shiftRows($this, state) {
  var t1 = state[1][0];
  state[1][0] = state[1][1];
  state[1][1] = state[1][2];
  state[1][2] = state[1][3];
  state[1][3] = t1;
  var t = state[2][0];
  state[2][0] = state[2][2];
  state[2][2] = t;
  t = state[2][1];
  state[2][1] = state[2][3];
  state[2][3] = t;
  var t3 = state[3][3];
  state[3][3] = state[3][2];
  state[3][2] = state[3][1];
  state[3][1] = state[3][0];
  state[3][0] = t3;
}
function Aes$invShiftRows($this, state) {
  var t1 = state[1][3];
  state[1][3] = state[1][2];
  state[1][2] = state[1][1];
  state[1][1] = state[1][0];
  state[1][0] = t1;
  var t = state[2][0];
  state[2][0] = state[2][2];
  state[2][2] = t;
  t = state[2][1];
  state[2][1] = state[2][3];
  state[2][3] = t;
  var t3 = state[3][0];
  state[3][0] = state[3][1];
  state[3][1] = state[3][2];
  state[3][2] = state[3][3];
  state[3][3] = t3;
}
function Aes$mixColumns($this, state) {
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var c = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var s0 = state[0][c];
      var s1 = state[1][c];
      var s2 = state[2][c];
      var s3 = state[3][c];
      state[0][c] = Aes$gmul($this, 2, s0) ^ Aes$gmul($this, 3, s1) ^ s2 ^ s3;
      state[1][c] = s0 ^ Aes$gmul($this, 2, s1) ^ Aes$gmul($this, 3, s2) ^ s3;
      state[2][c] = s0 ^ s1 ^ Aes$gmul($this, 2, s2) ^ Aes$gmul($this, 3, s3);
      state[3][c] = Aes$gmul($this, 3, s0) ^ s1 ^ s2 ^ Aes$gmul($this, 2, s3);
    }
     while (inductionVariable < 4);
}
function Aes$invMixColumns($this, state) {
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var c = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var s0 = state[0][c];
      var s1 = state[1][c];
      var s2 = state[2][c];
      var s3 = state[3][c];
      state[0][c] = Aes$gmul($this, 14, s0) ^ Aes$gmul($this, 11, s1) ^ Aes$gmul($this, 13, s2) ^ Aes$gmul($this, 9, s3);
      state[1][c] = Aes$gmul($this, 9, s0) ^ Aes$gmul($this, 14, s1) ^ Aes$gmul($this, 11, s2) ^ Aes$gmul($this, 13, s3);
      state[2][c] = Aes$gmul($this, 13, s0) ^ Aes$gmul($this, 9, s1) ^ Aes$gmul($this, 14, s2) ^ Aes$gmul($this, 11, s3);
      state[3][c] = Aes$gmul($this, 11, s0) ^ Aes$gmul($this, 13, s1) ^ Aes$gmul($this, 9, s2) ^ Aes$gmul($this, 14, s3);
    }
     while (inductionVariable < 4);
}
function Aes$gmul($this, a, b) {
  var result = 0;
  var aa = a;
  var bb = b;
  var inductionVariable = 0;
  if (inductionVariable < 8)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!((bb & 1) === 0))
        result = result ^ aa;
      var hi = aa & 128;
      aa = aa << 1 & 255;
      if (!(hi === 0))
        aa = aa ^ 27;
      bb = bb >> 1;
    }
     while (inductionVariable < 8);
  return result;
}
var AesCbc$instance;
function AesCbc$pkcs7Pad($this, data) {
  var padLen = 16 - (data.length % 16 | 0) | 0;
  var padded = new Int8Array(data.length + padLen | 0);
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = data.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  arrayCopy(data, padded, 0, 0, endIndex);
  var inductionVariable = data.length;
  var last = padded.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      padded[i] = toByte(padLen);
    }
     while (inductionVariable < last);
  return padded;
}
function AesCbc$pkcs7Unpad($this, data) {
  // Inline function 'kotlin.collections.isNotEmpty' call
  // Inline function 'kotlin.collections.isEmpty' call
  // Inline function 'kotlin.require' call
  if (!!(data.length === 0)) {
    var message = 'Data must not be empty';
    throw IllegalArgumentException.t(toString(message));
  }
  var padLen = last(data) & 255;
  // Inline function 'kotlin.require' call
  if (!(1 <= padLen ? padLen <= 16 : false)) {
    var message_0 = 'Invalid PKCS7 padding: ' + padLen;
    throw IllegalArgumentException.t(toString(message_0));
  }
  var inductionVariable = data.length - padLen | 0;
  var last_0 = data.length;
  if (inductionVariable < last_0)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.require' call
      if (!((data[i] & 255) === padLen)) {
        var message_1 = 'Invalid PKCS7 padding';
        throw IllegalArgumentException.t(toString(message_1));
      }
    }
     while (inductionVariable < last_0);
  return copyOfRange(data, 0, data.length - padLen | 0);
}
var ChaCha20$instance;
function ChaCha20$block($this, key, counter, nonce) {
  var state = ChaCha20$initState($this, key, counter, nonce);
  // Inline function 'kotlin.collections.copyOf' call
  // Inline function 'kotlin.js.asDynamic' call
  var working = state.slice();
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 10)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      ChaCha20$quarterRound(ChaCha20$instance, working, 0, 4, 8, 12);
      ChaCha20$quarterRound(ChaCha20$instance, working, 1, 5, 9, 13);
      ChaCha20$quarterRound(ChaCha20$instance, working, 2, 6, 10, 14);
      ChaCha20$quarterRound(ChaCha20$instance, working, 3, 7, 11, 15);
      ChaCha20$quarterRound(ChaCha20$instance, working, 0, 5, 10, 15);
      ChaCha20$quarterRound(ChaCha20$instance, working, 1, 6, 11, 12);
      ChaCha20$quarterRound(ChaCha20$instance, working, 2, 7, 8, 13);
      ChaCha20$quarterRound(ChaCha20$instance, working, 3, 4, 9, 14);
    }
     while (inductionVariable < 10);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 < 16)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      working[i] = working[i] + state[i] | 0;
    }
     while (inductionVariable_0 < 16);
  var result = new Int8Array(64);
  var inductionVariable_1 = 0;
  if (inductionVariable_1 < 16)
    do {
      var i_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      result[imul(i_0, 4)] = toByte(working[i_0]);
      result[imul(i_0, 4) + 1 | 0] = toByte(working[i_0] >> 8);
      result[imul(i_0, 4) + 2 | 0] = toByte(working[i_0] >> 16);
      result[imul(i_0, 4) + 3 | 0] = toByte(working[i_0] >> 24);
    }
     while (inductionVariable_1 < 16);
  return result;
}
function ChaCha20$initState($this, key, counter, nonce) {
  var state = new Int32Array(16);
  state[0] = 1634760805;
  state[1] = 857760878;
  state[2] = 2036477234;
  state[3] = 1797285236;
  var inductionVariable = 0;
  if (inductionVariable < 8)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      state[4 + i | 0] = ChaCha20$littleEndianToInt($this, key, imul(i, 4));
    }
     while (inductionVariable < 8);
  state[12] = counter;
  var inductionVariable_0 = 0;
  if (inductionVariable_0 < 3)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      state[13 + i_0 | 0] = ChaCha20$littleEndianToInt($this, nonce, imul(i_0, 4));
    }
     while (inductionVariable_0 < 3);
  return state;
}
function ChaCha20$quarterRound($this, state, a, b, c, d) {
  state[a] = state[a] + state[b] | 0;
  state[d] = ChaCha20$rotateLeft($this, state[d] ^ state[a], 16);
  state[c] = state[c] + state[d] | 0;
  state[b] = ChaCha20$rotateLeft($this, state[b] ^ state[c], 12);
  state[a] = state[a] + state[b] | 0;
  state[d] = ChaCha20$rotateLeft($this, state[d] ^ state[a], 8);
  state[c] = state[c] + state[d] | 0;
  state[b] = ChaCha20$rotateLeft($this, state[b] ^ state[c], 7);
}
function ChaCha20$rotateLeft($this, $receiver, n) {
  return $receiver << n | ($receiver >>> (32 - n | 0) | 0);
}
function ChaCha20$littleEndianToInt($this, bytes, offset) {
  return bytes[offset] & 255 | (bytes[offset + 1 | 0] & 255) << 8 | (bytes[offset + 2 | 0] & 255) << 16 | (bytes[offset + 3 | 0] & 255) << 24;
}
var ECMath$instance;
function ECMath$getInstance() {
  if (ECMath$instance === VOID)
    new ECMath();
  return ECMath$instance;
}
function ECMath$jacobianToAffine($this, jp) {
  if (jp.xif())
    return ECPoint$Infinity$getInstance();
  if (jp.wif_1.equals(UInt256$Companion$getInstance().zif_1))
    return new ECPoint$Affine(jp.uif_1, jp.vif_1);
  var zInv = $this.cig_1.hig(jp.wif_1);
  var zInv2 = $this.cig_1.iig(zInv, zInv);
  var zInv3 = $this.cig_1.iig(zInv2, zInv);
  var ax = $this.cig_1.iig(jp.uif_1, zInv2);
  var ay = $this.cig_1.iig(jp.vif_1, zInv3);
  return new ECPoint$Affine(ax, ay);
}
function ECMath$jacobianAdd($this, p1, p2) {
  if (p1.xif())
    return p2;
  if (p2.xif())
    return p1;
  var z1sq = $this.cig_1.iig(p1.wif_1, p1.wif_1);
  var z2sq = $this.cig_1.iig(p2.wif_1, p2.wif_1);
  var u1 = $this.cig_1.iig(p1.uif_1, z2sq);
  var u2 = $this.cig_1.iig(p2.uif_1, z1sq);
  var s1 = $this.cig_1.iig(p1.vif_1, $this.cig_1.iig(z2sq, p2.wif_1));
  var s2 = $this.cig_1.iig(p2.vif_1, $this.cig_1.iig(z1sq, p1.wif_1));
  if (u1.equals(u2)) {
    if (s1.equals(s2)) {
      return ECMath$jacobianDouble($this, p1);
    }
    return JacobianPoint$Companion$getInstance().jig_1;
  }
  var h = $this.cig_1.kig(u2, u1);
  var r = $this.cig_1.kig(s2, s1);
  var h2 = $this.cig_1.iig(h, h);
  var h3 = $this.cig_1.iig(h2, h);
  var u1h2 = $this.cig_1.iig(u1, h2);
  var x3 = $this.cig_1.kig($this.cig_1.kig($this.cig_1.iig(r, r), h3), $this.cig_1.lig(u1h2, u1h2));
  var y3 = $this.cig_1.kig($this.cig_1.iig(r, $this.cig_1.kig(u1h2, x3)), $this.cig_1.iig(s1, h3));
  var z3 = $this.cig_1.iig($this.cig_1.iig(h, p1.wif_1), p2.wif_1);
  return new JacobianPoint(x3, y3, z3);
}
function ECMath$jacobianDouble($this, jp) {
  if (jp.xif())
    return JacobianPoint$Companion$getInstance().jig_1;
  if (jp.vif_1.nig())
    return JacobianPoint$Companion$getInstance().jig_1;
  var ysq = $this.cig_1.iig(jp.vif_1, jp.vif_1);
  var fourB = $this.cig_1.iig($this.cig_1.iig(UInt256$Companion$getInstance().oig(4), jp.uif_1), ysq);
  var eightC = $this.cig_1.iig(UInt256$Companion$getInstance().oig(8), $this.cig_1.iig(ysq, ysq));
  var xsq = $this.cig_1.iig(jp.uif_1, jp.uif_1);
  var d = $this.cig_1.lig($this.cig_1.lig(xsq, xsq), xsq);
  var x3 = $this.cig_1.kig($this.cig_1.iig(d, d), $this.cig_1.lig(fourB, fourB));
  var y3 = $this.cig_1.kig($this.cig_1.iig(d, $this.cig_1.kig(fourB, x3)), eightC);
  var z3 = $this.cig_1.iig($this.cig_1.lig(jp.vif_1, jp.vif_1), jp.wif_1);
  return new JacobianPoint(x3, y3, z3);
}
var ECPoint$Infinity$instance;
function ECPoint$Infinity$getInstance() {
  if (ECPoint$Infinity$instance === VOID)
    new ECPoint$Infinity();
  return ECPoint$Infinity$instance;
}
var JacobianPoint$Companion$instance;
function JacobianPoint$Companion$getInstance() {
  JacobianPoint$static_init();
  return JacobianPoint$Companion$instance;
}
var JacobianPoint$static_init_state;
function JacobianPoint$static_init() {
  var state = JacobianPoint$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(JacobianPoint);
  }
  JacobianPoint$static_init_state = 0;
  try {
    if (JacobianPoint$Companion$instance === VOID)
      new JacobianPoint$Companion();
  } catch ($p) {
    var reason = $p;
    JacobianPoint$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var Hkdf$instance;
var HmacSha256$instance;
var Secp256k1$instance;
function Secp256k1$getInstance() {
  if (Secp256k1$instance === VOID)
    new Secp256k1();
  return Secp256k1$instance;
}
var Secp256k1Curve$instance;
function Secp256k1Curve$getInstance() {
  if (Secp256k1Curve$instance === VOID)
    new Secp256k1Curve();
  return Secp256k1Curve$instance;
}
var Secp256k1Field$instance;
function Secp256k1Field$getInstance() {
  if (Secp256k1Field$instance === VOID)
    new Secp256k1Field();
  return Secp256k1Field$instance;
}
function Secp256k1Field$finalReduce($this, v) {
  var r = v;
  while (r.iih($this.gig_1) >= 0) {
    r = r.xih($this.gig_1);
  }
  return r;
}
var Sha256$instance;
function Sha256$getInstance() {
  if (Sha256$instance === VOID)
    new Sha256();
  return Sha256$instance;
}
function Sha256$pad($this, data) {
  // Inline function 'kotlin.Long.times' call
  var this_0 = fromInt(data.length);
  var bitLength = multiply(this_0, fromInt(8));
  var paddingLength = ((56 - ((data.length + 1 | 0) % 64 | 0) | 0) + 64 | 0) % 64 | 0;
  var padded = new Int8Array(((data.length + 1 | 0) + paddingLength | 0) + 8 | 0);
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = data.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  arrayCopy(data, padded, 0, 0, endIndex);
  padded[data.length] = -128;
  var inductionVariable = 0;
  if (inductionVariable < 8)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      padded[(padded.length - 8 | 0) + i | 0] = convertToByte(shiftRightUnsigned(bitLength, 56 - imul(i, 8) | 0));
    }
     while (inductionVariable < 8);
  return padded;
}
function Sha256$rotateRight($this, $receiver, n) {
  return $receiver >>> n | 0 | $receiver << (32 - n | 0);
}
function Sha256$toByteArray($this, $receiver) {
  var result = new Int8Array(imul($receiver.length, 4));
  var inductionVariable = 0;
  var last = $receiver.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      result[imul(i, 4)] = toByte($receiver[i] >>> 24 | 0);
      result[imul(i, 4) + 1 | 0] = toByte($receiver[i] >>> 16 | 0);
      result[imul(i, 4) + 2 | 0] = toByte($receiver[i] >>> 8 | 0);
      result[imul(i, 4) + 3 | 0] = toByte($receiver[i]);
    }
     while (inductionVariable <= last);
  return result;
}
var TaggedHash$instance;
function TaggedHash$getInstance() {
  if (TaggedHash$instance === VOID)
    new TaggedHash();
  return TaggedHash$instance;
}
var UInt256$Companion$instance;
function UInt256$Companion$getInstance() {
  UInt256$static_init();
  return UInt256$Companion$instance;
}
function UInt256$Companion$hexDigit($this, c) {
  var tmp;
  if (Char$__init__impl__fq95zl(48) <= c ? c <= Char$__init__impl__fq95zl(57) : false) {
    tmp = Char$minus_impl_uffpsb(c, Char$__init__impl__fq95zl(48));
  } else if (Char$__init__impl__fq95zl(97) <= c ? c <= Char$__init__impl__fq95zl(102) : false) {
    tmp = Char$minus_impl_uffpsb(c, Char$__init__impl__fq95zl(97)) + 10 | 0;
  } else if (Char$__init__impl__fq95zl(65) <= c ? c <= Char$__init__impl__fq95zl(70) : false) {
    tmp = Char$minus_impl_uffpsb(c, Char$__init__impl__fq95zl(65)) + 10 | 0;
  } else {
    throw IllegalArgumentException.t('Invalid hex char: ' + toString_0(c));
  }
  return tmp;
}
var UInt256$static_init_state;
function UInt256$static_init() {
  var state = UInt256$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(UInt256);
  }
  UInt256$static_init_state = 0;
  try {
    if (UInt256$Companion$instance === VOID)
      new UInt256$Companion();
  } catch ($p) {
    var reason = $p;
    UInt256$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
//region block: post-declaration
initMetadataForObject(Aes, 'Aes');
initMetadataForObject(AesCbc, 'AesCbc');
initMetadataForObject(ChaCha20, 'ChaCha20');
initMetadataForObject(ECMath, 'ECMath');
initMetadataForClass(ECPoint, 'ECPoint');
initMetadataForClass(ECPoint$Affine, 'Affine');
initMetadataForObject(ECPoint$Infinity, 'Infinity');
initMetadataForCompanion(JacobianPoint$Companion);
initMetadataForClass(JacobianPoint, 'JacobianPoint');
initMetadataForObject(Hkdf, 'Hkdf');
initMetadataForObject(HmacSha256, 'HmacSha256');
initMetadataForClass(ModularArithmetic, 'ModularArithmetic');
initMetadataForObject(Secp256k1, 'Secp256k1');
initMetadataForObject(Secp256k1Curve, 'Secp256k1Curve');
initMetadataForObject(Secp256k1Field, 'Secp256k1Field');
initMetadataForObject(Sha256, 'Sha256');
initMetadataForObject(TaggedHash, 'TaggedHash');
initMetadataForCompanion(UInt256$Companion);
initMetadataForClass(UInt256, 'UInt256', VOID, VOID, [Comparable]);
//endregion
//region block: init
AesCbc$instance = new AesCbc();
ChaCha20$instance = new ChaCha20();
JacobianPoint$static_init_state = 1;
Hkdf$instance = new Hkdf();
HmacSha256$instance = new HmacSha256();
UInt256$static_init_state = 1;
//endregion
//region block: exports
export {
  AesCbc$instance as AesCbc$instance2xar8mqijg9g7,
  ChaCha20$instance as ChaCha20$instance35wdto476zp2x,
  Hkdf$instance as Hkdf$instance2o3k3ioswhc4y,
  HmacSha256$instance as HmacSha256$instancevwqq1src38tw,
  Secp256k1$getInstance as Secp256k1$getInstance2namoo9h79m9m,
};
//endregion

//# sourceMappingURL=knostr-cipher.mjs.map
