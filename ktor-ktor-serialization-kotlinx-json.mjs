import {
  VOID3gxj6tk5isa35 as VOID,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
} from './kotlin-kotlin-stdlib.mjs';
import { ContentType$Application$getInstance3vhi2qmce4cj0 as ContentType$Application$getInstance } from './ktor-ktor-http.mjs';
import { serialization1fpeds7cruos4 as serialization } from './ktor-ktor-serialization-kotlinx.mjs';
import { Jsonsmkyu9xjl7fv as Json } from './kotlinx-serialization-kotlinx-serialization-json.mjs';
//region block: imports
//endregion
//region block: pre-declaration
//endregion
function get_DefaultJson() {
  _init_properties_JsonSupport_kt__yf438r();
  return DefaultJson;
}
var DefaultJson;
function json(_this__u8e3s4, json, contentType) {
  json = json === VOID ? get_DefaultJson() : json;
  contentType = contentType === VOID ? ContentType$Application$getInstance().j41_1 : contentType;
  _init_properties_JsonSupport_kt__yf438r();
  serialization(_this__u8e3s4, contentType, json);
}
function DefaultJson$lambda($this$Json) {
  _init_properties_JsonSupport_kt__yf438r();
  $this$Json.v1p_1 = true;
  $this$Json.y1p_1 = true;
  $this$Json.j1q_1 = true;
  $this$Json.k1q_1 = true;
  $this$Json.z1p_1 = false;
  $this$Json.l1q_1 = false;
  return Unit$instance;
}
var properties_initialized_JsonSupport_kt_9cgd93;
function _init_properties_JsonSupport_kt__yf438r() {
  var state = properties_initialized_JsonSupport_kt_9cgd93;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_JsonSupport_kt_9cgd93 = 0;
  try {
    DefaultJson = Json(VOID, DefaultJson$lambda);
  } catch ($p) {
    var reason = $p;
    properties_initialized_JsonSupport_kt_9cgd93 = 2;
    staticInitializationFailure(reason);
  }
}
//region block: init
properties_initialized_JsonSupport_kt_9cgd93 = 1;
//endregion
//region block: exports
export {
  json as jsonu6qnfo3b405p,
};
//endregion

//# sourceMappingURL=ktor-ktor-serialization-kotlinx-json.mjs.map
