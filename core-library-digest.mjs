import {
  hashCodeq5arwsb9dgti as hashCode,
  createThis2j2avj17cvnv2 as createThis,
  isBlank1dvkhjjvox3p0 as isBlank,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  toString1pkumu07cwy4m as toString,
  fill3lmv1pckd4inv as fill,
  arrayCopytctsywo3h7gj as arrayCopy,
  equals2au1ep9vhcato as equals,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
} from './kotlin-kotlin-stdlib.mjs';
import { InvalidParameterException2mvcdeorw8u1i as InvalidParameterException } from './error-library-error.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class Digest {
  static g9a(algorithm, blockSize, digestLength) {
    var $this = createThis(this);
    Digest$init_org_kotlincrypto_core_digest_Digest($this);
    // Inline function 'org.kotlincrypto.core.digest.internal.initializeBuffer' call
    // Inline function 'kotlin.text.isNotBlank' call
    var tmp0 = !isBlank(algorithm);
    $l$block: {
      // Inline function 'org.kotlincrypto.error.requireParam' call
      // Inline function 'kotlin.contracts.contract' call
      if (tmp0) {
        break $l$block;
      }
      var message = 'algorithm cannot be blank';
      throw InvalidParameterException.b9a(toString(message));
    }
    var tmp0_0 = blockSize > 0;
    $l$block_0: {
      // Inline function 'org.kotlincrypto.error.requireParam' call
      // Inline function 'kotlin.contracts.contract' call
      if (tmp0_0) {
        break $l$block_0;
      }
      var message_0 = 'blockSize must be greater than 0';
      throw InvalidParameterException.b9a(toString(message_0));
    }
    var tmp0_1 = (blockSize % 8 | 0) === 0;
    $l$block_1: {
      // Inline function 'org.kotlincrypto.error.requireParam' call
      // Inline function 'kotlin.contracts.contract' call
      if (tmp0_1) {
        break $l$block_1;
      }
      var message_1 = 'blockSize must be a factor of 8';
      throw InvalidParameterException.b9a(toString(message_1));
    }
    var tmp0_2 = digestLength >= 0;
    $l$block_2: {
      // Inline function 'org.kotlincrypto.error.requireParam' call
      // Inline function 'kotlin.contracts.contract' call
      if (tmp0_2) {
        break $l$block_2;
      }
      var message_2 = 'digestLength cannot be negative';
      throw InvalidParameterException.b9a(toString(message_2));
    }
    $this.e9a_1 = Buffer$__init__impl__l1cf0l(new Int8Array(blockSize));
    $this.c9a_1 = algorithm;
    $this.d9a_1 = digestLength;
    $this.f9a_1 = 0;
    return $this;
  }
  h9a() {
    return this.d9a_1;
  }
  i9a() {
    return this.c9a_1;
  }
  j9a(input) {
    // Inline function 'org.kotlincrypto.core.digest.internal.commonDigest' call
    var this_0 = this.e9a_1;
    // Inline function 'kotlin.contracts.contract' call
    var p2 = input.length;
    this.k9a(input, 0, p2);
    // Inline function 'org.kotlincrypto.core.digest.internal.commonDigest' call
    var bufPos = this.f9a_1;
    // Inline function 'kotlin.contracts.contract' call
    fill(Buffer$__get_value__impl__d62yxz(this_0), 0, bufPos);
    var p0 = Buffer$__get_value__impl__d62yxz(this_0);
    var digest = this.l9a(p0, bufPos);
    // Inline function 'org.kotlincrypto.core.digest.internal.commonReset' call
    // Inline function 'kotlin.contracts.contract' call
    fill(Buffer$__get_value__impl__d62yxz(this_0), 0);
    this.f9a_1 = 0;
    this.m9a();
    return digest;
  }
  k9a(input, offset, len) {
    var tmp0 = this.e9a_1;
    var tmp8 = this.f9a_1;
    $l$block: {
      // Inline function 'org.kotlincrypto.core.digest.internal.commonUpdate' call
      // Inline function 'kotlin.contracts.contract' call
      var buf = Buffer$__get_value__impl__d62yxz(tmp0);
      var blockSize = buf.length;
      var limitInput = offset + len | 0;
      var posInput = offset;
      var posBuf = tmp8;
      if (posBuf > 0) {
        if ((posBuf + len | 0) < blockSize) {
          var tmp4 = posBuf;
          // Inline function 'kotlin.collections.copyInto' call
          var startIndex = posInput;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          arrayCopy(input, buf, tmp4, startIndex, limitInput);
          this.f9a_1 = posBuf + len | 0;
          break $l$block;
        }
        var needed = blockSize - posBuf | 0;
        var tmp4_0 = posBuf;
        var tmp6 = posInput;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = posInput + needed | 0;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        arrayCopy(input, buf, tmp4_0, tmp6, endIndex);
        this.n9a(buf, 0);
        posBuf = 0;
        posInput = posInput + needed | 0;
      }
      $l$loop: while (posInput < limitInput) {
        var posNext = posInput + blockSize | 0;
        if (posNext > limitInput) {
          // Inline function 'kotlin.collections.copyInto' call
          var startIndex_0 = posInput;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          arrayCopy(input, buf, 0, startIndex_0, limitInput);
          posBuf = limitInput - posInput | 0;
          break $l$loop;
        }
        var p1 = posInput;
        this.n9a(input, p1);
        posInput = posNext;
      }
      this.f9a_1 = posBuf;
    }
  }
  equals(other) {
    var tmp;
    if (other instanceof Digest) {
      tmp = equals(other.e9a_1, this.e9a_1);
    } else {
      tmp = false;
    }
    return tmp;
  }
  hashCode() {
    return Buffer$hashCode_impl_5ech1q(this.e9a_1);
  }
  toString() {
    // Inline function 'org.kotlincrypto.core.digest.internal.commonToString' call
    return 'Digest[' + this.i9a() + ']@' + this.hashCode();
  }
}
//endregion
function Buffer$__init__impl__l1cf0l(value) {
  return value;
}
function Buffer$__get_value__impl__d62yxz($this) {
  return $this;
}
function Buffer$hashCode_impl_5ech1q($this) {
  return hashCode($this);
}
function Digest$init_org_kotlincrypto_core_digest_Digest(_this__u8e3s4) {
}
//region block: post-declaration
initMetadataForClass(Digest, 'Digest');
//endregion
//region block: exports
export {
  Digest as Digest1vc95ftpmqvn1,
};
//endregion

//# sourceMappingURL=core-library-digest.mjs.map
