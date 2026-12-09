import {
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  VOID3gxj6tk5isa35 as VOID,
  getStringHashCode26igk1bx568vk as getStringHashCode,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  listOf1jh22dvmctj1r as listOf,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  emptyList1g2z5xcrvp2zy as emptyList,
  toString1pkumu07cwy4m as toString,
  toString30pk9tzaqopn as toString_0,
  hashCodeq5arwsb9dgti as hashCode,
  getBigIntHashCode294hi5bdhtj6e as getBigIntHashCode,
  getBooleanHashCode1bbj3u6b3v0a7 as getBooleanHashCode,
  equals2au1ep9vhcato as equals,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  protoOf180f3jzyo7rfj as protoOf,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  isInterface3d6p8outrmvmk as isInterface,
  Exceptiondt2hlxn7j7vw as Exception,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  createThis2j2avj17cvnv2 as createThis,
  toHexString5bhtjxqec7ow as toHexString,
  ArrayList3it5z8td81qkl as ArrayList,
  charSequenceLength3278n89t01tmv as charSequenceLength,
  charSequenceGet1vxk1y5n17t1z as charSequenceGet,
  Char19o2r8palgjof as Char,
  to2cs3ny02qtbcb as to,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  until1jbpn0z3f8lbg as until,
  substring2pnd9wgs9hwtx as substring,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  split2bvyvnrlcifjv as split,
  take3onnpy6q7ctcz as take,
  copyToArray2j022khrow2yi as copyToArray,
  println2shhhgwwt4c61 as println,
  printStackTrace18lnx7a39cni as printStackTrace,
  promisify1z0ncraq1ipzh as promisify,
  await3n7kedgocftsv as await_0,
  LazyThreadSafetyMode$PUBLICATION$getInstance23f213579at67 as LazyThreadSafetyMode$PUBLICATION$getInstance,
  lazy1261dae0bgscp as lazy,
  Random$Default$getInstancee1f46otjvolq as Random$Default$getInstance,
  random234odtwlu7lq2 as random,
} from './kotlin-kotlin-stdlib.mjs';
import {
  ATProtocolConfig30bbb1gj7trou as ATProtocolConfig,
  Service$BSKY_NETWORK$getInstanceezz65pj0es88 as Service$BSKY_NETWORK$getInstance,
  BlueskyConfig1k1or0gufya7z as BlueskyConfig,
  toMappedJsondipekar19jef as toMappedJson,
  addParam376b888wfin4l as addParam,
  MapRequest2vm46zr2igv5e as MapRequest,
  InternalUtility$getInstance1nt88yyqoq3mo as InternalUtility$getInstance,
  RecordPolymorphicSerializer$getInstancei498y7dfzov7 as RecordPolymorphicSerializer$getInstance,
  RepoGetRecordRequest12sssrl1p80cm as RepoGetRecordRequest,
  BlueskyImpl3faw3fgd6w8tl as BlueskyImpl,
  ATProtocolImpl2hdun0rm126ks as ATProtocolImpl,
} from './kbsky-core.mjs';
import {
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
  PluginGeneratedSerialDescriptorqdzeg5asqhfg as PluginGeneratedSerialDescriptor,
  UnknownFieldExceptiona60e3a6v1xqo as UnknownFieldException,
  BooleanSerializer$getInstance22aja3hu17sxf as BooleanSerializer$getInstance,
  StringSerializer$getInstance1p9zda6r6kb23 as StringSerializer$getInstance,
  LongSerializer$getInstancepwtz4tlewrfw as LongSerializer$getInstance,
  typeParametersSerializers2likxjr48tr7y as typeParametersSerializers,
  GeneratedSerializer1f7t7hssdd2ws as GeneratedSerializer,
  throwMissingFieldException2cmke0v3ynf14 as throwMissingFieldException,
  SerializableWithd2dap36updxd as SerializableWith,
  get_nullable197rfua9r7fsz as get_nullable,
  decodeFromHexStringteg6eww8pz9e as decodeFromHexString,
  ArrayListSerializer7k5wnrulb3y6 as ArrayListSerializer,
  IntSerializer$getInstance3jyhns9ue706g as IntSerializer$getInstance,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import { WebsocketRequest38pjwt1m63ieg as WebsocketRequest } from './khttpclient.mjs';
import { Cbor2f4m7hu7pld6l as Cbor } from './kotlinx-serialization-kotlinx-serialization-cbor.mjs';
import {
  URLBuilder2mz8zkz4u9ray as URLBuilder,
  URLProtocol$Companion$getInstanceudl2ftapa8hy as URLProtocol$Companion$getInstance,
  path4k5mr8826y5 as path,
  Urlowwyg1lanrqp as Url,
} from './ktor-ktor-http.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class ATProtocolStream {}
class ATProtocolStreamConfig extends ATProtocolConfig {
  constructor(firehoseUri) {
    firehoseUri = firehoseUri === VOID ? Service$BSKY_NETWORK$getInstance().i5r_1 : firehoseUri;
    super();
    this.firehoseUri = firehoseUri;
  }
  q91(_set____db54di) {
    this.firehoseUri = _set____db54di;
  }
  r91() {
    return this.firehoseUri;
  }
  in() {
    return this.firehoseUri;
  }
  o75(firehoseUri) {
    return new ATProtocolStreamConfig(firehoseUri);
  }
  copy(firehoseUri, $super) {
    firehoseUri = firehoseUri === VOID ? this.firehoseUri : firehoseUri;
    return $super === VOID ? this.o75(firehoseUri) : $super.o75.call(this, firehoseUri);
  }
  toString() {
    return 'ATProtocolStreamConfig(' + 'firehoseUri=' + this.firehoseUri + ')';
  }
  hashCode() {
    return getStringHashCode(this.firehoseUri);
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof ATProtocolStreamConfig))
      return false;
    if (!(this.firehoseUri === other.firehoseUri))
      return false;
    return true;
  }
}
class ATProtocolStreamFactory {
  instanceFromUri(pdsUri, firehoseUri) {
    // Inline function 'kotlin.also' call
    var this_0 = new ATProtocolStreamConfig();
    this_0.pdsUri = pdsUri;
    this_0.firehoseUri = firehoseUri;
    return new ATProtocolStreamImpl(this_0);
  }
  s91(config) {
    return new ATProtocolStreamImpl(config);
  }
  instanceFromConfig(config, $super) {
    config = config === VOID ? new ATProtocolStreamConfig() : config;
    return $super === VOID ? this.s91(config) : $super.s91.call(this, config);
  }
}
class BlueskyStreamConfig$Companion {
  constructor() {
    BlueskyStreamConfig$Companion$instance = this;
    this.t91_1 = listOf(['jetstream1.us-east.bsky.network', 'jetstream2.us-east.bsky.network', 'jetstream1.us-west.bsky.network', 'jetstream2.us-west.bsky.network']);
  }
}
class BlueskyStreamConfig extends BlueskyConfig {
  constructor(jetStreamHost) {
    BlueskyStreamConfig$Companion$getInstance();
    jetStreamHost = jetStreamHost === VOID ? null : jetStreamHost;
    BlueskyStreamConfig$static_init();
    super();
    this.u91_1 = jetStreamHost;
  }
  toString() {
    return 'BlueskyStreamConfig(' + 'jetStreamHost=' + this.u91_1 + ')';
  }
  hashCode() {
    return this.u91_1 == null ? 0 : getStringHashCode(this.u91_1);
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof BlueskyStreamConfig))
      return false;
    if (!(this.u91_1 == other.u91_1))
      return false;
    return true;
  }
}
class BlueskyStreamFactory {
  v91(config) {
    return new BlueskyStreamImpl(config);
  }
  w91(config, $super) {
    config = config === VOID ? new BlueskyStreamConfig() : config;
    return $super === VOID ? this.v91(config) : $super.v91.call(this, config);
  }
}
class SyncResource {}
class JetStreamSubscribeRequest {
  constructor(host, wantedCollections, wantedDids, maxMessageSizeBytes, cursor, requireHello) {
    host = host === VOID ? null : host;
    var tmp;
    if (wantedCollections === VOID) {
      // Inline function 'kotlin.collections.listOf' call
      tmp = emptyList();
    } else {
      tmp = wantedCollections;
    }
    wantedCollections = tmp;
    var tmp_0;
    if (wantedDids === VOID) {
      // Inline function 'kotlin.collections.listOf' call
      tmp_0 = emptyList();
    } else {
      tmp_0 = wantedDids;
    }
    wantedDids = tmp_0;
    maxMessageSizeBytes = maxMessageSizeBytes === VOID ? null : maxMessageSizeBytes;
    cursor = cursor === VOID ? null : cursor;
    requireHello = requireHello === VOID ? null : requireHello;
    this.x91_1 = host;
    this.y91_1 = wantedCollections;
    this.z91_1 = wantedDids;
    this.a92_1 = maxMessageSizeBytes;
    this.b92_1 = cursor;
    this.c92_1 = requireHello;
  }
  toString() {
    return 'JetStreamSubscribeRequest(' + 'host=' + this.x91_1 + ', ' + 'wantedCollections=' + toString(this.y91_1) + ', ' + 'wantedDids=' + toString(this.z91_1) + ', ' + 'maxMessageSizeBytes=' + toString_0(this.a92_1) + ', ' + 'cursor=' + toString_0(this.b92_1) + ', ' + 'requireHello=' + this.c92_1 + ')';
  }
  hashCode() {
    var result = this.x91_1 == null ? 0 : getStringHashCode(this.x91_1);
    result = imul(result, 31) + hashCode(this.y91_1) | 0;
    result = imul(result, 31) + hashCode(this.z91_1) | 0;
    result = imul(result, 31) + (this.a92_1 == null ? 0 : getBigIntHashCode(this.a92_1)) | 0;
    result = imul(result, 31) + (this.b92_1 == null ? 0 : getBigIntHashCode(this.b92_1)) | 0;
    result = imul(result, 31) + (this.c92_1 == null ? 0 : getBooleanHashCode(this.c92_1)) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof JetStreamSubscribeRequest))
      return false;
    if (!(this.x91_1 == other.x91_1))
      return false;
    if (!equals(this.y91_1, other.y91_1))
      return false;
    if (!equals(this.z91_1, other.z91_1))
      return false;
    if (!(this.a92_1 == other.a92_1))
      return false;
    if (!(this.b92_1 == other.b92_1))
      return false;
    if (!(this.c92_1 == other.c92_1))
      return false;
    return true;
  }
}
class SyncSubscribeReposRequest {
  constructor(cursor, filter) {
    cursor = cursor === VOID ? null : cursor;
    var tmp;
    if (filter === VOID) {
      // Inline function 'kotlin.collections.listOf' call
      tmp = emptyList();
    } else {
      tmp = filter;
    }
    filter = tmp;
    this.cursor = cursor;
    this.filter = filter;
  }
  g68(_set____db54di) {
    this.cursor = _set____db54di;
  }
  h68() {
    return this.cursor;
  }
  d92(_set____db54di) {
    this.filter = _set____db54di;
  }
  p6b() {
    return this.filter;
  }
  toMap() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    // Inline function 'kotlin.also' call
    var this_0 = LinkedHashMap.u7();
    this.addParam(this_0, 'cursor', this.cursor);
    return this_0;
  }
  in() {
    return this.cursor;
  }
  jn() {
    return this.filter;
  }
  e92(cursor, filter) {
    return new SyncSubscribeReposRequest(cursor, filter);
  }
  copy(cursor, filter, $super) {
    cursor = cursor === VOID ? this.cursor : cursor;
    filter = filter === VOID ? this.filter : filter;
    return $super === VOID ? this.e92(cursor, filter) : $super.e92.call(this, cursor, filter);
  }
  toString() {
    return 'SyncSubscribeReposRequest(' + 'cursor=' + this.cursor + ', ' + 'filter=' + toString(this.filter) + ')';
  }
  hashCode() {
    var result = this.cursor == null ? 0 : getStringHashCode(this.cursor);
    result = imul(result, 31) + hashCode(this.filter) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof SyncSubscribeReposRequest))
      return false;
    if (!(this.cursor == other.cursor))
      return false;
    if (!equals(this.filter, other.filter))
      return false;
    return true;
  }
}
class JetStreamClient {
  constructor(uri) {
    this.f92_1 = uri;
    this.g92_1 = new WebsocketRequest();
    this.h92_1 = false;
    this.i92_1 = null;
    this.j92_1 = null;
    this.k92_1 = null;
    this.l92_1 = null;
    this.g92_1.b5a(this.f92_1);
    this.g92_1.t59_1 = JetStreamClient$JetStreamClient$slambda(this);
    this.g92_1.s59_1 = JetStreamClient$JetStreamClient$slambda_0(this);
    this.g92_1.u59_1 = JetStreamClient$JetStreamClient$lambda(this);
    this.g92_1.v59_1 = JetStreamClient$JetStreamClient$lambda_0(this);
  }
  q92(callback) {
    // Inline function 'kotlin.also' call
    this.i92_1 = callback;
    return this;
  }
  r92(callback) {
    // Inline function 'kotlin.also' call
    this.j92_1 = callback;
    return this;
  }
  s92(callback) {
    // Inline function 'kotlin.also' call
    this.k92_1 = callback;
    return this;
  }
  t92(callback) {
    // Inline function 'kotlin.also' call
    this.l92_1 = callback;
    return this;
  }
  *h3a($completion) {
    yield* this.g92_1.c5a($completion);
    return Unit$instance;
  }
  a9() {
    this.g92_1.a9();
  }
}
class Account$Companion {}
class Account$$serializer {
  constructor() {
    Account$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.app.bsky.model.Account', this, 4);
    tmp0_serialDesc.q1c('active', true);
    tmp0_serialDesc.q1c('did', true);
    tmp0_serialDesc.q1c('sec', true);
    tmp0_serialDesc.q1c('time', true);
    this.u92_1 = tmp0_serialDesc;
  }
  v92(encoder, value) {
    var tmp0_desc = this.u92_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.w92_1 === true)) {
      tmp1_output.l16(tmp0_desc, 0, value.w92_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.x92_1 === '')) {
      tmp1_output.t16(tmp0_desc, 1, value.x92_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.y92_1 === 0n)) {
      tmp1_output.p16(tmp0_desc, 2, value.y92_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.z92_1 === '')) {
      tmp1_output.t16(tmp0_desc, 3, value.z92_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.v92(encoder, tmp instanceof Account ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.u92_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = false;
    var tmp5_local1 = null;
    var tmp6_local2 = 0n;
    var tmp7_local3 = null;
    var tmp8_input = decoder.e15(tmp0_desc);
    if (tmp8_input.t15()) {
      tmp4_local0 = tmp8_input.g15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.o15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.k15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.o15(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.g15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.o15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.k15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.o15(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp8_input.f15(tmp0_desc);
    return Account.a93(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  e10() {
    return this.u92_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [BooleanSerializer$getInstance(), StringSerializer$getInstance(), LongSerializer$getInstance(), StringSerializer$getInstance()];
  }
}
class Account {
  constructor(active, did, sec, time) {
    active = active === VOID ? true : active;
    did = did === VOID ? '' : did;
    sec = sec === VOID ? 0n : sec;
    time = time === VOID ? '' : time;
    this.w92_1 = active;
    this.x92_1 = did;
    this.y92_1 = sec;
    this.z92_1 = time;
  }
  toString() {
    return 'Account(' + 'active=' + this.w92_1 + ', ' + 'did=' + this.x92_1 + ', ' + 'sec=' + this.y92_1.toString() + ', ' + 'time=' + this.z92_1 + ')';
  }
  hashCode() {
    var result = getBooleanHashCode(this.w92_1);
    result = imul(result, 31) + getStringHashCode(this.x92_1) | 0;
    result = imul(result, 31) + getBigIntHashCode(this.y92_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.z92_1) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof Account))
      return false;
    if (!(this.w92_1 === other.w92_1))
      return false;
    if (!(this.x92_1 === other.x92_1))
      return false;
    if (!(this.y92_1 === other.y92_1))
      return false;
    if (!(this.z92_1 === other.z92_1))
      return false;
    return true;
  }
  static a93(seen0, active, did, sec, time, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Account$$serializer$getInstance().u92_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.w92_1 = true;
    else
      $this.w92_1 = active;
    if (0 === (seen0 & 2))
      $this.x92_1 = '';
    else
      $this.x92_1 = did;
    if (0 === (seen0 & 4))
      $this.y92_1 = 0n;
    else
      $this.y92_1 = sec;
    if (0 === (seen0 & 8))
      $this.z92_1 = '';
    else
      $this.z92_1 = time;
    return $this;
  }
}
class Commit$Companion {}
class Commit$$serializer {
  constructor() {
    Commit$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.app.bsky.model.Commit', this, 6);
    tmp0_serialDesc.q1c('rev', true);
    tmp0_serialDesc.q1c('operation', true);
    tmp0_serialDesc.q1c('collection', true);
    tmp0_serialDesc.q1c('rkey', true);
    tmp0_serialDesc.q1c('record', true);
    tmp0_serialDesc.q1c('cid', true);
    this.b93_1 = tmp0_serialDesc;
  }
  c93(encoder, value) {
    var tmp0_desc = this.b93_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.d93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 0, value.d93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.e93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 1, value.e93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.f93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 2, value.f93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.g93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 3, value.g93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 4) ? true : !(value.h93_1 == null)) {
      tmp1_output.w16(tmp0_desc, 4, RecordPolymorphicSerializer$getInstance(), value.h93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 5) ? true : !(value.i93_1 == null)) {
      tmp1_output.w16(tmp0_desc, 5, StringSerializer$getInstance(), value.i93_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.c93(encoder, tmp instanceof Commit ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.b93_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_input = decoder.e15(tmp0_desc);
    if (tmp10_input.t15()) {
      tmp4_local0 = tmp10_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.o15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.o15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.o15(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.s15(tmp0_desc, 4, RecordPolymorphicSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.s15(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.o15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.o15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.o15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.o15(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.s15(tmp0_desc, 4, RecordPolymorphicSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.s15(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp10_input.f15(tmp0_desc);
    return Commit.j93(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  }
  e10() {
    return this.b93_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), StringSerializer$getInstance(), StringSerializer$getInstance(), get_nullable(RecordPolymorphicSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class Commit {
  constructor(rev, operation, collection, rkey, record, cid) {
    rev = rev === VOID ? '' : rev;
    operation = operation === VOID ? '' : operation;
    collection = collection === VOID ? '' : collection;
    rkey = rkey === VOID ? '' : rkey;
    record = record === VOID ? null : record;
    cid = cid === VOID ? null : cid;
    this.d93_1 = rev;
    this.e93_1 = operation;
    this.f93_1 = collection;
    this.g93_1 = rkey;
    this.h93_1 = record;
    this.i93_1 = cid;
  }
  toString() {
    return 'Commit(' + 'rev=' + this.d93_1 + ', ' + 'operation=' + this.e93_1 + ', ' + 'collection=' + this.f93_1 + ', ' + 'rkey=' + this.g93_1 + ', ' + 'record=' + toString_0(this.h93_1) + ', ' + 'cid=' + this.i93_1 + ')';
  }
  hashCode() {
    var result = getStringHashCode(this.d93_1);
    result = imul(result, 31) + getStringHashCode(this.e93_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.f93_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.g93_1) | 0;
    result = imul(result, 31) + (this.h93_1 == null ? 0 : hashCode(this.h93_1)) | 0;
    result = imul(result, 31) + (this.i93_1 == null ? 0 : getStringHashCode(this.i93_1)) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof Commit))
      return false;
    if (!(this.d93_1 === other.d93_1))
      return false;
    if (!(this.e93_1 === other.e93_1))
      return false;
    if (!(this.f93_1 === other.f93_1))
      return false;
    if (!(this.g93_1 === other.g93_1))
      return false;
    if (!equals(this.h93_1, other.h93_1))
      return false;
    if (!(this.i93_1 == other.i93_1))
      return false;
    return true;
  }
  static j93(seen0, rev, operation, collection, rkey, record, cid, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Commit$$serializer$getInstance().b93_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.d93_1 = '';
    else
      $this.d93_1 = rev;
    if (0 === (seen0 & 2))
      $this.e93_1 = '';
    else
      $this.e93_1 = operation;
    if (0 === (seen0 & 4))
      $this.f93_1 = '';
    else
      $this.f93_1 = collection;
    if (0 === (seen0 & 8))
      $this.g93_1 = '';
    else
      $this.g93_1 = rkey;
    if (0 === (seen0 & 16))
      $this.h93_1 = null;
    else
      $this.h93_1 = record;
    if (0 === (seen0 & 32))
      $this.i93_1 = null;
    else
      $this.i93_1 = cid;
    return $this;
  }
}
class Event$Companion {}
class Event$$serializer {
  constructor() {
    Event$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.app.bsky.model.Event', this, 6);
    tmp0_serialDesc.q1c('did', true);
    tmp0_serialDesc.q1c('time_us', true);
    tmp0_serialDesc.q1c('kind', true);
    tmp0_serialDesc.q1c('commit', true);
    tmp0_serialDesc.q1c('identity', true);
    tmp0_serialDesc.q1c('account', true);
    this.k93_1 = tmp0_serialDesc;
  }
  l93(encoder, value) {
    var tmp0_desc = this.k93_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.m93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 0, value.m93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.n93_1 === 0n)) {
      tmp1_output.p16(tmp0_desc, 1, value.n93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.o93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 2, value.o93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.p93_1 == null)) {
      tmp1_output.w16(tmp0_desc, 3, Commit$$serializer$getInstance(), value.p93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 4) ? true : !(value.q93_1 == null)) {
      tmp1_output.w16(tmp0_desc, 4, Identity$$serializer$getInstance(), value.q93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 5) ? true : !(value.r93_1 == null)) {
      tmp1_output.w16(tmp0_desc, 5, Account$$serializer$getInstance(), value.r93_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.l93(encoder, tmp instanceof Event ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.k93_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = 0n;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_input = decoder.e15(tmp0_desc);
    if (tmp10_input.t15()) {
      tmp4_local0 = tmp10_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.k15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.o15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.s15(tmp0_desc, 3, Commit$$serializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.s15(tmp0_desc, 4, Identity$$serializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.s15(tmp0_desc, 5, Account$$serializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.o15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.k15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.o15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.s15(tmp0_desc, 3, Commit$$serializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.s15(tmp0_desc, 4, Identity$$serializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.s15(tmp0_desc, 5, Account$$serializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp10_input.f15(tmp0_desc);
    return Event.s93(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  }
  e10() {
    return this.k93_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), LongSerializer$getInstance(), StringSerializer$getInstance(), get_nullable(Commit$$serializer$getInstance()), get_nullable(Identity$$serializer$getInstance()), get_nullable(Account$$serializer$getInstance())];
  }
}
class Event {
  constructor(did, timeUs, kind, commit, identity, account) {
    did = did === VOID ? '' : did;
    timeUs = timeUs === VOID ? 0n : timeUs;
    kind = kind === VOID ? '' : kind;
    commit = commit === VOID ? null : commit;
    identity = identity === VOID ? null : identity;
    account = account === VOID ? null : account;
    this.m93_1 = did;
    this.n93_1 = timeUs;
    this.o93_1 = kind;
    this.p93_1 = commit;
    this.q93_1 = identity;
    this.r93_1 = account;
  }
  toString() {
    return 'Event(' + 'did=' + this.m93_1 + ', ' + 'timeUs=' + this.n93_1.toString() + ', ' + 'kind=' + this.o93_1 + ', ' + 'commit=' + toString_0(this.p93_1) + ', ' + 'identity=' + toString_0(this.q93_1) + ', ' + 'account=' + toString_0(this.r93_1) + ')';
  }
  hashCode() {
    var result = getStringHashCode(this.m93_1);
    result = imul(result, 31) + getBigIntHashCode(this.n93_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.o93_1) | 0;
    result = imul(result, 31) + (this.p93_1 == null ? 0 : this.p93_1.hashCode()) | 0;
    result = imul(result, 31) + (this.q93_1 == null ? 0 : this.q93_1.hashCode()) | 0;
    result = imul(result, 31) + (this.r93_1 == null ? 0 : this.r93_1.hashCode()) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof Event))
      return false;
    if (!(this.m93_1 === other.m93_1))
      return false;
    if (!(this.n93_1 === other.n93_1))
      return false;
    if (!(this.o93_1 === other.o93_1))
      return false;
    if (!equals(this.p93_1, other.p93_1))
      return false;
    if (!equals(this.q93_1, other.q93_1))
      return false;
    if (!equals(this.r93_1, other.r93_1))
      return false;
    return true;
  }
  static s93(seen0, did, timeUs, kind, commit, identity, account, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Event$$serializer$getInstance().k93_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.m93_1 = '';
    else
      $this.m93_1 = did;
    if (0 === (seen0 & 2))
      $this.n93_1 = 0n;
    else
      $this.n93_1 = timeUs;
    if (0 === (seen0 & 4))
      $this.o93_1 = '';
    else
      $this.o93_1 = kind;
    if (0 === (seen0 & 8))
      $this.p93_1 = null;
    else
      $this.p93_1 = commit;
    if (0 === (seen0 & 16))
      $this.q93_1 = null;
    else
      $this.q93_1 = identity;
    if (0 === (seen0 & 32))
      $this.r93_1 = null;
    else
      $this.r93_1 = account;
    return $this;
  }
}
class Identity$Companion {}
class Identity$$serializer {
  constructor() {
    Identity$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.app.bsky.model.Identity', this, 4);
    tmp0_serialDesc.q1c('did', true);
    tmp0_serialDesc.q1c('handle', true);
    tmp0_serialDesc.q1c('sec', true);
    tmp0_serialDesc.q1c('time', true);
    this.t93_1 = tmp0_serialDesc;
  }
  u93(encoder, value) {
    var tmp0_desc = this.t93_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.v93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 0, value.v93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.w93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 1, value.w93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.x93_1 === 0n)) {
      tmp1_output.p16(tmp0_desc, 2, value.x93_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.y93_1 === '')) {
      tmp1_output.t16(tmp0_desc, 3, value.y93_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.u93(encoder, tmp instanceof Identity ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.t93_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = 0n;
    var tmp7_local3 = null;
    var tmp8_input = decoder.e15(tmp0_desc);
    if (tmp8_input.t15()) {
      tmp4_local0 = tmp8_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.o15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.k15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.o15(tmp0_desc, 3);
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
            tmp5_local1 = tmp8_input.o15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.k15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.o15(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp8_input.f15(tmp0_desc);
    return Identity.z93(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  e10() {
    return this.t93_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), LongSerializer$getInstance(), StringSerializer$getInstance()];
  }
}
class Identity {
  constructor(did, handle, sec, time) {
    did = did === VOID ? '' : did;
    handle = handle === VOID ? '' : handle;
    sec = sec === VOID ? 0n : sec;
    time = time === VOID ? '' : time;
    this.v93_1 = did;
    this.w93_1 = handle;
    this.x93_1 = sec;
    this.y93_1 = time;
  }
  toString() {
    return 'Identity(' + 'did=' + this.v93_1 + ', ' + 'handle=' + this.w93_1 + ', ' + 'sec=' + this.x93_1.toString() + ', ' + 'time=' + this.y93_1 + ')';
  }
  hashCode() {
    var result = getStringHashCode(this.v93_1);
    result = imul(result, 31) + getStringHashCode(this.w93_1) | 0;
    result = imul(result, 31) + getBigIntHashCode(this.x93_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.y93_1) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof Identity))
      return false;
    if (!(this.v93_1 === other.v93_1))
      return false;
    if (!(this.w93_1 === other.w93_1))
      return false;
    if (!(this.x93_1 === other.x93_1))
      return false;
    if (!(this.y93_1 === other.y93_1))
      return false;
    return true;
  }
  static z93(seen0, did, handle, sec, time, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Identity$$serializer$getInstance().t93_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.v93_1 = '';
    else
      $this.v93_1 = did;
    if (0 === (seen0 & 2))
      $this.w93_1 = '';
    else
      $this.w93_1 = handle;
    if (0 === (seen0 & 4))
      $this.x93_1 = 0n;
    else
      $this.x93_1 = sec;
    if (0 === (seen0 & 8))
      $this.y93_1 = '';
    else
      $this.y93_1 = time;
    return $this;
  }
}
class SyncStreamClient {
  constructor(atproto, uri, filter) {
    var tmp;
    if (filter === VOID) {
      // Inline function 'kotlin.collections.listOf' call
      tmp = emptyList();
    } else {
      tmp = filter;
    }
    filter = tmp;
    this.atproto = atproto;
    this.uri = uri;
    this.filter = filter;
    this.client = new WebsocketRequest();
    this.isOpen = false;
    this.g94_1 = null;
    this.h94_1 = null;
    this.i94_1 = null;
    this.j94_1 = null;
    this.client.b5a(this.uri);
    this.client.t59_1 = SyncStreamClient$SyncStreamClient$slambda(this);
    this.client.u59_1 = SyncStreamClient$SyncStreamClient$lambda(this);
    this.client.v59_1 = SyncStreamClient$SyncStreamClient$lambda_0(this);
  }
  r8q() {
    return this.atproto;
  }
  u3l() {
    return this.uri;
  }
  p6b() {
    return this.filter;
  }
  l94(_set____db54di) {
    this.client = _set____db54di;
  }
  m94() {
    return this.client;
  }
  n94(_set____db54di) {
    this.isOpen = _set____db54di;
  }
  o94() {
    return this.isOpen;
  }
  eventCallback(callback) {
    // Inline function 'kotlin.also' call
    this.g94_1 = callback;
    return this;
  }
  openedCallback(callback) {
    // Inline function 'kotlin.also' call
    this.h94_1 = callback;
    return this;
  }
  closedCallback(callback) {
    // Inline function 'kotlin.also' call
    this.i94_1 = callback;
    return this;
  }
  errorCallback(callback) {
    // Inline function 'kotlin.also' call
    this.j94_1 = callback;
    return this;
  }
  *h3a($completion) {
    yield* this.client.c5a($completion);
    return Unit$instance;
  }
  open() {
    return promisify(($completion) => this.h3a($completion));
  }
  *e3e($completion) {
    if (this.open === protoOf(SyncStreamClient).open)
      yield* this.h3a($completion);
    else
      yield* await_0(this.open(), $completion);
    return Unit$instance;
  }
  close() {
    this.client.a9();
  }
}
class StreamOp$Companion {}
class StreamOp$$serializer {
  constructor() {
    StreamOp$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.com.atproto.model.StreamOp', this, 2);
    tmp0_serialDesc.q1c('action', true);
    tmp0_serialDesc.q1c('path', true);
    this.p94_1 = tmp0_serialDesc;
  }
  q94(encoder, value) {
    var tmp0_desc = this.p94_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.e94_1 == null)) {
      tmp1_output.w16(tmp0_desc, 0, StringSerializer$getInstance(), value.e94_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.f94_1 == null)) {
      tmp1_output.w16(tmp0_desc, 1, StringSerializer$getInstance(), value.f94_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q94(encoder, tmp instanceof StreamOp ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.p94_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.e15(tmp0_desc);
    if (tmp6_input.t15()) {
      tmp4_local0 = tmp6_input.s15(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.s15(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp6_input.f15(tmp0_desc);
    return StreamOp.r94(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  }
  e10() {
    return this.p94_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class StreamOp {
  constructor(action, path) {
    action = action === VOID ? null : action;
    path = path === VOID ? null : path;
    this.e94_1 = action;
    this.f94_1 = path;
  }
  toString() {
    return 'StreamOp(' + 'action=' + this.e94_1 + ', ' + 'path=' + this.f94_1 + ')';
  }
  hashCode() {
    var result = this.e94_1 == null ? 0 : getStringHashCode(this.e94_1);
    result = imul(result, 31) + (this.f94_1 == null ? 0 : getStringHashCode(this.f94_1)) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof StreamOp))
      return false;
    if (!(this.e94_1 == other.e94_1))
      return false;
    if (!(this.f94_1 == other.f94_1))
      return false;
    return true;
  }
  static r94(seen0, action, path, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, StreamOp$$serializer$getInstance().p94_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.e94_1 = null;
    else
      $this.e94_1 = action;
    if (0 === (seen0 & 2))
      $this.f94_1 = null;
    else
      $this.f94_1 = path;
    return $this;
  }
}
class StreamRoot$Companion {
  constructor() {
    StreamRoot$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.s94_1 = [null, null, lazy(tmp, StreamRoot$Companion$StreamRoot$Companion$$childSerializers$_anonymous__c9y3te), null];
  }
}
class StreamRoot$$serializer {
  constructor() {
    StreamRoot$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.com.atproto.model.StreamRoot', this, 4);
    tmp0_serialDesc.q1c('op', true);
    tmp0_serialDesc.q1c('repo', true);
    tmp0_serialDesc.q1c('ops', true);
    tmp0_serialDesc.q1c('t', true);
    this.t94_1 = tmp0_serialDesc;
  }
  u94(encoder, value) {
    var tmp0_desc = this.t94_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    var tmp2_cached = StreamRoot$Companion$getInstance().s94_1;
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.a94_1 == null)) {
      tmp1_output.w16(tmp0_desc, 0, IntSerializer$getInstance(), value.a94_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.b94_1 == null)) {
      tmp1_output.w16(tmp0_desc, 1, StringSerializer$getInstance(), value.b94_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.c94_1 == null)) {
      tmp1_output.w16(tmp0_desc, 2, tmp2_cached[2].f5(), value.c94_1);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.d94_1 == null)) {
      tmp1_output.w16(tmp0_desc, 3, StringSerializer$getInstance(), value.d94_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.u94(encoder, tmp instanceof StreamRoot ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.t94_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.e15(tmp0_desc);
    var tmp9_cached = StreamRoot$Companion$getInstance().s94_1;
    if (tmp8_input.t15()) {
      tmp4_local0 = tmp8_input.s15(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.s15(tmp0_desc, 2, tmp9_cached[2].f5(), tmp6_local2);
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
            tmp5_local1 = tmp8_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.s15(tmp0_desc, 2, tmp9_cached[2].f5(), tmp6_local2);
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
    return StreamRoot.v94(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  e10() {
    return this.t94_1;
  }
  g1d() {
    var tmp0_cached = StreamRoot$Companion$getInstance().s94_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[2].f5()), get_nullable(StringSerializer$getInstance())];
  }
}
class StreamRoot {
  constructor(op, repo, ops, t) {
    StreamRoot$Companion$getInstance();
    op = op === VOID ? null : op;
    repo = repo === VOID ? null : repo;
    ops = ops === VOID ? null : ops;
    t = t === VOID ? null : t;
    StreamRoot$static_init();
    this.a94_1 = op;
    this.b94_1 = repo;
    this.c94_1 = ops;
    this.d94_1 = t;
  }
  toString() {
    return 'StreamRoot(' + 'op=' + this.a94_1 + ', ' + 'repo=' + this.b94_1 + ', ' + 'ops=' + toString_0(this.c94_1) + ', ' + 't=' + this.d94_1 + ')';
  }
  hashCode() {
    var result = this.a94_1 == null ? 0 : this.a94_1;
    result = imul(result, 31) + (this.b94_1 == null ? 0 : getStringHashCode(this.b94_1)) | 0;
    result = imul(result, 31) + (this.c94_1 == null ? 0 : hashCode(this.c94_1)) | 0;
    result = imul(result, 31) + (this.d94_1 == null ? 0 : getStringHashCode(this.d94_1)) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof StreamRoot))
      return false;
    if (!(this.a94_1 == other.a94_1))
      return false;
    if (!(this.b94_1 == other.b94_1))
      return false;
    if (!equals(this.c94_1, other.c94_1))
      return false;
    if (!(this.d94_1 == other.d94_1))
      return false;
    return true;
  }
  static v94(seen0, op, repo, ops, t, serializationConstructorMarker) {
    StreamRoot$Companion$getInstance();
    StreamRoot$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, StreamRoot$$serializer$getInstance().t94_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.a94_1 = null;
    else
      $this.a94_1 = op;
    if (0 === (seen0 & 2))
      $this.b94_1 = null;
    else
      $this.b94_1 = repo;
    if (0 === (seen0 & 4))
      $this.c94_1 = null;
    else
      $this.c94_1 = ops;
    if (0 === (seen0 & 8))
      $this.d94_1 = null;
    else
      $this.d94_1 = t;
    return $this;
  }
}
class BlueskyStreamImpl {
  constructor(config) {
    this.w94_1 = new BlueskyImpl(config);
    this.x94_1 = new JetStreamResourceImpl(this.w94_1, config);
  }
  y94() {
    return this.x94_1;
  }
}
class JetStreamResourceImpl {
  constructor(bluesky, config) {
    this.z94_1 = bluesky;
    this.a95_1 = config;
  }
  b95(request) {
    // Inline function 'kotlin.also' call
    var this_0 = new URLBuilder();
    this_0.m4d(URLProtocol$Companion$getInstance().q4d_1);
    var tmp0_elvis_lhs = request.x91_1;
    var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? this.a95_1.u91_1 : tmp0_elvis_lhs;
    var tmp;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.collections.random' call
      var this_1 = BlueskyStreamConfig$Companion$getInstance().t91_1;
      tmp = random(this_1, Random$Default$getInstance());
    } else {
      tmp = tmp1_elvis_lhs;
    }
    this_0.d4c_1 = tmp;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!request.y91_1.x3()) {
      var _iterator__ex2g4s = request.y91_1.z3();
      while (_iterator__ex2g4s.a4()) {
        var wantedCollection = _iterator__ex2g4s.b4();
        this_0.m4c_1.r3v('wantedCollections', wantedCollection);
      }
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!request.z91_1.x3()) {
      var _iterator__ex2g4s_0 = request.z91_1.z3();
      while (_iterator__ex2g4s_0.a4()) {
        var wantedDid = _iterator__ex2g4s_0.b4();
        this_0.m4c_1.r3v('wantedDids', wantedDid);
      }
    }
    var tmp2_safe_receiver = request.b92_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this_0.m4c_1.r3v('cursor', tmp2_safe_receiver.toString());
    }
    var tmp3_safe_receiver = request.a92_1;
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this_0.m4c_1.r3v('maxMessageSizeBytes', tmp3_safe_receiver.toString());
    }
    var tmp4_safe_receiver = request.c92_1;
    if (tmp4_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this_0.m4c_1.r3v('requireHello', tmp4_safe_receiver.toString());
    }
    path(this_0, ['subscribe']);
    var builder = this_0;
    return new JetStreamClient(builder.y4d());
  }
}
class ATProtocolStreamImpl {
  constructor(config) {
    this.c95_1 = new ATProtocolImpl(config);
    this.d95_1 = new SyncResourceImpl(this.c95_1, config);
  }
  sync() {
    return this.d95_1;
  }
}
class SyncResourceImpl {
  constructor(atproto, config) {
    this.e95_1 = atproto;
    this.f95_1 = config;
  }
  subscribeRepos(request) {
    var url = 'wss://' + Url(this.f95_1.firehoseUri).q4c_1 + '/xrpc/' + 'com.atproto.sync.subscribeRepos';
    return new SyncStreamClient(this.e95_1, url, request.filter);
  }
}
//endregion
var ATProtocolStreamFactory$instance;
function ATProtocolStreamFactory$getInstance() {
  return ATProtocolStreamFactory$instance;
}
var BlueskyStreamConfig$Companion$instance;
function BlueskyStreamConfig$Companion$getInstance() {
  BlueskyStreamConfig$static_init();
  return BlueskyStreamConfig$Companion$instance;
}
var BlueskyStreamConfig$static_init_state;
function BlueskyStreamConfig$static_init() {
  var state = BlueskyStreamConfig$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(BlueskyStreamConfig);
  }
  BlueskyStreamConfig$static_init_state = 0;
  try {
    if (BlueskyStreamConfig$Companion$instance === VOID)
      new BlueskyStreamConfig$Companion();
  } catch ($p) {
    var reason = $p;
    BlueskyStreamConfig$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var BlueskyStreamFactory$instance;
function JetStreamClient$onMessage($this, text) {
  try {
    var tmp0_safe_receiver = $this.i92_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'work.socialhub.kbsky.internal.share.InternalUtility.fromJson' call
      // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
      var this_0 = InternalUtility$getInstance().h6g_1;
      // Inline function 'kotlinx.serialization.serializer' call
      var this_1 = this_0.p10();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_2 = serializer(this_1, createKType(getKClass(Event), arrayOf([]), false));
      var tmp$ret$4 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
      var event = this_0.u11(tmp$ret$4, text);
      tmp0_safe_receiver.m92(event);
    }
  } catch ($p) {
    if ($p instanceof Exception) {
      var e = $p;
      var tmp1_safe_receiver = $this.l92_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        tmp1_safe_receiver.n92(e);
      }
    } else {
      throw $p;
    }
  }
}
function JetStreamClient$onMessage_0($this, data) {
}
function JetStreamClient$JetStreamClient$slambda(this$0) {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    JetStreamClient$onMessage_0(this$0, it);
    return Unit$instance;
  }), 1);
}
function JetStreamClient$JetStreamClient$slambda_0(this$0) {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    JetStreamClient$onMessage(this$0, it);
    return Unit$instance;
  }), 1);
}
function JetStreamClient$JetStreamClient$lambda(this$0) {
  return (it) => {
    this$0.h92_1 = true;
    var tmp0_safe_receiver = this$0.j92_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.o92();
    }
    return Unit$instance;
  };
}
function JetStreamClient$JetStreamClient$lambda_0(this$0) {
  return (it) => {
    this$0.h92_1 = false;
    var tmp0_safe_receiver = this$0.k92_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.p92();
    }
    return Unit$instance;
  };
}
var Account$Companion$instance;
var Account$$serializer$instance;
function Account$$serializer$getInstance() {
  if (Account$$serializer$instance === VOID)
    new Account$$serializer();
  return Account$$serializer$instance;
}
var Commit$Companion$instance;
var Commit$$serializer$instance;
function Commit$$serializer$getInstance() {
  if (Commit$$serializer$instance === VOID)
    new Commit$$serializer();
  return Commit$$serializer$instance;
}
var Event$Companion$instance;
var Event$$serializer$instance;
function Event$$serializer$getInstance() {
  if (Event$$serializer$instance === VOID)
    new Event$$serializer();
  return Event$$serializer$instance;
}
var Identity$Companion$instance;
var Identity$$serializer$instance;
function Identity$$serializer$getInstance() {
  if (Identity$$serializer$instance === VOID)
    new Identity$$serializer();
  return Identity$$serializer$instance;
}
function SyncStreamClient$onMessage($this, data) {
  var cbor = Cbor(VOID, SyncStreamClient$SyncStreamClient$onMessage$lambda);
  var hex = toHexString(data);
  // Inline function 'kotlin.text.mapIndexed' call
  // Inline function 'kotlin.text.mapIndexedTo' call
  var destination = ArrayList.o4(charSequenceLength(hex));
  var index = 0;
  var inductionVariable = 0;
  while (inductionVariable < charSequenceLength(hex)) {
    var item = charSequenceGet(hex, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var tmp$ret$2 = to(_unary__edvuaz, new Char(item));
    destination.p4(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList.q4();
  var _iterator__ex2g4s = destination.z3();
  while (_iterator__ex2g4s.a4()) {
    var element = _iterator__ex2g4s.b4();
    if (equals(element.second, new Char(Char$__init__impl__fq95zl(97)))) {
      destination_0.p4(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList.o4(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s_0 = destination_0.z3();
  while (_iterator__ex2g4s_0.a4()) {
    var item_0 = _iterator__ex2g4s_0.b4();
    var tmp$ret$8 = item_0.first;
    destination_1.p4(tmp$ret$8);
  }
  var indexes = destination_1;
  var _iterator__ex2g4s_1 = indexes.z3();
  $l$loop_1: while (_iterator__ex2g4s_1.a4()) {
    var ind = _iterator__ex2g4s_1.b4();
    try {
      var sub = substring(hex, until(ind, hex.length));
      // Inline function 'kotlinx.serialization.decodeFromHexString' call
      // Inline function 'kotlinx.serialization.serializer' call
      var this_0 = cbor.p10();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_1 = serializer(this_0, createKType(getKClass(StreamRoot), arrayOf([]), false));
      var tmp$ret$10 = isInterface(this_1, KSerializer) ? this_1 : THROW_CCE();
      var item_1 = decodeFromHexString(cbor, tmp$ret$10, sub);
      if (item_1.c94_1 == null) {
        continue $l$loop_1;
      }
      // Inline function 'kotlin.checkNotNull' call
      var tmp0 = item_1.c94_1;
      var tmp$ret$13;
      $l$block: {
        // Inline function 'kotlin.checkNotNull' call
        if (tmp0 == null) {
          var message = 'Required value was null.';
          throw IllegalStateException.k1(toString(message));
        } else {
          tmp$ret$13 = tmp0;
          break $l$block;
        }
      }
      var _iterator__ex2g4s_2 = tmp$ret$13.z3();
      $l$loop_0: while (_iterator__ex2g4s_2.a4()) {
        var op = _iterator__ex2g4s_2.b4();
        if (!(op.e94_1 === 'create')) {
          continue $l$loop_0;
        }
        var path = op.f94_1;
        var repo = item_1.b94_1;
        var tmp0_0 = split(ensureNotNull(path), ['/']);
        var tmp$ret$15;
        $l$block_0: {
          // Inline function 'kotlin.collections.dropLastWhile' call
          if (!tmp0_0.x3()) {
            var iterator = tmp0_0.w4(tmp0_0.r4());
            while (iterator.o9()) {
              // Inline function 'kotlin.text.isEmpty' call
              var this_2 = iterator.q9();
              if (!(charSequenceLength(this_2) === 0)) {
                tmp$ret$15 = take(tmp0_0, iterator.p9() + 1 | 0);
                break $l$block_0;
              }
            }
          }
          tmp$ret$15 = emptyList();
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        var this_3 = tmp$ret$15;
        var elements = copyToArray(this_3);
        try {
          var tmp;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!$this.filter.x3()) {
            tmp = !$this.filter.u4(elements[0]);
          } else {
            tmp = false;
          }
          if (tmp) {
            return Unit$instance;
          }
          var response = $this.atproto.repo().o64(new RepoGetRecordRequest(ensureNotNull(repo), elements[0], elements[1]));
          var tmp0_safe_receiver = $this.g94_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.k94(response.data.cid, response.data.uri, response.data.value);
          }
        } catch ($p) {
          if ($p instanceof Exception) {
            var e = $p;
            println('[Record Deleted?] repo: ' + repo + ' path: ' + path);
          } else {
            throw $p;
          }
        }
      }
      return Unit$instance;
    } catch ($p_0) {
      if ($p_0 instanceof Exception) {
        var e_0 = $p_0;
        printStackTrace(e_0);
        continue $l$loop_1;
      } else {
        throw $p_0;
      }
    }
  }
}
function SyncStreamClient$SyncStreamClient$slambda(this$0) {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    SyncStreamClient$onMessage(this$0, it);
    return Unit$instance;
  }), 1);
}
function SyncStreamClient$SyncStreamClient$lambda(this$0) {
  return (it) => {
    this$0.isOpen = true;
    var tmp0_safe_receiver = this$0.h94_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.o92();
    }
    return Unit$instance;
  };
}
function SyncStreamClient$SyncStreamClient$lambda_0(this$0) {
  return (it) => {
    this$0.isOpen = false;
    var tmp0_safe_receiver = this$0.i94_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.p92();
    }
    return Unit$instance;
  };
}
function SyncStreamClient$SyncStreamClient$onMessage$lambda($this$Cbor) {
  $this$Cbor.e8x_1 = true;
  return Unit$instance;
}
var StreamOp$Companion$instance;
var StreamOp$$serializer$instance;
function StreamOp$$serializer$getInstance() {
  if (StreamOp$$serializer$instance === VOID)
    new StreamOp$$serializer();
  return StreamOp$$serializer$instance;
}
var StreamRoot$Companion$instance;
function StreamRoot$Companion$getInstance() {
  StreamRoot$static_init();
  return StreamRoot$Companion$instance;
}
function StreamRoot$Companion$StreamRoot$Companion$$childSerializers$_anonymous__c9y3te() {
  return new ArrayListSerializer(StreamOp$$serializer$getInstance());
}
var StreamRoot$$serializer$instance;
function StreamRoot$$serializer$getInstance() {
  if (StreamRoot$$serializer$instance === VOID)
    new StreamRoot$$serializer();
  return StreamRoot$$serializer$instance;
}
var StreamRoot$static_init_state;
function StreamRoot$static_init() {
  var state = StreamRoot$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(StreamRoot);
  }
  StreamRoot$static_init_state = 0;
  try {
    if (StreamRoot$Companion$instance === VOID)
      new StreamRoot$Companion();
  } catch ($p) {
    var reason = $p;
    StreamRoot$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
//region block: post-declaration
initMetadataForInterface(ATProtocolStream, 'ATProtocolStream');
initMetadataForClass(ATProtocolStreamConfig, 'ATProtocolStreamConfig', ATProtocolStreamConfig);
initMetadataForObject(ATProtocolStreamFactory, 'ATProtocolStreamFactory');
initMetadataForCompanion(BlueskyStreamConfig$Companion);
initMetadataForClass(BlueskyStreamConfig, 'BlueskyStreamConfig', BlueskyStreamConfig);
initMetadataForObject(BlueskyStreamFactory, 'BlueskyStreamFactory');
initMetadataForInterface(SyncResource, 'SyncResource');
initMetadataForClass(JetStreamSubscribeRequest, 'JetStreamSubscribeRequest', JetStreamSubscribeRequest);
protoOf(SyncSubscribeReposRequest).toMappedJson = toMappedJson;
protoOf(SyncSubscribeReposRequest).addParam = addParam;
initMetadataForClass(SyncSubscribeReposRequest, 'SyncSubscribeReposRequest', SyncSubscribeReposRequest, VOID, [MapRequest]);
initMetadataForClass(JetStreamClient, 'JetStreamClient', VOID, VOID, VOID, [0]);
initMetadataForCompanion(Account$Companion);
protoOf(Account$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(Account$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Account, 'Account', Account, VOID, VOID, VOID, VOID, {0: Account$$serializer$getInstance});
initMetadataForCompanion(Commit$Companion);
protoOf(Commit$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(Commit$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Commit, 'Commit', Commit, VOID, VOID, VOID, VOID, {0: Commit$$serializer$getInstance});
initMetadataForCompanion(Event$Companion);
protoOf(Event$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(Event$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Event, 'Event', Event, VOID, VOID, VOID, VOID, {0: Event$$serializer$getInstance});
initMetadataForCompanion(Identity$Companion);
protoOf(Identity$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(Identity$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(Identity, 'Identity', Identity, VOID, VOID, VOID, VOID, {0: Identity$$serializer$getInstance});
initMetadataForClass(SyncStreamClient, 'SyncStreamClient', VOID, VOID, VOID, [0]);
initMetadataForCompanion(StreamOp$Companion);
protoOf(StreamOp$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(StreamOp$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamOp, 'StreamOp', StreamOp, VOID, VOID, VOID, VOID, {0: StreamOp$$serializer$getInstance});
initMetadataForCompanion(StreamRoot$Companion);
protoOf(StreamRoot$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(StreamRoot$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamRoot, 'StreamRoot', StreamRoot, VOID, VOID, VOID, VOID, {0: StreamRoot$$serializer$getInstance});
initMetadataForClass(BlueskyStreamImpl, 'BlueskyStreamImpl');
initMetadataForClass(JetStreamResourceImpl, 'JetStreamResourceImpl');
initMetadataForClass(ATProtocolStreamImpl, 'ATProtocolStreamImpl', VOID, VOID, [ATProtocolStream]);
initMetadataForClass(SyncResourceImpl, 'SyncResourceImpl', VOID, VOID, [SyncResource]);
//endregion
//region block: init
ATProtocolStreamFactory$instance = new ATProtocolStreamFactory();
BlueskyStreamConfig$static_init_state = 1;
BlueskyStreamFactory$instance = new BlueskyStreamFactory();
Account$Companion$instance = new Account$Companion();
Commit$Companion$instance = new Commit$Companion();
Event$Companion$instance = new Event$Companion();
Identity$Companion$instance = new Identity$Companion();
StreamOp$Companion$instance = new StreamOp$Companion();
StreamRoot$static_init_state = 1;
//endregion
//region block: exports
ATProtocolStreamFactory.getInstance = ATProtocolStreamFactory$getInstance;
export {
  ATProtocolStream as ATProtocolStream,
  ATProtocolStreamConfig as ATProtocolStreamConfig,
  ATProtocolStreamFactory as ATProtocolStreamFactory,
  SyncResource as SyncResource,
  SyncSubscribeReposRequest as SyncSubscribeReposRequest,
  SyncStreamClient as SyncStreamClient,
};
export {
  BlueskyStreamFactory$instance as BlueskyStreamFactory$instance12v3r6c9jy0ql,
  JetStreamSubscribeRequest as JetStreamSubscribeRequestfw1ls23fthco,
};
//endregion

//# sourceMappingURL=kbsky-stream.mjs.map
