import {
  VOID3gxj6tk5isa35 as VOID,
  captureStack1fzi4aczwc4hg as captureStack,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  Exceptiondt2hlxn7j7vw as Exception,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  $3l5vvh8yg0ier as $,
  equals2au1ep9vhcato as equals,
  FunctionAdapter3lcrrz3moet5b as FunctionAdapter,
  isInterface3d6p8outrmvmk as isInterface,
  hashCodeq5arwsb9dgti as hashCode,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
} from './kotlin-kotlin-stdlib.mjs';
import {
  asFlow3ngsnn5xpz8pw as asFlow,
  firstOrNull1sz36fdcyca21 as firstOrNull,
  FlowCollector26clgpmzihvke as FlowCollector,
} from './kotlinx-coroutines-core.mjs';
import { NullBody$instance22vwyocs8eppk as NullBody$instance } from './ktor-ktor-http.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class ContentConvertException extends Exception {
  constructor(message, cause) {
    return new.target.r4n(message, cause);
  }
  static r4n(message, cause) {
    cause = cause === VOID ? null : cause;
    var $this = this.p1(message, cause);
    captureStack($this, $this.q4n_1);
    return $this;
  }
}
class JsonConvertException extends ContentConvertException {
  constructor(message, cause) {
    return new.target.o4n(message, cause);
  }
  static o4n(message, cause) {
    cause = cause === VOID ? null : cause;
    var $this = this.r4n(message, cause);
    captureStack($this, $this.n4n_1);
    return $this;
  }
}
class Configuration {}
function register$default(contentType, converter, configuration, $super) {
  var tmp;
  if (configuration === VOID) {
    tmp = Configuration$Configuration$register$lambda;
  } else {
    tmp = configuration;
  }
  configuration = tmp;
  var tmp_0;
  if ($super === VOID) {
    this.s4n(contentType, converter, configuration);
    tmp_0 = Unit$instance;
  } else {
    tmp_0 = $super.s4n.call(this, contentType, converter, configuration);
  }
  return tmp_0;
}
class _no_name_provided_$sam$kotlinx_coroutines_flow_FlowCollector$0_mwr9pm {
  constructor(function_0) {
    this.u4n_1 = function_0;
  }
  *h2q(value, $completion) {
    return yield* $(this.u4n_1(value, $completion), $completion);
  }
  f7() {
    return this.u4n_1;
  }
  equals(other) {
    var tmp;
    if (!(other == null) && isInterface(other, FlowCollector)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.f7(), other.f7());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  hashCode() {
    return hashCode(this.f7());
  }
}
class deserialize$$inlined$map$1 {
  constructor($this, $charset, $typeInfo, $body) {
    this.w4n_1 = $this;
    this.x4n_1 = $charset;
    this.y4n_1 = $typeInfo;
    this.z4n_1 = $body;
  }
  *g2q(collector, $completion) {
    var tmp = _no_name_provided_$deserialize$o$collect$slambda_c8os17(collector, this.x4n_1, this.y4n_1, this.z4n_1);
    yield* this.w4n_1.e2q(new _no_name_provided_$sam$kotlinx_coroutines_flow_FlowCollector$0_mwr9pm(tmp), $completion);
    return Unit$instance;
  }
  e2q(collector, $completion) {
    return this.g2q(collector, $completion);
  }
}
//endregion
function *deserialize(_this__u8e3s4, body, typeInfo, charset, $completion) {
  // Inline function 'kotlinx.coroutines.flow.map' call
  // Inline function 'kotlinx.coroutines.flow.unsafeTransform' call
  var this_0 = asFlow(_this__u8e3s4);
  // Inline function 'kotlinx.coroutines.flow.internal.unsafeFlow' call
  var tmp = new deserialize$$inlined$map$1(this_0, charset, typeInfo, body);
  var result = yield* firstOrNull(tmp, deserialize$slambda(body), $completion);
  var tmp_0;
  if (!(result == null)) {
    tmp_0 = result;
  } else if (!body.n3p()) {
    tmp_0 = body;
  } else if (typeInfo.i3z_1) {
    tmp_0 = NullBody$instance;
  } else {
    throw ContentConvertException.r4n('No suitable converter found for ' + typeInfo.toString());
  }
  return tmp_0;
}
function Configuration$Configuration$register$lambda(_this__u8e3s4) {
  return Unit$instance;
}
function _no_name_provided_$deserialize$o$collect$slambda_c8os17($$this$unsafeFlow, $charset, $typeInfo, $body) {
  return constructCallableReference((value, $completion) => orPromise($completion, function *($completion) {
    var tmp0 = $$this$unsafeFlow;
    var tmp$ret$1 = yield* value.v4n($charset, $typeInfo, $body, $completion);
    yield* tmp0.h2q(tmp$ret$1, $completion);
    return Unit$instance;
  }), 1);
}
function deserialize$slambda($body) {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    return !(it == null) || $body.n3p();
  }), 1);
}
//region block: post-declaration
initMetadataForClass(ContentConvertException, 'ContentConvertException');
initMetadataForClass(JsonConvertException, 'JsonConvertException');
initMetadataForInterface(Configuration, 'Configuration');
initMetadataForClass(_no_name_provided_$sam$kotlinx_coroutines_flow_FlowCollector$0_mwr9pm, 'sam$kotlinx_coroutines_flow_FlowCollector$0', VOID, VOID, [FlowCollector, FunctionAdapter], [1]);
initMetadataForClass(deserialize$$inlined$map$1, VOID, VOID, VOID, VOID, [1]);
//endregion
//region block: exports
export {
  deserialize as deserialize3e6u4ptep3aeu,
  register$default as register$default2ko31hm484mcz,
  Configuration as Configuration20xgygxdzhlk5,
  JsonConvertException as JsonConvertExceptiongnc5x6xwaf77,
};
//endregion

//# sourceMappingURL=ktor-ktor-serialization.mjs.map
