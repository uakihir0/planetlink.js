import {
  VOID3gxj6tk5isa35 as VOID,
  equals2au1ep9vhcato as equals,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  isInterface3d6p8outrmvmk as isInterface,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  lazy2hsh8ze7j6ikd as lazy,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  constructCallableReference23y65rf941mch as constructCallableReference,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  boxApply1qmzdb3dh90hg as boxApply,
} from './kotlin-kotlin-stdlib.mjs';
import {
  CryptographyProviderwgv0x40nzvjc as CryptographyProvider,
  HKDF$Companion$getInstance3rel27rzmvldh as HKDF$Companion$getInstance,
  PBKDF2$Companion$getInstance5z6vvchdk8hn as PBKDF2$Companion$getInstance,
  XDH$Companion$getInstance2bdqr44yo2gig as XDH$Companion$getInstance,
  ECDH$Companion$getInstance2bz1ki9klkifr as ECDH$Companion$getInstance,
  EdDSA$Companion$getInstance3uo1munv0897j as EdDSA$Companion$getInstance,
  ECDSA$Companion$getInstance38xsqxw2twd8s as ECDSA$Companion$getInstance,
  RSA$PKCS1$Companion$getInstance10llrkthwp34h as RSA$PKCS1$Companion$getInstance,
  RSA$PSS$Companion$getInstance3tnz80l6pgyha as RSA$PSS$Companion$getInstance,
  RSA$OAEP$Companion$getInstancely5gjzor8ajf as RSA$OAEP$Companion$getInstance,
  AES$GCM$Companion$getInstance1hhiq6dkqkxmn as AES$GCM$Companion$getInstance,
  AES$CTR$Companion$getInstanceg8lp1ei5pw1i as AES$CTR$Companion$getInstance,
  AES$CBC$Companion$getInstance1har8a7t18iqu as AES$CBC$Companion$getInstance,
  HMAC$Companion$getInstance3n2d9r31tjmkn as HMAC$Companion$getInstance,
  SHA512$getInstance1jn3pm22cl2h as SHA512$getInstance,
  SHA384$getInstance3debhkblmoqb as SHA384$getInstance,
  SHA256$getInstance2a5z243btaw78 as SHA256$getInstance,
  SHA1$getInstance1rjs1ojrxlu80 as SHA1$getInstance,
  CryptographyAlgorithmhhdrgo7p9qei as CryptographyAlgorithm,
  AES$CBC$static_init37eduy9o425kg as AES$CBC$static_init,
  AES$CBC2h2h8s8tnsyrv as AES$CBC,
  AES$CTR$static_init2ndgezaizskf2 as AES$CTR$static_init,
  AES$CTRvt7y0f8sa7ru as AES$CTR,
  AES$GCM$static_init2w0mcssz8h2ep as AES$GCM$static_init,
  AES$GCM1wgezbeyqt6ek as AES$GCM,
  Hashera1nteuzom60c as Hasher,
  ECDH$static_init2oks0z8b6n9m9 as ECDH$static_init,
  ECDH17qsxfyh2w2kx as ECDH,
  ECDSA$static_initwo1ugd76eafy as ECDSA$static_init,
  ECDSA2k4h5dy13ymhd as ECDSA,
  EdDSA$static_init2rn7m828pxq61 as EdDSA$static_init,
  EdDSA1o9g8iwezbad1 as EdDSA,
  HKDF$static_init2adej39kfqyeh as HKDF$static_init,
  HKDF3esr2gg2i2i1w as HKDF,
  HMAC$static_initevh9cgw5d10n as HMAC$static_init,
  HMACyk6yj2a8emt0 as HMAC,
  PBKDF2$static_init19eq0e9sj9xkb as PBKDF2$static_init,
  PBKDF23th21sw2r56lb as PBKDF2,
  RSA$OAEP$static_init1pn4ptyzc0wzt as RSA$OAEP$static_init,
  RSA$OAEP1wqbcfon16n7a as RSA$OAEP,
  RSA$PKCS1$static_init2k3adojdfewl8 as RSA$PKCS1$static_init,
  RSA$PKCS11yl69stm7ik9c as RSA$PKCS1,
  RSA$PSS$static_init170a1xfwl2dth as RSA$PSS$static_init,
  RSA$PSS31bzeflfm4ta8 as RSA$PSS,
  XDH$static_init18b8wtnvfbegd as XDH$static_init,
  XDH1b5ej3lhg5pg4 as XDH,
  CryptographySystem$getInstance4e2ihcoisse as CryptographySystem$getInstance,
} from './cryptography-kotlin-cryptography-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class WebCryptoCryptographyProvider extends CryptographyProvider {
  constructor() {
    WebCryptoCryptographyProvider$instance = null;
    super();
    WebCryptoCryptographyProvider$instance = this;
  }
  npl(identifier) {
    var tmp = equals(identifier, SHA1$getInstance()) ? WebCryptoDigest$Companion$getInstance().kpq_1 : equals(identifier, SHA256$getInstance()) ? WebCryptoDigest$Companion$getInstance().lpq_1 : equals(identifier, SHA384$getInstance()) ? WebCryptoDigest$Companion$getInstance().mpq_1 : equals(identifier, SHA512$getInstance()) ? WebCryptoDigest$Companion$getInstance().npq_1 : equals(identifier, HMAC$Companion$getInstance()) ? WebCryptoHmac$getInstance() : equals(identifier, AES$CBC$Companion$getInstance()) ? WebCryptoAesCbc$getInstance() : equals(identifier, AES$CTR$Companion$getInstance()) ? WebCryptoAesCtr$getInstance() : equals(identifier, AES$GCM$Companion$getInstance()) ? WebCryptoAesGcm$getInstance() : equals(identifier, RSA$OAEP$Companion$getInstance()) ? WebCryptoRsaOaep$getInstance() : equals(identifier, RSA$PSS$Companion$getInstance()) ? WebCryptoRsaPss$getInstance() : equals(identifier, RSA$PKCS1$Companion$getInstance()) ? WebCryptoRsaPkcs1$getInstance() : equals(identifier, ECDSA$Companion$getInstance()) ? WebCryptoEcdsa$getInstance() : equals(identifier, EdDSA$Companion$getInstance()) ? WebCryptoEdDsa$getInstance() : equals(identifier, ECDH$Companion$getInstance()) ? WebCryptoEcdh$getInstance() : equals(identifier, XDH$Companion$getInstance()) ? WebCryptoXdh$getInstance() : equals(identifier, PBKDF2$Companion$getInstance()) ? WebCryptoPbkdf2$getInstance() : equals(identifier, HKDF$Companion$getInstance()) ? WebCryptoHkdf$getInstance() : null;
    return tmp == null || isInterface(tmp, CryptographyAlgorithm) ? tmp : THROW_CCE();
  }
}
class WebCryptoEncodableKey {
  constructor(key, keyProcessor, $box) {
    boxApply(this, $box);
    this.hpt_1 = key;
    this.ipt_1 = keyProcessor;
  }
}
class WebCryptoAes$AesKey extends WebCryptoEncodableKey {
  constructor(key) {
    super(key, AesKeyProcessor$getInstance());
    this.qpq_1 = key;
  }
}
class WebCryptoAes {
  constructor(algorithmName, keyWrapper) {
    this.rpq_1 = algorithmName;
    this.spq_1 = keyWrapper;
  }
}
class WebCryptoKeyProcessor {}
class AesKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    AesKeyProcessor$instance = null;
    super();
    AesKeyProcessor$instance = this;
  }
}
class WebCryptoAesCbc$AesCbcKey extends WebCryptoAes$AesKey {}
class WebCryptoAesCbc extends WebCryptoAes {
  constructor() {
    WebCryptoAesCbc$instance = null;
    WebCryptoAesCbc$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['encrypt', 'decrypt'];
    super('AES-CBC', new WebCryptoKeyWrapper(tmp, WebCryptoAesCbc$WebCryptoAesCbc$AesCbcKey$_init_$ref_hzl569()));
    WebCryptoAesCbc$instance = this;
  }
}
class WebCryptoAesCtr$AesCtrKey extends WebCryptoAes$AesKey {}
class WebCryptoAesCtr extends WebCryptoAes {
  constructor() {
    WebCryptoAesCtr$instance = null;
    WebCryptoAesCtr$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['encrypt', 'decrypt'];
    super('AES-CTR', new WebCryptoKeyWrapper(tmp, WebCryptoAesCtr$WebCryptoAesCtr$AesCtrKey$_init_$ref_dqbhgu()));
    WebCryptoAesCtr$instance = this;
  }
}
class WebCryptoAesGcm$AesGcmKey extends WebCryptoAes$AesKey {}
class WebCryptoAesGcm extends WebCryptoAes {
  constructor() {
    WebCryptoAesGcm$instance = null;
    WebCryptoAesGcm$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['encrypt', 'decrypt'];
    super('AES-GCM', new WebCryptoKeyWrapper(tmp, WebCryptoAesGcm$WebCryptoAesGcm$AesGcmKey$_init_$ref_c6gwta()));
    WebCryptoAesGcm$instance = this;
  }
}
class WebCryptoDigest$Companion {
  constructor() {
    WebCryptoDigest$Companion$instance = this;
    this.kpq_1 = new WebCryptoDigest('SHA-1', SHA1$getInstance());
    this.lpq_1 = new WebCryptoDigest('SHA-256', SHA256$getInstance());
    this.mpq_1 = new WebCryptoDigest('SHA-384', SHA384$getInstance());
    this.npq_1 = new WebCryptoDigest('SHA-512', SHA512$getInstance());
  }
}
class WebCryptoDigest {
  constructor(algorithm, id) {
    WebCryptoDigest$Companion$getInstance();
    WebCryptoDigest$static_init();
    this.tpq_1 = algorithm;
    this.upq_1 = id;
  }
  bpn() {
    return this;
  }
  ypl() {
    nonBlocking();
  }
  zpl(data) {
    nonBlocking();
  }
}
class WebCryptoEc$EcPublicKey extends WebCryptoEncodableKey {
  constructor(publicKey) {
    super(publicKey, EcPublicKeyProcessor$getInstance());
    this.xpq_1 = publicKey;
  }
}
class WebCryptoEc$EcPrivateKey extends WebCryptoEncodableKey {
  constructor($outer, privateKey, $box) {
    if ($box === VOID)
      $box = {};
    $box.bpr_1 = $outer;
    super(privateKey, EcPrivateKeyProcessor$getInstance(), $box);
    this.apr_1 = privateKey;
  }
}
class WebCryptoEc {
  constructor(algorithmName, publicKeyWrapper, privateKeyWrapper, keyPairWrapper) {
    this.epr_1 = algorithmName;
    this.fpr_1 = publicKeyWrapper;
    this.gpr_1 = privateKeyWrapper;
    var tmp0 = this.fpr_1.cpr_1;
    // Inline function 'kotlin.collections.plus' call
    var elements = this.gpr_1.cpr_1;
    // Inline function 'kotlin.js.asDynamic' call
    this.hpr_1 = tmp0.concat(elements);
    this.ipr_1 = WebCryptoEc$WebCryptoEc$keyPairWrapper$lambda(keyPairWrapper, this);
  }
}
class EcPublicKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    EcPublicKeyProcessor$instance = null;
    super();
    EcPublicKeyProcessor$instance = this;
  }
}
class EcPrivateKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    EcPrivateKeyProcessor$instance = null;
    super();
    EcPrivateKeyProcessor$instance = this;
  }
}
class WebCryptoEcdh$EcdhKeyPair {
  constructor(publicKey, privateKey) {
    this.jpr_1 = publicKey;
    this.kpr_1 = privateKey;
  }
}
class WebCryptoEcdh$EcdhPublicKey extends WebCryptoEc$EcPublicKey {}
class WebCryptoEcdh$EcdhPrivateKey extends WebCryptoEc$EcPrivateKey {
  constructor(privateKey) {
    super(WebCryptoEcdh$getInstance(), privateKey);
  }
}
class WebCryptoEcdh extends WebCryptoEc {
  constructor() {
    WebCryptoEcdh$instance = null;
    WebCryptoEcdh$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [];
    var tmp_0 = new WebCryptoKeyWrapper(tmp, WebCryptoEcdh$WebCryptoEcdh$EcdhPublicKey$_init_$ref_qw60az());
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = ['deriveBits'];
    super('ECDH', tmp_0, new WebCryptoKeyWrapper(tmp_1, WebCryptoEcdh$WebCryptoEcdh$EcdhPrivateKey$_init_$ref_fchkbx()), WebCryptoEcdh$WebCryptoEcdh$EcdhKeyPair$_init_$ref_yvd0nc());
    WebCryptoEcdh$instance = this;
  }
}
class WebCryptoEcdsa$EcdsaKeyPair {
  constructor(publicKey, privateKey) {
    this.lpr_1 = publicKey;
    this.mpr_1 = privateKey;
  }
}
class WebCryptoEcdsa$EcdsaPublicKey extends WebCryptoEc$EcPublicKey {}
class WebCryptoEcdsa$EcdsaPrivateKey extends WebCryptoEc$EcPrivateKey {
  constructor(privateKey) {
    super(WebCryptoEcdsa$getInstance(), privateKey);
  }
}
class WebCryptoEcdsa extends WebCryptoEc {
  constructor() {
    WebCryptoEcdsa$instance = null;
    WebCryptoEcdsa$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['verify'];
    var tmp_0 = new WebCryptoKeyWrapper(tmp, WebCryptoEcdsa$WebCryptoEcdsa$EcdsaPublicKey$_init_$ref_3f2hz7());
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = ['sign'];
    super('ECDSA', tmp_0, new WebCryptoKeyWrapper(tmp_1, WebCryptoEcdsa$WebCryptoEcdsa$EcdsaPrivateKey$_init_$ref_22eo23()), WebCryptoEcdsa$WebCryptoEcdsa$EcdsaKeyPair$_init_$ref_rty7eo());
    WebCryptoEcdsa$instance = this;
  }
}
class WebCryptoEdDsa$EdDsaKeyPair {
  constructor(publicKey, privateKey) {
    this.npr_1 = publicKey;
    this.opr_1 = privateKey;
  }
}
class WebCryptoEdDsa$EdDsaPublicKey extends WebCryptoEncodableKey {
  constructor(publicKey) {
    super(publicKey, EdPublicKeyProcessor$getInstance());
    this.rpr_1 = publicKey;
  }
}
class WebCryptoEdDsa$EdDsaPrivateKey extends WebCryptoEncodableKey {
  constructor(privateKey) {
    super(privateKey, EdPrivateKeyProcessor$getInstance());
    this.upr_1 = privateKey;
  }
}
class WebCryptoEdDsa {
  constructor() {
    WebCryptoEdDsa$static_init();
    WebCryptoEdDsa$instance = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['verify'];
    this.vpr_1 = new WebCryptoKeyWrapper(tmp, WebCryptoEdDsa$WebCryptoEdDsa$EdDsaPublicKey$_init_$ref_boly8u());
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = ['sign'];
    this.wpr_1 = new WebCryptoKeyWrapper(tmp_0, WebCryptoEdDsa$WebCryptoEdDsa$EdDsaPrivateKey$_init_$ref_qzbquu());
    var tmp0 = this.vpr_1.cpr_1;
    // Inline function 'kotlin.collections.plus' call
    var elements = this.wpr_1.cpr_1;
    // Inline function 'kotlin.js.asDynamic' call
    this.xpr_1 = tmp0.concat(elements);
    this.ypr_1 = WebCryptoEdDsa$WebCryptoEdDsa$keyPairWrapper$lambda;
  }
}
class EdPublicKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    EdPublicKeyProcessor$instance = null;
    super();
    EdPublicKeyProcessor$instance = this;
  }
}
class EdPrivateKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    EdPrivateKeyProcessor$instance = null;
    super();
    EdPrivateKeyProcessor$instance = this;
  }
}
class WebCryptoHkdf {
  constructor() {
    WebCryptoHkdf$static_init();
    WebCryptoHkdf$instance = this;
  }
}
class WebCryptoHmac$HmacKey extends WebCryptoEncodableKey {
  constructor(key) {
    super(key, HmacKeyProcessor$getInstance());
    this.bps_1 = key;
  }
}
class WebCryptoHmac {
  constructor() {
    WebCryptoHmac$static_init();
    WebCryptoHmac$instance = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['sign', 'verify'];
    this.cps_1 = new WebCryptoKeyWrapper(tmp, WebCryptoHmac$WebCryptoHmac$HmacKey$_init_$ref_oab35p());
  }
}
class HmacKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    HmacKeyProcessor$instance = null;
    super();
    HmacKeyProcessor$instance = this;
  }
}
class WebCryptoPbkdf2 {
  constructor() {
    WebCryptoPbkdf2$static_init();
    WebCryptoPbkdf2$instance = this;
  }
}
class WebCryptoRsa$RsaPublicKey extends WebCryptoEncodableKey {
  constructor(publicKey) {
    super(publicKey, RsaPublicKeyProcessor$getInstance());
    this.fps_1 = publicKey;
  }
}
class WebCryptoRsa$RsaPrivateKey extends WebCryptoEncodableKey {
  constructor($outer, privateKey, $box) {
    if ($box === VOID)
      $box = {};
    $box.jps_1 = $outer;
    super(privateKey, RsaPrivateKeyProcessor$getInstance(), $box);
    this.ips_1 = privateKey;
  }
}
class WebCryptoRsa {
  constructor(algorithmName, publicKeyWrapper, privateKeyWrapper, keyPairWrapper) {
    this.kps_1 = algorithmName;
    this.lps_1 = publicKeyWrapper;
    this.mps_1 = privateKeyWrapper;
    var tmp0 = this.lps_1.cpr_1;
    // Inline function 'kotlin.collections.plus' call
    var elements = this.mps_1.cpr_1;
    // Inline function 'kotlin.js.asDynamic' call
    this.nps_1 = tmp0.concat(elements);
    this.ops_1 = WebCryptoRsa$WebCryptoRsa$keyPairWrapper$lambda(keyPairWrapper, this);
  }
}
class RsaPublicKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    RsaPublicKeyProcessor$instance = null;
    super();
    RsaPublicKeyProcessor$instance = this;
  }
}
class RsaPrivateKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    RsaPrivateKeyProcessor$instance = null;
    super();
    RsaPrivateKeyProcessor$instance = this;
  }
}
class WebCryptoRsaOaep$RsaOaepKeyPair {
  constructor(publicKey, privateKey) {
    this.pps_1 = publicKey;
    this.qps_1 = privateKey;
  }
}
class WebCryptoRsaOaep$RsaOaepPublicKey extends WebCryptoRsa$RsaPublicKey {}
class WebCryptoRsaOaep$RsaOaepPrivateKey extends WebCryptoRsa$RsaPrivateKey {
  constructor(privateKey) {
    super(WebCryptoRsaOaep$getInstance(), privateKey);
  }
}
class WebCryptoRsaOaep extends WebCryptoRsa {
  constructor() {
    WebCryptoRsaOaep$instance = null;
    WebCryptoRsaOaep$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['encrypt'];
    var tmp_0 = new WebCryptoKeyWrapper(tmp, WebCryptoRsaOaep$WebCryptoRsaOaep$RsaOaepPublicKey$_init_$ref_181fqk());
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = ['decrypt'];
    super('RSA-OAEP', tmp_0, new WebCryptoKeyWrapper(tmp_1, WebCryptoRsaOaep$WebCryptoRsaOaep$RsaOaepPrivateKey$_init_$ref_wsgh8()), WebCryptoRsaOaep$WebCryptoRsaOaep$RsaOaepKeyPair$_init_$ref_iszjqh());
    WebCryptoRsaOaep$instance = this;
  }
}
class WebCryptoRsaPkcs1$RsaPkcs1KeyPair {
  constructor(publicKey, privateKey) {
    this.rps_1 = publicKey;
    this.sps_1 = privateKey;
  }
}
class WebCryptoRsaPkcs1$RsaPkcs1PublicKey extends WebCryptoRsa$RsaPublicKey {}
class WebCryptoRsaPkcs1$RsaPkcs1PrivateKey extends WebCryptoRsa$RsaPrivateKey {
  constructor(privateKey) {
    super(WebCryptoRsaPkcs1$getInstance(), privateKey);
  }
}
class WebCryptoRsaPkcs1 extends WebCryptoRsa {
  constructor() {
    WebCryptoRsaPkcs1$instance = null;
    WebCryptoRsaPkcs1$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['verify'];
    var tmp_0 = new WebCryptoKeyWrapper(tmp, WebCryptoRsaPkcs1$WebCryptoRsaPkcs1$RsaPkcs1PublicKey$_init_$ref_3aui55());
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = ['sign'];
    super('RSASSA-PKCS1-v1_5', tmp_0, new WebCryptoKeyWrapper(tmp_1, WebCryptoRsaPkcs1$WebCryptoRsaPkcs1$RsaPkcs1PrivateKey$_init_$ref_2pie4x()), WebCryptoRsaPkcs1$WebCryptoRsaPkcs1$RsaPkcs1KeyPair$_init_$ref_v56p7o());
    WebCryptoRsaPkcs1$instance = this;
  }
}
class WebCryptoRsaPss$RsaPssKeyPair {
  constructor(publicKey, privateKey) {
    this.tps_1 = publicKey;
    this.ups_1 = privateKey;
  }
}
class WebCryptoRsaPss$RsaPssPublicKey extends WebCryptoRsa$RsaPublicKey {}
class WebCryptoRsaPss$RsaPssPrivateKey extends WebCryptoRsa$RsaPrivateKey {
  constructor(privateKey) {
    super(WebCryptoRsaPss$getInstance(), privateKey);
  }
}
class WebCryptoRsaPss extends WebCryptoRsa {
  constructor() {
    WebCryptoRsaPss$instance = null;
    WebCryptoRsaPss$static_init();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = ['verify'];
    var tmp_0 = new WebCryptoKeyWrapper(tmp, WebCryptoRsaPss$WebCryptoRsaPss$RsaPssPublicKey$_init_$ref_2aflh9());
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = ['sign'];
    super('RSA-PSS', tmp_0, new WebCryptoKeyWrapper(tmp_1, WebCryptoRsaPss$WebCryptoRsaPss$RsaPssPrivateKey$_init_$ref_xyzegr()), WebCryptoRsaPss$WebCryptoRsaPss$RsaPssKeyPair$_init_$ref_c5jpmi());
    WebCryptoRsaPss$instance = this;
  }
}
class WebCryptoXdh$XdhKeyPair {
  constructor(publicKey, privateKey) {
    this.vps_1 = publicKey;
    this.wps_1 = privateKey;
  }
}
class WebCryptoXdh$XdhPublicKey extends WebCryptoEncodableKey {
  constructor(publicKey) {
    super(publicKey, XdhPublicKeyProcessor$getInstance());
    this.zps_1 = publicKey;
  }
}
class WebCryptoXdh$XdhPrivateKey extends WebCryptoEncodableKey {
  constructor(privateKey) {
    super(privateKey, XdhPrivateKeyProcessor$getInstance());
    this.cpt_1 = privateKey;
  }
}
class WebCryptoXdh {
  constructor() {
    WebCryptoXdh$static_init();
    WebCryptoXdh$instance = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [];
    this.dpt_1 = new WebCryptoKeyWrapper(tmp, WebCryptoXdh$WebCryptoXdh$XdhPublicKey$_init_$ref_rtp0np());
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = ['deriveBits'];
    this.ept_1 = new WebCryptoKeyWrapper(tmp_0, WebCryptoXdh$WebCryptoXdh$XdhPrivateKey$_init_$ref_nth1vx());
    var tmp0 = this.dpt_1.cpr_1;
    // Inline function 'kotlin.collections.plus' call
    var elements = this.ept_1.cpr_1;
    // Inline function 'kotlin.js.asDynamic' call
    this.fpt_1 = tmp0.concat(elements);
    this.gpt_1 = WebCryptoXdh$WebCryptoXdh$keyPairWrapper$lambda;
  }
}
class XdhPublicKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    XdhPublicKeyProcessor$instance = null;
    super();
    XdhPublicKeyProcessor$instance = this;
  }
}
class XdhPrivateKeyProcessor extends WebCryptoKeyProcessor {
  constructor() {
    XdhPrivateKeyProcessor$instance = null;
    super();
    XdhPrivateKeyProcessor$instance = this;
  }
}
class WebCryptoKeyWrapper {
  constructor(usages, wrap) {
    this.cpr_1 = usages;
    this.dpr_1 = wrap;
  }
}
//endregion
function get_defaultProvider() {
  _init_properties_WebCryptoCryptographyProvider_kt__i22tls();
  return defaultProvider;
}
var defaultProvider;
var WebCrypto$delegate;
var WebCryptoCryptographyProvider$instance;
function WebCryptoCryptographyProvider$getInstance() {
  if (WebCryptoCryptographyProvider$instance === VOID)
    new WebCryptoCryptographyProvider();
  return WebCryptoCryptographyProvider$instance;
}
function defaultProvider$lambda() {
  _init_properties_WebCryptoCryptographyProvider_kt__i22tls();
  return WebCryptoCryptographyProvider$getInstance();
}
var properties_initialized_WebCryptoCryptographyProvider_kt_n89q9u;
function _init_properties_WebCryptoCryptographyProvider_kt__i22tls() {
  var state = properties_initialized_WebCryptoCryptographyProvider_kt_n89q9u;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_WebCryptoCryptographyProvider_kt_n89q9u = 0;
  try {
    defaultProvider = lazy(defaultProvider$lambda);
    WebCrypto$delegate = get_defaultProvider();
  } catch ($p) {
    var reason = $p;
    properties_initialized_WebCryptoCryptographyProvider_kt_n89q9u = 2;
    staticInitializationFailure(reason);
  }
}
var AesKeyProcessor$instance;
function AesKeyProcessor$getInstance() {
  if (AesKeyProcessor$instance === VOID)
    new AesKeyProcessor();
  return AesKeyProcessor$instance;
}
var WebCryptoAesCbc$static_init_state;
function WebCryptoAesCbc$static_init() {
  var state = WebCryptoAesCbc$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoAesCbc);
  }
  WebCryptoAesCbc$static_init_state = 0;
  try {
    AES$CBC$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoAesCbc$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoAesCbc$instance;
function WebCryptoAesCbc$getInstance() {
  WebCryptoAesCbc$static_init();
  if (WebCryptoAesCbc$instance === VOID)
    new WebCryptoAesCbc();
  return WebCryptoAesCbc$instance;
}
function WebCryptoAesCbc$WebCryptoAesCbc$AesCbcKey$_init_$ref_hzl569() {
  return constructCallableReference((p0) => new WebCryptoAesCbc$AesCbcKey(p0), 1, 0, 110, '<init>');
}
var WebCryptoAesCtr$static_init_state;
function WebCryptoAesCtr$static_init() {
  var state = WebCryptoAesCtr$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoAesCtr);
  }
  WebCryptoAesCtr$static_init_state = 0;
  try {
    AES$CTR$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoAesCtr$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoAesCtr$instance;
function WebCryptoAesCtr$getInstance() {
  WebCryptoAesCtr$static_init();
  if (WebCryptoAesCtr$instance === VOID)
    new WebCryptoAesCtr();
  return WebCryptoAesCtr$instance;
}
function WebCryptoAesCtr$WebCryptoAesCtr$AesCtrKey$_init_$ref_dqbhgu() {
  return constructCallableReference((p0) => new WebCryptoAesCtr$AesCtrKey(p0), 1, 0, 111, '<init>');
}
var WebCryptoAesGcm$static_init_state;
function WebCryptoAesGcm$static_init() {
  var state = WebCryptoAesGcm$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoAesGcm);
  }
  WebCryptoAesGcm$static_init_state = 0;
  try {
    AES$GCM$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoAesGcm$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoAesGcm$instance;
function WebCryptoAesGcm$getInstance() {
  WebCryptoAesGcm$static_init();
  if (WebCryptoAesGcm$instance === VOID)
    new WebCryptoAesGcm();
  return WebCryptoAesGcm$instance;
}
function WebCryptoAesGcm$WebCryptoAesGcm$AesGcmKey$_init_$ref_c6gwta() {
  return constructCallableReference((p0) => new WebCryptoAesGcm$AesGcmKey(p0), 1, 0, 112, '<init>');
}
var WebCryptoDigest$Companion$instance;
function WebCryptoDigest$Companion$getInstance() {
  WebCryptoDigest$static_init();
  return WebCryptoDigest$Companion$instance;
}
var WebCryptoDigest$static_init_state;
function WebCryptoDigest$static_init() {
  var state = WebCryptoDigest$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoDigest);
  }
  WebCryptoDigest$static_init_state = 0;
  try {
    if (WebCryptoDigest$Companion$instance === VOID)
      new WebCryptoDigest$Companion();
  } catch ($p) {
    var reason = $p;
    WebCryptoDigest$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function WebCryptoEc$WebCryptoEc$keyPairWrapper$lambda($keyPairWrapper, this$0) {
  return (it) => $keyPairWrapper(this$0.fpr_1.dpr_1(it.publicKey), this$0.gpr_1.dpr_1(it.privateKey));
}
var EcPublicKeyProcessor$instance;
function EcPublicKeyProcessor$getInstance() {
  if (EcPublicKeyProcessor$instance === VOID)
    new EcPublicKeyProcessor();
  return EcPublicKeyProcessor$instance;
}
var EcPrivateKeyProcessor$instance;
function EcPrivateKeyProcessor$getInstance() {
  if (EcPrivateKeyProcessor$instance === VOID)
    new EcPrivateKeyProcessor();
  return EcPrivateKeyProcessor$instance;
}
var WebCryptoEcdh$static_init_state;
function WebCryptoEcdh$static_init() {
  var state = WebCryptoEcdh$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoEcdh);
  }
  WebCryptoEcdh$static_init_state = 0;
  try {
    ECDH$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoEcdh$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoEcdh$instance;
function WebCryptoEcdh$getInstance() {
  WebCryptoEcdh$static_init();
  if (WebCryptoEcdh$instance === VOID)
    new WebCryptoEcdh();
  return WebCryptoEcdh$instance;
}
function WebCryptoEcdh$WebCryptoEcdh$EcdhPublicKey$_init_$ref_qw60az() {
  return constructCallableReference((p0) => new WebCryptoEcdh$EcdhPublicKey(p0), 1, 0, 113, '<init>');
}
function WebCryptoEcdh$WebCryptoEcdh$EcdhPrivateKey$_init_$ref_fchkbx() {
  return constructCallableReference((p0) => new WebCryptoEcdh$EcdhPrivateKey(p0), 1, 0, 114, '<init>');
}
function WebCryptoEcdh$WebCryptoEcdh$EcdhKeyPair$_init_$ref_yvd0nc() {
  return constructCallableReference((p0, p1) => new WebCryptoEcdh$EcdhKeyPair(p0, p1), 2, 0, 115, '<init>');
}
var WebCryptoEcdsa$static_init_state;
function WebCryptoEcdsa$static_init() {
  var state = WebCryptoEcdsa$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoEcdsa);
  }
  WebCryptoEcdsa$static_init_state = 0;
  try {
    ECDSA$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoEcdsa$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoEcdsa$instance;
function WebCryptoEcdsa$getInstance() {
  WebCryptoEcdsa$static_init();
  if (WebCryptoEcdsa$instance === VOID)
    new WebCryptoEcdsa();
  return WebCryptoEcdsa$instance;
}
function WebCryptoEcdsa$WebCryptoEcdsa$EcdsaPublicKey$_init_$ref_3f2hz7() {
  return constructCallableReference((p0) => new WebCryptoEcdsa$EcdsaPublicKey(p0), 1, 0, 116, '<init>');
}
function WebCryptoEcdsa$WebCryptoEcdsa$EcdsaPrivateKey$_init_$ref_22eo23() {
  return constructCallableReference((p0) => new WebCryptoEcdsa$EcdsaPrivateKey(p0), 1, 0, 117, '<init>');
}
function WebCryptoEcdsa$WebCryptoEcdsa$EcdsaKeyPair$_init_$ref_rty7eo() {
  return constructCallableReference((p0, p1) => new WebCryptoEcdsa$EcdsaKeyPair(p0, p1), 2, 0, 118, '<init>');
}
var WebCryptoEdDsa$static_init_state;
function WebCryptoEdDsa$static_init() {
  var state = WebCryptoEdDsa$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoEdDsa);
  }
  WebCryptoEdDsa$static_init_state = 0;
  try {
    EdDSA$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoEdDsa$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoEdDsa$instance;
function WebCryptoEdDsa$getInstance() {
  WebCryptoEdDsa$static_init();
  if (WebCryptoEdDsa$instance === VOID)
    new WebCryptoEdDsa();
  return WebCryptoEdDsa$instance;
}
function WebCryptoEdDsa$WebCryptoEdDsa$EdDsaPublicKey$_init_$ref_boly8u() {
  return constructCallableReference((p0) => new WebCryptoEdDsa$EdDsaPublicKey(p0), 1, 0, 119, '<init>');
}
function WebCryptoEdDsa$WebCryptoEdDsa$EdDsaPrivateKey$_init_$ref_qzbquu() {
  return constructCallableReference((p0) => new WebCryptoEdDsa$EdDsaPrivateKey(p0), 1, 0, 120, '<init>');
}
function WebCryptoEdDsa$WebCryptoEdDsa$keyPairWrapper$lambda(it) {
  return new WebCryptoEdDsa$EdDsaKeyPair(new WebCryptoEdDsa$EdDsaPublicKey(it.publicKey), new WebCryptoEdDsa$EdDsaPrivateKey(it.privateKey));
}
var EdPublicKeyProcessor$instance;
function EdPublicKeyProcessor$getInstance() {
  if (EdPublicKeyProcessor$instance === VOID)
    new EdPublicKeyProcessor();
  return EdPublicKeyProcessor$instance;
}
var EdPrivateKeyProcessor$instance;
function EdPrivateKeyProcessor$getInstance() {
  if (EdPrivateKeyProcessor$instance === VOID)
    new EdPrivateKeyProcessor();
  return EdPrivateKeyProcessor$instance;
}
var WebCryptoHkdf$static_init_state;
function WebCryptoHkdf$static_init() {
  var state = WebCryptoHkdf$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoHkdf);
  }
  WebCryptoHkdf$static_init_state = 0;
  try {
    HKDF$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoHkdf$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoHkdf$instance;
function WebCryptoHkdf$getInstance() {
  WebCryptoHkdf$static_init();
  if (WebCryptoHkdf$instance === VOID)
    new WebCryptoHkdf();
  return WebCryptoHkdf$instance;
}
var WebCryptoHmac$static_init_state;
function WebCryptoHmac$static_init() {
  var state = WebCryptoHmac$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoHmac);
  }
  WebCryptoHmac$static_init_state = 0;
  try {
    HMAC$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoHmac$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoHmac$instance;
function WebCryptoHmac$getInstance() {
  WebCryptoHmac$static_init();
  if (WebCryptoHmac$instance === VOID)
    new WebCryptoHmac();
  return WebCryptoHmac$instance;
}
function WebCryptoHmac$WebCryptoHmac$HmacKey$_init_$ref_oab35p() {
  return constructCallableReference((p0) => new WebCryptoHmac$HmacKey(p0), 1, 0, 121, '<init>');
}
var HmacKeyProcessor$instance;
function HmacKeyProcessor$getInstance() {
  if (HmacKeyProcessor$instance === VOID)
    new HmacKeyProcessor();
  return HmacKeyProcessor$instance;
}
var WebCryptoPbkdf2$static_init_state;
function WebCryptoPbkdf2$static_init() {
  var state = WebCryptoPbkdf2$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoPbkdf2);
  }
  WebCryptoPbkdf2$static_init_state = 0;
  try {
    PBKDF2$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoPbkdf2$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoPbkdf2$instance;
function WebCryptoPbkdf2$getInstance() {
  WebCryptoPbkdf2$static_init();
  if (WebCryptoPbkdf2$instance === VOID)
    new WebCryptoPbkdf2();
  return WebCryptoPbkdf2$instance;
}
function WebCryptoRsa$WebCryptoRsa$keyPairWrapper$lambda($keyPairWrapper, this$0) {
  return (it) => $keyPairWrapper(this$0.lps_1.dpr_1(it.publicKey), this$0.mps_1.dpr_1(it.privateKey));
}
var RsaPublicKeyProcessor$instance;
function RsaPublicKeyProcessor$getInstance() {
  if (RsaPublicKeyProcessor$instance === VOID)
    new RsaPublicKeyProcessor();
  return RsaPublicKeyProcessor$instance;
}
var RsaPrivateKeyProcessor$instance;
function RsaPrivateKeyProcessor$getInstance() {
  if (RsaPrivateKeyProcessor$instance === VOID)
    new RsaPrivateKeyProcessor();
  return RsaPrivateKeyProcessor$instance;
}
var WebCryptoRsaOaep$static_init_state;
function WebCryptoRsaOaep$static_init() {
  var state = WebCryptoRsaOaep$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoRsaOaep);
  }
  WebCryptoRsaOaep$static_init_state = 0;
  try {
    RSA$OAEP$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoRsaOaep$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoRsaOaep$instance;
function WebCryptoRsaOaep$getInstance() {
  WebCryptoRsaOaep$static_init();
  if (WebCryptoRsaOaep$instance === VOID)
    new WebCryptoRsaOaep();
  return WebCryptoRsaOaep$instance;
}
function WebCryptoRsaOaep$WebCryptoRsaOaep$RsaOaepPublicKey$_init_$ref_181fqk() {
  return constructCallableReference((p0) => new WebCryptoRsaOaep$RsaOaepPublicKey(p0), 1, 0, 122, '<init>');
}
function WebCryptoRsaOaep$WebCryptoRsaOaep$RsaOaepPrivateKey$_init_$ref_wsgh8() {
  return constructCallableReference((p0) => new WebCryptoRsaOaep$RsaOaepPrivateKey(p0), 1, 0, 123, '<init>');
}
function WebCryptoRsaOaep$WebCryptoRsaOaep$RsaOaepKeyPair$_init_$ref_iszjqh() {
  return constructCallableReference((p0, p1) => new WebCryptoRsaOaep$RsaOaepKeyPair(p0, p1), 2, 0, 124, '<init>');
}
var WebCryptoRsaPkcs1$static_init_state;
function WebCryptoRsaPkcs1$static_init() {
  var state = WebCryptoRsaPkcs1$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoRsaPkcs1);
  }
  WebCryptoRsaPkcs1$static_init_state = 0;
  try {
    RSA$PKCS1$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoRsaPkcs1$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoRsaPkcs1$instance;
function WebCryptoRsaPkcs1$getInstance() {
  WebCryptoRsaPkcs1$static_init();
  if (WebCryptoRsaPkcs1$instance === VOID)
    new WebCryptoRsaPkcs1();
  return WebCryptoRsaPkcs1$instance;
}
function WebCryptoRsaPkcs1$WebCryptoRsaPkcs1$RsaPkcs1PublicKey$_init_$ref_3aui55() {
  return constructCallableReference((p0) => new WebCryptoRsaPkcs1$RsaPkcs1PublicKey(p0), 1, 0, 125, '<init>');
}
function WebCryptoRsaPkcs1$WebCryptoRsaPkcs1$RsaPkcs1PrivateKey$_init_$ref_2pie4x() {
  return constructCallableReference((p0) => new WebCryptoRsaPkcs1$RsaPkcs1PrivateKey(p0), 1, 0, 126, '<init>');
}
function WebCryptoRsaPkcs1$WebCryptoRsaPkcs1$RsaPkcs1KeyPair$_init_$ref_v56p7o() {
  return constructCallableReference((p0, p1) => new WebCryptoRsaPkcs1$RsaPkcs1KeyPair(p0, p1), 2, 0, 127, '<init>');
}
var WebCryptoRsaPss$static_init_state;
function WebCryptoRsaPss$static_init() {
  var state = WebCryptoRsaPss$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoRsaPss);
  }
  WebCryptoRsaPss$static_init_state = 0;
  try {
    RSA$PSS$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoRsaPss$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoRsaPss$instance;
function WebCryptoRsaPss$getInstance() {
  WebCryptoRsaPss$static_init();
  if (WebCryptoRsaPss$instance === VOID)
    new WebCryptoRsaPss();
  return WebCryptoRsaPss$instance;
}
function WebCryptoRsaPss$WebCryptoRsaPss$RsaPssPublicKey$_init_$ref_2aflh9() {
  return constructCallableReference((p0) => new WebCryptoRsaPss$RsaPssPublicKey(p0), 1, 0, 128, '<init>');
}
function WebCryptoRsaPss$WebCryptoRsaPss$RsaPssPrivateKey$_init_$ref_xyzegr() {
  return constructCallableReference((p0) => new WebCryptoRsaPss$RsaPssPrivateKey(p0), 1, 0, 129, '<init>');
}
function WebCryptoRsaPss$WebCryptoRsaPss$RsaPssKeyPair$_init_$ref_c5jpmi() {
  return constructCallableReference((p0, p1) => new WebCryptoRsaPss$RsaPssKeyPair(p0, p1), 2, 0, 130, '<init>');
}
var WebCryptoXdh$static_init_state;
function WebCryptoXdh$static_init() {
  var state = WebCryptoXdh$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(WebCryptoXdh);
  }
  WebCryptoXdh$static_init_state = 0;
  try {
    XDH$static_init();
  } catch ($p) {
    var reason = $p;
    WebCryptoXdh$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var WebCryptoXdh$instance;
function WebCryptoXdh$getInstance() {
  WebCryptoXdh$static_init();
  if (WebCryptoXdh$instance === VOID)
    new WebCryptoXdh();
  return WebCryptoXdh$instance;
}
function WebCryptoXdh$WebCryptoXdh$XdhPublicKey$_init_$ref_rtp0np() {
  return constructCallableReference((p0) => new WebCryptoXdh$XdhPublicKey(p0), 1, 0, 131, '<init>');
}
function WebCryptoXdh$WebCryptoXdh$XdhPrivateKey$_init_$ref_nth1vx() {
  return constructCallableReference((p0) => new WebCryptoXdh$XdhPrivateKey(p0), 1, 0, 132, '<init>');
}
function WebCryptoXdh$WebCryptoXdh$keyPairWrapper$lambda(it) {
  return new WebCryptoXdh$XdhKeyPair(new WebCryptoXdh$XdhPublicKey(it.publicKey), new WebCryptoXdh$XdhPrivateKey(it.privateKey));
}
var XdhPublicKeyProcessor$instance;
function XdhPublicKeyProcessor$getInstance() {
  if (XdhPublicKeyProcessor$instance === VOID)
    new XdhPublicKeyProcessor();
  return XdhPublicKeyProcessor$instance;
}
var XdhPrivateKeyProcessor$instance;
function XdhPrivateKeyProcessor$getInstance() {
  if (XdhPrivateKeyProcessor$instance === VOID)
    new XdhPrivateKeyProcessor();
  return XdhPrivateKeyProcessor$instance;
}
function nonBlocking() {
  throw IllegalStateException.k1('Only non-blocking(suspend) calls are supported in WebCrypto');
}
function get_initHook() {
  return initHook;
}
var initHook;
function initHook$init$() {
  CryptographySystem$getInstance().vpl(get_defaultProvider(), 100);
  return Unit$instance;
}
//region block: post-declaration
initMetadataForObject(WebCryptoCryptographyProvider, 'WebCryptoCryptographyProvider');
initMetadataForClass(WebCryptoEncodableKey, 'WebCryptoEncodableKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoAes$AesKey, 'AesKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoAes, 'WebCryptoAes', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForClass(WebCryptoKeyProcessor, 'WebCryptoKeyProcessor');
initMetadataForObject(AesKeyProcessor, 'AesKeyProcessor');
initMetadataForClass(WebCryptoAesCbc$AesCbcKey, 'AesCbcKey', VOID, VOID, VOID, [1]);
initMetadataForObject(WebCryptoAesCbc, 'WebCryptoAesCbc', VOID, VOID, [AES$CBC]);
initMetadataForClass(WebCryptoAesCtr$AesCtrKey, 'AesCtrKey', VOID, VOID, VOID, [1]);
initMetadataForObject(WebCryptoAesCtr, 'WebCryptoAesCtr', VOID, VOID, [AES$CTR]);
initMetadataForClass(WebCryptoAesGcm$AesGcmKey, 'AesGcmKey', VOID, VOID, VOID, [1]);
initMetadataForObject(WebCryptoAesGcm, 'WebCryptoAesGcm', VOID, VOID, [AES$GCM]);
initMetadataForCompanion(WebCryptoDigest$Companion);
initMetadataForClass(WebCryptoDigest, 'WebCryptoDigest', VOID, VOID, [CryptographyAlgorithm, Hasher], [1]);
initMetadataForClass(WebCryptoEc$EcPublicKey, 'EcPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoEc$EcPrivateKey, 'EcPrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForClass(WebCryptoEc, 'WebCryptoEc', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForObject(EcPublicKeyProcessor, 'EcPublicKeyProcessor');
initMetadataForObject(EcPrivateKeyProcessor, 'EcPrivateKeyProcessor');
initMetadataForClass(WebCryptoEcdh$EcdhKeyPair, 'EcdhKeyPair');
initMetadataForClass(WebCryptoEcdh$EcdhPublicKey, 'EcdhPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoEcdh$EcdhPrivateKey, 'EcdhPrivateKey', VOID, VOID, VOID, [1, 0]);
initMetadataForObject(WebCryptoEcdh, 'WebCryptoEcdh', VOID, VOID, [ECDH]);
initMetadataForClass(WebCryptoEcdsa$EcdsaKeyPair, 'EcdsaKeyPair');
initMetadataForClass(WebCryptoEcdsa$EcdsaPublicKey, 'EcdsaPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoEcdsa$EcdsaPrivateKey, 'EcdsaPrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForObject(WebCryptoEcdsa, 'WebCryptoEcdsa', VOID, VOID, [ECDSA]);
initMetadataForClass(WebCryptoEdDsa$EdDsaKeyPair, 'EdDsaKeyPair');
initMetadataForClass(WebCryptoEdDsa$EdDsaPublicKey, 'EdDsaPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoEdDsa$EdDsaPrivateKey, 'EdDsaPrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForObject(WebCryptoEdDsa, 'WebCryptoEdDsa', VOID, VOID, [EdDSA]);
initMetadataForObject(EdPublicKeyProcessor, 'EdPublicKeyProcessor');
initMetadataForObject(EdPrivateKeyProcessor, 'EdPrivateKeyProcessor');
initMetadataForObject(WebCryptoHkdf, 'WebCryptoHkdf', VOID, VOID, [HKDF]);
initMetadataForClass(WebCryptoHmac$HmacKey, 'HmacKey', VOID, VOID, VOID, [1]);
initMetadataForObject(WebCryptoHmac, 'WebCryptoHmac', VOID, VOID, [HMAC]);
initMetadataForObject(HmacKeyProcessor, 'HmacKeyProcessor');
initMetadataForObject(WebCryptoPbkdf2, 'WebCryptoPbkdf2', VOID, VOID, [PBKDF2]);
initMetadataForClass(WebCryptoRsa$RsaPublicKey, 'RsaPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoRsa$RsaPrivateKey, 'RsaPrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForClass(WebCryptoRsa, 'WebCryptoRsa', VOID, VOID, [CryptographyAlgorithm]);
initMetadataForObject(RsaPublicKeyProcessor, 'RsaPublicKeyProcessor');
initMetadataForObject(RsaPrivateKeyProcessor, 'RsaPrivateKeyProcessor');
initMetadataForClass(WebCryptoRsaOaep$RsaOaepKeyPair, 'RsaOaepKeyPair');
initMetadataForClass(WebCryptoRsaOaep$RsaOaepPublicKey, 'RsaOaepPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoRsaOaep$RsaOaepPrivateKey, 'RsaOaepPrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForObject(WebCryptoRsaOaep, 'WebCryptoRsaOaep', VOID, VOID, [RSA$OAEP]);
initMetadataForClass(WebCryptoRsaPkcs1$RsaPkcs1KeyPair, 'RsaPkcs1KeyPair');
initMetadataForClass(WebCryptoRsaPkcs1$RsaPkcs1PublicKey, 'RsaPkcs1PublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoRsaPkcs1$RsaPkcs1PrivateKey, 'RsaPkcs1PrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForObject(WebCryptoRsaPkcs1, 'WebCryptoRsaPkcs1', VOID, VOID, [RSA$PKCS1]);
initMetadataForClass(WebCryptoRsaPss$RsaPssKeyPair, 'RsaPssKeyPair');
initMetadataForClass(WebCryptoRsaPss$RsaPssPublicKey, 'RsaPssPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoRsaPss$RsaPssPrivateKey, 'RsaPssPrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForObject(WebCryptoRsaPss, 'WebCryptoRsaPss', VOID, VOID, [RSA$PSS]);
initMetadataForClass(WebCryptoXdh$XdhKeyPair, 'XdhKeyPair');
initMetadataForClass(WebCryptoXdh$XdhPublicKey, 'XdhPublicKey', VOID, VOID, VOID, [1]);
initMetadataForClass(WebCryptoXdh$XdhPrivateKey, 'XdhPrivateKey', VOID, VOID, VOID, [0, 1]);
initMetadataForObject(WebCryptoXdh, 'WebCryptoXdh', VOID, VOID, [XDH]);
initMetadataForObject(XdhPublicKeyProcessor, 'XdhPublicKeyProcessor');
initMetadataForObject(XdhPrivateKeyProcessor, 'XdhPrivateKeyProcessor');
initMetadataForClass(WebCryptoKeyWrapper, 'WebCryptoKeyWrapper');
//endregion
//region block: init
properties_initialized_WebCryptoCryptographyProvider_kt_n89q9u = 1;
WebCryptoAesCbc$static_init_state = 1;
WebCryptoAesCtr$static_init_state = 1;
WebCryptoAesGcm$static_init_state = 1;
WebCryptoDigest$static_init_state = 1;
WebCryptoEcdh$static_init_state = 1;
WebCryptoEcdsa$static_init_state = 1;
WebCryptoEdDsa$static_init_state = 1;
WebCryptoHkdf$static_init_state = 1;
WebCryptoHmac$static_init_state = 1;
WebCryptoPbkdf2$static_init_state = 1;
WebCryptoRsaOaep$static_init_state = 1;
WebCryptoRsaPkcs1$static_init_state = 1;
WebCryptoRsaPss$static_init_state = 1;
WebCryptoXdh$static_init_state = 1;
//endregion
//region block: eager init
initHook = initHook$init$();
//endregion
//region block: exports
var initHook_0 = {get: get_initHook};
export {
  initHook_0 as initHook,
};
//endregion

//# sourceMappingURL=cryptography-kotlin-cryptography-provider-webcrypto.mjs.map
