import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  VOID3gxj6tk5isa35 as VOID,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  fill3lmv1pckd4inv as fill,
  fill2542d4m9l93pn as fill_0,
  arrayCopytctsywo3h7gj as arrayCopy,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
} from './kotlin-kotlin-stdlib.mjs';
import { Digest1vc95ftpmqvn1 as Digest } from './core-library-digest.mjs';
import { Counter$Bit3217m1n1f00xdaa as Counter$Bit32 } from './bitops-library-bits.mjs';
import { Endian$Big$getInstance1v51w3qf17ptw as Endian$Big$getInstance } from './bitops-library-endian.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class Bit32Digest$Companion {
  constructor() {
    Bit32Digest$Companion$instance = this;
    this.s9b_1 = 64;
    // Inline function 'kotlin.intArrayOf' call
    this.t9b_1 = new Int32Array([1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998]);
  }
}
class Bit32Digest extends Digest {
  static c9c(bitStrength, h) {
    Bit32Digest$Companion$getInstance();
    Bit32Digest$static_init();
    var $this = this.g9a('SHA-' + bitStrength, 64, bitStrength / 8 | 0);
    Bit32Digest$init_org_kotlincrypto_hash_sha2_Bit32Digest($this);
    $this.y9b_1 = h;
    $this.z9b_1 = new Int32Array(64);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    $this.a9c_1 = h.slice();
    $this.b9c_1 = Counter$Bit32.e9b(64);
    return $this;
  }
  n9a(input, offset) {
    var x = this.z9b_1;
    Endian$Big$getInstance();
    // Inline function 'org.kotlincrypto.bitops.endian.Endian$Big.bePackIntoUnsafe' call
    var sourceIndexEnd = offset + 64 | 0;
    Endian$Big$getInstance().r9b(input, x, 0, offset, sourceIndexEnd);
    var inductionVariable = 16;
    if (inductionVariable < 64)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x15 = x[i - 15 | 0];
        var s0 = (x15 >>> 7 | 0 | x15 << 25) ^ (x15 >>> 18 | 0 | x15 << 14) ^ (x15 >>> 3 | 0);
        var x2 = x[i - 2 | 0];
        var s1 = (x2 >>> 17 | 0 | x2 << 15) ^ (x2 >>> 19 | 0 | x2 << 13) ^ (x2 >>> 10 | 0);
        var x16 = x[i - 16 | 0];
        var x7 = x[i - 7 | 0];
        x[i] = ((x16 + s0 | 0) + x7 | 0) + s1 | 0;
      }
       while (inductionVariable < 64);
    var k = Bit32Digest$Companion$getInstance().t9b_1;
    var state = this.a9c_1;
    var a = state[0];
    var b = state[1];
    var c = state[2];
    var d = state[3];
    var e = state[4];
    var f = state[5];
    var g = state[6];
    var h = state[7];
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 64)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var s0_0 = (a >>> 2 | 0 | a << 30) ^ (a >>> 13 | 0 | a << 19) ^ (a >>> 22 | 0 | a << 10);
        var s1_0 = (e >>> 6 | 0 | e << 26) ^ (e >>> 11 | 0 | e << 21) ^ (e >>> 25 | 0 | e << 7);
        var ch = e & f ^ ~e & g;
        var maj = a & b ^ a & c ^ b & c;
        var t1 = (((h + s1_0 | 0) + ch | 0) + k[i_0] | 0) + x[i_0] | 0;
        var t2 = s0_0 + maj | 0;
        h = g;
        g = f;
        f = e;
        e = d + t1 | 0;
        d = c;
        c = b;
        b = a;
        a = t1 + t2 | 0;
      }
       while (inductionVariable_0 < 64);
    state[0] = state[0] + a | 0;
    state[1] = state[1] + b | 0;
    state[2] = state[2] + c | 0;
    state[3] = state[3] + d | 0;
    state[4] = state[4] + e | 0;
    state[5] = state[5] + f | 0;
    state[6] = state[6] + g | 0;
    state[7] = state[7] + h | 0;
    this.b9c_1.f9b();
  }
  l9a(buf, bufPos) {
    var digest = new Int8Array(this.h9a());
    this.d9c(digest, 0, buf, bufPos);
    return digest;
  }
  d9c(dest, destOffset, buf, bufPos) {
    var tmp0_container = this.b9c_1.g9b(bufPos).w9a();
    var bitsLo = tmp0_container.in();
    var bitsHi = tmp0_container.jn();
    buf[bufPos] = -128;
    if ((bufPos + 1 | 0) > 56) {
      this.n9a(buf, 0);
      fill(buf, 0, 0, 56);
    }
    // Inline function 'org.kotlincrypto.bitops.endian.Endian$Big.bePackIntoUnsafe' call
    Endian$Big$getInstance();
    Endian$Big$getInstance().p9b(bitsHi, buf, 56);
    // Inline function 'org.kotlincrypto.bitops.endian.Endian$Big.bePackIntoUnsafe' call
    Endian$Big$getInstance();
    Endian$Big$getInstance().p9b(bitsLo, buf, 60);
    this.n9a(buf, 0);
    Endian$Big$getInstance();
    var tmp2 = this.a9c_1;
    // Inline function 'org.kotlincrypto.bitops.endian.Endian$Big.bePackIntoUnsafe' call
    var sourceIndexEnd = this.h9a() / 4 | 0;
    Endian$Big$getInstance().q9b(tmp2, dest, destOffset, 0, sourceIndexEnd);
  }
  m9a() {
    fill_0(this.z9b_1, 0);
    var tmp0 = this.y9b_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.a9c_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0, destination, 0, 0, endIndex);
    this.b9c_1.h9b();
  }
}
class SHA256$Companion {
  constructor() {
    SHA256$Companion$instance = this;
    // Inline function 'kotlin.intArrayOf' call
    this.e9c_1 = new Int32Array([1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225]);
  }
}
class SHA256 extends Bit32Digest {
  static n9c() {
    SHA256$Companion$getInstance();
    SHA256$static_init();
    var $this = this.c9c(256, SHA256$Companion$getInstance().e9c_1);
    SHA256$init_org_kotlincrypto_hash_sha2_SHA256($this);
    return $this;
  }
}
//endregion
var Bit32Digest$Companion$instance;
function Bit32Digest$Companion$getInstance() {
  Bit32Digest$static_init();
  return Bit32Digest$Companion$instance;
}
var Bit32Digest$static_init_state;
function Bit32Digest$static_init() {
  var state = Bit32Digest$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(Bit32Digest);
  }
  Bit32Digest$static_init_state = 0;
  try {
    if (Bit32Digest$Companion$instance === VOID)
      new Bit32Digest$Companion();
  } catch ($p) {
    var reason = $p;
    Bit32Digest$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function Bit32Digest$init_org_kotlincrypto_hash_sha2_Bit32Digest(_this__u8e3s4) {
  Bit32Digest$Companion$getInstance();
  Bit32Digest$static_init();
}
var SHA256$Companion$instance;
function SHA256$Companion$getInstance() {
  SHA256$static_init();
  return SHA256$Companion$instance;
}
var SHA256$static_init_state;
function SHA256$static_init() {
  var state = SHA256$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(SHA256);
  }
  SHA256$static_init_state = 0;
  try {
    Bit32Digest$static_init();
    if (SHA256$Companion$instance === VOID)
      new SHA256$Companion();
  } catch ($p) {
    var reason = $p;
    SHA256$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function SHA256$init_org_kotlincrypto_hash_sha2_SHA256(_this__u8e3s4) {
  SHA256$Companion$getInstance();
  SHA256$static_init();
}
//region block: post-declaration
initMetadataForCompanion(Bit32Digest$Companion);
initMetadataForClass(Bit32Digest, 'Bit32Digest');
initMetadataForCompanion(SHA256$Companion);
initMetadataForClass(SHA256, 'SHA256', SHA256.n9c);
//endregion
//region block: init
Bit32Digest$static_init_state = 1;
SHA256$static_init_state = 1;
//endregion
//region block: exports
export {
  SHA256 as SHA256nymudvmltc47,
};
//endregion

//# sourceMappingURL=hash-library-sha2.mjs.map
