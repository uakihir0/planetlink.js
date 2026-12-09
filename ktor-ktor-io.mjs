import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  VOID3gxj6tk5isa35 as VOID,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  Result$Companion$instancejy2056q2ma5w as Result$Companion$instance,
  Result$__init__impl__6qmjmw32zdzqrocazzs as Result$__init__impl__6qmjmw,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  toString30pk9tzaqopn as toString,
  hashCodeq5arwsb9dgti as hashCode,
  equals2au1ep9vhcato as equals,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  createFailure8paxfkfa5dc7 as createFailure,
  Result3t1vadv16kmzk as Result,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  toString1h6jjoch8cjt8 as toString_0,
  newThrowablezl37abp36p5f as newThrowable,
  stackTraceToString2670q6lbhdojj as stackTraceToString,
  protoOf180f3jzyo7rfj as protoOf,
  isInterface3d6p8outrmvmk as isInterface,
  FunctionAdapter3lcrrz3moet5b as FunctionAdapter,
  CancellationException3b36o9qz53rgr as CancellationException,
  fromInt2ii0rejb1w62w as fromInt,
  numberToLong2pakxeg38estk as numberToLong,
  add2suhfggl4zvkk as add,
  intercepted2ogpsikxxj4u0 as intercepted,
  noWhenBranchMatchedException2a6r7ubxgky5j as noWhenBranchMatchedException,
  convertToInty04h231mmjoh as convertToInt,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString_1,
  captureStack1fzi4aczwc4hg as captureStack,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  get_ONEazvfdh9ju3d4 as get_ONE,
  replace3le3ie7l9k8aq as replace,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  subtract2orl8z9upxd9l as subtract,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  EmptyCoroutineContext$instance3dshdbvg42f79 as EmptyCoroutineContext$instance,
  Continuation1aa2oekvx7jm7 as Continuation,
  $3l5vvh8yg0ier as $,
  Enum3alwj03lh1n41 as Enum,
  ArrayList3it5z8td81qkl as ArrayList,
  listOf1jh22dvmctj1r as listOf,
  StringBuildermazzzhj6kkai as StringBuilder,
  charSequenceLength3278n89t01tmv as charSequenceLength,
  encodeToByteArray1onwao0uakjfh as encodeToByteArray,
  AutoCloseable1l5p57f9lp7kv as AutoCloseable,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  replaceqbix900hl8kl as replace_0,
  getStringHashCode26igk1bx568vk as getStringHashCode,
  charSequenceSubSequence1iwpdba8s3jc7 as charSequenceSubSequence,
  isCharSequence1ju9jr1w86plq as isCharSequence,
  trim11nh7r46at6sx as trim,
  toByte4i43936u611k as toByte,
  decodeToString1x4faah2liw2p as decodeToString,
  setOf45ia9pnfhe90 as setOf,
  charSequenceGet1vxk1y5n17t1z as charSequenceGet,
  Char$toInt_impl_972ymf28v1p2u6jau5g as Char$toInt_impl_972ymf,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
} from './kotlin-kotlin-stdlib.mjs';
import {
  DisposableHandle1uzxt8frdchxn as DisposableHandle,
  CopyableThrowable1mvc99jcyvivf as CopyableThrowable,
  CancellableContinuationImpl1cx201opicavg as CancellableContinuationImpl,
  launch1c91vkjzdi9sd as launch,
  startCoroutineCancellable18shtfwdieib as startCoroutineCancellable,
  get_job2zvlvce9o9a29 as get_job,
  Job13y4jkazwjho0 as Job,
  cancel1xim2hrvjmwpn as cancel,
  Dispatchers$getInstance128lm494a5r5s as Dispatchers$getInstance,
} from './kotlinx-coroutines-core.mjs';
import {
  Buffergs925ekssbch as Buffer,
  indexOf29nspdgx2e3ap as indexOf,
  IOException1wyutdmfe71nu as IOException,
  EOFExceptionh831u25jcq9n as EOFException,
  readByteString2hnsbql6t4ads as readByteString,
  readStringo8i62qxt5m4m as readString,
  readString3v6duspiz33tv as readString_0,
  readString2nvggcfaijfhd as readString_1,
  readByteArray1fhzfwi2j014k as readByteArray,
  writeString33ca4btrgctw7 as writeString,
  readByteArray1ri21h2rciakw as readByteArray_0,
} from './kotlinx-io-kotlinx-io-core.mjs';
import { atomic$ref$130aurmcwdfdf1 as atomic$ref$1 } from './kotlinx-atomicfu.mjs';
import { decodeToString2ede220pr5xir as decodeToString_0 } from './kotlinx-io-kotlinx-io-bytestring.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class ByteChannel$Slot$Companion {
  constructor() {
    ByteChannel$Slot$Companion$instance = this;
    this.x3n_1 = new ByteChannel$Slot$Closed(null);
    // Inline function 'kotlin.Result$Companion.success' call
    this.y3n_1 = Result$__init__impl__6qmjmw(Unit$instance);
  }
}
class ByteChannel$Slot {}
class ByteChannel$Slot$Empty {
  toString() {
    return 'Empty';
  }
  hashCode() {
    return -231472095;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Empty))
      return false;
    return true;
  }
}
class ByteChannel$Slot$Closed {
  constructor(cause) {
    this.z3n_1 = cause;
  }
  toString() {
    return 'Closed(' + 'cause=' + toString(this.z3n_1) + ')';
  }
  hashCode() {
    return this.z3n_1 == null ? 0 : hashCode(this.z3n_1);
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Closed))
      return false;
    if (!equals(this.z3n_1, other.z3n_1))
      return false;
    return true;
  }
}
class ByteChannel$Slot$Task {}
function resume() {
  return this.b3o().af(ByteChannel$Slot$Companion$getInstance().y3n_1);
}
function resume_0(throwable) {
  var tmp = this.b3o();
  var tmp_0;
  if (throwable == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.Result$Companion.failure' call
    var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(throwable));
    tmp_0 = new Result(tmp$ret$0);
  }
  var tmp1_elvis_lhs = tmp_0;
  return tmp.af(tmp1_elvis_lhs == null ? ByteChannel$Slot$Companion$getInstance().y3n_1 : tmp1_elvis_lhs.nx_1);
}
class ByteChannel$Slot$Read {
  constructor(continuation) {
    this.f3o_1 = continuation;
    this.g3o_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('ReadTask 0x' + toString_0(hashCode(this.f3o_1), 16));
      stackTraceToString(this_0);
      this.g3o_1 = this_0;
    }
  }
  b3o() {
    return this.f3o_1;
  }
  a3o() {
    return this.g3o_1;
  }
  c3o() {
    return 'read';
  }
}
class ByteChannel$Slot$Write {
  constructor(continuation) {
    this.h3o_1 = continuation;
    this.i3o_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('WriteTask 0x' + toString_0(hashCode(this.h3o_1), 16));
      stackTraceToString(this_0);
      this.i3o_1 = this_0;
    }
  }
  b3o() {
    return this.h3o_1;
  }
  a3o() {
    return this.i3o_1;
  }
  c3o() {
    return 'write';
  }
}
class ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0 {
  constructor(function_0) {
    this.t3o_1 = function_0;
  }
  a2b() {
    return this.t3o_1();
  }
  f7() {
    return this.t3o_1;
  }
  equals(other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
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
class ByteReadChannel {}
function awaitContent$default(min, $completion, $super) {
  min = min === VOID ? 1 : min;
  return $super === VOID ? this.q3p(min, $completion) : $super.q3p.call(this, min, $completion);
}
class ByteWriteChannel {}
function get_autoFlush() {
  return false;
}
class ByteChannel {
  constructor(autoFlush) {
    autoFlush = autoFlush === VOID ? false : autoFlush;
    this.j3o_1 = autoFlush;
    this.k3o_1 = new Buffer();
    this.l3o_1 = 0;
    this.m3o_1 = new Object();
    this.n3o_1 = atomic$ref$1(ByteChannel$Slot$Empty$instance);
    this.o3o_1 = new Buffer();
    this.p3o_1 = new Buffer();
    this.q3o_1 = atomic$ref$1(null);
    this.r3o_1 = atomic$ref$1(null);
  }
  u3o() {
    return this.j3o_1;
  }
  v3o() {
    return this.l3o_1 < 1048576;
  }
  w3o() {
    var tmp0_safe_receiver = this.q3o_1.kotlinx$atomicfu$value;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).g2g();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException.g3(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp = ClosedReadChannelException.b3p(p0);
          }
        }
      }
      var tmp0_safe_receiver_0 = tmp;
      if (tmp0_safe_receiver_0 != null) {
        // Inline function 'kotlin.let' call
        throw tmp0_safe_receiver_0;
      }
    }
    if (this.o3o_1.r24()) {
      ByteChannel$moveFlushToReadBuffer(this);
    }
    return this.o3o_1;
  }
  c3p() {
    if (this.i3p()) {
      var tmp0_safe_receiver = this.q3o_1.kotlinx$atomicfu$value;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
        var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
        var tmp_0;
        if (tmp0_subject == null) {
          tmp_0 = null;
        } else {
          if (isInterface(tmp0_subject, CopyableThrowable)) {
            tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).g2g();
          } else {
            if (tmp0_subject instanceof CancellationException) {
              tmp_0 = CancellationException.g3(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
            } else {
              var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
              tmp_0 = ClosedWriteChannelException.h3p(p0);
            }
          }
        }
        var tmp0_safe_receiver_0 = tmp_0;
        var tmp_1;
        if (tmp0_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          throw tmp0_safe_receiver_0;
        }
        tmp = tmp_1;
      }
      if (tmp == null)
        throw ClosedWriteChannelException.h3p();
    }
    return this.p3o_1;
  }
  s3o() {
    var tmp0_safe_receiver = this.q3o_1.kotlinx$atomicfu$value;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).g2g();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException.g3(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = ClosedByteChannelException.m3p(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  i3p() {
    return !(this.q3o_1.kotlinx$atomicfu$value == null);
  }
  n3p() {
    var tmp;
    var tmp0_safe_receiver = this.q3o_1.kotlinx$atomicfu$value;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p3p()) === true) {
      tmp = true;
    } else {
      tmp = (this.i3p() && this.l3o_1 === 0 && this.o3o_1.r24());
    }
    return tmp;
  }
  *q3p(min, $completion) {
    ByteChannel$rethrowCloseCauseIfNeeded(this);
    if (this.o3o_1.r4() >= fromInt(min))
      return true;
    // Inline function 'io.ktor.utils.io.ByteChannel.sleepWhile' call
    var this_0 = this;
    $l$loop: while (true) {
      if (!(add(numberToLong(this.l3o_1), this.o3o_1.r4()) < fromInt(min) && this.q3o_1.kotlinx$atomicfu$value == null)) {
        break $l$loop;
      }
      // Inline function 'kotlinx.coroutines.suspendCancellableCoroutine' call
      // Inline function 'kotlin.js.suspendCoroutineUninterceptedOrReturnJS' call
      (yield () => {
        var uCont = $completion;
        var cancellable = new CancellableContinuationImpl(intercepted(uCont), 1);
        cancellable.a2c();
        var tmp0 = this_0;
        var tmp2 = new ByteChannel$Slot$Read(cancellable);
        $l$block_0: {
          // Inline function 'io.ktor.utils.io.ByteChannel.trySuspend' call
          var previous = tmp0.n3o_1.kotlinx$atomicfu$value;
          if (!(previous instanceof ByteChannel$Slot$Closed)) {
            if (!tmp0.n3o_1.atomicfu$compareAndSet(previous, tmp2)) {
              tmp2.d3o();
              break $l$block_0;
            }
          }
          if (previous instanceof ByteChannel$Slot$Read) {
            previous.e3o(ConcurrentIOException.v3p(tmp2.c3o(), previous.a3o()));
          } else {
            if (isInterface(previous, ByteChannel$Slot$Task)) {
              previous.d3o();
            } else {
              if (previous instanceof ByteChannel$Slot$Closed) {
                tmp2.e3o(previous.z3n_1);
                break $l$block_0;
              } else {
                if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                  noWhenBranchMatchedException();
                }
              }
            }
          }
          if (!(add(numberToLong(this.l3o_1), this.o3o_1.r4()) < fromInt(min) && this.q3o_1.kotlinx$atomicfu$value == null)) {
            // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
            var current = tmp0.n3o_1.kotlinx$atomicfu$value;
            var tmp;
            if (current instanceof ByteChannel$Slot$Read) {
              tmp = tmp0.n3o_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
            } else {
              tmp = false;
            }
            if (tmp) {
              current.d3o();
            }
          }
        }
        return cancellable.b2c();
      });
    }
    ByteChannel$rethrowCloseCauseIfNeeded(this);
    if (this.o3o_1.r4() < 1048576n) {
      ByteChannel$moveFlushToReadBuffer(this);
    }
    return this.o3o_1.r4() >= fromInt(min);
  }
  *x3p($completion) {
    ByteChannel$rethrowCloseCauseIfNeeded(this);
    this.y3p();
    if (this.v3o())
      return Unit$instance;
    // Inline function 'io.ktor.utils.io.ByteChannel.sleepWhile' call
    var this_0 = this;
    $l$loop: while (true) {
      if (!(!this.v3o() && this.q3o_1.kotlinx$atomicfu$value == null)) {
        break $l$loop;
      }
      // Inline function 'kotlinx.coroutines.suspendCancellableCoroutine' call
      // Inline function 'kotlin.js.suspendCoroutineUninterceptedOrReturnJS' call
      (yield () => {
        var uCont = $completion;
        var cancellable = new CancellableContinuationImpl(intercepted(uCont), 1);
        cancellable.a2c();
        var tmp0 = this_0;
        var tmp2 = new ByteChannel$Slot$Write(cancellable);
        $l$block_0: {
          // Inline function 'io.ktor.utils.io.ByteChannel.trySuspend' call
          var previous = tmp0.n3o_1.kotlinx$atomicfu$value;
          if (!(previous instanceof ByteChannel$Slot$Closed)) {
            if (!tmp0.n3o_1.atomicfu$compareAndSet(previous, tmp2)) {
              tmp2.d3o();
              break $l$block_0;
            }
          }
          if (previous instanceof ByteChannel$Slot$Write) {
            previous.e3o(ConcurrentIOException.v3p(tmp2.c3o(), previous.a3o()));
          } else {
            if (isInterface(previous, ByteChannel$Slot$Task)) {
              previous.d3o();
            } else {
              if (previous instanceof ByteChannel$Slot$Closed) {
                tmp2.e3o(previous.z3n_1);
                break $l$block_0;
              } else {
                if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                  noWhenBranchMatchedException();
                }
              }
            }
          }
          if (!(!this.v3o() && this.q3o_1.kotlinx$atomicfu$value == null)) {
            // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
            var current = tmp0.n3o_1.kotlinx$atomicfu$value;
            var tmp;
            if (current instanceof ByteChannel$Slot$Write) {
              tmp = tmp0.n3o_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
            } else {
              tmp = false;
            }
            if (tmp) {
              current.d3o();
            }
          }
        }
        return cancellable.b2c();
      });
    }
    return Unit$instance;
  }
  y3p() {
    if (this.p3o_1.r24())
      return Unit$instance;
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    this.m3o_1;
    var count = convertToInt(this.p3o_1.r4());
    this.k3o_1.j26(this.p3o_1);
    this.l3o_1 = this.l3o_1 + count | 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = this.n3o_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Read) {
      tmp = this.n3o_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.d3o();
    }
  }
  a9() {
    this.y3p();
    if (!this.q3o_1.atomicfu$compareAndSet(null, get_CLOSED()))
      return Unit$instance;
    ByteChannel$closeSlot(this, null);
  }
  *z3p($completion) {
    // Inline function 'kotlin.runCatching' call
    try {
      yield* this.x3p($completion);
      // Inline function 'kotlin.Result$Companion.success' call
      Result$__init__impl__6qmjmw(Unit$instance);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
    }
    if (!this.q3o_1.atomicfu$compareAndSet(null, get_CLOSED()))
      return Unit$instance;
    ByteChannel$closeSlot(this, null);
    return Unit$instance;
  }
  a3q(cause) {
    if (!(this.q3o_1.kotlinx$atomicfu$value == null))
      return Unit$instance;
    var closedToken = new CloseToken(cause);
    this.q3o_1.atomicfu$compareAndSet(null, closedToken);
    // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
    var tmp0_subject = CloseToken$access$_get_origin__2c8fum(closedToken);
    var tmp;
    if (tmp0_subject == null) {
      tmp = null;
    } else {
      if (isInterface(tmp0_subject, CopyableThrowable)) {
        tmp = CloseToken$access$_get_origin__2c8fum(closedToken).g2g();
      } else {
        if (tmp0_subject instanceof CancellationException) {
          tmp = CancellationException.g3(CloseToken$access$_get_origin__2c8fum(closedToken).message, CloseToken$access$_get_origin__2c8fum(closedToken));
        } else {
          var p0 = CloseToken$access$_get_origin__2c8fum(closedToken);
          tmp = ClosedByteChannelException.m3p(p0);
        }
      }
    }
    var wrappedCause = tmp;
    ByteChannel$closeSlot(this, wrappedCause);
  }
  b3q(handler) {
    var existingCause = this.q3o_1.kotlinx$atomicfu$value;
    if (!(existingCause == null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(existingCause);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(existingCause).g2g();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException.g3(CloseToken$access$_get_origin__2c8fum(existingCause).message, CloseToken$access$_get_origin__2c8fum(existingCause));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(existingCause);
            tmp = ClosedByteChannelException.m3p(p0);
          }
        }
      }
      handler(tmp);
      var tmp_0 = ByteChannel$ByteChannel$invokeOnClose$lambda;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    }
    if (!this.r3o_1.atomicfu$compareAndSet(null, handler)) {
      // Inline function 'kotlin.error' call
      var message = 'Only one invokeOnClose handler is supported per channel';
      throw IllegalStateException.k1(toString_1(message));
    }
    var cause = this.q3o_1.kotlinx$atomicfu$value;
    if (!(cause == null) && this.r3o_1.atomicfu$compareAndSet(handler, null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject_0 = CloseToken$access$_get_origin__2c8fum(cause);
      var tmp_1;
      if (tmp0_subject_0 == null) {
        tmp_1 = null;
      } else {
        if (isInterface(tmp0_subject_0, CopyableThrowable)) {
          tmp_1 = CloseToken$access$_get_origin__2c8fum(cause).g2g();
        } else {
          if (tmp0_subject_0 instanceof CancellationException) {
            tmp_1 = CancellationException.g3(CloseToken$access$_get_origin__2c8fum(cause).message, CloseToken$access$_get_origin__2c8fum(cause));
          } else {
            var p0_0 = CloseToken$access$_get_origin__2c8fum(cause);
            tmp_1 = ClosedByteChannelException.m3p(p0_0);
          }
        }
      }
      handler(tmp_1);
      var tmp_2 = ByteChannel$ByteChannel$invokeOnClose$lambda_0;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_2);
    }
    var tmp_3 = ByteChannel$ByteChannel$invokeOnClose$lambda_1(this, handler);
    return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_3);
  }
  toString() {
    return 'ByteChannel[' + hashCode(this) + ']';
  }
}
class ConcurrentIOException extends IllegalStateException {
  constructor(taskName, cause) {
    return new.target.v3p(taskName, cause);
  }
  static v3p(taskName, cause) {
    cause = cause === VOID ? null : cause;
    var $this = this.l1('Concurrent ' + taskName + ' attempts', cause);
    captureStack($this, $this.u3p_1);
    return $this;
  }
}
class ByteChannelScanner {
  constructor(channel, matchString, writeChannel, limit) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    this.c3q_1 = channel;
    this.d3q_1 = matchString;
    this.e3q_1 = writeChannel;
    this.f3q_1 = limit;
    // Inline function 'kotlin.require' call
    if (!(this.d3q_1.r4() > 0)) {
      var message = 'Empty match string not permitted for scanning';
      throw IllegalArgumentException.t(toString_1(message));
    }
    this.g3q_1 = this.c3q_1.w3o();
    this.h3q_1 = ByteChannelScanner$buildPartialMatchTable(this);
    this.i3q_1 = new Buffer();
    this.j3q_1 = 0n;
    this.k3q_1 = 0;
  }
  *l3q(ignoreMissing, $completion) {
    this.j3q_1 = 0n;
    while (!this.g3q_1.r24() || (yield* this.c3q_1.w3p(VOID, $completion))) {
      yield* /*#__NOINLINE__*/ByteChannelScanner$advanceToNextPotentialMatch(this, $completion);
      if (yield* /*#__NOINLINE__*/ByteChannelScanner$checkFullMatch(this, $completion)) {
        return this.j3q_1;
      }
    }
    if (!ignoreMissing) {
      throw IOException.u27('Expected "' + ByteChannelScanner$toSingleLineString(this, this.d3q_1) + '" but encountered end of input');
    }
    this.j3q_1 = add(this.j3q_1, this.i3q_1.u25(this.e3q_1.c3p()));
    yield* this.e3q_1.x3p($completion);
    return this.j3q_1;
  }
}
class ByteReadChannel$Companion$Empty$1 {
  constructor() {
    this.o3q_1 = null;
    this.p3q_1 = new Buffer();
  }
  s3o() {
    return this.o3q_1;
  }
  n3p() {
    return true;
  }
  w3o() {
    return this.p3q_1;
  }
  *q3p(min, $completion) {
    return false;
  }
  a3q(cause) {
  }
}
class ByteReadChannel$Companion {
  constructor() {
    ByteReadChannel$Companion$instance = this;
    this.q3q_1 = new ByteReadChannel$Companion$Empty$1();
  }
}
class WriterJob {
  constructor(channel, job) {
    this.m3q_1 = channel;
    this.n3q_1 = job;
  }
  m2b() {
    return this.n3q_1;
  }
}
class WriterScope {
  constructor(channel, coroutineContext) {
    this.w3q_1 = channel;
    this.x3q_1 = coroutineContext;
  }
  k28() {
    return this.x3q_1;
  }
}
class NO_CALLBACK$1 {
  constructor() {
    this.y3q_1 = EmptyCoroutineContext$instance;
  }
  ye() {
    return this.y3q_1;
  }
  ze(result) {
    return Unit$instance;
  }
  af(result) {
    return this.ze(result);
  }
}
class CloseToken$Companion {}
class CloseToken {
  constructor(origin) {
    this.o3p_1 = origin;
  }
  p3p() {
    return !(this.o3p_1 == null);
  }
}
class CountedByteReadChannel {
  constructor(delegate) {
    this.z3q_1 = delegate;
    this.a3r_1 = new Buffer();
    this.b3r_1 = 0n;
    this.c3r_1 = 0n;
  }
  d3r() {
    CountedByteReadChannel$updateConsumed(this);
    return this.c3r_1;
  }
  s3o() {
    return this.z3q_1.s3o();
  }
  n3p() {
    return this.a3r_1.r24() && this.z3q_1.n3p();
  }
  w3o() {
    CountedByteReadChannel$transferFromDelegate(this);
    return this.a3r_1;
  }
  *q3p(min, $completion) {
    if (this.w3o().r4() >= fromInt(min)) {
      return true;
    }
    if (yield* this.z3q_1.q3p(min, $completion)) {
      CountedByteReadChannel$transferFromDelegate(this);
      return true;
    }
    return false;
  }
  a3q(cause) {
    this.z3q_1.a3q(cause);
    this.a3r_1.a9();
  }
}
class ClosedByteChannelException extends IOException {
  constructor(cause) {
    return new.target.m3p(cause);
  }
  static m3p(cause) {
    cause = cause === VOID ? null : cause;
    var $this = this.v27(cause == null ? null : cause.message, cause);
    captureStack($this, $this.l3p_1);
    return $this;
  }
}
class ClosedReadChannelException extends ClosedByteChannelException {
  constructor(cause) {
    return new.target.b3p(cause);
  }
  static b3p(cause) {
    cause = cause === VOID ? null : cause;
    var $this = this.m3p(cause);
    captureStack($this, $this.a3p_1);
    return $this;
  }
}
class ClosedWriteChannelException extends ClosedByteChannelException {
  constructor(cause) {
    return new.target.h3p(cause);
  }
  static h3p(cause) {
    cause = cause === VOID ? null : cause;
    var $this = this.m3p(cause);
    captureStack($this, $this.g3p_1);
    return $this;
  }
}
class LineEnding extends Enum {}
class LineEndingMode$Companion {
  constructor() {
    LineEndingMode$Companion$instance = this;
    this.e3r_1 = LineEndingMode$__init__impl__4ydwzr(1);
    this.f3r_1 = LineEndingMode$__init__impl__4ydwzr(2);
    this.g3r_1 = LineEndingMode$__init__impl__4ydwzr(4);
    this.h3r_1 = LineEndingMode$__init__impl__4ydwzr(7);
    this.i3r_1 = listOf([new LineEndingMode(this.e3r_1), new LineEndingMode(this.f3r_1), new LineEndingMode(this.g3r_1)]);
  }
}
class LineEndingMode {
  constructor(mode) {
    LineEndingMode$Companion$getInstance();
    this.j3r_1 = mode;
  }
  toString() {
    return LineEndingMode$toString_impl_rsn63p(this.j3r_1);
  }
  hashCode() {
    return LineEndingMode$hashCode_impl_lhaz2k(this.j3r_1);
  }
  equals(other) {
    return LineEndingMode$equals_impl_h6m2s8(this.j3r_1, other);
  }
}
class SourceByteReadChannel {
  constructor(source) {
    this.k3r_1 = source;
    this.l3r_1 = null;
  }
  s3o() {
    var tmp0_safe_receiver = this.l3r_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).g2g();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException.g3(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = ClosedByteChannelException.m3p(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  n3p() {
    return this.k3r_1.r24();
  }
  w3o() {
    var tmp0_safe_receiver = this.s3o();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.k3r_1.q24();
  }
  *q3p(min, $completion) {
    var tmp0_safe_receiver = this.s3o();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.k3r_1.t24(fromInt(min));
  }
  a3q(cause) {
    if (!(this.l3r_1 == null))
      return Unit$instance;
    this.k3r_1.a9();
    var tmp1_elvis_lhs = cause == null ? null : cause.message;
    this.l3r_1 = new CloseToken(IOException.v27(tmp1_elvis_lhs == null ? 'Channel was cancelled' : tmp1_elvis_lhs, cause));
  }
}
class MalformedInputException extends IOException {
  constructor(message) {
    return new.target.p3r(message);
  }
  static p3r(message) {
    var $this = this.u27(message);
    captureStack($this, $this.o3r_1);
    return $this;
  }
}
class TooLongLineException extends MalformedInputException {
  constructor(message) {
    return new.target.v3q(message);
  }
  static v3q(message) {
    var $this = this.p3r(message);
    captureStack($this, $this.u3q_1);
    return $this;
  }
}
class ObjectPool {}
function close() {
  this.a2b();
}
class DefaultPool {
  constructor(capacity) {
    this.y3r_1 = capacity;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.y3r_1;
    this.z3r_1 = Array(size);
    this.a3s_1 = 0;
  }
  b3s(instance) {
  }
  c3s(instance) {
    return instance;
  }
  d3s(instance) {
  }
  e3s() {
    if (this.a3s_1 === 0)
      return this.x3r();
    this.a3s_1 = this.a3s_1 - 1 | 0;
    var idx = this.a3s_1;
    var instance = ensureNotNull(this.z3r_1[idx]);
    this.z3r_1[idx] = null;
    return this.c3s(instance);
  }
  f3s(instance) {
    this.d3s(instance);
    if (this.a3s_1 === this.y3r_1) {
      this.b3s(instance);
    } else {
      var _unary__edvuaz = this.a3s_1;
      this.a3s_1 = _unary__edvuaz + 1 | 0;
      this.z3r_1[_unary__edvuaz] = instance;
    }
  }
  a2b() {
    var inductionVariable = 0;
    var last = this.a3s_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var instance = ensureNotNull(this.z3r_1[i]);
        this.z3r_1[i] = null;
        this.b3s(instance);
      }
       while (inductionVariable < last);
    this.a3s_1 = 0;
  }
}
class ByteArrayPool$1 extends DefaultPool {
  constructor() {
    super(128);
  }
  x3r() {
    return new Int8Array(4096);
  }
}
class NoPoolImpl {
  f3s(instance) {
    return Unit$instance;
  }
  a2b() {
    return Unit$instance;
  }
}
class Charset$Companion {
  g3s(name) {
    switch (name) {
      case 'UTF-8':
      case 'utf-8':
      case 'UTF8':
      case 'utf8':
        return Charsets$getInstance().q3r_1;
    }
    var tmp;
    switch (name) {
      case 'ISO-8859-1':
      case 'iso-8859-1':
        var tmp_0 = true;
        break;
      default:
        // Inline function 'kotlin.let' call

        var it = replace_0(name, Char$__init__impl__fq95zl(95), Char$__init__impl__fq95zl(45));
        var tmp_1;
        if (it === 'iso-8859-1') {
          tmp_1 = true;
        } else {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_1 = it.toLowerCase() === 'iso-8859-1';
        }

        tmp_0 = tmp_1;
        break;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = name === 'latin1' || name === 'Latin1';
    }
    if (tmp) {
      return Charsets$getInstance().r3r_1;
    }
    throw IllegalArgumentException.t('Charset ' + name + ' is not supported');
  }
}
class Charset {
  constructor(_name) {
    this.s3r_1 = _name;
  }
  equals(other) {
    if (this === other)
      return true;
    if (other == null || !(this.constructor == other.constructor))
      return false;
    if (!(other instanceof Charset))
      THROW_CCE();
    return this.s3r_1 === other.s3r_1;
  }
  hashCode() {
    return getStringHashCode(this.s3r_1);
  }
  toString() {
    return this.s3r_1;
  }
}
class Charsets {
  constructor() {
    Charsets$instance = this;
    this.q3r_1 = new CharsetImpl('UTF-8');
    this.r3r_1 = new CharsetImpl('ISO-8859-1');
  }
}
class CharsetDecoder {
  constructor(_charset) {
    this.i3s_1 = _charset;
  }
}
class CharsetEncoder {
  constructor(_charset) {
    this.j3s_1 = _charset;
  }
}
class CharsetImpl extends Charset {
  t3r() {
    return new CharsetEncoderImpl(this);
  }
  h3s() {
    return new CharsetDecoderImpl(this);
  }
}
class CharsetEncoderImpl extends CharsetEncoder {
  constructor(charset) {
    super(charset);
    this.n3s_1 = charset;
  }
  toString() {
    return 'CharsetEncoderImpl(' + 'charset=' + this.n3s_1.toString() + ')';
  }
  hashCode() {
    return this.n3s_1.hashCode();
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetEncoderImpl))
      return false;
    if (!this.n3s_1.equals(other.n3s_1))
      return false;
    return true;
  }
}
class CharsetDecoderImpl extends CharsetDecoder {
  constructor(charset) {
    super(charset);
    this.p3s_1 = charset;
  }
  toString() {
    return 'CharsetDecoderImpl(' + 'charset=' + this.p3s_1.toString() + ')';
  }
  hashCode() {
    return this.p3s_1.hashCode();
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetDecoderImpl))
      return false;
    if (!this.p3s_1.equals(other.p3s_1))
      return false;
    return true;
  }
}
class toKtor$1 {
  constructor($this_toKtor) {
    this.q3s_1 = $this_toKtor;
  }
  k3s(buffer) {
    return this.q3s_1.decode(buffer);
  }
}
class TextDecoderFallback {
  constructor(encoding, fatal) {
    this.r3s_1 = fatal;
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var requestedEncoding = toString_1(trim(isCharSequence(encoding) ? encoding : THROW_CCE())).toLowerCase();
    // Inline function 'kotlin.check' call
    if (!get_ENCODING_ALIASES().u4(requestedEncoding)) {
      var message = encoding + ' is not supported.';
      throw IllegalStateException.k1(toString_1(message));
    }
  }
  k3s(buffer) {
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    var bytes = buffer instanceof Int8Array ? buffer : THROW_CCE();
    var inductionVariable = 0;
    var last = bytes.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'org.khronos.webgl.get' call
        // Inline function 'kotlin.js.asDynamic' call
        var byte = bytes[index];
        var point = toCodePoint(byte);
        if (point < 0) {
          // Inline function 'kotlin.check' call
          if (!!this.r3s_1) {
            var message = 'Invalid character: ' + point;
            throw IllegalStateException.k1(toString_1(message));
          }
          writeFully_0(builder, get_REPLACEMENT());
          continue $l$loop;
        }
        if (point > 255) {
          builder.k26(toByte(point >> 8));
        }
        builder.k26(toByte(point & 255));
      }
       while (inductionVariable < last);
    return decodeToString(readByteArray_0(builder));
  }
}
//endregion
var ByteChannel$Slot$Companion$instance;
function ByteChannel$Slot$Companion$getInstance() {
  ByteChannel$Slot$static_init();
  return ByteChannel$Slot$Companion$instance;
}
var ByteChannel$Slot$Empty$instance;
var ByteChannel$Slot$static_init_state;
function ByteChannel$Slot$static_init() {
  var state = ByteChannel$Slot$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(ByteChannel$Slot);
  }
  ByteChannel$Slot$static_init_state = 0;
  try {
    if (ByteChannel$Slot$Companion$instance === VOID)
      new ByteChannel$Slot$Companion();
  } catch ($p) {
    var reason = $p;
    ByteChannel$Slot$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function ByteChannel$rethrowCloseCauseIfNeeded($this) {
  var tmp0_safe_receiver = $this.s3o();
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    throw tmp0_safe_receiver;
  }
}
function ByteChannel$moveFlushToReadBuffer($this) {
  // Inline function 'io.ktor.utils.io.locks.synchronized' call
  $this.m3o_1;
  $this.k3o_1.u25($this.o3o_1);
  $this.l3o_1 = 0;
  // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
  var current = $this.n3o_1.kotlinx$atomicfu$value;
  var tmp;
  if (current instanceof ByteChannel$Slot$Write) {
    tmp = $this.n3o_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
  } else {
    tmp = false;
  }
  if (tmp) {
    current.d3o();
  }
}
function ByteChannel$closeSlot($this, cause) {
  var closeContinuation = !(cause == null) ? new ByteChannel$Slot$Closed(cause) : ByteChannel$Slot$Companion$getInstance().x3n_1;
  var continuation = $this.n3o_1.atomicfu$getAndSet(closeContinuation);
  if (isInterface(continuation, ByteChannel$Slot$Task)) {
    continuation.e3o(cause);
  }
  var tmp0_safe_receiver = $this.r3o_1.atomicfu$getAndSet(null);
  if (tmp0_safe_receiver == null)
    null;
  else
    tmp0_safe_receiver(cause);
}
function ByteChannel$ByteChannel$invokeOnClose$lambda() {
  return Unit$instance;
}
function ByteChannel$ByteChannel$invokeOnClose$lambda_0() {
  return Unit$instance;
}
function ByteChannel$ByteChannel$invokeOnClose$lambda_1(this$0, $handler) {
  return () => {
    this$0.r3o_1.atomicfu$compareAndSet($handler, null);
    return Unit$instance;
  };
}
function ByteReadChannel_0(content, offset, length) {
  offset = offset === VOID ? 0 : offset;
  length = length === VOID ? content.length : length;
  // Inline function 'kotlin.also' call
  var this_0 = new Buffer();
  this_0.a26(content, offset, offset + length | 0);
  var source = this_0;
  return ByteReadChannel_1(source);
}
function ByteReadChannel_1(source) {
  return new SourceByteReadChannel(source);
}
function ByteChannelScanner$buildPartialMatchTable($this) {
  var table = new Int32Array($this.d3q_1.r4());
  var j = 0;
  var inductionVariable = 1;
  var last = $this.d3q_1.r4();
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      while (j > 0 && !($this.d3q_1.s4(i) === $this.d3q_1.s4(j))) {
        j = table[j - 1 | 0];
      }
      if ($this.d3q_1.s4(i) === $this.d3q_1.s4(j)) {
        j = j + 1 | 0;
      }
      table[i] = j;
    }
     while (inductionVariable < last);
  return table;
}
function *ByteChannelScanner$advanceToNextPotentialMatch($this, $completion) {
  while (!$this.g3q_1.r24() || (yield* $this.c3q_1.w3p(VOID, $completion))) {
    var nextMatch = indexOf($this.g3q_1, $this.d3q_1.s4(0));
    if (nextMatch === -1n) {
      var tmp = $this.g3q_1;
      ByteChannelScanner$checkBounds($this, (tmp instanceof Buffer ? tmp : THROW_CCE()).r4());
      $this.j3q_1 = add($this.j3q_1, $this.g3q_1.u25($this.e3q_1.c3p()));
      yield* flushIfNeeded($this.e3q_1, $completion);
    } else {
      ByteChannelScanner$checkBounds($this, nextMatch);
      var tmp_0 = $this.j3q_1;
      var tmp_1 = $this.e3q_1.c3p();
      $this.j3q_1 = add(tmp_0, $this.g3q_1.r25(tmp_1 instanceof Buffer ? tmp_1 : THROW_CCE(), nextMatch));
      yield* flushIfNeeded($this.e3q_1, $completion);
      return Unit$instance;
    }
  }
  return Unit$instance;
}
function *ByteChannelScanner$checkFullMatch($this, $completion) {
  while (!$this.g3q_1.r24() || (yield* $this.c3q_1.w3p(VOID, $completion))) {
    var byte = $this.g3q_1.u24();
    if ($this.k3q_1 > 0 && !(byte === $this.d3q_1.s4($this.k3q_1))) {
      var oldMatchIndex = $this.k3q_1;
      while ($this.k3q_1 > 0 && !(byte === $this.d3q_1.s4($this.k3q_1))) {
        $this.k3q_1 = $this.h3q_1[$this.k3q_1 - 1 | 0];
      }
      var retained = fromInt(oldMatchIndex - $this.k3q_1 | 0);
      ByteChannelScanner$checkBounds($this, retained);
      var tmp = $this.j3q_1;
      var tmp_0 = $this.e3q_1.c3p();
      $this.j3q_1 = add(tmp, $this.i3q_1.r25(tmp_0 instanceof Buffer ? tmp_0 : THROW_CCE(), retained));
      if ($this.k3q_1 === 0 && !(byte === $this.d3q_1.s4($this.k3q_1))) {
        yield* writeByte($this.e3q_1, byte, $completion);
        var _unary__edvuaz = $this.j3q_1;
        $this.j3q_1 = add(_unary__edvuaz, get_ONE());
        return false;
      }
    }
    $this.k3q_1 = $this.k3q_1 + 1 | 0;
    if ($this.k3q_1 === $this.d3q_1.r4()) {
      return true;
    }
    $this.i3q_1.k26(byte);
  }
  return false;
}
function ByteChannelScanner$checkBounds($this, extra) {
  if (add($this.j3q_1, extra) > $this.f3q_1) {
    throw IOException.u27('Limit of ' + $this.f3q_1.toString() + ' bytes exceeded ' + ('while searching for "' + ByteChannelScanner$toSingleLineString($this, $this.d3q_1) + '"'));
  }
}
function ByteChannelScanner$toSingleLineString($this, $receiver) {
  return replace(decodeToString_0($receiver), '\n', '\\n');
}
function attachJob(_this__u8e3s4, job) {
  job.p29(true, VOID, attachJob$lambda(_this__u8e3s4));
}
function attachWriterJob(_this__u8e3s4, writerJob) {
  var tmp = writerJob.m3q_1;
  var tmp0_safe_receiver = tmp instanceof ByteChannel ? tmp : null;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.b3q(attachWriterJob$lambda(_this__u8e3s4));
  }
}
function attachJob$lambda($this_attachJob) {
  return (it) => {
    if (!(it == null)) {
      $this_attachJob.a3q(it);
    }
    return Unit$instance;
  };
}
function attachWriterJob$lambda($this_attachWriterJob) {
  return (cause) => {
    if (!(cause == null)) {
      $this_attachWriterJob.a3q(cause);
    }
    return Unit$instance;
  };
}
var ByteReadChannel$Companion$instance;
function ByteReadChannel$Companion$getInstance() {
  ByteReadChannel$static_init();
  return ByteReadChannel$Companion$instance;
}
var ByteReadChannel$static_init_state;
function ByteReadChannel$static_init() {
  var state = ByteReadChannel$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(ByteReadChannel);
  }
  ByteReadChannel$static_init_state = 0;
  try {
    if (ByteReadChannel$Companion$instance === VOID)
      new ByteReadChannel$Companion();
  } catch ($p) {
    var reason = $p;
    ByteReadChannel$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function cancel_0(_this__u8e3s4) {
  _this__u8e3s4.a3q(IOException.u27('Channel was cancelled'));
}
function *readBuffer(_this__u8e3s4, $completion) {
  var result = new Buffer();
  while (!_this__u8e3s4.n3p()) {
    if (_this__u8e3s4.w3o().r24()) {
      yield* _this__u8e3s4.w3p(VOID, $completion);
    }
    result.j26(_this__u8e3s4.w3o());
  }
  rethrowCloseCauseIfNeeded(_this__u8e3s4);
  return result;
}
function *toByteArray(_this__u8e3s4, $completion) {
  return readBytes(yield* /*#__NOINLINE__*/readBuffer(_this__u8e3s4, $completion));
}
function *copyTo(_this__u8e3s4, channel, limit, $completion) {
  var remaining = limit;
  try {
    while (!_this__u8e3s4.n3p() && remaining > 0n) {
      if (_this__u8e3s4.w3o().r24()) {
        yield* _this__u8e3s4.w3p(VOID, $completion);
      }
      var tmp0 = remaining;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = get_remaining(_this__u8e3s4.w3o());
      var count = tmp0 <= b ? tmp0 : b;
      _this__u8e3s4.w3o().t25(channel.c3p(), count);
      remaining = subtract(remaining, count);
      yield* channel.x3p($completion);
    }
  } catch ($p) {
    if ($p instanceof Error) {
      var cause = $p;
      _this__u8e3s4.a3q(cause);
      close_0(channel, cause);
      throw cause;
    } else {
      throw $p;
    }
  }
  finally {
    yield* channel.x3p($completion);
  }
  return subtract(limit, remaining);
}
function rethrowCloseCauseIfNeeded(_this__u8e3s4) {
  var tmp0_safe_receiver = _this__u8e3s4.s3o();
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    throw tmp0_safe_receiver;
  }
}
function *discard(_this__u8e3s4, max, $completion) {
  max = max === VOID ? 9223372036854775807n : max;
  var remaining = max;
  while (remaining > 0n && !_this__u8e3s4.n3p()) {
    if (get_availableForRead(_this__u8e3s4) === 0) {
      yield* _this__u8e3s4.w3p(VOID, $completion);
    }
    var tmp0 = remaining;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = get_remaining(_this__u8e3s4.w3o());
    var count = tmp0 <= b ? tmp0 : b;
    discard_0(_this__u8e3s4.w3o(), count);
    remaining = subtract(remaining, count);
  }
  return subtract(max, remaining);
}
function *copyTo_0(_this__u8e3s4, channel, $completion) {
  var result = 0n;
  try {
    while (!_this__u8e3s4.n3p()) {
      result = add(result, _this__u8e3s4.w3o().u25(channel.c3p()));
      yield* channel.x3p($completion);
      yield* _this__u8e3s4.w3p(VOID, $completion);
    }
  } catch ($p) {
    if ($p instanceof Error) {
      var cause = $p;
      _this__u8e3s4.a3q(cause);
      close_0(channel, cause);
      throw cause;
    } else {
      throw $p;
    }
  }
  finally {
    yield* channel.x3p($completion);
  }
  return result;
}
function *readAvailable(_this__u8e3s4, buffer, offset, length, $completion) {
  offset = offset === VOID ? 0 : offset;
  length = length === VOID ? buffer.length - offset | 0 : length;
  if (_this__u8e3s4.n3p())
    return -1;
  if (_this__u8e3s4.w3o().r24()) {
    yield* _this__u8e3s4.w3p(VOID, $completion);
  }
  if (_this__u8e3s4.n3p())
    return -1;
  return readAvailable_0(_this__u8e3s4.w3o(), buffer, offset, length);
}
function *skipIfFound(_this__u8e3s4, byteString, $completion) {
  if (equals(yield* peek(_this__u8e3s4, byteString.r4(), $completion), byteString)) {
    yield* /*#__NOINLINE__*/discard(_this__u8e3s4, fromInt(byteString.r4()), $completion);
    return true;
  }
  return false;
}
function *readPacket(_this__u8e3s4, packet, $completion) {
  var result = new Buffer();
  $l$loop: while (result.r4() < fromInt(packet)) {
    if (_this__u8e3s4.w3o().r24()) {
      yield* _this__u8e3s4.w3p(VOID, $completion);
    }
    if (_this__u8e3s4.n3p())
      break $l$loop;
    if (get_remaining(_this__u8e3s4.w3o()) > subtract(numberToLong(packet), result.r4())) {
      _this__u8e3s4.w3o().t25(result, subtract(numberToLong(packet), result.r4()));
    } else {
      _this__u8e3s4.w3o().u25(result);
    }
  }
  if (result.r4() < fromInt(packet)) {
    throw EOFException.p24('Not enough data available, required ' + packet + ' bytes but only ' + result.r4().toString() + ' available');
  }
  return result;
}
function *readUntil(_this__u8e3s4, matchString, writeChannel, limit, ignoreMissing, $completion) {
  limit = limit === VOID ? 9223372036854775807n : limit;
  ignoreMissing = ignoreMissing === VOID ? false : ignoreMissing;
  return yield* (new ByteChannelScanner(_this__u8e3s4, matchString, writeChannel, limit)).l3q(ignoreMissing, $completion);
}
function *readLineStrictTo(_this__u8e3s4, out, limit, lineEnding, $completion) {
  limit = limit === VOID ? 9223372036854775807n : limit;
  lineEnding = lineEnding === VOID ? LineEnding$Default$getInstance() : lineEnding;
  // Inline function 'kotlin.require' call
  if (!(limit >= 0n)) {
    var message = 'Limit (' + limit.toString() + ') should be non-negative';
    throw IllegalArgumentException.t(toString_1(message));
  }
  return yield* internalReadLineTo(_this__u8e3s4, out, limit, lineEnding.equals(LineEnding$Lenient$getInstance()), true, $completion);
}
function get_availableForRead(_this__u8e3s4) {
  return convertToInt(_this__u8e3s4.w3o().q24().r4());
}
function *peek(_this__u8e3s4, count, $completion) {
  if (_this__u8e3s4.n3p())
    return null;
  if (!(yield* _this__u8e3s4.q3p(count, $completion)))
    return null;
  return readByteString(_this__u8e3s4.w3o().v25(), count);
}
function *internalReadLineTo(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion) {
  var readBuffer = _this__u8e3s4.w3o();
  if (readBuffer.r24()) {
    yield* _this__u8e3s4.w3p(VOID, $completion);
  }
  if (_this__u8e3s4.n3p())
    return -1n;
  var consumed = {_v: 0n};
  var outBuffer = {_v: null};
  try {
    $l$loop: while (consumed._v < limit && !_this__u8e3s4.n3p()) {
      var limitLeft = subtract(limit, consumed._v);
      var lfIndex = indexOf(readBuffer, 10, VOID, limitLeft);
      var crIndex = internalReadLineTo$scanForSoleCr(readBuffer, lenientLineEnding, lfIndex, limitLeft);
      if (crIndex >= 0n) {
        internalReadLineTo$appendOrBuffer(outBuffer, out, readBuffer, consumed, crIndex);
        discard_0(readBuffer, 1n);
        return consumed._v;
      }
      if (lfIndex === 0n) {
        discard_0(readBuffer, 1n);
        return consumed._v;
      }
      if (lfIndex > 0n) {
        var tmp;
        var tmp_0 = readBuffer.q24();
        // Inline function 'kotlin.Long.minus' call
        var tmp$ret$0 = subtract(lfIndex, fromInt(1));
        if (tmp_0.m25(tmp$ret$0) === 13) {
          tmp = 1n;
        } else {
          tmp = 0n;
        }
        var isCrlf = tmp;
        internalReadLineTo$appendOrBuffer(outBuffer, out, readBuffer, consumed, subtract(lfIndex, isCrlf));
        discard_0(readBuffer, add(numberToLong(1), isCrlf));
        return consumed._v;
      }
      // Inline function 'kotlin.comparisons.minOf' call
      var b = get_remaining(readBuffer);
      var count = limitLeft <= b ? limitLeft : b;
      var tmp_1 = readBuffer.q24();
      // Inline function 'kotlin.Long.minus' call
      var tmp$ret$2 = subtract(count, fromInt(1));
      if (tmp_1.m25(tmp$ret$2) === 13) {
        // Inline function 'kotlin.Long.minus' call
        var tmp$ret$3 = subtract(count, fromInt(1));
        internalReadLineTo$appendOrBuffer(outBuffer, out, readBuffer, consumed, tmp$ret$3);
        if (yield* internalReadLineTo$discardCrlfOrCr(readBuffer, _this__u8e3s4, lenientLineEnding, $completion)) {
          return consumed._v;
        } else {
          internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, 1n);
        }
      } else {
        internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count);
      }
      if (consumed._v < limit && get_remaining(readBuffer) === 0n && !(yield* _this__u8e3s4.w3p(VOID, $completion)))
        break $l$loop;
    }
    if (consumed._v === 0n && _this__u8e3s4.n3p())
      return -1n;
    // Inline function 'kotlin.check' call
    if (!(consumed._v <= limit)) {
      var message = 'Consumed bytes exceed the limit: ' + consumed._v.toString() + ' > ' + limit.toString() + ". It's an implementation bug, please report it.";
      throw IllegalStateException.k1(toString_1(message));
    }
    if (consumed._v === limit) {
      if (limit === 9223372036854775807n)
        throw TooLongLineException.v3q('Max line length exceeded');
      if (get_remaining(readBuffer) === 0n && !(yield* _this__u8e3s4.w3p(VOID, $completion))) {
        throwEndOfStreamException(consumed._v);
      }
      var tmp0_subject = readBuffer.q24().m25(0n);
      if (tmp0_subject === 10) {
        discard_0(readBuffer, 1n);
        return consumed._v;
      } else if (tmp0_subject === 13)
        if (yield* internalReadLineTo$discardCrlfOrCr(readBuffer, _this__u8e3s4, lenientLineEnding, $completion)) {
          return consumed._v;
        }
      throwTooLongLineException(limit);
    }
    if (throwOnIncompleteLine) {
      throwEndOfStreamException(consumed._v);
    }
    return consumed._v;
  }finally {
    if (!(outBuffer._v == null)) {
      out.h4(readString(outBuffer._v));
    }
  }
}
function throwEndOfStreamException(consumed) {
  throw EOFException.p24('Unexpected end of stream after reading ' + consumed.toString() + ' bytes');
}
function throwTooLongLineException(limit) {
  throw TooLongLineException.v3q('Line exceeds limit of ' + limit.toString() + ' bytes');
}
function rethrowCloseCauseIfNeeded_0(_this__u8e3s4) {
  var tmp0_safe_receiver = _this__u8e3s4.s3o();
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    throw tmp0_safe_receiver;
  }
}
function internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count) {
  if (count > 0n) {
    if (outBuffer._v == null) {
      outBuffer._v = new Buffer();
    }
    outBuffer._v.e26(readBuffer, count);
    consumed._v = add(consumed._v, count);
  }
}
function internalReadLineTo$appendOrBuffer(outBuffer, $out, readBuffer, consumed, count) {
  if (outBuffer._v == null) {
    if (count > 0n) {
      $out.h4(readString_0(readBuffer, count));
      consumed._v = add(consumed._v, count);
    }
  } else {
    internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count);
  }
}
function internalReadLineTo$scanForSoleCr(_this__u8e3s4, $lenientLineEnding, lfIndex, limitLeft) {
  if (!$lenientLineEnding)
    return -1n;
  var tmp;
  if (lfIndex === -1n) {
    // Inline function 'kotlin.Long.minus' call
    var this_0 = get_remaining(_this__u8e3s4);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = subtract(this_0, fromInt(1));
    tmp = limitLeft <= b ? limitLeft : b;
  } else if (lfIndex === 0n) {
    tmp = 0n;
  } else {
    // Inline function 'kotlin.Long.minus' call
    tmp = subtract(lfIndex, fromInt(1));
  }
  var endIndex = tmp;
  return indexOf(_this__u8e3s4, 13, VOID, endIndex);
}
function *internalReadLineTo$discardCrlfOrCr(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion) {
  if ((get_remaining(_this__u8e3s4) >= 2n || (yield* $this_internalReadLineTo.q3p(2, $completion))) && _this__u8e3s4.q24().m25(1n) === 10) {
    discard_0(_this__u8e3s4, 2n);
    return true;
  }
  if ($lenientLineEnding) {
    discard_0(_this__u8e3s4, 1n);
    return true;
  }
  return false;
}
function *flushIfNeeded(_this__u8e3s4, $completion) {
  rethrowCloseCauseIfNeeded_0(_this__u8e3s4);
  if (_this__u8e3s4.u3o() || get_size(_this__u8e3s4.c3p()) >= 1048576)
    yield* _this__u8e3s4.x3p($completion);
  return Unit$instance;
}
function ByteWriteChannel$flushAndClose$ref(p0) {
  return constructCallableReference(($completion) => orPromise($completion, function *($completion) {
    return yield* p0.z3p($completion);
  }), 0, 1, 20, 'flushAndClose', [p0]);
}
function get_NO_CALLBACK() {
  _init_properties_ByteWriteChannelOperations_kt__i7slrs();
  return NO_CALLBACK;
}
var NO_CALLBACK;
function writer(_this__u8e3s4, coroutineContext, channel, block) {
  coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
  _init_properties_ByteWriteChannelOperations_kt__i7slrs();
  // Inline function 'kotlin.apply' call
  var this_0 = launch(_this__u8e3s4, coroutineContext, VOID, writer$slambda(block, channel));
  this_0.n29(writer$lambda(channel));
  var job = this_0;
  return new WriterJob(channel, job);
}
function invokeOnCompletion(_this__u8e3s4, block) {
  _init_properties_ByteWriteChannelOperations_kt__i7slrs();
  return _this__u8e3s4.m2b().n29(block);
}
function *writeFully(_this__u8e3s4, value, startIndex, endIndex, $completion) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  endIndex = endIndex === VOID ? value.length : endIndex;
  _this__u8e3s4.c3p().a26(value, startIndex, endIndex);
  yield* flushIfNeeded(_this__u8e3s4, $completion);
  return Unit$instance;
}
function close_0(_this__u8e3s4, cause) {
  _init_properties_ByteWriteChannelOperations_kt__i7slrs();
  if (cause == null) {
    fireAndForget(ByteWriteChannel$flushAndClose$ref(_this__u8e3s4));
  } else {
    _this__u8e3s4.a3q(cause);
  }
}
function *writePacket(_this__u8e3s4, source, $completion) {
  while (!source.r24()) {
    _this__u8e3s4.c3p().e26(source, get_remaining(source));
    yield* flushIfNeeded(_this__u8e3s4, $completion);
  }
  return Unit$instance;
}
function writer_0(_this__u8e3s4, coroutineContext, autoFlush, block) {
  coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
  autoFlush = autoFlush === VOID ? false : autoFlush;
  _init_properties_ByteWriteChannelOperations_kt__i7slrs();
  return writer(_this__u8e3s4, coroutineContext, new ByteChannel(autoFlush), block);
}
function fireAndForget(_this__u8e3s4) {
  _init_properties_ByteWriteChannelOperations_kt__i7slrs();
  startCoroutineCancellable(_this__u8e3s4, get_NO_CALLBACK());
}
function *writeByte(_this__u8e3s4, value, $completion) {
  _this__u8e3s4.c3p().k26(value);
  yield* flushIfNeeded(_this__u8e3s4, $completion);
  return Unit$instance;
}
function writer$slambda($block, $channel) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    var nested = Job(get_job($this$launch.k28()));
    try {
      yield* $($block(new WriterScope($channel, $this$launch.k28().mq(nested)), $completion), $completion);
      nested.u2f();
      if (get_job($this$launch.k28()).h29()) {
        $channel.a3q(get_job($this$launch.k28()).k29());
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        cancel(nested, 'Exception thrown while writing to channel', cause);
        $channel.a3q(cause);
      } else {
        throw $p;
      }
    }
    finally {
      yield* nested.r29($completion);
      // Inline function 'kotlin.runCatching' call
      try {
        yield* $channel.z3p($completion);
        // Inline function 'kotlin.Result$Companion.success' call
        Result$__init__impl__6qmjmw(Unit$instance);
      } catch ($p_0) {
        if ($p_0 instanceof Error) {
          var e = $p_0;
          // Inline function 'kotlin.Result$Companion.failure' call
          Result$__init__impl__6qmjmw(createFailure(e));
        } else {
          throw $p_0;
        }
      }
    }
    return Unit$instance;
  }), 1);
}
function writer$lambda($channel) {
  return (it) => {
    if (!(it == null) && !$channel.i3p()) {
      $channel.a3q(it);
    }
    return Unit$instance;
  };
}
var properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
function _init_properties_ByteWriteChannelOperations_kt__i7slrs() {
  var state = properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 0;
  try {
    NO_CALLBACK = new NO_CALLBACK$1();
  } catch ($p) {
    var reason = $p;
    properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 2;
    staticInitializationFailure(reason);
  }
}
function get_CLOSED() {
  _init_properties_CloseToken_kt__9ucr41();
  return CLOSED;
}
var CLOSED;
var CloseToken$Companion$instance;
function CloseToken$access$_get_origin__2c8fum($this) {
  return $this.o3p_1;
}
var properties_initialized_CloseToken_kt_lgg8zn;
function _init_properties_CloseToken_kt__9ucr41() {
  var state = properties_initialized_CloseToken_kt_lgg8zn;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_CloseToken_kt_lgg8zn = 0;
  try {
    CLOSED = new CloseToken(null);
  } catch ($p) {
    var reason = $p;
    properties_initialized_CloseToken_kt_lgg8zn = 2;
    staticInitializationFailure(reason);
  }
}
function CountedByteReadChannel$transferFromDelegate($this) {
  CountedByteReadChannel$updateConsumed($this);
  var appended = $this.a3r_1.j26($this.z3q_1.w3o());
  $this.b3r_1 = add($this.b3r_1, appended);
}
function CountedByteReadChannel$updateConsumed($this) {
  $this.c3r_1 = add($this.c3r_1, subtract($this.b3r_1, $this.a3r_1.r4()));
  $this.b3r_1 = $this.a3r_1.r4();
}
function counted(_this__u8e3s4) {
  return new CountedByteReadChannel(_this__u8e3s4);
}
function readText(_this__u8e3s4) {
  return readString_1(_this__u8e3s4);
}
var LineEnding$static_init_state;
function LineEnding$static_init() {
  var state = LineEnding$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(LineEnding);
  }
  LineEnding$static_init_state = 0;
  try {
    LineEnding$Default$instance = new LineEnding('Default', 0);
    LineEnding$Lenient$instance = new LineEnding('Lenient', 1);
  } catch ($p) {
    var reason = $p;
    LineEnding$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var LineEnding$Default$instance;
var LineEnding$Lenient$instance;
function LineEnding$Default$getInstance() {
  LineEnding$static_init();
  return LineEnding$Default$instance;
}
function LineEnding$Lenient$getInstance() {
  LineEnding$static_init();
  return LineEnding$Lenient$instance;
}
var LineEndingMode$Companion$instance;
function LineEndingMode$Companion$getInstance() {
  LineEndingMode$static_init();
  return LineEndingMode$Companion$instance;
}
var LineEndingMode$static_init_state;
function LineEndingMode$static_init() {
  var state = LineEndingMode$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(LineEndingMode);
  }
  LineEndingMode$static_init_state = 0;
  try {
    if (LineEndingMode$Companion$instance === VOID)
      new LineEndingMode$Companion();
  } catch ($p) {
    var reason = $p;
    LineEndingMode$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function LineEndingMode$__init__impl__4ydwzr(mode) {
  LineEndingMode$static_init();
  return mode;
}
function LineEndingMode$_get_mode__axca1a($this) {
  return $this;
}
function LineEndingMode$contains_impl_krem48($this, other) {
  return (LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other)) === LineEndingMode$_get_mode__axca1a($this);
}
function LineEndingMode$plus_impl_99mmfn($this, other) {
  return LineEndingMode$__init__impl__4ydwzr(LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other));
}
function LineEndingMode$toString_impl_rsn63p($this) {
  var tmp;
  if ($this === LineEndingMode$Companion$getInstance().e3r_1) {
    tmp = 'CR';
  } else if ($this === LineEndingMode$Companion$getInstance().f3r_1) {
    tmp = 'LF';
  } else if ($this === LineEndingMode$Companion$getInstance().g3r_1) {
    tmp = 'CRLF';
  } else {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = LineEndingMode$Companion$getInstance().i3r_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList.q4();
    var _iterator__ex2g4s = tmp0.z3();
    while (_iterator__ex2g4s.a4()) {
      var element = _iterator__ex2g4s.b4();
      var it = element.j3r_1;
      if (LineEndingMode$contains_impl_krem48($this, it)) {
        destination.p4(element);
      }
    }
    tmp = toString_1(destination);
  }
  return tmp;
}
function LineEndingMode$hashCode_impl_lhaz2k($this) {
  return $this;
}
function LineEndingMode$equals_impl_h6m2s8($this, other) {
  if (!(other instanceof LineEndingMode))
    return false;
  if (!($this === other.j3r_1))
    return false;
  return true;
}
function decode(_this__u8e3s4, input, max) {
  max = max === VOID ? 2147483647 : max;
  var tmp0 = fromInt(max);
  // Inline function 'kotlin.comparisons.minOf' call
  var b = input.q24().r4();
  var tmp$ret$0 = tmp0 <= b ? tmp0 : b;
  // Inline function 'kotlin.text.buildString' call
  var capacity = convertToInt(tmp$ret$0);
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder.yd(capacity);
  decode_0(_this__u8e3s4, input, this_0, max);
  return this_0.toString();
}
function encode(_this__u8e3s4, input, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
  // Inline function 'io.ktor.utils.io.core.buildPacket' call
  var builder = new Buffer();
  encodeToImpl(_this__u8e3s4, builder, input, fromIndex, toIndex);
  return builder;
}
function encodeToImpl(_this__u8e3s4, destination, input, fromIndex, toIndex) {
  var start = fromIndex;
  if (start >= toIndex)
    return Unit$instance;
  $l$loop: while (true) {
    var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, destination);
    // Inline function 'kotlin.check' call
    if (!(rc >= 0)) {
      throw IllegalStateException.k1('Check failed.');
    }
    start = start + rc | 0;
    if (start >= toIndex)
      break $l$loop;
  }
}
function canRead(_this__u8e3s4) {
  return !_this__u8e3s4.r24();
}
function readBytes(_this__u8e3s4, count) {
  count = count === VOID ? convertToInt(_this__u8e3s4.r4()) : count;
  return readByteArray(_this__u8e3s4, count);
}
function BytePacketBuilder() {
  return new Buffer();
}
function writeFully_0(_this__u8e3s4, buffer, offset, length) {
  offset = offset === VOID ? 0 : offset;
  length = length === VOID ? buffer.length - offset | 0 : length;
  _this__u8e3s4.a26(buffer, offset, offset + length | 0);
}
function build(_this__u8e3s4) {
  return _this__u8e3s4.q24();
}
function get_size(_this__u8e3s4) {
  return convertToInt(_this__u8e3s4.q24().r4());
}
var ByteReadPacketEmpty;
function ByteReadPacket(array, offset, length) {
  offset = offset === VOID ? 0 : offset;
  length = length === VOID ? array.length : length;
  _init_properties_ByteReadPacket_kt__28475y();
  // Inline function 'kotlin.apply' call
  var this_0 = new Buffer();
  this_0.a26(array, offset, offset + length | 0);
  return this_0;
}
function get_remaining(_this__u8e3s4) {
  _init_properties_ByteReadPacket_kt__28475y();
  return _this__u8e3s4.q24().r4();
}
function discard_0(_this__u8e3s4, count) {
  count = count === VOID ? 9223372036854775807n : count;
  _init_properties_ByteReadPacket_kt__28475y();
  _this__u8e3s4.t24(count);
  // Inline function 'kotlin.comparisons.minOf' call
  var b = get_remaining(_this__u8e3s4);
  var countToDiscard = count <= b ? count : b;
  _this__u8e3s4.q24().o25(countToDiscard);
  return countToDiscard;
}
function takeWhile(_this__u8e3s4, block) {
  _init_properties_ByteReadPacket_kt__28475y();
  while (!_this__u8e3s4.r24() && block(_this__u8e3s4.q24())) {
  }
}
var properties_initialized_ByteReadPacket_kt_hw4st4;
function _init_properties_ByteReadPacket_kt__28475y() {
  var state = properties_initialized_ByteReadPacket_kt_hw4st4;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_ByteReadPacket_kt_hw4st4 = 0;
  try {
    ByteReadPacketEmpty = new Buffer();
  } catch ($p) {
    var reason = $p;
    properties_initialized_ByteReadPacket_kt_hw4st4 = 2;
    staticInitializationFailure(reason);
  }
}
function readAvailable_0(_this__u8e3s4, buffer, offset, length) {
  offset = offset === VOID ? 0 : offset;
  length = length === VOID ? buffer.length - offset | 0 : length;
  var result = _this__u8e3s4.p25(buffer, offset, offset + length | 0);
  return result === -1 ? 0 : result;
}
function toByteArray_0(_this__u8e3s4, charset) {
  charset = charset === VOID ? Charsets$getInstance().q3r_1 : charset;
  if (charset.equals(Charsets$getInstance().q3r_1))
    return encodeToByteArray(_this__u8e3s4);
  return encodeToByteArray_0(charset.t3r(), _this__u8e3s4, 0, _this__u8e3s4.length);
}
function writeText(_this__u8e3s4, text, fromIndex, toIndex, charset) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? charSequenceLength(text) : toIndex;
  charset = charset === VOID ? Charsets$getInstance().q3r_1 : charset;
  if (charset === Charsets$getInstance().q3r_1) {
    return writeString(_this__u8e3s4, toString_1(text), fromIndex, toIndex);
  }
  encodeToImpl(charset.t3r(), _this__u8e3s4, text, fromIndex, toIndex);
}
function get_ByteArrayPool() {
  _init_properties_ByteArrayPool_kt__kfi3uj();
  return ByteArrayPool;
}
var ByteArrayPool;
var properties_initialized_ByteArrayPool_kt_td6pfh;
function _init_properties_ByteArrayPool_kt__kfi3uj() {
  var state = properties_initialized_ByteArrayPool_kt_td6pfh;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_ByteArrayPool_kt_td6pfh = 0;
  try {
    ByteArrayPool = new ByteArrayPool$1();
  } catch ($p) {
    var reason = $p;
    properties_initialized_ByteArrayPool_kt_td6pfh = 2;
    staticInitializationFailure(reason);
  }
}
var Charset$Companion$instance;
var Charsets$instance;
function Charsets$getInstance() {
  if (Charsets$instance === VOID)
    new Charsets();
  return Charsets$instance;
}
function get_name(_this__u8e3s4) {
  return _this__u8e3s4.s3r_1;
}
function forName(_this__u8e3s4, name) {
  return Charset$Companion$instance.g3s(name);
}
function decode_0(_this__u8e3s4, input, dst, max) {
  var decoder = Decoder(get_name(get_charset(_this__u8e3s4)), true);
  input.t24(fromInt(max));
  var tmp0 = input.q24().r4();
  // Inline function 'kotlin.comparisons.minOf' call
  var b = fromInt(max);
  var count = tmp0 <= b ? tmp0 : b;
  var array = readByteArray(input, convertToInt(count));
  var tmp;
  try {
    // Inline function 'org.khronos.webgl.toInt8Array' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = decoder.k3s(array);
  } catch ($p) {
    if ($p instanceof Error) {
      var cause = $p;
      var tmp0_elvis_lhs = cause.message;
      throw MalformedInputException.p3r('Failed to decode bytes: ' + (tmp0_elvis_lhs == null ? 'no cause provided' : tmp0_elvis_lhs));
    } else {
      throw $p;
    }
  }
  var result = tmp;
  dst.h4(result);
  return result.length;
}
function encodeImpl(_this__u8e3s4, input, fromIndex, toIndex, dst) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(fromIndex <= toIndex)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException.t(toString_1(message));
  }
  if (get_charset_0(_this__u8e3s4).equals(Charsets$getInstance().r3r_1)) {
    return encodeISO88591(input, fromIndex, toIndex, dst);
  }
  // Inline function 'kotlin.require' call
  if (!(get_charset_0(_this__u8e3s4) === Charsets$getInstance().q3r_1)) {
    var message_0 = 'Only UTF-8 encoding is supported in JS';
    throw IllegalArgumentException.t(toString_1(message_0));
  }
  var encoder = new TextEncoder();
  // Inline function 'kotlin.text.substring' call
  var tmp$ret$5 = toString_1(charSequenceSubSequence(input, fromIndex, toIndex));
  var result = encoder.encode(tmp$ret$5);
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  dst.d26(result);
  return result.length;
}
function encodeToByteArray_0(_this__u8e3s4, input, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
  return encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex);
}
function get_charset(_this__u8e3s4) {
  return _this__u8e3s4.i3s_1;
}
function get_charset_0(_this__u8e3s4) {
  return _this__u8e3s4.j3s_1;
}
function encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
  var start = fromIndex;
  if (start >= toIndex)
    return new Int8Array(0);
  var dst = new Buffer();
  var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, dst);
  start = start + rc | 0;
  if (start === toIndex) {
    return readByteArray_0(dst);
  }
  encodeToImpl(_this__u8e3s4, dst, input, start, toIndex);
  return readByteArray_0(dst);
}
function Decoder(encoding, fatal) {
  fatal = fatal === VOID ? true : fatal;
  var tmp;
  try {
    tmp = toKtor(new TextDecoder(encoding, textDecoderOptions(fatal)));
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var cause = $p;
      tmp_0 = new TextDecoderFallback(encoding, fatal);
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function toKtor(_this__u8e3s4) {
  return new toKtor$1(_this__u8e3s4);
}
function textDecoderOptions(fatal) {
  fatal = fatal === VOID ? false : fatal;
  // Inline function 'kotlin.apply' call
  var this_0 = new Object();
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.with' call
  this_0.fatal = fatal;
  return this_0;
}
function get_ENCODING_ALIASES() {
  _init_properties_TextDecoderFallback_js_kt__an7r6m();
  return ENCODING_ALIASES;
}
var ENCODING_ALIASES;
function get_REPLACEMENT() {
  _init_properties_TextDecoderFallback_js_kt__an7r6m();
  return REPLACEMENT;
}
var REPLACEMENT;
function toCodePoint(_this__u8e3s4) {
  _init_properties_TextDecoderFallback_js_kt__an7r6m();
  var value = _this__u8e3s4 & 255;
  if (isASCII(value)) {
    return value;
  }
  return get_WIN1252_TABLE()[value - 128 | 0];
}
function isASCII(_this__u8e3s4) {
  _init_properties_TextDecoderFallback_js_kt__an7r6m();
  return 0 <= _this__u8e3s4 ? _this__u8e3s4 <= 127 : false;
}
var properties_initialized_TextDecoderFallback_js_kt_6rekzk;
function _init_properties_TextDecoderFallback_js_kt__an7r6m() {
  var state = properties_initialized_TextDecoderFallback_js_kt_6rekzk;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_TextDecoderFallback_js_kt_6rekzk = 0;
  try {
    ENCODING_ALIASES = setOf(['ansi_x3.4-1968', 'ascii', 'cp1252', 'cp819', 'csisolatin1', 'ibm819', 'iso-8859-1', 'iso-ir-100', 'iso8859-1', 'iso88591', 'iso_8859-1', 'iso_8859-1:1987', 'l1', 'latin1', 'us-ascii', 'windows-1252', 'x-cp1252']);
    // Inline function 'kotlin.byteArrayOf' call
    REPLACEMENT = new Int8Array([-17, -65, -67]);
  } catch ($p) {
    var reason = $p;
    properties_initialized_TextDecoderFallback_js_kt_6rekzk = 2;
    staticInitializationFailure(reason);
  }
}
function readText_0(_this__u8e3s4, charset, max) {
  charset = charset === VOID ? Charsets$getInstance().q3r_1 : charset;
  max = max === VOID ? 2147483647 : max;
  if (charset.equals(Charsets$getInstance().q3r_1)) {
    if (max === 2147483647)
      return readString_1(_this__u8e3s4);
    _this__u8e3s4.t24(fromInt(max));
    var tmp0 = _this__u8e3s4.q24().r4();
    // Inline function 'kotlin.math.min' call
    var b = fromInt(max);
    var count = tmp0 <= b ? tmp0 : b;
    return readString_0(_this__u8e3s4, count);
  }
  return decode(charset.h3s(), _this__u8e3s4, max);
}
function get_DEVELOPMENT_MODE() {
  return false;
}
function ioDispatcher() {
  return Dispatchers$getInstance().e2k_1;
}
function encodeISO88591(input, fromIndex, toIndex, dst) {
  if (fromIndex >= toIndex)
    return 0;
  var inductionVariable = fromIndex;
  if (inductionVariable < toIndex)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_0 = charSequenceGet(input, index);
      var character = Char$toInt_impl_972ymf(this_0);
      if (character > 255) {
        failedToMapError(character);
      }
      dst.k26(toByte(character));
    }
     while (inductionVariable < toIndex);
  return toIndex - fromIndex | 0;
}
function failedToMapError(ch) {
  throw MalformedInputException.p3r('The character with unicode point ' + ch + " couldn't be mapped to ISO-8859-1 character");
}
function get_WIN1252_TABLE() {
  _init_properties_Win1252Table_kt__tl0v64();
  return WIN1252_TABLE;
}
var WIN1252_TABLE;
var properties_initialized_Win1252Table_kt_pkmjoq;
function _init_properties_Win1252Table_kt__tl0v64() {
  var state = properties_initialized_Win1252Table_kt_pkmjoq;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_Win1252Table_kt_pkmjoq = 0;
  try {
    // Inline function 'kotlin.intArrayOf' call
    WIN1252_TABLE = new Int32Array([8364, -1, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, -1, 381, -1, -1, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, -1, 382, 376, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255]);
  } catch ($p) {
    var reason = $p;
    properties_initialized_Win1252Table_kt_pkmjoq = 2;
    staticInitializationFailure(reason);
  }
}
var properties_initialized_Synchronized_kt_8bwsba;
//region block: post-declaration
initMetadataForCompanion(ByteChannel$Slot$Companion);
initMetadataForInterface(ByteChannel$Slot, 'Slot');
initMetadataForObject(ByteChannel$Slot$Empty, 'Empty', VOID, VOID, [ByteChannel$Slot]);
initMetadataForClass(ByteChannel$Slot$Closed, 'Closed', VOID, VOID, [ByteChannel$Slot]);
initMetadataForInterface(ByteChannel$Slot$Task, 'Task', VOID, VOID, [ByteChannel$Slot]);
protoOf(ByteChannel$Slot$Read).d3o = resume;
protoOf(ByteChannel$Slot$Read).e3o = resume_0;
initMetadataForClass(ByteChannel$Slot$Read, 'Read', VOID, VOID, [ByteChannel$Slot$Task]);
protoOf(ByteChannel$Slot$Write).d3o = resume;
protoOf(ByteChannel$Slot$Write).e3o = resume_0;
initMetadataForClass(ByteChannel$Slot$Write, 'Write', VOID, VOID, [ByteChannel$Slot$Task]);
initMetadataForClass(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
initMetadataForInterface(ByteReadChannel, 'ByteReadChannel', VOID, VOID, VOID, [1]);
initMetadataForInterface(ByteWriteChannel, 'ByteWriteChannel', VOID, VOID, VOID, [0]);
protoOf(ByteChannel).w3p = awaitContent$default;
initMetadataForClass(ByteChannel, 'ByteChannel', ByteChannel, VOID, [ByteReadChannel, ByteWriteChannel], [1, 0]);
initMetadataForClass(ConcurrentIOException, 'ConcurrentIOException');
initMetadataForClass(ByteChannelScanner, 'ByteChannelScanner', VOID, VOID, VOID, [1, 0]);
protoOf(ByteReadChannel$Companion$Empty$1).w3p = awaitContent$default;
initMetadataForClass(ByteReadChannel$Companion$Empty$1, VOID, VOID, VOID, [ByteReadChannel], [1]);
initMetadataForCompanion(ByteReadChannel$Companion);
initMetadataForClass(WriterJob, 'WriterJob');
initMetadataForClass(WriterScope, 'WriterScope');
initMetadataForClass(NO_CALLBACK$1, VOID, VOID, VOID, [Continuation]);
initMetadataForCompanion(CloseToken$Companion);
initMetadataForClass(CloseToken, 'CloseToken');
protoOf(CountedByteReadChannel).w3p = awaitContent$default;
initMetadataForClass(CountedByteReadChannel, 'CountedByteReadChannel', VOID, VOID, [ByteReadChannel], [1]);
initMetadataForClass(ClosedByteChannelException, 'ClosedByteChannelException', ClosedByteChannelException.m3p);
initMetadataForClass(ClosedReadChannelException, 'ClosedReadChannelException', ClosedReadChannelException.b3p);
initMetadataForClass(ClosedWriteChannelException, 'ClosedWriteChannelException', ClosedWriteChannelException.h3p);
initMetadataForClass(LineEnding, 'LineEnding');
initMetadataForCompanion(LineEndingMode$Companion);
initMetadataForClass(LineEndingMode, 'LineEndingMode');
protoOf(SourceByteReadChannel).w3p = awaitContent$default;
initMetadataForClass(SourceByteReadChannel, 'SourceByteReadChannel', VOID, VOID, [ByteReadChannel], [1]);
initMetadataForClass(MalformedInputException, 'MalformedInputException');
initMetadataForClass(TooLongLineException, 'TooLongLineException');
initMetadataForInterface(ObjectPool, 'ObjectPool', VOID, VOID, [AutoCloseable]);
protoOf(DefaultPool).a9 = close;
initMetadataForClass(DefaultPool, 'DefaultPool', VOID, VOID, [ObjectPool]);
initMetadataForClass(ByteArrayPool$1);
protoOf(NoPoolImpl).a9 = close;
initMetadataForClass(NoPoolImpl, 'NoPoolImpl', VOID, VOID, [ObjectPool]);
initMetadataForCompanion(Charset$Companion);
initMetadataForClass(Charset, 'Charset');
initMetadataForObject(Charsets, 'Charsets');
initMetadataForClass(CharsetDecoder, 'CharsetDecoder');
initMetadataForClass(CharsetEncoder, 'CharsetEncoder');
initMetadataForClass(CharsetImpl, 'CharsetImpl');
initMetadataForClass(CharsetEncoderImpl, 'CharsetEncoderImpl');
initMetadataForClass(CharsetDecoderImpl, 'CharsetDecoderImpl');
initMetadataForClass(toKtor$1);
initMetadataForClass(TextDecoderFallback, 'TextDecoderFallback');
//endregion
//region block: init
ByteChannel$Slot$Empty$instance = new ByteChannel$Slot$Empty();
ByteChannel$Slot$static_init_state = 1;
ByteReadChannel$static_init_state = 1;
properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 1;
CloseToken$Companion$instance = new CloseToken$Companion();
properties_initialized_CloseToken_kt_lgg8zn = 1;
LineEnding$static_init_state = 1;
LineEndingMode$static_init_state = 1;
properties_initialized_ByteReadPacket_kt_hw4st4 = 1;
properties_initialized_ByteArrayPool_kt_td6pfh = 1;
Charset$Companion$instance = new Charset$Companion();
properties_initialized_TextDecoderFallback_js_kt_6rekzk = 1;
properties_initialized_Win1252Table_kt_pkmjoq = 1;
properties_initialized_Synchronized_kt_8bwsba = 1;
//endregion
//region block: exports
export {
  LineEndingMode$plus_impl_99mmfn as LineEndingMode$plus_impl_99mmfn3huakwvr4g74l,
  Charsets$getInstance as Charsets$getInstancezrqwjk0yrlyw,
  ByteReadChannel$Companion$getInstance as ByteReadChannel$Companion$getInstance1wcuorfuztxv3,
  LineEndingMode$Companion$getInstance as LineEndingMode$Companion$getInstance325d2evlpmaqk,
  copyTo as copyTo2t9ovypu2ttur,
  copyTo_0 as copyToi5ntzjcye2q9,
  readAvailable as readAvailable3nvldm7ch5xu5,
  readBuffer as readBuffery45c0omfxhxc,
  readLineStrictTo as readLineStrictTo1b1nwo5trwh7s,
  readPacket as readPacket290wjvm56mmfy,
  readUntil as readUntil2ls7o0c1kzd4x,
  skipIfFound as skipIfFoundarb6fjv6fvg7,
  toByteArray as toByteArraylei52b7x53md,
  writeFully as writeFully3k1eaua3t4bqd,
  writePacket as writePacket12ojj8o5tswuc,
  MalformedInputException as MalformedInputExceptionbvc6h5ij0ias,
  decode as decode1t43jmuxrxpmo,
  encode as encode35e4rpnc94tb5,
  forName as forName2faodmskqnoz5,
  get_name as get_name2f11g4r0d5pxp,
  BytePacketBuilder as BytePacketBuilder2biodf4wxvlba,
  ByteReadPacket as ByteReadPacket24tdckgvuvatn,
  build as buildjygoh729rhy8,
  canRead as canRead1guo8vbveth0f,
  discard_0 as discard3ugntd47xyll6,
  readText_0 as readText27783kyxjxi1g,
  get_remaining as get_remaining1lapv95kcmm0y,
  get_size as get_size2imoy2jq11jxl,
  takeWhile as takeWhile34751tcfg6owx,
  toByteArray_0 as toByteArray1i3ns5jnoqlv6,
  writeFully_0 as writeFully359t6q8kam2g5,
  writeText as writeText19qfzm98fbm4l,
  get_ByteArrayPool as get_ByteArrayPool3f7yrgvqxz9ct,
  DefaultPool as DefaultPool2gb1fm4epwgu9,
  NoPoolImpl as NoPoolImplgos9n8jphzjp,
  ByteChannel as ByteChannel3cxdguezl3lu7,
  ByteReadChannel_1 as ByteReadChannel2ndu7k90iil3s,
  ByteReadChannel_0 as ByteReadChannel1cb89sbyipkce,
  ByteReadChannel as ByteReadChannel2wzou76jce72d,
  ClosedByteChannelException as ClosedByteChannelException3il8gfpye60w,
  attachJob as attachJoby0kwkw2fc958,
  attachWriterJob as attachWriterJob2dr3tee7atoa9,
  cancel_0 as canceldn4b3cdqcfny,
  close_0 as close3semq7pafb42g,
  counted as counted3iniv3aql3f9n,
  invokeOnCompletion as invokeOnCompletion1ziuxzoag0iwj,
  ioDispatcher as ioDispatcher3b9pa3x0duop,
  readText as readText3frapgncbqrcg,
  rethrowCloseCauseIfNeeded as rethrowCloseCauseIfNeeded3ixo8wl4o3bz4,
  writer_0 as writer1eia5its2a1fh,
  writer as writers3lcf9rq7qek,
};
//endregion

//# sourceMappingURL=ktor-ktor-io.mjs.map
