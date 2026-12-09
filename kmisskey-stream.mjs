import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  VOID3gxj6tk5isa35 as VOID,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  charArrayOf27f4r3dozbrk1 as charArrayOf,
  trimEndvvzjdhan75g as trimEnd,
  split2bvyvnrlcifjv as split,
  contains3ue2qo8xhmpf1 as contains,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  listOfvhqybd2zx248 as listOf,
  getKClass3t8tygqu4lcxf as getKClass,
  PrimitiveClasses$getInstance13wbaztpz3e2d as PrimitiveClasses$getInstance,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  createInvariantKTypeProjection3h5364czc0a8w as createInvariantKTypeProjection,
  isInterface3d6p8outrmvmk as isInterface,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  Random$Default$getInstancee1f46otjvolq as Random$Default$getInstance,
  toString1h6jjoch8cjt8 as toString_0,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  ArrayList3it5z8td81qkl as ArrayList,
  emptyList1g2z5xcrvp2zy as emptyList,
  KtMap140uvy3s5zad8 as KtMap,
  numberRangeToNumber25vse2rgp6rs8 as numberRangeToNumber,
  joinToString1cxrrlmo0chqs as joinToString,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  createThis2j2avj17cvnv2 as createThis,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  protoOf180f3jzyo7rfj as protoOf,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  throwUninitializedPropertyAccessException14fok093f3k3t as throwUninitializedPropertyAccessException,
} from './kotlin-kotlin-stdlib.mjs';
import {
  Internal$getInstanceim9on2l4bi7d as Internal$getInstance,
  Reaction2rwc7a1hn6dzc as Reaction,
  DeletedNote3kovbbbay6puc as DeletedNote,
  Note1xzq7easd89vs as Note,
  User1vf417zyi6an4 as User,
  Notification1mozucm3whmk3 as Notification,
} from './kmisskey-core.mjs';
import {
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
  PluginGeneratedSerialDescriptorqdzeg5asqhfg as PluginGeneratedSerialDescriptor,
  SerializerFactory1qv9hivitncuv as SerializerFactory,
  UnknownFieldExceptiona60e3a6v1xqo as UnknownFieldException,
  StringSerializer$getInstance1p9zda6r6kb23 as StringSerializer$getInstance,
  get_nullable197rfua9r7fsz as get_nullable,
  GeneratedSerializer1f7t7hssdd2ws as GeneratedSerializer,
  throwMissingFieldException2cmke0v3ynf14 as throwMissingFieldException,
  SerializableWithd2dap36updxd as SerializableWith,
  typeParametersSerializers2likxjr48tr7y as typeParametersSerializers,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import { WebsocketRequest38pjwt1m63ieg as WebsocketRequest } from './khttpclient.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class MisskeyStream$Unsubscribe {
  constructor($outer, client) {
    this.ubj_1 = $outer;
    this.tbj_1 = client;
  }
  *vbj(noteId, $completion) {
    yield* this.tbj_1.dbk(noteId, $completion);
    return Unit$instance;
  }
}
class MisskeyStream {
  constructor(misskey, streamHost) {
    streamHost = streamHost === VOID ? null : streamHost;
    var raw = streamHost == null ? misskey.host : streamHost;
    var protocol;
    var host;
    if (contains(raw, '://')) {
      var parts = split(raw, ['://'], VOID, 2);
      switch (parts.s4(0)) {
        case 'ws':
        case 'wss':
          protocol = parts.s4(0);
          break;
        case 'http':
          protocol = 'ws';
          break;
        case 'https':
          protocol = 'wss';
          break;
        default:
          protocol = 'wss';
          break;
      }
      host = trimEnd(parts.s4(1), charArrayOf([Char$__init__impl__fq95zl(47)]));
    } else {
      protocol = 'wss';
      host = trimEnd(raw, charArrayOf([Char$__init__impl__fq95zl(47)]));
    }
    // Inline function 'kotlin.checkNotNull' call
    var tmp0 = misskey.i;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'Required value was null.';
        throw IllegalStateException.k1(toString(message));
      } else {
        tmp$ret$1 = tmp0;
        break $l$block;
      }
    }
    var i = tmp$ret$1;
    this.ebk_1 = protocol + '://' + host + '/streaming?i=' + i;
    this.fbk_1 = new StreamClient(this.ebk_1);
  }
  o94() {
    return this.fbk_1.ybj_1;
  }
  *h3a($completion) {
    yield* this.fbk_1.h3a($completion);
    return Unit$instance;
  }
  a9() {
    this.fbk_1.a9();
  }
  *gbk(callback, $completion) {
    var tmp0 = this.fbk_1;
    var tmp4 = null == null || typeof null === 'string' ? null : THROW_CCE();
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.connect' call
    var callbacks = listOf(callback);
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.subscribe' call
    var id = tmp0.hbk();
    var request = new StreamRequest('connect', new StreamRequest$Body(id, 'main', tmp4));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = callbacks.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      tmp0.ibk(id, element);
    }
    // Inline function 'work.socialhub.kmisskey.internal.Internal.toJson' call
    // Inline function 'kotlinx.serialization.json.Json.encodeToString' call
    var this_0 = Internal$getInstance().tbf_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamRequest), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().jh(), arrayOf([]), true))]), false));
    var tmp$ret$6 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var text = this_0.t11(tmp$ret$6, request);
    yield* tmp0.xbj_1.d5a(text, $completion);
    return Unit$instance;
  }
  *jbk(callback, $completion) {
    var tmp0 = this.fbk_1;
    var tmp2 = 'homeTimeline';
    var tmp4 = null == null || typeof null === 'string' ? null : THROW_CCE();
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.connect' call
    var callbacks = listOf(callback);
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.subscribe' call
    var id = tmp0.hbk();
    var request = new StreamRequest('connect', new StreamRequest$Body(id, tmp2, tmp4));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = callbacks.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      tmp0.ibk(id, element);
    }
    // Inline function 'work.socialhub.kmisskey.internal.Internal.toJson' call
    // Inline function 'kotlinx.serialization.json.Json.encodeToString' call
    var this_0 = Internal$getInstance().tbf_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamRequest), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().jh(), arrayOf([]), true))]), false));
    var tmp$ret$6 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var text = this_0.t11(tmp$ret$6, request);
    yield* tmp0.xbj_1.d5a(text, $completion);
    return Unit$instance;
  }
  *kbk(callback, $completion) {
    var tmp0 = this.fbk_1;
    var tmp2 = 'localTimeline';
    var tmp4 = null == null || typeof null === 'string' ? null : THROW_CCE();
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.connect' call
    var callbacks = listOf(callback);
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.subscribe' call
    var id = tmp0.hbk();
    var request = new StreamRequest('connect', new StreamRequest$Body(id, tmp2, tmp4));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = callbacks.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      tmp0.ibk(id, element);
    }
    // Inline function 'work.socialhub.kmisskey.internal.Internal.toJson' call
    // Inline function 'kotlinx.serialization.json.Json.encodeToString' call
    var this_0 = Internal$getInstance().tbf_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamRequest), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().jh(), arrayOf([]), true))]), false));
    var tmp$ret$6 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var text = this_0.t11(tmp$ret$6, request);
    yield* tmp0.xbj_1.d5a(text, $completion);
    return Unit$instance;
  }
  *lbk(callback, $completion) {
    var tmp0 = this.fbk_1;
    var tmp2 = 'globalTimeline';
    var tmp4 = null == null || typeof null === 'string' ? null : THROW_CCE();
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.connect' call
    var callbacks = listOf(callback);
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.subscribe' call
    var id = tmp0.hbk();
    var request = new StreamRequest('connect', new StreamRequest$Body(id, tmp2, tmp4));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = callbacks.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      tmp0.ibk(id, element);
    }
    // Inline function 'work.socialhub.kmisskey.internal.Internal.toJson' call
    // Inline function 'kotlinx.serialization.json.Json.encodeToString' call
    var this_0 = Internal$getInstance().tbf_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamRequest), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().jh(), arrayOf([]), true))]), false));
    var tmp$ret$6 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var text = this_0.t11(tmp$ret$6, request);
    yield* tmp0.xbj_1.d5a(text, $completion);
    return Unit$instance;
  }
  *mbk(noteId, callback, $completion) {
    var tmp0 = this.fbk_1;
    var tmp4 = null == null || typeof null === 'string' ? null : THROW_CCE();
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.subscribeToNote' call
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.subscribe' call
    var callbacks = listOf(callback);
    var request = new StreamRequest('subNote', new StreamRequest$Body(noteId, '', tmp4));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = callbacks.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      tmp0.ibk(noteId, element);
    }
    // Inline function 'work.socialhub.kmisskey.internal.Internal.toJson' call
    // Inline function 'kotlinx.serialization.json.Json.encodeToString' call
    var this_0 = Internal$getInstance().tbf_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamRequest), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().jh(), arrayOf([]), true))]), false));
    var tmp$ret$6 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var text = this_0.t11(tmp$ret$6, request);
    yield* tmp0.xbj_1.d5a(text, $completion);
    return Unit$instance;
  }
  nbk() {
    return new MisskeyStream$Unsubscribe(this, this.fbk_1);
  }
}
class StreamClient {
  constructor(uri) {
    this.wbj_1 = uri;
    this.xbj_1 = new WebsocketRequest();
    this.ybj_1 = false;
    this.zbj_1 = null;
    this.abk_1 = null;
    this.bbk_1 = null;
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.cbk_1 = LinkedHashMap.u7();
    this.xbj_1.b5a(this.wbj_1);
    this.xbj_1.s59_1 = StreamClient$StreamClient$slambda(this);
    this.xbj_1.u59_1 = StreamClient$StreamClient$lambda(this);
    this.xbj_1.v59_1 = StreamClient$StreamClient$lambda_0(this);
  }
  *h3a($completion) {
    yield* this.xbj_1.c5a($completion);
    return Unit$instance;
  }
  a9() {
    this.xbj_1.a9();
  }
  ibk(id, callback) {
    // Inline function 'kotlin.let' call
    var map = this.cbk_1;
    var tmp0_elvis_lhs = map.l6(id);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.collections.mutableListOf' call
      tmp = ArrayList.q4();
    } else {
      tmp = tmp0_elvis_lhs;
    }
    // Inline function 'kotlin.also' call
    var this_0 = tmp;
    this_0.p4(callback);
    // Inline function 'kotlin.collections.set' call
    map.w6(id, this_0);
  }
  *dbk(id, $completion) {
    // Inline function 'work.socialhub.kmisskey.stream.StreamClient.subscribe' call
    var type = 'unsubNote';
    // Inline function 'kotlin.collections.listOf' call
    var callbacks = emptyList();
    var request = new StreamRequest(type, new StreamRequest$Body(id, '', ''));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = callbacks.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      this.ibk(id, element);
    }
    // Inline function 'work.socialhub.kmisskey.internal.Internal.toJson' call
    // Inline function 'kotlinx.serialization.json.Json.encodeToString' call
    var this_0 = Internal$getInstance().tbf_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamRequest), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().jh(), arrayOf([]), false))]), false));
    var tmp$ret$6 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var text = this_0.t11(tmp$ret$6, request);
    yield* this.xbj_1.d5a(text, $completion);
    return Unit$instance;
  }
  obk(message) {
    // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
    // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
    var this_0 = Internal$getInstance().tbf_1;
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = this_0.p10();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyOnlyType), arrayOf([]), false))]), false));
    var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var response = this_0.u11(tmp$ret$2, message);
    if (response.i3b() === 'channel') {
      if (response.mb2().vbk_1 === 'note') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_3 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_4 = this_3.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_5 = serializer(this_4, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Note), arrayOf([]), false))]), false))]), false));
        var tmp$ret$6 = isInterface(this_5, KSerializer) ? this_5 : THROW_CCE();
        var noteType = this_3.u11(tmp$ret$6, message);
        var tmp0 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key = noteType.mb2().pbk_1;
        var events = (isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).l6(key);
        if (!(events == null) && events.r4() > 0) {
          var _iterator__ex2g4s = events.z3();
          while (_iterator__ex2g4s.a4()) {
            var event = _iterator__ex2g4s.b4();
            if (isInterface(event, TimelineCallback)) {
              var body = noteType.mb2().mb2();
              event.zbk(body);
            }
          }
        }
      }
      if (response.mb2().vbk_1 === 'reply') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_6 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_7 = this_6.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_8 = serializer(this_7, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Note), arrayOf([]), false))]), false))]), false));
        var tmp$ret$11 = isInterface(this_8, KSerializer) ? this_8 : THROW_CCE();
        var noteType_0 = this_6.u11(tmp$ret$11, message);
        var tmp0_0 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_0 = noteType_0.mb2().pbk_1;
        var events_0 = (isInterface(tmp0_0, KtMap) ? tmp0_0 : THROW_CCE()).l6(key_0);
        if (!(events_0 == null) && events_0.r4() > 0) {
          var _iterator__ex2g4s_0 = events_0.z3();
          while (_iterator__ex2g4s_0.a4()) {
            var event_0 = _iterator__ex2g4s_0.b4();
            if (isInterface(event_0, ReplayCallback)) {
              var body_0 = noteType_0.mb2().mb2();
              event_0.abl(body_0);
            }
          }
        }
      }
      if (response.mb2().vbk_1 === 'mention') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_9 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_10 = this_9.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_11 = serializer(this_10, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Note), arrayOf([]), false))]), false))]), false));
        var tmp$ret$16 = isInterface(this_11, KSerializer) ? this_11 : THROW_CCE();
        var noteType_1 = this_9.u11(tmp$ret$16, message);
        var tmp0_1 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_1 = noteType_1.mb2().pbk_1;
        var events_1 = (isInterface(tmp0_1, KtMap) ? tmp0_1 : THROW_CCE()).l6(key_1);
        if (!(events_1 == null) && events_1.r4() > 0) {
          var _iterator__ex2g4s_1 = events_1.z3();
          while (_iterator__ex2g4s_1.a4()) {
            var event_1 = _iterator__ex2g4s_1.b4();
            if (isInterface(event_1, MentionCallback)) {
              var body_1 = noteType_1.mb2().mb2();
              event_1.bbl(body_1);
            }
          }
        }
      }
      if (response.mb2().vbk_1 === 'renote') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_12 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_13 = this_12.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_14 = serializer(this_13, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Note), arrayOf([]), false))]), false))]), false));
        var tmp$ret$21 = isInterface(this_14, KSerializer) ? this_14 : THROW_CCE();
        var noteType_2 = this_12.u11(tmp$ret$21, message);
        var tmp0_2 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_2 = noteType_2.mb2().pbk_1;
        var events_2 = (isInterface(tmp0_2, KtMap) ? tmp0_2 : THROW_CCE()).l6(key_2);
        if (!(events_2 == null) && events_2.r4() > 0) {
          var _iterator__ex2g4s_2 = events_2.z3();
          while (_iterator__ex2g4s_2.a4()) {
            var event_2 = _iterator__ex2g4s_2.b4();
            if (isInterface(event_2, RenoteCallback)) {
              var body_2 = noteType_2.mb2().mb2();
              event_2.cbl(body_2);
            }
          }
        }
      }
      if (response.mb2().vbk_1 === 'followed') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_15 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_16 = this_15.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_17 = serializer(this_16, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(User), arrayOf([]), false))]), false))]), false));
        var tmp$ret$26 = isInterface(this_17, KSerializer) ? this_17 : THROW_CCE();
        var userType = this_15.u11(tmp$ret$26, message);
        var tmp0_3 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_3 = userType.mb2().pbk_1;
        var events_3 = (isInterface(tmp0_3, KtMap) ? tmp0_3 : THROW_CCE()).l6(key_3);
        if (!(events_3 == null) && events_3.r4() > 0) {
          var _iterator__ex2g4s_3 = events_3.z3();
          while (_iterator__ex2g4s_3.a4()) {
            var event_3 = _iterator__ex2g4s_3.b4();
            if (isInterface(event_3, FollowedCallback)) {
              var body_3 = userType.mb2().mb2();
              event_3.dbl(body_3);
            }
          }
        }
      }
      if (response.mb2().vbk_1 === 'notification') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_18 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_19 = this_18.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_20 = serializer(this_19, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Notification), arrayOf([]), false))]), false))]), false));
        var tmp$ret$31 = isInterface(this_20, KSerializer) ? this_20 : THROW_CCE();
        var notificationType = this_18.u11(tmp$ret$31, message);
        var tmp0_4 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_4 = notificationType.mb2().pbk_1;
        var events_4 = (isInterface(tmp0_4, KtMap) ? tmp0_4 : THROW_CCE()).l6(key_4);
        if (!(events_4 == null) && events_4.r4() > 0) {
          var _iterator__ex2g4s_4 = events_4.z3();
          while (_iterator__ex2g4s_4.a4()) {
            var event_4 = _iterator__ex2g4s_4.b4();
            if (isInterface(event_4, NotificationCallback)) {
              var body_4 = notificationType.mb2().mb2();
              event_4.ebl(body_4);
            }
          }
        }
      }
    } else if (response.i3b() === 'noteUpdated') {
      if (response.mb2().vbk_1 === 'reacted') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_21 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_22 = this_21.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_23 = serializer(this_22, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Reaction), arrayOf([]), false))]), false))]), false));
        var tmp$ret$36 = isInterface(this_23, KSerializer) ? this_23 : THROW_CCE();
        var reactionType = this_21.u11(tmp$ret$36, message);
        var tmp0_5 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_5 = reactionType.mb2().pbk_1;
        var events_5 = (isInterface(tmp0_5, KtMap) ? tmp0_5 : THROW_CCE()).l6(key_5);
        if (!(events_5 == null) && events_5.r4() > 0) {
          var _iterator__ex2g4s_5 = events_5.z3();
          while (_iterator__ex2g4s_5.a4()) {
            var event_5 = _iterator__ex2g4s_5.b4();
            if (isInterface(event_5, NoteCallback)) {
              var body_5 = reactionType.mb2().mb2();
              body_5.ob4_1 = response.mb2().ubk_1;
              event_5.wbk(body_5);
            }
          }
        }
      }
      if (response.mb2().vbk_1 === 'unreacted') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_24 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_25 = this_24.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_26 = serializer(this_25, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Reaction), arrayOf([]), false))]), false))]), false));
        var tmp$ret$41 = isInterface(this_26, KSerializer) ? this_26 : THROW_CCE();
        var reactionType_0 = this_24.u11(tmp$ret$41, message);
        var tmp0_6 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_6 = reactionType_0.mb2().pbk_1;
        var events_6 = (isInterface(tmp0_6, KtMap) ? tmp0_6 : THROW_CCE()).l6(key_6);
        if (!(events_6 == null) && events_6.r4() > 0) {
          var _iterator__ex2g4s_6 = events_6.z3();
          while (_iterator__ex2g4s_6.a4()) {
            var event_6 = _iterator__ex2g4s_6.b4();
            if (isInterface(event_6, NoteCallback)) {
              var body_6 = reactionType_0.mb2().mb2();
              body_6.ob4_1 = response.mb2().ubk_1;
              event_6.xbk(body_6);
            }
          }
        }
      }
      if (response.mb2().vbk_1 === 'deleted') {
        // Inline function 'work.socialhub.kmisskey.internal.Internal.fromJson' call
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_27 = Internal$getInstance().tbf_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_28 = this_27.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_29 = serializer(this_28, createKType(getKClass(StreamResponse), arrayOf([createInvariantKTypeProjection(createKType(getKClass(StreamResponse$BodyWithBody), arrayOf([createInvariantKTypeProjection(createKType(getKClass(DeletedNote), arrayOf([]), false))]), false))]), false));
        var tmp$ret$46 = isInterface(this_29, KSerializer) ? this_29 : THROW_CCE();
        var deleteNoteType = this_27.u11(tmp$ret$46, message);
        var tmp0_7 = this.cbk_1;
        // Inline function 'kotlin.collections.get' call
        var key_7 = deleteNoteType.mb2().pbk_1;
        var events_7 = (isInterface(tmp0_7, KtMap) ? tmp0_7 : THROW_CCE()).l6(key_7);
        if (!(events_7 == null) && events_7.r4() > 0) {
          var _iterator__ex2g4s_7 = events_7.z3();
          while (_iterator__ex2g4s_7.a4()) {
            var event_7 = _iterator__ex2g4s_7.b4();
            if (isInterface(event_7, NoteCallback)) {
              var body_7 = deleteNoteType.mb2().mb2();
              body_7.gat_1 = response.mb2().ubk_1;
              event_7.ybk(body_7);
            }
          }
        }
      }
    }
  }
  hbk() {
    var tmp = numberRangeToNumber(1, 16);
    return joinToString(tmp, '', VOID, VOID, VOID, VOID, StreamClient$StreamClient$randomId$lambda);
  }
}
class FollowedCallback {}
class MentionCallback {}
class NoteCallback {}
class NotificationCallback {}
class RenoteCallback {}
class ReplayCallback {}
class TimelineCallback {}
class StreamRequest$Body$Companion {
  constructor() {
    StreamRequest$Body$Companion$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamRequest.Body', null, 3);
    tmp0_serialDesc.q1c('id', false);
    tmp0_serialDesc.q1c('channel', false);
    tmp0_serialDesc.q1c('params', true);
    this.fbl_1 = tmp0_serialDesc;
  }
  gbl(typeSerial0) {
    return StreamRequest$Body$$serializer.jbl(typeSerial0);
  }
  s1d(typeParamsSerializers) {
    return this.gbl(typeParamsSerializers[0]);
  }
}
class StreamRequest$Body$$serializer {
  constructor() {
    return new.target.kbl();
  }
  static kbl() {
    var $this = createThis(this);
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamRequest.Body', $this, 3);
    tmp0_serialDesc.q1c('id', false);
    tmp0_serialDesc.q1c('channel', false);
    tmp0_serialDesc.q1c('params', true);
    $this.hbl_1 = tmp0_serialDesc;
    return $this;
  }
  lbl(encoder, value) {
    var tmp0_desc = this.hbl_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    tmp1_output.t16(tmp0_desc, 0, value.mbl_1);
    tmp1_output.t16(tmp0_desc, 1, value.nbl_1);
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.obl_1 == null)) {
      tmp1_output.w16(tmp0_desc, 2, this.ibl_1, value.obl_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.lbl(encoder, tmp instanceof StreamRequest$Body ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.hbl_1;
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
      tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, this.ibl_1, tmp6_local2);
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
            tmp6_local2 = tmp7_input.s15(tmp0_desc, 2, this.ibl_1, tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp7_input.f15(tmp0_desc);
    return StreamRequest$Body.pbl(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  }
  e10() {
    return this.hbl_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), get_nullable(this.ibl_1)];
  }
  h1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.ibl_1];
  }
  static jbl(typeSerial0) {
    var $this = this.kbl();
    $this.ibl_1 = typeSerial0;
    return $this;
  }
}
class StreamRequest$Body {
  constructor(id, channel, params) {
    StreamRequest$Body$Companion$getInstance();
    params = params === VOID ? null : params;
    StreamRequest$Body$static_init();
    this.mbl_1 = id;
    this.nbl_1 = channel;
    this.obl_1 = params;
  }
  static pbl(seen0, id, channel, params, serializationConstructorMarker) {
    StreamRequest$Body$Companion$getInstance();
    StreamRequest$Body$static_init();
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, StreamRequest$Body$Companion$getInstance().fbl_1);
    }
    var $this = createThis(this);
    $this.mbl_1 = id;
    $this.nbl_1 = channel;
    if (0 === (seen0 & 4))
      $this.obl_1 = null;
    else
      $this.obl_1 = params;
    return $this;
  }
}
class StreamRequest$Companion {
  constructor() {
    StreamRequest$Companion$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamRequest', null, 2);
    tmp0_serialDesc.q1c('type', false);
    tmp0_serialDesc.q1c('body', false);
    this.qbl_1 = tmp0_serialDesc;
  }
  gbl(typeSerial0) {
    return StreamRequest$$serializer.tbl(typeSerial0);
  }
  s1d(typeParamsSerializers) {
    return this.gbl(typeParamsSerializers[0]);
  }
}
class StreamRequest$$serializer {
  constructor() {
    return new.target.ubl();
  }
  static ubl() {
    var $this = createThis(this);
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamRequest', $this, 2);
    tmp0_serialDesc.q1c('type', false);
    tmp0_serialDesc.q1c('body', false);
    $this.rbl_1 = tmp0_serialDesc;
    return $this;
  }
  vbl(encoder, value) {
    var tmp0_desc = this.rbl_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    tmp1_output.t16(tmp0_desc, 0, value.wbl_1);
    tmp1_output.v16(tmp0_desc, 1, StreamRequest$Body$$serializer.jbl(this.sbl_1), value.xbl_1);
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.vbl(encoder, tmp instanceof StreamRequest ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.rbl_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.e15(tmp0_desc);
    if (tmp6_input.t15()) {
      tmp4_local0 = tmp6_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.q15(tmp0_desc, 1, StreamRequest$Body$$serializer.jbl(this.sbl_1), tmp5_local1);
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
            tmp5_local1 = tmp6_input.q15(tmp0_desc, 1, StreamRequest$Body$$serializer.jbl(this.sbl_1), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp6_input.f15(tmp0_desc);
    return StreamRequest.ybl(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  }
  e10() {
    return this.rbl_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StreamRequest$Body$$serializer.jbl(this.sbl_1)];
  }
  h1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.sbl_1];
  }
  static tbl(typeSerial0) {
    var $this = this.ubl();
    $this.sbl_1 = typeSerial0;
    return $this;
  }
}
class StreamRequest {
  constructor(type, body) {
    StreamRequest$Companion$getInstance();
    StreamRequest$static_init();
    this.wbl_1 = type;
    this.xbl_1 = body;
  }
  static ybl(seen0, type, body, serializationConstructorMarker) {
    StreamRequest$Companion$getInstance();
    StreamRequest$static_init();
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, StreamRequest$Companion$getInstance().qbl_1);
    }
    var $this = createThis(this);
    $this.wbl_1 = type;
    $this.xbl_1 = body;
    return $this;
  }
}
class StreamResponse$BodyOnlyType$Companion {}
class StreamResponse$BodyOnlyType$$serializer {
  constructor() {
    StreamResponse$BodyOnlyType$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamResponse.BodyOnlyType', this, 2);
    tmp0_serialDesc.q1c('id', true);
    tmp0_serialDesc.q1c('type', true);
    this.zbl_1 = tmp0_serialDesc;
  }
  abm(encoder, value) {
    var tmp0_desc = this.zbl_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.ubk_1 == null)) {
      tmp1_output.w16(tmp0_desc, 0, StringSerializer$getInstance(), value.ubk_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.vbk_1 == null)) {
      tmp1_output.w16(tmp0_desc, 1, StringSerializer$getInstance(), value.vbk_1);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.abm(encoder, tmp instanceof StreamResponse$BodyOnlyType ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.zbl_1;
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
    return StreamResponse$BodyOnlyType.bbm(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  }
  e10() {
    return this.zbl_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class StreamResponse$BodyWithBody$Companion {
  constructor() {
    StreamResponse$BodyWithBody$Companion$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamResponse.BodyWithBody', null, 3);
    tmp0_serialDesc.q1c('id', true);
    tmp0_serialDesc.q1c('type', true);
    tmp0_serialDesc.q1c('body', false);
    this.cbm_1 = tmp0_serialDesc;
  }
  dbm(typeSerial0) {
    return StreamResponse$BodyWithBody$$serializer.gbm(typeSerial0);
  }
  s1d(typeParamsSerializers) {
    return this.dbm(typeParamsSerializers[0]);
  }
}
class StreamResponse$BodyWithBody$$serializer {
  constructor() {
    return new.target.hbm();
  }
  static hbm() {
    var $this = createThis(this);
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamResponse.BodyWithBody', $this, 3);
    tmp0_serialDesc.q1c('id', true);
    tmp0_serialDesc.q1c('type', true);
    tmp0_serialDesc.q1c('body', false);
    $this.ebm_1 = tmp0_serialDesc;
    return $this;
  }
  ibm(encoder, value) {
    var tmp0_desc = this.ebm_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.pbk_1 == null)) {
      tmp1_output.w16(tmp0_desc, 0, StringSerializer$getInstance(), value.pbk_1);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.qbk_1 == null)) {
      tmp1_output.w16(tmp0_desc, 1, StringSerializer$getInstance(), value.qbk_1);
    }
    tmp1_output.v16(tmp0_desc, 2, this.fbm_1, value.mb2());
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.ibm(encoder, tmp instanceof StreamResponse$BodyWithBody ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.ebm_1;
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
      tmp6_local2 = tmp7_input.q15(tmp0_desc, 2, this.fbm_1, tmp6_local2);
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
            tmp6_local2 = tmp7_input.q15(tmp0_desc, 2, this.fbm_1, tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp7_input.f15(tmp0_desc);
    return StreamResponse$BodyWithBody.jbm(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  }
  e10() {
    return this.ebm_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), this.fbm_1];
  }
  h1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.fbm_1];
  }
  static gbm(typeSerial0) {
    var $this = this.hbm();
    $this.fbm_1 = typeSerial0;
    return $this;
  }
}
class StreamResponse$BodyOnlyType {
  constructor() {
    this.ubk_1 = null;
    this.vbk_1 = null;
  }
  static bbm(seen0, id, type, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, StreamResponse$BodyOnlyType$$serializer$getInstance().zbl_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.ubk_1 = null;
    else
      $this.ubk_1 = id;
    if (0 === (seen0 & 2))
      $this.vbk_1 = null;
    else
      $this.vbk_1 = type;
    return $this;
  }
}
class StreamResponse$BodyWithBody {
  constructor() {
    StreamResponse$BodyWithBody$Companion$getInstance();
    StreamResponse$BodyWithBody$static_init();
    this.pbk_1 = null;
    this.qbk_1 = null;
  }
  mb2() {
    var tmp = this.rbk_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('body');
    }
  }
  static jbm(seen0, id, type, body, serializationConstructorMarker) {
    StreamResponse$BodyWithBody$Companion$getInstance();
    StreamResponse$BodyWithBody$static_init();
    if (!(4 === (4 & seen0))) {
      throwMissingFieldException(seen0, 4, StreamResponse$BodyWithBody$Companion$getInstance().cbm_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.pbk_1 = null;
    else
      $this.pbk_1 = id;
    if (0 === (seen0 & 2))
      $this.qbk_1 = null;
    else
      $this.qbk_1 = type;
    $this.rbk_1 = body;
    return $this;
  }
}
class StreamResponse$Companion {
  constructor() {
    StreamResponse$Companion$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamResponse', null, 2);
    tmp0_serialDesc.q1c('type', false);
    tmp0_serialDesc.q1c('body', false);
    this.kbm_1 = tmp0_serialDesc;
  }
  gbl(typeSerial0) {
    return StreamResponse$$serializer.nbm(typeSerial0);
  }
  s1d(typeParamsSerializers) {
    return this.gbl(typeParamsSerializers[0]);
  }
}
class StreamResponse$$serializer {
  constructor() {
    return new.target.obm();
  }
  static obm() {
    var $this = createThis(this);
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kmisskey.stream.model.StreamResponse', $this, 2);
    tmp0_serialDesc.q1c('type', false);
    tmp0_serialDesc.q1c('body', false);
    $this.lbm_1 = tmp0_serialDesc;
    return $this;
  }
  pbm(encoder, value) {
    var tmp0_desc = this.lbm_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    tmp1_output.t16(tmp0_desc, 0, value.i3b());
    tmp1_output.v16(tmp0_desc, 1, this.mbm_1, value.mb2());
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.pbm(encoder, tmp instanceof StreamResponse ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.lbm_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.e15(tmp0_desc);
    if (tmp6_input.t15()) {
      tmp4_local0 = tmp6_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.q15(tmp0_desc, 1, this.mbm_1, tmp5_local1);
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
            tmp5_local1 = tmp6_input.q15(tmp0_desc, 1, this.mbm_1, tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp6_input.f15(tmp0_desc);
    return StreamResponse.qbm(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  }
  e10() {
    return this.lbm_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), this.mbm_1];
  }
  h1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.mbm_1];
  }
  static nbm(typeSerial0) {
    var $this = this.obm();
    $this.mbm_1 = typeSerial0;
    return $this;
  }
}
class StreamResponse {
  constructor() {
    StreamResponse$Companion$getInstance();
    StreamResponse$static_init();
  }
  i3b() {
    var tmp = this.sbk_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('type');
    }
  }
  mb2() {
    var tmp = this.tbk_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('body');
    }
  }
  static qbm(seen0, type, body, serializationConstructorMarker) {
    StreamResponse$Companion$getInstance();
    StreamResponse$static_init();
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, StreamResponse$Companion$getInstance().kbm_1);
    }
    var $this = createThis(this);
    $this.sbk_1 = type;
    $this.tbk_1 = body;
    return $this;
  }
}
//endregion
function StreamClient$StreamClient$slambda(this$0) {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    this$0.obk(it);
    return Unit$instance;
  }), 1);
}
function StreamClient$StreamClient$lambda(this$0) {
  return (it) => {
    this$0.ybj_1 = true;
    var tmp0_safe_receiver = this$0.zbj_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver();
    return Unit$instance;
  };
}
function StreamClient$StreamClient$lambda_0(this$0) {
  return (it) => {
    this$0.ybj_1 = false;
    var tmp0_safe_receiver = this$0.abk_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver();
    return Unit$instance;
  };
}
function StreamClient$StreamClient$randomId$lambda(it) {
  return toString_0(Random$Default$getInstance().is(0, 16), 16);
}
var StreamRequest$Body$Companion$instance;
function StreamRequest$Body$Companion$getInstance() {
  StreamRequest$Body$static_init();
  return StreamRequest$Body$Companion$instance;
}
var StreamRequest$Body$static_init_state;
function StreamRequest$Body$static_init() {
  var state = StreamRequest$Body$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(StreamRequest$Body);
  }
  StreamRequest$Body$static_init_state = 0;
  try {
    if (StreamRequest$Body$Companion$instance === VOID)
      new StreamRequest$Body$Companion();
  } catch ($p) {
    var reason = $p;
    StreamRequest$Body$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var StreamRequest$Companion$instance;
function StreamRequest$Companion$getInstance() {
  StreamRequest$static_init();
  return StreamRequest$Companion$instance;
}
var StreamRequest$static_init_state;
function StreamRequest$static_init() {
  var state = StreamRequest$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(StreamRequest);
  }
  StreamRequest$static_init_state = 0;
  try {
    if (StreamRequest$Companion$instance === VOID)
      new StreamRequest$Companion();
  } catch ($p) {
    var reason = $p;
    StreamRequest$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var StreamResponse$BodyOnlyType$Companion$instance;
var StreamResponse$BodyOnlyType$$serializer$instance;
function StreamResponse$BodyOnlyType$$serializer$getInstance() {
  if (StreamResponse$BodyOnlyType$$serializer$instance === VOID)
    new StreamResponse$BodyOnlyType$$serializer();
  return StreamResponse$BodyOnlyType$$serializer$instance;
}
var StreamResponse$BodyWithBody$Companion$instance;
function StreamResponse$BodyWithBody$Companion$getInstance() {
  StreamResponse$BodyWithBody$static_init();
  return StreamResponse$BodyWithBody$Companion$instance;
}
var StreamResponse$BodyWithBody$static_init_state;
function StreamResponse$BodyWithBody$static_init() {
  var state = StreamResponse$BodyWithBody$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(StreamResponse$BodyWithBody);
  }
  StreamResponse$BodyWithBody$static_init_state = 0;
  try {
    if (StreamResponse$BodyWithBody$Companion$instance === VOID)
      new StreamResponse$BodyWithBody$Companion();
  } catch ($p) {
    var reason = $p;
    StreamResponse$BodyWithBody$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var StreamResponse$Companion$instance;
function StreamResponse$Companion$getInstance() {
  StreamResponse$static_init();
  return StreamResponse$Companion$instance;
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
//region block: post-declaration
initMetadataForClass(MisskeyStream$Unsubscribe, 'Unsubscribe', VOID, VOID, VOID, [0, 1]);
initMetadataForClass(MisskeyStream, 'MisskeyStream', VOID, VOID, VOID, [0, 1, 2]);
initMetadataForClass(StreamClient, 'StreamClient', VOID, VOID, VOID, [0, 1]);
initMetadataForInterface(FollowedCallback, 'FollowedCallback');
initMetadataForInterface(MentionCallback, 'MentionCallback');
initMetadataForInterface(NoteCallback, 'NoteCallback');
initMetadataForInterface(NotificationCallback, 'NotificationCallback');
initMetadataForInterface(RenoteCallback, 'RenoteCallback');
initMetadataForInterface(ReplayCallback, 'ReplayCallback');
initMetadataForInterface(TimelineCallback, 'TimelineCallback');
initMetadataForCompanion(StreamRequest$Body$Companion, VOID, [SerializerFactory]);
initMetadataForClass(StreamRequest$Body$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamRequest$Body, 'Body', VOID, VOID, VOID, VOID, VOID, {0: StreamRequest$Body$Companion$getInstance});
initMetadataForCompanion(StreamRequest$Companion, VOID, [SerializerFactory]);
initMetadataForClass(StreamRequest$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamRequest, 'StreamRequest', VOID, VOID, VOID, VOID, VOID, {0: StreamRequest$Companion$getInstance});
initMetadataForCompanion(StreamResponse$BodyOnlyType$Companion);
protoOf(StreamResponse$BodyOnlyType$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(StreamResponse$BodyOnlyType$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForCompanion(StreamResponse$BodyWithBody$Companion, VOID, [SerializerFactory]);
initMetadataForClass(StreamResponse$BodyWithBody$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamResponse$BodyOnlyType, 'BodyOnlyType', StreamResponse$BodyOnlyType, VOID, VOID, VOID, VOID, {0: StreamResponse$BodyOnlyType$$serializer$getInstance});
initMetadataForClass(StreamResponse$BodyWithBody, 'BodyWithBody', StreamResponse$BodyWithBody, VOID, VOID, VOID, VOID, {0: StreamResponse$BodyWithBody$Companion$getInstance});
initMetadataForCompanion(StreamResponse$Companion, VOID, [SerializerFactory]);
initMetadataForClass(StreamResponse$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamResponse, 'StreamResponse', StreamResponse, VOID, VOID, VOID, VOID, {0: StreamResponse$Companion$getInstance});
//endregion
//region block: init
StreamRequest$Body$static_init_state = 1;
StreamRequest$static_init_state = 1;
StreamResponse$BodyOnlyType$Companion$instance = new StreamResponse$BodyOnlyType$Companion();
StreamResponse$BodyWithBody$static_init_state = 1;
StreamResponse$static_init_state = 1;
//endregion
//region block: exports
export {
  FollowedCallback as FollowedCallbackxfh6i2mailr1,
  MentionCallback as MentionCallback336uk7avkaz7s,
  NoteCallback as NoteCallback22ng444g2mtny,
  NotificationCallback as NotificationCallback269dmfu382ukl,
  RenoteCallback as RenoteCallbackfhq7o9n7653c,
  ReplayCallback as ReplayCallback28v5qhcl80pj5,
  TimelineCallback as TimelineCallback1twaem29l4nd,
  StreamRequest$Body as StreamRequest$Body3r1jl1su96kjc,
  StreamRequest as StreamRequest17xlyeyhi3si7,
  MisskeyStream as MisskeyStream2uo41hjrnn5mm,
};
//endregion

//# sourceMappingURL=kmisskey-stream.mjs.map
