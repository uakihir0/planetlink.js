import {
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  isInterface3d6p8outrmvmk as isInterface,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  VOID3gxj6tk5isa35 as VOID,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString,
  to2cs3ny02qtbcb as to,
  mapOf1xd03cq9cnmy8 as mapOf,
  PrimitiveClasses$getInstance13wbaztpz3e2d as PrimitiveClasses$getInstance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  LazyThreadSafetyMode$PUBLICATION$getInstance23f213579at67 as LazyThreadSafetyMode$PUBLICATION$getInstance,
  lazy1261dae0bgscp as lazy,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  contentDeepEquals38knrynwk1e6k as contentDeepEquals,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  protoOf180f3jzyo7rfj as protoOf,
  createThis2j2avj17cvnv2 as createThis,
  Enum3alwj03lh1n41 as Enum,
  ArrayList3it5z8td81qkl as ArrayList,
  joinToString1cxrrlmo0chqs as joinToString,
  throwNoWhenBranchMatchedExceptionenz4uulbgji as throwNoWhenBranchMatchedException,
} from './kotlin-kotlin-stdlib.mjs';
import {
  InternalUtility$getInstanceomhd3c3w9r6c as InternalUtility$getInstance,
  MastodonFactory$instance2b0vm1j3dgzb9 as MastodonFactory$instance,
  InstancesResource$instanceV1$virtualSuspendBridge2lu6h6tgpdr5b as InstancesResource$instanceV1$virtualSuspendBridge,
  Status35n2t50a43r3h as Status,
  Notificationa10f1ufmxcmw as Notification,
} from './kmastodon-core.mjs';
import {
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
  StringSerializer$getInstance1p9zda6r6kb23 as StringSerializer$getInstance,
  ReferenceArraySerializer3juj1vqolxkrs as ReferenceArraySerializer,
  PluginGeneratedSerialDescriptorqdzeg5asqhfg as PluginGeneratedSerialDescriptor,
  UnknownFieldExceptiona60e3a6v1xqo as UnknownFieldException,
  get_nullable197rfua9r7fsz as get_nullable,
  typeParametersSerializers2likxjr48tr7y as typeParametersSerializers,
  GeneratedSerializer1f7t7hssdd2ws as GeneratedSerializer,
  throwMissingFieldException2cmke0v3ynf14 as throwMissingFieldException,
  SerializableWithd2dap36updxd as SerializableWith,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import { WebsocketRequest38pjwt1m63ieg as WebsocketRequest } from './khttpclient.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class MastodonEx {
  vcw(_this__u8e3s4) {
    return new StreamResourceImpl(_this__u8e3s4.uri(), _this__u8e3s4.accessToken());
  }
}
class StreamClient {
  constructor(uri) {
    this.wcw_1 = uri;
    this.xcw_1 = new WebsocketRequest();
    this.ycw_1 = false;
    this.zcw_1 = null;
    this.acx_1 = null;
    this.bcx_1 = null;
    this.ccx_1 = null;
    this.xcw_1.b5a(this.wcw_1);
    this.xcw_1.s59_1 = StreamClient$StreamClient$slambda(this);
    this.xcw_1.u59_1 = StreamClient$StreamClient$lambda(this);
    this.xcw_1.v59_1 = StreamClient$StreamClient$lambda_0(this);
  }
  *h3a($completion) {
    yield* this.xcw_1.c5a($completion);
    return Unit$instance;
  }
  a9() {
    this.xcw_1.a9();
  }
}
class StreamResourceImpl {
  constructor(uri, accessToken) {
    this.dcx_1 = uri;
    this.ecx_1 = accessToken;
  }
  fcx() {
    return new UserStreamImpl(this.dcx_1, mapOf([to('access_token', StreamResourceImpl$accessToken(this)), to('stream', UserStreamImpl$Companion$instance.gcx())]));
  }
  hcx(type) {
    return new PublicStreamImpl(this.dcx_1, mapOf([to('access_token', StreamResourceImpl$accessToken(this)), to('stream', PublicStreamImpl$Companion$instance.icx(type))]));
  }
  jcx() {
    return new DirectStreamImpl(this.dcx_1, mapOf([to('access_token', StreamResourceImpl$accessToken(this)), to('stream', DirectStreamImpl$Companion$instance.gcx())]));
  }
}
class StreamResponse$Companion {
  constructor() {
    StreamResponse$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.kcx_1 = [null, null, lazy(tmp, StreamResponse$Companion$StreamResponse$Companion$$childSerializers$_anonymous__7zhbgu)];
  }
}
class StreamResponse$$serializer {
  constructor() {
    StreamResponse$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmastodon.stream.StreamResponse', this, 3);
    tmp0_serialDesc.q1c('event', true);
    tmp0_serialDesc.q1c('payload', true);
    tmp0_serialDesc.q1c('stream', true);
    this.lcx_1 = tmp0_serialDesc;
  }
  mcx(encoder, value) {
    var tmp0_desc = this.lcx_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    var tmp2_cached = StreamResponse$Companion$getInstance().kcx_1;
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.ncx_1 == null)) {
      tmp1_output.w16(tmp0_desc, 0, StringSerializer$getInstance(), value.ncx_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.ocx_1 == null)) {
      tmp1_output.w16(tmp0_desc, 1, StringSerializer$getInstance(), value.ocx_1);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !contentDeepEquals(value.pcx_1, null)) {
      tmp1_output.w16(tmp0_desc, 2, tmp2_cached[2].f5(), value.pcx_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.mcx(encoder, tmp instanceof StreamResponse ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.lcx_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.e15(tmp0_desc);
    var tmp8_cached = StreamResponse$Companion$getInstance().kcx_1;
    if (tmp7_input.t15()) {
      tmp4_local0 = tmp7_input.s15(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.s15(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, tmp8_cached[2].f5(), tmp6_local2);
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
            tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, tmp8_cached[2].f5(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp7_input.f15(tmp0_desc);
    return StreamResponse.qcx(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  }
  e10() {
    return this.lcx_1;
  }
  g1d() {
    var tmp0_cached = StreamResponse$Companion$getInstance().kcx_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[2].f5())];
  }
}
class StreamResponse {
  constructor() {
    StreamResponse$Companion$getInstance();
    StreamResponse$static_init();
    this.ncx_1 = null;
    this.ocx_1 = null;
    this.pcx_1 = null;
  }
  static qcx(seen0, event, payload, stream, serializationConstructorMarker) {
    StreamResponse$Companion$getInstance();
    StreamResponse$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, StreamResponse$$serializer$getInstance().lcx_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.ncx_1 = null;
    else
      $this.ncx_1 = event;
    if (0 === (seen0 & 2))
      $this.ocx_1 = null;
    else
      $this.ocx_1 = payload;
    if (0 === (seen0 & 4))
      $this.pcx_1 = null;
    else
      $this.pcx_1 = stream;
    return $this;
  }
}
class PublicType extends Enum {}
class BaseStreamImpl {
  constructor(uri, query) {
    this.rcx_1 = uri;
    this.scx_1 = query;
    this.tcx_1 = null;
  }
  *ucx($completion) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.scx_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.o4(this_0.r4());
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this_0.d5().z3();
    while (_iterator__ex2g4s.a4()) {
      var item = _iterator__ex2g4s.b4();
      var tmp$ret$3 = item.e5() + '=' + item.f5();
      destination.p4(tmp$ret$3);
    }
    var queryString = joinToString(destination, '&');
    var streamUrl = (yield* InstancesResource$instanceV1$virtualSuspendBridge(MastodonFactory$instance.instance(this.rcx_1).instances(), $completion)).data.urls.streamingApi + '/api/v1/streaming?' + queryString;
    // Inline function 'kotlin.also' call
    var this_1 = new StreamClient(streamUrl);
    this.tcx_1 = this_1;
    return this_1;
  }
}
class DirectStreamImpl$Companion {
  gcx() {
    return 'direct';
  }
}
class DirectStreamImpl extends BaseStreamImpl {
  constructor(uri, query) {
    super(uri, query);
    this.zcx_1 = null;
    this.acy_1 = null;
  }
  bcy(listener, lifeCycle) {
    // Inline function 'kotlin.also' call
    this.zcx_1 = listener;
    this.acy_1 = lifeCycle;
    return this;
  }
  *h3a($completion) {
    var tmp0 = this.zcx_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'listener is required';
        throw IllegalStateException.k1(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    var listener = tmp$ret$0;
    var tmp0_0 = this.acy_1;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0_0 == null) {
        var message_0 = 'lifeCycle is required';
        throw IllegalStateException.k1(toString(message_0));
      } else {
        tmp$ret$2 = tmp0_0;
        break $l$block_0;
      }
    }
    var lifeCycle = tmp$ret$2;
    var client = yield* this.ucx($completion);
    client.zcw_1 = DirectStreamImpl$DirectStreamImpl$open$lambda(listener);
    client.acx_1 = DirectStreamImpl$LifeCycleListener$onConnect$ref(lifeCycle);
    client.bcx_1 = DirectStreamImpl$LifeCycleListener$onDisconnect$ref(lifeCycle);
    client.ccx_1 = DirectStreamImpl$LifeCycleListener$onError$ref(lifeCycle);
    yield* client.h3a($completion);
    return Unit$instance;
  }
  a9() {
    var tmp0_safe_receiver = this.tcx_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.a9();
    }
  }
  ccy() {
    var tmp0_safe_receiver = this.tcx_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ycw_1;
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  }
}
class PublicStreamImpl$Companion {
  icx(type) {
    switch (type.g4_1) {
      case 0:
        var tmp = 'public:local';
        break;
      case 1:
        tmp = 'public:remote';
        break;
      case 2:
        tmp = 'public';
        break;
      default:
        throwNoWhenBranchMatchedException(type);
        break;
    }
    return tmp;
  }
}
class PublicStreamImpl extends BaseStreamImpl {
  constructor(uri, query) {
    super(uri, query);
    this.gcy_1 = null;
    this.hcy_1 = null;
  }
  bcy(listener, lifeCycle) {
    // Inline function 'kotlin.also' call
    this.gcy_1 = listener;
    this.hcy_1 = lifeCycle;
    return this;
  }
  *h3a($completion) {
    var tmp0 = this.gcy_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'listener is required';
        throw IllegalStateException.k1(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    var listener = tmp$ret$0;
    var tmp0_0 = this.hcy_1;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0_0 == null) {
        var message_0 = 'lifeCycle is required';
        throw IllegalStateException.k1(toString(message_0));
      } else {
        tmp$ret$2 = tmp0_0;
        break $l$block_0;
      }
    }
    var lifeCycle = tmp$ret$2;
    var client = yield* this.ucx($completion);
    client.zcw_1 = PublicStreamImpl$PublicStreamImpl$open$lambda(listener);
    client.acx_1 = DirectStreamImpl$LifeCycleListener$onConnect$ref(lifeCycle);
    client.bcx_1 = DirectStreamImpl$LifeCycleListener$onDisconnect$ref(lifeCycle);
    client.ccx_1 = DirectStreamImpl$LifeCycleListener$onError$ref(lifeCycle);
    yield* client.h3a($completion);
    return Unit$instance;
  }
  a9() {
    var tmp0_safe_receiver = this.tcx_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.a9();
    }
  }
  ccy() {
    var tmp0_safe_receiver = this.tcx_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ycw_1;
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  }
}
class UserStreamImpl$Companion {
  gcx() {
    return 'user';
  }
}
class UserStreamImpl extends BaseStreamImpl {
  constructor(uri, query) {
    super(uri, query);
    this.mcy_1 = null;
    this.ncy_1 = null;
  }
  ocy(listener, lifeCycle) {
    // Inline function 'kotlin.also' call
    this.mcy_1 = listener;
    this.ncy_1 = lifeCycle;
    return this;
  }
  *h3a($completion) {
    var tmp0 = this.mcy_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'listener is required';
        throw IllegalStateException.k1(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    var listener = tmp$ret$0;
    var tmp0_0 = this.ncy_1;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0_0 == null) {
        var message_0 = 'lifeCycle is required';
        throw IllegalStateException.k1(toString(message_0));
      } else {
        tmp$ret$2 = tmp0_0;
        break $l$block_0;
      }
    }
    var lifeCycle = tmp$ret$2;
    var client = yield* this.ucx($completion);
    client.zcw_1 = UserStreamImpl$UserStreamImpl$open$lambda(listener);
    client.acx_1 = DirectStreamImpl$LifeCycleListener$onConnect$ref(lifeCycle);
    client.bcx_1 = DirectStreamImpl$LifeCycleListener$onDisconnect$ref(lifeCycle);
    client.ccx_1 = DirectStreamImpl$LifeCycleListener$onError$ref(lifeCycle);
    yield* client.h3a($completion);
    return Unit$instance;
  }
  a9() {
    var tmp0_safe_receiver = this.tcx_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.a9();
    }
  }
  ccy() {
    var tmp0_safe_receiver = this.tcx_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ycw_1;
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  }
}
//endregion
var MastodonEx$instance;
function StreamClient$onMessage($this, message) {
  var tmp0_safe_receiver = $this.zcw_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'work.socialhub.kmastodon.internal.InternalUtility.fromJson' call
    // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
    var this_0 = InternalUtility$getInstance().nct_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamResponse), arrayOf([]), false));
    var tmp$ret$4 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    tmp0_safe_receiver(this_0.u11(tmp$ret$4, message));
  }
}
function StreamClient$StreamClient$slambda(this$0) {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    StreamClient$onMessage(this$0, it);
    return Unit$instance;
  }), 1);
}
function StreamClient$StreamClient$lambda(this$0) {
  return (it) => {
    this$0.ycw_1 = true;
    var tmp0_safe_receiver = this$0.acx_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver();
    return Unit$instance;
  };
}
function StreamClient$StreamClient$lambda_0(this$0) {
  return (it) => {
    this$0.ycw_1 = false;
    var tmp0_safe_receiver = this$0.bcx_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver();
    return Unit$instance;
  };
}
function StreamResourceImpl$accessToken($this) {
  var tmp0 = $this.ecx_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.checkNotNull' call
    if (tmp0 == null) {
      var message = 'needs access token';
      throw IllegalStateException.k1(toString(message));
    } else {
      tmp$ret$0 = tmp0;
      break $l$block;
    }
  }
  return tmp$ret$0;
}
var StreamResponse$Companion$instance;
function StreamResponse$Companion$getInstance() {
  StreamResponse$static_init();
  return StreamResponse$Companion$instance;
}
function StreamResponse$Companion$StreamResponse$Companion$$childSerializers$_anonymous__7zhbgu() {
  return new ReferenceArraySerializer(PrimitiveClasses$getInstance().jh(), StringSerializer$getInstance());
}
var StreamResponse$$serializer$instance;
function StreamResponse$$serializer$getInstance() {
  if (StreamResponse$$serializer$instance === VOID)
    new StreamResponse$$serializer();
  return StreamResponse$$serializer$instance;
}
var StreamResponse$static_init_state;
function StreamResponse$static_init() {
  var state = StreamResponse$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(StreamResponse);
  }
  StreamResponse$static_init_state = 0;
  try {
    if (StreamResponse$Companion$instance === VOID)
      new StreamResponse$Companion();
  } catch ($p) {
    var reason = $p;
    StreamResponse$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var PublicType$static_init_state;
function PublicType$static_init() {
  var state = PublicType$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(PublicType);
  }
  PublicType$static_init_state = 0;
  try {
    PublicType$LOCAL$instance = new PublicType('LOCAL', 0);
    PublicType$REMOTE$instance = new PublicType('REMOTE', 1);
    PublicType$ALL$instance = new PublicType('ALL', 2);
  } catch ($p) {
    var reason = $p;
    PublicType$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var PublicType$LOCAL$instance;
var PublicType$REMOTE$instance;
var PublicType$ALL$instance;
function PublicType$LOCAL$getInstance() {
  PublicType$static_init();
  return PublicType$LOCAL$instance;
}
function PublicType$ALL$getInstance() {
  PublicType$static_init();
  return PublicType$ALL$instance;
}
var DirectStreamImpl$Companion$instance;
function DirectStreamImpl$DirectStreamImpl$open$lambda($listener) {
  return (it) => {
    if (it.ncx_1 === 'update' && !(it.ocx_1 == null)) {
      var tmp0 = InternalUtility$getInstance();
      // Inline function 'work.socialhub.kmastodon.internal.InternalUtility.fromJson' call
      var obj = ensureNotNull(it.ocx_1);
      // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
      var this_0 = tmp0.nct_1;
      // Inline function 'kotlinx.serialization.serializer' call
      var this_1 = this_0.p10();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_2 = serializer(this_1, createKType(getKClass(Status), arrayOf([]), false));
      var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
      // Inline function 'kotlin.let' call
      var this_3 = this_0.u11(tmp$ret$2, obj);
      $listener.vcx(this_3);
    }
    return Unit$instance;
  };
}
var PublicStreamImpl$Companion$instance;
function PublicStreamImpl$PublicStreamImpl$open$lambda($listener) {
  return (it) => {
    if (it.ncx_1 === 'update') {
      var tmp0 = InternalUtility$getInstance();
      // Inline function 'work.socialhub.kmastodon.internal.InternalUtility.fromJson' call
      var obj = ensureNotNull(it.ocx_1);
      // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
      var this_0 = tmp0.nct_1;
      // Inline function 'kotlinx.serialization.serializer' call
      var this_1 = this_0.p10();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_2 = serializer(this_1, createKType(getKClass(Status), arrayOf([]), false));
      var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
      // Inline function 'kotlin.let' call
      var this_3 = this_0.u11(tmp$ret$2, obj);
      $listener.vcx(this_3);
    }
    return Unit$instance;
  };
}
var UserStreamImpl$Companion$instance;
function UserStreamImpl$UserStreamImpl$open$lambda($listener) {
  return (it) => {
    if (it.ncx_1 === 'update') {
      var tmp0 = InternalUtility$getInstance();
      // Inline function 'work.socialhub.kmastodon.internal.InternalUtility.fromJson' call
      var obj = ensureNotNull(it.ocx_1);
      // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
      var this_0 = tmp0.nct_1;
      // Inline function 'kotlinx.serialization.serializer' call
      var this_1 = this_0.p10();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_2 = serializer(this_1, createKType(getKClass(Status), arrayOf([]), false));
      var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
      // Inline function 'kotlin.let' call
      var this_3 = this_0.u11(tmp$ret$2, obj);
      $listener.vcx(this_3);
    }
    if (it.ncx_1 === 'notification') {
      var tmp0_0 = InternalUtility$getInstance();
      // Inline function 'work.socialhub.kmastodon.internal.InternalUtility.fromJson' call
      var obj_0 = ensureNotNull(it.ocx_1);
      // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
      var this_4 = tmp0_0.nct_1;
      // Inline function 'kotlinx.serialization.serializer' call
      var this_5 = this_4.p10();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_6 = serializer(this_5, createKType(getKClass(Notification), arrayOf([]), false));
      var tmp$ret$8 = isInterface(this_6, KSerializer) ? this_6 : THROW_CCE();
      // Inline function 'kotlin.let' call
      var this_7 = this_4.u11(tmp$ret$8, obj_0);
      $listener.icy(this_7);
    }
    return Unit$instance;
  };
}
function DirectStreamImpl$LifeCycleListener$onConnect$ref(p0) {
  return constructCallableReference(() => {
    p0.pcy();
    return Unit$instance;
  }, 0, 0, 95, 'onConnect', [p0]);
}
function DirectStreamImpl$LifeCycleListener$onDisconnect$ref(p0) {
  return constructCallableReference(() => {
    p0.qcy();
    return Unit$instance;
  }, 0, 0, 96, 'onDisconnect', [p0]);
}
function DirectStreamImpl$LifeCycleListener$onError$ref(p0) {
  return constructCallableReference((p0_0) => {
    p0.n92(p0_0);
    return Unit$instance;
  }, 1, 0, 97, 'onError', [p0]);
}
//region block: post-declaration
initMetadataForObject(MastodonEx, 'MastodonEx');
initMetadataForClass(StreamClient, 'StreamClient', VOID, VOID, VOID, [0]);
initMetadataForClass(StreamResourceImpl, 'StreamResourceImpl');
initMetadataForCompanion(StreamResponse$Companion);
protoOf(StreamResponse$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(StreamResponse$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamResponse, 'StreamResponse', StreamResponse, VOID, VOID, VOID, VOID, {0: StreamResponse$$serializer$getInstance});
initMetadataForClass(PublicType, 'PublicType');
initMetadataForClass(BaseStreamImpl, 'BaseStreamImpl', VOID, VOID, VOID, [0]);
initMetadataForCompanion(DirectStreamImpl$Companion);
initMetadataForClass(DirectStreamImpl, 'DirectStreamImpl', VOID, VOID, VOID, [0]);
initMetadataForCompanion(PublicStreamImpl$Companion);
initMetadataForClass(PublicStreamImpl, 'PublicStreamImpl', VOID, VOID, VOID, [0]);
initMetadataForCompanion(UserStreamImpl$Companion);
initMetadataForClass(UserStreamImpl, 'UserStreamImpl', VOID, VOID, VOID, [0]);
//endregion
//region block: init
MastodonEx$instance = new MastodonEx();
StreamResponse$static_init_state = 1;
PublicType$static_init_state = 1;
DirectStreamImpl$Companion$instance = new DirectStreamImpl$Companion();
PublicStreamImpl$Companion$instance = new PublicStreamImpl$Companion();
UserStreamImpl$Companion$instance = new UserStreamImpl$Companion();
//endregion
//region block: exports
export {
  PublicType$ALL$getInstance as PublicType$ALL$getInstanceceupgsyo8vt,
  PublicType$LOCAL$getInstance as PublicType$LOCAL$getInstance16qde27ym4zsw,
  MastodonEx$instance as MastodonEx$instancedxijlpzpaugc,
};
//endregion

//# sourceMappingURL=kmastodon-stream.mjs.map
