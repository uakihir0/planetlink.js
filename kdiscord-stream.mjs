import {
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  protoOf180f3jzyo7rfj as protoOf,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  createThis2j2avj17cvnv2 as createThis,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  equals2au1ep9vhcato as equals,
  PrimitiveClasses$getInstance13wbaztpz3e2d as PrimitiveClasses$getInstance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  LazyThreadSafetyMode$PUBLICATION$getInstance23f213579at67 as LazyThreadSafetyMode$PUBLICATION$getInstance,
  lazy1261dae0bgscp as lazy,
  await3n7kedgocftsv as await_0,
  jsIsFunction2h24qpa0gp5p3 as jsIsFunction,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  Exceptiondt2hlxn7j7vw as Exception,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  charArrayOf27f4r3dozbrk1 as charArrayOf,
  trimEndvvzjdhan75g as trimEnd,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  isInterface3d6p8outrmvmk as isInterface,
  toBoolean2azvnq2ukl7b3 as toBoolean,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  Random$Default$getInstancee1f46otjvolq as Random$Default$getInstance,
  toNumber2e2hj9zugjwi2 as toNumber,
  numberToLong2pakxeg38estk as numberToLong,
  fromInt2ii0rejb1w62w as fromInt,
  multiply2k9eolhnz1bjv as multiply,
  ArrayList3it5z8td81qkl as ArrayList,
  promisify1z0ncraq1ipzh as promisify,
  toString1pkumu07cwy4m as toString,
} from './kotlin-kotlin-stdlib.mjs';
import {
  PluginGeneratedSerialDescriptorqdzeg5asqhfg as PluginGeneratedSerialDescriptor,
  IntSerializer$getInstance3jyhns9ue706g as IntSerializer$getInstance,
  StringSerializer$getInstance1p9zda6r6kb23 as StringSerializer$getInstance,
  UnknownFieldExceptiona60e3a6v1xqo as UnknownFieldException,
  get_nullable197rfua9r7fsz as get_nullable,
  typeParametersSerializers2likxjr48tr7y as typeParametersSerializers,
  GeneratedSerializer1f7t7hssdd2ws as GeneratedSerializer,
  throwMissingFieldException2cmke0v3ynf14 as throwMissingFieldException,
  SerializableWithd2dap36updxd as SerializableWith,
  LongSerializer$getInstancepwtz4tlewrfw as LongSerializer$getInstance,
  BooleanSerializer$getInstance22aja3hu17sxf as BooleanSerializer$getInstance,
  ReferenceArraySerializer3juj1vqolxkrs as ReferenceArraySerializer,
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import {
  JsonElementSerializer$getInstanceqpm5aw7w4cej as JsonElementSerializer$getInstance,
  JsonPrimitive3ttzjh2ft5dnx as JsonPrimitive,
  JsonPrimitive2fp8648nd60dn as JsonPrimitive_0,
  JsonNull$getInstance1i1hv1sbjynto as JsonNull$getInstance,
  JsonObjectBuilder2nl6rv6vdayuk as JsonObjectBuilder,
} from './kotlinx-serialization-kotlinx-serialization-json.mjs';
import {
  User$$serializer$getInstanceqerrc8r9dxew as User$$serializer$getInstance,
  GatewayResource$getGateway$virtualSuspendBridgesb1nb83lj0gr as GatewayResource$getGateway$virtualSuspendBridge,
  InternalUtility$getInstance3059itx5zexoi as InternalUtility$getInstance,
  DiscordFactory$instance3p84voaa4pkyv as DiscordFactory$instance,
  Message1t83w71f3d5fy as Message,
  Guild3reqjjyk6x66v as Guild,
} from './kdiscord-core.mjs';
import { WebsocketRequest38pjwt1m63ieg as WebsocketRequest } from './khttpclient.mjs';
import {
  launch1c91vkjzdi9sd as launch,
  delayp0o4nsccwai as delay,
  get_isActivehakov5bm97hw as get_isActive,
  Dispatchers$getInstance128lm494a5r5s as Dispatchers$getInstance,
  SupervisorJobythnfxkr3jxc as SupervisorJob,
  CoroutineScopelux7s7zphw7e as CoroutineScope,
  Channel3r72atmcithql as Channel,
  cancel36mj9lv3a0whl as cancel,
} from './kotlinx-coroutines-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class GatewayPayload$Companion {}
class GatewayPayload$$serializer {
  constructor() {
    GatewayPayload$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.GatewayPayload', this, 4);
    tmp0_serialDesc.q1c('op', true);
    tmp0_serialDesc.q1c('d', true);
    tmp0_serialDesc.q1c('s', true);
    tmp0_serialDesc.q1c('t', true);
    this.nlr_1 = tmp0_serialDesc;
  }
  olr(encoder, value) {
    var tmp0_desc = this.nlr_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.plr_1 === 0)) {
      tmp1_output.o16(tmp0_desc, 0, value.plr_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.qlr_1 == null)) {
      tmp1_output.w16(tmp0_desc, 1, JsonElementSerializer$getInstance(), value.qlr_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.rlr_1 == null)) {
      tmp1_output.w16(tmp0_desc, 2, IntSerializer$getInstance(), value.rlr_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.slr_1 == null)) {
      tmp1_output.w16(tmp0_desc, 3, StringSerializer$getInstance(), value.slr_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.olr(encoder, tmp instanceof GatewayPayload ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.nlr_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.e15(tmp0_desc);
    if (tmp8_input.t15()) {
      tmp4_local0 = tmp8_input.j15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.s15(tmp0_desc, 1, JsonElementSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.s15(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.s15(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.j15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.s15(tmp0_desc, 1, JsonElementSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.s15(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.s15(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp8_input.f15(tmp0_desc);
    return GatewayPayload.tlr(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  e10() {
    return this.nlr_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [IntSerializer$getInstance(), get_nullable(JsonElementSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class GatewayPayload {
  constructor() {
    this.plr_1 = 0;
    this.qlr_1 = null;
    this.rlr_1 = null;
    this.slr_1 = null;
  }
  static tlr(seen0, op, d, s, t, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, GatewayPayload$$serializer$getInstance().nlr_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.plr_1 = 0;
    else
      $this.plr_1 = op;
    if (0 === (seen0 & 2))
      $this.qlr_1 = null;
    else
      $this.qlr_1 = d;
    if (0 === (seen0 & 4))
      $this.rlr_1 = null;
    else
      $this.rlr_1 = s;
    if (0 === (seen0 & 8))
      $this.slr_1 = null;
    else
      $this.slr_1 = t;
    return $this;
  }
}
class HelloData$Companion {}
class HelloData$$serializer {
  constructor() {
    HelloData$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.HelloData', this, 1);
    tmp0_serialDesc.q1c('heartbeatInterval', true);
    this.ulr_1 = tmp0_serialDesc;
  }
  vlr(encoder, value) {
    var tmp0_desc = this.ulr_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.wlr_1 === 0n)) {
      tmp1_output.p16(tmp0_desc, 0, value.wlr_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.vlr(encoder, tmp instanceof HelloData ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.ulr_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0n;
    var tmp5_input = decoder.e15(tmp0_desc);
    if (tmp5_input.t15()) {
      tmp4_local0 = tmp5_input.k15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.k15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp5_input.f15(tmp0_desc);
    return HelloData.xlr(tmp3_bitMask0, tmp4_local0, null);
  }
  e10() {
    return this.ulr_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [LongSerializer$getInstance()];
  }
}
class HelloData {
  constructor() {
    this.wlr_1 = 0n;
  }
  static xlr(seen0, heartbeatInterval, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, HelloData$$serializer$getInstance().ulr_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.wlr_1 = 0n;
    else
      $this.wlr_1 = heartbeatInterval;
    return $this;
  }
}
class IdentifyPayload$Companion {}
class IdentifyPayload$$serializer {
  constructor() {
    IdentifyPayload$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.IdentifyPayload', this, 4);
    tmp0_serialDesc.q1c('token', false);
    tmp0_serialDesc.q1c('properties', true);
    tmp0_serialDesc.q1c('compress', true);
    tmp0_serialDesc.q1c('presence', true);
    this.ylr_1 = tmp0_serialDesc;
  }
  zlr(encoder, value) {
    var tmp0_desc = this.ylr_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    tmp1_output.t16(tmp0_desc, 0, value.als_1);
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !equals(value.bls_1, new IdentifyProperties())) {
      tmp1_output.v16(tmp0_desc, 1, IdentifyProperties$$serializer$getInstance(), value.bls_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.cls_1 === false)) {
      tmp1_output.l16(tmp0_desc, 2, value.cls_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !equals(value.dls_1, new PresenceData())) {
      tmp1_output.v16(tmp0_desc, 3, PresenceData$$serializer$getInstance(), value.dls_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.zlr(encoder, tmp instanceof IdentifyPayload ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.ylr_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = false;
    var tmp7_local3 = null;
    var tmp8_input = decoder.e15(tmp0_desc);
    if (tmp8_input.t15()) {
      tmp4_local0 = tmp8_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.q15(tmp0_desc, 1, IdentifyProperties$$serializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.g15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.q15(tmp0_desc, 3, PresenceData$$serializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.o15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.q15(tmp0_desc, 1, IdentifyProperties$$serializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.g15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.q15(tmp0_desc, 3, PresenceData$$serializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp8_input.f15(tmp0_desc);
    return IdentifyPayload.els(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  e10() {
    return this.ylr_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), IdentifyProperties$$serializer$getInstance(), BooleanSerializer$getInstance(), PresenceData$$serializer$getInstance()];
  }
}
class IdentifyPayload {
  constructor(token, properties, compress, presence) {
    properties = properties === VOID ? new IdentifyProperties() : properties;
    compress = compress === VOID ? false : compress;
    presence = presence === VOID ? new PresenceData() : presence;
    this.als_1 = token;
    this.bls_1 = properties;
    this.cls_1 = compress;
    this.dls_1 = presence;
  }
  static els(seen0, token, properties, compress, presence, serializationConstructorMarker) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, IdentifyPayload$$serializer$getInstance().ylr_1);
    }
    var $this = createThis(this);
    $this.als_1 = token;
    if (0 === (seen0 & 2))
      $this.bls_1 = new IdentifyProperties();
    else
      $this.bls_1 = properties;
    if (0 === (seen0 & 4))
      $this.cls_1 = false;
    else
      $this.cls_1 = compress;
    if (0 === (seen0 & 8))
      $this.dls_1 = new PresenceData();
    else
      $this.dls_1 = presence;
    return $this;
  }
}
class IdentifyProperties$Companion {}
class IdentifyProperties$$serializer {
  constructor() {
    IdentifyProperties$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.IdentifyProperties', this, 3);
    tmp0_serialDesc.q1c('os', true);
    tmp0_serialDesc.q1c('browser', true);
    tmp0_serialDesc.q1c('device', true);
    this.fls_1 = tmp0_serialDesc;
  }
  gls(encoder, value) {
    var tmp0_desc = this.fls_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.hls_1 === 'Windows')) {
      tmp1_output.t16(tmp0_desc, 0, value.hls_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.ils_1 === 'Chrome')) {
      tmp1_output.t16(tmp0_desc, 1, value.ils_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.jls_1 === '')) {
      tmp1_output.t16(tmp0_desc, 2, value.jls_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.gls(encoder, tmp instanceof IdentifyProperties ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.fls_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.e15(tmp0_desc);
    if (tmp7_input.t15()) {
      tmp4_local0 = tmp7_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.o15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.o15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.o15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.o15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.o15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp7_input.f15(tmp0_desc);
    return IdentifyProperties.kls(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  }
  e10() {
    return this.fls_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), StringSerializer$getInstance()];
  }
}
class IdentifyProperties {
  constructor(os, browser, device) {
    os = os === VOID ? 'Windows' : os;
    browser = browser === VOID ? 'Chrome' : browser;
    device = device === VOID ? '' : device;
    this.hls_1 = os;
    this.ils_1 = browser;
    this.jls_1 = device;
  }
  static kls(seen0, os, browser, device, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, IdentifyProperties$$serializer$getInstance().fls_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.hls_1 = 'Windows';
    else
      $this.hls_1 = os;
    if (0 === (seen0 & 2))
      $this.ils_1 = 'Chrome';
    else
      $this.ils_1 = browser;
    if (0 === (seen0 & 4))
      $this.jls_1 = '';
    else
      $this.jls_1 = device;
    return $this;
  }
}
class PresenceData$Companion {
  constructor() {
    PresenceData$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.lls_1 = [null, lazy(tmp, PresenceData$Companion$PresenceData$Companion$$childSerializers$_anonymous__7i1uk2), null, null];
  }
}
class PresenceData$$serializer {
  constructor() {
    PresenceData$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.PresenceData', this, 4);
    tmp0_serialDesc.q1c('since', true);
    tmp0_serialDesc.q1c('activities', true);
    tmp0_serialDesc.q1c('status', true);
    tmp0_serialDesc.q1c('afk', true);
    this.mls_1 = tmp0_serialDesc;
  }
  nls(encoder, value) {
    var tmp0_desc = this.mls_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    var tmp2_cached = PresenceData$Companion$getInstance().lls_1;
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.ols_1 == null)) {
      tmp1_output.w16(tmp0_desc, 0, LongSerializer$getInstance(), value.ols_1);
    }
    var tmp;
    if (tmp1_output.a17(tmp0_desc, 1)) {
      tmp = true;
    } else {
      var tmp_0 = value.pls_1;
      // Inline function 'kotlin.emptyArray' call
      var tmp$ret$0 = [];
      tmp = !equals(tmp_0, tmp$ret$0);
    }
    if (tmp) {
      tmp1_output.v16(tmp0_desc, 1, tmp2_cached[1].f5(), value.pls_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.qls_1 === 'online')) {
      tmp1_output.t16(tmp0_desc, 2, value.qls_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.rls_1 === false)) {
      tmp1_output.l16(tmp0_desc, 3, value.rls_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.nls(encoder, tmp instanceof PresenceData ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.mls_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = false;
    var tmp8_input = decoder.e15(tmp0_desc);
    var tmp9_cached = PresenceData$Companion$getInstance().lls_1;
    if (tmp8_input.t15()) {
      tmp4_local0 = tmp8_input.s15(tmp0_desc, 0, LongSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.q15(tmp0_desc, 1, tmp9_cached[1].f5(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.o15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.g15(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.s15(tmp0_desc, 0, LongSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.q15(tmp0_desc, 1, tmp9_cached[1].f5(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.o15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.g15(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp8_input.f15(tmp0_desc);
    return PresenceData.sls(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  e10() {
    return this.mls_1;
  }
  g1d() {
    var tmp0_cached = PresenceData$Companion$getInstance().lls_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(LongSerializer$getInstance()), tmp0_cached[1].f5(), StringSerializer$getInstance(), BooleanSerializer$getInstance()];
  }
}
class PresenceData {
  constructor(since, activities, status, afk) {
    PresenceData$Companion$getInstance();
    since = since === VOID ? null : since;
    var tmp;
    if (activities === VOID) {
      // Inline function 'kotlin.emptyArray' call
      tmp = [];
    } else {
      tmp = activities;
    }
    activities = tmp;
    status = status === VOID ? 'online' : status;
    afk = afk === VOID ? false : afk;
    PresenceData$static_init();
    this.ols_1 = since;
    this.pls_1 = activities;
    this.qls_1 = status;
    this.rls_1 = afk;
  }
  static sls(seen0, since, activities, status, afk, serializationConstructorMarker) {
    PresenceData$Companion$getInstance();
    PresenceData$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, PresenceData$$serializer$getInstance().mls_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.ols_1 = null;
    else
      $this.ols_1 = since;
    if (0 === (seen0 & 2)) {
      // Inline function 'kotlin.emptyArray' call
      $this.pls_1 = [];
    } else
      $this.pls_1 = activities;
    if (0 === (seen0 & 4))
      $this.qls_1 = 'online';
    else
      $this.qls_1 = status;
    if (0 === (seen0 & 8))
      $this.rls_1 = false;
    else
      $this.rls_1 = afk;
    return $this;
  }
}
class ReadyData$Companion {}
class ReadyData$$serializer {
  constructor() {
    ReadyData$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.ReadyData', this, 4);
    tmp0_serialDesc.q1c('v', true);
    tmp0_serialDesc.q1c('user', true);
    tmp0_serialDesc.q1c('sessionId', true);
    tmp0_serialDesc.q1c('resumeGatewayUrl', true);
    this.tls_1 = tmp0_serialDesc;
  }
  uls(encoder, value) {
    var tmp0_desc = this.tls_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.v == null)) {
      tmp1_output.w16(tmp0_desc, 0, IntSerializer$getInstance(), value.v);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.user == null)) {
      tmp1_output.w16(tmp0_desc, 1, User$$serializer$getInstance(), value.user);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.sessionId == null)) {
      tmp1_output.w16(tmp0_desc, 2, StringSerializer$getInstance(), value.sessionId);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.resumeGatewayUrl == null)) {
      tmp1_output.w16(tmp0_desc, 3, StringSerializer$getInstance(), value.resumeGatewayUrl);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.uls(encoder, tmp instanceof ReadyData ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.tls_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.e15(tmp0_desc);
    if (tmp8_input.t15()) {
      tmp4_local0 = tmp8_input.s15(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.s15(tmp0_desc, 1, User$$serializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.s15(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.s15(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.s15(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.s15(tmp0_desc, 1, User$$serializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.s15(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.s15(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp8_input.f15(tmp0_desc);
    return ReadyData.vls(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  e10() {
    return this.tls_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(User$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class ReadyData {
  constructor() {
    this.v = null;
    this.user = null;
    this.sessionId = null;
    this.resumeGatewayUrl = null;
  }
  wls(_set____db54di) {
    this.v = _set____db54di;
  }
  xls() {
    return this.v;
  }
  fle(_set____db54di) {
    this.user = _set____db54di;
  }
  s37() {
    return this.user;
  }
  g9s(_set____db54di) {
    this.sessionId = _set____db54di;
  }
  h9s() {
    return this.sessionId;
  }
  yls(_set____db54di) {
    this.resumeGatewayUrl = _set____db54di;
  }
  zls() {
    return this.resumeGatewayUrl;
  }
  static vls(seen0, v, user, sessionId, resumeGatewayUrl, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ReadyData$$serializer$getInstance().tls_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.v = null;
    else
      $this.v = v;
    if (0 === (seen0 & 2))
      $this.user = null;
    else
      $this.user = user;
    if (0 === (seen0 & 4))
      $this.sessionId = null;
    else
      $this.sessionId = sessionId;
    if (0 === (seen0 & 8))
      $this.resumeGatewayUrl = null;
    else
      $this.resumeGatewayUrl = resumeGatewayUrl;
    return $this;
  }
}
class ResumePayload$Companion {}
class ResumePayload$$serializer {
  constructor() {
    ResumePayload$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.ResumePayload', this, 3);
    tmp0_serialDesc.q1c('token', false);
    tmp0_serialDesc.q1c('sessionId', false);
    tmp0_serialDesc.q1c('seq', false);
    this.blt_1 = tmp0_serialDesc;
  }
  clt(encoder, value) {
    var tmp0_desc = this.blt_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    tmp1_output.t16(tmp0_desc, 0, value.dlt_1);
    tmp1_output.t16(tmp0_desc, 1, value.elt_1);
    tmp1_output.o16(tmp0_desc, 2, value.flt_1);
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.clt(encoder, tmp instanceof ResumePayload ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.blt_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = 0;
    var tmp7_input = decoder.e15(tmp0_desc);
    if (tmp7_input.t15()) {
      tmp4_local0 = tmp7_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.o15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.j15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.o15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.o15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.j15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp7_input.f15(tmp0_desc);
    return ResumePayload.glt(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  }
  e10() {
    return this.blt_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), IntSerializer$getInstance()];
  }
}
class ResumePayload {
  constructor(token, sessionId, seq) {
    this.dlt_1 = token;
    this.elt_1 = sessionId;
    this.flt_1 = seq;
  }
  static glt(seen0, token, sessionId, seq, serializationConstructorMarker) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, ResumePayload$$serializer$getInstance().blt_1);
    }
    var $this = createThis(this);
    $this.dlt_1 = token;
    $this.elt_1 = sessionId;
    $this.flt_1 = seq;
    return $this;
  }
}
class ReadyEvent {
  constructor(data) {
    this.hlt_1 = data;
    this.ilt_1 = 'READY';
  }
}
class MessageCreateEvent {
  constructor(message) {
    this.jlt_1 = message;
    this.klt_1 = 'MESSAGE_CREATE';
  }
}
class MessageUpdateEvent {
  constructor(message) {
    this.llt_1 = message;
    this.mlt_1 = 'MESSAGE_UPDATE';
  }
}
class MessageDeleteGatewayEvent {
  constructor(data) {
    this.nlt_1 = data;
    this.olt_1 = 'MESSAGE_DELETE';
  }
}
class GuildCreateEvent {
  constructor(guild) {
    this.plt_1 = guild;
    this.qlt_1 = 'GUILD_CREATE';
  }
}
class PresenceUpdateGatewayEvent {
  constructor(data) {
    this.rlt_1 = data;
    this.slt_1 = 'PRESENCE_UPDATE';
  }
}
class UnknownEvent {
  constructor(type, raw) {
    this.tlt_1 = type;
    this.ult_1 = raw;
  }
}
class MessageDeleteEvent$Companion {}
class MessageDeleteEvent$$serializer {
  constructor() {
    MessageDeleteEvent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.event.MessageDeleteEvent', this, 3);
    tmp0_serialDesc.q1c('id', true);
    tmp0_serialDesc.q1c('channelId', true);
    tmp0_serialDesc.q1c('guildId', true);
    this.vlt_1 = tmp0_serialDesc;
  }
  wlt(encoder, value) {
    var tmp0_desc = this.vlt_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.w16(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.channelId == null)) {
      tmp1_output.w16(tmp0_desc, 1, StringSerializer$getInstance(), value.channelId);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.guildId == null)) {
      tmp1_output.w16(tmp0_desc, 2, StringSerializer$getInstance(), value.guildId);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.wlt(encoder, tmp instanceof MessageDeleteEvent ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.vlt_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.e15(tmp0_desc);
    if (tmp7_input.t15()) {
      tmp4_local0 = tmp7_input.s15(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.s15(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp7_input.f15(tmp0_desc);
    return MessageDeleteEvent.xlt(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  }
  e10() {
    return this.vlt_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class MessageDeleteEvent {
  constructor() {
    this.id = null;
    this.channelId = null;
    this.guildId = null;
  }
  t8o(_set____db54di) {
    this.id = _set____db54di;
  }
  f3i() {
    return this.id;
  }
  f9v(_set____db54di) {
    this.channelId = _set____db54di;
  }
  g9v() {
    return this.channelId;
  }
  ola(_set____db54di) {
    this.guildId = _set____db54di;
  }
  pla() {
    return this.guildId;
  }
  static xlt(seen0, id, channelId, guildId, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, MessageDeleteEvent$$serializer$getInstance().vlt_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.channelId = null;
    else
      $this.channelId = channelId;
    if (0 === (seen0 & 4))
      $this.guildId = null;
    else
      $this.guildId = guildId;
    return $this;
  }
}
class PresenceUpdateEvent$Companion {}
class PresenceUpdateEvent$$serializer {
  constructor() {
    PresenceUpdateEvent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.event.PresenceUpdateEvent', this, 3);
    tmp0_serialDesc.q1c('user', true);
    tmp0_serialDesc.q1c('guildId', true);
    tmp0_serialDesc.q1c('status', true);
    this.ylt_1 = tmp0_serialDesc;
  }
  zlt(encoder, value) {
    var tmp0_desc = this.ylt_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.user == null)) {
      tmp1_output.w16(tmp0_desc, 0, User$$serializer$getInstance(), value.user);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.guildId == null)) {
      tmp1_output.w16(tmp0_desc, 1, StringSerializer$getInstance(), value.guildId);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.status == null)) {
      tmp1_output.w16(tmp0_desc, 2, StringSerializer$getInstance(), value.status);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.zlt(encoder, tmp instanceof PresenceUpdateEvent ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.ylt_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.e15(tmp0_desc);
    if (tmp7_input.t15()) {
      tmp4_local0 = tmp7_input.s15(tmp0_desc, 0, User$$serializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.s15(tmp0_desc, 0, User$$serializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp7_input.f15(tmp0_desc);
    return PresenceUpdateEvent.alu(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  }
  e10() {
    return this.ylt_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(User$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class PresenceUpdateEvent {
  constructor() {
    this.user = null;
    this.guildId = null;
    this.status = null;
  }
  fle(_set____db54di) {
    this.user = _set____db54di;
  }
  s37() {
    return this.user;
  }
  ola(_set____db54di) {
    this.guildId = _set____db54di;
  }
  pla() {
    return this.guildId;
  }
  pc3(_set____db54di) {
    this.status = _set____db54di;
  }
  e4r() {
    return this.status;
  }
  static alu(seen0, user, guildId, status, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, PresenceUpdateEvent$$serializer$getInstance().ylt_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.user = null;
    else
      $this.user = user;
    if (0 === (seen0 & 2))
      $this.guildId = null;
    else
      $this.guildId = guildId;
    if (0 === (seen0 & 4))
      $this.status = null;
    else
      $this.status = status;
    return $this;
  }
}
class DiscordStream {}
class DiscordStreamFactory {
  instance(token) {
    return new GatewayClient('https://discord.com/api/v10', token);
  }
  instanceWithApiHost(token, apiHost) {
    return new GatewayClient(apiHost, token);
  }
}
class DiscordStreamListener {}
function onReady(data) {
  return DiscordStreamListener$onReady(this, data);
}
function onMessageCreate(message) {
  return DiscordStreamListener$onMessageCreate(this, message);
}
function onMessageUpdate(message) {
  return DiscordStreamListener$onMessageUpdate(this, message);
}
function onMessageDelete(event) {
  return DiscordStreamListener$onMessageDelete(this, event);
}
function onGuildCreate(guild) {
  return DiscordStreamListener$onGuildCreate(this, guild);
}
function onPresenceUpdate(event) {
  return DiscordStreamListener$onPresenceUpdate(this, event);
}
function onUnknownEvent(type, raw) {
  return DiscordStreamListener$onUnknownEvent(this, type, raw);
}
function onOpen() {
  return DiscordStreamListener$onOpen(this);
}
function onClose() {
  return DiscordStreamListener$onClose(this);
}
function onError(error) {
  return DiscordStreamListener$onError(this, error);
}
class GatewayClient$Companion {
  constructor() {
    this.blu_1 = '10';
    this.clu_1 = 1000n;
    this.dlu_1 = 30000n;
  }
}
class GatewayClient {
  constructor(apiHost, token) {
    this.elu_1 = apiHost;
    this.flu_1 = token;
    this.glu_1 = DiscordFactory$instance.instanceWithApiHost(this.flu_1, this.elu_1);
    // Inline function 'kotlin.collections.mutableListOf' call
    this.hlu_1 = ArrayList.q4();
    this.ilu_1 = null;
    this.jlu_1 = false;
    this.klu_1 = false;
    this.llu_1 = 0n;
    this.mlu_1 = null;
    this.nlu_1 = null;
    this.olu_1 = null;
    this.plu_1 = true;
    this.qlu_1 = null;
    this.rlu_1 = null;
    this.slu_1 = null;
    this.tlu_1 = 1000n;
    this.ulu_1 = CoroutineScope(Dispatchers$getInstance().e2k_1.mq(SupervisorJob()));
    this.vlu_1 = Channel(2147483647);
    this.wlu_1 = false;
  }
  addEventListener(listener) {
    this.hlu_1.p4(listener);
  }
  removeEventListener(listener) {
    this.hlu_1.o6(listener);
  }
  isConnected() {
    return this.jlu_1;
  }
  *mib($completion) {
    if (this.jlu_1)
      return Unit$instance;
    this.klu_1 = false;
    this.ulu_1 = CoroutineScope(Dispatchers$getInstance().e2k_1.mq(SupervisorJob()));
    this.vlu_1 = Channel(2147483647);
    this.tlu_1 = 1000n;
    var tmp = this.ulu_1;
    this.slu_1 = launch(tmp, VOID, VOID, GatewayClient$GatewayClient$start$slambda(this));
    yield* /*#__NOINLINE__*/GatewayClient$connect(this, false, $completion);
    return Unit$instance;
  }
  start() {
    return promisify(($completion) => this.mib($completion));
  }
  *nib($completion) {
    if (this.start === protoOf(GatewayClient).start)
      yield* this.mib($completion);
    else
      yield* await_0(this.start(), $completion);
    return Unit$instance;
  }
  stop() {
    this.klu_1 = true;
    var tmp0_safe_receiver = this.rlu_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.v29();
    }
    var tmp1_safe_receiver = this.qlu_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      tmp1_safe_receiver.v29();
    }
    var tmp2_safe_receiver = this.slu_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      tmp2_safe_receiver.v29();
    }
    try {
      var tmp3_safe_receiver = this.ilu_1;
      if (tmp3_safe_receiver == null)
        null;
      else {
        tmp3_safe_receiver.a9();
      }
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
      } else {
        throw $p;
      }
    }
    cancel(this.ulu_1);
    this.jlu_1 = false;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.hlu_1.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      element.onClose();
    }
  }
}
class GatewayEventSerializer {
  xlu(type, data) {
    if (data == null) {
      return new UnknownEvent(type, 'null');
    }
    var tmp;
    try {
      switch (type) {
        case 'READY':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_0 = InternalUtility$getInstance().ulp_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_1 = this_0.p10();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_2 = serializer(this_1, createKType(getKClass(ReadyData), arrayOf([]), false));
          var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
          var tmp$ret$0 = this_0.d1p(tmp$ret$2, data);
          var tmp_0 = new ReadyEvent(tmp$ret$0);
          break;
        case 'MESSAGE_CREATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_3 = InternalUtility$getInstance().ulp_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_4 = this_3.p10();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_5 = serializer(this_4, createKType(getKClass(Message), arrayOf([]), false));
          var tmp$ret$6 = isInterface(this_5, KSerializer) ? this_5 : THROW_CCE();
          var tmp$ret$4 = this_3.d1p(tmp$ret$6, data);
          tmp_0 = new MessageCreateEvent(tmp$ret$4);
          break;
        case 'MESSAGE_UPDATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_6 = InternalUtility$getInstance().ulp_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_7 = this_6.p10();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_8 = serializer(this_7, createKType(getKClass(Message), arrayOf([]), false));
          var tmp$ret$10 = isInterface(this_8, KSerializer) ? this_8 : THROW_CCE();
          var tmp$ret$8 = this_6.d1p(tmp$ret$10, data);
          tmp_0 = new MessageUpdateEvent(tmp$ret$8);
          break;
        case 'MESSAGE_DELETE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_9 = InternalUtility$getInstance().ulp_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_10 = this_9.p10();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_11 = serializer(this_10, createKType(getKClass(MessageDeleteEvent), arrayOf([]), false));
          var tmp$ret$14 = isInterface(this_11, KSerializer) ? this_11 : THROW_CCE();
          var tmp$ret$12 = this_9.d1p(tmp$ret$14, data);
          tmp_0 = new MessageDeleteGatewayEvent(tmp$ret$12);
          break;
        case 'GUILD_CREATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_12 = InternalUtility$getInstance().ulp_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_13 = this_12.p10();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_14 = serializer(this_13, createKType(getKClass(Guild), arrayOf([]), false));
          var tmp$ret$18 = isInterface(this_14, KSerializer) ? this_14 : THROW_CCE();
          var tmp$ret$16 = this_12.d1p(tmp$ret$18, data);
          tmp_0 = new GuildCreateEvent(tmp$ret$16);
          break;
        case 'PRESENCE_UPDATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_15 = InternalUtility$getInstance().ulp_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_16 = this_15.p10();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_17 = serializer(this_16, createKType(getKClass(PresenceUpdateEvent), arrayOf([]), false));
          var tmp$ret$22 = isInterface(this_17, KSerializer) ? this_17 : THROW_CCE();
          var tmp$ret$20 = this_15.d1p(tmp$ret$22, data);
          tmp_0 = new PresenceUpdateGatewayEvent(tmp$ret$20);
          break;
        default:
          tmp_0 = new UnknownEvent(type, toString(data));
          break;
      }
      tmp = tmp_0;
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Exception) {
        var e = $p;
        tmp_1 = new UnknownEvent(type, toString(data));
      } else {
        throw $p;
      }
      tmp = tmp_1;
    }
    return tmp;
  }
}
//endregion
var GatewayPayload$Companion$instance;
var GatewayPayload$$serializer$instance;
function GatewayPayload$$serializer$getInstance() {
  if (GatewayPayload$$serializer$instance === VOID)
    new GatewayPayload$$serializer();
  return GatewayPayload$$serializer$instance;
}
var HelloData$Companion$instance;
var HelloData$$serializer$instance;
function HelloData$$serializer$getInstance() {
  if (HelloData$$serializer$instance === VOID)
    new HelloData$$serializer();
  return HelloData$$serializer$instance;
}
var IdentifyPayload$Companion$instance;
var IdentifyPayload$$serializer$instance;
function IdentifyPayload$$serializer$getInstance() {
  if (IdentifyPayload$$serializer$instance === VOID)
    new IdentifyPayload$$serializer();
  return IdentifyPayload$$serializer$instance;
}
var IdentifyProperties$Companion$instance;
var IdentifyProperties$$serializer$instance;
function IdentifyProperties$$serializer$getInstance() {
  if (IdentifyProperties$$serializer$instance === VOID)
    new IdentifyProperties$$serializer();
  return IdentifyProperties$$serializer$instance;
}
var PresenceData$Companion$instance;
function PresenceData$Companion$getInstance() {
  PresenceData$static_init();
  return PresenceData$Companion$instance;
}
function PresenceData$Companion$PresenceData$Companion$$childSerializers$_anonymous__7i1uk2() {
  return new ReferenceArraySerializer(PrimitiveClasses$getInstance().jh(), StringSerializer$getInstance());
}
var PresenceData$$serializer$instance;
function PresenceData$$serializer$getInstance() {
  if (PresenceData$$serializer$instance === VOID)
    new PresenceData$$serializer();
  return PresenceData$$serializer$instance;
}
var PresenceData$static_init_state;
function PresenceData$static_init() {
  var state = PresenceData$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(PresenceData);
  }
  PresenceData$static_init_state = 0;
  try {
    if (PresenceData$Companion$instance === VOID)
      new PresenceData$Companion();
  } catch ($p) {
    var reason = $p;
    PresenceData$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var ReadyData$Companion$instance;
var ReadyData$$serializer$instance;
function ReadyData$$serializer$getInstance() {
  if (ReadyData$$serializer$instance === VOID)
    new ReadyData$$serializer();
  return ReadyData$$serializer$instance;
}
var ResumePayload$Companion$instance;
var ResumePayload$$serializer$instance;
function ResumePayload$$serializer$getInstance() {
  if (ResumePayload$$serializer$instance === VOID)
    new ResumePayload$$serializer();
  return ResumePayload$$serializer$instance;
}
var MessageDeleteEvent$Companion$instance;
var MessageDeleteEvent$$serializer$instance;
function MessageDeleteEvent$$serializer$getInstance() {
  if (MessageDeleteEvent$$serializer$instance === VOID)
    new MessageDeleteEvent$$serializer();
  return MessageDeleteEvent$$serializer$instance;
}
var PresenceUpdateEvent$Companion$instance;
var PresenceUpdateEvent$$serializer$instance;
function PresenceUpdateEvent$$serializer$getInstance() {
  if (PresenceUpdateEvent$$serializer$instance === VOID)
    new PresenceUpdateEvent$$serializer();
  return PresenceUpdateEvent$$serializer$instance;
}
function *DiscordStream$start$virtualSuspendBridge($this, $completion) {
  if (jsIsFunction($this.nib))
    yield* $this.nib($completion);
  else
    yield* await_0($this.start(), $completion);
  return Unit$instance;
}
var DiscordStreamFactory$instance;
function DiscordStreamFactory$getInstance() {
  return DiscordStreamFactory$instance;
}
function DiscordStreamListener$onReady($this, data) {
}
function DiscordStreamListener$onMessageCreate($this, message) {
}
function DiscordStreamListener$onMessageUpdate($this, message) {
}
function DiscordStreamListener$onMessageDelete($this, event) {
}
function DiscordStreamListener$onGuildCreate($this, guild) {
}
function DiscordStreamListener$onPresenceUpdate($this, event) {
}
function DiscordStreamListener$onUnknownEvent($this, type, raw) {
}
function DiscordStreamListener$onOpen($this) {
}
function DiscordStreamListener$onClose($this) {
}
function DiscordStreamListener$onError($this, error) {
}
var GatewayClient$Companion$instance;
var GatewayClient$static_init_state;
function *GatewayClient$connect($this, resume, $completion) {
  if ($this.klu_1)
    return Unit$instance;
  try {
    var tmp;
    if (resume) {
      var tmp0_elvis_lhs = $this.olu_1;
      tmp = tmp0_elvis_lhs == null ? (yield* GatewayClient$fetchGatewayUrl($this, $completion)) : tmp0_elvis_lhs;
    } else {
      tmp = yield* GatewayClient$fetchGatewayUrl($this, $completion);
    }
    var base = tmp;
    GatewayClient$openWebSocket($this, GatewayClient$withQuery($this, base), resume);
  } catch ($p) {
    if ($p instanceof Exception) {
      var e = $p;
      GatewayClient$dispatchError($this, e);
      GatewayClient$scheduleReconnect($this, resume);
    } else {
      throw $p;
    }
  }
  return Unit$instance;
}
function *GatewayClient$fetchGatewayUrl($this, $completion) {
  var response = yield* GatewayResource$getGateway$virtualSuspendBridge($this.glu_1.gateway(), $completion);
  var tmp0_elvis_lhs = response.data.url;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalStateException.k1('Gateway URL is null in response');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function GatewayClient$withQuery($this, base) {
  var trimmed = trimEnd(base, charArrayOf([Char$__init__impl__fq95zl(47)]));
  return trimmed + '/?v=' + '10' + '&encoding=json';
}
function GatewayClient$openWebSocket($this, wsUrl, resume) {
  var ws = new WebsocketRequest();
  ws.b5a(wsUrl);
  ws.s59_1 = GatewayClient$GatewayClient$openWebSocket$slambda($this);
  ws.u59_1 = GatewayClient$GatewayClient$openWebSocket$lambda($this, resume);
  ws.v59_1 = GatewayClient$GatewayClient$openWebSocket$lambda_0($this);
  ws.w59_1 = GatewayClient$GatewayClient$openWebSocket$lambda_1($this);
  $this.ilu_1 = ws;
  var tmp = $this.ulu_1;
  launch(tmp, VOID, VOID, GatewayClient$GatewayClient$openWebSocket$slambda_0(ws, $this));
}
function *GatewayClient$handleFrame($this, raw, $completion) {
  // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
  var this_0 = InternalUtility$getInstance().ulp_1;
  // Inline function 'kotlinx.serialization.serializer' call
  var this_1 = this_0.p10();
  // Inline function 'kotlinx.serialization.internal.cast' call
  var this_2 = serializer(this_1, createKType(getKClass(GatewayPayload), arrayOf([]), false));
  var tmp$ret$1 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
  var payload = this_0.u11(tmp$ret$1, raw);
  var tmp0_safe_receiver = payload.rlr_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    $this.mlu_1 = tmp0_safe_receiver;
  }
  switch (payload.plr_1) {
    case 10:
      var tmp2 = payload.qlr_1;
      var tmp$ret$5;
      $l$block: {
        // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayClient.decodeData' call
        if (tmp2 == null) {
          tmp$ret$5 = null;
          break $l$block;
        }
        var tmp;
        try {
          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call
          var this_3 = InternalUtility$getInstance().ulp_1;
          // Inline function 'kotlinx.serialization.serializer' call
          var this_4 = this_3.p10();
          // Inline function 'kotlinx.serialization.internal.cast' call
          var this_5 = serializer(this_4, createKType(getKClass(HelloData), arrayOf([]), false));
          var tmp$ret$7 = isInterface(this_5, KSerializer) ? this_5 : THROW_CCE();
          tmp = this_3.d1p(tmp$ret$7, tmp2);
        } catch ($p) {
          var tmp_0;
          if ($p instanceof Exception) {
            var e = $p;
            tmp_0 = null;
          } else {
            throw $p;
          }
          tmp = tmp_0;
        }
        tmp$ret$5 = tmp;
      }

      var hello = tmp$ret$5;
      var tmp3_elvis_lhs = hello == null ? null : hello.wlr_1;
      $this.llu_1 = tmp3_elvis_lhs == null ? 0n : tmp3_elvis_lhs;
      GatewayClient$startHeartbeat($this);
      if ($this.wlu_1 && !($this.nlu_1 == null) && !($this.mlu_1 == null)) {
        yield* GatewayClient$sendResume($this, $completion);
      } else {
        yield* GatewayClient$sendIdentify($this, $completion);
      }

      break;
    case 1:
      yield* GatewayClient$sendHeartbeat($this, $completion);
      break;
    case 11:
      $this.plu_1 = true;
      break;
    case 7:
      GatewayClient$closeSocketForReconnect($this);
      GatewayClient$scheduleReconnect($this, true);
      break;
    case 9:
      var tmp_1 = payload.qlr_1;
      var tmp4_safe_receiver = tmp_1 instanceof JsonPrimitive ? tmp_1 : null;
      var tmp5_safe_receiver = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.u1r();
      var tmp6_elvis_lhs = tmp5_safe_receiver == null ? null : toBoolean(tmp5_safe_receiver);
      var resumable = tmp6_elvis_lhs == null ? false : tmp6_elvis_lhs;
      if (!resumable) {
        $this.nlu_1 = null;
        $this.mlu_1 = null;
      }

      GatewayClient$closeSocketForReconnect($this);
      GatewayClient$scheduleReconnect($this, resumable);
      break;
    case 0:
      GatewayClient$dispatch($this, payload);
      break;
    default:
      break;
  }
  return Unit$instance;
}
function GatewayClient$dispatch($this, payload) {
  var tmp0_elvis_lhs = payload.slr_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit$instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var type = tmp;
  if (type === 'READY') {
    var tmp2 = payload.qlr_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayClient.decodeData' call
      if (tmp2 == null) {
        tmp$ret$0 = null;
        break $l$block;
      }
      var tmp_0;
      try {
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call
        var this_0 = InternalUtility$getInstance().ulp_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_1 = this_0.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_2 = serializer(this_1, createKType(getKClass(ReadyData), arrayOf([]), false));
        var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
        tmp_0 = this_0.d1p(tmp$ret$2, tmp2);
      } catch ($p) {
        var tmp_1;
        if ($p instanceof Exception) {
          var e = $p;
          tmp_1 = null;
        } else {
          throw $p;
        }
        tmp_0 = tmp_1;
      }
      tmp$ret$0 = tmp_0;
    }
    var ready = tmp$ret$0;
    if (!(ready == null)) {
      $this.nlu_1 = ready.sessionId;
      $this.olu_1 = ready.resumeGatewayUrl;
      $this.jlu_1 = true;
      $this.tlu_1 = 1000n;
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = $this.hlu_1.z3();
      while (_iterator__ex2g4s.a4()) {
        var element = _iterator__ex2g4s.b4();
        element.onReady(ready);
      }
    }
    return Unit$instance;
  }
  if (type === 'RESUMED') {
    $this.jlu_1 = true;
    $this.tlu_1 = 1000n;
    return Unit$instance;
  }
  var event = GatewayEventSerializer$instance.xlu(type, payload.qlr_1);
  if (event instanceof ReadyEvent) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = $this.hlu_1.z3();
    while (_iterator__ex2g4s_0.a4()) {
      var element_0 = _iterator__ex2g4s_0.b4();
      element_0.onReady(event.hlt_1);
    }
  } else {
    if (event instanceof MessageCreateEvent) {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_1 = $this.hlu_1.z3();
      while (_iterator__ex2g4s_1.a4()) {
        var element_1 = _iterator__ex2g4s_1.b4();
        element_1.onMessageCreate(event.jlt_1);
      }
    } else {
      if (event instanceof MessageUpdateEvent) {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_2 = $this.hlu_1.z3();
        while (_iterator__ex2g4s_2.a4()) {
          var element_2 = _iterator__ex2g4s_2.b4();
          element_2.onMessageUpdate(event.llt_1);
        }
      } else {
        if (event instanceof MessageDeleteGatewayEvent) {
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s_3 = $this.hlu_1.z3();
          while (_iterator__ex2g4s_3.a4()) {
            var element_3 = _iterator__ex2g4s_3.b4();
            element_3.onMessageDelete(event.nlt_1);
          }
        } else {
          if (event instanceof GuildCreateEvent) {
            // Inline function 'kotlin.collections.forEach' call
            var _iterator__ex2g4s_4 = $this.hlu_1.z3();
            while (_iterator__ex2g4s_4.a4()) {
              var element_4 = _iterator__ex2g4s_4.b4();
              element_4.onGuildCreate(event.plt_1);
            }
          } else {
            if (event instanceof PresenceUpdateGatewayEvent) {
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_5 = $this.hlu_1.z3();
              while (_iterator__ex2g4s_5.a4()) {
                var element_5 = _iterator__ex2g4s_5.b4();
                element_5.onPresenceUpdate(event.rlt_1);
              }
            } else {
              if (event instanceof UnknownEvent) {
                // Inline function 'kotlin.collections.forEach' call
                var _iterator__ex2g4s_6 = $this.hlu_1.z3();
                while (_iterator__ex2g4s_6.a4()) {
                  var element_6 = _iterator__ex2g4s_6.b4();
                  element_6.onUnknownEvent(event.tlt_1, event.ult_1);
                }
              }
            }
          }
        }
      }
    }
  }
}
function GatewayClient$startHeartbeat($this) {
  var tmp0_safe_receiver = $this.qlu_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.v29();
  }
  $this.plu_1 = true;
  var tmp = $this.ulu_1;
  $this.qlu_1 = launch(tmp, VOID, VOID, GatewayClient$GatewayClient$startHeartbeat$slambda($this));
}
function *GatewayClient$sendHeartbeat($this, $completion) {
  var tmp0_safe_receiver = $this.mlu_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = JsonPrimitive_0(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp;
  var seq = tmp1_elvis_lhs == null ? JsonNull$getInstance() : tmp1_elvis_lhs;
  // Inline function 'kotlinx.serialization.json.buildJsonObject' call
  var builder = new JsonObjectBuilder();
  builder.m1s('op', JsonPrimitive_0(1));
  builder.m1s('d', seq);
  var json = builder.p1q();
  var tmp2_safe_receiver = $this.ilu_1;
  if (tmp2_safe_receiver == null)
    null;
  else
    yield* tmp2_safe_receiver.d5a(json.toString(), $completion);
  return Unit$instance;
}
function *GatewayClient$sendIdentify($this, $completion) {
  var identify = new IdentifyPayload($this.flu_1);
  // Inline function 'kotlinx.serialization.json.buildJsonObject' call
  var builder = new JsonObjectBuilder();
  builder.m1s('op', JsonPrimitive_0(2));
  // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
  var this_0 = InternalUtility$getInstance().ulp_1;
  // Inline function 'kotlinx.serialization.serializer' call
  var this_1 = this_0.p10();
  // Inline function 'kotlinx.serialization.internal.cast' call
  var this_2 = serializer(this_1, createKType(getKClass(IdentifyPayload), arrayOf([]), false));
  var tmp$ret$3 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
  var tmp$ret$2 = this_0.c1p(tmp$ret$3, identify);
  builder.m1s('d', tmp$ret$2);
  var json = builder.p1q();
  var tmp0_safe_receiver = $this.ilu_1;
  if (tmp0_safe_receiver == null)
    null;
  else
    yield* tmp0_safe_receiver.d5a(json.toString(), $completion);
  return Unit$instance;
}
function *GatewayClient$sendResume($this, $completion) {
  var resume = new ResumePayload($this.flu_1, ensureNotNull($this.nlu_1), ensureNotNull($this.mlu_1));
  // Inline function 'kotlinx.serialization.json.buildJsonObject' call
  var builder = new JsonObjectBuilder();
  builder.m1s('op', JsonPrimitive_0(6));
  // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
  var this_0 = InternalUtility$getInstance().ulp_1;
  // Inline function 'kotlinx.serialization.serializer' call
  var this_1 = this_0.p10();
  // Inline function 'kotlinx.serialization.internal.cast' call
  var this_2 = serializer(this_1, createKType(getKClass(ResumePayload), arrayOf([]), false));
  var tmp$ret$3 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
  var tmp$ret$2 = this_0.c1p(tmp$ret$3, resume);
  builder.m1s('d', tmp$ret$2);
  var json = builder.p1q();
  var tmp0_safe_receiver = $this.ilu_1;
  if (tmp0_safe_receiver == null)
    null;
  else
    yield* tmp0_safe_receiver.d5a(json.toString(), $completion);
  return Unit$instance;
}
function GatewayClient$closeSocketForReconnect($this) {
  $this.jlu_1 = false;
  var tmp0_safe_receiver = $this.qlu_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.v29();
  }
  try {
    var tmp1_safe_receiver = $this.ilu_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      tmp1_safe_receiver.a9();
    }
  } catch ($p) {
    if ($p instanceof Exception) {
      var e = $p;
    } else {
      throw $p;
    }
  }
}
function GatewayClient$scheduleReconnect($this, resume) {
  if ($this.klu_1)
    return Unit$instance;
  var tmp0_safe_receiver = $this.rlu_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.v29();
  }
  var tmp = $this.ulu_1;
  $this.rlu_1 = launch(tmp, VOID, VOID, GatewayClient$GatewayClient$scheduleReconnect$slambda($this, resume));
}
function GatewayClient$dispatchError($this, e) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = $this.hlu_1.z3();
  while (_iterator__ex2g4s.a4()) {
    var element = _iterator__ex2g4s.b4();
    element.onError(e);
  }
}
function GatewayClient$GatewayClient$start$slambda(this$0) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    var _iterator__ex2g4s = this$0.vlu_1.z3();
    while (yield* _iterator__ex2g4s.u2n($completion)) {
      var raw = _iterator__ex2g4s.b4();
      try {
        yield* /*#__NOINLINE__*/GatewayClient$handleFrame(this$0, raw, $completion);
      } catch ($p) {
        if ($p instanceof Exception) {
          var e = $p;
          GatewayClient$dispatchError(this$0, e);
        } else {
          throw $p;
        }
      }
    }
    return Unit$instance;
  }), 1);
}
function GatewayClient$GatewayClient$openWebSocket$slambda(this$0) {
  return constructCallableReference((message, $completion) => orPromise($completion, function *($completion) {
    this$0.vlu_1.j2o(message);
    return Unit$instance;
  }), 1);
}
function GatewayClient$GatewayClient$openWebSocket$lambda(this$0, $resume) {
  return (it) => {
    this$0.wlu_1 = $resume;
    return Unit$instance;
  };
}
function GatewayClient$GatewayClient$openWebSocket$lambda_0(this$0) {
  return (it) => {
    this$0.jlu_1 = false;
    var tmp0_safe_receiver = this$0.qlu_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.v29();
    }
    if (!this$0.klu_1) {
      GatewayClient$scheduleReconnect(this$0, !(this$0.nlu_1 == null));
    } else {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = this$0.hlu_1.z3();
      while (_iterator__ex2g4s.a4()) {
        var element = _iterator__ex2g4s.b4();
        element.onClose();
      }
    }
    return Unit$instance;
  };
}
function GatewayClient$GatewayClient$openWebSocket$lambda_1(this$0) {
  return (error) => {
    GatewayClient$dispatchError(this$0, error);
    return Unit$instance;
  };
}
function GatewayClient$GatewayClient$openWebSocket$slambda_0($ws, this$0) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    try {
      yield* $ws.c5a($completion);
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
        GatewayClient$dispatchError(this$0, e);
        if (!this$0.klu_1) {
          GatewayClient$scheduleReconnect(this$0, !(this$0.nlu_1 == null));
        }
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }), 1);
}
function GatewayClient$GatewayClient$startHeartbeat$slambda(this$0) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    var tmp0 = this$0.llu_1;
    // Inline function 'kotlin.Long.times' call
    var other = Random$Default$getInstance().ms();
    var tmp$ret$0 = toNumber(tmp0) * other;
    yield* delay(numberToLong(tmp$ret$0), $completion);
    $l$loop: while (get_isActive($this$launch)) {
      if (!this$0.plu_1) {
        GatewayClient$closeSocketForReconnect(this$0);
        GatewayClient$scheduleReconnect(this$0, true);
        break $l$loop;
      }
      this$0.plu_1 = false;
      yield* /*#__NOINLINE__*/GatewayClient$sendHeartbeat(this$0, $completion);
      yield* delay(this$0.llu_1, $completion);
    }
    return Unit$instance;
  }), 1);
}
function GatewayClient$GatewayClient$scheduleReconnect$slambda(this$0, $resume) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    yield* delay(this$0.tlu_1, $completion);
    var tmp = this$0;
    // Inline function 'kotlin.Long.times' call
    var this_0 = this$0.tlu_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var a = multiply(this_0, fromInt(2));
    tmp.tlu_1 = a <= 30000n ? a : 30000n;
    if (this$0.klu_1) {
      return Unit$instance;
    }
    yield* /*#__NOINLINE__*/GatewayClient$connect(this$0, $resume, $completion);
    return Unit$instance;
  }), 1);
}
var GatewayEventSerializer$instance;
//region block: post-declaration
initMetadataForCompanion(GatewayPayload$Companion);
protoOf(GatewayPayload$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(GatewayPayload$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(GatewayPayload, 'GatewayPayload', GatewayPayload, VOID, VOID, VOID, VOID, {0: GatewayPayload$$serializer$getInstance});
initMetadataForCompanion(HelloData$Companion);
protoOf(HelloData$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(HelloData$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(HelloData, 'HelloData', HelloData, VOID, VOID, VOID, VOID, {0: HelloData$$serializer$getInstance});
initMetadataForCompanion(IdentifyPayload$Companion);
protoOf(IdentifyPayload$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(IdentifyPayload$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(IdentifyPayload, 'IdentifyPayload', VOID, VOID, VOID, VOID, VOID, {0: IdentifyPayload$$serializer$getInstance});
initMetadataForCompanion(IdentifyProperties$Companion);
protoOf(IdentifyProperties$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(IdentifyProperties$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(IdentifyProperties, 'IdentifyProperties', IdentifyProperties, VOID, VOID, VOID, VOID, {0: IdentifyProperties$$serializer$getInstance});
initMetadataForCompanion(PresenceData$Companion);
protoOf(PresenceData$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(PresenceData$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(PresenceData, 'PresenceData', PresenceData, VOID, VOID, VOID, VOID, {0: PresenceData$$serializer$getInstance});
initMetadataForCompanion(ReadyData$Companion);
protoOf(ReadyData$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(ReadyData$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(ReadyData, 'ReadyData', ReadyData, VOID, VOID, VOID, VOID, {0: ReadyData$$serializer$getInstance});
initMetadataForCompanion(ResumePayload$Companion);
protoOf(ResumePayload$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(ResumePayload$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(ResumePayload, 'ResumePayload', VOID, VOID, VOID, VOID, VOID, {0: ResumePayload$$serializer$getInstance});
initMetadataForClass(ReadyEvent, 'ReadyEvent');
initMetadataForClass(MessageCreateEvent, 'MessageCreateEvent');
initMetadataForClass(MessageUpdateEvent, 'MessageUpdateEvent');
initMetadataForClass(MessageDeleteGatewayEvent, 'MessageDeleteGatewayEvent');
initMetadataForClass(GuildCreateEvent, 'GuildCreateEvent');
initMetadataForClass(PresenceUpdateGatewayEvent, 'PresenceUpdateGatewayEvent');
initMetadataForClass(UnknownEvent, 'UnknownEvent');
initMetadataForCompanion(MessageDeleteEvent$Companion);
protoOf(MessageDeleteEvent$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(MessageDeleteEvent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(MessageDeleteEvent, 'MessageDeleteEvent', MessageDeleteEvent, VOID, VOID, VOID, VOID, {0: MessageDeleteEvent$$serializer$getInstance});
initMetadataForCompanion(PresenceUpdateEvent$Companion);
protoOf(PresenceUpdateEvent$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(PresenceUpdateEvent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(PresenceUpdateEvent, 'PresenceUpdateEvent', PresenceUpdateEvent, VOID, VOID, VOID, VOID, {0: PresenceUpdateEvent$$serializer$getInstance});
initMetadataForInterface(DiscordStream, 'DiscordStream', VOID, VOID, VOID, [0, 1]);
initMetadataForObject(DiscordStreamFactory, 'DiscordStreamFactory');
initMetadataForInterface(DiscordStreamListener, 'DiscordStreamListener');
initMetadataForCompanion(GatewayClient$Companion);
initMetadataForClass(GatewayClient, 'GatewayClient', VOID, VOID, [DiscordStream], [0, 1]);
initMetadataForObject(GatewayEventSerializer, 'GatewayEventSerializer');
//endregion
//region block: init
GatewayPayload$Companion$instance = new GatewayPayload$Companion();
HelloData$Companion$instance = new HelloData$Companion();
IdentifyPayload$Companion$instance = new IdentifyPayload$Companion();
IdentifyProperties$Companion$instance = new IdentifyProperties$Companion();
PresenceData$static_init_state = 1;
ReadyData$Companion$instance = new ReadyData$Companion();
ResumePayload$Companion$instance = new ResumePayload$Companion();
MessageDeleteEvent$Companion$instance = new MessageDeleteEvent$Companion();
PresenceUpdateEvent$Companion$instance = new PresenceUpdateEvent$Companion();
DiscordStreamFactory$instance = new DiscordStreamFactory();
GatewayClient$Companion$instance = new GatewayClient$Companion();
GatewayClient$static_init_state = 1;
GatewayEventSerializer$instance = new GatewayEventSerializer();
//endregion
//region block: exports
DiscordStreamFactory.getInstance = DiscordStreamFactory$getInstance;
var DefaultImpls = DiscordStreamListener.DefaultImpls || (DiscordStreamListener.DefaultImpls = {});
DefaultImpls.onReady = DiscordStreamListener$onReady;
DefaultImpls.onMessageCreate = DiscordStreamListener$onMessageCreate;
DefaultImpls.onMessageUpdate = DiscordStreamListener$onMessageUpdate;
DefaultImpls.onMessageDelete = DiscordStreamListener$onMessageDelete;
DefaultImpls.onGuildCreate = DiscordStreamListener$onGuildCreate;
DefaultImpls.onPresenceUpdate = DiscordStreamListener$onPresenceUpdate;
DefaultImpls.onUnknownEvent = DiscordStreamListener$onUnknownEvent;
DefaultImpls.onOpen = DiscordStreamListener$onOpen;
DefaultImpls.onClose = DiscordStreamListener$onClose;
DefaultImpls.onError = DiscordStreamListener$onError;
export {
  ReadyData as ReadyData,
  MessageDeleteEvent as MessageDeleteEvent,
  PresenceUpdateEvent as PresenceUpdateEvent,
  DiscordStream as DiscordStream,
  DiscordStreamFactory as DiscordStreamFactory,
  DiscordStreamListener as DiscordStreamListener,
};
export {
  DiscordStreamFactory$instance as DiscordStreamFactory$instance3epwc3nvdimf2,
  DiscordStream$start$virtualSuspendBridge as DiscordStream$start$virtualSuspendBridge3cysm2f6s9zrd,
  onGuildCreate as onGuildCreate2agim3jta719d,
  onPresenceUpdate as onPresenceUpdate2oawvv64c70ck,
  onReady as onReady2foukhp3y1p9x,
  onUnknownEvent as onUnknownEvent3tjmjxhxdg9a0,
  DiscordStreamListener as DiscordStreamListener170eqfdcih9sr,
};
//endregion

//# sourceMappingURL=kdiscord-stream.mjs.map
