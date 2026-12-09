import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  Enum3alwj03lh1n41 as Enum,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  VOID3gxj6tk5isa35 as VOID,
  split2bvyvnrlcifjv as split,
  lastOrNull1aq5oz189qoe1 as lastOrNull,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString,
  ArrayList3it5z8td81qkl as ArrayList,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  copyToArray2j022khrow2yi as copyToArray,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  first58ocm7j58k3q as first,
  closeFinally1sadm0w9gt3u4 as closeFinally,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  PrimitiveClasses$getInstance13wbaztpz3e2d as PrimitiveClasses$getInstance,
  isByteArray4nnzfn1x4o3w as isByteArray,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  decodeToString1x4faah2liw2p as decodeToString,
  constructCallableReference23y65rf941mch as constructCallableReference,
  lazy2hsh8ze7j6ikd as lazy,
  KProperty1ca4yb4wlo496 as KProperty1,
  getPropertyCallableRef3hckxc0xueiaj as getPropertyCallableRef,
  isBlank1dvkhjjvox3p0 as isBlank,
  startsWith26w8qjqapeeq6 as startsWith,
  orPromise1iucc2to2udt2 as orPromise,
  RuntimeException1r3t0zl97011n as RuntimeException,
  $3l5vvh8yg0ier as $,
} from './kotlin-kotlin-stdlib.mjs';
import { toByteArray1i3ns5jnoqlv6 as toByteArray } from './ktor-ktor-io.mjs';
import {
  ContentType$Text$getInstance2n0fbbag7eq4k as ContentType$Text$getInstance,
  ContentType$Image$getInstance2m1rm2vxrh8my as ContentType$Image$getInstance,
  ContentType$Video$getInstance1fh8aeg6yml64 as ContentType$Video$getInstance,
  ContentType1svlpabm9v7iz as ContentType,
  ContentType$Application$getInstance3vhi2qmce4cj0 as ContentType$Application$getInstance,
  URLBuilder1nlnzfhn643pn as URLBuilder,
  takeFromkqlcz7c6dx2r as takeFrom,
  ContentType$MultiPart$getInstance5h1nld8q49pe as ContentType$MultiPart$getInstance,
  contentType1lwcfjsjo0z8g as contentType,
  Headers$Companion$getInstance72dans54qq1a as Headers$Companion$getInstance,
  HeadersBuilder3h7sn3kkvu98m as HeadersBuilder,
  append2z8giuo6jcxrf as append,
  OutgoingContent3t2ohmyam9o76 as OutgoingContent,
  NullBody$instance22vwyocs8eppk as NullBody$instance,
  Parameters$Companion$getInstance25cbdbruarm2m as Parameters$Companion$getInstance,
  ParametersBuilder1ry9ntvvg567r as ParametersBuilder,
  HttpMethod$Companion$getInstance29j9s2wnmk34z as HttpMethod$Companion$getInstance,
  ByteArrayContent9zol65b22hp0 as ByteArrayContent,
  Urlowwyg1lanrqp as Url,
} from './ktor-ktor-http.mjs';
import {
  HttpClient3584jcajl7sef as HttpClient,
  HttpRequestBuilder15f2nnx9sjuv1 as HttpRequestBuilder,
  url1ln4fngdmzeq5 as url,
  headers24pki7ce1busg as headers,
  timeout39ggydbhmf7b9 as timeout,
  FormBuilder2h86ly8mj760k as FormBuilder,
  formData16t43gxqji6d8 as formData,
  MultiPartFormDataContent67pixgga9hu4 as MultiPartFormDataContent,
  FormDataContent25s3w8cik3m7q as FormDataContent,
  HttpStatement3zxb33q8lku as HttpStatement,
  ProxyBuilder$instance1fqpnkd31ded1 as ProxyBuilder$instance,
} from './ktor-ktor-client-core.mjs';
import {
  TypeInfo2nbxsuf4v8os2 as TypeInfo,
  toMap1agg4casweo9p as toMap,
} from './ktor-ktor-utils.mjs';
import { Jsonsmkyu9xjl7fv as Json } from './kotlinx-serialization-kotlinx-serialization-json.mjs';
import {
  CompletableDeferred2lnqvsbvx74d3 as CompletableDeferred,
  Job$Key$instancepi2bbb0csu5f as Job$Key$instance,
  launch1c91vkjzdi9sd as launch,
  cancel36mj9lv3a0whl as cancel,
  Dispatchers$getInstance128lm494a5r5s as Dispatchers$getInstance,
  SupervisorJobythnfxkr3jxc as SupervisorJob,
  CoroutineScopelux7s7zphw7e as CoroutineScope,
} from './kotlinx-coroutines-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class HttpParameter$Type extends Enum {}
class HttpParameter$Companion {
  l57(key, value) {
    return new HttpParameter(HttpParameter$Type$QUERY$getInstance(), key, value);
  }
  m57(key, value) {
    return new HttpParameter(HttpParameter$Type$PARAM$getInstance(), key, value);
  }
  n57(key, fileName, fileBody) {
    return new HttpParameter(HttpParameter$Type$FILE$getInstance(), key, null, fileName, fileBody);
  }
  o57(json) {
    return new HttpParameter(HttpParameter$Type$JSON$getInstance(), 'json', null, 'file.json', toByteArray(json));
  }
}
class HttpParameter {
  constructor(type, key, value, fileName, fileBody) {
    value = value === VOID ? null : value;
    fileName = fileName === VOID ? null : fileName;
    fileBody = fileBody === VOID ? null : fileBody;
    this.p57_1 = type;
    this.q57_1 = key;
    this.r57_1 = value;
    this.s57_1 = fileName;
    this.t57_1 = fileBody;
  }
  u57() {
    var tmp0_safe_receiver = this.s57_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, ['.']);
    return tmp1_safe_receiver == null ? null : lastOrNull(tmp1_safe_receiver);
  }
  v57() {
    switch (this.u57()) {
      case 'txt':
        return ContentType$Text$getInstance().e43_1;
      case 'html':
        return ContentType$Text$getInstance().h43_1;
      case 'css':
        return ContentType$Text$getInstance().f43_1;
      case 'csv':
        return ContentType$Text$getInstance().g43_1;
      case 'jpg':
      case 'jpeg':
        return ContentType$Image$getInstance().l42_1;
      case 'png':
        return ContentType$Image$getInstance().n42_1;
      case 'gif':
        return ContentType$Image$getInstance().i42_1;
      case 'svg':
        return ContentType$Image$getInstance().o42_1;
      case 'mpeg':
        return ContentType$Video$getInstance().p43_1;
      case 'mp4':
        return ContentType$Video$getInstance().q43_1;
      case 'mov':
        return ContentType$Video$getInstance().s43_1;
      case 'webm':
        return ContentType.b41('video', 'webm');
      case 'json':
        return ContentType$Application$getInstance().j41_1;
      case 'xml':
        return ContentType$Application$getInstance().p41_1;
      case 'zip':
        return ContentType$Application$getInstance().s41_1;
      case 'pdf':
        return ContentType$Application$getInstance().v41_1;
    }
    return ContentType$Application$getInstance().m41_1;
  }
}
class HttpRequest {
  constructor() {
    this.w57_1 = 'https';
    this.x57_1 = null;
    this.y57_1 = null;
    this.z57_1 = null;
    this.a58_1 = null;
    this.b58_1 = null;
    this.c58_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableListOf' call
    this.d58_1 = ArrayList.q4();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.e58_1 = LinkedHashMap.u7();
    this.f58_1 = false;
    this.g58_1 = false;
    this.h58_1 = true;
    this.i58_1 = false;
    this.j58_1 = null;
    this.k58_1 = null;
    this.l58_1 = null;
  }
  o58(path) {
    // Inline function 'kotlin.also' call
    this.y57_1 = path;
    return this;
  }
  p58(url) {
    // Inline function 'kotlin.also' call
    this.a58_1 = url;
    return this;
  }
  q58(accept) {
    // Inline function 'kotlin.also' call
    this.b58_1 = accept;
    return this;
  }
  r58(key, value) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.set' call
    this.e58_1.w6(key, value);
    return this;
  }
  s58(forceMultipartFormData) {
    // Inline function 'kotlin.also' call
    this.f58_1 = forceMultipartFormData;
    return this;
  }
  t58(forceApplicationFormUrlEncoded) {
    // Inline function 'kotlin.also' call
    this.g58_1 = forceApplicationFormUrlEncoded;
    return this;
  }
  u58(followRedirect) {
    // Inline function 'kotlin.also' call
    this.h58_1 = followRedirect;
    return this;
  }
  v58(skipSSLValidation) {
    // Inline function 'kotlin.also' call
    this.i58_1 = skipSSLValidation;
    return this;
  }
  w58(key, value) {
    // Inline function 'kotlin.also' call
    this.d58_1.p4(HttpParameter$Companion$instance.l57(key, toString(value)));
    return this;
  }
  x58(queries) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = queries.d5().z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      // Inline function 'kotlin.collections.component1' call
      var k = element.e5();
      // Inline function 'kotlin.collections.component2' call
      var v = element.f5();
      this.w58(k, v);
    }
    return this;
  }
  y58(key, value) {
    // Inline function 'kotlin.also' call
    this.d58_1.p4(HttpParameter$Companion$instance.m57(key, toString(value)));
    return this;
  }
  z58(params) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = params.d5().z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      // Inline function 'kotlin.collections.component1' call
      var k = element.e5();
      // Inline function 'kotlin.collections.component2' call
      var v = element.f5();
      this.y58(k, v);
    }
    return this;
  }
  n57(key, fileName, fileBody) {
    // Inline function 'kotlin.also' call
    this.d58_1.p4(HttpParameter$Companion$instance.n57(key, fileName, fileBody));
    return this;
  }
  o57(json) {
    // Inline function 'kotlin.also' call
    this.d58_1.p4(HttpParameter$Companion$instance.o57(json));
    return this;
  }
  *a59($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().z48_1, $completion);
  }
  *b59($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().a49_1, $completion);
  }
  *c59($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().b49_1, $completion);
  }
  *d59($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().d49_1, $completion);
  }
  *e59($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().c49_1, $completion);
  }
}
class HttpResponse$Companion {
  constructor() {
    HttpResponse$Companion$instance = this;
    this.m58_1 = Json(VOID, HttpResponse$Companion$HttpResponse$Companion$mapper$lambda);
  }
  *n58(response, $completion) {
    var tmp = response.e4r().x4b_1;
    var tmp_0 = toMap(response.y48());
    // Inline function 'io.ktor.client.call.body' call
    var tmp_1 = response.c4r();
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp_2 = PrimitiveClasses$getInstance().nh();
    var tmp_3 = !(null == null) && isByteArray(null);
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_4;
    try {
      tmp_4 = createKType(PrimitiveClasses$getInstance().nh(), arrayOf([]), false);
    } catch ($p) {
      var tmp_5;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_5 = null;
      } else {
        throw $p;
      }
      tmp_4 = tmp_5;
    }
    var tmp$ret$2 = tmp_4;
    var tmp$ret$1 = new TypeInfo(tmp_2, tmp_3, tmp$ret$2);
    var tmp_6 = ensureNotNull(yield* tmp_1.b4r(tmp$ret$1, $completion));
    var tmp$ret$0 = isByteArray(tmp_6) ? tmp_6 : THROW_CCE();
    return new HttpResponse(tmp, tmp_0, tmp$ret$0);
  }
}
class HttpResponse {
  constructor(status, headers, body) {
    HttpResponse$Companion$getInstance();
    HttpResponse$static_init();
    this.f59_1 = status;
    this.g59_1 = headers;
    this.h59_1 = body;
    this.i59_1 = lazy(HttpResponse$HttpResponse$stringBody$delegate$lambda(this));
  }
  j59() {
    var tmp0 = this.i59_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('stringBody', 1, tmp, HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf(), null);
    return tmp0.f5();
  }
}
class WebsocketRequest {
  constructor() {
    this.k59_1 = 'ws';
    this.l59_1 = null;
    this.m59_1 = null;
    this.n59_1 = null;
    this.o59_1 = null;
    this.p59_1 = null;
    this.q59_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.r59_1 = LinkedHashMap.u7();
    this.s59_1 = WebsocketRequest$WebsocketRequest$textListener$slambda();
    this.t59_1 = WebsocketRequest$WebsocketRequest$bytesListener$slambda();
    this.u59_1 = WebsocketRequest$WebsocketRequest$onOpenListener$lambda;
    this.v59_1 = WebsocketRequest$WebsocketRequest$onCloseListener$lambda;
    this.w59_1 = WebsocketRequest$WebsocketRequest$onErrorListener$lambda;
    this.x59_1 = null;
    this.y59_1 = CompletableDeferred();
    this.z59_1 = false;
    this.a5a_1 = CoroutineScope(Dispatchers$getInstance().e2k_1.mq(SupervisorJob()));
  }
  b5a(url) {
    // Inline function 'kotlin.also' call
    this.o59_1 = url;
    return this;
  }
  r58(key, value) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.set' call
    this.r59_1.w6(key, value);
    return this;
  }
  *c5a($completion) {
    return yield* /*#__NOINLINE__*/WebsocketRequest$start(this, $completion);
  }
  a9() {
    if (!this.z59_1) {
      this.z59_1 = true;
      this.v59_1(this);
    }
    var tmp0_safe_receiver = this.x59_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.close();
    }
    this.x59_1 = null;
    this.y59_1.s2f(Unit$instance);
    cancel(this.a5a_1);
  }
  *d5a(text, $completion) {
    var tmp0_elvis_lhs = this.x59_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException.k1('WebSocket is not connected');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var socket = tmp;
    socket.send(text);
    return Unit$instance;
  }
}
//endregion
var HttpParameter$Type$static_init_state;
function HttpParameter$Type$static_init() {
  var state = HttpParameter$Type$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HttpParameter$Type);
  }
  HttpParameter$Type$static_init_state = 0;
  try {
    HttpParameter$Type$QUERY$instance = new HttpParameter$Type('QUERY', 0);
    HttpParameter$Type$PARAM$instance = new HttpParameter$Type('PARAM', 1);
    HttpParameter$Type$FILE$instance = new HttpParameter$Type('FILE', 2);
    HttpParameter$Type$JSON$instance = new HttpParameter$Type('JSON', 3);
  } catch ($p) {
    var reason = $p;
    HttpParameter$Type$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var HttpParameter$Type$QUERY$instance;
var HttpParameter$Type$PARAM$instance;
var HttpParameter$Type$FILE$instance;
var HttpParameter$Type$JSON$instance;
function HttpParameter$Type$QUERY$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$QUERY$instance;
}
function HttpParameter$Type$PARAM$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$PARAM$instance;
}
function HttpParameter$Type$FILE$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$FILE$instance;
}
function HttpParameter$Type$JSON$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$JSON$instance;
}
var HttpParameter$Companion$instance;
function *HttpRequest$proceed($this, method, $completion) {
  var req = $this;
  var tmp0 = HttpClient(HttpRequest$HttpRequest$proceed$lambda(req));
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.use' call
    var exception = null;
    try {
      var tmp0_safe_receiver = $this.b58_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.set' call
        $this.e58_1.w6('Accept', tmp0_safe_receiver);
      }
      var tmp1_safe_receiver = $this.c58_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp0_0 = $this.e58_1;
        // Inline function 'kotlin.collections.set' call
        var key = 'User-Agent';
        tmp0_0.w6(key, tmp1_safe_receiver);
      }
      var tmp = HttpResponse$Companion$getInstance();
      // Inline function 'io.ktor.client.request.request' call
      // Inline function 'kotlin.apply' call
      var this_0 = new HttpRequestBuilder();
      this_0.b4q_1 = method;
      if (!(req.a58_1 == null)) {
        // Inline function 'kotlin.checkNotNull' call
        var tmp0_1 = req.a58_1;
        var tmp$ret$12;
        $l$block: {
          // Inline function 'kotlin.checkNotNull' call
          if (tmp0_1 == null) {
            var message = 'Required value was null.';
            throw IllegalStateException.k1(toString(message));
          } else {
            tmp$ret$12 = tmp0_1;
            break $l$block;
          }
        }
        var tmp_0 = tmp$ret$12;
        takeFrom(this_0.a4q_1, URLBuilder(tmp_0));
      } else {
        url(this_0, req.w57_1, req.x57_1, req.z57_1, req.y57_1);
      }
      headers(this_0, HttpRequest$HttpRequest$proceed$lambda_0(req));
      timeout(this_0, HttpRequest$HttpRequest$proceed$lambda_1(req));
      if (!$this.f58_1 && !$this.g58_1 && req.d58_1.r4() === 1 && HttpRequest$canSendOnly($this, first(req.d58_1))) {
        var param = first(req.d58_1);
        // Inline function 'io.ktor.client.request.setBody' call
        var body = new ByteArrayContent(ensureNotNull(param.t57_1), param.v57());
        if (body == null) {
          this_0.d4q_1 = NullBody$instance;
          // Inline function 'io.ktor.util.reflect.typeInfo' call
          var tmp_1 = getKClass(ByteArrayContent);
          var tmp_2 = null instanceof ByteArrayContent;
          // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
          var tmp_3;
          try {
            tmp_3 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
          } catch ($p) {
            var tmp_4;
            if ($p instanceof Error) {
              var _unused_var__etf5q3 = $p;
              tmp_4 = null;
            } else {
              throw $p;
            }
            tmp_3 = tmp_4;
          }
          var tmp$ret$16 = tmp_3;
          var tmp$ret$15 = new TypeInfo(tmp_1, tmp_2, tmp$ret$16);
          this_0.u4t(tmp$ret$15);
        } else {
          if (body instanceof OutgoingContent) {
            this_0.d4q_1 = body;
            this_0.u4t(null);
          } else {
            this_0.d4q_1 = body;
            // Inline function 'io.ktor.util.reflect.typeInfo' call
            var tmp_5 = getKClass(ByteArrayContent);
            var tmp_6 = null instanceof ByteArrayContent;
            // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
            var tmp_7;
            try {
              tmp_7 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
            } catch ($p_0) {
              var tmp_8;
              if ($p_0 instanceof Error) {
                var _unused_var__etf5q3_0 = $p_0;
                tmp_8 = null;
              } else {
                throw $p_0;
              }
              tmp_7 = tmp_8;
            }
            var tmp$ret$18 = tmp_7;
            var tmp$ret$17 = new TypeInfo(tmp_5, tmp_6, tmp$ret$18);
            this_0.u4t(tmp$ret$17);
          }
        }
      } else {
        if (method.equals(HttpMethod$Companion$getInstance().z48_1)) {
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s = req.d58_1.z3();
          while (_iterator__ex2g4s.a4()) {
            var element = _iterator__ex2g4s.b4();
            if (element.p57_1.g4_1 === 0) {
              this_0.a4q_1.m4c_1.r3v(element.q57_1, ensureNotNull(element.r57_1));
            } else {
              throw IllegalStateException.k1('Request Body is not supported in the GET method.');
            }
          }
        } else {
          // Inline function 'kotlin.collections.filter' call
          var tmp0_2 = req.d58_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination = ArrayList.q4();
          var _iterator__ex2g4s_0 = tmp0_2.z3();
          while (_iterator__ex2g4s_0.a4()) {
            var element_0 = _iterator__ex2g4s_0.b4();
            if (element_0.p57_1.equals(HttpParameter$Type$QUERY$getInstance())) {
              destination.p4(element_0);
            }
          }
          var queries = destination;
          // Inline function 'kotlin.collections.filter' call
          var tmp0_3 = req.d58_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination_0 = ArrayList.q4();
          var _iterator__ex2g4s_1 = tmp0_3.z3();
          while (_iterator__ex2g4s_1.a4()) {
            var element_1 = _iterator__ex2g4s_1.b4();
            if (element_1.p57_1.equals(HttpParameter$Type$PARAM$getInstance())) {
              destination_0.p4(element_1);
            }
          }
          var params = destination_0;
          // Inline function 'kotlin.collections.filter' call
          var tmp0_4 = req.d58_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination_1 = ArrayList.q4();
          var _iterator__ex2g4s_2 = tmp0_4.z3();
          while (_iterator__ex2g4s_2.a4()) {
            var element_2 = _iterator__ex2g4s_2.b4();
            if (element_2.p57_1.equals(HttpParameter$Type$FILE$getInstance())) {
              destination_1.p4(element_2);
            }
          }
          var files = destination_1;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!queries.x3()) {
            // Inline function 'kotlin.collections.forEach' call
            var _iterator__ex2g4s_3 = queries.z3();
            while (_iterator__ex2g4s_3.a4()) {
              var element_3 = _iterator__ex2g4s_3.b4();
              this_0.a4q_1.m4c_1.r3v(element_3.q57_1, ensureNotNull(element_3.r57_1));
            }
          }
          var tmp_9;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!params.x3()) {
            tmp_9 = true;
          } else {
            // Inline function 'kotlin.collections.isNotEmpty' call
            tmp_9 = !files.x3();
          }
          if (tmp_9) {
            if ($this.g58_1) {
              // Inline function 'kotlin.collections.isNotEmpty' call
              if (!files.x3()) {
                throw IllegalStateException.k1('ApplicationFormUrlEncoded cannot send files.');
              }
              contentType(this_0, ContentType$Application$getInstance().u41_1);
              // Inline function 'io.ktor.http.Parameters$Companion.build' call
              Parameters$Companion$getInstance();
              // Inline function 'kotlin.apply' call
              var this_1 = ParametersBuilder();
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_4 = params.z3();
              while (_iterator__ex2g4s_4.a4()) {
                var element_4 = _iterator__ex2g4s_4.b4();
                this_1.r3v(element_4.q57_1, ensureNotNull(element_4.r57_1));
              }
              var tmp$ret$36 = this_1.b44();
              // Inline function 'io.ktor.client.request.setBody' call
              var body_0 = new FormDataContent(tmp$ret$36);
              if (body_0 == null) {
                this_0.d4q_1 = NullBody$instance;
                // Inline function 'io.ktor.util.reflect.typeInfo' call
                var tmp_10 = getKClass(FormDataContent);
                var tmp_11 = null instanceof FormDataContent;
                // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                var tmp_12;
                try {
                  tmp_12 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                } catch ($p_1) {
                  var tmp_13;
                  if ($p_1 instanceof Error) {
                    var _unused_var__etf5q3_1 = $p_1;
                    tmp_13 = null;
                  } else {
                    throw $p_1;
                  }
                  tmp_12 = tmp_13;
                }
                var tmp$ret$43 = tmp_12;
                var tmp$ret$42 = new TypeInfo(tmp_10, tmp_11, tmp$ret$43);
                this_0.u4t(tmp$ret$42);
              } else {
                if (body_0 instanceof OutgoingContent) {
                  this_0.d4q_1 = body_0;
                  this_0.u4t(null);
                } else {
                  this_0.d4q_1 = body_0;
                  // Inline function 'io.ktor.util.reflect.typeInfo' call
                  var tmp_14 = getKClass(FormDataContent);
                  var tmp_15 = null instanceof FormDataContent;
                  // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                  var tmp_16;
                  try {
                    tmp_16 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                  } catch ($p_2) {
                    var tmp_17;
                    if ($p_2 instanceof Error) {
                      var _unused_var__etf5q3_2 = $p_2;
                      tmp_17 = null;
                    } else {
                      throw $p_2;
                    }
                    tmp_16 = tmp_17;
                  }
                  var tmp$ret$45 = tmp_16;
                  var tmp$ret$44 = new TypeInfo(tmp_14, tmp_15, tmp$ret$45);
                  this_0.u4t(tmp$ret$44);
                }
              }
            } else {
              contentType(this_0, ContentType$MultiPart$getInstance().x42_1);
              // Inline function 'io.ktor.client.request.forms.formData' call
              // Inline function 'kotlin.apply' call
              var this_2 = new FormBuilder();
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_5 = params.z3();
              while (_iterator__ex2g4s_5.a4()) {
                var element_5 = _iterator__ex2g4s_5.b4();
                this_2.h54(element_5.q57_1, ensureNotNull(element_5.r57_1));
              }
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_6 = files.z3();
              while (_iterator__ex2g4s_6.a4()) {
                var element_6 = _iterator__ex2g4s_6.b4();
                var tmp_18 = ensureNotNull(element_6.t57_1);
                // Inline function 'io.ktor.http.Headers$Companion.build' call
                Headers$Companion$getInstance();
                // Inline function 'kotlin.apply' call
                var this_3 = new HeadersBuilder();
                append(this_3, 'Content-Type', element_6.v57());
                this_3.r3v('Content-Disposition', 'filename=' + element_6.s57_1);
                var tmp$ret$53 = this_3.b44();
                this_2.i54(element_6.q57_1, tmp_18, tmp$ret$53);
              }
              // Inline function 'kotlin.collections.toTypedArray' call
              var this_4 = this_2.j54();
              var tmp$ret$56 = copyToArray(this_4);
              var tmp$ret$46 = formData(tmp$ret$56.slice());
              // Inline function 'io.ktor.client.request.setBody' call
              var body_1 = new MultiPartFormDataContent(tmp$ret$46);
              if (body_1 == null) {
                this_0.d4q_1 = NullBody$instance;
                // Inline function 'io.ktor.util.reflect.typeInfo' call
                var tmp_19 = getKClass(MultiPartFormDataContent);
                var tmp_20 = null instanceof MultiPartFormDataContent;
                // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                var tmp_21;
                try {
                  tmp_21 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                } catch ($p_3) {
                  var tmp_22;
                  if ($p_3 instanceof Error) {
                    var _unused_var__etf5q3_3 = $p_3;
                    tmp_22 = null;
                  } else {
                    throw $p_3;
                  }
                  tmp_21 = tmp_22;
                }
                var tmp$ret$59 = tmp_21;
                var tmp$ret$58 = new TypeInfo(tmp_19, tmp_20, tmp$ret$59);
                this_0.u4t(tmp$ret$58);
              } else {
                if (body_1 instanceof OutgoingContent) {
                  this_0.d4q_1 = body_1;
                  this_0.u4t(null);
                } else {
                  this_0.d4q_1 = body_1;
                  // Inline function 'io.ktor.util.reflect.typeInfo' call
                  var tmp_23 = getKClass(MultiPartFormDataContent);
                  var tmp_24 = null instanceof MultiPartFormDataContent;
                  // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                  var tmp_25;
                  try {
                    tmp_25 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                  } catch ($p_4) {
                    var tmp_26;
                    if ($p_4 instanceof Error) {
                      var _unused_var__etf5q3_4 = $p_4;
                      tmp_26 = null;
                    } else {
                      throw $p_4;
                    }
                    tmp_25 = tmp_26;
                  }
                  var tmp$ret$61 = tmp_25;
                  var tmp$ret$60 = new TypeInfo(tmp_23, tmp_24, tmp$ret$61);
                  this_0.u4t(tmp$ret$60);
                }
              }
            }
          }
        }
      }
      // Inline function 'io.ktor.client.request.request' call
      var tmp$ret$8 = yield* (new HttpStatement(this_0, tmp0)).r55($completion);
      tmp$ret$0 = yield* tmp.n58(tmp$ret$8, $completion);
      break $l$block_0;
    } catch ($p_5) {
      if ($p_5 instanceof Error) {
        var e = $p_5;
        exception = e;
        throw e;
      } else {
        throw $p_5;
      }
    }
    finally {
      closeFinally(tmp0, exception);
    }
  }
  return tmp$ret$0;
}
function HttpRequest$canSendOnly($this, param) {
  if (param.p57_1.equals(HttpParameter$Type$JSON$getInstance()))
    return true;
  var tmp0_subject = param.v57();
  return tmp0_subject.equals(ContentType$Application$getInstance().j41_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().l42_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().n42_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().i42_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().p43_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().q43_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().s43_1) ? true : tmp0_subject.equals(ContentType.b41('video', 'webm')) ? true : false;
}
function HttpRequest$HttpRequest$proceed$lambda($req) {
  return ($this$HttpClient) => {
    applySystemProxy($this$HttpClient);
    if ($req.i58_1) {
      applySkipSSLValidation($this$HttpClient);
    }
    $this$HttpClient.m4p_1 = $req.h58_1;
    return Unit$instance;
  };
}
function HttpRequest$HttpRequest$proceed$lambda_0($req) {
  return ($this$headers) => {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = $req.e58_1.d5().z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      // Inline function 'kotlin.collections.component1' call
      var k = element.e5();
      // Inline function 'kotlin.collections.component2' call
      var v = element.f5();
      $this$headers.r3v(k, v);
    }
    return Unit$instance;
  };
}
function HttpRequest$HttpRequest$proceed$lambda_1($req) {
  return ($this$timeout) => {
    $this$timeout.p4z($req.j58_1);
    $this$timeout.q4z($req.k58_1);
    $this$timeout.r4z($req.l58_1);
    return Unit$instance;
  };
}
var HttpResponse$Companion$instance;
function HttpResponse$Companion$getInstance() {
  HttpResponse$static_init();
  return HttpResponse$Companion$instance;
}
function HttpResponse$Companion$HttpResponse$Companion$mapper$lambda($this$Json) {
  $this$Json.x1p_1 = true;
  return Unit$instance;
}
var HttpResponse$static_init_state;
function HttpResponse$static_init() {
  var state = HttpResponse$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HttpResponse);
  }
  HttpResponse$static_init_state = 0;
  try {
    if (HttpResponse$Companion$instance === VOID)
      new HttpResponse$Companion();
  } catch ($p) {
    var reason = $p;
    HttpResponse$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function HttpResponse$HttpResponse$stringBody$delegate$lambda(this$0) {
  return () => decodeToString(this$0.h59_1);
}
function HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf() {
  return constructCallableReference((p0) => p0.j59(), 1, 0, 38);
}
function applySystemProxy(_this__u8e3s4) {
  var proxyUrl = proxyUrlFromEnv();
  // Inline function 'kotlin.text.isNullOrBlank' call
  if (!(proxyUrl == null || isBlank(proxyUrl))) {
    _this__u8e3s4.j4q(applySystemProxy$lambda(proxyUrl));
  }
}
function applySystemProxy$lambda($proxyUrl) {
  return ($this$engine) => {
    $this$engine.f4u_1 = ProxyBuilder$instance.k57(Url($proxyUrl));
    return Unit$instance;
  };
}
function applySkipSSLValidation(_this__u8e3s4) {
  throw IllegalStateException.k1('Skip SSL Validation is not supported on JS target.');
}
function proxyUrlFromEnv() {
  return null;
}
function *WebsocketRequest$start($this, $completion) {
  var wsUrl = WebsocketRequest$buildUrl($this);
  var opened = CompletableDeferred();
  $this.y59_1 = CompletableDeferred();
  $this.z59_1 = false;
  var socket = new WebSocket(wsUrl);
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  socket.binaryType = 'arraybuffer';
  $this.x59_1 = socket;
  socket.onopen = WebsocketRequest$WebsocketRequest$start$lambda(opened, $this);
  socket.onclose = WebsocketRequest$WebsocketRequest$start$lambda_0($this, opened);
  socket.onerror = WebsocketRequest$WebsocketRequest$start$lambda_1($this, opened);
  socket.onmessage = WebsocketRequest$WebsocketRequest$start$lambda_2($this);
  // Inline function 'kotlin.js.getCoroutineContext' call
  var tmp0_safe_receiver = $completion.ye().kf(Job$Key$instance);
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.n29(WebsocketRequest$WebsocketRequest$start$lambda_3($this));
  }
  yield* opened.l2c($completion);
  yield* $this.y59_1.l2c($completion);
  return $this;
}
function WebsocketRequest$buildUrl($this) {
  var tmp0_safe_receiver = $this.o59_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var s = $this.k59_1 === 'ws' || $this.k59_1 === 'wss' ? $this.k59_1 : 'wss';
  var tmp0 = $this.l59_1;
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlin.checkNotNull' call
    if (tmp0 == null) {
      var message = 'host must be set';
      throw IllegalStateException.k1(toString(message));
    } else {
      tmp$ret$2 = tmp0;
      break $l$block;
    }
  }
  var h = tmp$ret$2;
  var tmp1_safe_receiver = $this.n59_1;
  var tmp;
  if (tmp1_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = ':' + tmp1_safe_receiver;
  }
  var tmp2_elvis_lhs = tmp;
  var p = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
  var tmp3_safe_receiver = $this.m59_1;
  var tmp_0;
  if (tmp3_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_0 = startsWith(tmp3_safe_receiver, '/') ? tmp3_safe_receiver : '/' + tmp3_safe_receiver;
  }
  var tmp4_elvis_lhs = tmp_0;
  var pathPart = tmp4_elvis_lhs == null ? '' : tmp4_elvis_lhs;
  return s + '://' + h + p + pathPart;
}
function WebsocketRequest$WebsocketRequest$textListener$slambda() {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$bytesListener$slambda() {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$onOpenListener$lambda(it) {
  return Unit$instance;
}
function WebsocketRequest$WebsocketRequest$onCloseListener$lambda(it) {
  return Unit$instance;
}
function WebsocketRequest$WebsocketRequest$onErrorListener$lambda(it) {
  return Unit$instance;
}
function WebsocketRequest$WebsocketRequest$start$lambda($opened, this$0) {
  return (it) => {
    $opened.s2f(Unit$instance);
    var tmp;
    try {
      this$0.u59_1(this$0);
      tmp = Unit$instance;
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        this$0.w59_1(RuntimeException.v('onOpenListener failed', e));
        tmp_0 = Unit$instance;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda_0(this$0, $opened) {
  return (it) => {
    this$0.x59_1 = null;
    if (!$opened.g29()) {
      $opened.t2f(RuntimeException.m('WebSocket closed before open'));
    }
    if (!this$0.z59_1) {
      this$0.z59_1 = true;
      this$0.v59_1(this$0);
    }
    return this$0.y59_1.s2f(Unit$instance);
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda_1(this$0, $opened) {
  return (_unused_var__etf5q3) => {
    var ex = RuntimeException.m('WebSocket error');
    this$0.w59_1(ex);
    if (!$opened.g29()) {
      $opened.t2f(ex);
    }
    return Unit$instance;
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, $data) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    yield* $(this$0.s59_1($data, $completion), $completion);
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, $bytes) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    yield* $(this$0.t59_1($bytes, $completion), $completion);
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$start$lambda_2(this$0) {
  return (event) => {
    var data = event.data;
    if (!(data == null) && typeof data === 'string') {
      launch(this$0.a5a_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, data));
    } else {
      if (data instanceof ArrayBuffer) {
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var bytes = new Int8Array(data);
        launch(this$0.a5a_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, bytes));
      }
    }
    return Unit$instance;
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda_3(this$0) {
  return (it) => {
    var tmp0_safe_receiver = this$0.x59_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.close();
    }
    cancel(this$0.a5a_1);
    return Unit$instance;
  };
}
//region block: post-declaration
initMetadataForClass(HttpParameter$Type, 'Type');
initMetadataForCompanion(HttpParameter$Companion);
initMetadataForClass(HttpParameter, 'HttpParameter');
initMetadataForClass(HttpRequest, 'HttpRequest', HttpRequest, VOID, VOID, [0, 1]);
initMetadataForCompanion(HttpResponse$Companion, VOID, VOID, [1]);
initMetadataForClass(HttpResponse, 'HttpResponse');
initMetadataForClass(WebsocketRequest, 'WebsocketRequest', WebsocketRequest, VOID, VOID, [0, 1]);
//endregion
//region block: init
HttpParameter$Type$static_init_state = 1;
HttpParameter$Companion$instance = new HttpParameter$Companion();
HttpResponse$static_init_state = 1;
//endregion
//region block: exports
export {
  HttpParameter$Companion$instance as HttpParameter$Companion$instance1tih863w0hhd0,
  WebsocketRequest as WebsocketRequest38pjwt1m63ieg,
  HttpRequest as HttpRequest3gg7t5d9j2hk9,
  HttpResponse as HttpResponsexhe02ouh4cl4,
};
//endregion

//# sourceMappingURL=khttpclient.mjs.map
