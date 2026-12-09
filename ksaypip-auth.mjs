import {
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  VOID3gxj6tk5isa35 as VOID,
  toList383f556t1dixk as toList,
  toString1pkumu07cwy4m as toString,
  getStringHashCode26igk1bx568vk as getStringHashCode,
  hashCodeq5arwsb9dgti as hashCode,
  equals2au1ep9vhcato as equals,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  protoOf180f3jzyo7rfj as protoOf,
  createThis2j2avj17cvnv2 as createThis,
  Random$Default$getInstancee1f46otjvolq as Random$Default$getInstance,
  Base64$Default$getInstance3483fw4bkmewo as Base64$Default$getInstance,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  charArrayOf27f4r3dozbrk1 as charArrayOf,
  trimEndvvzjdhan75g as trimEnd,
  encodeToByteArray1onwao0uakjfh as encodeToByteArray,
  Char$rangeTo_impl_xoa3kznglpnjmwahwh as Char$rangeTo_impl_xoa3kz,
  plus39kp8wyage607 as plus,
  numberRangeToNumber25vse2rgp6rs8 as numberRangeToNumber,
  ArrayList3it5z8td81qkl as ArrayList,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  random234odtwlu7lq2 as random,
  Char19o2r8palgjof as Char,
  joinToString1cxrrlmo0chqs as joinToString,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  isInterface3d6p8outrmvmk as isInterface,
  Exceptiondt2hlxn7j7vw as Exception,
  contains3ue2qo8xhmpf1 as contains,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  isBlank1dvkhjjvox3p0 as isBlank,
  to2cs3ny02qtbcb as to,
  mapOf1xd03cq9cnmy8 as mapOf,
} from './kotlin-kotlin-stdlib.mjs';
import {
  OAuthScope$getInstance2i8l5gg1wrwt5 as OAuthScope$getInstance,
  toBlockingpaklkkul8wtf as toBlocking,
  MediaType$getInstancef6plvf9ipjur as MediaType$getInstance,
  InternalUtility$getInstance2p88xjzl2fz4f as InternalUtility$getInstance,
  Response3jjoetub7ly67 as Response,
  SaypipException3omb2x4ct86rn as SaypipException,
} from './ksaypip-core.mjs';
import {
  PluginGeneratedSerialDescriptorqdzeg5asqhfg as PluginGeneratedSerialDescriptor,
  StringSerializer$getInstance1p9zda6r6kb23 as StringSerializer$getInstance,
  UnknownFieldExceptiona60e3a6v1xqo as UnknownFieldException,
  IntSerializer$getInstance3jyhns9ue706g as IntSerializer$getInstance,
  get_nullable197rfua9r7fsz as get_nullable,
  typeParametersSerializers2likxjr48tr7y as typeParametersSerializers,
  GeneratedSerializer1f7t7hssdd2ws as GeneratedSerializer,
  throwMissingFieldException2cmke0v3ynf14 as throwMissingFieldException,
  SerializableWithd2dap36updxd as SerializableWith,
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import {
  CryptographyProvider$Companion$instance3n246glqc666k as CryptographyProvider$Companion$instance,
  SHA256$getInstance2a5z243btaw78 as SHA256$getInstance,
} from './cryptography-kotlin-cryptography-core.mjs';
import { HttpRequest3gg7t5d9j2hk9 as HttpRequest } from './khttpclient.mjs';
import { URLBuilder1nlnzfhn643pn as URLBuilder } from './ktor-ktor-http.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class OAuthContext {
  constructor() {
    this.dpm_1 = null;
    this.epm_1 = null;
    this.fpm_1 = null;
    this.gpm_1 = null;
    this.hpm_1 = null;
  }
}
class SaypipAuthConfig {
  constructor(baseUrl, clientId, clientSecret, redirectUri, scopes, authorizationEndpoint, tokenEndpoint, revokeEndpoint) {
    baseUrl = baseUrl === VOID ? 'https://saypip.app' : baseUrl;
    clientId = clientId === VOID ? '' : clientId;
    clientSecret = clientSecret === VOID ? null : clientSecret;
    redirectUri = redirectUri === VOID ? null : redirectUri;
    scopes = scopes === VOID ? toList(OAuthScope$getInstance().sp4_1) : scopes;
    authorizationEndpoint = authorizationEndpoint === VOID ? null : authorizationEndpoint;
    tokenEndpoint = tokenEndpoint === VOID ? null : tokenEndpoint;
    revokeEndpoint = revokeEndpoint === VOID ? null : revokeEndpoint;
    this.ipm_1 = baseUrl;
    this.jpm_1 = clientId;
    this.kpm_1 = clientSecret;
    this.lpm_1 = redirectUri;
    this.mpm_1 = scopes;
    this.npm_1 = authorizationEndpoint;
    this.opm_1 = tokenEndpoint;
    this.ppm_1 = revokeEndpoint;
  }
  qpm() {
    var tmp0_elvis_lhs = this.npm_1;
    return tmp0_elvis_lhs == null ? this.ipm_1 + '/api/auth/oauth2/authorize' : tmp0_elvis_lhs;
  }
  rpm() {
    var tmp0_elvis_lhs = this.opm_1;
    return tmp0_elvis_lhs == null ? this.ipm_1 + '/api/auth/oauth2/token' : tmp0_elvis_lhs;
  }
  toString() {
    return 'SaypipAuthConfig(' + 'baseUrl=' + this.ipm_1 + ', ' + 'clientId=' + this.jpm_1 + ', ' + 'clientSecret=' + this.kpm_1 + ', ' + 'redirectUri=' + this.lpm_1 + ', ' + 'scopes=' + toString(this.mpm_1) + ', ' + 'authorizationEndpoint=' + this.npm_1 + ', ' + 'tokenEndpoint=' + this.opm_1 + ', ' + 'revokeEndpoint=' + this.ppm_1 + ')';
  }
  hashCode() {
    var result = getStringHashCode(this.ipm_1);
    result = imul(result, 31) + getStringHashCode(this.jpm_1) | 0;
    result = imul(result, 31) + (this.kpm_1 == null ? 0 : getStringHashCode(this.kpm_1)) | 0;
    result = imul(result, 31) + (this.lpm_1 == null ? 0 : getStringHashCode(this.lpm_1)) | 0;
    result = imul(result, 31) + hashCode(this.mpm_1) | 0;
    result = imul(result, 31) + (this.npm_1 == null ? 0 : getStringHashCode(this.npm_1)) | 0;
    result = imul(result, 31) + (this.opm_1 == null ? 0 : getStringHashCode(this.opm_1)) | 0;
    result = imul(result, 31) + (this.ppm_1 == null ? 0 : getStringHashCode(this.ppm_1)) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof SaypipAuthConfig))
      return false;
    if (!(this.ipm_1 === other.ipm_1))
      return false;
    if (!(this.jpm_1 === other.jpm_1))
      return false;
    if (!(this.kpm_1 == other.kpm_1))
      return false;
    if (!(this.lpm_1 == other.lpm_1))
      return false;
    if (!equals(this.mpm_1, other.mpm_1))
      return false;
    if (!(this.npm_1 == other.npm_1))
      return false;
    if (!(this.opm_1 == other.opm_1))
      return false;
    if (!(this.ppm_1 == other.ppm_1))
      return false;
    return true;
  }
}
class SaypipAuthFactory {
  spm(config) {
    return new SaypipAuthImpl(config);
  }
}
class BuildAuthorizationUrlRequest {
  constructor() {
    this.clientId = null;
    this.redirectUri = null;
    this.scopes = null;
    this.state = null;
  }
  mbo(_set____db54di) {
    this.clientId = _set____db54di;
  }
  nbo() {
    return this.clientId;
  }
  yc2(_set____db54di) {
    this.redirectUri = _set____db54di;
  }
  zc2() {
    return this.redirectUri;
  }
  ogv(_set____db54di) {
    this.scopes = _set____db54di;
  }
  nc2() {
    return this.scopes;
  }
  zan(_set____db54di) {
    this.state = _set____db54di;
  }
  m8a() {
    return this.state;
  }
}
class OAuthAuthorizationCodeTokenRequest {
  constructor() {
    this.code = null;
  }
  ac3(_set____db54di) {
    this.code = _set____db54di;
  }
  r35() {
    return this.code;
  }
}
class OAuthRefreshTokenRequest {
  constructor() {
    this.refreshToken = null;
  }
  dc3(_set____db54di) {
    this.refreshToken = _set____db54di;
  }
  ec3() {
    return this.refreshToken;
  }
}
class OAuthRevokeRequest {
  constructor() {
    this.token = null;
    this.tokenTypeHint = null;
  }
  s9s(_set____db54di) {
    this.token = _set____db54di;
  }
  a7b() {
    return this.token;
  }
  tpm(_set____db54di) {
    this.tokenTypeHint = _set____db54di;
  }
  upm() {
    return this.tokenTypeHint;
  }
}
class OAuthTokenResponse$Companion {}
class OAuthTokenResponse$$serializer {
  constructor() {
    OAuthTokenResponse$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.ksaypip.auth.api.entity.oauth.OAuthTokenResponse', this, 5);
    tmp0_serialDesc.q1c('access_token', true);
    tmp0_serialDesc.q1c('token_type', true);
    tmp0_serialDesc.q1c('expires_in', true);
    tmp0_serialDesc.q1c('refresh_token', true);
    tmp0_serialDesc.q1c('scope', true);
    this.vpm_1 = tmp0_serialDesc;
  }
  wpm(encoder, value) {
    var tmp0_desc = this.vpm_1;
    var tmp1_output = encoder.e15(tmp0_desc);
    if (tmp1_output.a17(tmp0_desc, 0) ? true : !(value.accessToken === '')) {
      tmp1_output.t16(tmp0_desc, 0, value.accessToken);
    }
    if (tmp1_output.a17(tmp0_desc, 1) ? true : !(value.tokenType === '')) {
      tmp1_output.t16(tmp0_desc, 1, value.tokenType);
    }
    if (tmp1_output.a17(tmp0_desc, 2) ? true : !(value.expiresIn === -1)) {
      tmp1_output.o16(tmp0_desc, 2, value.expiresIn);
    }
    if (tmp1_output.a17(tmp0_desc, 3) ? true : !(value.refreshToken == null)) {
      tmp1_output.w16(tmp0_desc, 3, StringSerializer$getInstance(), value.refreshToken);
    }
    if (tmp1_output.a17(tmp0_desc, 4) ? true : !(value.scope == null)) {
      tmp1_output.w16(tmp0_desc, 4, StringSerializer$getInstance(), value.scope);
    }
    tmp1_output.f15(tmp0_desc);
  }
  r10(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.wpm(encoder, tmp instanceof OAuthTokenResponse ? tmp : THROW_CCE());
  }
  s10(decoder) {
    var tmp0_desc = this.vpm_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = 0;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.e15(tmp0_desc);
    if (tmp9_input.t15()) {
      tmp4_local0 = tmp9_input.o15(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.o15(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.j15(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.s15(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.s15(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.u15(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.o15(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.o15(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.j15(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.s15(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.s15(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException.g12(tmp2_index);
        }
      }
    tmp9_input.f15(tmp0_desc);
    return OAuthTokenResponse.xpm(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  }
  e10() {
    return this.vpm_1;
  }
  g1d() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), IntSerializer$getInstance(), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class OAuthTokenResponse {
  constructor() {
    this.accessToken = '';
    this.tokenType = '';
    this.expiresIn = -1;
    this.refreshToken = null;
    this.scope = null;
  }
  mkc(_set____db54di) {
    this.accessToken = _set____db54di;
  }
  fal() {
    return this.accessToken;
  }
  ypm(_set____db54di) {
    this.tokenType = _set____db54di;
  }
  rc4() {
    return this.tokenType;
  }
  e3m(_set____db54di) {
    this.expiresIn = _set____db54di;
  }
  f3m() {
    return this.expiresIn;
  }
  dc3(_set____db54di) {
    this.refreshToken = _set____db54di;
  }
  ec3() {
    return this.refreshToken;
  }
  sc4(_set____db54di) {
    this.scope = _set____db54di;
  }
  tc4() {
    return this.scope;
  }
  static xpm(seen0, accessToken, tokenType, expiresIn, refreshToken, scope, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, OAuthTokenResponse$$serializer$getInstance().vpm_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.accessToken = '';
    else
      $this.accessToken = accessToken;
    if (0 === (seen0 & 2))
      $this.tokenType = '';
    else
      $this.tokenType = tokenType;
    if (0 === (seen0 & 4))
      $this.expiresIn = -1;
    else
      $this.expiresIn = expiresIn;
    if (0 === (seen0 & 8))
      $this.refreshToken = null;
    else
      $this.refreshToken = refreshToken;
    if (0 === (seen0 & 16))
      $this.scope = null;
    else
      $this.scope = scope;
    return $this;
  }
}
class PkceHelper {
  zpm() {
    var bytes = new Int8Array(32);
    Random$Default$getInstance().ns(bytes);
    return trimEnd(Base64$Default$getInstance().or_1.tr(bytes), charArrayOf([Char$__init__impl__fq95zl(61)]));
  }
  apn(codeVerifier) {
    var hasher = CryptographyProvider$Companion$instance.kpl().opl(SHA256$getInstance()).bpn();
    var digest = hasher.zpl(encodeToByteArray(codeVerifier));
    return trimEnd(Base64$Default$getInstance().or_1.tr(digest), charArrayOf([Char$__init__impl__fq95zl(61)]));
  }
}
class RandomHelper {
  cpn(len) {
    var lists = plus(Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(122)), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(57)));
    // Inline function 'kotlin.collections.map' call
    var this_0 = numberRangeToNumber(1, len);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.o4(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.i5_1;
    var last = this_0.j5_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.random' call
        var tmp$ret$3 = random(lists, Random$Default$getInstance()).q5_1;
        var tmp$ret$2 = new Char(tmp$ret$3);
        destination.p4(tmp$ret$2);
      }
       while (!(item === last));
    return joinToString(destination, '');
  }
}
class OAuthResourceImpl {
  constructor(config) {
    this.dpn_1 = config;
  }
  epn(context, request) {
    var tmp0_elvis_lhs = request.clientId;
    var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? context.dpm_1 : tmp0_elvis_lhs;
    var clientId = tmp1_elvis_lhs == null ? this.dpn_1.jpm_1 : tmp1_elvis_lhs;
    var tmp2_elvis_lhs = request.redirectUri;
    var tmp3_elvis_lhs = tmp2_elvis_lhs == null ? context.epm_1 : tmp2_elvis_lhs;
    var redirectUri = tmp3_elvis_lhs == null ? this.dpn_1.lpm_1 : tmp3_elvis_lhs;
    var tmp4_safe_receiver = request.scopes;
    var tmp5_elvis_lhs = tmp4_safe_receiver == null ? null : toList(tmp4_safe_receiver);
    var tmp6_elvis_lhs = tmp5_elvis_lhs == null ? context.fpm_1 : tmp5_elvis_lhs;
    var scopes = tmp6_elvis_lhs == null ? this.dpn_1.mpm_1 : tmp6_elvis_lhs;
    if (isBlank(clientId))
      throw SaypipException.uou('clientId is required.');
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (redirectUri == null || isBlank(redirectUri))
      throw SaypipException.uou('redirectUri is required.');
    var tmp7_elvis_lhs = context.hpm_1;
    var tmp;
    if (tmp7_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = PkceHelper$instance.zpm();
      context.hpm_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp7_elvis_lhs;
    }
    var codeVerifier = tmp;
    var tmp8_elvis_lhs = request.state;
    var tmp9_elvis_lhs = tmp8_elvis_lhs == null ? context.gpm_1 : tmp8_elvis_lhs;
    var tmp_0;
    if (tmp9_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_1 = RandomHelper$instance.cpn(32);
      context.gpm_1 = this_1;
      tmp_0 = this_1;
    } else {
      tmp_0 = tmp9_elvis_lhs;
    }
    var state = tmp_0;
    context.dpm_1 = clientId;
    context.epm_1 = redirectUri;
    context.fpm_1 = scopes;
    context.gpm_1 = state;
    // Inline function 'kotlin.apply' call
    var this_2 = URLBuilder(this.dpn_1.qpm());
    this_2.m4c_1.r3v('response_type', 'code');
    this_2.m4c_1.r3v('client_id', clientId);
    this_2.m4c_1.r3v('redirect_uri', redirectUri);
    this_2.m4c_1.r3v('scope', joinToString(scopes, ' '));
    this_2.m4c_1.r3v('state', state);
    this_2.m4c_1.r3v('code_challenge', PkceHelper$instance.apn(codeVerifier));
    this_2.m4c_1.r3v('code_challenge_method', 'S256');
    return this_2.y4d();
  }
  fpn(context, request) {
    var tmp0_elvis_lhs = request.code;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw SaypipException.uou('code is required.');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var code = tmp;
    var tmp1_elvis_lhs = context.epm_1;
    var tmp2_elvis_lhs = tmp1_elvis_lhs == null ? this.dpn_1.lpm_1 : tmp1_elvis_lhs;
    var tmp_0;
    if (tmp2_elvis_lhs == null) {
      throw SaypipException.uou('redirectUri is required.');
    } else {
      tmp_0 = tmp2_elvis_lhs;
    }
    var redirectUri = tmp_0;
    var tmp3_elvis_lhs = context.hpm_1;
    var tmp_1;
    if (tmp3_elvis_lhs == null) {
      throw SaypipException.uou('codeVerifier is missing: build the authorization URL first.');
    } else {
      tmp_1 = tmp3_elvis_lhs;
    }
    var codeVerifier = tmp_1;
    return OAuthResourceImpl$tokenRequest(this, context, mapOf([to('grant_type', 'authorization_code'), to('code', code), to('redirect_uri', redirectUri), to('code_verifier', codeVerifier)]));
  }
  gpn(context, request) {
    var tmp0_elvis_lhs = request.refreshToken;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw SaypipException.uou('refreshToken is required.');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var refreshToken = tmp;
    return OAuthResourceImpl$tokenRequest(this, context, mapOf([to('grant_type', 'refresh_token'), to('refresh_token', refreshToken)]));
  }
}
class SaypipAuthImpl {
  constructor(config) {
    this.hpn_1 = config;
    this.ipn_1 = new OAuthContext();
    this.jpn_1 = new OAuthResourceImpl(this.hpn_1);
  }
  kpn() {
    return this.jpn_1;
  }
}
//endregion
var SaypipAuthFactory$instance;
var OAuthTokenResponse$Companion$instance;
var OAuthTokenResponse$$serializer$instance;
function OAuthTokenResponse$$serializer$getInstance() {
  if (OAuthTokenResponse$$serializer$instance === VOID)
    new OAuthTokenResponse$$serializer();
  return OAuthTokenResponse$$serializer$instance;
}
var PkceHelper$instance;
var RandomHelper$instance;
function OAuthResourceImpl$tokenRequest($this, context, fields) {
  var tmp0_elvis_lhs = context.dpm_1;
  var clientId = tmp0_elvis_lhs == null ? $this.dpn_1.jpm_1 : tmp0_elvis_lhs;
  return toBlocking(OAuthResourceImpl$OAuthResourceImpl$tokenRequest$slambda($this, clientId, fields));
}
function *OAuthResourceImpl$tokenCall($this, clientId, fields, basic, $completion) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'work.socialhub.ksaypip.auth.internal.OAuthResourceImpl.proceed' call
    try {
      // Inline function 'kotlin.also' call
      var this_0 = OAuthResourceImpl$pwn($this, (new HttpRequest()).p58($this.dpn_1.rpm()).q58(MediaType$getInstance().oph_1), 'client_id', clientId);
      OAuthResourceImpl$clientAuth($this, this_0, clientId, basic);
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = fields.d5().z3();
      while (_iterator__ex2g4s.a4()) {
        var element = _iterator__ex2g4s.b4();
        // Inline function 'kotlin.collections.component1' call
        var key = element.e5();
        // Inline function 'kotlin.collections.component2' call
        var value = element.f5();
        OAuthResourceImpl$pwn($this, this_0, key, value);
      }
      var response = yield* this_0.t58(true).b59($completion);
      var containsArg = response.f59_1;
      if (200 <= containsArg ? containsArg <= 299 : false) {
        var tmp0 = InternalUtility$getInstance();
        // Inline function 'work.socialhub.ksaypip.internal.InternalUtility.fromJson' call
        var obj = response.j59();
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_1 = tmp0.qph_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_2 = this_1.p10();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_3 = serializer(this_2, createKType(getKClass(OAuthTokenResponse), arrayOf([]), false));
        var tmp$ret$11 = isInterface(this_3, KSerializer) ? this_3 : THROW_CCE();
        var tmp$ret$9 = this_1.u11(tmp$ret$11, obj);
        // Inline function 'kotlin.also' call
        var this_4 = new Response(tmp$ret$9);
        this_4.json = response.j59();
        this_4.status = response.f59_1;
        tmp$ret$0 = this_4;
        break $l$block;
      }
      throw InternalUtility$getInstance().sph(response.f59_1, response.j59());
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
        var tmp0_elvis_lhs = e instanceof SaypipException ? e : null;
        throw tmp0_elvis_lhs == null ? SaypipException.vou(e) : tmp0_elvis_lhs;
      } else {
        throw $p;
      }
    }
  }
  return tmp$ret$0;
}
function OAuthResourceImpl$clientAuth($this, $receiver, clientId, basic) {
  var tmp0_elvis_lhs = $this.dpn_1.kpm_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return $receiver;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var secret = tmp;
  if (basic) {
    var credentials = Base64$Default$getInstance().tr(encodeToByteArray(clientId + ':' + secret));
    return $receiver.r58('Authorization', 'Basic ' + credentials);
  }
  return OAuthResourceImpl$pwn($this, $receiver, 'client_secret', secret);
}
function OAuthResourceImpl$isClientAuthMethodMismatch($this, e) {
  var tmp;
  if (e.pou_1 === 400 || e.pou_1 === 401) {
    var tmp0_safe_receiver = e.qou_1;
    tmp = (tmp0_safe_receiver == null ? null : contains(tmp0_safe_receiver, 'client_secret')) === true;
  } else {
    tmp = false;
  }
  return tmp;
}
function OAuthResourceImpl$pwn($this, $receiver, key, value) {
  if (!(value == null)) {
    $receiver.y58(key, value);
  }
  return $receiver;
}
function OAuthResourceImpl$OAuthResourceImpl$tokenRequest$slambda(this$0, $clientId, $fields) {
  return constructCallableReference(($this$toBlocking, $completion) => orPromise($completion, function *($completion) {
    var tmp;
    try {
      tmp = yield* /*#__NOINLINE__*/OAuthResourceImpl$tokenCall(this$0, $clientId, $fields, !(this$0.dpn_1.kpm_1 == null), $completion);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof SaypipException) {
        var e = $p;
        var tmp_1;
        if (!(this$0.dpn_1.kpm_1 == null) && OAuthResourceImpl$isClientAuthMethodMismatch(this$0, e)) {
          tmp_1 = yield* /*#__NOINLINE__*/OAuthResourceImpl$tokenCall(this$0, $clientId, $fields, false, $completion);
        } else {
          throw e;
        }
        tmp_0 = tmp_1;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }), 1);
}
//region block: post-declaration
initMetadataForClass(OAuthContext, 'OAuthContext', OAuthContext);
initMetadataForClass(SaypipAuthConfig, 'SaypipAuthConfig', SaypipAuthConfig);
initMetadataForObject(SaypipAuthFactory, 'SaypipAuthFactory');
initMetadataForClass(BuildAuthorizationUrlRequest, 'BuildAuthorizationUrlRequest', BuildAuthorizationUrlRequest);
initMetadataForClass(OAuthAuthorizationCodeTokenRequest, 'OAuthAuthorizationCodeTokenRequest', OAuthAuthorizationCodeTokenRequest);
initMetadataForClass(OAuthRefreshTokenRequest, 'OAuthRefreshTokenRequest', OAuthRefreshTokenRequest);
initMetadataForClass(OAuthRevokeRequest, 'OAuthRevokeRequest', OAuthRevokeRequest);
initMetadataForCompanion(OAuthTokenResponse$Companion);
protoOf(OAuthTokenResponse$$serializer).h1d = typeParametersSerializers;
initMetadataForObject(OAuthTokenResponse$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(OAuthTokenResponse, 'OAuthTokenResponse', OAuthTokenResponse, VOID, VOID, VOID, VOID, {0: OAuthTokenResponse$$serializer$getInstance});
initMetadataForObject(PkceHelper, 'PkceHelper');
initMetadataForObject(RandomHelper, 'RandomHelper');
initMetadataForClass(OAuthResourceImpl, 'OAuthResourceImpl', VOID, VOID, VOID, [3, 1]);
initMetadataForClass(SaypipAuthImpl, 'SaypipAuthImpl');
//endregion
//region block: init
SaypipAuthFactory$instance = new SaypipAuthFactory();
OAuthTokenResponse$Companion$instance = new OAuthTokenResponse$Companion();
PkceHelper$instance = new PkceHelper();
RandomHelper$instance = new RandomHelper();
//endregion
//region block: exports
export {
  BuildAuthorizationUrlRequest as BuildAuthorizationUrlRequest,
  OAuthAuthorizationCodeTokenRequest as OAuthAuthorizationCodeTokenRequest,
  OAuthRefreshTokenRequest as OAuthRefreshTokenRequest,
  OAuthRevokeRequest as OAuthRevokeRequest,
  OAuthTokenResponse as OAuthTokenResponse,
};
export {
  SaypipAuthFactory$instance as SaypipAuthFactory$instance3f305eq4g0d65,
  BuildAuthorizationUrlRequest as BuildAuthorizationUrlRequeststfawd1odi2w,
  OAuthAuthorizationCodeTokenRequest as OAuthAuthorizationCodeTokenRequest3unfol2wshqcl,
  OAuthRefreshTokenRequest as OAuthRefreshTokenRequest2sccoxuvfmfdg,
  OAuthContext as OAuthContext2vea97ied6fox,
  SaypipAuthConfig as SaypipAuthConfig1dcal6r0zs1kt,
};
//endregion

//# sourceMappingURL=ksaypip-auth.mjs.map
