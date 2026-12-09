import {
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  charSequenceLength3278n89t01tmv as charSequenceLength,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  protoOf180f3jzyo7rfj as protoOf,
  createThis2j2avj17cvnv2 as createThis,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  isInterface3d6p8outrmvmk as isInterface,
  Exceptiondt2hlxn7j7vw as Exception,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString,
  UnsupportedOperationException2tkumpmhredt3 as UnsupportedOperationException,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  charArrayOf27f4r3dozbrk1 as charArrayOf,
  trimEndvvzjdhan75g as trimEnd,
  removePrefix279df90bhrqqg as removePrefix,
  startsWith26w8qjqapeeq6 as startsWith,
} from './kotlin-kotlin-stdlib.mjs';
import { WebsocketRequest38pjwt1m63ieg as WebsocketRequest } from './khttpclient.mjs';
import {
  PluginGeneratedSerialDescriptorqdzeg5asqhfg as PluginGeneratedSerialDescriptor,
  UnknownFieldExceptiona60e3a6v1xqo as UnknownFieldException,
  StringSerializer$getInstance1p9zda6r6kb23 as StringSerializer$getInstance,
  typeParametersSerializers2likxjr48tr7y as typeParametersSerializers,
  GeneratedSerializer1f7t7hssdd2ws as GeneratedSerializer,
  throwMissingFieldException2cmke0v3ynf14 as throwMissingFieldException,
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
  SerializableWithd2dap36updxd as SerializableWith,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import {
  InternalUtility$getInstance2p88xjzl2fz4f as InternalUtility$getInstance,
  RealtimeEventdabk5uc6i3ag as RealtimeEvent,
} from './ksaypip-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class SaypipEx {
  epk(_this__u8e3s4) {
    return new StreamResourceImpl(_this__u8e3s4.uri(), _this__u8e3s4.accessToken());
  }
}
class StreamClient {
  constructor(uri, accessToken) {
    this.fpk_1 = new WebsocketRequest();
    this.gpk_1 = false;
    this.hpk_1 = null;
    this.ipk_1 = null;
    this.jpk_1 = null;
    this.kpk_1 = null;
    this.fpk_1.b5a(uri);
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(accessToken) > 0) {
      this.fpk_1.r58('Authorization', 'Bearer ' + accessToken);
    }
    this.fpk_1.s59_1 = StreamClient$StreamClient$slambda(this);
    this.fpk_1.u59_1 = StreamClient$StreamClient$lambda(this);
    this.fpk_1.v59_1 = StreamClient$StreamClient$lambda_0(this);
    this.fpk_1.w59_1 = StreamClient$StreamClient$lambda_1(this);
  }
  *h3a($completion) {
    yield* this.fpk_1.c5a($completion);
    return Unit$instance;
  }
  a9() {
    this.fpk_1.a9();
  }
}
class StreamResourceImpl {
  constructor(uri, accessToken) {
    this.lpk_1 = uri;
    this.mpk_1 = accessToken;
  }
  npk() {
    return new RoomStreamImpl(this.lpk_1, this.mpk_1);
  }
}
class RealtimeEventParser$Envelope$Companion {}
class RealtimeEventParser$Envelope$$serializer {
  constructor() {
    RealtimeEventParser$Envelope$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.ksaypip.stream.internal.RealtimeEventParser.Envelope', this, 2);
    tmp0_serialDesc.q1c('type', true);
    tmp0_serialDesc.q1c('postId', true);
    this.opk_1 = tmp0_serialDesc;
  }
  ppk(encoder, value) {
    var tmp0_desc = this.opk_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.qpk_1 === '')) {
      tmp1_output.t16(tmp0_desc, 0, value.qpk_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.rpk_1 === '')) {
      tmp1_output.t16(tmp0_desc, 1, value.rpk_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.ppk(encoder, tmp instanceof RealtimeEventParser$Envelope ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.opk_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.e15(tmp0_desc);
    if (tmp6_input.t15()) {
      tmp4_local0 = tmp6_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.o15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.o15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.o15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp6_input.f15(tmp0_desc);
    return RealtimeEventParser$Envelope.spk(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  }
  e10() {
    return this.opk_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance()];
  }
}
class RealtimeEventParser$Envelope {
  constructor() {
    this.qpk_1 = '';
    this.rpk_1 = '';
  }
  static spk(seen0, type, postId, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, RealtimeEventParser$Envelope$$serializer$getInstance().opk_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.qpk_1 = '';
    else
      $this.qpk_1 = type;
    if (0 === (seen0 & 2))
      $this.rpk_1 = '';
    else
      $this.rpk_1 = postId;
    return $this;
  }
}
class RealtimeEventParser {
  vx(message) {
    var tmp;
    try {
      // Inline function 'work.socialhub.ksaypip.internal.InternalUtility.fromJson' call
      // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
      var this_0 = InternalUtility$getInstance().qph_1;
      // Inline function 'kotlinx.serialization.serializer' call
      var this_1 = this_0.p10();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_2 = serializer(this_1, createKType(getKClass(RealtimeEventParser$Envelope), arrayOf([]), false));
      var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
      tmp = this_0.u11(tmp$ret$2, message);
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
        return null;
      } else {
        throw $p;
      }
    }
    var envelope = tmp;
    switch (envelope.qpk_1) {
      case 'post.created':
      case 'post.deleted':
        // Inline function 'kotlin.also' call

        var this_3 = new RealtimeEvent();
        this_3.type = envelope.qpk_1;
        this_3.postId = envelope.rpk_1;
        var tmp_0 = this_3;
        break;
      default:
        tmp_0 = null;
        break;
    }
    return tmp_0;
  }
}
class RoomStreamImpl {
  constructor(uri, accessToken) {
    this.tpk_1 = uri;
    this.upk_1 = accessToken;
    this.vpk_1 = null;
    this.wpk_1 = null;
    this.xpk_1 = null;
  }
  ypk(listener, lifeCycle) {
    // Inline function 'kotlin.also' call
    this.vpk_1 = listener;
    this.wpk_1 = lifeCycle;
    return this;
  }
  *h3a($completion) {
    var tmp0 = this.vpk_1;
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
    var tmp0_0 = this.wpk_1;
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
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = this.upk_1;
    if (charSequenceLength(this_0) > 0) {
      tmp = !get_presentsHandshakeHeader();
    } else {
      tmp = false;
    }
    if (tmp) {
      throw UnsupportedOperationException.l('A browser WebSocket cannot present an Authorization header: the room is visitor-only on JavaScript. Listen with an empty access token, or use a native, desktop or server-side client.');
    }
    // Inline function 'kotlin.also' call
    var this_1 = new StreamClient(StreamEndpoint$instance.zpk(this.tpk_1), this.upk_1);
    this.xpk_1 = this_1;
    var client = this_1;
    client.hpk_1 = RoomStreamImpl$RoomStreamListener$onEvent$ref(listener);
    client.ipk_1 = RoomStreamImpl$LifeCycleListener$onConnect$ref(lifeCycle);
    client.jpk_1 = RoomStreamImpl$LifeCycleListener$onDisconnect$ref(lifeCycle);
    client.kpk_1 = RoomStreamImpl$LifeCycleListener$onError$ref(lifeCycle);
    yield* client.h3a($completion);
    return Unit$instance;
  }
  a9() {
    var tmp0_safe_receiver = this.xpk_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.a9();
    }
  }
  ccy() {
    var tmp0_safe_receiver = this.xpk_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.gpk_1;
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  }
}
class StreamEndpoint {
  zpk(uri) {
    var base = trimEnd(uri, charArrayOf([Char$__init__impl__fq95zl(47)]));
    var authority = startsWith(base, 'https://') ? 'wss://' + removePrefix(base, 'https://') : startsWith(base, 'http://') ? 'ws://' + removePrefix(base, 'http://') : base;
    return authority + '/ws';
  }
}
//endregion
var SaypipEx$instance;
function StreamClient$onMessage($this, message) {
  var event = RealtimeEventParser$instance.vx(message);
  if (!(event == null)) {
    var tmp0_safe_receiver = $this.hpk_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(event);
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
    this$0.gpk_1 = true;
    var tmp0_safe_receiver = this$0.ipk_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver();
    return Unit$instance;
  };
}
function StreamClient$StreamClient$lambda_0(this$0) {
  return (it) => {
    this$0.gpk_1 = false;
    var tmp0_safe_receiver = this$0.jpk_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver();
    return Unit$instance;
  };
}
function StreamClient$StreamClient$lambda_1(this$0) {
  return (it) => {
    var tmp0_safe_receiver = this$0.kpk_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(it);
    return Unit$instance;
  };
}
var RealtimeEventParser$Envelope$Companion$instance;
var RealtimeEventParser$Envelope$$serializer$instance;
function RealtimeEventParser$Envelope$$serializer$getInstance() {
  if (RealtimeEventParser$Envelope$$serializer$instance === VOID)
    new RealtimeEventParser$Envelope$$serializer();
  return RealtimeEventParser$Envelope$$serializer$instance;
}
var RealtimeEventParser$instance;
var StreamEndpoint$instance;
function RoomStreamImpl$LifeCycleListener$onConnect$ref(p0) {
  return constructCallableReference(() => {
    p0.pcy();
    return Unit$instance;
  }, 0, 0, 106, 'onConnect', [p0]);
}
function RoomStreamImpl$LifeCycleListener$onDisconnect$ref(p0) {
  return constructCallableReference(() => {
    p0.qcy();
    return Unit$instance;
  }, 0, 0, 107, 'onDisconnect', [p0]);
}
function RoomStreamImpl$LifeCycleListener$onError$ref(p0) {
  return constructCallableReference((p0_0) => {
    p0.n92(p0_0);
    return Unit$instance;
  }, 1, 0, 108, 'onError', [p0]);
}
function RoomStreamImpl$RoomStreamListener$onEvent$ref(p0) {
  return constructCallableReference((p0_0) => {
    p0.apl(p0_0);
    return Unit$instance;
  }, 1, 0, 109, 'onEvent', [p0]);
}
function get_presentsHandshakeHeader() {
  return presentsHandshakeHeader;
}
var presentsHandshakeHeader;
//region block: post-declaration
initMetadataForObject(SaypipEx, 'SaypipEx');
initMetadataForClass(StreamClient, 'StreamClient', VOID, VOID, VOID, [0]);
initMetadataForClass(StreamResourceImpl, 'StreamResourceImpl');
initMetadataForCompanion(RealtimeEventParser$Envelope$Companion);
protoOf(RealtimeEventParser$Envelope$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(RealtimeEventParser$Envelope$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(RealtimeEventParser$Envelope, 'Envelope', RealtimeEventParser$Envelope, VOID, VOID, VOID, VOID, {0: RealtimeEventParser$Envelope$$serializer$getInstance});
initMetadataForObject(RealtimeEventParser, 'RealtimeEventParser');
initMetadataForClass(RoomStreamImpl, 'RoomStreamImpl', VOID, VOID, VOID, [0]);
initMetadataForObject(StreamEndpoint, 'StreamEndpoint');
//endregion
//region block: init
SaypipEx$instance = new SaypipEx();
RealtimeEventParser$Envelope$Companion$instance = new RealtimeEventParser$Envelope$Companion();
RealtimeEventParser$instance = new RealtimeEventParser();
StreamEndpoint$instance = new StreamEndpoint();
presentsHandshakeHeader = false;
//endregion
//region block: exports
export {
  SaypipEx$instance as SaypipEx$instance30fnyhsrx6ofq,
};
//endregion

//# sourceMappingURL=ksaypip-stream.mjs.map
