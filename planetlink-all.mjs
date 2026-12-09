import {
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  VOID3gxj6tk5isa35 as VOID,
  listOf1jh22dvmctj1r as listOf,
} from './kotlin-kotlin-stdlib.mjs';
import { PlanetLink$Companion$instancevnpycl9grurv as PlanetLink$Companion$instance } from './planetlink-core.mjs';
import { PlanetLinkEx$instance31gwom86j03wj as PlanetLinkEx$instance } from './planetlink-bluesky.mjs';
import { PlanetLinkEx$instance3uimy340l5u0s as PlanetLinkEx$instance_0 } from './planetlink-misskey.mjs';
import { PlanetLinkEx$instancepmybb9irh6cm as PlanetLinkEx$instance_1 } from './planetlink-mastodon.mjs';
import { PlanetLinkEx$instance3a6r3elofgfy3 as PlanetLinkEx$instance_2 } from './planetlink-matrix.mjs';
import './kotlin-kotlin-stdlib.mjs';
import './ktor-ktor-client-core.mjs';
import './cryptography-kotlin-cryptography-provider-webcrypto.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class ServiceEx {
  jpt(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    return 'twitter' === _this__u8e3s4.type.toLowerCase();
  }
  xie(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    return 'slack' === _this__u8e3s4.type.toLowerCase();
  }
  kpt(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    return 'facebook' === _this__u8e3s4.type.toLowerCase();
  }
  lpt(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    if ('tumblr' === _this__u8e3s4.type.toLowerCase()) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = 'tumber' === _this__u8e3s4.type.toLowerCase();
    }
    return tmp;
  }
  mpt(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    return 'nostr' === _this__u8e3s4.type.toLowerCase();
  }
  npt(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    return 'matrix' === _this__u8e3s4.type.toLowerCase();
  }
  xpp(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    return 'saypip' === _this__u8e3s4.type.toLowerCase();
  }
}
class Reference {
  constructor() {
    Reference$instance = this;
    this.references = listOf([PlanetLink$Companion$instance, PlanetLinkEx$instance, PlanetLinkEx$instance_0, PlanetLinkEx$instance_1, PlanetLinkEx$instance_2]);
  }
  opt() {
    return this.references;
  }
}
//endregion
var ServiceEx$instance;
function ServiceEx$getInstance() {
  return ServiceEx$instance;
}
var Reference$instance;
function Reference$getInstance() {
  if (Reference$instance === VOID)
    new Reference();
  return Reference$instance;
}
//region block: post-declaration
initMetadataForObject(ServiceEx, 'ServiceEx');
initMetadataForObject(Reference, 'Reference');
//endregion
//region block: init
ServiceEx$instance = new ServiceEx();
//endregion
//region block: exports
ServiceEx.getInstance = ServiceEx$getInstance;
Reference.getInstance = Reference$getInstance;
export {
  ServiceEx as ServiceEx,
  Reference as Reference,
};
//endregion

//# sourceMappingURL=planetlink-all.mjs.map
