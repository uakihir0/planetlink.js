import {
  ArrayList3it5z8td81qkl as ArrayList,
  addAll21mdhg523wnoa as addAll,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  VOID3gxj6tk5isa35 as VOID,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  to2cs3ny02qtbcb as to,
  listOf1jh22dvmctj1r as listOf,
  toList3jhuyej2anx2q as toList,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  LinkedHashSet2tkztfx86kyx2 as LinkedHashSet,
  charCodeAt1yspne1d8erbm as charCodeAt,
  Char$toInt_impl_972ymf28v1p2u6jau5g as Char$toInt_impl_972ymf,
  toShort36kaw0zjdq3ex as toShort,
  UShort$__init__impl__7pn4oy1e3nphhrejdd8 as UShort$__init__impl__7pn4oy,
  UShort26xnqty60t7le as UShort,
  substringiqarkczpya5m as substring,
  toString1pkumu07cwy4m as toString,
  charSequenceLength3278n89t01tmv as charSequenceLength,
  isLowSurrogateujxcv7hjn4ma as isLowSurrogate,
  isHighSurrogate11jfjw70ar0zf as isHighSurrogate,
  createThis2j2avj17cvnv2 as createThis,
  StringBuildermazzzhj6kkai as StringBuilder,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  Enum3alwj03lh1n41 as Enum,
  setOf1u3mizs95ngxo as setOf,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  setOf45ia9pnfhe90 as setOf_0,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  toInt5qdj874w69jh as toInt,
  NumberFormatException3bgsm2s9o4t55 as NumberFormatException,
  numberToChar93r9buh19yek as numberToChar,
  numberRangeToNumber25vse2rgp6rs8 as numberRangeToNumber,
  toString1h6jjoch8cjt8 as toString_0,
  charArray2ujmm1qusno00 as charArray,
  charArrayOf27f4r3dozbrk1 as charArrayOf,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class StringTranslator {
  static tcy() {
    return createThis(this);
  }
  wcy(input) {
    var stringBuilder = StringBuilder.yd(imul(input.length, 2));
    StringTranslator$translate(this, input, stringBuilder);
    return stringBuilder.toString();
  }
}
class AggregateTranslator extends StringTranslator {
  constructor() {
    return new.target.scy();
  }
  static scy() {
    var $this = this.tcy();
    // Inline function 'kotlin.collections.mutableListOf' call
    $this.rcy_1 = ArrayList.q4();
    return $this;
  }
  static ucy(translators) {
    var $this = this.scy();
    addAll($this.rcy_1, translators);
    return $this;
  }
  vcy(input, offset, stringBuilder) {
    var _iterator__ex2g4s = this.rcy_1.z3();
    while (_iterator__ex2g4s.a4()) {
      var translator = _iterator__ex2g4s.b4();
      var consumed = translator.vcy(input, offset, stringBuilder);
      if (!(consumed === 0)) {
        return consumed;
      }
    }
    return 0;
  }
}
class EntityMaps {
  constructor() {
    EntityMaps$instance = this;
    this.xcy_1 = listOf([to('<', '&gt;'), to('>', '&lt;'), to('"', '&quot;'), to("'", '&apos;'), to('&', '&amp;')]);
    this.ycy_1 = EntityMaps$invert(this, this.xcy_1);
    this.zcy_1 = listOf([to("'", '&apos;'), to('\xA0', '&nbsp'), to('\xA0', '&nbsp;'), to('\xA1', '&iexcl'), to('\xA1', '&iexcl;'), to('\xA2', '&cent'), to('\xA2', '&cent;'), to('\xA3', '&pound'), to('\xA3', '&pound;'), to('\xA4', '&curren'), to('\xA4', '&curren;'), to('\xA5', '&yen'), to('\xA5', '&yen;'), to('\xA6', '&brvbar'), to('\xA6', '&brvbar;'), to('\xA7', '&sect'), to('\xA7', '&sect;'), to('\xA8', '&uml'), to('\xA8', '&uml;'), to('\xA9', '&copy'), to('\xA9', '&copy;'), to('\xAA', '&ordf'), to('\xAA', '&ordf;'), to('\xAB', '&laquo'), to('\xAB', '&laquo;'), to('\xAC', '&not'), to('\xAC', '&not;'), to('\xAD', '&shy'), to('\xAD', '&shy;'), to('\xAE', '&reg'), to('\xAE', '&reg;'), to('\xAF', '&macr'), to('\xAF', '&macr;'), to('\xB0', '&deg'), to('\xB0', '&deg;'), to('\xB1', '&plusmn'), to('\xB1', '&plusmn;'), to('\xB2', '&sup2'), to('\xB2', '&sup2;'), to('\xB3', '&sup3'), to('\xB3', '&sup3;'), to('\xB4', '&acute'), to('\xB4', '&acute;'), to('\xB5', '&micro'), to('\xB5', '&micro;'), to('\xB6', '&para'), to('\xB6', '&para;'), to('\xB7', '&middot'), to('\xB7', '&middot;'), to('\xB8', '&cedil'), to('\xB8', '&cedil;'), to('\xB9', '&sup1'), to('\xB9', '&sup1;'), to('\xBA', '&ordm'), to('\xBA', '&ordm;'), to('\xBB', '&raquo'), to('\xBB', '&raquo;'), to('\xBC', '&frac14'), to('\xBC', '&frac14;'), to('\xBD', '&frac12'), to('\xBD', '&frac12;'), to('\xBE', '&frac34'), to('\xBE', '&frac34;'), to('\xBF', '&iquest'), to('\xBF', '&iquest;'), to('\xC0', '&Agrave'), to('\xC0', '&Agrave;'), to('\xC1', '&Aacute'), to('\xC1', '&Aacute;'), to('\xC2', '&Acirc'), to('\xC2', '&Acirc;'), to('\xC3', '&Atilde'), to('\xC3', '&Atilde;'), to('\xC4', '&Auml'), to('\xC4', '&Auml;'), to('\xC5', '&Aring'), to('\xC5', '&Aring;'), to('\xC6', '&AElig'), to('\xC6', '&AElig;'), to('\xC7', '&Ccedil'), to('\xC7', '&Ccedil;'), to('\xC8', '&Egrave'), to('\xC8', '&Egrave;'), to('\xC9', '&Eacute'), to('\xC9', '&Eacute;'), to('\xCA', '&Ecirc'), to('\xCA', '&Ecirc;'), to('\xCB', '&Euml'), to('\xCB', '&Euml;'), to('\xCC', '&Igrave'), to('\xCC', '&Igrave;'), to('\xCD', '&Iacute'), to('\xCD', '&Iacute;'), to('\xCE', '&Icirc'), to('\xCE', '&Icirc;'), to('\xCF', '&Iuml'), to('\xCF', '&Iuml;'), to('\xD0', '&ETH'), to('\xD0', '&ETH;'), to('\xD1', '&Ntilde'), to('\xD1', '&Ntilde;'), to('\xD2', '&Ograve'), to('\xD2', '&Ograve;'), to('\xD3', '&Oacute'), to('\xD3', '&Oacute;'), to('\xD4', '&Ocirc'), to('\xD4', '&Ocirc;'), to('\xD5', '&Otilde'), to('\xD5', '&Otilde;'), to('\xD6', '&Ouml'), to('\xD6', '&Ouml;'), to('\xD7', '&times'), to('\xD7', '&times;'), to('\xD8', '&Oslash'), to('\xD8', '&Oslash;'), to('\xD9', '&Ugrave'), to('\xD9', '&Ugrave;'), to('\xDA', '&Uacute'), to('\xDA', '&Uacute;'), to('\xDB', '&Ucirc'), to('\xDB', '&Ucirc;'), to('\xDC', '&Uuml'), to('\xDC', '&Uuml;'), to('\xDD', '&Yacute'), to('\xDD', '&Yacute;'), to('\xDE', '&THORN'), to('\xDE', '&THORN;'), to('\xDF', '&szlig'), to('\xDF', '&szlig;'), to('\xE0', '&agrave'), to('\xE0', '&agrave;'), to('\xE1', '&aacute'), to('\xE1', '&aacute;'), to('\xE2', '&acirc'), to('\xE2', '&acirc;'), to('\xE3', '&atilde'), to('\xE3', '&atilde;'), to('\xE4', '&auml'), to('\xE4', '&auml;'), to('\xE5', '&aring'), to('\xE5', '&aring;'), to('\xE6', '&aelig'), to('\xE6', '&aelig;'), to('\xE7', '&ccedil'), to('\xE7', '&ccedil;'), to('\xE8', '&egrave'), to('\xE8', '&egrave;'), to('\xE9', '&eacute'), to('\xE9', '&eacute;'), to('\xEA', '&ecirc'), to('\xEA', '&ecirc;'), to('\xEB', '&euml'), to('\xEB', '&euml;'), to('\xEC', '&igrave'), to('\xEC', '&igrave;'), to('\xED', '&iacute'), to('\xED', '&iacute;'), to('\xEE', '&icirc'), to('\xEE', '&icirc;'), to('\xEF', '&iuml'), to('\xEF', '&iuml;'), to('\xF0', '&eth'), to('\xF0', '&eth;'), to('\xF1', '&ntilde'), to('\xF1', '&ntilde;'), to('\xF2', '&ograve'), to('\xF2', '&ograve;'), to('\xF3', '&oacute'), to('\xF3', '&oacute;'), to('\xF4', '&ocirc'), to('\xF4', '&ocirc;'), to('\xF5', '&otilde'), to('\xF5', '&otilde;'), to('\xF6', '&ouml'), to('\xF6', '&ouml;'), to('\xF7', '&divide'), to('\xF7', '&divide;'), to('\xF8', '&oslash'), to('\xF8', '&oslash;'), to('\xF9', '&ugrave'), to('\xF9', '&ugrave;'), to('\xFA', '&uacute'), to('\xFA', '&uacute;'), to('\xFB', '&ucirc'), to('\xFB', '&ucirc;'), to('\xFC', '&uuml'), to('\xFC', '&uuml;'), to('\xFD', '&yacute'), to('\xFD', '&yacute;'), to('\xFE', '&thorn'), to('\xFE', '&thorn;'), to('\xFF', '&yuml'), to('\xFF', '&yuml;'), to('"', '&quot'), to('"', '&quot;'), to('&', '&amp'), to('&', '&amp;'), to('<', '&lt'), to('<', '&lt;'), to('>', '&gt'), to('>', '&gt;'), to('\u0152', '&OElig;'), to('\u0153', '&oelig;'), to('\u0160', '&Scaron;'), to('\u0161', '&scaron;'), to('\u0178', '&Yuml;'), to('\u02C6', '&circ;'), to('\u02DC', '&tilde;'), to('\u2002', '&ensp;'), to('\u2003', '&emsp;'), to('\u2009', '&thinsp;'), to('\u200C', '&zwnj;'), to('\u200D', '&zwj;'), to('\u200E', '&lrm;'), to('\u200F', '&rlm;'), to('\u2013', '&ndash;'), to('\u2014', '&mdash;'), to('\u2018', '&lsquo;'), to('\u2019', '&rsquo;'), to('\u201A', '&sbquo;'), to('\u201C', '&ldquo;'), to('\u201D', '&rdquo;'), to('\u201E', '&bdquo;'), to('\u2020', '&dagger;'), to('\u2021', '&Dagger;'), to('\u2030', '&permil;'), to('\u2039', '&lsaquo;'), to('\u203A', '&rsaquo;'), to('\u20AC', '&euro;'), to('\u0192', '&fnof;'), to('\u0391', '&Alpha;'), to('\u0392', '&Beta;'), to('\u0393', '&Gamma;'), to('\u0394', '&Delta;'), to('\u0395', '&Epsilon;'), to('\u0396', '&Zeta;'), to('\u0397', '&Eta;'), to('\u0398', '&Theta;'), to('\u0399', '&Iota;'), to('\u039A', '&Kappa;'), to('\u039B', '&Lambda;'), to('\u039C', '&Mu;'), to('\u039D', '&Nu;'), to('\u039E', '&Xi;'), to('\u039F', '&Omicron;'), to('\u03A0', '&Pi;'), to('\u03A1', '&Rho;'), to('\u03A3', '&Sigma;'), to('\u03A4', '&Tau;'), to('\u03A5', '&Upsilon;'), to('\u03A6', '&Phi;'), to('\u03A7', '&Chi;'), to('\u03A8', '&Psi;'), to('\u03A9', '&Omega;'), to('\u03B1', '&alpha;'), to('\u03B2', '&beta;'), to('\u03B3', '&gamma;'), to('\u03B4', '&delta;'), to('\u03B5', '&epsilon;'), to('\u03B6', '&zeta;'), to('\u03B7', '&eta;'), to('\u03B8', '&theta;'), to('\u03B9', '&iota;'), to('\u03BA', '&kappa;'), to('\u03BB', '&lambda;'), to('\u03BC', '&mu;'), to('\u03BD', '&nu;'), to('\u03BE', '&xi;'), to('\u03BF', '&omicron;'), to('\u03C0', '&pi;'), to('\u03C1', '&rho;'), to('\u03C2', '&sigmaf;'), to('\u03C3', '&sigma;'), to('\u03C4', '&tau;'), to('\u03C5', '&upsilon;'), to('\u03C6', '&phi;'), to('\u03C7', '&chi;'), to('\u03C8', '&psi;'), to('\u03C9', '&omega;'), to('\u03D1', '&thetasym;'), to('\u03D2', '&upsih;'), to('\u03D6', '&piv;'), to('\u2022', '&bull;'), to('\u2026', '&hellip;'), to('\u2032', '&prime;'), to('\u2033', '&Prime;'), to('\u203E', '&oline;'), to('\u2044', '&frasl;'), to('\u2118', '&weierp;'), to('\u2111', '&image;'), to('\u211C', '&real;'), to('\u2122', '&trade;'), to('\u2135', '&alefsym;'), to('\u2190', '&larr;'), to('\u2191', '&uarr;'), to('\u2192', '&rarr;'), to('\u2193', '&darr;'), to('\u2194', '&harr;'), to('\u21B5', '&crarr;'), to('\u21D0', '&lArr;'), to('\u21D1', '&uArr;'), to('\u21D2', '&rArr;'), to('\u21D3', '&dArr;'), to('\u21D4', '&hArr;'), to('\u2200', '&forall;'), to('\u2202', '&part;'), to('\u2203', '&exist;'), to('\u2205', '&empty;'), to('\u2207', '&nabla;'), to('\u2208', '&isin;'), to('\u2209', '&notin;'), to('\u220B', '&ni;'), to('\u220F', '&prod;'), to('\u2211', '&sum;'), to('\u2212', '&minus;'), to('\u2217', '&lowast;'), to('\u221A', '&radic;'), to('\u221D', '&prop;'), to('\u221E', '&infin;'), to('\u2220', '&ang;'), to('\u2227', '&and;'), to('\u2228', '&or;'), to('\u2229', '&cap;'), to('\u222A', '&cup;'), to('\u222B', '&int;'), to('\u2234', '&there4;'), to('\u223C', '&sim;'), to('\u2245', '&cong;'), to('\u2248', '&asymp;'), to('\u2260', '&ne;'), to('\u2261', '&equiv;'), to('\u2264', '&le;'), to('\u2265', '&ge;'), to('\u2282', '&sub;'), to('\u2283', '&sup;'), to('\u2284', '&nsub;'), to('\u2286', '&sube;'), to('\u2287', '&supe;'), to('\u2295', '&oplus;'), to('\u2297', '&otimes;'), to('\u22A5', '&perp;'), to('\u22C5', '&sdot;'), to('\u2308', '&lceil;'), to('\u2309', '&rceil;'), to('\u230A', '&lfloor;'), to('\u230B', '&rfloor;'), to('\u2329', '&lang;'), to('\u232A', '&rang;'), to('\u25CA', '&loz;'), to('\u2660', '&spades;'), to('\u2663', '&clubs;'), to('\u2665', '&hearts;'), to('\u2666', '&diams;')]);
    this.acz_1 = EntityMaps$invert(this, this.zcy_1);
    // Inline function 'kotlin.run' call
    // Inline function 'kotlin.collections.mutableListOf' call
    var encodeMap = ArrayList.q4();
    encodeMap.p4(to('\xC6', '&AElig'));
    encodeMap.p4(to('\xC6', '&AElig;'));
    encodeMap.p4(to('&', '&AMP'));
    encodeMap.p4(to('&', '&AMP;'));
    encodeMap.p4(to('\xC1', '&Aacute'));
    encodeMap.p4(to('\xC1', '&Aacute;'));
    encodeMap.p4(to('\u0102', '&Abreve;'));
    encodeMap.p4(to('\xC2', '&Acirc'));
    encodeMap.p4(to('\xC2', '&Acirc;'));
    encodeMap.p4(to('\u0410', '&Acy;'));
    encodeMap.p4(to('\uD835\uDD04', '&Afr;'));
    encodeMap.p4(to('\xC0', '&Agrave'));
    encodeMap.p4(to('\xC0', '&Agrave;'));
    encodeMap.p4(to('\u0391', '&Alpha;'));
    encodeMap.p4(to('\u0100', '&Amacr;'));
    encodeMap.p4(to('\u2A53', '&And;'));
    encodeMap.p4(to('\u0104', '&Aogon;'));
    encodeMap.p4(to('\uD835\uDD38', '&Aopf;'));
    encodeMap.p4(to('\u2061', '&ApplyFunction;'));
    encodeMap.p4(to('\xC5', '&Aring'));
    encodeMap.p4(to('\xC5', '&Aring;'));
    encodeMap.p4(to('\uD835\uDC9C', '&Ascr;'));
    encodeMap.p4(to('\u2254', '&Assign;'));
    encodeMap.p4(to('\xC3', '&Atilde'));
    encodeMap.p4(to('\xC3', '&Atilde;'));
    encodeMap.p4(to('\xC4', '&Auml'));
    encodeMap.p4(to('\xC4', '&Auml;'));
    encodeMap.p4(to('\u2216', '&Backslash;'));
    encodeMap.p4(to('\u2AE7', '&Barv;'));
    encodeMap.p4(to('\u2306', '&Barwed;'));
    encodeMap.p4(to('\u0411', '&Bcy;'));
    encodeMap.p4(to('\u2235', '&Because;'));
    encodeMap.p4(to('\u212C', '&Bernoullis;'));
    encodeMap.p4(to('\u0392', '&Beta;'));
    encodeMap.p4(to('\uD835\uDD05', '&Bfr;'));
    encodeMap.p4(to('\uD835\uDD39', '&Bopf;'));
    encodeMap.p4(to('\u02D8', '&Breve;'));
    encodeMap.p4(to('\u212C', '&Bscr;'));
    encodeMap.p4(to('\u224E', '&Bumpeq;'));
    encodeMap.p4(to('\u0427', '&CHcy;'));
    encodeMap.p4(to('\xA9', '&COPY'));
    encodeMap.p4(to('\xA9', '&COPY;'));
    encodeMap.p4(to('\u0106', '&Cacute;'));
    encodeMap.p4(to('\u22D2', '&Cap;'));
    encodeMap.p4(to('\u2145', '&CapitalDifferentialD;'));
    encodeMap.p4(to('\u212D', '&Cayleys;'));
    encodeMap.p4(to('\u010C', '&Ccaron;'));
    encodeMap.p4(to('\xC7', '&Ccedil'));
    encodeMap.p4(to('\xC7', '&Ccedil;'));
    encodeMap.p4(to('\u0108', '&Ccirc;'));
    encodeMap.p4(to('\u2230', '&Cconint;'));
    encodeMap.p4(to('\u010A', '&Cdot;'));
    encodeMap.p4(to('\xB8', '&Cedilla;'));
    encodeMap.p4(to('\xB7', '&CenterDot;'));
    encodeMap.p4(to('\u212D', '&Cfr;'));
    encodeMap.p4(to('\u03A7', '&Chi;'));
    encodeMap.p4(to('\u2299', '&CircleDot;'));
    encodeMap.p4(to('\u2296', '&CircleMinus;'));
    encodeMap.p4(to('\u2295', '&CirclePlus;'));
    encodeMap.p4(to('\u2297', '&CircleTimes;'));
    encodeMap.p4(to('\u2232', '&ClockwiseContourIntegral;'));
    encodeMap.p4(to('\u201D', '&CloseCurlyDoubleQuote;'));
    encodeMap.p4(to('\u2019', '&CloseCurlyQuote;'));
    encodeMap.p4(to('\u2237', '&Colon;'));
    encodeMap.p4(to('\u2A74', '&Colone;'));
    encodeMap.p4(to('\u2261', '&Congruent;'));
    encodeMap.p4(to('\u222F', '&Conint;'));
    encodeMap.p4(to('\u222E', '&ContourIntegral;'));
    encodeMap.p4(to('\u2102', '&Copf;'));
    encodeMap.p4(to('\u2210', '&Coproduct;'));
    encodeMap.p4(to('\u2233', '&CounterClockwiseContourIntegral;'));
    encodeMap.p4(to('\u2A2F', '&Cross;'));
    encodeMap.p4(to('\uD835\uDC9E', '&Cscr;'));
    encodeMap.p4(to('\u22D3', '&Cup;'));
    encodeMap.p4(to('\u224D', '&CupCap;'));
    encodeMap.p4(to('\u2145', '&DD;'));
    encodeMap.p4(to('\u2911', '&DDotrahd;'));
    encodeMap.p4(to('\u0402', '&DJcy;'));
    encodeMap.p4(to('\u0405', '&DScy;'));
    encodeMap.p4(to('\u040F', '&DZcy;'));
    encodeMap.p4(to('\u2021', '&Dagger;'));
    encodeMap.p4(to('\u21A1', '&Darr;'));
    encodeMap.p4(to('\u2AE4', '&Dashv;'));
    encodeMap.p4(to('\u010E', '&Dcaron;'));
    encodeMap.p4(to('\u0414', '&Dcy;'));
    encodeMap.p4(to('\u2207', '&Del;'));
    encodeMap.p4(to('\u0394', '&Delta;'));
    encodeMap.p4(to('\uD835\uDD07', '&Dfr;'));
    encodeMap.p4(to('\xB4', '&DiacriticalAcute;'));
    encodeMap.p4(to('\u02D9', '&DiacriticalDot;'));
    encodeMap.p4(to('\u02DD', '&DiacriticalDoubleAcute;'));
    encodeMap.p4(to('`', '&DiacriticalGrave;'));
    encodeMap.p4(to('\u02DC', '&DiacriticalTilde;'));
    encodeMap.p4(to('\u22C4', '&Diamond;'));
    encodeMap.p4(to('\u2146', '&DifferentialD;'));
    encodeMap.p4(to('\uD835\uDD3B', '&Dopf;'));
    encodeMap.p4(to('\xA8', '&Dot;'));
    encodeMap.p4(to('\u20DC', '&DotDot;'));
    encodeMap.p4(to('\u2250', '&DotEqual;'));
    encodeMap.p4(to('\u222F', '&DoubleContourIntegral;'));
    encodeMap.p4(to('\xA8', '&DoubleDot;'));
    encodeMap.p4(to('\u21D3', '&DoubleDownArrow;'));
    encodeMap.p4(to('\u21D0', '&DoubleLeftArrow;'));
    encodeMap.p4(to('\u21D4', '&DoubleLeftRightArrow;'));
    encodeMap.p4(to('\u2AE4', '&DoubleLeftTee;'));
    encodeMap.p4(to('\u27F8', '&DoubleLongLeftArrow;'));
    encodeMap.p4(to('\u27FA', '&DoubleLongLeftRightArrow;'));
    encodeMap.p4(to('\u27F9', '&DoubleLongRightArrow;'));
    encodeMap.p4(to('\u21D2', '&DoubleRightArrow;'));
    encodeMap.p4(to('\u22A8', '&DoubleRightTee;'));
    encodeMap.p4(to('\u21D1', '&DoubleUpArrow;'));
    encodeMap.p4(to('\u21D5', '&DoubleUpDownArrow;'));
    encodeMap.p4(to('\u2225', '&DoubleVerticalBar;'));
    encodeMap.p4(to('\u2193', '&DownArrow;'));
    encodeMap.p4(to('\u2913', '&DownArrowBar;'));
    encodeMap.p4(to('\u21F5', '&DownArrowUpArrow;'));
    encodeMap.p4(to('\u0311', '&DownBreve;'));
    encodeMap.p4(to('\u2950', '&DownLeftRightVector;'));
    encodeMap.p4(to('\u295E', '&DownLeftTeeVector;'));
    encodeMap.p4(to('\u21BD', '&DownLeftVector;'));
    encodeMap.p4(to('\u2956', '&DownLeftVectorBar;'));
    encodeMap.p4(to('\u295F', '&DownRightTeeVector;'));
    encodeMap.p4(to('\u21C1', '&DownRightVector;'));
    encodeMap.p4(to('\u2957', '&DownRightVectorBar;'));
    encodeMap.p4(to('\u22A4', '&DownTee;'));
    encodeMap.p4(to('\u21A7', '&DownTeeArrow;'));
    encodeMap.p4(to('\u21D3', '&Downarrow;'));
    encodeMap.p4(to('\uD835\uDC9F', '&Dscr;'));
    encodeMap.p4(to('\u0110', '&Dstrok;'));
    encodeMap.p4(to('\u014A', '&ENG;'));
    encodeMap.p4(to('\xD0', '&ETH'));
    encodeMap.p4(to('\xD0', '&ETH;'));
    encodeMap.p4(to('\xC9', '&Eacute'));
    encodeMap.p4(to('\xC9', '&Eacute;'));
    encodeMap.p4(to('\u011A', '&Ecaron;'));
    encodeMap.p4(to('\xCA', '&Ecirc'));
    encodeMap.p4(to('\xCA', '&Ecirc;'));
    encodeMap.p4(to('\u042D', '&Ecy;'));
    encodeMap.p4(to('\u0116', '&Edot;'));
    encodeMap.p4(to('\uD835\uDD08', '&Efr;'));
    encodeMap.p4(to('\xC8', '&Egrave'));
    encodeMap.p4(to('\xC8', '&Egrave;'));
    encodeMap.p4(to('\u2208', '&Element;'));
    encodeMap.p4(to('\u0112', '&Emacr;'));
    encodeMap.p4(to('\u25FB', '&EmptySmallSquare;'));
    encodeMap.p4(to('\u25AB', '&EmptyVerySmallSquare;'));
    encodeMap.p4(to('\u0118', '&Eogon;'));
    encodeMap.p4(to('\uD835\uDD3C', '&Eopf;'));
    encodeMap.p4(to('\u0395', '&Epsilon;'));
    encodeMap.p4(to('\u2A75', '&Equal;'));
    encodeMap.p4(to('\u2242', '&EqualTilde;'));
    encodeMap.p4(to('\u21CC', '&Equilibrium;'));
    encodeMap.p4(to('\u2130', '&Escr;'));
    encodeMap.p4(to('\u2A73', '&Esim;'));
    encodeMap.p4(to('\u0397', '&Eta;'));
    encodeMap.p4(to('\xCB', '&Euml'));
    encodeMap.p4(to('\xCB', '&Euml;'));
    encodeMap.p4(to('\u2203', '&Exists;'));
    encodeMap.p4(to('\u2147', '&ExponentialE;'));
    encodeMap.p4(to('\u0424', '&Fcy;'));
    encodeMap.p4(to('\uD835\uDD09', '&Ffr;'));
    encodeMap.p4(to('\u25FC', '&FilledSmallSquare;'));
    encodeMap.p4(to('\u25AA', '&FilledVerySmallSquare;'));
    encodeMap.p4(to('\uD835\uDD3D', '&Fopf;'));
    encodeMap.p4(to('\u2200', '&ForAll;'));
    encodeMap.p4(to('\u2131', '&Fouriertrf;'));
    encodeMap.p4(to('\u2131', '&Fscr;'));
    encodeMap.p4(to('\u0403', '&GJcy;'));
    encodeMap.p4(to('>', '&GT'));
    encodeMap.p4(to('>', '&GT;'));
    encodeMap.p4(to('\u0393', '&Gamma;'));
    encodeMap.p4(to('\u03DC', '&Gammad;'));
    encodeMap.p4(to('\u011E', '&Gbreve;'));
    encodeMap.p4(to('\u0122', '&Gcedil;'));
    encodeMap.p4(to('\u011C', '&Gcirc;'));
    encodeMap.p4(to('\u0413', '&Gcy;'));
    encodeMap.p4(to('\u0120', '&Gdot;'));
    encodeMap.p4(to('\uD835\uDD0A', '&Gfr;'));
    encodeMap.p4(to('\u22D9', '&Gg;'));
    encodeMap.p4(to('\uD835\uDD3E', '&Gopf;'));
    encodeMap.p4(to('\u2265', '&GreaterEqual;'));
    encodeMap.p4(to('\u22DB', '&GreaterEqualLess;'));
    encodeMap.p4(to('\u2267', '&GreaterFullEqual;'));
    encodeMap.p4(to('\u2AA2', '&GreaterGreater;'));
    encodeMap.p4(to('\u2277', '&GreaterLess;'));
    encodeMap.p4(to('\u2A7E', '&GreaterSlantEqual;'));
    encodeMap.p4(to('\u2273', '&GreaterTilde;'));
    encodeMap.p4(to('\uD835\uDCA2', '&Gscr;'));
    encodeMap.p4(to('\u226B', '&Gt;'));
    encodeMap.p4(to('\u042A', '&HARDcy;'));
    encodeMap.p4(to('\u02C7', '&Hacek;'));
    encodeMap.p4(to('^', '&Hat;'));
    encodeMap.p4(to('\u0124', '&Hcirc;'));
    encodeMap.p4(to('\u210C', '&Hfr;'));
    encodeMap.p4(to('\u210B', '&HilbertSpace;'));
    encodeMap.p4(to('\u210D', '&Hopf;'));
    encodeMap.p4(to('\u2500', '&HorizontalLine;'));
    encodeMap.p4(to('\u210B', '&Hscr;'));
    encodeMap.p4(to('\u0126', '&Hstrok;'));
    encodeMap.p4(to('\u224E', '&HumpDownHump;'));
    encodeMap.p4(to('\u224F', '&HumpEqual;'));
    encodeMap.p4(to('\u0415', '&IEcy;'));
    encodeMap.p4(to('\u0132', '&IJlig;'));
    encodeMap.p4(to('\u0401', '&IOcy;'));
    encodeMap.p4(to('\xCD', '&Iacute'));
    encodeMap.p4(to('\xCD', '&Iacute;'));
    encodeMap.p4(to('\xCE', '&Icirc'));
    encodeMap.p4(to('\xCE', '&Icirc;'));
    encodeMap.p4(to('\u0418', '&Icy;'));
    encodeMap.p4(to('\u0130', '&Idot;'));
    encodeMap.p4(to('\u2111', '&Ifr;'));
    encodeMap.p4(to('\xCC', '&Igrave'));
    encodeMap.p4(to('\xCC', '&Igrave;'));
    encodeMap.p4(to('\u2111', '&Im;'));
    encodeMap.p4(to('\u012A', '&Imacr;'));
    encodeMap.p4(to('\u2148', '&ImaginaryI;'));
    encodeMap.p4(to('\u21D2', '&Implies;'));
    encodeMap.p4(to('\u222C', '&Int;'));
    encodeMap.p4(to('\u222B', '&Integral;'));
    encodeMap.p4(to('\u22C2', '&Intersection;'));
    encodeMap.p4(to('\u2063', '&InvisibleComma;'));
    encodeMap.p4(to('\u2062', '&InvisibleTimes;'));
    encodeMap.p4(to('\u012E', '&Iogon;'));
    encodeMap.p4(to('\uD835\uDD40', '&Iopf;'));
    encodeMap.p4(to('\u0399', '&Iota;'));
    encodeMap.p4(to('\u2110', '&Iscr;'));
    encodeMap.p4(to('\u0128', '&Itilde;'));
    encodeMap.p4(to('\u0406', '&Iukcy;'));
    encodeMap.p4(to('\xCF', '&Iuml'));
    encodeMap.p4(to('\xCF', '&Iuml;'));
    encodeMap.p4(to('\u0134', '&Jcirc;'));
    encodeMap.p4(to('\u0419', '&Jcy;'));
    encodeMap.p4(to('\uD835\uDD0D', '&Jfr;'));
    encodeMap.p4(to('\uD835\uDD41', '&Jopf;'));
    encodeMap.p4(to('\uD835\uDCA5', '&Jscr;'));
    encodeMap.p4(to('\u0408', '&Jsercy;'));
    encodeMap.p4(to('\u0404', '&Jukcy;'));
    encodeMap.p4(to('\u0425', '&KHcy;'));
    encodeMap.p4(to('\u040C', '&KJcy;'));
    encodeMap.p4(to('\u039A', '&Kappa;'));
    encodeMap.p4(to('\u0136', '&Kcedil;'));
    encodeMap.p4(to('\u041A', '&Kcy;'));
    encodeMap.p4(to('\uD835\uDD0E', '&Kfr;'));
    encodeMap.p4(to('\uD835\uDD42', '&Kopf;'));
    encodeMap.p4(to('\uD835\uDCA6', '&Kscr;'));
    encodeMap.p4(to('\u0409', '&LJcy;'));
    encodeMap.p4(to('<', '&LT'));
    encodeMap.p4(to('<', '&LT;'));
    encodeMap.p4(to('\u0139', '&Lacute;'));
    encodeMap.p4(to('\u039B', '&Lambda;'));
    encodeMap.p4(to('\u27EA', '&Lang;'));
    encodeMap.p4(to('\u2112', '&Laplacetrf;'));
    encodeMap.p4(to('\u219E', '&Larr;'));
    encodeMap.p4(to('\u013D', '&Lcaron;'));
    encodeMap.p4(to('\u013B', '&Lcedil;'));
    encodeMap.p4(to('\u041B', '&Lcy;'));
    encodeMap.p4(to('\u27E8', '&LeftAngleBracket;'));
    encodeMap.p4(to('\u2190', '&LeftArrow;'));
    encodeMap.p4(to('\u21E4', '&LeftArrowBar;'));
    encodeMap.p4(to('\u21C6', '&LeftArrowRightArrow;'));
    encodeMap.p4(to('\u2308', '&LeftCeiling;'));
    encodeMap.p4(to('\u27E6', '&LeftDoubleBracket;'));
    encodeMap.p4(to('\u2961', '&LeftDownTeeVector;'));
    encodeMap.p4(to('\u21C3', '&LeftDownVector;'));
    encodeMap.p4(to('\u2959', '&LeftDownVectorBar;'));
    encodeMap.p4(to('\u230A', '&LeftFloor;'));
    encodeMap.p4(to('\u2194', '&LeftRightArrow;'));
    encodeMap.p4(to('\u294E', '&LeftRightVector;'));
    encodeMap.p4(to('\u22A3', '&LeftTee;'));
    encodeMap.p4(to('\u21A4', '&LeftTeeArrow;'));
    encodeMap.p4(to('\u295A', '&LeftTeeVector;'));
    encodeMap.p4(to('\u22B2', '&LeftTriangle;'));
    encodeMap.p4(to('\u29CF', '&LeftTriangleBar;'));
    encodeMap.p4(to('\u22B4', '&LeftTriangleEqual;'));
    encodeMap.p4(to('\u2951', '&LeftUpDownVector;'));
    encodeMap.p4(to('\u2960', '&LeftUpTeeVector;'));
    encodeMap.p4(to('\u21BF', '&LeftUpVector;'));
    encodeMap.p4(to('\u2958', '&LeftUpVectorBar;'));
    encodeMap.p4(to('\u21BC', '&LeftVector;'));
    encodeMap.p4(to('\u2952', '&LeftVectorBar;'));
    encodeMap.p4(to('\u21D0', '&Leftarrow;'));
    encodeMap.p4(to('\u21D4', '&Leftrightarrow;'));
    encodeMap.p4(to('\u22DA', '&LessEqualGreater;'));
    encodeMap.p4(to('\u2266', '&LessFullEqual;'));
    encodeMap.p4(to('\u2276', '&LessGreater;'));
    encodeMap.p4(to('\u2AA1', '&LessLess;'));
    encodeMap.p4(to('\u2A7D', '&LessSlantEqual;'));
    encodeMap.p4(to('\u2272', '&LessTilde;'));
    encodeMap.p4(to('\uD835\uDD0F', '&Lfr;'));
    encodeMap.p4(to('\u22D8', '&Ll;'));
    encodeMap.p4(to('\u21DA', '&Lleftarrow;'));
    encodeMap.p4(to('\u013F', '&Lmidot;'));
    encodeMap.p4(to('\u27F5', '&LongLeftArrow;'));
    encodeMap.p4(to('\u27F7', '&LongLeftRightArrow;'));
    encodeMap.p4(to('\u27F6', '&LongRightArrow;'));
    encodeMap.p4(to('\u27F8', '&Longleftarrow;'));
    encodeMap.p4(to('\u27FA', '&Longleftrightarrow;'));
    encodeMap.p4(to('\u27F9', '&Longrightarrow;'));
    encodeMap.p4(to('\uD835\uDD43', '&Lopf;'));
    encodeMap.p4(to('\u2199', '&LowerLeftArrow;'));
    encodeMap.p4(to('\u2198', '&LowerRightArrow;'));
    encodeMap.p4(to('\u2112', '&Lscr;'));
    encodeMap.p4(to('\u21B0', '&Lsh;'));
    encodeMap.p4(to('\u0141', '&Lstrok;'));
    encodeMap.p4(to('\u226A', '&Lt;'));
    encodeMap.p4(to('\u2905', '&Map;'));
    encodeMap.p4(to('\u041C', '&Mcy;'));
    encodeMap.p4(to('\u205F', '&MediumSpace;'));
    encodeMap.p4(to('\u2133', '&Mellintrf;'));
    encodeMap.p4(to('\uD835\uDD10', '&Mfr;'));
    encodeMap.p4(to('\u2213', '&MinusPlus;'));
    encodeMap.p4(to('\uD835\uDD44', '&Mopf;'));
    encodeMap.p4(to('\u2133', '&Mscr;'));
    encodeMap.p4(to('\u039C', '&Mu;'));
    encodeMap.p4(to('\u040A', '&NJcy;'));
    encodeMap.p4(to('\u0143', '&Nacute;'));
    encodeMap.p4(to('\u0147', '&Ncaron;'));
    encodeMap.p4(to('\u0145', '&Ncedil;'));
    encodeMap.p4(to('\u041D', '&Ncy;'));
    encodeMap.p4(to('\u200B', '&NegativeMediumSpace;'));
    encodeMap.p4(to('\u200B', '&NegativeThickSpace;'));
    encodeMap.p4(to('\u200B', '&NegativeThinSpace;'));
    encodeMap.p4(to('\u200B', '&NegativeVeryThinSpace;'));
    encodeMap.p4(to('\u226B', '&NestedGreaterGreater;'));
    encodeMap.p4(to('\u226A', '&NestedLessLess;'));
    encodeMap.p4(to('\n', '&NewLine;'));
    encodeMap.p4(to('\uD835\uDD11', '&Nfr;'));
    encodeMap.p4(to('\u2060', '&NoBreak;'));
    encodeMap.p4(to('\xA0', '&NonBreakingSpace;'));
    encodeMap.p4(to('\u2115', '&Nopf;'));
    encodeMap.p4(to('\u2AEC', '&Not;'));
    encodeMap.p4(to('\u2262', '&NotCongruent;'));
    encodeMap.p4(to('\u226D', '&NotCupCap;'));
    encodeMap.p4(to('\u2226', '&NotDoubleVerticalBar;'));
    encodeMap.p4(to('\u2209', '&NotElement;'));
    encodeMap.p4(to('\u2260', '&NotEqual;'));
    encodeMap.p4(to('\u2242\u0338', '&NotEqualTilde;'));
    encodeMap.p4(to('\u2204', '&NotExists;'));
    encodeMap.p4(to('\u226F', '&NotGreater;'));
    encodeMap.p4(to('\u2271', '&NotGreaterEqual;'));
    encodeMap.p4(to('\u2267\u0338', '&NotGreaterFullEqual;'));
    encodeMap.p4(to('\u226B\u0338', '&NotGreaterGreater;'));
    encodeMap.p4(to('\u2279', '&NotGreaterLess;'));
    encodeMap.p4(to('\u2A7E\u0338', '&NotGreaterSlantEqual;'));
    encodeMap.p4(to('\u2275', '&NotGreaterTilde;'));
    encodeMap.p4(to('\u224E\u0338', '&NotHumpDownHump;'));
    encodeMap.p4(to('\u224F\u0338', '&NotHumpEqual;'));
    encodeMap.p4(to('\u22EA', '&NotLeftTriangle;'));
    encodeMap.p4(to('\u29CF\u0338', '&NotLeftTriangleBar;'));
    encodeMap.p4(to('\u22EC', '&NotLeftTriangleEqual;'));
    encodeMap.p4(to('\u226E', '&NotLess;'));
    encodeMap.p4(to('\u2270', '&NotLessEqual;'));
    encodeMap.p4(to('\u2278', '&NotLessGreater;'));
    encodeMap.p4(to('\u226A\u0338', '&NotLessLess;'));
    encodeMap.p4(to('\u2A7D\u0338', '&NotLessSlantEqual;'));
    encodeMap.p4(to('\u2274', '&NotLessTilde;'));
    encodeMap.p4(to('\u2AA2\u0338', '&NotNestedGreaterGreater;'));
    encodeMap.p4(to('\u2AA1\u0338', '&NotNestedLessLess;'));
    encodeMap.p4(to('\u2280', '&NotPrecedes;'));
    encodeMap.p4(to('\u2AAF\u0338', '&NotPrecedesEqual;'));
    encodeMap.p4(to('\u22E0', '&NotPrecedesSlantEqual;'));
    encodeMap.p4(to('\u220C', '&NotReverseElement;'));
    encodeMap.p4(to('\u22EB', '&NotRightTriangle;'));
    encodeMap.p4(to('\u29D0\u0338', '&NotRightTriangleBar;'));
    encodeMap.p4(to('\u22ED', '&NotRightTriangleEqual;'));
    encodeMap.p4(to('\u228F\u0338', '&NotSquareSubset;'));
    encodeMap.p4(to('\u22E2', '&NotSquareSubsetEqual;'));
    encodeMap.p4(to('\u2290\u0338', '&NotSquareSuperset;'));
    encodeMap.p4(to('\u22E3', '&NotSquareSupersetEqual;'));
    encodeMap.p4(to('\u2282\u20D2', '&NotSubset;'));
    encodeMap.p4(to('\u2288', '&NotSubsetEqual;'));
    encodeMap.p4(to('\u2281', '&NotSucceeds;'));
    encodeMap.p4(to('\u2AB0\u0338', '&NotSucceedsEqual;'));
    encodeMap.p4(to('\u22E1', '&NotSucceedsSlantEqual;'));
    encodeMap.p4(to('\u227F\u0338', '&NotSucceedsTilde;'));
    encodeMap.p4(to('\u2283\u20D2', '&NotSuperset;'));
    encodeMap.p4(to('\u2289', '&NotSupersetEqual;'));
    encodeMap.p4(to('\u2241', '&NotTilde;'));
    encodeMap.p4(to('\u2244', '&NotTildeEqual;'));
    encodeMap.p4(to('\u2247', '&NotTildeFullEqual;'));
    encodeMap.p4(to('\u2249', '&NotTildeTilde;'));
    encodeMap.p4(to('\u2224', '&NotVerticalBar;'));
    encodeMap.p4(to('\uD835\uDCA9', '&Nscr;'));
    encodeMap.p4(to('\xD1', '&Ntilde'));
    encodeMap.p4(to('\xD1', '&Ntilde;'));
    encodeMap.p4(to('\u039D', '&Nu;'));
    encodeMap.p4(to('\u0152', '&OElig;'));
    encodeMap.p4(to('\xD3', '&Oacute'));
    encodeMap.p4(to('\xD3', '&Oacute;'));
    encodeMap.p4(to('\xD4', '&Ocirc'));
    encodeMap.p4(to('\xD4', '&Ocirc;'));
    encodeMap.p4(to('\u041E', '&Ocy;'));
    encodeMap.p4(to('\u0150', '&Odblac;'));
    encodeMap.p4(to('\uD835\uDD12', '&Ofr;'));
    encodeMap.p4(to('\xD2', '&Ograve'));
    encodeMap.p4(to('\xD2', '&Ograve;'));
    encodeMap.p4(to('\u014C', '&Omacr;'));
    encodeMap.p4(to('\u03A9', '&Omega;'));
    encodeMap.p4(to('\u039F', '&Omicron;'));
    encodeMap.p4(to('\uD835\uDD46', '&Oopf;'));
    encodeMap.p4(to('\u201C', '&OpenCurlyDoubleQuote;'));
    encodeMap.p4(to('\u2018', '&OpenCurlyQuote;'));
    encodeMap.p4(to('\u2A54', '&Or;'));
    encodeMap.p4(to('\uD835\uDCAA', '&Oscr;'));
    encodeMap.p4(to('\xD8', '&Oslash'));
    encodeMap.p4(to('\xD8', '&Oslash;'));
    encodeMap.p4(to('\xD5', '&Otilde'));
    encodeMap.p4(to('\xD5', '&Otilde;'));
    encodeMap.p4(to('\u2A37', '&Otimes;'));
    encodeMap.p4(to('\xD6', '&Ouml'));
    encodeMap.p4(to('\xD6', '&Ouml;'));
    encodeMap.p4(to('\u203E', '&OverBar;'));
    encodeMap.p4(to('\u23DE', '&OverBrace;'));
    encodeMap.p4(to('\u23B4', '&OverBracket;'));
    encodeMap.p4(to('\u23DC', '&OverParenthesis;'));
    encodeMap.p4(to('\u2202', '&PartialD;'));
    encodeMap.p4(to('\u041F', '&Pcy;'));
    encodeMap.p4(to('\uD835\uDD13', '&Pfr;'));
    encodeMap.p4(to('\u03A6', '&Phi;'));
    encodeMap.p4(to('\u03A0', '&Pi;'));
    encodeMap.p4(to('\xB1', '&PlusMinus;'));
    encodeMap.p4(to('\u210C', '&Poincareplane;'));
    encodeMap.p4(to('\u2119', '&Popf;'));
    encodeMap.p4(to('\u2ABB', '&Pr;'));
    encodeMap.p4(to('\u227A', '&Precedes;'));
    encodeMap.p4(to('\u2AAF', '&PrecedesEqual;'));
    encodeMap.p4(to('\u227C', '&PrecedesSlantEqual;'));
    encodeMap.p4(to('\u227E', '&PrecedesTilde;'));
    encodeMap.p4(to('\u2033', '&Prime;'));
    encodeMap.p4(to('\u220F', '&Product;'));
    encodeMap.p4(to('\u2237', '&Proportion;'));
    encodeMap.p4(to('\u221D', '&Proportional;'));
    encodeMap.p4(to('\uD835\uDCAB', '&Pscr;'));
    encodeMap.p4(to('\u03A8', '&Psi;'));
    encodeMap.p4(to('"', '&QUOT'));
    encodeMap.p4(to('"', '&QUOT;'));
    encodeMap.p4(to('\uD835\uDD14', '&Qfr;'));
    encodeMap.p4(to('\u211A', '&Qopf;'));
    encodeMap.p4(to('\uD835\uDCAC', '&Qscr;'));
    encodeMap.p4(to('\u2910', '&RBarr;'));
    encodeMap.p4(to('\xAE', '&REG'));
    encodeMap.p4(to('\xAE', '&REG;'));
    encodeMap.p4(to('\u0154', '&Racute;'));
    encodeMap.p4(to('\u27EB', '&Rang;'));
    encodeMap.p4(to('\u21A0', '&Rarr;'));
    encodeMap.p4(to('\u2916', '&Rarrtl;'));
    encodeMap.p4(to('\u0158', '&Rcaron;'));
    encodeMap.p4(to('\u0156', '&Rcedil;'));
    encodeMap.p4(to('\u0420', '&Rcy;'));
    encodeMap.p4(to('\u211C', '&Re;'));
    encodeMap.p4(to('\u220B', '&ReverseElement;'));
    encodeMap.p4(to('\u21CB', '&ReverseEquilibrium;'));
    encodeMap.p4(to('\u296F', '&ReverseUpEquilibrium;'));
    encodeMap.p4(to('\u211C', '&Rfr;'));
    encodeMap.p4(to('\u03A1', '&Rho;'));
    encodeMap.p4(to('\u27E9', '&RightAngleBracket;'));
    encodeMap.p4(to('\u2192', '&RightArrow;'));
    encodeMap.p4(to('\u21E5', '&RightArrowBar;'));
    encodeMap.p4(to('\u21C4', '&RightArrowLeftArrow;'));
    encodeMap.p4(to('\u2309', '&RightCeiling;'));
    encodeMap.p4(to('\u27E7', '&RightDoubleBracket;'));
    encodeMap.p4(to('\u295D', '&RightDownTeeVector;'));
    encodeMap.p4(to('\u21C2', '&RightDownVector;'));
    encodeMap.p4(to('\u2955', '&RightDownVectorBar;'));
    encodeMap.p4(to('\u230B', '&RightFloor;'));
    encodeMap.p4(to('\u22A2', '&RightTee;'));
    encodeMap.p4(to('\u21A6', '&RightTeeArrow;'));
    encodeMap.p4(to('\u295B', '&RightTeeVector;'));
    encodeMap.p4(to('\u22B3', '&RightTriangle;'));
    encodeMap.p4(to('\u29D0', '&RightTriangleBar;'));
    encodeMap.p4(to('\u22B5', '&RightTriangleEqual;'));
    encodeMap.p4(to('\u294F', '&RightUpDownVector;'));
    encodeMap.p4(to('\u295C', '&RightUpTeeVector;'));
    encodeMap.p4(to('\u21BE', '&RightUpVector;'));
    encodeMap.p4(to('\u2954', '&RightUpVectorBar;'));
    encodeMap.p4(to('\u21C0', '&RightVector;'));
    encodeMap.p4(to('\u2953', '&RightVectorBar;'));
    encodeMap.p4(to('\u21D2', '&Rightarrow;'));
    encodeMap.p4(to('\u211D', '&Ropf;'));
    encodeMap.p4(to('\u2970', '&RoundImplies;'));
    encodeMap.p4(to('\u21DB', '&Rrightarrow;'));
    encodeMap.p4(to('\u211B', '&Rscr;'));
    encodeMap.p4(to('\u21B1', '&Rsh;'));
    encodeMap.p4(to('\u29F4', '&RuleDelayed;'));
    encodeMap.p4(to('\u0429', '&SHCHcy;'));
    encodeMap.p4(to('\u0428', '&SHcy;'));
    encodeMap.p4(to('\u042C', '&SOFTcy;'));
    encodeMap.p4(to('\u015A', '&Sacute;'));
    encodeMap.p4(to('\u2ABC', '&Sc;'));
    encodeMap.p4(to('\u0160', '&Scaron;'));
    encodeMap.p4(to('\u015E', '&Scedil;'));
    encodeMap.p4(to('\u015C', '&Scirc;'));
    encodeMap.p4(to('\u0421', '&Scy;'));
    encodeMap.p4(to('\uD835\uDD16', '&Sfr;'));
    encodeMap.p4(to('\u2193', '&ShortDownArrow;'));
    encodeMap.p4(to('\u2190', '&ShortLeftArrow;'));
    encodeMap.p4(to('\u2192', '&ShortRightArrow;'));
    encodeMap.p4(to('\u2191', '&ShortUpArrow;'));
    encodeMap.p4(to('\u03A3', '&Sigma;'));
    encodeMap.p4(to('\u2218', '&SmallCircle;'));
    encodeMap.p4(to('\uD835\uDD4A', '&Sopf;'));
    encodeMap.p4(to('\u221A', '&Sqrt;'));
    encodeMap.p4(to('\u25A1', '&Square;'));
    encodeMap.p4(to('\u2293', '&SquareIntersection;'));
    encodeMap.p4(to('\u228F', '&SquareSubset;'));
    encodeMap.p4(to('\u2291', '&SquareSubsetEqual;'));
    encodeMap.p4(to('\u2290', '&SquareSuperset;'));
    encodeMap.p4(to('\u2292', '&SquareSupersetEqual;'));
    encodeMap.p4(to('\u2294', '&SquareUnion;'));
    encodeMap.p4(to('\uD835\uDCAE', '&Sscr;'));
    encodeMap.p4(to('\u22C6', '&Star;'));
    encodeMap.p4(to('\u22D0', '&Sub;'));
    encodeMap.p4(to('\u22D0', '&Subset;'));
    encodeMap.p4(to('\u2286', '&SubsetEqual;'));
    encodeMap.p4(to('\u227B', '&Succeeds;'));
    encodeMap.p4(to('\u2AB0', '&SucceedsEqual;'));
    encodeMap.p4(to('\u227D', '&SucceedsSlantEqual;'));
    encodeMap.p4(to('\u227F', '&SucceedsTilde;'));
    encodeMap.p4(to('\u220B', '&SuchThat;'));
    encodeMap.p4(to('\u2211', '&Sum;'));
    encodeMap.p4(to('\u22D1', '&Sup;'));
    encodeMap.p4(to('\u2283', '&Superset;'));
    encodeMap.p4(to('\u2287', '&SupersetEqual;'));
    encodeMap.p4(to('\u22D1', '&Supset;'));
    encodeMap.p4(to('\xDE', '&THORN'));
    encodeMap.p4(to('\xDE', '&THORN;'));
    encodeMap.p4(to('\u2122', '&TRADE;'));
    encodeMap.p4(to('\u040B', '&TSHcy;'));
    encodeMap.p4(to('\u0426', '&TScy;'));
    encodeMap.p4(to('\t', '&Tab;'));
    encodeMap.p4(to('\u03A4', '&Tau;'));
    encodeMap.p4(to('\u0164', '&Tcaron;'));
    encodeMap.p4(to('\u0162', '&Tcedil;'));
    encodeMap.p4(to('\u0422', '&Tcy;'));
    encodeMap.p4(to('\uD835\uDD17', '&Tfr;'));
    encodeMap.p4(to('\u2234', '&Therefore;'));
    encodeMap.p4(to('\u0398', '&Theta;'));
    encodeMap.p4(to('\u205F\u200A', '&ThickSpace;'));
    encodeMap.p4(to('\u2009', '&ThinSpace;'));
    encodeMap.p4(to('\u223C', '&Tilde;'));
    encodeMap.p4(to('\u2243', '&TildeEqual;'));
    encodeMap.p4(to('\u2245', '&TildeFullEqual;'));
    encodeMap.p4(to('\u2248', '&TildeTilde;'));
    encodeMap.p4(to('\uD835\uDD4B', '&Topf;'));
    encodeMap.p4(to('\u20DB', '&TripleDot;'));
    encodeMap.p4(to('\uD835\uDCAF', '&Tscr;'));
    encodeMap.p4(to('\u0166', '&Tstrok;'));
    encodeMap.p4(to('\xDA', '&Uacute'));
    encodeMap.p4(to('\xDA', '&Uacute;'));
    encodeMap.p4(to('\u219F', '&Uarr;'));
    encodeMap.p4(to('\u2949', '&Uarrocir;'));
    encodeMap.p4(to('\u040E', '&Ubrcy;'));
    encodeMap.p4(to('\u016C', '&Ubreve;'));
    encodeMap.p4(to('\xDB', '&Ucirc'));
    encodeMap.p4(to('\xDB', '&Ucirc;'));
    encodeMap.p4(to('\u0423', '&Ucy;'));
    encodeMap.p4(to('\u0170', '&Udblac;'));
    encodeMap.p4(to('\uD835\uDD18', '&Ufr;'));
    encodeMap.p4(to('\xD9', '&Ugrave'));
    encodeMap.p4(to('\xD9', '&Ugrave;'));
    encodeMap.p4(to('\u016A', '&Umacr;'));
    encodeMap.p4(to('_', '&UnderBar;'));
    encodeMap.p4(to('\u23DF', '&UnderBrace;'));
    encodeMap.p4(to('\u23B5', '&UnderBracket;'));
    encodeMap.p4(to('\u23DD', '&UnderParenthesis;'));
    encodeMap.p4(to('\u22C3', '&Union;'));
    encodeMap.p4(to('\u228E', '&UnionPlus;'));
    encodeMap.p4(to('\u0172', '&Uogon;'));
    encodeMap.p4(to('\uD835\uDD4C', '&Uopf;'));
    encodeMap.p4(to('\u2191', '&UpArrow;'));
    encodeMap.p4(to('\u2912', '&UpArrowBar;'));
    encodeMap.p4(to('\u21C5', '&UpArrowDownArrow;'));
    encodeMap.p4(to('\u2195', '&UpDownArrow;'));
    encodeMap.p4(to('\u296E', '&UpEquilibrium;'));
    encodeMap.p4(to('\u22A5', '&UpTee;'));
    encodeMap.p4(to('\u21A5', '&UpTeeArrow;'));
    encodeMap.p4(to('\u21D1', '&Uparrow;'));
    encodeMap.p4(to('\u21D5', '&Updownarrow;'));
    encodeMap.p4(to('\u2196', '&UpperLeftArrow;'));
    encodeMap.p4(to('\u2197', '&UpperRightArrow;'));
    encodeMap.p4(to('\u03D2', '&Upsi;'));
    encodeMap.p4(to('\u03A5', '&Upsilon;'));
    encodeMap.p4(to('\u016E', '&Uring;'));
    encodeMap.p4(to('\uD835\uDCB0', '&Uscr;'));
    encodeMap.p4(to('\u0168', '&Utilde;'));
    encodeMap.p4(to('\xDC', '&Uuml'));
    encodeMap.p4(to('\xDC', '&Uuml;'));
    encodeMap.p4(to('\u22AB', '&VDash;'));
    encodeMap.p4(to('\u2AEB', '&Vbar;'));
    encodeMap.p4(to('\u0412', '&Vcy;'));
    encodeMap.p4(to('\u22A9', '&Vdash;'));
    encodeMap.p4(to('\u2AE6', '&Vdashl;'));
    encodeMap.p4(to('\u22C1', '&Vee;'));
    encodeMap.p4(to('\u2016', '&Verbar;'));
    encodeMap.p4(to('\u2016', '&Vert;'));
    encodeMap.p4(to('\u2223', '&VerticalBar;'));
    encodeMap.p4(to('|', '&VerticalLine;'));
    encodeMap.p4(to('\u2758', '&VerticalSeparator;'));
    encodeMap.p4(to('\u2240', '&VerticalTilde;'));
    encodeMap.p4(to('\u200A', '&VeryThinSpace;'));
    encodeMap.p4(to('\uD835\uDD19', '&Vfr;'));
    encodeMap.p4(to('\uD835\uDD4D', '&Vopf;'));
    encodeMap.p4(to('\uD835\uDCB1', '&Vscr;'));
    encodeMap.p4(to('\u22AA', '&Vvdash;'));
    encodeMap.p4(to('\u0174', '&Wcirc;'));
    encodeMap.p4(to('\u22C0', '&Wedge;'));
    encodeMap.p4(to('\uD835\uDD1A', '&Wfr;'));
    encodeMap.p4(to('\uD835\uDD4E', '&Wopf;'));
    encodeMap.p4(to('\uD835\uDCB2', '&Wscr;'));
    encodeMap.p4(to('\uD835\uDD1B', '&Xfr;'));
    encodeMap.p4(to('\u039E', '&Xi;'));
    encodeMap.p4(to('\uD835\uDD4F', '&Xopf;'));
    encodeMap.p4(to('\uD835\uDCB3', '&Xscr;'));
    encodeMap.p4(to('\u042F', '&YAcy;'));
    encodeMap.p4(to('\u0407', '&YIcy;'));
    encodeMap.p4(to('\u042E', '&YUcy;'));
    encodeMap.p4(to('\xDD', '&Yacute'));
    encodeMap.p4(to('\xDD', '&Yacute;'));
    encodeMap.p4(to('\u0176', '&Ycirc;'));
    encodeMap.p4(to('\u042B', '&Ycy;'));
    encodeMap.p4(to('\uD835\uDD1C', '&Yfr;'));
    encodeMap.p4(to('\uD835\uDD50', '&Yopf;'));
    encodeMap.p4(to('\uD835\uDCB4', '&Yscr;'));
    encodeMap.p4(to('\u0178', '&Yuml;'));
    encodeMap.p4(to('\u0416', '&ZHcy;'));
    encodeMap.p4(to('\u0179', '&Zacute;'));
    encodeMap.p4(to('\u017D', '&Zcaron;'));
    encodeMap.p4(to('\u0417', '&Zcy;'));
    encodeMap.p4(to('\u017B', '&Zdot;'));
    encodeMap.p4(to('\u200B', '&ZeroWidthSpace;'));
    encodeMap.p4(to('\u0396', '&Zeta;'));
    encodeMap.p4(to('\u2128', '&Zfr;'));
    encodeMap.p4(to('\u2124', '&Zopf;'));
    encodeMap.p4(to('\uD835\uDCB5', '&Zscr;'));
    encodeMap.p4(to('\xE1', '&aacute'));
    encodeMap.p4(to('\xE1', '&aacute;'));
    encodeMap.p4(to('\u0103', '&abreve;'));
    encodeMap.p4(to('\u223E', '&ac;'));
    encodeMap.p4(to('\u223E\u0333', '&acE;'));
    encodeMap.p4(to('\u223F', '&acd;'));
    encodeMap.p4(to('\xE2', '&acirc'));
    encodeMap.p4(to('\xE2', '&acirc;'));
    encodeMap.p4(to('\xB4', '&acute'));
    encodeMap.p4(to('\xB4', '&acute;'));
    encodeMap.p4(to('\u0430', '&acy;'));
    encodeMap.p4(to('\xE6', '&aelig'));
    encodeMap.p4(to('\xE6', '&aelig;'));
    encodeMap.p4(to('\u2061', '&af;'));
    encodeMap.p4(to('\uD835\uDD1E', '&afr;'));
    encodeMap.p4(to('\xE0', '&agrave'));
    encodeMap.p4(to('\xE0', '&agrave;'));
    encodeMap.p4(to('\u2135', '&alefsym;'));
    encodeMap.p4(to('\u2135', '&aleph;'));
    encodeMap.p4(to('\u03B1', '&alpha;'));
    encodeMap.p4(to('\u0101', '&amacr;'));
    encodeMap.p4(to('\u2A3F', '&amalg;'));
    encodeMap.p4(to('&', '&amp'));
    encodeMap.p4(to('&', '&amp;'));
    encodeMap.p4(to('\u2227', '&and;'));
    encodeMap.p4(to('\u2A55', '&andand;'));
    encodeMap.p4(to('\u2A5C', '&andd;'));
    encodeMap.p4(to('\u2A58', '&andslope;'));
    encodeMap.p4(to('\u2A5A', '&andv;'));
    encodeMap.p4(to('\u2220', '&ang;'));
    encodeMap.p4(to('\u29A4', '&ange;'));
    encodeMap.p4(to('\u2220', '&angle;'));
    encodeMap.p4(to('\u2221', '&angmsd;'));
    encodeMap.p4(to('\u29A8', '&angmsdaa;'));
    encodeMap.p4(to('\u29A9', '&angmsdab;'));
    encodeMap.p4(to('\u29AA', '&angmsdac;'));
    encodeMap.p4(to('\u29AB', '&angmsdad;'));
    encodeMap.p4(to('\u29AC', '&angmsdae;'));
    encodeMap.p4(to('\u29AD', '&angmsdaf;'));
    encodeMap.p4(to('\u29AE', '&angmsdag;'));
    encodeMap.p4(to('\u29AF', '&angmsdah;'));
    encodeMap.p4(to('\u221F', '&angrt;'));
    encodeMap.p4(to('\u22BE', '&angrtvb;'));
    encodeMap.p4(to('\u299D', '&angrtvbd;'));
    encodeMap.p4(to('\u2222', '&angsph;'));
    encodeMap.p4(to('\xC5', '&angst;'));
    encodeMap.p4(to('\u237C', '&angzarr;'));
    encodeMap.p4(to('\u0105', '&aogon;'));
    encodeMap.p4(to('\uD835\uDD52', '&aopf;'));
    encodeMap.p4(to('\u2248', '&ap;'));
    encodeMap.p4(to('\u2A70', '&apE;'));
    encodeMap.p4(to('\u2A6F', '&apacir;'));
    encodeMap.p4(to('\u224A', '&ape;'));
    encodeMap.p4(to('\u224B', '&apid;'));
    encodeMap.p4(to("'", '&apos;'));
    encodeMap.p4(to('\u2248', '&approx;'));
    encodeMap.p4(to('\u224A', '&approxeq;'));
    encodeMap.p4(to('\xE5', '&aring'));
    encodeMap.p4(to('\xE5', '&aring;'));
    encodeMap.p4(to('\uD835\uDCB6', '&ascr;'));
    encodeMap.p4(to('*', '&ast;'));
    encodeMap.p4(to('\u2248', '&asymp;'));
    encodeMap.p4(to('\u224D', '&asympeq;'));
    encodeMap.p4(to('\xE3', '&atilde'));
    encodeMap.p4(to('\xE3', '&atilde;'));
    encodeMap.p4(to('\xE4', '&auml'));
    encodeMap.p4(to('\xE4', '&auml;'));
    encodeMap.p4(to('\u2233', '&awconint;'));
    encodeMap.p4(to('\u2A11', '&awint;'));
    encodeMap.p4(to('\u2AED', '&bNot;'));
    encodeMap.p4(to('\u224C', '&backcong;'));
    encodeMap.p4(to('\u03F6', '&backepsilon;'));
    encodeMap.p4(to('\u2035', '&backprime;'));
    encodeMap.p4(to('\u223D', '&backsim;'));
    encodeMap.p4(to('\u22CD', '&backsimeq;'));
    encodeMap.p4(to('\u22BD', '&barvee;'));
    encodeMap.p4(to('\u2305', '&barwed;'));
    encodeMap.p4(to('\u2305', '&barwedge;'));
    encodeMap.p4(to('\u23B5', '&bbrk;'));
    encodeMap.p4(to('\u23B6', '&bbrktbrk;'));
    encodeMap.p4(to('\u224C', '&bcong;'));
    encodeMap.p4(to('\u0431', '&bcy;'));
    encodeMap.p4(to('\u201E', '&bdquo;'));
    encodeMap.p4(to('\u2235', '&becaus;'));
    encodeMap.p4(to('\u2235', '&because;'));
    encodeMap.p4(to('\u29B0', '&bemptyv;'));
    encodeMap.p4(to('\u03F6', '&bepsi;'));
    encodeMap.p4(to('\u212C', '&bernou;'));
    encodeMap.p4(to('\u03B2', '&beta;'));
    encodeMap.p4(to('\u2136', '&beth;'));
    encodeMap.p4(to('\u226C', '&between;'));
    encodeMap.p4(to('\uD835\uDD1F', '&bfr;'));
    encodeMap.p4(to('\u22C2', '&bigcap;'));
    encodeMap.p4(to('\u25EF', '&bigcirc;'));
    encodeMap.p4(to('\u22C3', '&bigcup;'));
    encodeMap.p4(to('\u2A00', '&bigodot;'));
    encodeMap.p4(to('\u2A01', '&bigoplus;'));
    encodeMap.p4(to('\u2A02', '&bigotimes;'));
    encodeMap.p4(to('\u2A06', '&bigsqcup;'));
    encodeMap.p4(to('\u2605', '&bigstar;'));
    encodeMap.p4(to('\u25BD', '&bigtriangledown;'));
    encodeMap.p4(to('\u25B3', '&bigtriangleup;'));
    encodeMap.p4(to('\u2A04', '&biguplus;'));
    encodeMap.p4(to('\u22C1', '&bigvee;'));
    encodeMap.p4(to('\u22C0', '&bigwedge;'));
    encodeMap.p4(to('\u290D', '&bkarow;'));
    encodeMap.p4(to('\u29EB', '&blacklozenge;'));
    encodeMap.p4(to('\u25AA', '&blacksquare;'));
    encodeMap.p4(to('\u25B4', '&blacktriangle;'));
    encodeMap.p4(to('\u25BE', '&blacktriangledown;'));
    encodeMap.p4(to('\u25C2', '&blacktriangleleft;'));
    encodeMap.p4(to('\u25B8', '&blacktriangleright;'));
    encodeMap.p4(to('\u2423', '&blank;'));
    encodeMap.p4(to('\u2592', '&blk12;'));
    encodeMap.p4(to('\u2591', '&blk14;'));
    encodeMap.p4(to('\u2593', '&blk34;'));
    encodeMap.p4(to('\u2588', '&block;'));
    encodeMap.p4(to('=\u20E5', '&bne;'));
    encodeMap.p4(to('\u2261\u20E5', '&bnequiv;'));
    encodeMap.p4(to('\u2310', '&bnot;'));
    encodeMap.p4(to('\uD835\uDD53', '&bopf;'));
    encodeMap.p4(to('\u22A5', '&bot;'));
    encodeMap.p4(to('\u22A5', '&bottom;'));
    encodeMap.p4(to('\u22C8', '&bowtie;'));
    encodeMap.p4(to('\u2557', '&boxDL;'));
    encodeMap.p4(to('\u2554', '&boxDR;'));
    encodeMap.p4(to('\u2556', '&boxDl;'));
    encodeMap.p4(to('\u2553', '&boxDr;'));
    encodeMap.p4(to('\u2550', '&boxH;'));
    encodeMap.p4(to('\u2566', '&boxHD;'));
    encodeMap.p4(to('\u2569', '&boxHU;'));
    encodeMap.p4(to('\u2564', '&boxHd;'));
    encodeMap.p4(to('\u2567', '&boxHu;'));
    encodeMap.p4(to('\u255D', '&boxUL;'));
    encodeMap.p4(to('\u255A', '&boxUR;'));
    encodeMap.p4(to('\u255C', '&boxUl;'));
    encodeMap.p4(to('\u2559', '&boxUr;'));
    encodeMap.p4(to('\u2551', '&boxV;'));
    encodeMap.p4(to('\u256C', '&boxVH;'));
    encodeMap.p4(to('\u2563', '&boxVL;'));
    encodeMap.p4(to('\u2560', '&boxVR;'));
    encodeMap.p4(to('\u256B', '&boxVh;'));
    encodeMap.p4(to('\u2562', '&boxVl;'));
    encodeMap.p4(to('\u255F', '&boxVr;'));
    encodeMap.p4(to('\u29C9', '&boxbox;'));
    encodeMap.p4(to('\u2555', '&boxdL;'));
    encodeMap.p4(to('\u2552', '&boxdR;'));
    encodeMap.p4(to('\u2510', '&boxdl;'));
    encodeMap.p4(to('\u250C', '&boxdr;'));
    encodeMap.p4(to('\u2500', '&boxh;'));
    encodeMap.p4(to('\u2565', '&boxhD;'));
    encodeMap.p4(to('\u2568', '&boxhU;'));
    encodeMap.p4(to('\u252C', '&boxhd;'));
    encodeMap.p4(to('\u2534', '&boxhu;'));
    encodeMap.p4(to('\u229F', '&boxminus;'));
    encodeMap.p4(to('\u229E', '&boxplus;'));
    encodeMap.p4(to('\u22A0', '&boxtimes;'));
    encodeMap.p4(to('\u255B', '&boxuL;'));
    encodeMap.p4(to('\u2558', '&boxuR;'));
    encodeMap.p4(to('\u2518', '&boxul;'));
    encodeMap.p4(to('\u2514', '&boxur;'));
    encodeMap.p4(to('\u2502', '&boxv;'));
    encodeMap.p4(to('\u256A', '&boxvH;'));
    encodeMap.p4(to('\u2561', '&boxvL;'));
    encodeMap.p4(to('\u255E', '&boxvR;'));
    encodeMap.p4(to('\u253C', '&boxvh;'));
    encodeMap.p4(to('\u2524', '&boxvl;'));
    encodeMap.p4(to('\u251C', '&boxvr;'));
    encodeMap.p4(to('\u2035', '&bprime;'));
    encodeMap.p4(to('\u02D8', '&breve;'));
    encodeMap.p4(to('\xA6', '&brvbar'));
    encodeMap.p4(to('\xA6', '&brvbar;'));
    encodeMap.p4(to('\uD835\uDCB7', '&bscr;'));
    encodeMap.p4(to('\u204F', '&bsemi;'));
    encodeMap.p4(to('\u223D', '&bsim;'));
    encodeMap.p4(to('\u22CD', '&bsime;'));
    encodeMap.p4(to('\\', '&bsol;'));
    encodeMap.p4(to('\u29C5', '&bsolb;'));
    encodeMap.p4(to('\u27C8', '&bsolhsub;'));
    encodeMap.p4(to('\u2022', '&bull;'));
    encodeMap.p4(to('\u2022', '&bullet;'));
    encodeMap.p4(to('\u224E', '&bump;'));
    encodeMap.p4(to('\u2AAE', '&bumpE;'));
    encodeMap.p4(to('\u224F', '&bumpe;'));
    encodeMap.p4(to('\u224F', '&bumpeq;'));
    encodeMap.p4(to('\u0107', '&cacute;'));
    encodeMap.p4(to('\u2229', '&cap;'));
    encodeMap.p4(to('\u2A44', '&capand;'));
    encodeMap.p4(to('\u2A49', '&capbrcup;'));
    encodeMap.p4(to('\u2A4B', '&capcap;'));
    encodeMap.p4(to('\u2A47', '&capcup;'));
    encodeMap.p4(to('\u2A40', '&capdot;'));
    encodeMap.p4(to('\u2229\uFE00', '&caps;'));
    encodeMap.p4(to('\u2041', '&caret;'));
    encodeMap.p4(to('\u02C7', '&caron;'));
    encodeMap.p4(to('\u2A4D', '&ccaps;'));
    encodeMap.p4(to('\u010D', '&ccaron;'));
    encodeMap.p4(to('\xE7', '&ccedil'));
    encodeMap.p4(to('\xE7', '&ccedil;'));
    encodeMap.p4(to('\u0109', '&ccirc;'));
    encodeMap.p4(to('\u2A4C', '&ccups;'));
    encodeMap.p4(to('\u2A50', '&ccupssm;'));
    encodeMap.p4(to('\u010B', '&cdot;'));
    encodeMap.p4(to('\xB8', '&cedil'));
    encodeMap.p4(to('\xB8', '&cedil;'));
    encodeMap.p4(to('\u29B2', '&cemptyv;'));
    encodeMap.p4(to('\xA2', '&cent'));
    encodeMap.p4(to('\xA2', '&cent;'));
    encodeMap.p4(to('\xB7', '&centerdot;'));
    encodeMap.p4(to('\uD835\uDD20', '&cfr;'));
    encodeMap.p4(to('\u0447', '&chcy;'));
    encodeMap.p4(to('\u2713', '&check;'));
    encodeMap.p4(to('\u2713', '&checkmark;'));
    encodeMap.p4(to('\u03C7', '&chi;'));
    encodeMap.p4(to('\u25CB', '&cir;'));
    encodeMap.p4(to('\u29C3', '&cirE;'));
    encodeMap.p4(to('\u02C6', '&circ;'));
    encodeMap.p4(to('\u2257', '&circeq;'));
    encodeMap.p4(to('\u21BA', '&circlearrowleft;'));
    encodeMap.p4(to('\u21BB', '&circlearrowright;'));
    encodeMap.p4(to('\xAE', '&circledR;'));
    encodeMap.p4(to('\u24C8', '&circledS;'));
    encodeMap.p4(to('\u229B', '&circledast;'));
    encodeMap.p4(to('\u229A', '&circledcirc;'));
    encodeMap.p4(to('\u229D', '&circleddash;'));
    encodeMap.p4(to('\u2257', '&cire;'));
    encodeMap.p4(to('\u2A10', '&cirfnint;'));
    encodeMap.p4(to('\u2AEF', '&cirmid;'));
    encodeMap.p4(to('\u29C2', '&cirscir;'));
    encodeMap.p4(to('\u2663', '&clubs;'));
    encodeMap.p4(to('\u2663', '&clubsuit;'));
    encodeMap.p4(to(':', '&colon;'));
    encodeMap.p4(to('\u2254', '&colone;'));
    encodeMap.p4(to('\u2254', '&coloneq;'));
    encodeMap.p4(to(',', '&comma;'));
    encodeMap.p4(to('@', '&commat;'));
    encodeMap.p4(to('\u2201', '&comp;'));
    encodeMap.p4(to('\u2218', '&compfn;'));
    encodeMap.p4(to('\u2201', '&complement;'));
    encodeMap.p4(to('\u2102', '&complexes;'));
    encodeMap.p4(to('\u2245', '&cong;'));
    encodeMap.p4(to('\u2A6D', '&congdot;'));
    encodeMap.p4(to('\u222E', '&conint;'));
    encodeMap.p4(to('\uD835\uDD54', '&copf;'));
    encodeMap.p4(to('\u2210', '&coprod;'));
    encodeMap.p4(to('\xA9', '&copy'));
    encodeMap.p4(to('\xA9', '&copy;'));
    encodeMap.p4(to('\u2117', '&copysr;'));
    encodeMap.p4(to('\u21B5', '&crarr;'));
    encodeMap.p4(to('\u2717', '&cross;'));
    encodeMap.p4(to('\uD835\uDCB8', '&cscr;'));
    encodeMap.p4(to('\u2ACF', '&csub;'));
    encodeMap.p4(to('\u2AD1', '&csube;'));
    encodeMap.p4(to('\u2AD0', '&csup;'));
    encodeMap.p4(to('\u2AD2', '&csupe;'));
    encodeMap.p4(to('\u22EF', '&ctdot;'));
    encodeMap.p4(to('\u2938', '&cudarrl;'));
    encodeMap.p4(to('\u2935', '&cudarrr;'));
    encodeMap.p4(to('\u22DE', '&cuepr;'));
    encodeMap.p4(to('\u22DF', '&cuesc;'));
    encodeMap.p4(to('\u21B6', '&cularr;'));
    encodeMap.p4(to('\u293D', '&cularrp;'));
    encodeMap.p4(to('\u222A', '&cup;'));
    encodeMap.p4(to('\u2A48', '&cupbrcap;'));
    encodeMap.p4(to('\u2A46', '&cupcap;'));
    encodeMap.p4(to('\u2A4A', '&cupcup;'));
    encodeMap.p4(to('\u228D', '&cupdot;'));
    encodeMap.p4(to('\u2A45', '&cupor;'));
    encodeMap.p4(to('\u222A\uFE00', '&cups;'));
    encodeMap.p4(to('\u21B7', '&curarr;'));
    encodeMap.p4(to('\u293C', '&curarrm;'));
    encodeMap.p4(to('\u22DE', '&curlyeqprec;'));
    encodeMap.p4(to('\u22DF', '&curlyeqsucc;'));
    encodeMap.p4(to('\u22CE', '&curlyvee;'));
    encodeMap.p4(to('\u22CF', '&curlywedge;'));
    encodeMap.p4(to('\xA4', '&curren'));
    encodeMap.p4(to('\xA4', '&curren;'));
    encodeMap.p4(to('\u21B6', '&curvearrowleft;'));
    encodeMap.p4(to('\u21B7', '&curvearrowright;'));
    encodeMap.p4(to('\u22CE', '&cuvee;'));
    encodeMap.p4(to('\u22CF', '&cuwed;'));
    encodeMap.p4(to('\u2232', '&cwconint;'));
    encodeMap.p4(to('\u2231', '&cwint;'));
    encodeMap.p4(to('\u232D', '&cylcty;'));
    encodeMap.p4(to('\u21D3', '&dArr;'));
    encodeMap.p4(to('\u2965', '&dHar;'));
    encodeMap.p4(to('\u2020', '&dagger;'));
    encodeMap.p4(to('\u2138', '&daleth;'));
    encodeMap.p4(to('\u2193', '&darr;'));
    encodeMap.p4(to('\u2010', '&dash;'));
    encodeMap.p4(to('\u22A3', '&dashv;'));
    encodeMap.p4(to('\u290F', '&dbkarow;'));
    encodeMap.p4(to('\u02DD', '&dblac;'));
    encodeMap.p4(to('\u010F', '&dcaron;'));
    encodeMap.p4(to('\u0434', '&dcy;'));
    encodeMap.p4(to('\u2146', '&dd;'));
    encodeMap.p4(to('\u2021', '&ddagger;'));
    encodeMap.p4(to('\u21CA', '&ddarr;'));
    encodeMap.p4(to('\u2A77', '&ddotseq;'));
    encodeMap.p4(to('\xB0', '&deg'));
    encodeMap.p4(to('\xB0', '&deg;'));
    encodeMap.p4(to('\u03B4', '&delta;'));
    encodeMap.p4(to('\u29B1', '&demptyv;'));
    encodeMap.p4(to('\u297F', '&dfisht;'));
    encodeMap.p4(to('\uD835\uDD21', '&dfr;'));
    encodeMap.p4(to('\u21C3', '&dharl;'));
    encodeMap.p4(to('\u21C2', '&dharr;'));
    encodeMap.p4(to('\u22C4', '&diam;'));
    encodeMap.p4(to('\u22C4', '&diamond;'));
    encodeMap.p4(to('\u2666', '&diamondsuit;'));
    encodeMap.p4(to('\u2666', '&diams;'));
    encodeMap.p4(to('\xA8', '&die;'));
    encodeMap.p4(to('\u03DD', '&digamma;'));
    encodeMap.p4(to('\u22F2', '&disin;'));
    encodeMap.p4(to('\xF7', '&div;'));
    encodeMap.p4(to('\xF7', '&divide'));
    encodeMap.p4(to('\xF7', '&divide;'));
    encodeMap.p4(to('\u22C7', '&divideontimes;'));
    encodeMap.p4(to('\u22C7', '&divonx;'));
    encodeMap.p4(to('\u0452', '&djcy;'));
    encodeMap.p4(to('\u231E', '&dlcorn;'));
    encodeMap.p4(to('\u230D', '&dlcrop;'));
    encodeMap.p4(to('$', '&dollar;'));
    encodeMap.p4(to('\uD835\uDD55', '&dopf;'));
    encodeMap.p4(to('\u02D9', '&dot;'));
    encodeMap.p4(to('\u2250', '&doteq;'));
    encodeMap.p4(to('\u2251', '&doteqdot;'));
    encodeMap.p4(to('\u2238', '&dotminus;'));
    encodeMap.p4(to('\u2214', '&dotplus;'));
    encodeMap.p4(to('\u22A1', '&dotsquare;'));
    encodeMap.p4(to('\u2306', '&doublebarwedge;'));
    encodeMap.p4(to('\u2193', '&downarrow;'));
    encodeMap.p4(to('\u21CA', '&downdownarrows;'));
    encodeMap.p4(to('\u21C3', '&downharpoonleft;'));
    encodeMap.p4(to('\u21C2', '&downharpoonright;'));
    encodeMap.p4(to('\u2910', '&drbkarow;'));
    encodeMap.p4(to('\u231F', '&drcorn;'));
    encodeMap.p4(to('\u230C', '&drcrop;'));
    encodeMap.p4(to('\uD835\uDCB9', '&dscr;'));
    encodeMap.p4(to('\u0455', '&dscy;'));
    encodeMap.p4(to('\u29F6', '&dsol;'));
    encodeMap.p4(to('\u0111', '&dstrok;'));
    encodeMap.p4(to('\u22F1', '&dtdot;'));
    encodeMap.p4(to('\u25BF', '&dtri;'));
    encodeMap.p4(to('\u25BE', '&dtrif;'));
    encodeMap.p4(to('\u21F5', '&duarr;'));
    encodeMap.p4(to('\u296F', '&duhar;'));
    encodeMap.p4(to('\u29A6', '&dwangle;'));
    encodeMap.p4(to('\u045F', '&dzcy;'));
    encodeMap.p4(to('\u27FF', '&dzigrarr;'));
    encodeMap.p4(to('\u2A77', '&eDDot;'));
    encodeMap.p4(to('\u2251', '&eDot;'));
    encodeMap.p4(to('\xE9', '&eacute'));
    encodeMap.p4(to('\xE9', '&eacute;'));
    encodeMap.p4(to('\u2A6E', '&easter;'));
    encodeMap.p4(to('\u011B', '&ecaron;'));
    encodeMap.p4(to('\u2256', '&ecir;'));
    encodeMap.p4(to('\xEA', '&ecirc'));
    encodeMap.p4(to('\xEA', '&ecirc;'));
    encodeMap.p4(to('\u2255', '&ecolon;'));
    encodeMap.p4(to('\u044D', '&ecy;'));
    encodeMap.p4(to('\u0117', '&edot;'));
    encodeMap.p4(to('\u2147', '&ee;'));
    encodeMap.p4(to('\u2252', '&efDot;'));
    encodeMap.p4(to('\uD835\uDD22', '&efr;'));
    encodeMap.p4(to('\u2A9A', '&eg;'));
    encodeMap.p4(to('\xE8', '&egrave'));
    encodeMap.p4(to('\xE8', '&egrave;'));
    encodeMap.p4(to('\u2A96', '&egs;'));
    encodeMap.p4(to('\u2A98', '&egsdot;'));
    encodeMap.p4(to('\u2A99', '&el;'));
    encodeMap.p4(to('\u23E7', '&elinters;'));
    encodeMap.p4(to('\u2113', '&ell;'));
    encodeMap.p4(to('\u2A95', '&els;'));
    encodeMap.p4(to('\u2A97', '&elsdot;'));
    encodeMap.p4(to('\u0113', '&emacr;'));
    encodeMap.p4(to('\u2205', '&empty;'));
    encodeMap.p4(to('\u2205', '&emptyset;'));
    encodeMap.p4(to('\u2205', '&emptyv;'));
    encodeMap.p4(to('\u2004', '&emsp13;'));
    encodeMap.p4(to('\u2005', '&emsp14;'));
    encodeMap.p4(to('\u2003', '&emsp;'));
    encodeMap.p4(to('\u014B', '&eng;'));
    encodeMap.p4(to('\u2002', '&ensp;'));
    encodeMap.p4(to('\u0119', '&eogon;'));
    encodeMap.p4(to('\uD835\uDD56', '&eopf;'));
    encodeMap.p4(to('\u22D5', '&epar;'));
    encodeMap.p4(to('\u29E3', '&eparsl;'));
    encodeMap.p4(to('\u2A71', '&eplus;'));
    encodeMap.p4(to('\u03B5', '&epsi;'));
    encodeMap.p4(to('\u03B5', '&epsilon;'));
    encodeMap.p4(to('\u03F5', '&epsiv;'));
    encodeMap.p4(to('\u2256', '&eqcirc;'));
    encodeMap.p4(to('\u2255', '&eqcolon;'));
    encodeMap.p4(to('\u2242', '&eqsim;'));
    encodeMap.p4(to('\u2A96', '&eqslantgtr;'));
    encodeMap.p4(to('\u2A95', '&eqslantless;'));
    encodeMap.p4(to('=', '&equals;'));
    encodeMap.p4(to('\u225F', '&equest;'));
    encodeMap.p4(to('\u2261', '&equiv;'));
    encodeMap.p4(to('\u2A78', '&equivDD;'));
    encodeMap.p4(to('\u29E5', '&eqvparsl;'));
    encodeMap.p4(to('\u2253', '&erDot;'));
    encodeMap.p4(to('\u2971', '&erarr;'));
    encodeMap.p4(to('\u212F', '&escr;'));
    encodeMap.p4(to('\u2250', '&esdot;'));
    encodeMap.p4(to('\u2242', '&esim;'));
    encodeMap.p4(to('\u03B7', '&eta;'));
    encodeMap.p4(to('\xF0', '&eth'));
    encodeMap.p4(to('\xF0', '&eth;'));
    encodeMap.p4(to('\xEB', '&euml'));
    encodeMap.p4(to('\xEB', '&euml;'));
    encodeMap.p4(to('\u20AC', '&euro;'));
    encodeMap.p4(to('!', '&excl;'));
    encodeMap.p4(to('\u2203', '&exist;'));
    encodeMap.p4(to('\u2130', '&expectation;'));
    encodeMap.p4(to('\u2147', '&exponentiale;'));
    encodeMap.p4(to('\u2252', '&fallingdotseq;'));
    encodeMap.p4(to('\u0444', '&fcy;'));
    encodeMap.p4(to('\u2640', '&female;'));
    encodeMap.p4(to('\uFB03', '&ffilig;'));
    encodeMap.p4(to('\uFB00', '&fflig;'));
    encodeMap.p4(to('\uFB04', '&ffllig;'));
    encodeMap.p4(to('\uD835\uDD23', '&ffr;'));
    encodeMap.p4(to('\uFB01', '&filig;'));
    encodeMap.p4(to('fj', '&fjlig;'));
    encodeMap.p4(to('\u266D', '&flat;'));
    encodeMap.p4(to('\uFB02', '&fllig;'));
    encodeMap.p4(to('\u25B1', '&fltns;'));
    encodeMap.p4(to('\u0192', '&fnof;'));
    encodeMap.p4(to('\uD835\uDD57', '&fopf;'));
    encodeMap.p4(to('\u2200', '&forall;'));
    encodeMap.p4(to('\u22D4', '&fork;'));
    encodeMap.p4(to('\u2AD9', '&forkv;'));
    encodeMap.p4(to('\u2A0D', '&fpartint;'));
    encodeMap.p4(to('\xBD', '&frac12'));
    encodeMap.p4(to('\xBD', '&frac12;'));
    encodeMap.p4(to('\u2153', '&frac13;'));
    encodeMap.p4(to('\xBC', '&frac14'));
    encodeMap.p4(to('\xBC', '&frac14;'));
    encodeMap.p4(to('\u2155', '&frac15;'));
    encodeMap.p4(to('\u2159', '&frac16;'));
    encodeMap.p4(to('\u215B', '&frac18;'));
    encodeMap.p4(to('\u2154', '&frac23;'));
    encodeMap.p4(to('\u2156', '&frac25;'));
    encodeMap.p4(to('\xBE', '&frac34'));
    encodeMap.p4(to('\xBE', '&frac34;'));
    encodeMap.p4(to('\u2157', '&frac35;'));
    encodeMap.p4(to('\u215C', '&frac38;'));
    encodeMap.p4(to('\u2158', '&frac45;'));
    encodeMap.p4(to('\u215A', '&frac56;'));
    encodeMap.p4(to('\u215D', '&frac58;'));
    encodeMap.p4(to('\u215E', '&frac78;'));
    encodeMap.p4(to('\u2044', '&frasl;'));
    encodeMap.p4(to('\u2322', '&frown;'));
    encodeMap.p4(to('\uD835\uDCBB', '&fscr;'));
    encodeMap.p4(to('\u2267', '&gE;'));
    encodeMap.p4(to('\u2A8C', '&gEl;'));
    encodeMap.p4(to('\u01F5', '&gacute;'));
    encodeMap.p4(to('\u03B3', '&gamma;'));
    encodeMap.p4(to('\u03DD', '&gammad;'));
    encodeMap.p4(to('\u2A86', '&gap;'));
    encodeMap.p4(to('\u011F', '&gbreve;'));
    encodeMap.p4(to('\u011D', '&gcirc;'));
    encodeMap.p4(to('\u0433', '&gcy;'));
    encodeMap.p4(to('\u0121', '&gdot;'));
    encodeMap.p4(to('\u2265', '&ge;'));
    encodeMap.p4(to('\u22DB', '&gel;'));
    encodeMap.p4(to('\u2265', '&geq;'));
    encodeMap.p4(to('\u2267', '&geqq;'));
    encodeMap.p4(to('\u2A7E', '&geqslant;'));
    encodeMap.p4(to('\u2A7E', '&ges;'));
    encodeMap.p4(to('\u2AA9', '&gescc;'));
    encodeMap.p4(to('\u2A80', '&gesdot;'));
    encodeMap.p4(to('\u2A82', '&gesdoto;'));
    encodeMap.p4(to('\u2A84', '&gesdotol;'));
    encodeMap.p4(to('\u22DB\uFE00', '&gesl;'));
    encodeMap.p4(to('\u2A94', '&gesles;'));
    encodeMap.p4(to('\uD835\uDD24', '&gfr;'));
    encodeMap.p4(to('\u226B', '&gg;'));
    encodeMap.p4(to('\u22D9', '&ggg;'));
    encodeMap.p4(to('\u2137', '&gimel;'));
    encodeMap.p4(to('\u0453', '&gjcy;'));
    encodeMap.p4(to('\u2277', '&gl;'));
    encodeMap.p4(to('\u2A92', '&glE;'));
    encodeMap.p4(to('\u2AA5', '&gla;'));
    encodeMap.p4(to('\u2AA4', '&glj;'));
    encodeMap.p4(to('\u2269', '&gnE;'));
    encodeMap.p4(to('\u2A8A', '&gnap;'));
    encodeMap.p4(to('\u2A8A', '&gnapprox;'));
    encodeMap.p4(to('\u2A88', '&gne;'));
    encodeMap.p4(to('\u2A88', '&gneq;'));
    encodeMap.p4(to('\u2269', '&gneqq;'));
    encodeMap.p4(to('\u22E7', '&gnsim;'));
    encodeMap.p4(to('\uD835\uDD58', '&gopf;'));
    encodeMap.p4(to('`', '&grave;'));
    encodeMap.p4(to('\u210A', '&gscr;'));
    encodeMap.p4(to('\u2273', '&gsim;'));
    encodeMap.p4(to('\u2A8E', '&gsime;'));
    encodeMap.p4(to('\u2A90', '&gsiml;'));
    encodeMap.p4(to('>', '&gt'));
    encodeMap.p4(to('>', '&gt;'));
    encodeMap.p4(to('\u2AA7', '&gtcc;'));
    encodeMap.p4(to('\u2A7A', '&gtcir;'));
    encodeMap.p4(to('\u22D7', '&gtdot;'));
    encodeMap.p4(to('\u2995', '&gtlPar;'));
    encodeMap.p4(to('\u2A7C', '&gtquest;'));
    encodeMap.p4(to('\u2A86', '&gtrapprox;'));
    encodeMap.p4(to('\u2978', '&gtrarr;'));
    encodeMap.p4(to('\u22D7', '&gtrdot;'));
    encodeMap.p4(to('\u22DB', '&gtreqless;'));
    encodeMap.p4(to('\u2A8C', '&gtreqqless;'));
    encodeMap.p4(to('\u2277', '&gtrless;'));
    encodeMap.p4(to('\u2273', '&gtrsim;'));
    encodeMap.p4(to('\u2269\uFE00', '&gvertneqq;'));
    encodeMap.p4(to('\u2269\uFE00', '&gvnE;'));
    encodeMap.p4(to('\u21D4', '&hArr;'));
    encodeMap.p4(to('\u200A', '&hairsp;'));
    encodeMap.p4(to('\xBD', '&half;'));
    encodeMap.p4(to('\u210B', '&hamilt;'));
    encodeMap.p4(to('\u044A', '&hardcy;'));
    encodeMap.p4(to('\u2194', '&harr;'));
    encodeMap.p4(to('\u2948', '&harrcir;'));
    encodeMap.p4(to('\u21AD', '&harrw;'));
    encodeMap.p4(to('\u210F', '&hbar;'));
    encodeMap.p4(to('\u0125', '&hcirc;'));
    encodeMap.p4(to('\u2665', '&hearts;'));
    encodeMap.p4(to('\u2665', '&heartsuit;'));
    encodeMap.p4(to('\u2026', '&hellip;'));
    encodeMap.p4(to('\u22B9', '&hercon;'));
    encodeMap.p4(to('\uD835\uDD25', '&hfr;'));
    encodeMap.p4(to('\u2925', '&hksearow;'));
    encodeMap.p4(to('\u2926', '&hkswarow;'));
    encodeMap.p4(to('\u21FF', '&hoarr;'));
    encodeMap.p4(to('\u223B', '&homtht;'));
    encodeMap.p4(to('\u21A9', '&hookleftarrow;'));
    encodeMap.p4(to('\u21AA', '&hookrightarrow;'));
    encodeMap.p4(to('\uD835\uDD59', '&hopf;'));
    encodeMap.p4(to('\u2015', '&horbar;'));
    encodeMap.p4(to('\uD835\uDCBD', '&hscr;'));
    encodeMap.p4(to('\u210F', '&hslash;'));
    encodeMap.p4(to('\u0127', '&hstrok;'));
    encodeMap.p4(to('\u2043', '&hybull;'));
    encodeMap.p4(to('\u2010', '&hyphen;'));
    encodeMap.p4(to('\xED', '&iacute'));
    encodeMap.p4(to('\xED', '&iacute;'));
    encodeMap.p4(to('\u2063', '&ic;'));
    encodeMap.p4(to('\xEE', '&icirc'));
    encodeMap.p4(to('\xEE', '&icirc;'));
    encodeMap.p4(to('\u0438', '&icy;'));
    encodeMap.p4(to('\u0435', '&iecy;'));
    encodeMap.p4(to('\xA1', '&iexcl'));
    encodeMap.p4(to('\xA1', '&iexcl;'));
    encodeMap.p4(to('\u21D4', '&iff;'));
    encodeMap.p4(to('\uD835\uDD26', '&ifr;'));
    encodeMap.p4(to('\xEC', '&igrave'));
    encodeMap.p4(to('\xEC', '&igrave;'));
    encodeMap.p4(to('\u2148', '&ii;'));
    encodeMap.p4(to('\u2A0C', '&iiiint;'));
    encodeMap.p4(to('\u222D', '&iiint;'));
    encodeMap.p4(to('\u29DC', '&iinfin;'));
    encodeMap.p4(to('\u2129', '&iiota;'));
    encodeMap.p4(to('\u0133', '&ijlig;'));
    encodeMap.p4(to('\u012B', '&imacr;'));
    encodeMap.p4(to('\u2111', '&image;'));
    encodeMap.p4(to('\u2110', '&imagline;'));
    encodeMap.p4(to('\u2111', '&imagpart;'));
    encodeMap.p4(to('\u0131', '&imath;'));
    encodeMap.p4(to('\u22B7', '&imof;'));
    encodeMap.p4(to('\u01B5', '&imped;'));
    encodeMap.p4(to('\u2208', '&in;'));
    encodeMap.p4(to('\u2105', '&incare;'));
    encodeMap.p4(to('\u221E', '&infin;'));
    encodeMap.p4(to('\u29DD', '&infintie;'));
    encodeMap.p4(to('\u0131', '&inodot;'));
    encodeMap.p4(to('\u222B', '&int;'));
    encodeMap.p4(to('\u22BA', '&intcal;'));
    encodeMap.p4(to('\u2124', '&integers;'));
    encodeMap.p4(to('\u22BA', '&intercal;'));
    encodeMap.p4(to('\u2A17', '&intlarhk;'));
    encodeMap.p4(to('\u2A3C', '&intprod;'));
    encodeMap.p4(to('\u0451', '&iocy;'));
    encodeMap.p4(to('\u012F', '&iogon;'));
    encodeMap.p4(to('\uD835\uDD5A', '&iopf;'));
    encodeMap.p4(to('\u03B9', '&iota;'));
    encodeMap.p4(to('\u2A3C', '&iprod;'));
    encodeMap.p4(to('\xBF', '&iquest'));
    encodeMap.p4(to('\xBF', '&iquest;'));
    encodeMap.p4(to('\uD835\uDCBE', '&iscr;'));
    encodeMap.p4(to('\u2208', '&isin;'));
    encodeMap.p4(to('\u22F9', '&isinE;'));
    encodeMap.p4(to('\u22F5', '&isindot;'));
    encodeMap.p4(to('\u22F4', '&isins;'));
    encodeMap.p4(to('\u22F3', '&isinsv;'));
    encodeMap.p4(to('\u2208', '&isinv;'));
    encodeMap.p4(to('\u2062', '&it;'));
    encodeMap.p4(to('\u0129', '&itilde;'));
    encodeMap.p4(to('\u0456', '&iukcy;'));
    encodeMap.p4(to('\xEF', '&iuml'));
    encodeMap.p4(to('\xEF', '&iuml;'));
    encodeMap.p4(to('\u0135', '&jcirc;'));
    encodeMap.p4(to('\u0439', '&jcy;'));
    encodeMap.p4(to('\uD835\uDD27', '&jfr;'));
    encodeMap.p4(to('\u0237', '&jmath;'));
    encodeMap.p4(to('\uD835\uDD5B', '&jopf;'));
    encodeMap.p4(to('\uD835\uDCBF', '&jscr;'));
    encodeMap.p4(to('\u0458', '&jsercy;'));
    encodeMap.p4(to('\u0454', '&jukcy;'));
    encodeMap.p4(to('\u03BA', '&kappa;'));
    encodeMap.p4(to('\u03F0', '&kappav;'));
    encodeMap.p4(to('\u0137', '&kcedil;'));
    encodeMap.p4(to('\u043A', '&kcy;'));
    encodeMap.p4(to('\uD835\uDD28', '&kfr;'));
    encodeMap.p4(to('\u0138', '&kgreen;'));
    encodeMap.p4(to('\u0445', '&khcy;'));
    encodeMap.p4(to('\u045C', '&kjcy;'));
    encodeMap.p4(to('\uD835\uDD5C', '&kopf;'));
    encodeMap.p4(to('\uD835\uDCC0', '&kscr;'));
    encodeMap.p4(to('\u21DA', '&lAarr;'));
    encodeMap.p4(to('\u21D0', '&lArr;'));
    encodeMap.p4(to('\u291B', '&lAtail;'));
    encodeMap.p4(to('\u290E', '&lBarr;'));
    encodeMap.p4(to('\u2266', '&lE;'));
    encodeMap.p4(to('\u2A8B', '&lEg;'));
    encodeMap.p4(to('\u2962', '&lHar;'));
    encodeMap.p4(to('\u013A', '&lacute;'));
    encodeMap.p4(to('\u29B4', '&laemptyv;'));
    encodeMap.p4(to('\u2112', '&lagran;'));
    encodeMap.p4(to('\u03BB', '&lambda;'));
    encodeMap.p4(to('\u27E8', '&lang;'));
    encodeMap.p4(to('\u2991', '&langd;'));
    encodeMap.p4(to('\u27E8', '&langle;'));
    encodeMap.p4(to('\u2A85', '&lap;'));
    encodeMap.p4(to('\xAB', '&laquo'));
    encodeMap.p4(to('\xAB', '&laquo;'));
    encodeMap.p4(to('\u2190', '&larr;'));
    encodeMap.p4(to('\u21E4', '&larrb;'));
    encodeMap.p4(to('\u291F', '&larrbfs;'));
    encodeMap.p4(to('\u291D', '&larrfs;'));
    encodeMap.p4(to('\u21A9', '&larrhk;'));
    encodeMap.p4(to('\u21AB', '&larrlp;'));
    encodeMap.p4(to('\u2939', '&larrpl;'));
    encodeMap.p4(to('\u2973', '&larrsim;'));
    encodeMap.p4(to('\u21A2', '&larrtl;'));
    encodeMap.p4(to('\u2AAB', '&lat;'));
    encodeMap.p4(to('\u2919', '&latail;'));
    encodeMap.p4(to('\u2AAD', '&late;'));
    encodeMap.p4(to('\u2AAD\uFE00', '&lates;'));
    encodeMap.p4(to('\u290C', '&lbarr;'));
    encodeMap.p4(to('\u2772', '&lbbrk;'));
    encodeMap.p4(to('{', '&lbrace;'));
    encodeMap.p4(to('[', '&lbrack;'));
    encodeMap.p4(to('\u298B', '&lbrke;'));
    encodeMap.p4(to('\u298F', '&lbrksld;'));
    encodeMap.p4(to('\u298D', '&lbrkslu;'));
    encodeMap.p4(to('\u013E', '&lcaron;'));
    encodeMap.p4(to('\u013C', '&lcedil;'));
    encodeMap.p4(to('\u2308', '&lceil;'));
    encodeMap.p4(to('{', '&lcub;'));
    encodeMap.p4(to('\u043B', '&lcy;'));
    encodeMap.p4(to('\u2936', '&ldca;'));
    encodeMap.p4(to('\u201C', '&ldquo;'));
    encodeMap.p4(to('\u201E', '&ldquor;'));
    encodeMap.p4(to('\u2967', '&ldrdhar;'));
    encodeMap.p4(to('\u294B', '&ldrushar;'));
    encodeMap.p4(to('\u21B2', '&ldsh;'));
    encodeMap.p4(to('\u2264', '&le;'));
    encodeMap.p4(to('\u2190', '&leftarrow;'));
    encodeMap.p4(to('\u21A2', '&leftarrowtail;'));
    encodeMap.p4(to('\u21BD', '&leftharpoondown;'));
    encodeMap.p4(to('\u21BC', '&leftharpoonup;'));
    encodeMap.p4(to('\u21C7', '&leftleftarrows;'));
    encodeMap.p4(to('\u2194', '&leftrightarrow;'));
    encodeMap.p4(to('\u21C6', '&leftrightarrows;'));
    encodeMap.p4(to('\u21CB', '&leftrightharpoons;'));
    encodeMap.p4(to('\u21AD', '&leftrightsquigarrow;'));
    encodeMap.p4(to('\u22CB', '&leftthreetimes;'));
    encodeMap.p4(to('\u22DA', '&leg;'));
    encodeMap.p4(to('\u2264', '&leq;'));
    encodeMap.p4(to('\u2266', '&leqq;'));
    encodeMap.p4(to('\u2A7D', '&leqslant;'));
    encodeMap.p4(to('\u2A7D', '&les;'));
    encodeMap.p4(to('\u2AA8', '&lescc;'));
    encodeMap.p4(to('\u2A7F', '&lesdot;'));
    encodeMap.p4(to('\u2A81', '&lesdoto;'));
    encodeMap.p4(to('\u2A83', '&lesdotor;'));
    encodeMap.p4(to('\u22DA\uFE00', '&lesg;'));
    encodeMap.p4(to('\u2A93', '&lesges;'));
    encodeMap.p4(to('\u2A85', '&lessapprox;'));
    encodeMap.p4(to('\u22D6', '&lessdot;'));
    encodeMap.p4(to('\u22DA', '&lesseqgtr;'));
    encodeMap.p4(to('\u2A8B', '&lesseqqgtr;'));
    encodeMap.p4(to('\u2276', '&lessgtr;'));
    encodeMap.p4(to('\u2272', '&lesssim;'));
    encodeMap.p4(to('\u297C', '&lfisht;'));
    encodeMap.p4(to('\u230A', '&lfloor;'));
    encodeMap.p4(to('\uD835\uDD29', '&lfr;'));
    encodeMap.p4(to('\u2276', '&lg;'));
    encodeMap.p4(to('\u2A91', '&lgE;'));
    encodeMap.p4(to('\u21BD', '&lhard;'));
    encodeMap.p4(to('\u21BC', '&lharu;'));
    encodeMap.p4(to('\u296A', '&lharul;'));
    encodeMap.p4(to('\u2584', '&lhblk;'));
    encodeMap.p4(to('\u0459', '&ljcy;'));
    encodeMap.p4(to('\u226A', '&ll;'));
    encodeMap.p4(to('\u21C7', '&llarr;'));
    encodeMap.p4(to('\u231E', '&llcorner;'));
    encodeMap.p4(to('\u296B', '&llhard;'));
    encodeMap.p4(to('\u25FA', '&lltri;'));
    encodeMap.p4(to('\u0140', '&lmidot;'));
    encodeMap.p4(to('\u23B0', '&lmoust;'));
    encodeMap.p4(to('\u23B0', '&lmoustache;'));
    encodeMap.p4(to('\u2268', '&lnE;'));
    encodeMap.p4(to('\u2A89', '&lnap;'));
    encodeMap.p4(to('\u2A89', '&lnapprox;'));
    encodeMap.p4(to('\u2A87', '&lne;'));
    encodeMap.p4(to('\u2A87', '&lneq;'));
    encodeMap.p4(to('\u2268', '&lneqq;'));
    encodeMap.p4(to('\u22E6', '&lnsim;'));
    encodeMap.p4(to('\u27EC', '&loang;'));
    encodeMap.p4(to('\u21FD', '&loarr;'));
    encodeMap.p4(to('\u27E6', '&lobrk;'));
    encodeMap.p4(to('\u27F5', '&longleftarrow;'));
    encodeMap.p4(to('\u27F7', '&longleftrightarrow;'));
    encodeMap.p4(to('\u27FC', '&longmapsto;'));
    encodeMap.p4(to('\u27F6', '&longrightarrow;'));
    encodeMap.p4(to('\u21AB', '&looparrowleft;'));
    encodeMap.p4(to('\u21AC', '&looparrowright;'));
    encodeMap.p4(to('\u2985', '&lopar;'));
    encodeMap.p4(to('\uD835\uDD5D', '&lopf;'));
    encodeMap.p4(to('\u2A2D', '&loplus;'));
    encodeMap.p4(to('\u2A34', '&lotimes;'));
    encodeMap.p4(to('\u2217', '&lowast;'));
    encodeMap.p4(to('_', '&lowbar;'));
    encodeMap.p4(to('\u25CA', '&loz;'));
    encodeMap.p4(to('\u25CA', '&lozenge;'));
    encodeMap.p4(to('\u29EB', '&lozf;'));
    encodeMap.p4(to('(', '&lpar;'));
    encodeMap.p4(to('\u2993', '&lparlt;'));
    encodeMap.p4(to('\u21C6', '&lrarr;'));
    encodeMap.p4(to('\u231F', '&lrcorner;'));
    encodeMap.p4(to('\u21CB', '&lrhar;'));
    encodeMap.p4(to('\u296D', '&lrhard;'));
    encodeMap.p4(to('\u200E', '&lrm;'));
    encodeMap.p4(to('\u22BF', '&lrtri;'));
    encodeMap.p4(to('\u2039', '&lsaquo;'));
    encodeMap.p4(to('\uD835\uDCC1', '&lscr;'));
    encodeMap.p4(to('\u21B0', '&lsh;'));
    encodeMap.p4(to('\u2272', '&lsim;'));
    encodeMap.p4(to('\u2A8D', '&lsime;'));
    encodeMap.p4(to('\u2A8F', '&lsimg;'));
    encodeMap.p4(to('[', '&lsqb;'));
    encodeMap.p4(to('\u2018', '&lsquo;'));
    encodeMap.p4(to('\u201A', '&lsquor;'));
    encodeMap.p4(to('\u0142', '&lstrok;'));
    encodeMap.p4(to('<', '&lt'));
    encodeMap.p4(to('<', '&lt;'));
    encodeMap.p4(to('\u2AA6', '&ltcc;'));
    encodeMap.p4(to('\u2A79', '&ltcir;'));
    encodeMap.p4(to('\u22D6', '&ltdot;'));
    encodeMap.p4(to('\u22CB', '&lthree;'));
    encodeMap.p4(to('\u22C9', '&ltimes;'));
    encodeMap.p4(to('\u2976', '&ltlarr;'));
    encodeMap.p4(to('\u2A7B', '&ltquest;'));
    encodeMap.p4(to('\u2996', '&ltrPar;'));
    encodeMap.p4(to('\u25C3', '&ltri;'));
    encodeMap.p4(to('\u22B4', '&ltrie;'));
    encodeMap.p4(to('\u25C2', '&ltrif;'));
    encodeMap.p4(to('\u294A', '&lurdshar;'));
    encodeMap.p4(to('\u2966', '&luruhar;'));
    encodeMap.p4(to('\u2268\uFE00', '&lvertneqq;'));
    encodeMap.p4(to('\u2268\uFE00', '&lvnE;'));
    encodeMap.p4(to('\u223A', '&mDDot;'));
    encodeMap.p4(to('\xAF', '&macr'));
    encodeMap.p4(to('\xAF', '&macr;'));
    encodeMap.p4(to('\u2642', '&male;'));
    encodeMap.p4(to('\u2720', '&malt;'));
    encodeMap.p4(to('\u2720', '&maltese;'));
    encodeMap.p4(to('\u21A6', '&map;'));
    encodeMap.p4(to('\u21A6', '&mapsto;'));
    encodeMap.p4(to('\u21A7', '&mapstodown;'));
    encodeMap.p4(to('\u21A4', '&mapstoleft;'));
    encodeMap.p4(to('\u21A5', '&mapstoup;'));
    encodeMap.p4(to('\u25AE', '&marker;'));
    encodeMap.p4(to('\u2A29', '&mcomma;'));
    encodeMap.p4(to('\u043C', '&mcy;'));
    encodeMap.p4(to('\u2014', '&mdash;'));
    encodeMap.p4(to('\u2221', '&measuredangle;'));
    encodeMap.p4(to('\uD835\uDD2A', '&mfr;'));
    encodeMap.p4(to('\u2127', '&mho;'));
    encodeMap.p4(to('\xB5', '&micro'));
    encodeMap.p4(to('\xB5', '&micro;'));
    encodeMap.p4(to('\u2223', '&mid;'));
    encodeMap.p4(to('*', '&midast;'));
    encodeMap.p4(to('\u2AF0', '&midcir;'));
    encodeMap.p4(to('\xB7', '&middot'));
    encodeMap.p4(to('\xB7', '&middot;'));
    encodeMap.p4(to('\u2212', '&minus;'));
    encodeMap.p4(to('\u229F', '&minusb;'));
    encodeMap.p4(to('\u2238', '&minusd;'));
    encodeMap.p4(to('\u2A2A', '&minusdu;'));
    encodeMap.p4(to('\u2ADB', '&mlcp;'));
    encodeMap.p4(to('\u2026', '&mldr;'));
    encodeMap.p4(to('\u2213', '&mnplus;'));
    encodeMap.p4(to('\u22A7', '&models;'));
    encodeMap.p4(to('\uD835\uDD5E', '&mopf;'));
    encodeMap.p4(to('\u2213', '&mp;'));
    encodeMap.p4(to('\uD835\uDCC2', '&mscr;'));
    encodeMap.p4(to('\u223E', '&mstpos;'));
    encodeMap.p4(to('\u03BC', '&mu;'));
    encodeMap.p4(to('\u22B8', '&multimap;'));
    encodeMap.p4(to('\u22B8', '&mumap;'));
    encodeMap.p4(to('\u22D9\u0338', '&nGg;'));
    encodeMap.p4(to('\u226B\u20D2', '&nGt;'));
    encodeMap.p4(to('\u226B\u0338', '&nGtv;'));
    encodeMap.p4(to('\u21CD', '&nLeftarrow;'));
    encodeMap.p4(to('\u21CE', '&nLeftrightarrow;'));
    encodeMap.p4(to('\u22D8\u0338', '&nLl;'));
    encodeMap.p4(to('\u226A\u20D2', '&nLt;'));
    encodeMap.p4(to('\u226A\u0338', '&nLtv;'));
    encodeMap.p4(to('\u21CF', '&nRightarrow;'));
    encodeMap.p4(to('\u22AF', '&nVDash;'));
    encodeMap.p4(to('\u22AE', '&nVdash;'));
    encodeMap.p4(to('\u2207', '&nabla;'));
    encodeMap.p4(to('\u0144', '&nacute;'));
    encodeMap.p4(to('\u2220\u20D2', '&nang;'));
    encodeMap.p4(to('\u2249', '&nap;'));
    encodeMap.p4(to('\u2A70\u0338', '&napE;'));
    encodeMap.p4(to('\u224B\u0338', '&napid;'));
    encodeMap.p4(to('\u0149', '&napos;'));
    encodeMap.p4(to('\u2249', '&napprox;'));
    encodeMap.p4(to('\u266E', '&natur;'));
    encodeMap.p4(to('\u266E', '&natural;'));
    encodeMap.p4(to('\u2115', '&naturals;'));
    encodeMap.p4(to('\xA0', '&nbsp'));
    encodeMap.p4(to('\xA0', '&nbsp;'));
    encodeMap.p4(to('\u224E\u0338', '&nbump;'));
    encodeMap.p4(to('\u224F\u0338', '&nbumpe;'));
    encodeMap.p4(to('\u2A43', '&ncap;'));
    encodeMap.p4(to('\u0148', '&ncaron;'));
    encodeMap.p4(to('\u0146', '&ncedil;'));
    encodeMap.p4(to('\u2247', '&ncong;'));
    encodeMap.p4(to('\u2A6D\u0338', '&ncongdot;'));
    encodeMap.p4(to('\u2A42', '&ncup;'));
    encodeMap.p4(to('\u043D', '&ncy;'));
    encodeMap.p4(to('\u2013', '&ndash;'));
    encodeMap.p4(to('\u2260', '&ne;'));
    encodeMap.p4(to('\u21D7', '&neArr;'));
    encodeMap.p4(to('\u2924', '&nearhk;'));
    encodeMap.p4(to('\u2197', '&nearr;'));
    encodeMap.p4(to('\u2197', '&nearrow;'));
    encodeMap.p4(to('\u2250\u0338', '&nedot;'));
    encodeMap.p4(to('\u2262', '&nequiv;'));
    encodeMap.p4(to('\u2928', '&nesear;'));
    encodeMap.p4(to('\u2242\u0338', '&nesim;'));
    encodeMap.p4(to('\u2204', '&nexist;'));
    encodeMap.p4(to('\u2204', '&nexists;'));
    encodeMap.p4(to('\uD835\uDD2B', '&nfr;'));
    encodeMap.p4(to('\u2267\u0338', '&ngE;'));
    encodeMap.p4(to('\u2271', '&nge;'));
    encodeMap.p4(to('\u2271', '&ngeq;'));
    encodeMap.p4(to('\u2267\u0338', '&ngeqq;'));
    encodeMap.p4(to('\u2A7E\u0338', '&ngeqslant;'));
    encodeMap.p4(to('\u2A7E\u0338', '&nges;'));
    encodeMap.p4(to('\u2275', '&ngsim;'));
    encodeMap.p4(to('\u226F', '&ngt;'));
    encodeMap.p4(to('\u226F', '&ngtr;'));
    encodeMap.p4(to('\u21CE', '&nhArr;'));
    encodeMap.p4(to('\u21AE', '&nharr;'));
    encodeMap.p4(to('\u2AF2', '&nhpar;'));
    encodeMap.p4(to('\u220B', '&ni;'));
    encodeMap.p4(to('\u22FC', '&nis;'));
    encodeMap.p4(to('\u22FA', '&nisd;'));
    encodeMap.p4(to('\u220B', '&niv;'));
    encodeMap.p4(to('\u045A', '&njcy;'));
    encodeMap.p4(to('\u21CD', '&nlArr;'));
    encodeMap.p4(to('\u2266\u0338', '&nlE;'));
    encodeMap.p4(to('\u219A', '&nlarr;'));
    encodeMap.p4(to('\u2025', '&nldr;'));
    encodeMap.p4(to('\u2270', '&nle;'));
    encodeMap.p4(to('\u219A', '&nleftarrow;'));
    encodeMap.p4(to('\u21AE', '&nleftrightarrow;'));
    encodeMap.p4(to('\u2270', '&nleq;'));
    encodeMap.p4(to('\u2266\u0338', '&nleqq;'));
    encodeMap.p4(to('\u2A7D\u0338', '&nleqslant;'));
    encodeMap.p4(to('\u2A7D\u0338', '&nles;'));
    encodeMap.p4(to('\u226E', '&nless;'));
    encodeMap.p4(to('\u2274', '&nlsim;'));
    encodeMap.p4(to('\u226E', '&nlt;'));
    encodeMap.p4(to('\u22EA', '&nltri;'));
    encodeMap.p4(to('\u22EC', '&nltrie;'));
    encodeMap.p4(to('\u2224', '&nmid;'));
    encodeMap.p4(to('\uD835\uDD5F', '&nopf;'));
    encodeMap.p4(to('\xAC', '&not'));
    encodeMap.p4(to('\xAC', '&not;'));
    encodeMap.p4(to('\u2209', '&notin;'));
    encodeMap.p4(to('\u22F9\u0338', '&notinE;'));
    encodeMap.p4(to('\u22F5\u0338', '&notindot;'));
    encodeMap.p4(to('\u2209', '&notinva;'));
    encodeMap.p4(to('\u22F7', '&notinvb;'));
    encodeMap.p4(to('\u22F6', '&notinvc;'));
    encodeMap.p4(to('\u220C', '&notni;'));
    encodeMap.p4(to('\u220C', '&notniva;'));
    encodeMap.p4(to('\u22FE', '&notnivb;'));
    encodeMap.p4(to('\u22FD', '&notnivc;'));
    encodeMap.p4(to('\u2226', '&npar;'));
    encodeMap.p4(to('\u2226', '&nparallel;'));
    encodeMap.p4(to('\u2AFD\u20E5', '&nparsl;'));
    encodeMap.p4(to('\u2202\u0338', '&npart;'));
    encodeMap.p4(to('\u2A14', '&npolint;'));
    encodeMap.p4(to('\u2280', '&npr;'));
    encodeMap.p4(to('\u22E0', '&nprcue;'));
    encodeMap.p4(to('\u2AAF\u0338', '&npre;'));
    encodeMap.p4(to('\u2280', '&nprec;'));
    encodeMap.p4(to('\u2AAF\u0338', '&npreceq;'));
    encodeMap.p4(to('\u21CF', '&nrArr;'));
    encodeMap.p4(to('\u219B', '&nrarr;'));
    encodeMap.p4(to('\u2933\u0338', '&nrarrc;'));
    encodeMap.p4(to('\u219D\u0338', '&nrarrw;'));
    encodeMap.p4(to('\u219B', '&nrightarrow;'));
    encodeMap.p4(to('\u22EB', '&nrtri;'));
    encodeMap.p4(to('\u22ED', '&nrtrie;'));
    encodeMap.p4(to('\u2281', '&nsc;'));
    encodeMap.p4(to('\u22E1', '&nsccue;'));
    encodeMap.p4(to('\u2AB0\u0338', '&nsce;'));
    encodeMap.p4(to('\uD835\uDCC3', '&nscr;'));
    encodeMap.p4(to('\u2224', '&nshortmid;'));
    encodeMap.p4(to('\u2226', '&nshortparallel;'));
    encodeMap.p4(to('\u2241', '&nsim;'));
    encodeMap.p4(to('\u2244', '&nsime;'));
    encodeMap.p4(to('\u2244', '&nsimeq;'));
    encodeMap.p4(to('\u2224', '&nsmid;'));
    encodeMap.p4(to('\u2226', '&nspar;'));
    encodeMap.p4(to('\u22E2', '&nsqsube;'));
    encodeMap.p4(to('\u22E3', '&nsqsupe;'));
    encodeMap.p4(to('\u2284', '&nsub;'));
    encodeMap.p4(to('\u2AC5\u0338', '&nsubE;'));
    encodeMap.p4(to('\u2288', '&nsube;'));
    encodeMap.p4(to('\u2282\u20D2', '&nsubset;'));
    encodeMap.p4(to('\u2288', '&nsubseteq;'));
    encodeMap.p4(to('\u2AC5\u0338', '&nsubseteqq;'));
    encodeMap.p4(to('\u2281', '&nsucc;'));
    encodeMap.p4(to('\u2AB0\u0338', '&nsucceq;'));
    encodeMap.p4(to('\u2285', '&nsup;'));
    encodeMap.p4(to('\u2AC6\u0338', '&nsupE;'));
    encodeMap.p4(to('\u2289', '&nsupe;'));
    encodeMap.p4(to('\u2283\u20D2', '&nsupset;'));
    encodeMap.p4(to('\u2289', '&nsupseteq;'));
    encodeMap.p4(to('\u2AC6\u0338', '&nsupseteqq;'));
    encodeMap.p4(to('\u2279', '&ntgl;'));
    encodeMap.p4(to('\xF1', '&ntilde'));
    encodeMap.p4(to('\xF1', '&ntilde;'));
    encodeMap.p4(to('\u2278', '&ntlg;'));
    encodeMap.p4(to('\u22EA', '&ntriangleleft;'));
    encodeMap.p4(to('\u22EC', '&ntrianglelefteq;'));
    encodeMap.p4(to('\u22EB', '&ntriangleright;'));
    encodeMap.p4(to('\u22ED', '&ntrianglerighteq;'));
    encodeMap.p4(to('\u03BD', '&nu;'));
    encodeMap.p4(to('#', '&num;'));
    encodeMap.p4(to('\u2116', '&numero;'));
    encodeMap.p4(to('\u2007', '&numsp;'));
    encodeMap.p4(to('\u22AD', '&nvDash;'));
    encodeMap.p4(to('\u2904', '&nvHarr;'));
    encodeMap.p4(to('\u224D\u20D2', '&nvap;'));
    encodeMap.p4(to('\u22AC', '&nvdash;'));
    encodeMap.p4(to('\u2265\u20D2', '&nvge;'));
    encodeMap.p4(to('>\u20D2', '&nvgt;'));
    encodeMap.p4(to('\u29DE', '&nvinfin;'));
    encodeMap.p4(to('\u2902', '&nvlArr;'));
    encodeMap.p4(to('\u2264\u20D2', '&nvle;'));
    encodeMap.p4(to('<\u20D2', '&nvlt;'));
    encodeMap.p4(to('\u22B4\u20D2', '&nvltrie;'));
    encodeMap.p4(to('\u2903', '&nvrArr;'));
    encodeMap.p4(to('\u22B5\u20D2', '&nvrtrie;'));
    encodeMap.p4(to('\u223C\u20D2', '&nvsim;'));
    encodeMap.p4(to('\u21D6', '&nwArr;'));
    encodeMap.p4(to('\u2923', '&nwarhk;'));
    encodeMap.p4(to('\u2196', '&nwarr;'));
    encodeMap.p4(to('\u2196', '&nwarrow;'));
    encodeMap.p4(to('\u2927', '&nwnear;'));
    encodeMap.p4(to('\u24C8', '&oS;'));
    encodeMap.p4(to('\xF3', '&oacute'));
    encodeMap.p4(to('\xF3', '&oacute;'));
    encodeMap.p4(to('\u229B', '&oast;'));
    encodeMap.p4(to('\u229A', '&ocir;'));
    encodeMap.p4(to('\xF4', '&ocirc'));
    encodeMap.p4(to('\xF4', '&ocirc;'));
    encodeMap.p4(to('\u043E', '&ocy;'));
    encodeMap.p4(to('\u229D', '&odash;'));
    encodeMap.p4(to('\u0151', '&odblac;'));
    encodeMap.p4(to('\u2A38', '&odiv;'));
    encodeMap.p4(to('\u2299', '&odot;'));
    encodeMap.p4(to('\u29BC', '&odsold;'));
    encodeMap.p4(to('\u0153', '&oelig;'));
    encodeMap.p4(to('\u29BF', '&ofcir;'));
    encodeMap.p4(to('\uD835\uDD2C', '&ofr;'));
    encodeMap.p4(to('\u02DB', '&ogon;'));
    encodeMap.p4(to('\xF2', '&ograve'));
    encodeMap.p4(to('\xF2', '&ograve;'));
    encodeMap.p4(to('\u29C1', '&ogt;'));
    encodeMap.p4(to('\u29B5', '&ohbar;'));
    encodeMap.p4(to('\u03A9', '&ohm;'));
    encodeMap.p4(to('\u222E', '&oint;'));
    encodeMap.p4(to('\u21BA', '&olarr;'));
    encodeMap.p4(to('\u29BE', '&olcir;'));
    encodeMap.p4(to('\u29BB', '&olcross;'));
    encodeMap.p4(to('\u203E', '&oline;'));
    encodeMap.p4(to('\u29C0', '&olt;'));
    encodeMap.p4(to('\u014D', '&omacr;'));
    encodeMap.p4(to('\u03C9', '&omega;'));
    encodeMap.p4(to('\u03BF', '&omicron;'));
    encodeMap.p4(to('\u29B6', '&omid;'));
    encodeMap.p4(to('\u2296', '&ominus;'));
    encodeMap.p4(to('\uD835\uDD60', '&oopf;'));
    encodeMap.p4(to('\u29B7', '&opar;'));
    encodeMap.p4(to('\u29B9', '&operp;'));
    encodeMap.p4(to('\u2295', '&oplus;'));
    encodeMap.p4(to('\u2228', '&or;'));
    encodeMap.p4(to('\u21BB', '&orarr;'));
    encodeMap.p4(to('\u2A5D', '&ord;'));
    encodeMap.p4(to('\u2134', '&order;'));
    encodeMap.p4(to('\u2134', '&orderof;'));
    encodeMap.p4(to('\xAA', '&ordf'));
    encodeMap.p4(to('\xAA', '&ordf;'));
    encodeMap.p4(to('\xBA', '&ordm'));
    encodeMap.p4(to('\xBA', '&ordm;'));
    encodeMap.p4(to('\u22B6', '&origof;'));
    encodeMap.p4(to('\u2A56', '&oror;'));
    encodeMap.p4(to('\u2A57', '&orslope;'));
    encodeMap.p4(to('\u2A5B', '&orv;'));
    encodeMap.p4(to('\u2134', '&oscr;'));
    encodeMap.p4(to('\xF8', '&oslash'));
    encodeMap.p4(to('\xF8', '&oslash;'));
    encodeMap.p4(to('\u2298', '&osol;'));
    encodeMap.p4(to('\xF5', '&otilde'));
    encodeMap.p4(to('\xF5', '&otilde;'));
    encodeMap.p4(to('\u2297', '&otimes;'));
    encodeMap.p4(to('\u2A36', '&otimesas;'));
    encodeMap.p4(to('\xF6', '&ouml'));
    encodeMap.p4(to('\xF6', '&ouml;'));
    encodeMap.p4(to('\u233D', '&ovbar;'));
    encodeMap.p4(to('\u2225', '&par;'));
    encodeMap.p4(to('\xB6', '&para'));
    encodeMap.p4(to('\xB6', '&para;'));
    encodeMap.p4(to('\u2225', '&parallel;'));
    encodeMap.p4(to('\u2AF3', '&parsim;'));
    encodeMap.p4(to('\u2AFD', '&parsl;'));
    encodeMap.p4(to('\u2202', '&part;'));
    encodeMap.p4(to('\u043F', '&pcy;'));
    encodeMap.p4(to('%', '&percnt;'));
    encodeMap.p4(to('.', '&period;'));
    encodeMap.p4(to('\u2030', '&permil;'));
    encodeMap.p4(to('\u22A5', '&perp;'));
    encodeMap.p4(to('\u2031', '&pertenk;'));
    encodeMap.p4(to('\uD835\uDD2D', '&pfr;'));
    encodeMap.p4(to('\u03C6', '&phi;'));
    encodeMap.p4(to('\u03D5', '&phiv;'));
    encodeMap.p4(to('\u2133', '&phmmat;'));
    encodeMap.p4(to('\u260E', '&phone;'));
    encodeMap.p4(to('\u03C0', '&pi;'));
    encodeMap.p4(to('\u22D4', '&pitchfork;'));
    encodeMap.p4(to('\u03D6', '&piv;'));
    encodeMap.p4(to('\u210F', '&planck;'));
    encodeMap.p4(to('\u210E', '&planckh;'));
    encodeMap.p4(to('\u210F', '&plankv;'));
    encodeMap.p4(to('+', '&plus;'));
    encodeMap.p4(to('\u2A23', '&plusacir;'));
    encodeMap.p4(to('\u229E', '&plusb;'));
    encodeMap.p4(to('\u2A22', '&pluscir;'));
    encodeMap.p4(to('\u2214', '&plusdo;'));
    encodeMap.p4(to('\u2A25', '&plusdu;'));
    encodeMap.p4(to('\u2A72', '&pluse;'));
    encodeMap.p4(to('\xB1', '&plusmn'));
    encodeMap.p4(to('\xB1', '&plusmn;'));
    encodeMap.p4(to('\u2A26', '&plussim;'));
    encodeMap.p4(to('\u2A27', '&plustwo;'));
    encodeMap.p4(to('\xB1', '&pm;'));
    encodeMap.p4(to('\u2A15', '&pointint;'));
    encodeMap.p4(to('\uD835\uDD61', '&popf;'));
    encodeMap.p4(to('\xA3', '&pound'));
    encodeMap.p4(to('\xA3', '&pound;'));
    encodeMap.p4(to('\u227A', '&pr;'));
    encodeMap.p4(to('\u2AB3', '&prE;'));
    encodeMap.p4(to('\u2AB7', '&prap;'));
    encodeMap.p4(to('\u227C', '&prcue;'));
    encodeMap.p4(to('\u2AAF', '&pre;'));
    encodeMap.p4(to('\u227A', '&prec;'));
    encodeMap.p4(to('\u2AB7', '&precapprox;'));
    encodeMap.p4(to('\u227C', '&preccurlyeq;'));
    encodeMap.p4(to('\u2AAF', '&preceq;'));
    encodeMap.p4(to('\u2AB9', '&precnapprox;'));
    encodeMap.p4(to('\u2AB5', '&precneqq;'));
    encodeMap.p4(to('\u22E8', '&precnsim;'));
    encodeMap.p4(to('\u227E', '&precsim;'));
    encodeMap.p4(to('\u2032', '&prime;'));
    encodeMap.p4(to('\u2119', '&primes;'));
    encodeMap.p4(to('\u2AB5', '&prnE;'));
    encodeMap.p4(to('\u2AB9', '&prnap;'));
    encodeMap.p4(to('\u22E8', '&prnsim;'));
    encodeMap.p4(to('\u220F', '&prod;'));
    encodeMap.p4(to('\u232E', '&profalar;'));
    encodeMap.p4(to('\u2312', '&profline;'));
    encodeMap.p4(to('\u2313', '&profsurf;'));
    encodeMap.p4(to('\u221D', '&prop;'));
    encodeMap.p4(to('\u221D', '&propto;'));
    encodeMap.p4(to('\u227E', '&prsim;'));
    encodeMap.p4(to('\u22B0', '&prurel;'));
    encodeMap.p4(to('\uD835\uDCC5', '&pscr;'));
    encodeMap.p4(to('\u03C8', '&psi;'));
    encodeMap.p4(to('\u2008', '&puncsp;'));
    encodeMap.p4(to('\uD835\uDD2E', '&qfr;'));
    encodeMap.p4(to('\u2A0C', '&qint;'));
    encodeMap.p4(to('\uD835\uDD62', '&qopf;'));
    encodeMap.p4(to('\u2057', '&qprime;'));
    encodeMap.p4(to('\uD835\uDCC6', '&qscr;'));
    encodeMap.p4(to('\u210D', '&quaternions;'));
    encodeMap.p4(to('\u2A16', '&quatint;'));
    encodeMap.p4(to('?', '&quest;'));
    encodeMap.p4(to('\u225F', '&questeq;'));
    encodeMap.p4(to('"', '&quot'));
    encodeMap.p4(to('"', '&quot;'));
    encodeMap.p4(to('\u21DB', '&rAarr;'));
    encodeMap.p4(to('\u21D2', '&rArr;'));
    encodeMap.p4(to('\u291C', '&rAtail;'));
    encodeMap.p4(to('\u290F', '&rBarr;'));
    encodeMap.p4(to('\u2964', '&rHar;'));
    encodeMap.p4(to('\u223D\u0331', '&race;'));
    encodeMap.p4(to('\u0155', '&racute;'));
    encodeMap.p4(to('\u221A', '&radic;'));
    encodeMap.p4(to('\u29B3', '&raemptyv;'));
    encodeMap.p4(to('\u27E9', '&rang;'));
    encodeMap.p4(to('\u2992', '&rangd;'));
    encodeMap.p4(to('\u29A5', '&range;'));
    encodeMap.p4(to('\u27E9', '&rangle;'));
    encodeMap.p4(to('\xBB', '&raquo'));
    encodeMap.p4(to('\xBB', '&raquo;'));
    encodeMap.p4(to('\u2192', '&rarr;'));
    encodeMap.p4(to('\u2975', '&rarrap;'));
    encodeMap.p4(to('\u21E5', '&rarrb;'));
    encodeMap.p4(to('\u2920', '&rarrbfs;'));
    encodeMap.p4(to('\u2933', '&rarrc;'));
    encodeMap.p4(to('\u291E', '&rarrfs;'));
    encodeMap.p4(to('\u21AA', '&rarrhk;'));
    encodeMap.p4(to('\u21AC', '&rarrlp;'));
    encodeMap.p4(to('\u2945', '&rarrpl;'));
    encodeMap.p4(to('\u2974', '&rarrsim;'));
    encodeMap.p4(to('\u21A3', '&rarrtl;'));
    encodeMap.p4(to('\u219D', '&rarrw;'));
    encodeMap.p4(to('\u291A', '&ratail;'));
    encodeMap.p4(to('\u2236', '&ratio;'));
    encodeMap.p4(to('\u211A', '&rationals;'));
    encodeMap.p4(to('\u290D', '&rbarr;'));
    encodeMap.p4(to('\u2773', '&rbbrk;'));
    encodeMap.p4(to('}', '&rbrace;'));
    encodeMap.p4(to(']', '&rbrack;'));
    encodeMap.p4(to('\u298C', '&rbrke;'));
    encodeMap.p4(to('\u298E', '&rbrksld;'));
    encodeMap.p4(to('\u2990', '&rbrkslu;'));
    encodeMap.p4(to('\u0159', '&rcaron;'));
    encodeMap.p4(to('\u0157', '&rcedil;'));
    encodeMap.p4(to('\u2309', '&rceil;'));
    encodeMap.p4(to('}', '&rcub;'));
    encodeMap.p4(to('\u0440', '&rcy;'));
    encodeMap.p4(to('\u2937', '&rdca;'));
    encodeMap.p4(to('\u2969', '&rdldhar;'));
    encodeMap.p4(to('\u201D', '&rdquo;'));
    encodeMap.p4(to('\u201D', '&rdquor;'));
    encodeMap.p4(to('\u21B3', '&rdsh;'));
    encodeMap.p4(to('\u211C', '&real;'));
    encodeMap.p4(to('\u211B', '&realine;'));
    encodeMap.p4(to('\u211C', '&realpart;'));
    encodeMap.p4(to('\u211D', '&reals;'));
    encodeMap.p4(to('\u25AD', '&rect;'));
    encodeMap.p4(to('\xAE', '&reg'));
    encodeMap.p4(to('\xAE', '&reg;'));
    encodeMap.p4(to('\u297D', '&rfisht;'));
    encodeMap.p4(to('\u230B', '&rfloor;'));
    encodeMap.p4(to('\uD835\uDD2F', '&rfr;'));
    encodeMap.p4(to('\u21C1', '&rhard;'));
    encodeMap.p4(to('\u21C0', '&rharu;'));
    encodeMap.p4(to('\u296C', '&rharul;'));
    encodeMap.p4(to('\u03C1', '&rho;'));
    encodeMap.p4(to('\u03F1', '&rhov;'));
    encodeMap.p4(to('\u2192', '&rightarrow;'));
    encodeMap.p4(to('\u21A3', '&rightarrowtail;'));
    encodeMap.p4(to('\u21C1', '&rightharpoondown;'));
    encodeMap.p4(to('\u21C0', '&rightharpoonup;'));
    encodeMap.p4(to('\u21C4', '&rightleftarrows;'));
    encodeMap.p4(to('\u21CC', '&rightleftharpoons;'));
    encodeMap.p4(to('\u21C9', '&rightrightarrows;'));
    encodeMap.p4(to('\u219D', '&rightsquigarrow;'));
    encodeMap.p4(to('\u22CC', '&rightthreetimes;'));
    encodeMap.p4(to('\u02DA', '&ring;'));
    encodeMap.p4(to('\u2253', '&risingdotseq;'));
    encodeMap.p4(to('\u21C4', '&rlarr;'));
    encodeMap.p4(to('\u21CC', '&rlhar;'));
    encodeMap.p4(to('\u200F', '&rlm;'));
    encodeMap.p4(to('\u23B1', '&rmoust;'));
    encodeMap.p4(to('\u23B1', '&rmoustache;'));
    encodeMap.p4(to('\u2AEE', '&rnmid;'));
    encodeMap.p4(to('\u27ED', '&roang;'));
    encodeMap.p4(to('\u21FE', '&roarr;'));
    encodeMap.p4(to('\u27E7', '&robrk;'));
    encodeMap.p4(to('\u2986', '&ropar;'));
    encodeMap.p4(to('\uD835\uDD63', '&ropf;'));
    encodeMap.p4(to('\u2A2E', '&roplus;'));
    encodeMap.p4(to('\u2A35', '&rotimes;'));
    encodeMap.p4(to(')', '&rpar;'));
    encodeMap.p4(to('\u2994', '&rpargt;'));
    encodeMap.p4(to('\u2A12', '&rppolint;'));
    encodeMap.p4(to('\u21C9', '&rrarr;'));
    encodeMap.p4(to('\u203A', '&rsaquo;'));
    encodeMap.p4(to('\uD835\uDCC7', '&rscr;'));
    encodeMap.p4(to('\u21B1', '&rsh;'));
    encodeMap.p4(to(']', '&rsqb;'));
    encodeMap.p4(to('\u2019', '&rsquo;'));
    encodeMap.p4(to('\u2019', '&rsquor;'));
    encodeMap.p4(to('\u22CC', '&rthree;'));
    encodeMap.p4(to('\u22CA', '&rtimes;'));
    encodeMap.p4(to('\u25B9', '&rtri;'));
    encodeMap.p4(to('\u22B5', '&rtrie;'));
    encodeMap.p4(to('\u25B8', '&rtrif;'));
    encodeMap.p4(to('\u29CE', '&rtriltri;'));
    encodeMap.p4(to('\u2968', '&ruluhar;'));
    encodeMap.p4(to('\u211E', '&rx;'));
    encodeMap.p4(to('\u015B', '&sacute;'));
    encodeMap.p4(to('\u201A', '&sbquo;'));
    encodeMap.p4(to('\u227B', '&sc;'));
    encodeMap.p4(to('\u2AB4', '&scE;'));
    encodeMap.p4(to('\u2AB8', '&scap;'));
    encodeMap.p4(to('\u0161', '&scaron;'));
    encodeMap.p4(to('\u227D', '&sccue;'));
    encodeMap.p4(to('\u2AB0', '&sce;'));
    encodeMap.p4(to('\u015F', '&scedil;'));
    encodeMap.p4(to('\u015D', '&scirc;'));
    encodeMap.p4(to('\u2AB6', '&scnE;'));
    encodeMap.p4(to('\u2ABA', '&scnap;'));
    encodeMap.p4(to('\u22E9', '&scnsim;'));
    encodeMap.p4(to('\u2A13', '&scpolint;'));
    encodeMap.p4(to('\u227F', '&scsim;'));
    encodeMap.p4(to('\u0441', '&scy;'));
    encodeMap.p4(to('\u22C5', '&sdot;'));
    encodeMap.p4(to('\u22A1', '&sdotb;'));
    encodeMap.p4(to('\u2A66', '&sdote;'));
    encodeMap.p4(to('\u21D8', '&seArr;'));
    encodeMap.p4(to('\u2925', '&searhk;'));
    encodeMap.p4(to('\u2198', '&searr;'));
    encodeMap.p4(to('\u2198', '&searrow;'));
    encodeMap.p4(to('\xA7', '&sect'));
    encodeMap.p4(to('\xA7', '&sect;'));
    encodeMap.p4(to(';', '&semi;'));
    encodeMap.p4(to('\u2929', '&seswar;'));
    encodeMap.p4(to('\u2216', '&setminus;'));
    encodeMap.p4(to('\u2216', '&setmn;'));
    encodeMap.p4(to('\u2736', '&sext;'));
    encodeMap.p4(to('\uD835\uDD30', '&sfr;'));
    encodeMap.p4(to('\u2322', '&sfrown;'));
    encodeMap.p4(to('\u266F', '&sharp;'));
    encodeMap.p4(to('\u0449', '&shchcy;'));
    encodeMap.p4(to('\u0448', '&shcy;'));
    encodeMap.p4(to('\u2223', '&shortmid;'));
    encodeMap.p4(to('\u2225', '&shortparallel;'));
    encodeMap.p4(to('\xAD', '&shy'));
    encodeMap.p4(to('\xAD', '&shy;'));
    encodeMap.p4(to('\u03C3', '&sigma;'));
    encodeMap.p4(to('\u03C2', '&sigmaf;'));
    encodeMap.p4(to('\u03C2', '&sigmav;'));
    encodeMap.p4(to('\u223C', '&sim;'));
    encodeMap.p4(to('\u2A6A', '&simdot;'));
    encodeMap.p4(to('\u2243', '&sime;'));
    encodeMap.p4(to('\u2243', '&simeq;'));
    encodeMap.p4(to('\u2A9E', '&simg;'));
    encodeMap.p4(to('\u2AA0', '&simgE;'));
    encodeMap.p4(to('\u2A9D', '&siml;'));
    encodeMap.p4(to('\u2A9F', '&simlE;'));
    encodeMap.p4(to('\u2246', '&simne;'));
    encodeMap.p4(to('\u2A24', '&simplus;'));
    encodeMap.p4(to('\u2972', '&simrarr;'));
    encodeMap.p4(to('\u2190', '&slarr;'));
    encodeMap.p4(to('\u2216', '&smallsetminus;'));
    encodeMap.p4(to('\u2A33', '&smashp;'));
    encodeMap.p4(to('\u29E4', '&smeparsl;'));
    encodeMap.p4(to('\u2223', '&smid;'));
    encodeMap.p4(to('\u2323', '&smile;'));
    encodeMap.p4(to('\u2AAA', '&smt;'));
    encodeMap.p4(to('\u2AAC', '&smte;'));
    encodeMap.p4(to('\u2AAC\uFE00', '&smtes;'));
    encodeMap.p4(to('\u044C', '&softcy;'));
    encodeMap.p4(to('/', '&sol;'));
    encodeMap.p4(to('\u29C4', '&solb;'));
    encodeMap.p4(to('\u233F', '&solbar;'));
    encodeMap.p4(to('\uD835\uDD64', '&sopf;'));
    encodeMap.p4(to('\u2660', '&spades;'));
    encodeMap.p4(to('\u2660', '&spadesuit;'));
    encodeMap.p4(to('\u2225', '&spar;'));
    encodeMap.p4(to('\u2293', '&sqcap;'));
    encodeMap.p4(to('\u2293\uFE00', '&sqcaps;'));
    encodeMap.p4(to('\u2294', '&sqcup;'));
    encodeMap.p4(to('\u2294\uFE00', '&sqcups;'));
    encodeMap.p4(to('\u228F', '&sqsub;'));
    encodeMap.p4(to('\u2291', '&sqsube;'));
    encodeMap.p4(to('\u228F', '&sqsubset;'));
    encodeMap.p4(to('\u2291', '&sqsubseteq;'));
    encodeMap.p4(to('\u2290', '&sqsup;'));
    encodeMap.p4(to('\u2292', '&sqsupe;'));
    encodeMap.p4(to('\u2290', '&sqsupset;'));
    encodeMap.p4(to('\u2292', '&sqsupseteq;'));
    encodeMap.p4(to('\u25A1', '&squ;'));
    encodeMap.p4(to('\u25A1', '&square;'));
    encodeMap.p4(to('\u25AA', '&squarf;'));
    encodeMap.p4(to('\u25AA', '&squf;'));
    encodeMap.p4(to('\u2192', '&srarr;'));
    encodeMap.p4(to('\uD835\uDCC8', '&sscr;'));
    encodeMap.p4(to('\u2216', '&ssetmn;'));
    encodeMap.p4(to('\u2323', '&ssmile;'));
    encodeMap.p4(to('\u22C6', '&sstarf;'));
    encodeMap.p4(to('\u2606', '&star;'));
    encodeMap.p4(to('\u2605', '&starf;'));
    encodeMap.p4(to('\u03F5', '&straightepsilon;'));
    encodeMap.p4(to('\u03D5', '&straightphi;'));
    encodeMap.p4(to('\xAF', '&strns;'));
    encodeMap.p4(to('\u2282', '&sub;'));
    encodeMap.p4(to('\u2AC5', '&subE;'));
    encodeMap.p4(to('\u2ABD', '&subdot;'));
    encodeMap.p4(to('\u2286', '&sube;'));
    encodeMap.p4(to('\u2AC3', '&subedot;'));
    encodeMap.p4(to('\u2AC1', '&submult;'));
    encodeMap.p4(to('\u2ACB', '&subnE;'));
    encodeMap.p4(to('\u228A', '&subne;'));
    encodeMap.p4(to('\u2ABF', '&subplus;'));
    encodeMap.p4(to('\u2979', '&subrarr;'));
    encodeMap.p4(to('\u2282', '&subset;'));
    encodeMap.p4(to('\u2286', '&subseteq;'));
    encodeMap.p4(to('\u2AC5', '&subseteqq;'));
    encodeMap.p4(to('\u228A', '&subsetneq;'));
    encodeMap.p4(to('\u2ACB', '&subsetneqq;'));
    encodeMap.p4(to('\u2AC7', '&subsim;'));
    encodeMap.p4(to('\u2AD5', '&subsub;'));
    encodeMap.p4(to('\u2AD3', '&subsup;'));
    encodeMap.p4(to('\u227B', '&succ;'));
    encodeMap.p4(to('\u2AB8', '&succapprox;'));
    encodeMap.p4(to('\u227D', '&succcurlyeq;'));
    encodeMap.p4(to('\u2AB0', '&succeq;'));
    encodeMap.p4(to('\u2ABA', '&succnapprox;'));
    encodeMap.p4(to('\u2AB6', '&succneqq;'));
    encodeMap.p4(to('\u22E9', '&succnsim;'));
    encodeMap.p4(to('\u227F', '&succsim;'));
    encodeMap.p4(to('\u2211', '&sum;'));
    encodeMap.p4(to('\u266A', '&sung;'));
    encodeMap.p4(to('\xB9', '&sup1'));
    encodeMap.p4(to('\xB9', '&sup1;'));
    encodeMap.p4(to('\xB2', '&sup2'));
    encodeMap.p4(to('\xB2', '&sup2;'));
    encodeMap.p4(to('\xB3', '&sup3'));
    encodeMap.p4(to('\xB3', '&sup3;'));
    encodeMap.p4(to('\u2283', '&sup;'));
    encodeMap.p4(to('\u2AC6', '&supE;'));
    encodeMap.p4(to('\u2ABE', '&supdot;'));
    encodeMap.p4(to('\u2AD8', '&supdsub;'));
    encodeMap.p4(to('\u2287', '&supe;'));
    encodeMap.p4(to('\u2AC4', '&supedot;'));
    encodeMap.p4(to('\u27C9', '&suphsol;'));
    encodeMap.p4(to('\u2AD7', '&suphsub;'));
    encodeMap.p4(to('\u297B', '&suplarr;'));
    encodeMap.p4(to('\u2AC2', '&supmult;'));
    encodeMap.p4(to('\u2ACC', '&supnE;'));
    encodeMap.p4(to('\u228B', '&supne;'));
    encodeMap.p4(to('\u2AC0', '&supplus;'));
    encodeMap.p4(to('\u2283', '&supset;'));
    encodeMap.p4(to('\u2287', '&supseteq;'));
    encodeMap.p4(to('\u2AC6', '&supseteqq;'));
    encodeMap.p4(to('\u228B', '&supsetneq;'));
    encodeMap.p4(to('\u2ACC', '&supsetneqq;'));
    encodeMap.p4(to('\u2AC8', '&supsim;'));
    encodeMap.p4(to('\u2AD4', '&supsub;'));
    encodeMap.p4(to('\u2AD6', '&supsup;'));
    encodeMap.p4(to('\u21D9', '&swArr;'));
    encodeMap.p4(to('\u2926', '&swarhk;'));
    encodeMap.p4(to('\u2199', '&swarr;'));
    encodeMap.p4(to('\u2199', '&swarrow;'));
    encodeMap.p4(to('\u292A', '&swnwar;'));
    encodeMap.p4(to('\xDF', '&szlig'));
    encodeMap.p4(to('\xDF', '&szlig;'));
    encodeMap.p4(to('\u2316', '&target;'));
    encodeMap.p4(to('\u03C4', '&tau;'));
    encodeMap.p4(to('\u23B4', '&tbrk;'));
    encodeMap.p4(to('\u0165', '&tcaron;'));
    encodeMap.p4(to('\u0163', '&tcedil;'));
    encodeMap.p4(to('\u0442', '&tcy;'));
    encodeMap.p4(to('\u20DB', '&tdot;'));
    encodeMap.p4(to('\u2315', '&telrec;'));
    encodeMap.p4(to('\uD835\uDD31', '&tfr;'));
    encodeMap.p4(to('\u2234', '&there4;'));
    encodeMap.p4(to('\u2234', '&therefore;'));
    encodeMap.p4(to('\u03B8', '&theta;'));
    encodeMap.p4(to('\u03D1', '&thetasym;'));
    encodeMap.p4(to('\u03D1', '&thetav;'));
    encodeMap.p4(to('\u2248', '&thickapprox;'));
    encodeMap.p4(to('\u223C', '&thicksim;'));
    encodeMap.p4(to('\u2009', '&thinsp;'));
    encodeMap.p4(to('\u2248', '&thkap;'));
    encodeMap.p4(to('\u223C', '&thksim;'));
    encodeMap.p4(to('\xFE', '&thorn'));
    encodeMap.p4(to('\xFE', '&thorn;'));
    encodeMap.p4(to('\u02DC', '&tilde;'));
    encodeMap.p4(to('\xD7', '&times'));
    encodeMap.p4(to('\xD7', '&times;'));
    encodeMap.p4(to('\u22A0', '&timesb;'));
    encodeMap.p4(to('\u2A31', '&timesbar;'));
    encodeMap.p4(to('\u2A30', '&timesd;'));
    encodeMap.p4(to('\u222D', '&tint;'));
    encodeMap.p4(to('\u2928', '&toea;'));
    encodeMap.p4(to('\u22A4', '&top;'));
    encodeMap.p4(to('\u2336', '&topbot;'));
    encodeMap.p4(to('\u2AF1', '&topcir;'));
    encodeMap.p4(to('\uD835\uDD65', '&topf;'));
    encodeMap.p4(to('\u2ADA', '&topfork;'));
    encodeMap.p4(to('\u2929', '&tosa;'));
    encodeMap.p4(to('\u2034', '&tprime;'));
    encodeMap.p4(to('\u2122', '&trade;'));
    encodeMap.p4(to('\u25B5', '&triangle;'));
    encodeMap.p4(to('\u25BF', '&triangledown;'));
    encodeMap.p4(to('\u25C3', '&triangleleft;'));
    encodeMap.p4(to('\u22B4', '&trianglelefteq;'));
    encodeMap.p4(to('\u225C', '&triangleq;'));
    encodeMap.p4(to('\u25B9', '&triangleright;'));
    encodeMap.p4(to('\u22B5', '&trianglerighteq;'));
    encodeMap.p4(to('\u25EC', '&tridot;'));
    encodeMap.p4(to('\u225C', '&trie;'));
    encodeMap.p4(to('\u2A3A', '&triminus;'));
    encodeMap.p4(to('\u2A39', '&triplus;'));
    encodeMap.p4(to('\u29CD', '&trisb;'));
    encodeMap.p4(to('\u2A3B', '&tritime;'));
    encodeMap.p4(to('\u23E2', '&trpezium;'));
    encodeMap.p4(to('\uD835\uDCC9', '&tscr;'));
    encodeMap.p4(to('\u0446', '&tscy;'));
    encodeMap.p4(to('\u045B', '&tshcy;'));
    encodeMap.p4(to('\u0167', '&tstrok;'));
    encodeMap.p4(to('\u226C', '&twixt;'));
    encodeMap.p4(to('\u219E', '&twoheadleftarrow;'));
    encodeMap.p4(to('\u21A0', '&twoheadrightarrow;'));
    encodeMap.p4(to('\u21D1', '&uArr;'));
    encodeMap.p4(to('\u2963', '&uHar;'));
    encodeMap.p4(to('\xFA', '&uacute'));
    encodeMap.p4(to('\xFA', '&uacute;'));
    encodeMap.p4(to('\u2191', '&uarr;'));
    encodeMap.p4(to('\u045E', '&ubrcy;'));
    encodeMap.p4(to('\u016D', '&ubreve;'));
    encodeMap.p4(to('\xFB', '&ucirc'));
    encodeMap.p4(to('\xFB', '&ucirc;'));
    encodeMap.p4(to('\u0443', '&ucy;'));
    encodeMap.p4(to('\u21C5', '&udarr;'));
    encodeMap.p4(to('\u0171', '&udblac;'));
    encodeMap.p4(to('\u296E', '&udhar;'));
    encodeMap.p4(to('\u297E', '&ufisht;'));
    encodeMap.p4(to('\uD835\uDD32', '&ufr;'));
    encodeMap.p4(to('\xF9', '&ugrave'));
    encodeMap.p4(to('\xF9', '&ugrave;'));
    encodeMap.p4(to('\u21BF', '&uharl;'));
    encodeMap.p4(to('\u21BE', '&uharr;'));
    encodeMap.p4(to('\u2580', '&uhblk;'));
    encodeMap.p4(to('\u231C', '&ulcorn;'));
    encodeMap.p4(to('\u231C', '&ulcorner;'));
    encodeMap.p4(to('\u230F', '&ulcrop;'));
    encodeMap.p4(to('\u25F8', '&ultri;'));
    encodeMap.p4(to('\u016B', '&umacr;'));
    encodeMap.p4(to('\xA8', '&uml'));
    encodeMap.p4(to('\xA8', '&uml;'));
    encodeMap.p4(to('\u0173', '&uogon;'));
    encodeMap.p4(to('\uD835\uDD66', '&uopf;'));
    encodeMap.p4(to('\u2191', '&uparrow;'));
    encodeMap.p4(to('\u2195', '&updownarrow;'));
    encodeMap.p4(to('\u21BF', '&upharpoonleft;'));
    encodeMap.p4(to('\u21BE', '&upharpoonright;'));
    encodeMap.p4(to('\u228E', '&uplus;'));
    encodeMap.p4(to('\u03C5', '&upsi;'));
    encodeMap.p4(to('\u03D2', '&upsih;'));
    encodeMap.p4(to('\u03C5', '&upsilon;'));
    encodeMap.p4(to('\u21C8', '&upuparrows;'));
    encodeMap.p4(to('\u231D', '&urcorn;'));
    encodeMap.p4(to('\u231D', '&urcorner;'));
    encodeMap.p4(to('\u230E', '&urcrop;'));
    encodeMap.p4(to('\u016F', '&uring;'));
    encodeMap.p4(to('\u25F9', '&urtri;'));
    encodeMap.p4(to('\uD835\uDCCA', '&uscr;'));
    encodeMap.p4(to('\u22F0', '&utdot;'));
    encodeMap.p4(to('\u0169', '&utilde;'));
    encodeMap.p4(to('\u25B5', '&utri;'));
    encodeMap.p4(to('\u25B4', '&utrif;'));
    encodeMap.p4(to('\u21C8', '&uuarr;'));
    encodeMap.p4(to('\xFC', '&uuml'));
    encodeMap.p4(to('\xFC', '&uuml;'));
    encodeMap.p4(to('\u29A7', '&uwangle;'));
    encodeMap.p4(to('\u21D5', '&vArr;'));
    encodeMap.p4(to('\u2AE8', '&vBar;'));
    encodeMap.p4(to('\u2AE9', '&vBarv;'));
    encodeMap.p4(to('\u22A8', '&vDash;'));
    encodeMap.p4(to('\u299C', '&vangrt;'));
    encodeMap.p4(to('\u03F5', '&varepsilon;'));
    encodeMap.p4(to('\u03F0', '&varkappa;'));
    encodeMap.p4(to('\u2205', '&varnothing;'));
    encodeMap.p4(to('\u03D5', '&varphi;'));
    encodeMap.p4(to('\u03D6', '&varpi;'));
    encodeMap.p4(to('\u221D', '&varpropto;'));
    encodeMap.p4(to('\u2195', '&varr;'));
    encodeMap.p4(to('\u03F1', '&varrho;'));
    encodeMap.p4(to('\u03C2', '&varsigma;'));
    encodeMap.p4(to('\u228A\uFE00', '&varsubsetneq;'));
    encodeMap.p4(to('\u2ACB\uFE00', '&varsubsetneqq;'));
    encodeMap.p4(to('\u228B\uFE00', '&varsupsetneq;'));
    encodeMap.p4(to('\u2ACC\uFE00', '&varsupsetneqq;'));
    encodeMap.p4(to('\u03D1', '&vartheta;'));
    encodeMap.p4(to('\u22B2', '&vartriangleleft;'));
    encodeMap.p4(to('\u22B3', '&vartriangleright;'));
    encodeMap.p4(to('\u0432', '&vcy;'));
    encodeMap.p4(to('\u22A2', '&vdash;'));
    encodeMap.p4(to('\u2228', '&vee;'));
    encodeMap.p4(to('\u22BB', '&veebar;'));
    encodeMap.p4(to('\u225A', '&veeeq;'));
    encodeMap.p4(to('\u22EE', '&vellip;'));
    encodeMap.p4(to('|', '&verbar;'));
    encodeMap.p4(to('|', '&vert;'));
    encodeMap.p4(to('\uD835\uDD33', '&vfr;'));
    encodeMap.p4(to('\u22B2', '&vltri;'));
    encodeMap.p4(to('\u2282\u20D2', '&vnsub;'));
    encodeMap.p4(to('\u2283\u20D2', '&vnsup;'));
    encodeMap.p4(to('\uD835\uDD67', '&vopf;'));
    encodeMap.p4(to('\u221D', '&vprop;'));
    encodeMap.p4(to('\u22B3', '&vrtri;'));
    encodeMap.p4(to('\uD835\uDCCB', '&vscr;'));
    encodeMap.p4(to('\u2ACB\uFE00', '&vsubnE;'));
    encodeMap.p4(to('\u228A\uFE00', '&vsubne;'));
    encodeMap.p4(to('\u2ACC\uFE00', '&vsupnE;'));
    encodeMap.p4(to('\u228B\uFE00', '&vsupne;'));
    encodeMap.p4(to('\u299A', '&vzigzag;'));
    encodeMap.p4(to('\u0175', '&wcirc;'));
    encodeMap.p4(to('\u2A5F', '&wedbar;'));
    encodeMap.p4(to('\u2227', '&wedge;'));
    encodeMap.p4(to('\u2259', '&wedgeq;'));
    encodeMap.p4(to('\u2118', '&weierp;'));
    encodeMap.p4(to('\uD835\uDD34', '&wfr;'));
    encodeMap.p4(to('\uD835\uDD68', '&wopf;'));
    encodeMap.p4(to('\u2118', '&wp;'));
    encodeMap.p4(to('\u2240', '&wr;'));
    encodeMap.p4(to('\u2240', '&wreath;'));
    encodeMap.p4(to('\uD835\uDCCC', '&wscr;'));
    encodeMap.p4(to('\u22C2', '&xcap;'));
    encodeMap.p4(to('\u25EF', '&xcirc;'));
    encodeMap.p4(to('\u22C3', '&xcup;'));
    encodeMap.p4(to('\u25BD', '&xdtri;'));
    encodeMap.p4(to('\uD835\uDD35', '&xfr;'));
    encodeMap.p4(to('\u27FA', '&xhArr;'));
    encodeMap.p4(to('\u27F7', '&xharr;'));
    encodeMap.p4(to('\u03BE', '&xi;'));
    encodeMap.p4(to('\u27F8', '&xlArr;'));
    encodeMap.p4(to('\u27F5', '&xlarr;'));
    encodeMap.p4(to('\u27FC', '&xmap;'));
    encodeMap.p4(to('\u22FB', '&xnis;'));
    encodeMap.p4(to('\u2A00', '&xodot;'));
    encodeMap.p4(to('\uD835\uDD69', '&xopf;'));
    encodeMap.p4(to('\u2A01', '&xoplus;'));
    encodeMap.p4(to('\u2A02', '&xotime;'));
    encodeMap.p4(to('\u27F9', '&xrArr;'));
    encodeMap.p4(to('\u27F6', '&xrarr;'));
    encodeMap.p4(to('\uD835\uDCCD', '&xscr;'));
    encodeMap.p4(to('\u2A06', '&xsqcup;'));
    encodeMap.p4(to('\u2A04', '&xuplus;'));
    encodeMap.p4(to('\u25B3', '&xutri;'));
    encodeMap.p4(to('\u22C1', '&xvee;'));
    encodeMap.p4(to('\u22C0', '&xwedge;'));
    encodeMap.p4(to('\xFD', '&yacute'));
    encodeMap.p4(to('\xFD', '&yacute;'));
    encodeMap.p4(to('\u044F', '&yacy;'));
    encodeMap.p4(to('\u0177', '&ycirc;'));
    encodeMap.p4(to('\u044B', '&ycy;'));
    encodeMap.p4(to('\xA5', '&yen'));
    encodeMap.p4(to('\xA5', '&yen;'));
    encodeMap.p4(to('\uD835\uDD36', '&yfr;'));
    encodeMap.p4(to('\u0457', '&yicy;'));
    encodeMap.p4(to('\uD835\uDD6A', '&yopf;'));
    encodeMap.p4(to('\uD835\uDCCE', '&yscr;'));
    encodeMap.p4(to('\u044E', '&yucy;'));
    encodeMap.p4(to('\xFF', '&yuml'));
    encodeMap.p4(to('\xFF', '&yuml;'));
    encodeMap.p4(to('\u017A', '&zacute;'));
    encodeMap.p4(to('\u017E', '&zcaron;'));
    encodeMap.p4(to('\u0437', '&zcy;'));
    encodeMap.p4(to('\u017C', '&zdot;'));
    encodeMap.p4(to('\u2128', '&zeetrf;'));
    encodeMap.p4(to('\u03B6', '&zeta;'));
    encodeMap.p4(to('\uD835\uDD37', '&zfr;'));
    encodeMap.p4(to('\u0436', '&zhcy;'));
    encodeMap.p4(to('\u21DD', '&zigrarr;'));
    encodeMap.p4(to('\uD835\uDD6B', '&zopf;'));
    encodeMap.p4(to('\uD835\uDCCF', '&zscr;'));
    encodeMap.p4(to('\u200D', '&zwj;'));
    encodeMap.p4(to('\u200C', '&zwnj;'));
    this.bcz_1 = toList(encodeMap);
    this.ccz_1 = EntityMaps$invert(this, this.bcz_1);
  }
}
class KsoupEntities {
  constructor() {
    KsoupEntities$instance = this;
    // Inline function 'kotlin.run' call
    var encodeXml11Map = listOf([to('\x00', ''), to('\x0B', '&#11;'), to('\f', '&#12;'), to('\uFFFE', ''), to('\uFFFF', '')]);
    this.kcz_1 = AggregateTranslator.ucy([LookupTranslator.hcz(EntityMaps$getInstance().xcy_1), LookupTranslator.hcz(encodeXml11Map), NumericEntityEncoder$Companion$instance.icz(1, 8), NumericEntityEncoder$Companion$instance.icz(14, 31), NumericEntityEncoder$Companion$instance.icz(127, 132), NumericEntityEncoder$Companion$instance.icz(134, 159), UnicodeUnpairedSurrogateRemover.jcz()]);
    this.lcz_1 = AggregateTranslator.ucy([LookupTranslator.hcz(EntityMaps$getInstance().zcy_1)]);
    this.mcz_1 = AggregateTranslator.ucy([LookupTranslator.hcz(EntityMaps$getInstance().bcz_1), NumericEntityEncoder$Companion$instance.icz(1, 8), NumericEntityEncoder$Companion$instance.icz(14, 31), NumericEntityEncoder$Companion$instance.icz(127, 132), NumericEntityEncoder$Companion$instance.icz(134, 159)]);
    this.ncz_1 = AggregateTranslator.ucy([LookupTranslator.hcz(EntityMaps$getInstance().acz_1), NumericEntityDecoder.rcz([])]);
    this.ocz_1 = AggregateTranslator.ucy([LookupTranslator.hcz(EntityMaps$getInstance().ccz_1), NumericEntityDecoder.rcz([])]);
    this.pcz_1 = AggregateTranslator.ucy([LookupTranslator.hcz(EntityMaps$getInstance().ycy_1), NumericEntityDecoder.rcz([])]);
  }
  scz(input) {
    return this.ocz_1.wcy(input);
  }
  tcz(input) {
    return this.scz(input);
  }
}
class LookupTranslator extends StringTranslator {
  constructor(lookupMap) {
    return new.target.hcz(lookupMap);
  }
  static hcz(lookupMap) {
    var $this = this.tcy();
    // Inline function 'kotlin.collections.mutableMapOf' call
    $this.dcz_1 = LinkedHashMap.u7();
    // Inline function 'kotlin.collections.mutableSetOf' call
    $this.ecz_1 = LinkedHashSet.v4();
    var currentShortest = 2147483647;
    var currentLongest = 0;
    var _iterator__ex2g4s = lookupMap.z3();
    while (_iterator__ex2g4s.a4()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.b4();
      var key = _destruct__k2r9zo.in();
      var value = _destruct__k2r9zo.jn();
      // Inline function 'kotlin.collections.set' call
      $this.dcz_1.w6(key, value);
      // Inline function 'kotlin.code' call
      var this_0 = charCodeAt(key, 0);
      // Inline function 'kotlin.toUShort' call
      var this_1 = Char$toInt_impl_972ymf(this_0);
      var tmp$ret$4 = UShort$__init__impl__7pn4oy(toShort(this_1));
      $this.ecz_1.p4(new UShort(tmp$ret$4));
      var sz = key.length;
      if (sz < currentShortest) {
        currentShortest = sz;
      }
      if (sz > currentLongest) {
        currentLongest = sz;
      }
    }
    $this.fcz_1 = currentShortest;
    $this.gcz_1 = currentLongest;
    return $this;
  }
  vcy(input, offset, stringBuilder) {
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(input, offset);
    // Inline function 'kotlin.toUShort' call
    var this_1 = Char$toInt_impl_972ymf(this_0);
    var tmp$ret$1 = UShort$__init__impl__7pn4oy(toShort(this_1));
    if (this.ecz_1.u4(new UShort(tmp$ret$1))) {
      var max = this.gcz_1;
      if ((offset + this.gcz_1 | 0) > input.length) {
        max = input.length - offset | 0;
      }
      var inductionVariable = max;
      var last = this.fcz_1;
      if (last <= inductionVariable)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var subSeq = substring(input, offset, offset + i | 0);
          var result = this.dcz_1.l6(toString(subSeq));
          if (!(result == null)) {
            stringBuilder.w3(result);
            return charSequenceLength(subSeq);
          }
        }
         while (!(i === last));
    }
    return 0;
  }
}
class CodePointTranslator extends StringTranslator {
  static ucz() {
    return this.tcy();
  }
  vcy(input, offset, stringBuilder) {
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(input, offset);
    var codePoint = Char$toInt_impl_972ymf(this_0);
    var consumed = this.vcz(codePoint, stringBuilder);
    return consumed ? 1 : 0;
  }
}
class NumericEntityDecoder$Option extends Enum {}
class NumericEntityDecoder$Companion {
  constructor() {
    NumericEntityDecoder$Companion$instance = this;
    this.wcz_1 = setOf(NumericEntityDecoder$Option$SemiColonRequired$getInstance());
  }
}
class NumericEntityDecoder extends StringTranslator {
  constructor(options) {
    return new.target.rcz(options);
  }
  static rcz(options) {
    NumericEntityDecoder$Companion$getInstance();
    NumericEntityDecoder$static_init();
    var $this = this.tcy();
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (options.length === 0) {
      tmp = NumericEntityDecoder$Companion$getInstance().wcz_1;
    } else {
      tmp = setOf_0(options.slice());
    }
    $this.qcz_1 = tmp;
    return $this;
  }
  vcy(input, offset, stringBuilder) {
    var seqEnd = input.length;
    if (charCodeAt(input, offset) === Char$__init__impl__fq95zl(38) && offset < (seqEnd - 2 | 0) && charCodeAt(input, offset + 1 | 0) === Char$__init__impl__fq95zl(35)) {
      var start = offset + 2 | 0;
      var isHex = false;
      var firstChar = charCodeAt(input, start);
      if (firstChar === Char$__init__impl__fq95zl(120) || firstChar === Char$__init__impl__fq95zl(88)) {
        start = start + 1 | 0;
        isHex = true;
        if (start === seqEnd) {
          return 0;
        }
      }
      var end = start;
      $l$loop: while (true) {
        var tmp;
        if (end < seqEnd) {
          var tmp_0;
          var tmp_1;
          var containsArg = charCodeAt(input, end);
          if (Char$__init__impl__fq95zl(48) <= containsArg ? containsArg <= Char$__init__impl__fq95zl(57) : false) {
            tmp_1 = true;
          } else {
            var containsArg_0 = charCodeAt(input, end);
            tmp_1 = Char$__init__impl__fq95zl(97) <= containsArg_0 ? containsArg_0 <= Char$__init__impl__fq95zl(102) : false;
          }
          if (tmp_1) {
            tmp_0 = true;
          } else {
            var containsArg_1 = charCodeAt(input, end);
            tmp_0 = Char$__init__impl__fq95zl(65) <= containsArg_1 ? containsArg_1 <= Char$__init__impl__fq95zl(70) : false;
          }
          tmp = tmp_0;
        } else {
          tmp = false;
        }
        if (!tmp) {
          break $l$loop;
        }
        end = end + 1 | 0;
      }
      var semiNext = !(end === seqEnd) && charCodeAt(input, end) === Char$__init__impl__fq95zl(59);
      if (!semiNext) {
        if (NumericEntityDecoder$isSet(this, NumericEntityDecoder$Option$SemiColonRequired$getInstance())) {
          return 0;
        }
        if (NumericEntityDecoder$isSet(this, NumericEntityDecoder$Option$ErrorIfNoSemiColon$getInstance())) {
          throw IllegalArgumentException.t('Semi-colon required at end of numeric entity');
        }
      }
      var tmp_2;
      try {
        var tmp_3;
        if (isHex) {
          tmp_3 = toInt(toString(substring(input, start, end)), 16);
        } else {
          tmp_3 = toInt(toString(substring(input, start, end)), 10);
        }
        tmp_2 = tmp_3;
      } catch ($p) {
        if ($p instanceof NumberFormatException) {
          var e = $p;
          return 0;
        } else {
          throw $p;
        }
      }
      var entityValue = tmp_2;
      if (entityValue > 65535) {
        // Inline function 'kotlin.collections.forEach' call
        var indexedObject = CharsUtils$instance.zcz(entityValue);
        var inductionVariable = 0;
        var last = indexedObject.length;
        while (inductionVariable < last) {
          var element = indexedObject[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          stringBuilder.y3(element);
        }
      } else {
        // Inline function 'kotlin.Char' call
        var tmp_4;
        // Inline function 'kotlin.code' call
        var this_0 = Char$__init__impl__fq95zl(0);
        if (entityValue < Char$toInt_impl_972ymf(this_0)) {
          tmp_4 = true;
        } else {
          // Inline function 'kotlin.code' call
          var this_1 = Char$__init__impl__fq95zl(65535);
          tmp_4 = entityValue > Char$toInt_impl_972ymf(this_1);
        }
        if (tmp_4) {
          throw IllegalArgumentException.t('Invalid Char code: ' + entityValue);
        }
        var tmp$ret$2 = numberToChar(entityValue);
        stringBuilder.y3(tmp$ret$2);
      }
      return (((2 + end | 0) - start | 0) + (isHex ? 1 : 0) | 0) + (semiNext ? 1 : 0) | 0;
    }
    return 0;
  }
}
class NumericEntityEncoder$Companion {
  icz(codePointLow, codePointHigh) {
    return NumericEntityEncoder.cd0(numberRangeToNumber(codePointLow, codePointHigh), true);
  }
}
class NumericEntityEncoder extends CodePointTranslator {
  constructor(range, between) {
    return new.target.cd0(range, between);
  }
  static cd0(range, between) {
    var $this = this.ucz();
    $this.ad0_1 = range;
    $this.bd0_1 = between;
    return $this;
  }
  static dd0() {
    return this.cd0(numberRangeToNumber(0, 2147483647), true);
  }
  vcz(codePoint, stringBuilder) {
    if (!(this.bd0_1 === this.ad0_1.jt(codePoint))) {
      return false;
    }
    stringBuilder.w3('&#');
    stringBuilder.w3(toString_0(codePoint, 10));
    stringBuilder.y3(Char$__init__impl__fq95zl(59));
    return true;
  }
}
class UnicodeUnpairedSurrogateRemover extends CodePointTranslator {
  constructor() {
    return new.target.jcz();
  }
  static jcz() {
    return this.ucz();
  }
  vcz(codePoint, stringBuilder) {
    var tmp;
    // Inline function 'kotlin.code' call
    var this_0 = Char$__init__impl__fq95zl(55296);
    if (codePoint >= Char$toInt_impl_972ymf(this_0)) {
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(57343);
      tmp = codePoint <= Char$toInt_impl_972ymf(this_1);
    } else {
      tmp = false;
    }
    return tmp;
  }
}
class CharsUtils {
  constructor() {
    this.xcz_1 = 65536;
    this.ycz_1 = 1114111;
  }
  zcz(codePoint) {
    var tmp;
    if (CharsUtils$isBmpCodePoint(this, codePoint)) {
      // Inline function 'kotlin.charArrayOf' call
      tmp = charArrayOf([numberToChar(codePoint)]);
    } else if (CharsUtils$isValidCodePoint(this, codePoint)) {
      var result = charArray(2);
      CharsUtils$toSurrogates(this, codePoint, result, 0);
      tmp = result;
    } else {
      throw IllegalArgumentException.s();
    }
    return tmp;
  }
}
//endregion
var EntityMaps$instance;
function EntityMaps$getInstance() {
  if (EntityMaps$instance === VOID)
    new EntityMaps();
  return EntityMaps$instance;
}
function EntityMaps$invert($this, list) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList.o4(collectionSizeOrDefault(list, 10));
  var _iterator__ex2g4s = list.z3();
  while (_iterator__ex2g4s.a4()) {
    var item = _iterator__ex2g4s.b4();
    var a = item.in();
    var b = item.jn();
    var tmp$ret$2 = to(b, a);
    destination.p4(tmp$ret$2);
  }
  return destination;
}
var KsoupEntities$instance;
function KsoupEntities$getInstance() {
  if (KsoupEntities$instance === VOID)
    new KsoupEntities();
  return KsoupEntities$instance;
}
function StringTranslator$translate($this, input, stringBuilder) {
  var pos = 0;
  var len = input.length;
  $l$loop: while (pos < len) {
    var consumed = $this.vcy(input, pos, stringBuilder);
    if (consumed === 0) {
      var c1 = charCodeAt(input, pos);
      stringBuilder.y3(c1);
      pos = pos + 1 | 0;
      if (isHighSurrogate(c1) && pos < len) {
        var c2 = charCodeAt(input, pos);
        if (isLowSurrogate(c2)) {
          stringBuilder.y3(c2);
          pos = pos + 1 | 0;
        }
      }
      continue $l$loop;
    }
    var inductionVariable = 0;
    if (inductionVariable < consumed)
      do {
        var pt = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        pos = pos + 1 | 0;
      }
       while (inductionVariable < consumed);
  }
}
var NumericEntityDecoder$Option$static_init_state;
function NumericEntityDecoder$Option$static_init() {
  var state = NumericEntityDecoder$Option$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(NumericEntityDecoder$Option);
  }
  NumericEntityDecoder$Option$static_init_state = 0;
  try {
    NumericEntityDecoder$Option$SemiColonRequired$instance = new NumericEntityDecoder$Option('SemiColonRequired', 0);
    NumericEntityDecoder$Option$SemiColonOptional$instance = new NumericEntityDecoder$Option('SemiColonOptional', 1);
    NumericEntityDecoder$Option$ErrorIfNoSemiColon$instance = new NumericEntityDecoder$Option('ErrorIfNoSemiColon', 2);
  } catch ($p) {
    var reason = $p;
    NumericEntityDecoder$Option$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var NumericEntityDecoder$Option$SemiColonRequired$instance;
var NumericEntityDecoder$Option$SemiColonOptional$instance;
var NumericEntityDecoder$Option$ErrorIfNoSemiColon$instance;
function NumericEntityDecoder$Option$SemiColonRequired$getInstance() {
  NumericEntityDecoder$Option$static_init();
  return NumericEntityDecoder$Option$SemiColonRequired$instance;
}
function NumericEntityDecoder$Option$ErrorIfNoSemiColon$getInstance() {
  NumericEntityDecoder$Option$static_init();
  return NumericEntityDecoder$Option$ErrorIfNoSemiColon$instance;
}
var NumericEntityDecoder$Companion$instance;
function NumericEntityDecoder$Companion$getInstance() {
  NumericEntityDecoder$static_init();
  return NumericEntityDecoder$Companion$instance;
}
var NumericEntityDecoder$static_init_state;
function NumericEntityDecoder$static_init() {
  var state = NumericEntityDecoder$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(NumericEntityDecoder);
  }
  NumericEntityDecoder$static_init_state = 0;
  try {
    if (NumericEntityDecoder$Companion$instance === VOID)
      new NumericEntityDecoder$Companion();
  } catch ($p) {
    var reason = $p;
    NumericEntityDecoder$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function NumericEntityDecoder$isSet($this, option) {
  return $this.qcz_1.u4(option);
}
var NumericEntityEncoder$Companion$instance;
var CharsUtils$instance;
function CharsUtils$isBmpCodePoint($this, codePoint) {
  return (codePoint >>> 16 | 0) === 0;
}
function CharsUtils$isValidCodePoint($this, codePoint) {
  var plane = codePoint >>> 16 | 0;
  return plane < 17;
}
function CharsUtils$toSurrogates($this, codePoint, dst, index) {
  dst[index + 1 | 0] = CharsUtils$lowSurrogate($this, codePoint);
  dst[index] = CharsUtils$highSurrogate($this, codePoint);
}
function CharsUtils$highSurrogate($this, codePoint) {
  var tmp = codePoint >>> 10 | 0;
  // Inline function 'kotlin.code' call
  var this_0 = Char$__init__impl__fq95zl(55296);
  var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
  return numberToChar(tmp + (tmp$ret$0 - 64 | 0) | 0);
}
function CharsUtils$lowSurrogate($this, codePoint) {
  var tmp = codePoint & 1023;
  // Inline function 'kotlin.code' call
  var this_0 = Char$__init__impl__fq95zl(56320);
  var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
  return numberToChar(tmp + tmp$ret$0 | 0);
}
//region block: post-declaration
initMetadataForClass(StringTranslator, 'StringTranslator');
initMetadataForClass(AggregateTranslator, 'AggregateTranslator', AggregateTranslator.scy);
initMetadataForObject(EntityMaps, 'EntityMaps');
initMetadataForObject(KsoupEntities, 'KsoupEntities');
initMetadataForClass(LookupTranslator, 'LookupTranslator');
initMetadataForClass(CodePointTranslator, 'CodePointTranslator');
initMetadataForClass(NumericEntityDecoder$Option, 'Option');
initMetadataForCompanion(NumericEntityDecoder$Companion);
initMetadataForClass(NumericEntityDecoder, 'NumericEntityDecoder');
initMetadataForCompanion(NumericEntityEncoder$Companion);
initMetadataForClass(NumericEntityEncoder, 'NumericEntityEncoder', NumericEntityEncoder.dd0);
initMetadataForClass(UnicodeUnpairedSurrogateRemover, 'UnicodeUnpairedSurrogateRemover', UnicodeUnpairedSurrogateRemover.jcz);
initMetadataForObject(CharsUtils, 'CharsUtils');
//endregion
//region block: init
NumericEntityDecoder$Option$static_init_state = 1;
NumericEntityDecoder$static_init_state = 1;
NumericEntityEncoder$Companion$instance = new NumericEntityEncoder$Companion();
CharsUtils$instance = new CharsUtils();
//endregion
//region block: exports
export {
  KsoupEntities$getInstance as KsoupEntities$getInstance2uk64ed1ilq7h,
};
//endregion

//# sourceMappingURL=Ksoup-ksoup-entities.mjs.map
