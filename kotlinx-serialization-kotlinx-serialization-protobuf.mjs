import {
  EmptySerializersModule991ju6pz9b79 as EmptySerializersModule,
  BinaryFormat3f3aelhmz0ro1 as BinaryFormat,
  SerializableWithd2dap36updxd as SerializableWith,
  get_elementDescriptors13xxljc24xo44 as get_elementDescriptors,
  SEALED_getInstance19i1cdv1u9v1e as SEALED_getInstance,
  getPolymorphicDescriptors28tu404k84a43 as getPolymorphicDescriptors,
  OPEN_getInstance3fojhnrvzj4l0 as OPEN_getInstance,
  SerializationExceptioneqrdve3ts2n9 as SerializationException,
  STRING_getInstance7xungxdjbzv as STRING_getInstance,
  PrimitiveKindndgbuh6is7ze as PrimitiveKind,
  get_nullable1xmxlk8ba6b4f as get_nullable,
  ByteArraySerializersn06x87bo7h0 as ByteArraySerializer,
  SerialDescriptorbzxbhtn690r4 as SerialDescriptor,
  KSerializerzf77vz1967fq as KSerializer,
  MapLikeSerializer39txwolqjdcc2 as MapLikeSerializer,
  MapEntrySerializer3oe1sx5ozvw2u as MapEntrySerializer,
  SetSerializert3lb0yy9iftr as SetSerializer,
  AbstractCollectionSerializer32faixtbm1vtg as AbstractCollectionSerializer,
  MAP_getInstance3e78m6vf98i66 as MAP_getInstance,
  LIST_getInstance2vniy0f7mmb29 as LIST_getInstance,
  ElementMarker33ojvsajwmzts as ElementMarker,
  PolymorphicKindla9gurooefwb as PolymorphicKind,
  OBJECT_getInstancerq52wx6ymebx as OBJECT_getInstance,
  CLASS_getInstance3jy3ydw5832xx as CLASS_getInstance,
  UByteArraySerializer1sccfecbzq55o as UByteArraySerializer,
  DeserializationStrategy1z3z5pj9f7zc8 as DeserializationStrategy,
  SerializationStrategyh6ouydnm6hci as SerializationStrategy,
  decodeSerializableElement$defaulthisepbk9rprr as decodeSerializableElement$default,
  decodeSerializableValue3h7ajfesxzjda as decodeSerializableValue,
  decodeSequentially27kmi8jnnsnbc as decodeSequentially,
  decodeCollectionSize3l4gjp9ef5h8u as decodeCollectionSize,
  Decoder23nde051s631g as Decoder,
  CompositeDecoder2tzm7wpwkr0og as CompositeDecoder,
  encodeNotNullMark352dnk5r97tvq as encodeNotNullMark,
  beginCollection27i47rk9upjw4 as beginCollection,
  encodeSerializableValue1mu7jsn2oheqi as encodeSerializableValue,
  encodeNullableSerializableValue22qo2euy9x1r4 as encodeNullableSerializableValue,
  shouldEncodeElementDefault1vy568gzcy4z0 as shouldEncodeElementDefault,
  Encoderqvmrpqtq8hnu as Encoder,
  CompositeEncoderknecpkexzn3v as CompositeEncoder,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import {
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  getStringHashCode26igk1bx568vk as getStringHashCode,
  Unit_instance3kz1zqli6gr1r as Unit_instance,
  Enum3alwj03lh1n41 as Enum,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  contentHashCode25jw6rgkgywwr as contentHashCode,
  getKClassFromExpression348iqjl4fnx2f as getKClassFromExpression,
  contentEquals1cdp6c846cfdi as contentEquals,
  Companion_instance13way2il9a8jt as Companion_instance,
  enumEntries20mr21zbe3az4 as enumEntries,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  toList3jhuyej2anx2q as toList,
  equals2au1ep9vhcato as equals,
  Collection1k04j3hzsbod0 as Collection,
  isInterface3d6p8outrmvmk as isInterface,
  fromInt2ii0rejb1w62w as fromInt,
  captureStack1fzi4aczwc4hg as captureStack,
  convertToInty04h231mmjoh as convertToInt,
  toString1pkumu07cwy4m as toString,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  noWhenBranchMatchedException2a6r7ubxgky5j as noWhenBranchMatchedException,
  HashMap1a0ld5kgwhmhv as HashMap,
  ArrayList3it5z8td81qkl as ArrayList,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  primitiveArrayConcatwxgknw08pmlb as primitiveArrayConcat,
  KtMap140uvy3s5zad8 as KtMap,
  mapCapacity1h45rc3eh9p2l as mapCapacity,
  coerceAtLeast2bkz8m9ik7hep as coerceAtLeast,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  constructCallableReference23y65rf941mch as constructCallableReference,
  toByte4i43936u611k as toByte,
  toShort36kaw0zjdq3ex as toShort,
  numberToChar93r9buh19yek as numberToChar,
  UByteArray2qu4d6gwssdf9 as UByteArray,
  _UByteArray___get_storage__impl__d4kctt1j62rlq0o4l4a as _UByteArray___get_storage__impl__d4kctt,
  _UByteArray___init__impl__ip4y9n1laeec2dn8xeh as _UByteArray___init__impl__ip4y9n,
  isByteArray4nnzfn1x4o3w as isByteArray,
  negate13xrbakfwasjy as negate,
  singleOrNullrknfaxokm1sl as singleOrNull,
  Char__toInt_impl_vasixd28v1p2u6jau5g as Char__toInt_impl_vasixd,
  shiftLeft3tsh2sstjchzn as shiftLeft,
  shiftRight2gqph14wydb8s as shiftRight,
  FloatCompanionObject_instanceokgc3apyetrg as FloatCompanionObject_instance,
  floatFromBits1n9d03e2m5i5s as floatFromBits,
  DoubleCompanionObject_instance43opzxl97v4p as DoubleCompanionObject_instance,
  doubleFromBits153kwgwnt8ety as doubleFromBits,
  copyOf9mbsebmgnw4t as copyOf,
  protoOf180f3jzyo7rfj as protoOf,
  toRawBits2035dtuolth0v as toRawBits,
  toRawBits3bthuu8natj5y as toRawBits_0,
  encodeToByteArray1onwao0uakjfh as encodeToByteArray,
  takeHighestOneBit9p7rdtda63bc as takeHighestOneBit,
  arrayCopytctsywo3h7gj as arrayCopy,
  convertToByte2t4hntblnhq2k as convertToByte,
  shiftRightUnsigned1ga7wnvbv2qur as shiftRightUnsigned,
  countLeadingZeroBits1tnrq8lk0emwh as countLeadingZeroBits,
  decodeToString1dbzcjd620q25 as decodeToString,
  copyOfRange3alro60z4hhf8 as copyOfRange,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class ProtoBuf {
  constructor(encodeDefaults, serializersModule) {
    Default_getInstance();
    this.amy_1 = encodeDefaults;
    this.bmy_1 = serializersModule;
  }
  f10() {
    return this.bmy_1;
  }
  h11(serializer, value) {
    var output = new ByteArrayOutput();
    var encoder = new ProtobufEncoder(this, new ProtobufWriter(output), serializer.uz());
    encoder.g10(serializer, value);
    return output.l8y();
  }
  i11(deserializer, bytes) {
    var input = new ByteArrayInput(bytes);
    var decoder = new ProtobufDecoder(this, new ProtobufReader(input), deserializer.uz());
    return decoder.j10(deserializer);
  }
}
class Default extends ProtoBuf {
  constructor() {
    Default_instance = null;
    super(false, EmptySerializersModule());
    Default_instance = this;
  }
}
class ProtoBufBuilder {
  constructor(proto) {
    this.vmy_1 = proto.amy_1;
    this.wmy_1 = proto.f10();
  }
}
class ProtoBufImpl extends ProtoBuf {}
class ProtoNumber {
  constructor(number) {
    this.xmy_1 = number;
  }
  equals(other) {
    if (!(other instanceof ProtoNumber))
      return false;
    var tmp0_other_with_cast = other instanceof ProtoNumber ? other : THROW_CCE();
    if (!(this.xmy_1 === tmp0_other_with_cast.xmy_1))
      return false;
    return true;
  }
  hashCode() {
    return imul(getStringHashCode('number'), 127) ^ this.xmy_1;
  }
  toString() {
    return '@kotlinx.serialization.protobuf.ProtoNumber(' + 'number=' + this.xmy_1 + ')';
  }
}
class ProtoPacked {
  equals(other) {
    if (!(other instanceof ProtoPacked))
      return false;
    other instanceof ProtoPacked || THROW_CCE();
    return true;
  }
  hashCode() {
    return 0;
  }
  toString() {
    return '@kotlinx.serialization.protobuf.ProtoPacked(' + ')';
  }
}
class ProtoIntegerType extends Enum {
  constructor(name, ordinal, signature) {
    super(name, ordinal);
    this.amz_1 = signature;
  }
}
class ProtoOneOf {}
class ProtoType {}
class Companion {
  constructor() {
    Companion_instance_0 = this;
    this.bmz_1 = new ProtoUnknownFieldHolder(new Int8Array(0));
  }
}
class ProtoUnknownFieldHolder {
  constructor(fields) {
    Companion_getInstance();
    this.cmz_1 = fields;
  }
  l2() {
    return this.cmz_1.length;
  }
  hashCode() {
    return contentHashCode(this.cmz_1);
  }
  equals(other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof ProtoUnknownFieldHolder))
      THROW_CCE();
    return contentEquals(this.cmz_1, other.cmz_1);
  }
  toString() {
    return 'ProtoUnknownFieldHolder(size=' + this.l2() + ')';
  }
}
class Companion_0 {
  constructor() {
    Companion_instance_1 = this;
    var tmp = this;
    var tmp_0 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(8);
    while (tmp_0 < 8) {
      var tmp_2 = tmp_0;
      // Inline function 'kotlin.collections.find' call
      var tmp0 = get_entries();
      var tmp$ret$3;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.l1();
        while (_iterator__ex2g4s.m1()) {
          var element = _iterator__ex2g4s.n1();
          if (element.fmz_1 === tmp_2) {
            tmp$ret$3 = element;
            break $l$block;
          }
        }
        tmp$ret$3 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$3;
      tmp_1[tmp_2] = tmp0_elvis_lhs == null ? ProtoWireType_INVALID_getInstance() : tmp0_elvis_lhs;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.gmz_1 = tmp_1;
  }
  hmz(value) {
    return this.gmz_1[value & 7];
  }
}
class ProtoWireType extends Enum {
  constructor(name, ordinal, typeId) {
    super(name, ordinal);
    this.fmz_1 = typeId;
  }
  imz(tag) {
    return tag << 3 | this.fmz_1;
  }
  toString() {
    return this.r1_1 + '(' + this.fmz_1 + ')';
  }
}
class ProtobufDecodingException extends SerializationException {
  constructor(message, e) {
    return new.target.pmz(message, e);
  }
  static pmz(message, e) {
    e = e === VOID ? null : e;
    var $this = this.y11(message, e);
    captureStack($this, $this.omz_1);
    return $this;
  }
}
class ProtobufTaggedBase {
  constructor() {
    this.zn0_1 = new BigInt64Array(8);
    this.an1_1 = -1;
  }
  bn1() {
    return this.zn0_1[this.an1_1];
  }
  cn1() {
    return this.an1_1 === -1 ? 19500n : this.zn0_1[this.an1_1];
  }
  dn1() {
    var tmp;
    if (this.an1_1 === -1) {
      tmp = 19500n;
    } else {
      var tmp_0 = this.zn0_1;
      var _unary__edvuaz = this.an1_1;
      this.an1_1 = _unary__edvuaz - 1 | 0;
      tmp = tmp_0[_unary__edvuaz];
    }
    return tmp;
  }
  en1(tag) {
    if (tag === 19500n)
      return Unit_instance;
    this.an1_1 = this.an1_1 + 1 | 0;
    var idx = this.an1_1;
    if (this.an1_1 >= this.zn0_1.length) {
      expand(this);
    }
    this.zn0_1[idx] = tag;
  }
  j1l() {
    if (this.an1_1 >= 0) {
      var tmp = this.zn0_1;
      var _unary__edvuaz = this.an1_1;
      this.an1_1 = _unary__edvuaz - 1 | 0;
      return tmp[_unary__edvuaz];
    }
    throw SerializationException.v11('No tag in stack for requested element');
  }
}
class ProtobufTaggedDecoder extends ProtobufTaggedBase {
  yn0(tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.en1(tag);
    return this;
  }
  g14() {
    return true;
  }
  h14() {
    return null;
  }
  i14() {
    return this.mn0(this.dn1());
  }
  j14() {
    return this.nn0(this.dn1());
  }
  k14() {
    return this.on0(this.dn1());
  }
  l14() {
    return this.pn0(this.dn1());
  }
  m14() {
    return this.qn0(this.dn1());
  }
  n14() {
    return this.rn0(this.dn1());
  }
  o14() {
    return this.sn0(this.dn1());
  }
  p14() {
    return this.tn0(this.dn1());
  }
  q14() {
    return this.jn0(this.dn1());
  }
  r14(enumDescriptor) {
    return this.un0(this.dn1(), enumDescriptor);
  }
  u14(descriptor) {
    return this;
  }
  v14(descriptor) {
  }
  w14(descriptor, index) {
    return this.mn0(this.n1k(descriptor, index));
  }
  x14(descriptor, index) {
    return this.nn0(this.n1k(descriptor, index));
  }
  y14(descriptor, index) {
    return this.on0(this.n1k(descriptor, index));
  }
  z14(descriptor, index) {
    return this.pn0(this.n1k(descriptor, index));
  }
  a15(descriptor, index) {
    return this.qn0(this.n1k(descriptor, index));
  }
  b15(descriptor, index) {
    return this.rn0(this.n1k(descriptor, index));
  }
  c15(descriptor, index) {
    return this.sn0(this.n1k(descriptor, index));
  }
  d15(descriptor, index) {
    return this.tn0(this.n1k(descriptor, index));
  }
  e15(descriptor, index) {
    return this.jn0(this.n1k(descriptor, index));
  }
  g15(descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufTaggedBase.tagBlock' call
    var tag = this.n1k(descriptor, index);
    this.en1(tag);
    return this.t14(deserializer, previousValue);
  }
  i15(descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufTaggedBase.tagBlock' call
    var tag = this.n1k(descriptor, index);
    this.en1(tag);
    var tmp;
    if (this.g14()) {
      tmp = this.t14(deserializer, previousValue);
    } else {
      tmp = this.h14();
    }
    return tmp;
  }
  s14(descriptor) {
    return this.yn0(this.dn1(), descriptor);
  }
  f15(descriptor, index) {
    return this.yn0(this.n1k(descriptor, index), descriptor.h13(index));
  }
}
class ProtobufDecoder extends ProtobufTaggedDecoder {
  constructor(proto, reader, descriptor) {
    super();
    this.mmy_1 = proto;
    this.nmy_1 = reader;
    this.omy_1 = descriptor;
    this.pmy_1 = null;
    this.qmy_1 = null;
    this.rmy_1 = null;
    this.smy_1 = -1;
    this.tmy_1 = false;
    var tmp = this;
    tmp.umy_1 = new ElementMarker(this.omy_1, ProtobufDecoder$readIfAbsent$ref(this));
    this.ln0(this.omy_1);
  }
  f10() {
    return this.mmy_1.f10();
  }
  kn0() {
    return this.nmy_1.fn0_1;
  }
  ln0(descriptor) {
    var elements = descriptor.d13();
    if (elements < 32) {
      var tmp = 0;
      var tmp_0 = elements + 1 | 0;
      var tmp_1 = new Int32Array(tmp_0);
      while (tmp < tmp_0) {
        tmp_1[tmp] = -1;
        tmp = tmp + 1 | 0;
      }
      var cache = tmp_1;
      var inductionVariable = 0;
      if (inductionVariable < elements)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var protoId = extractProtoId(descriptor, i, false);
          if (0 <= protoId ? protoId <= elements : false) {
            cache[protoId] = i;
          } else {
            return populateCacheMap(this, descriptor, elements);
          }
        }
         while (inductionVariable < elements);
      this.pmy_1 = cache;
    } else {
      populateCacheMap(this, descriptor, elements);
    }
  }
  u14(descriptor) {
    var tmp;
    try {
      var tmp0_subject = descriptor.b13();
      var tmp_0;
      if (equals(tmp0_subject, LIST_getInstance())) {
        var tag = this.cn1();
        var tmp_1;
        if (equals(this.omy_1.b13(), LIST_getInstance()) && !(tag === 19500n) && !equals(this.omy_1, descriptor)) {
          var reader = makeDelimited(this.nmy_1, tag);
          reader.un2();
          // Inline function 'kotlinx.serialization.protobuf.internal.ProtoDesc' call
          var packedBits = false ? 4294967296n : 0n;
          var oneOfBits = false ? 68719476736n : 0n;
          var unknownBits = false ? 137438953472n : 0n;
          var tmp$ret$0 = packedBits | oneOfBits | ProtoIntegerType_DEFAULT_getInstance().amz_1 | fromInt(1) | unknownBits;
          tmp_1 = new RepeatedDecoder(this.mmy_1, reader, tmp$ret$0, descriptor);
        } else if (this.nmy_1.fn0_1.equals(ProtoWireType_SIZE_DELIMITED_getInstance()) && get_isPackable(descriptor.h13(0))) {
          var sliceReader = new ProtobufReader(this.nmy_1.tn2());
          tmp_1 = new PackedArrayDecoder(this.mmy_1, sliceReader, descriptor);
        } else {
          tmp_1 = new RepeatedDecoder(this.mmy_1, this.nmy_1, tag, descriptor);
        }
        return tmp_1;
      } else {
        var tmp_2;
        if (equals(tmp0_subject, CLASS_getInstance())) {
          tmp_2 = true;
        } else {
          var tmp_3;
          if (equals(tmp0_subject, OBJECT_getInstance())) {
            tmp_3 = true;
          } else {
            tmp_3 = tmp0_subject instanceof PolymorphicKind;
          }
          tmp_2 = tmp_3;
        }
        if (tmp_2) {
          var tag_0 = this.cn1();
          if (tag_0 === 19500n && equals(this.omy_1, descriptor))
            return this;
          if (get_isOneOf(tag_0)) {
            // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
            var rawIndex = convertToInt(tag_0 & 2147483647n) - 1 | 0;
            var tmp1_safe_receiver = this.rmy_1;
            var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.j4(rawIndex);
            var tmp_4;
            if (tmp2_safe_receiver == null) {
              tmp_4 = null;
            } else {
              // Inline function 'kotlin.let' call
              tmp_4 = overrideId(tag_0, tmp2_safe_receiver);
            }
            var tmp3_elvis_lhs = tmp_4;
            var restoredTag = tmp3_elvis_lhs == null ? tag_0 : tmp3_elvis_lhs;
            return new OneOfPolymorphicReader(this.mmy_1, this.nmy_1, restoredTag, descriptor);
          }
          return new ProtobufDecoder(this.mmy_1, makeDelimited(this.nmy_1, tag_0), descriptor);
        } else {
          if (equals(tmp0_subject, MAP_getInstance())) {
            tmp_0 = new MapEntryReader(this.mmy_1, makeDelimitedForced(this.nmy_1, this.cn1()), this.cn1(), descriptor);
          } else {
            throw SerializationException.v11('Primitives are not supported at top-level');
          }
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var tmp_5;
      if ($p instanceof ProtobufDecodingException) {
        var e = $p;
        var tmp_6 = descriptor.c11();
        var tmp_7 = this.omy_1.c11();
        // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
        var this_0 = this.cn1();
        var tmp$ret$4 = convertToInt(this_0 & 2147483647n);
        throw ProtobufDecodingException.pmz('Fail to begin structure for ' + tmp_6 + ' in ' + tmp_7 + ' at proto number ' + tmp$ret$4, e);
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  v14(descriptor) {
  }
  mn0(tag) {
    var value = this.pn0(tag);
    var tmp;
    switch (value) {
      case 0:
        tmp = false;
        break;
      case 1:
        tmp = true;
        break;
      default:
        throw SerializationException.v11('Unexpected boolean value: ' + value);
    }
    return tmp;
  }
  nn0(tag) {
    return toByte(this.pn0(tag));
  }
  on0(tag) {
    return toShort(this.pn0(tag));
  }
  pn0(tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.decodeOrThrow' call
      try {
        var tmp;
        if (tag === 19500n) {
          tmp = this.nmy_1.wn2();
        } else {
          tmp = this.nmy_1.vn2(get_integerType(tag));
        }
        tmp$ret$0 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof ProtobufDecodingException) {
          var e = $p;
          // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.rethrowException' call
          // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
          var tmp$ret$3 = convertToInt(tag & 2147483647n);
          throw ProtobufDecodingException.pmz('Error while decoding proto number ' + tmp$ret$3 + ' of ' + this.omy_1.c11(), e);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  }
  qn0(tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.decodeOrThrow' call
      try {
        var tmp;
        if (tag === 19500n) {
          tmp = this.nmy_1.yn2();
        } else {
          tmp = this.nmy_1.xn2(get_integerType(tag));
        }
        tmp$ret$0 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof ProtobufDecodingException) {
          var e = $p;
          // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.rethrowException' call
          // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
          var tmp$ret$3 = convertToInt(tag & 2147483647n);
          throw ProtobufDecodingException.pmz('Error while decoding proto number ' + tmp$ret$3 + ' of ' + this.omy_1.c11(), e);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  }
  rn0(tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.decodeOrThrow' call
      try {
        var tmp;
        if (tag === 19500n) {
          tmp = this.nmy_1.an3();
        } else {
          tmp = this.nmy_1.zn2();
        }
        tmp$ret$0 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof ProtobufDecodingException) {
          var e = $p;
          // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.rethrowException' call
          // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
          var tmp$ret$3 = convertToInt(tag & 2147483647n);
          throw ProtobufDecodingException.pmz('Error while decoding proto number ' + tmp$ret$3 + ' of ' + this.omy_1.c11(), e);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  }
  sn0(tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.decodeOrThrow' call
      try {
        var tmp;
        if (tag === 19500n) {
          tmp = this.nmy_1.cn3();
        } else {
          tmp = this.nmy_1.bn3();
        }
        tmp$ret$0 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof ProtobufDecodingException) {
          var e = $p;
          // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.rethrowException' call
          // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
          var tmp$ret$3 = convertToInt(tag & 2147483647n);
          throw ProtobufDecodingException.pmz('Error while decoding proto number ' + tmp$ret$3 + ' of ' + this.omy_1.c11(), e);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  }
  tn0(tag) {
    return numberToChar(this.pn0(tag));
  }
  jn0(tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.decodeOrThrow' call
      try {
        var tmp;
        if (tag === 19500n) {
          tmp = this.nmy_1.en3();
        } else {
          tmp = this.nmy_1.dn3();
        }
        tmp$ret$0 = tmp;
        break $l$block;
      } catch ($p) {
        if ($p instanceof ProtobufDecodingException) {
          var e = $p;
          // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.rethrowException' call
          // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
          var tmp$ret$3 = convertToInt(tag & 2147483647n);
          throw ProtobufDecodingException.pmz('Error while decoding proto number ' + tmp$ret$3 + ' of ' + this.omy_1.c11(), e);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  }
  un0(tag, enumDescription) {
    return findIndexByTag(this, enumDescription, this.pn0(tag));
  }
  j10(deserializer) {
    return this.t14(deserializer, null);
  }
  t14(deserializer, previousValue) {
    var tmp;
    try {
      var tmp_0;
      if (deserializer instanceof MapLikeSerializer) {
        tmp_0 = deserializeMap(this, isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE(), previousValue);
      } else {
        if (equals(deserializer.uz(), ByteArraySerializer().uz())) {
          tmp_0 = deserializeByteArray(this, (previousValue == null ? true : isByteArray(previousValue)) ? previousValue : THROW_CCE());
        } else {
          if (equals(deserializer.uz(), UByteArraySerializer().uz())) {
            var tmp_1;
            if (previousValue == null ? true : previousValue instanceof UByteArray) {
              var tmp_2 = previousValue;
              tmp_1 = tmp_2 == null ? null : tmp_2.vx_1;
            } else {
              tmp_1 = THROW_CCE();
            }
            var tmp0_safe_receiver = tmp_1;
            var tmp_3;
            var tmp_4 = tmp0_safe_receiver;
            if ((tmp_4 == null ? null : new UByteArray(tmp_4)) == null) {
              tmp_3 = null;
            } else {
              // Inline function 'kotlin.collections.asByteArray' call
              tmp_3 = _UByteArray___get_storage__impl__d4kctt(tmp0_safe_receiver);
            }
            // Inline function 'kotlin.collections.asUByteArray' call
            var this_0 = deserializeByteArray(this, tmp_3);
            var tmp$ret$1 = _UByteArray___init__impl__ip4y9n(this_0);
            tmp_0 = new UByteArray(tmp$ret$1);
          } else {
            if (deserializer instanceof AbstractCollectionSerializer) {
              tmp_0 = (deserializer instanceof AbstractCollectionSerializer ? deserializer : THROW_CCE()).n18(this, previousValue);
            } else {
              if (equals(deserializer.uz(), ProtoUnknownFieldHolderSerializer_getInstance().qmz_1)) {
                tmp_0 = decodeUnknownFields(this, previousValue instanceof ProtoUnknownFieldHolder ? previousValue : null);
              } else {
                tmp_0 = deserializer.i10(this);
              }
            }
          }
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var tmp_5;
      if ($p instanceof ProtobufDecodingException) {
        var e = $p;
        var currentTag = this.cn1();
        var tmp_6;
        if (!equals(this.omy_1, deserializer.uz())) {
          var tmp_7;
          if (equals(this.omy_1.b13(), LIST_getInstance()) && !equals(deserializer.uz().b13(), MAP_getInstance())) {
            // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
            tmp_7 = 'Error while decoding index ' + (convertToInt(currentTag & 2147483647n) - 1 | 0) + ' in repeated field of ' + deserializer.uz().c11();
          } else if (equals(this.omy_1.b13(), MAP_getInstance())) {
            // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
            var index = (convertToInt(currentTag & 2147483647n) - 1 | 0) / 2 | 0;
            var tmp_8;
            // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
            if (((convertToInt(currentTag & 2147483647n) - 1 | 0) % 2 | 0) === 0) {
              tmp_8 = 'key';
            } else {
              tmp_8 = 'value';
            }
            var field = tmp_8;
            tmp_7 = 'Error while decoding ' + field + ' of index ' + index + ' in map field of ' + deserializer.uz().c11();
          } else {
            var tmp_9 = deserializer.uz().c11();
            // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
            tmp_7 = 'Error while decoding ' + tmp_9 + ' at proto number ' + convertToInt(currentTag & 2147483647n) + ' of ' + this.omy_1.c11();
          }
          tmp_6 = tmp_7;
        } else {
          tmp_6 = 'Error while decoding ' + this.omy_1.c11();
        }
        var msg = tmp_6;
        throw ProtobufDecodingException.pmz(msg, e);
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  n1k(_this__u8e3s4, index) {
    return extractParameters(_this__u8e3s4, index);
  }
  k15(descriptor) {
    try {
      while (true) {
        var protoId = this.nmy_1.un2();
        if (protoId === -1) {
          return this.umy_1.w1a();
        }
        if (protoId === 0) {
          throw SerializationException.v11('0 is not allowed as the protobuf field number in ' + descriptor.c11() + ', the input bytes may have been corrupted');
        }
        var index = getIndexByNum(this, protoId);
        if (index === -1) {
          this.nmy_1.fn3();
        } else {
          var tag = extractParameters(descriptor, index);
          if (get_isOneOf(tag) || get_isUnknown(tag)) {
            var tmp0_safe_receiver = this.rmy_1;
            if (tmp0_safe_receiver == null)
              null;
            else
              tmp0_safe_receiver.u4(index, protoId);
          }
          this.umy_1.v1a(index);
          return index;
        }
      }
    } catch ($p) {
      if ($p instanceof ProtobufDecodingException) {
        var e = $p;
        throw ProtobufDecodingException.pmz('Fail to get element index for ' + descriptor.c11() + ' in ' + this.omy_1.c11(), e);
      } else {
        throw $p;
      }
    }
  }
  g14() {
    return !this.tmy_1;
  }
  vn0() {
    return this.nmy_1.gn3();
  }
}
class PackedArrayDecoder extends ProtobufDecoder {
  constructor(proto, reader, descriptor) {
    super(proto, reader, descriptor);
    this.cn0_1 = 0;
  }
  n1k(_this__u8e3s4, index) {
    return 19500n;
  }
  u14(descriptor) {
    throw SerializationException.v11('Packing only supports primitive number types. The input type however was a struct: ' + toString(descriptor));
  }
  k15(descriptor) {
    if (this.nmy_1.in0())
      return -1;
    var _unary__edvuaz = this.cn0_1;
    this.cn0_1 = _unary__edvuaz + 1 | 0;
    return _unary__edvuaz;
  }
  jn0(tag) {
    throw SerializationException.v11('Packing only supports primitive number types. The actual reading is for string.');
  }
}
class ProtobufTaggedEncoder extends ProtobufTaggedBase {
  constructor() {
    super();
    this.ln2_1 = NullableMode_NOT_NULL_getInstance();
  }
  mn2(tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.en1(tag);
    return this;
  }
  p15() {
    if (!this.ln2_1.equals(NullableMode_ACCEPTABLE_getInstance())) {
      var message;
      switch (this.ln2_1.s1_1) {
        case 1:
          message = "'null' is not supported for optional properties in ProtoBuf";
          break;
        case 2:
          message = "'null' is not supported as the value of collection types in ProtoBuf";
          break;
        case 3:
          message = "'null' is not supported as the value of a list element in ProtoBuf";
          break;
        case 4:
          message = "'null' is not allowed for not-null properties";
          break;
        default:
          message = "'null' is not supported in ProtoBuf";
          break;
      }
      throw SerializationException.v11(message);
    }
  }
  q15(value) {
    this.cn2(this.dn1(), value);
  }
  r15(value) {
    this.an2(this.dn1(), value);
  }
  s15(value) {
    this.bn2(this.dn1(), value);
  }
  t15(value) {
    this.zn1(this.dn1(), value);
  }
  u15(value) {
    this.en2(this.dn1(), value);
  }
  v15(value) {
    this.fn2(this.dn1(), value);
  }
  w15(value) {
    this.gn2(this.dn1(), value);
  }
  x15(value) {
    this.dn2(this.dn1(), value);
  }
  y15(value) {
    this.yn1(this.dn1(), value);
  }
  z15(enumDescriptor, index) {
    return this.hn2(this.dn1(), enumDescriptor, index);
  }
  v14(descriptor) {
    if (this.an1_1 >= 0) {
      this.j1l();
    }
    this.a1m(descriptor);
  }
  a1m(descriptor) {
  }
  b16(descriptor, index, value) {
    return this.cn2(this.n1k(descriptor, index), value);
  }
  c16(descriptor, index, value) {
    return this.an2(this.n1k(descriptor, index), value);
  }
  d16(descriptor, index, value) {
    return this.bn2(this.n1k(descriptor, index), value);
  }
  e16(descriptor, index, value) {
    return this.zn1(this.n1k(descriptor, index), value);
  }
  f16(descriptor, index, value) {
    return this.en2(this.n1k(descriptor, index), value);
  }
  g16(descriptor, index, value) {
    return this.fn2(this.n1k(descriptor, index), value);
  }
  h16(descriptor, index, value) {
    return this.gn2(this.n1k(descriptor, index), value);
  }
  i16(descriptor, index, value) {
    return this.dn2(this.n1k(descriptor, index), value);
  }
  j16(descriptor, index, value) {
    return this.yn1(this.n1k(descriptor, index), value);
  }
  l16(descriptor, index, serializer, value) {
    var tmp = this;
    var tmp_0;
    if (descriptor.i13(index)) {
      tmp_0 = NullableMode_OPTIONAL_getInstance();
    } else {
      var elementDescriptor = descriptor.h13(index);
      tmp_0 = !elementDescriptor.o12() ? NullableMode_NOT_NULL_getInstance() : isMapOrList(this, elementDescriptor.b13()) ? NullableMode_COLLECTION_getInstance() : equals(descriptor.b13(), LIST_getInstance()) ? NullableMode_LIST_ELEMENT_getInstance() : NullableMode_ACCEPTABLE_getInstance();
    }
    tmp.ln2_1 = tmp_0;
    this.en1(this.n1k(descriptor, index));
    this.g10(serializer, value);
  }
  m16(descriptor, index, serializer, value) {
    var tmp = this;
    var tmp_0;
    if (descriptor.i13(index)) {
      tmp_0 = NullableMode_OPTIONAL_getInstance();
    } else {
      var elementDescriptor = descriptor.h13(index);
      tmp_0 = isMapOrList(this, elementDescriptor.b13()) ? NullableMode_COLLECTION_getInstance() : equals(descriptor.b13(), LIST_getInstance()) ? NullableMode_LIST_ELEMENT_getInstance() : NullableMode_ACCEPTABLE_getInstance();
    }
    tmp.ln2_1 = tmp_0;
    this.en1(this.n1k(descriptor, index));
    this.n16(serializer, value);
  }
  a16(descriptor) {
    return this.mn2(this.dn1(), descriptor);
  }
  k16(descriptor, index) {
    return this.mn2(this.n1k(descriptor, index), descriptor.h13(index));
  }
}
class ProtobufEncoder extends ProtobufTaggedEncoder {
  constructor(proto, writer, descriptor) {
    super();
    this.fmy_1 = proto;
    this.gmy_1 = writer;
    this.hmy_1 = descriptor;
  }
  f10() {
    return this.fmy_1.f10();
  }
  q16(descriptor, index) {
    return this.fmy_1.amy_1;
  }
  p16(descriptor, collectionSize) {
    var tmp0_subject = descriptor.b13();
    var tmp;
    if (equals(tmp0_subject, LIST_getInstance())) {
      var tag = this.cn1();
      var tmp_0;
      if (get_isPacked(tag) && get_isPackable(descriptor.h13(0))) {
        tmp_0 = new PackedArrayEncoder(this.fmy_1, this.gmy_1, this.cn1(), descriptor);
      } else {
        if (tag === 19500n) {
          this.gmy_1.kn5(collectionSize);
        }
        var tmp_1;
        if (equals(this.hmy_1.b13(), LIST_getInstance()) && !(tag === 19500n) && !equals(this.hmy_1, descriptor)) {
          tmp_1 = new NestedRepeatedEncoder(this.fmy_1, this.gmy_1, tag, descriptor);
        } else {
          tmp_1 = new RepeatedEncoder(this.fmy_1, this.gmy_1, tag, descriptor);
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (equals(tmp0_subject, MAP_getInstance())) {
      tmp = new MapRepeatedEncoder(this.fmy_1, this.bn1(), this.gmy_1, descriptor);
    } else {
      throw SerializationException.v11('This serial kind is not supported as collection: ' + toString(descriptor));
    }
    return tmp;
  }
  u14(descriptor) {
    var tmp0_subject = descriptor.b13();
    var tmp;
    if (equals(tmp0_subject, LIST_getInstance())) {
      var tmp_0;
      if (get_isPackable(descriptor.h13(0)) && get_isPacked(this.cn1())) {
        tmp_0 = new PackedArrayEncoder(this.fmy_1, this.gmy_1, this.cn1(), descriptor);
      } else {
        tmp_0 = new RepeatedEncoder(this.fmy_1, this.gmy_1, this.cn1(), descriptor);
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (equals(tmp0_subject, CLASS_getInstance())) {
        tmp_1 = true;
      } else {
        var tmp_2;
        if (equals(tmp0_subject, OBJECT_getInstance())) {
          tmp_2 = true;
        } else {
          tmp_2 = tmp0_subject instanceof PolymorphicKind;
        }
        tmp_1 = tmp_2;
      }
      if (tmp_1) {
        var tag = this.cn1();
        var tmp_3;
        if (tag === 19500n && equals(descriptor, this.hmy_1)) {
          tmp_3 = this;
        } else if (get_isOneOf(tag)) {
          tmp_3 = new OneOfPolymorphicEncoder(this.fmy_1, this.gmy_1, descriptor);
        } else {
          tmp_3 = new ObjectEncoder(this.fmy_1, this.cn1(), this.gmy_1, VOID, descriptor);
        }
        tmp = tmp_3;
      } else {
        if (equals(tmp0_subject, MAP_getInstance())) {
          tmp = new MapRepeatedEncoder(this.fmy_1, this.cn1(), this.gmy_1, descriptor);
        } else {
          throw SerializationException.v11('This serial kind is not supported as structure: ' + toString(descriptor));
        }
      }
    }
    return tmp;
  }
  zn1(tag, value) {
    if (tag === 19500n) {
      this.gmy_1.kn5(value);
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var tmp$ret$0 = convertToInt(tag & 2147483647n);
      this.gmy_1.ln5(value, tmp$ret$0, get_integerType(tag));
    }
  }
  an2(tag, value) {
    return this.zn1(tag, value);
  }
  bn2(tag, value) {
    return this.zn1(tag, value);
  }
  cn2(tag, value) {
    return this.zn1(tag, value ? 1 : 0);
  }
  dn2(tag, value) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(value);
    return this.zn1(tag, tmp$ret$0);
  }
  en2(tag, value) {
    if (tag === 19500n) {
      this.gmy_1.p1u(value);
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var tmp$ret$0 = convertToInt(tag & 2147483647n);
      this.gmy_1.mn5(value, tmp$ret$0, get_integerType(tag));
    }
  }
  fn2(tag, value) {
    if (tag === 19500n) {
      this.gmy_1.on5(value);
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var tmp$ret$0 = convertToInt(tag & 2147483647n);
      this.gmy_1.nn5(value, tmp$ret$0);
    }
  }
  gn2(tag, value) {
    if (tag === 19500n) {
      this.gmy_1.qn5(value);
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var tmp$ret$0 = convertToInt(tag & 2147483647n);
      this.gmy_1.pn5(value, tmp$ret$0);
    }
  }
  yn1(tag, value) {
    if (tag === 19500n) {
      this.gmy_1.sn5(value);
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var tmp$ret$0 = convertToInt(tag & 2147483647n);
      this.gmy_1.rn5(value, tmp$ret$0);
    }
  }
  hn2(tag, enumDescriptor, ordinal) {
    var id = extractProtoId(enumDescriptor, ordinal, true);
    if (tag === 19500n) {
      this.gmy_1.kn5(id);
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var tmp$ret$0 = convertToInt(tag & 2147483647n);
      this.gmy_1.ln5(id, tmp$ret$0, ProtoIntegerType_DEFAULT_getInstance());
    }
  }
  n1k(_this__u8e3s4, index) {
    return extractParameters(_this__u8e3s4, index);
  }
  g10(serializer, value) {
    var tmp;
    if (serializer instanceof MapLikeSerializer) {
      serializeMap(this, isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
      tmp = Unit_instance;
    } else {
      if (equals(serializer.uz(), ProtoUnknownFieldHolderSerializer_getInstance().qmz_1)) {
        var tmp_0 = serializer instanceof ProtoUnknownFieldHolderSerializer ? serializer : THROW_CCE();
        serializeUnknownFields(this, tmp_0, value instanceof ProtoUnknownFieldHolder ? value : THROW_CCE());
        tmp = Unit_instance;
      } else {
        if (equals(serializer.uz(), ByteArraySerializer().uz())) {
          serializeByteArray(this, (!(value == null) ? isByteArray(value) : false) ? value : THROW_CCE());
          tmp = Unit_instance;
        } else {
          if (equals(serializer.uz(), UByteArraySerializer().uz())) {
            // Inline function 'kotlin.collections.asByteArray' call
            var this_0 = value instanceof UByteArray ? value.vx_1 : THROW_CCE();
            var tmp$ret$0 = _UByteArray___get_storage__impl__d4kctt(this_0);
            serializeByteArray(this, tmp$ret$0);
            tmp = Unit_instance;
          } else {
            serializer.h10(this, value);
            tmp = Unit_instance;
          }
        }
      }
    }
    return tmp;
  }
  in2(bytes) {
    this.gmy_1.tn5(bytes);
  }
}
class NestedRepeatedEncoder extends ProtobufEncoder {
  constructor(proto, writer, curTag, descriptor, stream) {
    stream = stream === VOID ? new ByteArrayOutput() : stream;
    super(proto, new ProtobufWriter(stream), descriptor);
    this.un1_1 = writer;
    this.vn1_1 = curTag;
    this.wn1_1 = stream;
  }
  n1k(_this__u8e3s4, index) {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtoDesc' call
    var packedBits = false ? 4294967296n : 0n;
    var oneOfBits = false ? 68719476736n : 0n;
    var unknownBits = false ? 137438953472n : 0n;
    return packedBits | oneOfBits | ProtoIntegerType_DEFAULT_getInstance().amz_1 | fromInt(1) | unknownBits;
  }
  a1m(descriptor) {
    // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
    var this_0 = this.vn1_1;
    var tmp$ret$0 = convertToInt(this_0 & 2147483647n);
    this.un1_1.un5(this.wn1_1, tmp$ret$0);
  }
}
class PackedArrayEncoder extends NestedRepeatedEncoder {
  constructor(proto, writer, curTag, descriptor, stream) {
    stream = stream === VOID ? new ByteArrayOutput() : stream;
    super(proto, writer, curTag, descriptor, stream);
  }
  n1k(_this__u8e3s4, index) {
    return 19500n;
  }
  p16(descriptor, collectionSize) {
    throw SerializationException.v11('Packing only supports primitive number types');
  }
  u14(descriptor) {
    throw SerializationException.v11('Packing only supports primitive number types');
  }
  a1m(descriptor) {
    if (this.wn1_1.xn1() > 0) {
      super.a1m(descriptor);
    }
  }
  yn1(tag, value) {
    throw SerializationException.v11('Packing only supports primitive number types');
  }
}
class ProtoUnknownFieldHolderSerializer {
  constructor() {
    ProtoUnknownFieldHolderSerializer_instance = this;
    this.qmz_1 = SerialDescriptor('kotlinx.serialization.protobuf.ProtoUnknownFieldHolder', ByteArraySerializer().uz());
  }
  uz() {
    return this.qmz_1;
  }
  i10(decoder) {
    var tmp0 = asProtobufDecoder(decoder);
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.qmz_1;
    var composite = tmp0.u14(descriptor);
    // Inline function 'kotlin.let' call
    var it = asProtobufDecoder_0(composite);
    var result = new ProtoUnknownFieldHolder(readRawFieldBytes(it, it.bn1()));
    composite.v14(descriptor);
    return result;
  }
  nn2(encoder, value) {
    asProtobufEncoder(encoder).in2(value.cmz_1);
  }
  h10(encoder, value) {
    return this.nn2(encoder, value instanceof ProtoUnknownFieldHolder ? value : THROW_CCE());
  }
}
class MapEntryReader extends ProtobufDecoder {
  constructor(proto, decoder, parentTag, descriptor) {
    super(proto, decoder, descriptor);
    this.sn3_1 = parentTag;
  }
  n1k(_this__u8e3s4, index) {
    var tmp;
    if ((index % 2 | 0) === 0) {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtoDesc' call
      var packedBits = false ? 4294967296n : 0n;
      var oneOfBits = false ? 68719476736n : 0n;
      var unknownBits = false ? 137438953472n : 0n;
      tmp = packedBits | oneOfBits | get_integerType(this.sn3_1).amz_1 | fromInt(1) | unknownBits;
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtoDesc' call
      var packedBits_0 = false ? 4294967296n : 0n;
      var oneOfBits_0 = false ? 68719476736n : 0n;
      var unknownBits_0 = false ? 137438953472n : 0n;
      tmp = packedBits_0 | oneOfBits_0 | get_integerType(this.sn3_1).amz_1 | fromInt(2) | unknownBits_0;
    }
    return tmp;
  }
}
class RepeatedDecoder extends ProtobufDecoder {
  constructor(proto, decoder, currentTag, descriptor) {
    super(proto, decoder, descriptor);
    this.en4_1 = -1;
    var tmp = this;
    var tmp_0;
    if (currentTag === 19500n) {
      var length = this.nmy_1.wn2();
      // Inline function 'kotlin.require' call
      if (!(length >= 0)) {
        var message = 'Expected positive length for ' + toString(descriptor) + ', but got ' + length;
        throw IllegalArgumentException.b2(toString(message));
      }
      tmp_0 = negate(fromInt(length));
    } else {
      tmp_0 = currentTag;
    }
    tmp.fn4_1 = tmp_0;
  }
  k15(descriptor) {
    if (this.fn4_1 > 0n) {
      return decodeTaggedListIndex(this);
    }
    return decodeListIndexNoTag(this);
  }
  n1k(_this__u8e3s4, index) {
    if (this.fn4_1 > 0n)
      return this.fn4_1;
    return 19500n;
  }
}
class OneOfPolymorphicReader extends ProtobufDecoder {
  constructor(proto, decoder, parentTag, descriptor) {
    super(proto, decoder, descriptor);
    this.tn4_1 = parentTag;
    this.un4_1 = false;
    this.vn4_1 = false;
  }
  n1k(_this__u8e3s4, index) {
    var tmp;
    if (index === 0) {
      tmp = 19501n;
    } else {
      tmp = extractParameters(_this__u8e3s4, 0);
    }
    return tmp;
  }
  u14(descriptor) {
    var tmp;
    if (equals(descriptor, this.omy_1)) {
      tmp = this;
    } else {
      tmp = new OneOfElementReader(this.mmy_1, this.nmy_1, descriptor);
    }
    return tmp;
  }
  k15(descriptor) {
    if (!this.un4_1) {
      this.un4_1 = true;
      return 0;
    } else if (!this.vn4_1) {
      this.vn4_1 = true;
      return 1;
    } else {
      return -1;
    }
  }
  jn0(tag) {
    var tmp;
    if (tag === 19501n) {
      var tmp_0 = this.f10();
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var this_0 = this.tn4_1;
      var tmp$ret$0 = convertToInt(this_0 & 2147483647n);
      var tmp0_safe_receiver = getActualOneOfSerializer(this.omy_1, tmp_0, tmp$ret$0);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.c11();
      var tmp_1;
      if (tmp1_elvis_lhs == null) {
        var tmp_2 = this.omy_1.c11();
        // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
        var this_1 = this.tn4_1;
        var tmp$ret$1 = convertToInt(this_1 & 2147483647n);
        throw SerializationException.v11('Cannot find a subclass of ' + tmp_2 + ' annotated with @ProtoNumber(' + tmp$ret$1 + ').');
      } else {
        tmp_1 = tmp1_elvis_lhs;
      }
      tmp = tmp_1;
    } else {
      tmp = super.jn0(tag);
    }
    return tmp;
  }
}
class OneOfElementReader extends ProtobufDecoder {
  constructor(proto, decoder, descriptor) {
    super(proto, decoder, descriptor);
    // Inline function 'kotlin.require' call
    if (!(descriptor.d13() === 1)) {
      var message = 'Implementation of oneOf type ' + descriptor.c11() + ' should contain only 1 element, but get ' + descriptor.d13();
      throw IllegalArgumentException.b2(toString(message));
    }
    // Inline function 'kotlin.collections.filterIsInstance' call
    var tmp0 = descriptor.g13(0);
    // Inline function 'kotlin.collections.filterIsInstanceTo' call
    var destination = ArrayList.k2();
    var _iterator__ex2g4s = tmp0.l1();
    while (_iterator__ex2g4s.m1()) {
      var element = _iterator__ex2g4s.n1();
      if (element instanceof ProtoNumber) {
        destination.j2(element);
      }
    }
    var protoNumber = singleOrNull(destination);
    // Inline function 'kotlin.require' call
    if (!!(protoNumber == null)) {
      var message_0 = 'Implementation of oneOf type ' + descriptor.c11() + ' should have @ProtoNumber annotation';
      throw IllegalArgumentException.b2(toString(message_0));
    }
    this.hn5_1 = protoNumber.xmy_1;
    this.in5_1 = false;
  }
  u14(descriptor) {
    var tmp0_subject = descriptor.b13();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, CLASS_getInstance())) {
      tmp_0 = true;
    } else {
      var tmp_1;
      if (equals(tmp0_subject, OBJECT_getInstance())) {
        tmp_1 = true;
      } else {
        tmp_1 = tmp0_subject instanceof PolymorphicKind;
      }
      tmp_0 = tmp_1;
    }
    if (tmp_0) {
      var tag = this.cn1();
      if (tag === 19500n && equals(this.omy_1, descriptor))
        return this;
      if (get_isOneOf(tag))
        throw SerializationException.v11('An oneof element cannot be directly child of another oneof element');
      tmp = new ProtobufDecoder(this.mmy_1, makeDelimited(this.nmy_1, tag), descriptor);
    } else {
      throw SerializationException.v11('Type ' + descriptor.b13().toString() + ' cannot be directly child of oneof element');
    }
    return tmp;
  }
  k15(descriptor) {
    var tmp;
    if (this.in5_1) {
      tmp = -1;
    } else {
      this.in5_1 = true;
      tmp = 0;
    }
    return tmp;
  }
}
class RepeatedEncoder extends ProtobufEncoder {
  constructor(proto, writer, curTag, descriptor) {
    super(proto, writer, descriptor);
    this.bn6_1 = curTag;
  }
  n1k(_this__u8e3s4, index) {
    return this.bn6_1;
  }
}
class ObjectEncoder extends ProtobufEncoder {
  constructor(proto, parentTag, parentWriter, stream, descriptor) {
    stream = stream === VOID ? new ByteArrayOutput() : stream;
    super(proto, new ProtobufWriter(stream), descriptor);
    this.rn6_1 = parentTag;
    this.sn6_1 = parentWriter;
    this.tn6_1 = stream;
  }
  a1m(descriptor) {
    if (!(this.rn6_1 === 19500n)) {
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var this_0 = this.rn6_1;
      var tmp$ret$0 = convertToInt(this_0 & 2147483647n);
      this.sn6_1.un5(this.tn6_1, tmp$ret$0);
    } else {
      this.sn6_1.bn7(this.tn6_1);
    }
  }
}
class MapRepeatedEncoder extends ObjectEncoder {
  constructor(proto, parentTag, parentWriter, descriptor) {
    super(proto, parentTag, parentWriter, VOID, descriptor);
  }
  n1k(_this__u8e3s4, index) {
    var tmp;
    if ((index % 2 | 0) === 0) {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtoDesc' call
      var packedBits = false ? 4294967296n : 0n;
      var oneOfBits = false ? 68719476736n : 0n;
      var unknownBits = false ? 137438953472n : 0n;
      tmp = packedBits | oneOfBits | get_integerType(this.rn6_1).amz_1 | fromInt(1) | unknownBits;
    } else {
      // Inline function 'kotlinx.serialization.protobuf.internal.ProtoDesc' call
      var packedBits_0 = false ? 4294967296n : 0n;
      var oneOfBits_0 = false ? 68719476736n : 0n;
      var unknownBits_0 = false ? 137438953472n : 0n;
      tmp = packedBits_0 | oneOfBits_0 | get_integerType(this.rn6_1).amz_1 | fromInt(2) | unknownBits_0;
    }
    return tmp;
  }
}
class OneOfPolymorphicEncoder extends ProtobufEncoder {
  constructor(proto, parentWriter, descriptor) {
    super(proto, parentWriter, descriptor);
    this.an7_1 = parentWriter;
    var tmp = descriptor.b13();
    // Inline function 'kotlin.require' call
    if (!(tmp instanceof PolymorphicKind)) {
      var message = 'The serializer of one of type ' + descriptor.c11() + ' should be using generic polymorphic serializer, but got ' + descriptor.b13().toString() + '.';
      throw IllegalArgumentException.b2(toString(message));
    }
  }
  u14(descriptor) {
    var tmp;
    if (equals(descriptor, this.hmy_1)) {
      tmp = this;
    } else {
      tmp = new OneOfElementEncoder(this.fmy_1, this.an7_1, descriptor);
    }
    return tmp;
  }
  a16(descriptor) {
    var tmp = this.j1l();
    // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
    var this_0 = extractParameters(descriptor, 0);
    var tmp$ret$0 = convertToInt(this_0 & 2147483647n);
    return this.mn2(overrideId(tmp, tmp$ret$0), descriptor);
  }
  yn1(tag, value) {
    if (!(tag === 19501n)) {
      super.yn1(tag, value);
    }
  }
  n1k(_this__u8e3s4, index) {
    var tmp;
    switch (index) {
      case 0:
        tmp = 19501n;
        break;
      case 1:
        tmp = extractParameters(_this__u8e3s4, index);
        break;
      default:
        throw SerializationException.v11('Unsupported index: ' + index + ' in a oneOf type ' + _this__u8e3s4.c11() + ', which should be using generic polymorphic serializer');
    }
    return tmp;
  }
}
class OneOfElementEncoder extends ProtobufEncoder {
  constructor(proto, parentWriter, descriptor) {
    super(proto, parentWriter, descriptor);
    // Inline function 'kotlin.require' call
    if (!(descriptor.d13() === 1)) {
      var message = 'Implementation of oneOf type ' + descriptor.c11() + ' should contain only 1 element, but get ' + descriptor.d13();
      throw IllegalArgumentException.b2(toString(message));
    }
    // Inline function 'kotlin.collections.filterIsInstance' call
    var tmp0 = descriptor.g13(0);
    // Inline function 'kotlin.collections.filterIsInstanceTo' call
    var destination = ArrayList.k2();
    var _iterator__ex2g4s = tmp0.l1();
    while (_iterator__ex2g4s.m1()) {
      var element = _iterator__ex2g4s.n1();
      if (element instanceof ProtoNumber) {
        destination.j2(element);
      }
    }
    var protoNumber = singleOrNull(destination);
    // Inline function 'kotlin.require' call
    if (!!(protoNumber == null)) {
      var message_0 = 'Implementation of oneOf type ' + descriptor.c11() + ' should have @ProtoNumber annotation';
      throw IllegalArgumentException.b2(toString(message_0));
    }
  }
  q16(descriptor, index) {
    return true;
  }
}
class ProtobufReader {
  constructor(input) {
    this.dn0_1 = input;
    this.en0_1 = -1;
    this.fn0_1 = ProtoWireType_INVALID_getInstance();
    this.gn0_1 = false;
    this.hn0_1 = 0;
  }
  in0() {
    return !this.gn0_1 && this.dn0_1.v8y() === 0;
  }
  un2() {
    if (this.gn0_1) {
      this.gn0_1 = false;
      var previousHeader = this.en0_1 << 3 | this.fn0_1.fmz_1;
      // Inline function 'kotlin.also' call
      var this_0 = updateIdAndType(this, this.hn0_1);
      this.hn0_1 = previousHeader;
      return this_0;
    }
    this.hn0_1 = this.en0_1 << 3 | this.fn0_1.fmz_1;
    var header = convertToInt(this.dn0_1.ln7(true));
    return updateIdAndType(this, header);
  }
  gn4() {
    this.gn0_1 = true;
    var nextHeader = this.en0_1 << 3 | this.fn0_1.fmz_1;
    updateIdAndType(this, this.hn0_1);
    this.hn0_1 = nextHeader;
  }
  fn3() {
    switch (this.fn0_1.s1_1) {
      case 1:
        this.vn2(ProtoIntegerType_DEFAULT_getInstance());
        break;
      case 2:
        this.xn2(ProtoIntegerType_FIXED_getInstance());
        break;
      case 3:
        this.nn7();
        break;
      case 4:
        this.vn2(ProtoIntegerType_FIXED_getInstance());
        break;
      default:
        throw ProtobufDecodingException.pmz('Unsupported start group or end group wire type: ' + this.fn0_1.toString());
    }
  }
  gn3() {
    var tmp;
    switch (this.fn0_1.s1_1) {
      case 1:
        tmp = this.dn0_1.on7();
        break;
      case 2:
        tmp = this.dn0_1.pn7(8);
        break;
      case 3:
        tmp = this.sn2();
        break;
      case 4:
        tmp = this.dn0_1.pn7(4);
        break;
      default:
        throw ProtobufDecodingException.pmz('Unsupported start group or end group wire type: ' + this.fn0_1.toString());
    }
    return tmp;
  }
  rn2() {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    var expected = ProtoWireType_SIZE_DELIMITED_getInstance();
    if (!this.fn0_1.equals(expected))
      throw ProtobufDecodingException.pmz('Expected wire type ' + expected.toString() + ', but found ' + this.fn0_1.toString());
    return this.sn2();
  }
  nn7() {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    var expected = ProtoWireType_SIZE_DELIMITED_getInstance();
    if (!this.fn0_1.equals(expected))
      throw ProtobufDecodingException.pmz('Expected wire type ' + expected.toString() + ', but found ' + this.fn0_1.toString());
    var length = decode32(this);
    checkLength(this, length);
    this.dn0_1.qn7(length);
  }
  sn2() {
    var length = decode32(this);
    checkLength(this, length);
    return this.dn0_1.pn7(length);
  }
  tn2() {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    var expected = ProtoWireType_SIZE_DELIMITED_getInstance();
    if (!this.fn0_1.equals(expected))
      throw ProtobufDecodingException.pmz('Expected wire type ' + expected.toString() + ', but found ' + this.fn0_1.toString());
    return this.hn4();
  }
  hn4() {
    var length = decode32(this);
    checkLength(this, length);
    return this.dn0_1.rn7(length);
  }
  vn2(format) {
    var wireType = format.equals(ProtoIntegerType_FIXED_getInstance()) ? ProtoWireType_i32_getInstance() : ProtoWireType_VARINT_getInstance();
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    if (!this.fn0_1.equals(wireType))
      throw ProtobufDecodingException.pmz('Expected wire type ' + wireType.toString() + ', but found ' + this.fn0_1.toString());
    return decode32(this, format);
  }
  wn2() {
    return decode32(this);
  }
  xn2(format) {
    var wireType = format.equals(ProtoIntegerType_FIXED_getInstance()) ? ProtoWireType_i64_getInstance() : ProtoWireType_VARINT_getInstance();
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    if (!this.fn0_1.equals(wireType))
      throw ProtobufDecodingException.pmz('Expected wire type ' + wireType.toString() + ', but found ' + this.fn0_1.toString());
    return decode64(this, format);
  }
  yn2() {
    return decode64(this, ProtoIntegerType_DEFAULT_getInstance());
  }
  zn2() {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    var expected = ProtoWireType_i32_getInstance();
    if (!this.fn0_1.equals(expected))
      throw ProtobufDecodingException.pmz('Expected wire type ' + expected.toString() + ', but found ' + this.fn0_1.toString());
    // Inline function 'kotlin.fromBits' call
    var bits = readIntLittleEndian(this);
    return floatFromBits(bits);
  }
  an3() {
    // Inline function 'kotlin.fromBits' call
    var bits = readIntLittleEndian(this);
    return floatFromBits(bits);
  }
  bn3() {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    var expected = ProtoWireType_i64_getInstance();
    if (!this.fn0_1.equals(expected))
      throw ProtobufDecodingException.pmz('Expected wire type ' + expected.toString() + ', but found ' + this.fn0_1.toString());
    // Inline function 'kotlin.fromBits' call
    var bits = readLongLittleEndian(this);
    return doubleFromBits(bits);
  }
  cn3() {
    // Inline function 'kotlin.fromBits' call
    var bits = readLongLittleEndian(this);
    return doubleFromBits(bits);
  }
  dn3() {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufReader.assertWireType' call
    var expected = ProtoWireType_SIZE_DELIMITED_getInstance();
    if (!this.fn0_1.equals(expected))
      throw ProtobufDecodingException.pmz('Expected wire type ' + expected.toString() + ', but found ' + this.fn0_1.toString());
    var length = decode32(this);
    checkLength(this, length);
    return this.dn0_1.sn7(length);
  }
  en3() {
    var length = decode32(this);
    checkLength(this, length);
    return this.dn0_1.sn7(length);
  }
}
class NullableMode extends Enum {}
class ProtobufWriter {
  constructor(out) {
    this.on2_1 = out;
  }
  qn2(bytes, tag) {
    encode32(this, this.on2_1, ProtoWireType_SIZE_DELIMITED_getInstance().imz(tag));
    this.jn5(bytes);
  }
  jn5(bytes) {
    encode32(this, this.on2_1, bytes.length);
    this.on2_1.vn7(bytes);
  }
  un5(output, tag) {
    encode32(this, this.on2_1, ProtoWireType_SIZE_DELIMITED_getInstance().imz(tag));
    this.bn7(output);
  }
  bn7(output) {
    encode32(this, this.on2_1, output.xn1());
    this.on2_1.wn7(output);
  }
  ln5(value, tag, format) {
    var wireType = format.equals(ProtoIntegerType_FIXED_getInstance()) ? ProtoWireType_i32_getInstance() : ProtoWireType_VARINT_getInstance();
    encode32(this, this.on2_1, wireType.imz(tag));
    encode32(this, this.on2_1, value, format);
  }
  kn5(value) {
    encode32(this, this.on2_1, value);
  }
  mn5(value, tag, format) {
    var wireType = format.equals(ProtoIntegerType_FIXED_getInstance()) ? ProtoWireType_i64_getInstance() : ProtoWireType_VARINT_getInstance();
    encode32(this, this.on2_1, wireType.imz(tag));
    encode64(this, this.on2_1, value, format);
  }
  p1u(value) {
    encode64(this, this.on2_1, value);
  }
  rn5(value, tag) {
    var bytes = encodeToByteArray(value);
    this.qn2(bytes, tag);
  }
  sn5(value) {
    var bytes = encodeToByteArray(value);
    this.jn5(bytes);
  }
  pn5(value, tag) {
    encode32(this, this.on2_1, ProtoWireType_i64_getInstance().imz(tag));
    this.on2_1.p1u(reverseBytes_0(this, value));
  }
  qn5(value) {
    this.on2_1.p1u(reverseBytes_0(this, value));
  }
  nn5(value, tag) {
    encode32(this, this.on2_1, ProtoWireType_i32_getInstance().imz(tag));
    this.on2_1.kn5(reverseBytes(this, value));
  }
  on5(value) {
    this.on2_1.kn5(reverseBytes(this, value));
  }
  pn2(data, tag) {
    this.on2_1.un7(tag);
    this.on2_1.vn7(data);
  }
  tn5(bytes) {
    this.on2_1.vn7(bytes);
  }
}
class Companion_1 {
  constructor() {
    Companion_instance_2 = this;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(65);
    while (tmp_0 < 65) {
      var tmp_2 = tmp_0;
      tmp_1[tmp_2] = (63 - tmp_2 | 0) / 7 | 0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.xn7_1 = tmp_1;
  }
}
class ByteArrayOutput {
  constructor() {
    Companion_getInstance_1();
    this.imy_1 = new Int8Array(32);
    this.jmy_1 = 0;
  }
  xn1() {
    return this.jmy_1;
  }
  l8y() {
    var newArray = new Int8Array(this.jmy_1);
    var tmp0 = this.imy_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.jmy_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, newArray, 0, 0, endIndex);
    return newArray;
  }
  vn7(buffer) {
    var count = buffer.length;
    if (count === 0) {
      return Unit_instance;
    }
    ensureCapacity(this, count);
    var tmp2 = this.imy_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = this.jmy_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = buffer;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, tmp2, destinationOffset, 0, count);
    this.jmy_1 = this.jmy_1 + count | 0;
  }
  wn7(output) {
    var count = output.xn1();
    ensureCapacity(this, count);
    var tmp0 = output.imy_1;
    var tmp2 = this.imy_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = this.jmy_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, tmp2, destinationOffset, 0, count);
    this.jmy_1 = this.jmy_1 + count | 0;
  }
  kn5(intValue) {
    ensureCapacity(this, 4);
    var inductionVariable = 3;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var tmp = this.imy_1;
        var _unary__edvuaz = this.jmy_1;
        this.jmy_1 = _unary__edvuaz + 1 | 0;
        tmp[_unary__edvuaz] = toByte(intValue >> imul(i, 8));
      }
       while (0 <= inductionVariable);
  }
  p1u(longValue) {
    ensureCapacity(this, 8);
    var inductionVariable = 7;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var tmp = this.imy_1;
        var _unary__edvuaz = this.jmy_1;
        this.jmy_1 = _unary__edvuaz + 1 | 0;
        tmp[_unary__edvuaz] = convertToByte(shiftRight(longValue, imul(i, 8)));
      }
       while (0 <= inductionVariable);
  }
  un7(value) {
    ensureCapacity(this, 5);
    if ((value & -128) === 0) {
      var tmp = this.imy_1;
      var _unary__edvuaz = this.jmy_1;
      this.jmy_1 = _unary__edvuaz + 1 | 0;
      tmp[_unary__edvuaz] = toByte(value);
      return Unit_instance;
    }
    var length = varIntLength(this, fromInt(value));
    encodeVarint(this, fromInt(value), length);
  }
  tn7(value) {
    var length = varIntLength(this, value);
    ensureCapacity(this, length + 1 | 0);
    encodeVarint(this, value, length);
  }
}
class ByteArrayInput {
  constructor(array, endIndex) {
    endIndex = endIndex === VOID ? array.length : endIndex;
    this.in7_1 = array;
    this.jn7_1 = endIndex;
    this.kn7_1 = 0;
  }
  v8y() {
    return this.jn7_1 - this.kn7_1 | 0;
  }
  rn7(size) {
    ensureEnoughBytes(this, size);
    var result = new ByteArrayInput(this.in7_1, this.kn7_1 + size | 0);
    result.kn7_1 = this.kn7_1;
    this.kn7_1 = this.kn7_1 + size | 0;
    return result;
  }
  x1w() {
    var tmp;
    if (this.kn7_1 < this.jn7_1) {
      var tmp_0 = this.in7_1;
      var _unary__edvuaz = this.kn7_1;
      this.kn7_1 = _unary__edvuaz + 1 | 0;
      tmp = tmp_0[_unary__edvuaz] & 255;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  pn7(bytesCount) {
    ensureEnoughBytes(this, bytesCount);
    var b = new Int8Array(bytesCount);
    var length = b.length;
    var copied = (this.jn7_1 - this.kn7_1 | 0) < length ? this.jn7_1 - this.kn7_1 | 0 : length;
    var tmp0 = this.in7_1;
    var tmp6 = this.kn7_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.kn7_1 + copied | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, b, 0, tmp6, endIndex);
    this.kn7_1 = this.kn7_1 + copied | 0;
    return b;
  }
  qn7(bytesCount) {
    ensureEnoughBytes(this, bytesCount);
    this.kn7_1 = this.kn7_1 + bytesCount | 0;
  }
  sn7(length) {
    var result = decodeToString(this.in7_1, this.kn7_1, this.kn7_1 + length | 0);
    this.kn7_1 = this.kn7_1 + length | 0;
    return result;
  }
  mn7() {
    if (this.kn7_1 === this.jn7_1) {
      eof(this);
    }
    var currentPosition = this.kn7_1;
    var tmp = this.in7_1;
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var result = tmp[_unary__edvuaz];
    if (result >= 0) {
      this.kn7_1 = currentPosition;
      return result;
    } else if ((this.jn7_1 - this.kn7_1 | 0) > 1) {
      var tmp_0 = result;
      var tmp_1 = this.in7_1;
      var _unary__edvuaz_0 = currentPosition;
      currentPosition = _unary__edvuaz_0 + 1 | 0;
      result = tmp_0 ^ tmp_1[_unary__edvuaz_0] << 7;
      if (result < 0) {
        this.kn7_1 = currentPosition;
        return result ^ -128;
      }
    }
    return readVarint32SlowPath(this);
  }
  ln7(eofAllowed) {
    if (this.kn7_1 === this.jn7_1) {
      if (eofAllowed)
        return -1n;
      else {
        eof(this);
      }
    }
    var currentPosition = this.kn7_1;
    var tmp = this.in7_1;
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var result = fromInt(tmp[_unary__edvuaz]);
    if (result >= 0n) {
      this.kn7_1 = currentPosition;
      return result;
    } else if ((this.jn7_1 - this.kn7_1 | 0) > 1) {
      var tmp_0 = result;
      var tmp_1 = this.in7_1;
      var _unary__edvuaz_0 = currentPosition;
      currentPosition = _unary__edvuaz_0 + 1 | 0;
      result = tmp_0 ^ shiftLeft(fromInt(tmp_1[_unary__edvuaz_0]), 7);
      if (result < 0n) {
        this.kn7_1 = currentPosition;
        return result ^ -128n;
      }
    }
    return readVarint64SlowPath(this);
  }
  on7() {
    var start = this.kn7_1;
    while (this.kn7_1 < this.jn7_1) {
      var tmp = this.in7_1;
      var _unary__edvuaz = this.kn7_1;
      this.kn7_1 = _unary__edvuaz + 1 | 0;
      if ((tmp[_unary__edvuaz] & 128) === 0) {
        return copyOfRange(this.in7_1, start, this.kn7_1);
      }
    }
    throw SerializationException.v11('Input stream is malformed: Varint too long or unexpected EOF');
  }
}
//endregion
var Default_instance;
function Default_getInstance() {
  if (Default_instance === VOID)
    new Default();
  return Default_instance;
}
function ProtoBuf_0(from, builderAction) {
  from = from === VOID ? Default_getInstance() : from;
  var b = new ProtoBufBuilder(from);
  builderAction(b);
  return new ProtoBufImpl(b.vmy_1, b.wmy_1);
}
var static_init_called;
function static_init() {
  if (static_init_called)
    return Unit_instance;
  static_init_called = true;
  ProtoIntegerType_DEFAULT_instance = new ProtoIntegerType('DEFAULT', 0, 0n);
  ProtoIntegerType_SIGNED_instance = new ProtoIntegerType('SIGNED', 1, 8589934592n);
  ProtoIntegerType_FIXED_instance = new ProtoIntegerType('FIXED', 2, 17179869184n);
}
var ProtoIntegerType_DEFAULT_instance;
var ProtoIntegerType_SIGNED_instance;
var ProtoIntegerType_FIXED_instance;
function ProtoIntegerType_DEFAULT_getInstance() {
  static_init();
  return ProtoIntegerType_DEFAULT_instance;
}
function ProtoIntegerType_SIGNED_getInstance() {
  static_init();
  return ProtoIntegerType_SIGNED_instance;
}
function ProtoIntegerType_FIXED_getInstance() {
  static_init();
  return ProtoIntegerType_FIXED_instance;
}
var Companion_instance_0;
function Companion_getInstance() {
  if (Companion_instance_0 === VOID)
    new Companion();
  return Companion_instance_0;
}
var static_init_called_0;
function static_init_0() {
  if (static_init_called_0)
    return Unit_instance;
  static_init_called_0 = true;
  ProtoWireType_INVALID_instance = new ProtoWireType('INVALID', 0, -1);
  ProtoWireType_VARINT_instance = new ProtoWireType('VARINT', 1, 0);
  ProtoWireType_i64_instance = new ProtoWireType('i64', 2, 1);
  ProtoWireType_SIZE_DELIMITED_instance = new ProtoWireType('SIZE_DELIMITED', 3, 2);
  ProtoWireType_i32_instance = new ProtoWireType('i32', 4, 5);
  if (Companion_instance_1 === VOID) {
    Companion_instance;
    new Companion_0();
  }
}
var ProtoWireType_INVALID_instance;
var ProtoWireType_VARINT_instance;
var ProtoWireType_i64_instance;
var ProtoWireType_SIZE_DELIMITED_instance;
var ProtoWireType_i32_instance;
var Companion_instance_1;
function Companion_getInstance_0() {
  static_init_0();
  return Companion_instance_1;
}
function values() {
  static_init_0();
  return [ProtoWireType_INVALID_getInstance(), ProtoWireType_VARINT_getInstance(), ProtoWireType_i64_getInstance(), ProtoWireType_SIZE_DELIMITED_getInstance(), ProtoWireType_i32_getInstance()];
}
function get_entries() {
  static_init_0();
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var $ENTRIES;
function extractProtoId(descriptor, index, zeroBasedDefault) {
  var annotations = descriptor.g13(index);
  var result = zeroBasedDefault ? index : index + 1 | 0;
  var inductionVariable = 0;
  var last = annotations.l2() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var annotation = annotations.m2(i);
      if (annotation instanceof ProtoOneOf) {
        return -2;
      } else {
        if (annotation instanceof ProtoNumber) {
          result = annotation.xmy_1;
          if (!zeroBasedDefault) {
            checkFieldNumber(result, i, descriptor);
          }
        }
      }
    }
     while (inductionVariable <= last);
  if (get_isUnknownFieldsDescriptor(descriptor.h13(index))) {
    return -3;
  }
  return result;
}
function getAllOneOfSerializerOfField(_this__u8e3s4, serializersModule) {
  var tmp0_subject = _this__u8e3s4.b13();
  var tmp;
  if (equals(tmp0_subject, OPEN_getInstance())) {
    tmp = getPolymorphicDescriptors(serializersModule, _this__u8e3s4);
  } else if (equals(tmp0_subject, SEALED_getInstance())) {
    tmp = toList(get_elementDescriptors(_this__u8e3s4.h13(1)));
  } else {
    throw IllegalArgumentException.b2('Class ' + _this__u8e3s4.c11() + ' should be abstract or sealed or interface to be used as @ProtoOneOf property.');
  }
  // Inline function 'kotlin.collections.onEach' call
  // Inline function 'kotlin.apply' call
  var this_0 = tmp;
  var _iterator__ex2g4s = this_0.l1();
  while (_iterator__ex2g4s.m1()) {
    var element = _iterator__ex2g4s.n1();
    var tmp0 = element.g13(0);
    var tmp$ret$4;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.j1();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$4 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0.l1();
      while (_iterator__ex2g4s_0.m1()) {
        var element_0 = _iterator__ex2g4s_0.n1();
        if (element_0 instanceof ProtoNumber) {
          tmp$ret$4 = false;
          break $l$block_0;
        }
      }
      tmp$ret$4 = true;
    }
    if (tmp$ret$4) {
      throw IllegalArgumentException.b2(element.c11() + ' implementing oneOf type ' + _this__u8e3s4.c11() + ' should have @ProtoNumber annotation in its single property.');
    }
  }
  return this_0;
}
function extractParameters(_this__u8e3s4, index) {
  var annotations = _this__u8e3s4.g13(index);
  var protoId = index + 1 | 0;
  var format = ProtoIntegerType_DEFAULT_getInstance();
  var protoPacked = false;
  var isOneOf = false;
  var inductionVariable = 0;
  var last = annotations.l2() - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var annotation = annotations.m2(i);
      if (annotation instanceof ProtoNumber) {
        protoId = annotation.xmy_1;
        checkFieldNumber(protoId, i, _this__u8e3s4);
      } else {
        if (annotation instanceof ProtoType) {
          format = annotation.jmz_1;
        } else {
          if (annotation instanceof ProtoPacked) {
            protoPacked = true;
          } else {
            if (annotation instanceof ProtoOneOf) {
              isOneOf = true;
            }
          }
        }
      }
    }
     while (inductionVariable <= last);
  if (isOneOf) {
    protoId = index + 1 | 0;
  }
  var tmp0 = protoId;
  var tmp2 = format;
  // Inline function 'kotlinx.serialization.protobuf.internal.ProtoDesc' call
  var packedBits = protoPacked ? 4294967296n : 0n;
  var oneOfBits = isOneOf ? 68719476736n : 0n;
  var unknownBits = get_isUnknownFieldsDescriptor(_this__u8e3s4.h13(index)) ? 137438953472n : 0n;
  return packedBits | oneOfBits | tmp2.amz_1 | fromInt(tmp0) | unknownBits;
}
function get_isPackable(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4.c13()) {
    tmp = (_this__u8e3s4.d13() === 1 && get_isPackable(_this__u8e3s4.h13(0)));
  } else {
    var tmp_0 = _this__u8e3s4.b13();
    if (tmp_0 instanceof PrimitiveKind) {
      tmp = !equals(_this__u8e3s4.b13(), STRING_getInstance());
    } else {
      tmp = false;
    }
  }
  return tmp;
}
function get_isOneOf(_this__u8e3s4) {
  return !((_this__u8e3s4 & 68719476736n) === 0n);
}
function overrideId(_this__u8e3s4, protoId) {
  return _this__u8e3s4 & 1152921500311879680n | fromInt(protoId);
}
function get_integerType(_this__u8e3s4) {
  var tmp0_subject = _this__u8e3s4 & 25769803776n;
  return tmp0_subject === ProtoIntegerType_DEFAULT_getInstance().amz_1 ? ProtoIntegerType_DEFAULT_getInstance() : tmp0_subject === ProtoIntegerType_SIGNED_getInstance().amz_1 ? ProtoIntegerType_SIGNED_getInstance() : ProtoIntegerType_FIXED_getInstance();
}
function get_isUnknown(_this__u8e3s4) {
  return !((_this__u8e3s4 & 137438953472n) === 0n);
}
function getActualOneOfSerializer(_this__u8e3s4, serializersModule, protoId) {
  // Inline function 'kotlin.collections.find' call
  var tmp0 = getAllOneOfSerializerOfField(_this__u8e3s4, serializersModule);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.l1();
    while (_iterator__ex2g4s.m1()) {
      var element = _iterator__ex2g4s.n1();
      // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
      var this_0 = extractParameters(element, 0);
      if (convertToInt(this_0 & 2147483647n) === protoId) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return tmp$ret$1;
}
function get_isPacked(_this__u8e3s4) {
  return !((_this__u8e3s4 & 4294967296n) === 0n);
}
function checkFieldNumber(fieldNumber, propertyIndex, descriptor) {
  if (fieldNumber <= 0) {
    throw SerializationException.v11('' + fieldNumber + " is not allowed in ProtoNumber for property '" + descriptor.e13(propertyIndex) + "' of '" + descriptor.c11() + "', because protobuf supports field numbers in range 1..2147483647");
  }
}
function get_isUnknownFieldsDescriptor(_this__u8e3s4) {
  return equals(get_nullable(_this__u8e3s4), get_nullable(ProtoUnknownFieldHolderSerializer_getInstance().qmz_1));
}
function ProtoWireType_INVALID_getInstance() {
  static_init_0();
  return ProtoWireType_INVALID_instance;
}
function ProtoWireType_VARINT_getInstance() {
  static_init_0();
  return ProtoWireType_VARINT_instance;
}
function ProtoWireType_i64_getInstance() {
  static_init_0();
  return ProtoWireType_i64_instance;
}
function ProtoWireType_SIZE_DELIMITED_getInstance() {
  static_init_0();
  return ProtoWireType_SIZE_DELIMITED_instance;
}
function ProtoWireType_i32_getInstance() {
  static_init_0();
  return ProtoWireType_i32_instance;
}
var ProtoUnknownFieldHolderSerializer_instance;
function ProtoUnknownFieldHolderSerializer_getInstance() {
  if (ProtoUnknownFieldHolderSerializer_instance === VOID)
    new ProtoUnknownFieldHolderSerializer();
  return ProtoUnknownFieldHolderSerializer_instance;
}
function readRawFieldBytes(decoder, currentTag) {
  if (currentTag === 19500n)
    throw IllegalStateException.o('No valid proto tag while reading raw field bytes.');
  // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
  var id = convertToInt(currentTag & 2147483647n);
  var wireType = decoder.kn0();
  var valueBytes = decoder.vn0();
  var output = new ByteArrayOutput();
  var writer = new ProtobufWriter(output);
  switch (wireType.s1_1) {
    case 1:
    case 2:
    case 4:
      writer.pn2(valueBytes, wireType.imz(id));
      break;
    case 3:
      writer.qn2(valueBytes, id);
      break;
    case 0:
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return output.l8y();
}
function asProtobufDecoder(_this__u8e3s4) {
  var tmp0_elvis_lhs = _this__u8e3s4 instanceof ProtobufDecoder ? _this__u8e3s4 : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalStateException.o('This serializer can be used only with Protobuf format.' + ('Expected Decoder to be ProtobufDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function asProtobufDecoder_0(_this__u8e3s4) {
  var tmp0_elvis_lhs = _this__u8e3s4 instanceof ProtobufDecoder ? _this__u8e3s4 : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalStateException.o('This serializer can be used only with Protobuf format.' + ('Expected Decoder to be ProtobufDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function asProtobufEncoder(_this__u8e3s4) {
  var tmp0_elvis_lhs = _this__u8e3s4 instanceof ProtobufEncoder ? _this__u8e3s4 : null;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalStateException.o('This serializer can be used only with Protobuf format.' + ('Expected Encoder to be ProtobufEncoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function populateCacheMap($this, descriptor, elements) {
  var map = HashMap.r9(elements, 1.0);
  var mapSize = 0;
  var inductionVariable = 0;
  if (inductionVariable < elements)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var id = extractProtoId(descriptor, i, false);
      switch (id) {
        case -2:
          // Inline function 'kotlin.collections.map' call

          var this_0 = getAllOneOfSerializerOfField(descriptor.h13(i), $this.f10());
          // Inline function 'kotlin.collections.mapTo' call

          var destination = ArrayList.i2(collectionSizeOrDefault(this_0, 10));
          var _iterator__ex2g4s = this_0.l1();
          while (_iterator__ex2g4s.m1()) {
            var item = _iterator__ex2g4s.n1();
            // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
            var this_1 = extractParameters(item, 0);
            var tmp$ret$2 = convertToInt(this_1 & 2147483647n);
            destination.j2(tmp$ret$2);
          }

          // Inline function 'kotlin.collections.forEach' call

          var _iterator__ex2g4s_0 = destination.l1();
          while (_iterator__ex2g4s_0.m1()) {
            var element = _iterator__ex2g4s_0.n1();
            putProtoId($this, map, element, i);
          }

          mapSize = mapSize + 1 | 0;
          break;
        case -3:
          // Inline function 'kotlin.require' call

          if (!($this.smy_1 === -1)) {
            var message = 'Only one unknown fields holder is allowed in a message, but two properties have ProtoUnknownFieldHolder type: ' + descriptor.e13(i) + ' and ' + descriptor.e13($this.smy_1);
            throw IllegalArgumentException.b2(toString(message));
          }

          mapSize = mapSize + 1 | 0;
          $this.smy_1 = i;
          break;
        default:
          putProtoId($this, map, id, i);
          break;
      }
    }
     while (inductionVariable < elements);
  if (mapSize > 0) {
    $this.rmy_1 = HashMap.r9(mapSize, 1.0);
  }
  $this.qmy_1 = map;
}
function putProtoId($this, $receiver, protoId, index) {
  $receiver.u4(protoId, index);
}
function getIndexByNum($this, protoNum) {
  var array = $this.pmy_1;
  if (!(array == null)) {
    // Inline function 'kotlin.collections.getOrElse' call
    var tmp;
    if (0 <= protoNum ? protoNum <= (array.length - 1 | 0) : false) {
      tmp = array[protoNum];
    } else {
      tmp = -1;
    }
    return tmp;
  }
  return getIndexByNumSlowPath($this, protoNum);
}
function getIndexByNumSlowPath($this, protoTag) {
  // Inline function 'kotlin.collections.getOrElse' call
  var tmp0_elvis_lhs = ensureNotNull($this.qmy_1).j4(protoTag);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    tmp = $this.smy_1;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function findIndexByTag($this, descriptor, protoTag) {
  if (protoTag < descriptor.d13() && protoTag >= 0) {
    var protoId = extractProtoId(descriptor, protoTag, true);
    if (protoId === protoTag)
      return protoTag;
  }
  return findIndexByTagSlowPath($this, descriptor, protoTag);
}
function findIndexByTagSlowPath($this, desc, protoTag) {
  var inductionVariable = 0;
  var last = desc.d13();
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var protoId = extractProtoId(desc, i, true);
      if (protoId === protoTag)
        return i;
    }
     while (inductionVariable < last);
  throw ProtobufDecodingException.pmz('' + protoTag + ' is not among valid ' + $this.omy_1.c11() + ' enum proto numbers');
}
function deserializeByteArray($this, previousValue) {
  var tag = $this.cn1();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.decodeOrThrow' call
    try {
      var tmp;
      if (tag === 19500n) {
        tmp = $this.nmy_1.sn2();
      } else {
        tmp = $this.nmy_1.rn2();
      }
      tmp$ret$0 = tmp;
      break $l$block;
    } catch ($p) {
      if ($p instanceof ProtobufDecodingException) {
        var e = $p;
        // Inline function 'kotlinx.serialization.protobuf.internal.ProtobufDecoder.rethrowException' call
        // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
        var tmp$ret$3 = convertToInt(tag & 2147483647n);
        throw ProtobufDecodingException.pmz('Error while decoding proto number ' + tmp$ret$3 + ' of ' + $this.omy_1.c11(), e);
      } else {
        throw $p;
      }
    }
  }
  var array = tmp$ret$0;
  var tmp_0;
  if (previousValue == null) {
    tmp_0 = array;
  } else {
    // Inline function 'kotlin.collections.plus' call
    tmp_0 = primitiveArrayConcat([previousValue, array]);
  }
  return tmp_0;
}
function deserializeMap($this, deserializer, previousValue) {
  var serializer = deserializer instanceof MapLikeSerializer ? deserializer : THROW_CCE();
  var mapEntrySerial = MapEntrySerializer(serializer.h18_1, serializer.i18_1);
  var tmp0_safe_receiver = (!(previousValue == null) ? isInterface(previousValue, KtMap) : false) ? previousValue : null;
  var oldSet = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.b3();
  var tmp = SetSerializer(mapEntrySerial);
  var setOfEntries = (tmp instanceof AbstractCollectionSerializer ? tmp : THROW_CCE()).n18($this, oldSet);
  // Inline function 'kotlin.collections.associateBy' call
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(setOfEntries, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination = LinkedHashMap.sc(capacity);
  var _iterator__ex2g4s = setOfEntries.l1();
  while (_iterator__ex2g4s.m1()) {
    var element = _iterator__ex2g4s.n1();
    var tmp_0 = element.c3();
    var tmp$ret$3 = element.d3();
    destination.u4(tmp_0, tmp$ret$3);
  }
  return destination;
}
function readIfAbsent($this, descriptor, index) {
  if (!descriptor.i13(index)) {
    var elementDescriptor = descriptor.h13(index);
    var kind = elementDescriptor.b13();
    if (equals(kind, MAP_getInstance()) || equals(kind, LIST_getInstance())) {
      $this.tmy_1 = false;
      return true;
    } else if (elementDescriptor.o12()) {
      $this.tmy_1 = true;
      return true;
    }
  }
  return false;
}
function decodeUnknownFields($this, previous) {
  // Inline function 'kotlin.require' call
  if (!!($this.cn1() === 19500n)) {
    var message = 'Cannot deserialize directly to kotlinx.serialization.protobuf.ProtoUnknownFieldHolder.';
    throw IllegalArgumentException.b2(toString(message));
  }
  var tmp0_safe_receiver = $this.rmy_1;
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.j4($this.smy_1);
  var tmp;
  if (tmp1_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = overrideId($this.bn1(), tmp1_safe_receiver);
  }
  var tmp2_elvis_lhs = tmp;
  var restoredTag = tmp2_elvis_lhs == null ? $this.bn1() : tmp2_elvis_lhs;
  var rawFieldBytes = readRawFieldBytes($this, restoredTag);
  var tmp4_safe_receiver = previous == null ? null : previous.cmz_1;
  var tmp_0;
  if (tmp4_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.collections.plus' call
    tmp_0 = primitiveArrayConcat([tmp4_safe_receiver, rawFieldBytes]);
  }
  var tmp5_elvis_lhs = tmp_0;
  var newBytes = tmp5_elvis_lhs == null ? rawFieldBytes : tmp5_elvis_lhs;
  return new ProtoUnknownFieldHolder(newBytes);
}
function ProtobufDecoder$readIfAbsent$ref(p0) {
  return constructCallableReference((p0_0, p1) => {
    var tmp0 = p0;
    return readIfAbsent(tmp0, p0_0, p1);
  }, 2, 0, 107, 'readIfAbsent', [p0]);
}
function decodeListIndexNoTag($this) {
  var size = negate($this.fn4_1);
  $this.en4_1 = $this.en4_1 + 1 | 0;
  var idx = $this.en4_1;
  if (fromInt(idx) === size || $this.nmy_1.in0())
    return -1;
  return idx;
}
function decodeTaggedListIndex($this) {
  var tmp;
  if ($this.en4_1 === -1) {
    tmp = $this.nmy_1.en0_1;
  } else {
    tmp = $this.nmy_1.un2();
  }
  var protoId = tmp;
  var tmp_0;
  // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
  var this_0 = $this.fn4_1;
  if (protoId === convertToInt(this_0 & 2147483647n)) {
    $this.en4_1 = $this.en4_1 + 1 | 0;
    tmp_0 = $this.en4_1;
  } else {
    $this.nmy_1.gn4();
    tmp_0 = -1;
  }
  return tmp_0;
}
function makeDelimited(decoder, parentTag) {
  var tagless = parentTag === 19500n;
  var input = tagless ? decoder.hn4() : decoder.tn2();
  return new ProtobufReader(input);
}
function makeDelimitedForced(decoder, parentTag) {
  var tagless = parentTag === 19500n;
  var input = tagless ? decoder.hn4() : decoder.tn2();
  return new ProtobufReader(input);
}
function serializeByteArray($this, value) {
  var tag = $this.dn1();
  if (tag === 19500n) {
    $this.gmy_1.jn5(value);
  } else {
    // Inline function 'kotlinx.serialization.protobuf.internal.protoId' call
    var tmp$ret$0 = convertToInt(tag & 2147483647n);
    $this.gmy_1.qn2(value, tmp$ret$0);
  }
}
function serializeUnknownFields($this, serializer, protoUnknownFieldHolder) {
  // Inline function 'kotlin.require' call
  if (!!($this.cn1() === 19500n)) {
    var message = 'Cannot serialize directly from kotlinx.serialization.protobuf.ProtoUnknownFieldHolder.';
    throw IllegalArgumentException.b2(toString(message));
  }
  serializer.h10($this, protoUnknownFieldHolder);
}
function serializeMap($this, serializer, value) {
  var casted = serializer instanceof MapLikeSerializer ? serializer : THROW_CCE();
  var mapEntrySerial = MapEntrySerializer(casted.h18_1, casted.i18_1);
  var tmp = SetSerializer(mapEntrySerial);
  tmp.h10($this, ((!(value == null) ? isInterface(value, KtMap) : false) ? value : THROW_CCE()).b3());
}
function updateIdAndType($this, header) {
  var tmp;
  if (header === -1) {
    $this.en0_1 = -1;
    $this.fn0_1 = ProtoWireType_INVALID_getInstance();
    tmp = -1;
  } else {
    $this.en0_1 = header >>> 3 | 0;
    $this.fn0_1 = Companion_getInstance_0().hmz(header);
    tmp = $this.en0_1;
  }
  return tmp;
}
function readIntLittleEndian($this) {
  var result = 0;
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var byte = $this.dn0_1.x1w() & 255;
      result = result | byte << imul(i, 8);
    }
     while (inductionVariable <= 3);
  return result;
}
function readLongLittleEndian($this) {
  var result = 0n;
  var inductionVariable = 0;
  if (inductionVariable <= 7)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var byte = fromInt($this.dn0_1.x1w() & 255);
      result = result | shiftLeft(byte, imul(i, 8));
    }
     while (inductionVariable <= 7);
  return result;
}
function checkLength($this, length) {
  if (length < 0) {
    throw ProtobufDecodingException.pmz('Unexpected negative length: ' + length);
  }
}
function decode32($this, format) {
  format = format === VOID ? ProtoIntegerType_DEFAULT_getInstance() : format;
  var tmp;
  switch (format.s1_1) {
    case 0:
      tmp = convertToInt($this.dn0_1.ln7(false));
      break;
    case 1:
      tmp = decodeSignedVarintInt($this, $this.dn0_1);
      break;
    case 2:
      tmp = readIntLittleEndian($this);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function decode64($this, format) {
  format = format === VOID ? ProtoIntegerType_DEFAULT_getInstance() : format;
  var tmp;
  switch (format.s1_1) {
    case 0:
      tmp = $this.dn0_1.ln7(false);
      break;
    case 1:
      tmp = decodeSignedVarintLong($this, $this.dn0_1);
      break;
    case 2:
      tmp = readLongLittleEndian($this);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function decodeSignedVarintInt($this, input) {
  var raw = input.mn7();
  var temp = (raw << 31 >> 31 ^ raw) >> 1;
  return temp ^ raw & -2147483648;
}
function decodeSignedVarintLong($this, input) {
  var raw = input.ln7(false);
  var temp = shiftRight(shiftRight(shiftLeft(raw, 63), 63) ^ raw, 1);
  return temp ^ raw & -9223372036854775808n;
}
function expand($this) {
  $this.zn0_1 = copyOf($this.zn0_1, imul($this.zn0_1.length, 2));
}
var static_init_called_1;
function static_init_1() {
  if (static_init_called_1)
    return Unit_instance;
  static_init_called_1 = true;
  NullableMode_ACCEPTABLE_instance = new NullableMode('ACCEPTABLE', 0);
  NullableMode_OPTIONAL_instance = new NullableMode('OPTIONAL', 1);
  NullableMode_COLLECTION_instance = new NullableMode('COLLECTION', 2);
  NullableMode_LIST_ELEMENT_instance = new NullableMode('LIST_ELEMENT', 3);
  NullableMode_NOT_NULL_instance = new NullableMode('NOT_NULL', 4);
}
var NullableMode_ACCEPTABLE_instance;
var NullableMode_OPTIONAL_instance;
var NullableMode_COLLECTION_instance;
var NullableMode_LIST_ELEMENT_instance;
var NullableMode_NOT_NULL_instance;
function isMapOrList($this, $receiver) {
  return equals($receiver, MAP_getInstance()) || equals($receiver, LIST_getInstance());
}
function NullableMode_ACCEPTABLE_getInstance() {
  static_init_1();
  return NullableMode_ACCEPTABLE_instance;
}
function NullableMode_OPTIONAL_getInstance() {
  static_init_1();
  return NullableMode_OPTIONAL_instance;
}
function NullableMode_COLLECTION_getInstance() {
  static_init_1();
  return NullableMode_COLLECTION_instance;
}
function NullableMode_LIST_ELEMENT_getInstance() {
  static_init_1();
  return NullableMode_LIST_ELEMENT_instance;
}
function NullableMode_NOT_NULL_getInstance() {
  static_init_1();
  return NullableMode_NOT_NULL_instance;
}
function encode32($this, $receiver, number, format) {
  format = format === VOID ? ProtoIntegerType_DEFAULT_getInstance() : format;
  switch (format.s1_1) {
    case 2:
      $this.on2_1.kn5(reverseBytes_1(number));
      break;
    case 0:
      $receiver.tn7(fromInt(number));
      break;
    case 1:
      $receiver.un7(number << 1 ^ number >> 31);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
}
function encode64($this, $receiver, number, format) {
  format = format === VOID ? ProtoIntegerType_DEFAULT_getInstance() : format;
  switch (format.s1_1) {
    case 2:
      $this.on2_1.p1u(reverseBytes_2(number));
      break;
    case 0:
      $receiver.tn7(number);
      break;
    case 1:
      $receiver.tn7(shiftLeft(number, 1) ^ shiftRight(number, 63));
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
}
function reverseBytes($this, $receiver) {
  return reverseBytes_1(toRawBits($receiver));
}
function reverseBytes_0($this, $receiver) {
  return reverseBytes_2(toRawBits_0($receiver));
}
var Companion_instance_2;
function Companion_getInstance_1() {
  if (Companion_instance_2 === VOID)
    new Companion_1();
  return Companion_instance_2;
}
function ensureCapacity($this, elementsToAppend) {
  if (($this.jmy_1 + elementsToAppend | 0) <= $this.imy_1.length) {
    return Unit_instance;
  }
  var newArray = new Int8Array(takeHighestOneBit($this.jmy_1 + elementsToAppend | 0) << 1);
  // Inline function 'kotlin.collections.copyInto' call
  var this_0 = $this.imy_1;
  var endIndex = this_0.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp = this_0;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  arrayCopy(tmp, newArray, 0, 0, endIndex);
  $this.imy_1 = newArray;
}
function encodeVarint($this, value, length) {
  var current = value;
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      $this.imy_1[$this.jmy_1 + i | 0] = convertToByte(current & 127n | 128n);
      current = shiftRightUnsigned(current, 7);
    }
     while (inductionVariable < length);
  $this.imy_1[$this.jmy_1 + length | 0] = convertToByte(current);
  $this.jmy_1 = $this.jmy_1 + (length + 1 | 0) | 0;
}
function varIntLength($this, value) {
  return Companion_getInstance_1().xn7_1[countLeadingZeroBits(value)];
}
function ensureEnoughBytes($this, bytesCount) {
  if (bytesCount > $this.v8y()) {
    throw SerializationException.v11('Unexpected EOF, available ' + $this.v8y() + ' bytes, requested: ' + bytesCount);
  }
}
function eof($this) {
  throw SerializationException.v11('Unexpected EOF');
}
function readVarint64SlowPath($this) {
  var result = 0n;
  var shift = 0;
  while (shift < 64) {
    var byte = $this.x1w();
    result = result | shiftLeft(fromInt(byte & 127), shift);
    if ((byte & 128) === 0) {
      return result;
    }
    shift = shift + 7 | 0;
  }
  throw SerializationException.v11('Input stream is malformed: Varint too long (exceeded 64 bits)');
}
function readVarint32SlowPath($this) {
  var result = 0;
  var shift = 0;
  while (shift < 32) {
    var byte = $this.x1w();
    result = result | (byte & 127) << shift;
    if ((byte & 128) === 0) {
      return result;
    }
    shift = shift + 7 | 0;
  }
  throw SerializationException.v11('Input stream is malformed: Varint too long (exceeded 32 bits)');
}
function reverseBytes_1(_this__u8e3s4) {
  return reverseBytes_3(toShort(_this__u8e3s4 & 65535)) << 16 | reverseBytes_3(toShort(_this__u8e3s4 >>> 16 | 0)) & 65535;
}
function reverseBytes_2(_this__u8e3s4) {
  return shiftLeft(fromInt(reverseBytes_1(convertToInt(_this__u8e3s4 & 4294967295n))), 32) | fromInt(reverseBytes_1(convertToInt(shiftRightUnsigned(_this__u8e3s4, 32)))) & 4294967295n;
}
function reverseBytes_3(_this__u8e3s4) {
  return toShort((_this__u8e3s4 & 255) << 8 | ((_this__u8e3s4 & 65535) >>> 8 | 0));
}
//region block: post-declaration
initMetadataForClass(ProtoBuf, 'ProtoBuf', VOID, VOID, [BinaryFormat]);
initMetadataForObject(Default, 'Default');
initMetadataForClass(ProtoBufBuilder, 'ProtoBufBuilder');
initMetadataForClass(ProtoBufImpl, 'ProtoBufImpl');
initMetadataForClass(ProtoNumber, 'ProtoNumber');
initMetadataForClass(ProtoPacked, 'ProtoPacked');
initMetadataForClass(ProtoIntegerType, 'ProtoIntegerType');
initMetadataForClass(ProtoOneOf, 'ProtoOneOf');
initMetadataForClass(ProtoType, 'ProtoType');
initMetadataForCompanion(Companion);
initMetadataForClass(ProtoUnknownFieldHolder, 'ProtoUnknownFieldHolder', VOID, VOID, VOID, VOID, VOID, {0: ProtoUnknownFieldHolderSerializer_getInstance});
initMetadataForCompanion(Companion_0);
initMetadataForClass(ProtoWireType, 'ProtoWireType');
initMetadataForClass(ProtobufDecodingException, 'ProtobufDecodingException');
initMetadataForClass(ProtobufTaggedBase, 'ProtobufTaggedBase');
protoOf(ProtobufTaggedDecoder).h15 = decodeSerializableElement$default;
protoOf(ProtobufTaggedDecoder).j10 = decodeSerializableValue;
protoOf(ProtobufTaggedDecoder).j15 = decodeSequentially;
protoOf(ProtobufTaggedDecoder).l15 = decodeCollectionSize;
initMetadataForClass(ProtobufTaggedDecoder, 'ProtobufTaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
initMetadataForClass(ProtobufDecoder, 'ProtobufDecoder');
initMetadataForClass(PackedArrayDecoder, 'PackedArrayDecoder');
protoOf(ProtobufTaggedEncoder).o16 = encodeNotNullMark;
protoOf(ProtobufTaggedEncoder).p16 = beginCollection;
protoOf(ProtobufTaggedEncoder).g10 = encodeSerializableValue;
protoOf(ProtobufTaggedEncoder).n16 = encodeNullableSerializableValue;
protoOf(ProtobufTaggedEncoder).q16 = shouldEncodeElementDefault;
initMetadataForClass(ProtobufTaggedEncoder, 'ProtobufTaggedEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
initMetadataForClass(ProtobufEncoder, 'ProtobufEncoder');
initMetadataForClass(NestedRepeatedEncoder, 'NestedRepeatedEncoder');
initMetadataForClass(PackedArrayEncoder, 'PackedArrayEncoder');
initMetadataForObject(ProtoUnknownFieldHolderSerializer, 'ProtoUnknownFieldHolderSerializer', VOID, VOID, [KSerializer]);
initMetadataForClass(MapEntryReader, 'MapEntryReader');
initMetadataForClass(RepeatedDecoder, 'RepeatedDecoder');
initMetadataForClass(OneOfPolymorphicReader, 'OneOfPolymorphicReader');
initMetadataForClass(OneOfElementReader, 'OneOfElementReader');
initMetadataForClass(RepeatedEncoder, 'RepeatedEncoder');
initMetadataForClass(ObjectEncoder, 'ObjectEncoder');
initMetadataForClass(MapRepeatedEncoder, 'MapRepeatedEncoder');
initMetadataForClass(OneOfPolymorphicEncoder, 'OneOfPolymorphicEncoder');
initMetadataForClass(OneOfElementEncoder, 'OneOfElementEncoder');
initMetadataForClass(ProtobufReader, 'ProtobufReader');
initMetadataForClass(NullableMode, 'NullableMode');
initMetadataForClass(ProtobufWriter, 'ProtobufWriter');
initMetadataForCompanion(Companion_1);
initMetadataForClass(ByteArrayOutput, 'ByteArrayOutput', ByteArrayOutput);
initMetadataForClass(ByteArrayInput, 'ByteArrayInput');
//endregion
//region block: exports
export {
  ProtoBuf_0 as ProtoBuf1o4kfvnhqrnyf,
  ProtoNumber as ProtoNumber3ejuegvjqu86s,
  ProtoPacked as ProtoPacked2as0odujpnufd,
};
//endregion

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-protobuf.mjs.map
