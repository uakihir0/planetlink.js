import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  VOID3gxj6tk5isa35 as VOID,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  charArrayOf27f4r3dozbrk1 as charArrayOf,
  trimEndvvzjdhan75g as trimEnd,
} from './kotlin-kotlin-stdlib.mjs';
import { EmptySerializersModule991ju6pz9b79 as EmptySerializersModule } from './kotlinx-serialization-kotlinx-serialization-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class KotlinxSerializerJsonSchemaInference$Companion {
  constructor() {
    KotlinxSerializerJsonSchemaInference$Companion$instance = this;
    this.il2_1 = new KotlinxSerializerJsonSchemaInference(EmptySerializersModule());
  }
}
class KotlinxSerializerJsonSchemaInference {
  constructor(module_0, formats) {
    KotlinxSerializerJsonSchemaInference$Companion$getInstance();
    formats = formats === VOID ? get_KotlinxSerializerDefaultFormats() : formats;
    KotlinxSerializerJsonSchemaInference$static_init();
    this.jl2_1 = module_0;
    this.kl2_1 = formats;
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.ll2_1 = LinkedHashMap.u7();
  }
}
//endregion
var AdditionalProperties$static_init_state;
var GenericElement$static_init_state;
var JsonGenericElement$static_init_state;
var GenericElementMap$static_init_state;
var GenericElementString$StringDecoder$static_init_state;
var GenericElementString$static_init_state;
var GenericElementWrapper$static_init_state;
var GenericElementDecoder$static_init_state;
var GenericElementClassDecoder$static_init_state;
var GenericElementMapDecoder$static_init_state;
var GenericElementListDecoder$static_init_state;
var GenericElementList$static_init_state;
var JsonSchema$SchemaType$AnyOf$static_init_state;
var JsonSchema$SchemaType$static_init_state;
var JsonSchema$static_init_state;
var JsonSchemaDiscriminator$static_init_state;
function get_KotlinxSerializerDefaultFormats() {
  _init_properties_JsonSchemaInference_kt__gcjigy();
  return KotlinxSerializerDefaultFormats;
}
var KotlinxSerializerDefaultFormats;
var KotlinxSerializerJsonSchemaInference$Companion$instance;
function KotlinxSerializerJsonSchemaInference$Companion$getInstance() {
  KotlinxSerializerJsonSchemaInference$static_init();
  return KotlinxSerializerJsonSchemaInference$Companion$instance;
}
var KotlinxSerializerJsonSchemaInference$static_init_state;
function KotlinxSerializerJsonSchemaInference$static_init() {
  var state = KotlinxSerializerJsonSchemaInference$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(KotlinxSerializerJsonSchemaInference);
  }
  KotlinxSerializerJsonSchemaInference$static_init_state = 0;
  try {
    if (KotlinxSerializerJsonSchemaInference$Companion$instance === VOID)
      new KotlinxSerializerJsonSchemaInference$Companion();
  } catch ($p) {
    var reason = $p;
    KotlinxSerializerJsonSchemaInference$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function get_nonNullSerialName(_this__u8e3s4) {
  _init_properties_JsonSchemaInference_kt__gcjigy();
  return trimEnd(_this__u8e3s4.m11(), charArrayOf([Char$__init__impl__fq95zl(63)]));
}
function KotlinxSerializerDefaultFormats$lambda(type) {
  _init_properties_JsonSchemaInference_kt__gcjigy();
  switch (get_nonNullSerialName(type)) {
    case 'kotlin.uuid.Uuid':
      return 'uuid';
    case 'kotlinx.datetime.LocalDate':
      return 'date';
    case 'kotlinx.datetime.LocalTime':
      return 'time';
    case 'kotlinx.datetime.TimeZone':
      return 'time-zone';
    case 'kotlinx.datetime.UtcOffset':
      return 'utc-offset';
    case 'kotlin.time.Instant':
    case 'kotlinx.datetime.Instant':
    case 'kotlinx.datetime.LocalDateTime':
      return 'date-time';
    case 'kotlin.time.Duration':
    case 'kotlinx.datetime.DatePeriod':
    case 'kotlinx.datetime.DateTimePeriod':
      return 'duration';
    default:
      return null;
  }
}
var properties_initialized_JsonSchemaInference_kt_hhqb34;
function _init_properties_JsonSchemaInference_kt__gcjigy() {
  var state = properties_initialized_JsonSchemaInference_kt_hhqb34;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_JsonSchemaInference_kt_hhqb34 = 0;
  try {
    KotlinxSerializerDefaultFormats = KotlinxSerializerDefaultFormats$lambda;
  } catch ($p) {
    var reason = $p;
    properties_initialized_JsonSchemaInference_kt_hhqb34 = 2;
    staticInitializationFailure(reason);
  }
}
var JsonType$static_init_state;
var ReferenceOr$Reference$static_init_state;
var ReferenceOr$Value$static_init_state;
var ReferenceOr$static_init_state;
var Xml$static_init_state;
var properties_initialized_GenericElement_nonJvm_kt_nny04z;
//region block: post-declaration
initMetadataForCompanion(KotlinxSerializerJsonSchemaInference$Companion);
initMetadataForClass(KotlinxSerializerJsonSchemaInference, 'KotlinxSerializerJsonSchemaInference');
//endregion
//region block: init
AdditionalProperties$static_init_state = 1;
GenericElement$static_init_state = 1;
JsonGenericElement$static_init_state = 1;
GenericElementMap$static_init_state = 1;
GenericElementString$StringDecoder$static_init_state = 1;
GenericElementString$static_init_state = 1;
GenericElementWrapper$static_init_state = 1;
GenericElementDecoder$static_init_state = 1;
GenericElementClassDecoder$static_init_state = 1;
GenericElementMapDecoder$static_init_state = 1;
GenericElementListDecoder$static_init_state = 1;
GenericElementList$static_init_state = 1;
JsonSchema$SchemaType$AnyOf$static_init_state = 1;
JsonSchema$SchemaType$static_init_state = 1;
JsonSchema$static_init_state = 1;
JsonSchemaDiscriminator$static_init_state = 1;
KotlinxSerializerJsonSchemaInference$static_init_state = 1;
properties_initialized_JsonSchemaInference_kt_hhqb34 = 1;
JsonType$static_init_state = 1;
ReferenceOr$Reference$static_init_state = 1;
ReferenceOr$Value$static_init_state = 1;
ReferenceOr$static_init_state = 1;
Xml$static_init_state = 1;
properties_initialized_GenericElement_nonJvm_kt_nny04z = 1;
//endregion
//region block: exports
export {
  KotlinxSerializerJsonSchemaInference as KotlinxSerializerJsonSchemaInference2pgk3rid93x2d,
};
//endregion

//# sourceMappingURL=ktor-ktor-openapi-schema.mjs.map
