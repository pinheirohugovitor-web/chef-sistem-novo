/* Chef Sistem — versão de arquivo único. Contém as bibliotecas acorn e JSZip (MIT) e todo o sistema. */
window.CHEF_LOCAL = true;

;/* ===== acorn.js ===== */
(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.acorn = {}));
})(this, (function (exports) { 'use strict';

  // This file was generated. Do not modify manually!
  var astralIdentifierCodes = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 7, 9, 32, 4, 318, 1, 78, 5, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 68, 8, 2, 0, 3, 0, 2, 3, 2, 4, 2, 0, 15, 1, 83, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 7, 19, 58, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 199, 7, 137, 9, 54, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 55, 9, 266, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 10, 5350, 0, 7, 14, 11465, 27, 2343, 9, 87, 9, 39, 4, 60, 6, 26, 9, 535, 9, 470, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4178, 9, 519, 45, 3, 22, 543, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 1418, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 245, 1, 2, 9, 233, 0, 3, 0, 8, 1, 6, 0, 475, 6, 110, 6, 6, 9, 4759, 9, 787719, 239];

  // This file was generated. Do not modify manually!
  var astralIdentifierStartCodes = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 4, 51, 13, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 8, 70, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 7, 25, 39, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 39, 27, 10, 22, 251, 41, 7, 1, 17, 5, 57, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 31, 9, 2, 0, 3, 0, 2, 37, 2, 0, 26, 0, 2, 0, 45, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 200, 32, 32, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 24, 43, 261, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 110, 18, 195, 2637, 96, 16, 1071, 18, 5, 26, 3994, 6, 582, 6842, 29, 1763, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 433, 44, 212, 63, 33, 24, 3, 24, 45, 74, 6, 0, 67, 12, 65, 1, 2, 0, 15, 4, 10, 7381, 42, 31, 98, 114, 8702, 3, 2, 6, 2, 1, 2, 290, 16, 0, 30, 2, 3, 0, 15, 3, 9, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 339, 3, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 30, 7, 5, 262, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 229, 29, 3, 0, 208, 30, 2, 2, 2, 1, 2, 6, 3, 4, 10, 1, 225, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4381, 3, 5773, 3, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 8489];

  // This file was generated. Do not modify manually!
  var nonASCIIidentifierChars = "\u200c\u200d\xb7\u0300-\u036f\u0387\u0483-\u0487\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u0669\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7\u06e8\u06ea-\u06ed\u06f0-\u06f9\u0711\u0730-\u074a\u07a6-\u07b0\u07c0-\u07c9\u07eb-\u07f3\u07fd\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0859-\u085b\u0897-\u089f\u08ca-\u08e1\u08e3-\u0903\u093a-\u093c\u093e-\u094f\u0951-\u0957\u0962\u0963\u0966-\u096f\u0981-\u0983\u09bc\u09be-\u09c4\u09c7\u09c8\u09cb-\u09cd\u09d7\u09e2\u09e3\u09e6-\u09ef\u09fe\u0a01-\u0a03\u0a3c\u0a3e-\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a66-\u0a71\u0a75\u0a81-\u0a83\u0abc\u0abe-\u0ac5\u0ac7-\u0ac9\u0acb-\u0acd\u0ae2\u0ae3\u0ae6-\u0aef\u0afa-\u0aff\u0b01-\u0b03\u0b3c\u0b3e-\u0b44\u0b47\u0b48\u0b4b-\u0b4d\u0b55-\u0b57\u0b62\u0b63\u0b66-\u0b6f\u0b82\u0bbe-\u0bc2\u0bc6-\u0bc8\u0bca-\u0bcd\u0bd7\u0be6-\u0bef\u0c00-\u0c04\u0c3c\u0c3e-\u0c44\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0c66-\u0c6f\u0c81-\u0c83\u0cbc\u0cbe-\u0cc4\u0cc6-\u0cc8\u0cca-\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0ce6-\u0cef\u0cf3\u0d00-\u0d03\u0d3b\u0d3c\u0d3e-\u0d44\u0d46-\u0d48\u0d4a-\u0d4d\u0d57\u0d62\u0d63\u0d66-\u0d6f\u0d81-\u0d83\u0dca\u0dcf-\u0dd4\u0dd6\u0dd8-\u0ddf\u0de6-\u0def\u0df2\u0df3\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0e50-\u0e59\u0eb1\u0eb4-\u0ebc\u0ec8-\u0ece\u0ed0-\u0ed9\u0f18\u0f19\u0f20-\u0f29\u0f35\u0f37\u0f39\u0f3e\u0f3f\u0f71-\u0f84\u0f86\u0f87\u0f8d-\u0f97\u0f99-\u0fbc\u0fc6\u102b-\u103e\u1040-\u1049\u1056-\u1059\u105e-\u1060\u1062-\u1064\u1067-\u106d\u1071-\u1074\u1082-\u108d\u108f-\u109d\u135d-\u135f\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17b4-\u17d3\u17dd\u17e0-\u17e9\u180b-\u180d\u180f-\u1819\u18a9\u1920-\u192b\u1930-\u193b\u1946-\u194f\u19d0-\u19da\u1a17-\u1a1b\u1a55-\u1a5e\u1a60-\u1a7c\u1a7f-\u1a89\u1a90-\u1a99\u1ab0-\u1abd\u1abf-\u1add\u1ae0-\u1aeb\u1b00-\u1b04\u1b34-\u1b44\u1b50-\u1b59\u1b6b-\u1b73\u1b80-\u1b82\u1ba1-\u1bad\u1bb0-\u1bb9\u1be6-\u1bf3\u1c24-\u1c37\u1c40-\u1c49\u1c50-\u1c59\u1cd0-\u1cd2\u1cd4-\u1ce8\u1ced\u1cf4\u1cf7-\u1cf9\u1dc0-\u1dff\u200c\u200d\u203f\u2040\u2054\u20d0-\u20dc\u20e1\u20e5-\u20f0\u2cef-\u2cf1\u2d7f\u2de0-\u2dff\u302a-\u302f\u3099\u309a\u30fb\ua620-\ua629\ua66f\ua674-\ua67d\ua69e\ua69f\ua6f0\ua6f1\ua802\ua806\ua80b\ua823-\ua827\ua82c\ua880\ua881\ua8b4-\ua8c5\ua8d0-\ua8d9\ua8e0-\ua8f1\ua8ff-\ua909\ua926-\ua92d\ua947-\ua953\ua980-\ua983\ua9b3-\ua9c0\ua9d0-\ua9d9\ua9e5\ua9f0-\ua9f9\uaa29-\uaa36\uaa43\uaa4c\uaa4d\uaa50-\uaa59\uaa7b-\uaa7d\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uaaeb-\uaaef\uaaf5\uaaf6\uabe3-\uabea\uabec\uabed\uabf0-\uabf9\ufb1e\ufe00-\ufe0f\ufe20-\ufe2f\ufe33\ufe34\ufe4d-\ufe4f\uff10-\uff19\uff3f\uff65";

  // This file was generated. Do not modify manually!
  var nonASCIIidentifierStartChars = "\xaa\xb5\xba\xc0-\xd6\xd8-\xf6\xf8-\u02c1\u02c6-\u02d1\u02e0-\u02e4\u02ec\u02ee\u0370-\u0374\u0376\u0377\u037a-\u037d\u037f\u0386\u0388-\u038a\u038c\u038e-\u03a1\u03a3-\u03f5\u03f7-\u0481\u048a-\u052f\u0531-\u0556\u0559\u0560-\u0588\u05d0-\u05ea\u05ef-\u05f2\u0620-\u064a\u066e\u066f\u0671-\u06d3\u06d5\u06e5\u06e6\u06ee\u06ef\u06fa-\u06fc\u06ff\u0710\u0712-\u072f\u074d-\u07a5\u07b1\u07ca-\u07ea\u07f4\u07f5\u07fa\u0800-\u0815\u081a\u0824\u0828\u0840-\u0858\u0860-\u086a\u0870-\u0887\u0889-\u088f\u08a0-\u08c9\u0904-\u0939\u093d\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098c\u098f\u0990\u0993-\u09a8\u09aa-\u09b0\u09b2\u09b6-\u09b9\u09bd\u09ce\u09dc\u09dd\u09df-\u09e1\u09f0\u09f1\u09fc\u0a05-\u0a0a\u0a0f\u0a10\u0a13-\u0a28\u0a2a-\u0a30\u0a32\u0a33\u0a35\u0a36\u0a38\u0a39\u0a59-\u0a5c\u0a5e\u0a72-\u0a74\u0a85-\u0a8d\u0a8f-\u0a91\u0a93-\u0aa8\u0aaa-\u0ab0\u0ab2\u0ab3\u0ab5-\u0ab9\u0abd\u0ad0\u0ae0\u0ae1\u0af9\u0b05-\u0b0c\u0b0f\u0b10\u0b13-\u0b28\u0b2a-\u0b30\u0b32\u0b33\u0b35-\u0b39\u0b3d\u0b5c\u0b5d\u0b5f-\u0b61\u0b71\u0b83\u0b85-\u0b8a\u0b8e-\u0b90\u0b92-\u0b95\u0b99\u0b9a\u0b9c\u0b9e\u0b9f\u0ba3\u0ba4\u0ba8-\u0baa\u0bae-\u0bb9\u0bd0\u0c05-\u0c0c\u0c0e-\u0c10\u0c12-\u0c28\u0c2a-\u0c39\u0c3d\u0c58-\u0c5a\u0c5c\u0c5d\u0c60\u0c61\u0c80\u0c85-\u0c8c\u0c8e-\u0c90\u0c92-\u0ca8\u0caa-\u0cb3\u0cb5-\u0cb9\u0cbd\u0cdc-\u0cde\u0ce0\u0ce1\u0cf1\u0cf2\u0d04-\u0d0c\u0d0e-\u0d10\u0d12-\u0d3a\u0d3d\u0d4e\u0d54-\u0d56\u0d5f-\u0d61\u0d7a-\u0d7f\u0d85-\u0d96\u0d9a-\u0db1\u0db3-\u0dbb\u0dbd\u0dc0-\u0dc6\u0e01-\u0e30\u0e32\u0e33\u0e40-\u0e46\u0e81\u0e82\u0e84\u0e86-\u0e8a\u0e8c-\u0ea3\u0ea5\u0ea7-\u0eb0\u0eb2\u0eb3\u0ebd\u0ec0-\u0ec4\u0ec6\u0edc-\u0edf\u0f00\u0f40-\u0f47\u0f49-\u0f6c\u0f88-\u0f8c\u1000-\u102a\u103f\u1050-\u1055\u105a-\u105d\u1061\u1065\u1066\u106e-\u1070\u1075-\u1081\u108e\u10a0-\u10c5\u10c7\u10cd\u10d0-\u10fa\u10fc-\u1248\u124a-\u124d\u1250-\u1256\u1258\u125a-\u125d\u1260-\u1288\u128a-\u128d\u1290-\u12b0\u12b2-\u12b5\u12b8-\u12be\u12c0\u12c2-\u12c5\u12c8-\u12d6\u12d8-\u1310\u1312-\u1315\u1318-\u135a\u1380-\u138f\u13a0-\u13f5\u13f8-\u13fd\u1401-\u166c\u166f-\u167f\u1681-\u169a\u16a0-\u16ea\u16ee-\u16f8\u1700-\u1711\u171f-\u1731\u1740-\u1751\u1760-\u176c\u176e-\u1770\u1780-\u17b3\u17d7\u17dc\u1820-\u1878\u1880-\u18a8\u18aa\u18b0-\u18f5\u1900-\u191e\u1950-\u196d\u1970-\u1974\u1980-\u19ab\u19b0-\u19c9\u1a00-\u1a16\u1a20-\u1a54\u1aa7\u1b05-\u1b33\u1b45-\u1b4c\u1b83-\u1ba0\u1bae\u1baf\u1bba-\u1be5\u1c00-\u1c23\u1c4d-\u1c4f\u1c5a-\u1c7d\u1c80-\u1c8a\u1c90-\u1cba\u1cbd-\u1cbf\u1ce9-\u1cec\u1cee-\u1cf3\u1cf5\u1cf6\u1cfa\u1d00-\u1dbf\u1e00-\u1f15\u1f18-\u1f1d\u1f20-\u1f45\u1f48-\u1f4d\u1f50-\u1f57\u1f59\u1f5b\u1f5d\u1f5f-\u1f7d\u1f80-\u1fb4\u1fb6-\u1fbc\u1fbe\u1fc2-\u1fc4\u1fc6-\u1fcc\u1fd0-\u1fd3\u1fd6-\u1fdb\u1fe0-\u1fec\u1ff2-\u1ff4\u1ff6-\u1ffc\u2071\u207f\u2090-\u209c\u2102\u2107\u210a-\u2113\u2115\u2118-\u211d\u2124\u2126\u2128\u212a-\u2139\u213c-\u213f\u2145-\u2149\u214e\u2160-\u2188\u2c00-\u2ce4\u2ceb-\u2cee\u2cf2\u2cf3\u2d00-\u2d25\u2d27\u2d2d\u2d30-\u2d67\u2d6f\u2d80-\u2d96\u2da0-\u2da6\u2da8-\u2dae\u2db0-\u2db6\u2db8-\u2dbe\u2dc0-\u2dc6\u2dc8-\u2dce\u2dd0-\u2dd6\u2dd8-\u2dde\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303c\u3041-\u3096\u309b-\u309f\u30a1-\u30fa\u30fc-\u30ff\u3105-\u312f\u3131-\u318e\u31a0-\u31bf\u31f0-\u31ff\u3400-\u4dbf\u4e00-\ua48c\ua4d0-\ua4fd\ua500-\ua60c\ua610-\ua61f\ua62a\ua62b\ua640-\ua66e\ua67f-\ua69d\ua6a0-\ua6ef\ua717-\ua71f\ua722-\ua788\ua78b-\ua7dc\ua7f1-\ua801\ua803-\ua805\ua807-\ua80a\ua80c-\ua822\ua840-\ua873\ua882-\ua8b3\ua8f2-\ua8f7\ua8fb\ua8fd\ua8fe\ua90a-\ua925\ua930-\ua946\ua960-\ua97c\ua984-\ua9b2\ua9cf\ua9e0-\ua9e4\ua9e6-\ua9ef\ua9fa-\ua9fe\uaa00-\uaa28\uaa40-\uaa42\uaa44-\uaa4b\uaa60-\uaa76\uaa7a\uaa7e-\uaaaf\uaab1\uaab5\uaab6\uaab9-\uaabd\uaac0\uaac2\uaadb-\uaadd\uaae0-\uaaea\uaaf2-\uaaf4\uab01-\uab06\uab09-\uab0e\uab11-\uab16\uab20-\uab26\uab28-\uab2e\uab30-\uab5a\uab5c-\uab69\uab70-\uabe2\uac00-\ud7a3\ud7b0-\ud7c6\ud7cb-\ud7fb\uf900-\ufa6d\ufa70-\ufad9\ufb00-\ufb06\ufb13-\ufb17\ufb1d\ufb1f-\ufb28\ufb2a-\ufb36\ufb38-\ufb3c\ufb3e\ufb40\ufb41\ufb43\ufb44\ufb46-\ufbb1\ufbd3-\ufd3d\ufd50-\ufd8f\ufd92-\ufdc7\ufdf0-\ufdfb\ufe70-\ufe74\ufe76-\ufefc\uff21-\uff3a\uff41-\uff5a\uff66-\uffbe\uffc2-\uffc7\uffca-\uffcf\uffd2-\uffd7\uffda-\uffdc";

  // These are a run-length and offset encoded representation of the
  // >0xffff code points that are a valid part of identifiers. The
  // offset starts at 0x10000, and each pair of numbers represents an
  // offset to the next range, and then a size of the range.

  // Reserved word lists for various dialects of the language

  var reservedWords = {
    3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
    5: "class enum extends super const export import",
    6: "enum",
    strict: "implements interface let package private protected public static yield",
    strictBind: "eval arguments"
  };

  // And the keywords

  var ecma5AndLessKeywords = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this";

  var keywords$1 = {
    5: ecma5AndLessKeywords,
    "5module": ecma5AndLessKeywords + " export import",
    6: ecma5AndLessKeywords + " const class extends export import super"
  };

  var keywordRelationalOperator = /^in(stanceof)?$/;

  // ## Character categories

  var nonASCIIidentifierStart = new RegExp("[" + nonASCIIidentifierStartChars + "]");
  var nonASCIIidentifier = new RegExp("[" + nonASCIIidentifierStartChars + nonASCIIidentifierChars + "]");

  // This has a complexity linear to the value of the code. The
  // assumption is that looking up astral identifier characters is
  // rare.
  function isInAstralSet(code, set) {
    var pos = 0x10000;
    for (var i = 0; i < set.length; i += 2) {
      pos += set[i];
      if (pos > code) { return false }
      pos += set[i + 1];
      if (pos >= code) { return true }
    }
    return false
  }

  // Test whether a given character code starts an identifier.

  function isIdentifierStart(code, astral) {
    if (code < 65) { return code === 36 }
    if (code < 91) { return true }
    if (code < 97) { return code === 95 }
    if (code < 123) { return true }
    if (code <= 0xffff) { return code >= 0xaa && nonASCIIidentifierStart.test(String.fromCharCode(code)) }
    if (astral === false) { return false }
    return isInAstralSet(code, astralIdentifierStartCodes)
  }

  // Test whether a given character is part of an identifier.

  function isIdentifierChar(code, astral) {
    if (code < 48) { return code === 36 }
    if (code < 58) { return true }
    if (code < 65) { return false }
    if (code < 91) { return true }
    if (code < 97) { return code === 95 }
    if (code < 123) { return true }
    if (code <= 0xffff) { return code >= 0xaa && nonASCIIidentifier.test(String.fromCharCode(code)) }
    if (astral === false) { return false }
    return isInAstralSet(code, astralIdentifierStartCodes) || isInAstralSet(code, astralIdentifierCodes)
  }

  // ## Token types

  // The assignment of fine-grained, information-carrying type objects
  // allows the tokenizer to store the information it has about a
  // token in a way that is very cheap for the parser to look up.

  // All token type variables start with an underscore, to make them
  // easy to recognize.

  // The `beforeExpr` property is used to disambiguate between regular
  // expressions and divisions. It is set on all token types that can
  // be followed by an expression (thus, a slash after them would be a
  // regular expression).
  //
  // The `startsExpr` property is used to check if the token ends a
  // `yield` expression. It is set on all token types that either can
  // directly start an expression (like a quotation mark) or can
  // continue an expression (like the body of a string).
  //
  // `isLoop` marks a keyword as starting a loop, which is important
  // to know when parsing a label, in order to allow or disallow
  // continue jumps to that label.

  var TokenType = function TokenType(label, conf) {
    if ( conf === void 0 ) conf = {};

    this.label = label;
    this.keyword = conf.keyword;
    this.beforeExpr = !!conf.beforeExpr;
    this.startsExpr = !!conf.startsExpr;
    this.isLoop = !!conf.isLoop;
    this.isAssign = !!conf.isAssign;
    this.prefix = !!conf.prefix;
    this.postfix = !!conf.postfix;
    this.binop = conf.binop || null;
    this.updateContext = null;
  };

  function binop(name, prec) {
    return new TokenType(name, {beforeExpr: true, binop: prec})
  }
  var beforeExpr = {beforeExpr: true}, startsExpr = {startsExpr: true};

  // Map keyword names to token types.

  var keywords = {};

  // Succinct definitions of keyword token types
  function kw(name, options) {
    if ( options === void 0 ) options = {};

    options.keyword = name;
    return keywords[name] = new TokenType(name, options)
  }

  var types$1 = {
    num: new TokenType("num", startsExpr),
    regexp: new TokenType("regexp", startsExpr),
    string: new TokenType("string", startsExpr),
    name: new TokenType("name", startsExpr),
    privateId: new TokenType("privateId", startsExpr),
    eof: new TokenType("eof"),

    // Punctuation token types.
    bracketL: new TokenType("[", {beforeExpr: true, startsExpr: true}),
    bracketR: new TokenType("]"),
    braceL: new TokenType("{", {beforeExpr: true, startsExpr: true}),
    braceR: new TokenType("}"),
    parenL: new TokenType("(", {beforeExpr: true, startsExpr: true}),
    parenR: new TokenType(")"),
    comma: new TokenType(",", beforeExpr),
    semi: new TokenType(";", beforeExpr),
    colon: new TokenType(":", beforeExpr),
    dot: new TokenType("."),
    question: new TokenType("?", beforeExpr),
    questionDot: new TokenType("?."),
    arrow: new TokenType("=>", beforeExpr),
    template: new TokenType("template"),
    invalidTemplate: new TokenType("invalidTemplate"),
    ellipsis: new TokenType("...", beforeExpr),
    backQuote: new TokenType("`", startsExpr),
    dollarBraceL: new TokenType("${", {beforeExpr: true, startsExpr: true}),

    // Operators. These carry several kinds of properties to help the
    // parser use them properly (the presence of these properties is
    // what categorizes them as operators).
    //
    // `binop`, when present, specifies that this operator is a binary
    // operator, and will refer to its precedence.
    //
    // `prefix` and `postfix` mark the operator as a prefix or postfix
    // unary operator.
    //
    // `isAssign` marks all of `=`, `+=`, `-=` etcetera, which act as
    // binary operators with a very low precedence, that should result
    // in AssignmentExpression nodes.

    eq: new TokenType("=", {beforeExpr: true, isAssign: true}),
    assign: new TokenType("_=", {beforeExpr: true, isAssign: true}),
    incDec: new TokenType("++/--", {prefix: true, postfix: true, startsExpr: true}),
    prefix: new TokenType("!/~", {beforeExpr: true, prefix: true, startsExpr: true}),
    logicalOR: binop("||", 1),
    logicalAND: binop("&&", 2),
    bitwiseOR: binop("|", 3),
    bitwiseXOR: binop("^", 4),
    bitwiseAND: binop("&", 5),
    equality: binop("==/!=/===/!==", 6),
    relational: binop("</>/<=/>=", 7),
    bitShift: binop("<</>>/>>>", 8),
    plusMin: new TokenType("+/-", {beforeExpr: true, binop: 9, prefix: true, startsExpr: true}),
    modulo: binop("%", 10),
    star: binop("*", 10),
    slash: binop("/", 10),
    starstar: new TokenType("**", {beforeExpr: true}),
    coalesce: binop("??", 1),

    // Keyword token types.
    _break: kw("break"),
    _case: kw("case", beforeExpr),
    _catch: kw("catch"),
    _continue: kw("continue"),
    _debugger: kw("debugger"),
    _default: kw("default", beforeExpr),
    _do: kw("do", {isLoop: true, beforeExpr: true}),
    _else: kw("else", beforeExpr),
    _finally: kw("finally"),
    _for: kw("for", {isLoop: true}),
    _function: kw("function", startsExpr),
    _if: kw("if"),
    _return: kw("return", beforeExpr),
    _switch: kw("switch"),
    _throw: kw("throw", beforeExpr),
    _try: kw("try"),
    _var: kw("var"),
    _const: kw("const"),
    _while: kw("while", {isLoop: true}),
    _with: kw("with"),
    _new: kw("new", {beforeExpr: true, startsExpr: true}),
    _this: kw("this", startsExpr),
    _super: kw("super", startsExpr),
    _class: kw("class", startsExpr),
    _extends: kw("extends", beforeExpr),
    _export: kw("export"),
    _import: kw("import", startsExpr),
    _null: kw("null", startsExpr),
    _true: kw("true", startsExpr),
    _false: kw("false", startsExpr),
    _in: kw("in", {beforeExpr: true, binop: 7}),
    _instanceof: kw("instanceof", {beforeExpr: true, binop: 7}),
    _typeof: kw("typeof", {beforeExpr: true, prefix: true, startsExpr: true}),
    _void: kw("void", {beforeExpr: true, prefix: true, startsExpr: true}),
    _delete: kw("delete", {beforeExpr: true, prefix: true, startsExpr: true})
  };

  // Matches a whole line break (where CRLF is considered a single
  // line break). Used to count lines.

  var lineBreak = /\r\n?|\n|\u2028|\u2029/;
  var lineBreakG = new RegExp(lineBreak.source, "g");

  function isNewLine(code) {
    return code === 10 || code === 13 || code === 0x2028 || code === 0x2029
  }

  function nextLineBreak(code, from, end) {
    if ( end === void 0 ) end = code.length;

    for (var i = from; i < end; i++) {
      var next = code.charCodeAt(i);
      if (isNewLine(next))
        { return i < end - 1 && next === 13 && code.charCodeAt(i + 1) === 10 ? i + 2 : i + 1 }
    }
    return -1
  }

  var nonASCIIwhitespace = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/;

  var skipWhiteSpace = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;

  var ref = Object.prototype;
  var hasOwnProperty = ref.hasOwnProperty;
  var toString = ref.toString;

  var hasOwn = Object.hasOwn || (function (obj, propName) { return (
    hasOwnProperty.call(obj, propName)
  ); });

  var isArray = Array.isArray || (function (obj) { return (
    toString.call(obj) === "[object Array]"
  ); });

  var regexpCache = Object.create(null);

  function wordsRegexp(words) {
    return regexpCache[words] || (regexpCache[words] = new RegExp("^(?:" + words.replace(/ /g, "|") + ")$"))
  }

  function codePointToString(code) {
    // UTF-16 Decoding
    if (code <= 0xFFFF) { return String.fromCharCode(code) }
    code -= 0x10000;
    return String.fromCharCode((code >> 10) + 0xD800, (code & 1023) + 0xDC00)
  }

  var loneSurrogate = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;

  // These are used when `options.locations` is on, for the
  // `startLoc` and `endLoc` properties.

  var Position = function Position(line, col) {
    this.line = line;
    this.column = col;
  };

  Position.prototype.offset = function offset (n) {
    return new Position(this.line, this.column + n)
  };

  var SourceLocation = function SourceLocation(p, start, end) {
    this.start = start;
    this.end = end;
    if (p.sourceFile !== null) { this.source = p.sourceFile; }
  };

  // The `getLineInfo` function is mostly useful when the
  // `locations` option is off (for performance reasons) and you
  // want to find the line/column position for a given character
  // offset. `input` should be the code string that the offset refers
  // into.

  function getLineInfo(input, offset) {
    for (var line = 1, cur = 0;;) {
      var nextBreak = nextLineBreak(input, cur, offset);
      if (nextBreak < 0) { return new Position(line, offset - cur) }
      ++line;
      cur = nextBreak;
    }
  }

  // A second argument must be given to configure the parser process.
  // These options are recognized (only `ecmaVersion` is required):

  var defaultOptions = {
    // `ecmaVersion` indicates the ECMAScript version to parse. Must be
    // either 3, 5, 6 (or 2015), 7 (2016), 8 (2017), 9 (2018), 10
    // (2019), 11 (2020), 12 (2021), 13 (2022), 14 (2023), or `"latest"`
    // (the latest version the library supports). This influences
    // support for strict mode, the set of reserved words, and support
    // for new syntax features.
    ecmaVersion: null,
    // `sourceType` indicates the mode the code should be parsed in.
    // Can be either `"script"`, `"module"` or `"commonjs"`. This influences global
    // strict mode and parsing of `import` and `export` declarations.
    sourceType: "script",
    // When set to true, enable strict parsing mode even if `sourceType`
    // is `"script"`.
    strict: false,
    // `onInsertedSemicolon` can be a callback that will be called when
    // a semicolon is automatically inserted. It will be passed the
    // position of the inserted semicolon as an offset, and if
    // `locations` is enabled, it is given the location as a `{line,
    // column}` object as second argument.
    onInsertedSemicolon: null,
    // `onTrailingComma` is similar to `onInsertedSemicolon`, but for
    // trailing commas.
    onTrailingComma: null,
    // By default, reserved words are only enforced if ecmaVersion >= 5.
    // Set `allowReserved` to a boolean value to explicitly turn this on
    // an off. When this option has the value "never", reserved words
    // and keywords can also not be used as property names.
    allowReserved: null,
    // When enabled, a return at the top level is not considered an
    // error.
    allowReturnOutsideFunction: false,
    // When enabled, import/export statements are not constrained to
    // appearing at the top of the program, and an import.meta expression
    // in a script isn't considered an error.
    allowImportExportEverywhere: false,
    // By default, await identifiers are allowed to appear at the top-level scope only if ecmaVersion >= 2022.
    // When enabled, await identifiers are allowed to appear at the top-level scope,
    // but they are still not allowed in non-async functions.
    allowAwaitOutsideFunction: null,
    // When enabled, super identifiers are not constrained to
    // appearing in methods and do not raise an error when they appear elsewhere.
    allowSuperOutsideMethod: null,
    // When enabled, hashbang directive in the beginning of file is
    // allowed and treated as a line comment. Enabled by default when
    // `ecmaVersion` >= 2023.
    allowHashBang: false,
    // By default, the parser will verify that private properties are
    // only used in places where they are valid and have been declared.
    // Set this to false to turn such checks off.
    checkPrivateFields: true,
    // When `locations` is on, `loc` properties holding objects with
    // `start` and `end` properties in `{line, column}` form (with
    // line being 1-based and column 0-based) will be attached to the
    // nodes.
    locations: false,
    // Pass an optional `{line, column}` object to use for the start of
    // the parse. This is mostly useful when using `parseExpressionAt`
    // with `locations: true`, to prevent the parser from having to
    // determine the line position at the start position.
    startLocation: null,
    // A function can be passed as `onToken` option, which will
    // cause Acorn to call that function with object in the same
    // format as tokens returned from `tokenizer().getToken()`. Note
    // that you are not allowed to call the parser from the
    // callback—that will corrupt its internal state.
    onToken: null,
    // A function can be passed as `onComment` option, which will
    // cause Acorn to call that function with `(block, text, start,
    // end)` parameters whenever a comment is skipped. `block` is a
    // boolean indicating whether this is a block (`/* */`) comment,
    // `text` is the content of the comment, and `start` and `end` are
    // character offsets that denote the start and end of the comment.
    // When the `locations` option is on, two more parameters are
    // passed, the full `{line, column}` locations of the start and
    // end of the comments. Note that you are not allowed to call the
    // parser from the callback—that will corrupt its internal state.
    // When this option has an array as value, objects representing the
    // comments are pushed to it.
    onComment: null,
    // Nodes have their start and end characters offsets recorded in
    // `start` and `end` properties (directly on the node, rather than
    // the `loc` object, which holds line/column data. To also add a
    // [semi-standardized][range] `range` property holding a `[start,
    // end]` array with the same numbers, set the `ranges` option to
    // `true`.
    //
    // [range]: https://bugzilla.mozilla.org/show_bug.cgi?id=745678
    ranges: false,
    // It is possible to parse multiple files into a single AST by
    // passing the tree produced by parsing the first file as
    // `program` option in subsequent parses. This will add the
    // toplevel forms of the parsed file to the `Program` (top) node
    // of an existing parse tree.
    program: null,
    // When `locations` is on, you can pass this to record the source
    // file in every node's `loc` object.
    sourceFile: null,
    // This value, if given, is stored in every node, whether
    // `locations` is on or off.
    directSourceFile: null,
    // When enabled, parenthesized expressions are represented by
    // (non-standard) ParenthesizedExpression nodes
    preserveParens: false
  };

  // Interpret and default an options object

  var warnedAboutEcmaVersion = false;

  function getOptions(opts) {
    var options = {};

    for (var opt in defaultOptions)
      { options[opt] = opts && hasOwn(opts, opt) ? opts[opt] : defaultOptions[opt]; }

    if (options.ecmaVersion === "latest") {
      options.ecmaVersion = 1e8;
    } else if (options.ecmaVersion == null) {
      if (!warnedAboutEcmaVersion && typeof console === "object" && console.warn) {
        warnedAboutEcmaVersion = true;
        console.warn("Since Acorn 8.0.0, options.ecmaVersion is required.\nDefaulting to 2020, but this will stop working in the future.");
      }
      options.ecmaVersion = 11;
    } else if (options.ecmaVersion >= 2015) {
      options.ecmaVersion -= 2009;
    }

    if (options.allowReserved == null)
      { options.allowReserved = options.ecmaVersion < 5; }

    if (!opts || opts.allowHashBang == null)
      { options.allowHashBang = options.ecmaVersion >= 14; }

    if (isArray(options.onToken)) {
      var tokens = options.onToken;
      options.onToken = function (token) { return tokens.push(token); };
    }
    if (isArray(options.onComment))
      { options.onComment = pushComment(options, options.onComment); }

    if (options.sourceType === "commonjs" && options.allowAwaitOutsideFunction)
      { throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs") }

    return options
  }

  function pushComment(options, array) {
    return function(block, text, start, end, startLoc, endLoc) {
      var comment = {
        type: block ? "Block" : "Line",
        value: text,
        start: start,
        end: end
      };
      if (options.locations)
        { comment.loc = new SourceLocation(this, startLoc, endLoc); }
      if (options.ranges)
        { comment.range = [start, end]; }
      array.push(comment);
    }
  }

  // Each scope gets a bitset that may contain these flags
  var
      SCOPE_TOP = 1,
      SCOPE_FUNCTION = 2,
      SCOPE_ASYNC = 4,
      SCOPE_GENERATOR = 8,
      SCOPE_ARROW = 16,
      SCOPE_SIMPLE_CATCH = 32,
      SCOPE_SUPER = 64,
      SCOPE_DIRECT_SUPER = 128,
      SCOPE_CLASS_STATIC_BLOCK = 256,
      SCOPE_CLASS_FIELD_INIT = 512,
      SCOPE_SWITCH = 1024,
      SCOPE_VAR = SCOPE_TOP | SCOPE_FUNCTION | SCOPE_CLASS_STATIC_BLOCK;

  function functionFlags(async, generator) {
    return SCOPE_FUNCTION | (async ? SCOPE_ASYNC : 0) | (generator ? SCOPE_GENERATOR : 0)
  }

  // Used in checkLVal* and declareName to determine the type of a binding
  var
      BIND_NONE = 0, // Not a binding
      BIND_VAR = 1, // Var-style binding
      BIND_LEXICAL = 2, // Let- or const-style binding
      BIND_FUNCTION = 3, // Function declaration
      BIND_SIMPLE_CATCH = 4, // Simple (identifier pattern) catch binding
      BIND_OUTSIDE = 5; // Special case for function names as bound inside the function

  var Parser = function Parser(options, input, startPos) {
    this.options = options = getOptions(options);
    this.sourceFile = options.sourceFile;
    this.keywords = wordsRegexp(keywords$1[options.ecmaVersion >= 6 ? 6 : options.sourceType === "module" ? "5module" : 5]);
    var reserved = "";
    if (options.allowReserved !== true) {
      reserved = reservedWords[options.ecmaVersion >= 6 ? 6 : options.ecmaVersion === 5 ? 5 : 3];
      if (options.sourceType === "module") { reserved += " await"; }
    }
    this.reservedWords = wordsRegexp(reserved);
    var reservedStrict = (reserved ? reserved + " " : "") + reservedWords.strict;
    this.reservedWordsStrict = wordsRegexp(reservedStrict);
    this.reservedWordsStrictBind = wordsRegexp(reservedStrict + " " + reservedWords.strictBind);
    this.input = String(input);

    // Used to signal to callers of `readWord1` whether the word
    // contained any escape sequences. This is needed because words with
    // escape sequences must not be interpreted as keywords.
    this.containsEsc = false;

    // Set up token state

    // The current position of the tokenizer in the input.
    this.pos = startPos || 0;
    this.curLine = 1;
    if (options.startLocation) {
      this.lineStart = this.pos - options.startLocation.column;
      this.curLine = options.startLocation.line;
    } else if (startPos) {
      this.lineStart = this.input.lastIndexOf("\n", startPos - 1) + 1;
      if (this.options.locations)
        { this.curLine = this.input.slice(0, this.lineStart).split(lineBreak).length; }
    } else {
      this.lineStart = 0;
    }

    // Properties of the current token:
    // Its type
    this.type = types$1.eof;
    // For tokens that include more information than their type, the value
    this.value = null;
    // Its start and end offset
    this.start = this.end = this.pos;
    // And, if locations are used, the {line, column} object
    // corresponding to those offsets
    this.startLoc = this.endLoc = this.curPosition();

    // Position information for the previous token
    this.lastTokEndLoc = this.lastTokStartLoc = null;
    this.lastTokStart = this.lastTokEnd = this.pos;

    // The context stack is used to superficially track syntactic
    // context to predict whether a regular expression is allowed in a
    // given position.
    this.context = this.initialContext();
    this.exprAllowed = true;

    // Figure out if it's a module code.
    this.inModule = options.sourceType === "module";
    this.strict = this.inModule || options.strict === true || this.strictDirective(this.pos);

    // Used to signify the start of a potential arrow function
    this.potentialArrowAt = -1;
    this.potentialArrowInForAwait = false;

    // Positions to delayed-check that yield/await does not exist in default parameters.
    this.yieldPos = this.awaitPos = this.awaitIdentPos = 0;
    // Labels in scope.
    this.labels = [];
    // Thus-far undefined exports.
    this.undefinedExports = Object.create(null);

    // If enabled, skip leading hashbang line.
    if (this.pos === 0 && options.allowHashBang && this.input.slice(0, 2) === "#!")
      { this.skipLineComment(2); }

    // Scope tracking for duplicate variable names (see scope.js)
    this.scopeStack = [];
    this.enterScope(
      this.options.sourceType === "commonjs"
        // In commonjs, the top-level scope behaves like a function scope
        ? SCOPE_FUNCTION
        : SCOPE_TOP
    );

    // For RegExp validation
    this.regexpState = null;

    // The stack of private names.
    // Each element has two properties: 'declared' and 'used'.
    // When it exited from the outermost class definition, all used private names must be declared.
    this.privateNameStack = [];
  };

  var prototypeAccessors = { inFunction: { configurable: true },inGenerator: { configurable: true },inAsync: { configurable: true },canAwait: { configurable: true },allowReturn: { configurable: true },allowSuper: { configurable: true },allowDirectSuper: { configurable: true },treatFunctionsAsVar: { configurable: true },allowNewDotTarget: { configurable: true },allowUsing: { configurable: true },inClassStaticBlock: { configurable: true } };

  Parser.prototype.parse = function parse () {
      var this$1$1 = this;

    var node = this.options.program || this.startNode();
    this.nextToken();
    return this.catchStackOverflow(function () { return this$1$1.parseTopLevel(node); })
  };

  prototypeAccessors.inFunction.get = function () { return (this.currentVarScope().flags & SCOPE_FUNCTION) > 0 };

  prototypeAccessors.inGenerator.get = function () { return (this.currentVarScope().flags & SCOPE_GENERATOR) > 0 };

  prototypeAccessors.inAsync.get = function () { return (this.currentVarScope().flags & SCOPE_ASYNC) > 0 };

  prototypeAccessors.canAwait.get = function () {
    for (var i = this.scopeStack.length - 1; i >= 0; i--) {
      var ref = this.scopeStack[i];
        var flags = ref.flags;
      if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT)) { return false }
      if (flags & SCOPE_FUNCTION) { return (flags & SCOPE_ASYNC) > 0 }
    }
    return (this.inModule && this.options.ecmaVersion >= 13) || this.options.allowAwaitOutsideFunction
  };

  prototypeAccessors.allowReturn.get = function () {
    if (this.inFunction) { return true }
    if (this.options.allowReturnOutsideFunction && this.currentVarScope().flags & SCOPE_TOP) { return true }
    return false
  };

  prototypeAccessors.allowSuper.get = function () {
    var ref = this.currentThisScope();
      var flags = ref.flags;
    return (flags & SCOPE_SUPER) > 0 || this.options.allowSuperOutsideMethod
  };

  prototypeAccessors.allowDirectSuper.get = function () { return (this.currentThisScope().flags & SCOPE_DIRECT_SUPER) > 0 };

  prototypeAccessors.treatFunctionsAsVar.get = function () { return this.treatFunctionsAsVarInScope(this.currentScope()) };

  prototypeAccessors.allowNewDotTarget.get = function () {
    for (var i = this.scopeStack.length - 1; i >= 0; i--) {
      var ref = this.scopeStack[i];
        var flags = ref.flags;
      if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT) ||
          ((flags & SCOPE_FUNCTION) && !(flags & SCOPE_ARROW))) { return true }
    }
    return false
  };

  prototypeAccessors.allowUsing.get = function () {
    var ref = this.currentScope();
      var flags = ref.flags;
    if (flags & SCOPE_SWITCH) { return false }
    if (!this.inModule && flags & SCOPE_TOP) { return false }
    return true
  };

  prototypeAccessors.inClassStaticBlock.get = function () {
    return (this.currentVarScope().flags & SCOPE_CLASS_STATIC_BLOCK) > 0
  };

  Parser.extend = function extend () {
      var plugins = [], len = arguments.length;
      while ( len-- ) plugins[ len ] = arguments[ len ];

    var cls = this;
    for (var i = 0; i < plugins.length; i++) { cls = plugins[i](cls); }
    return cls
  };

  Parser.parse = function parse (input, options) {
    return new this(options, input).parse()
  };

  Parser.parseExpressionAt = function parseExpressionAt (input, pos, options) {
    var parser = new this(options, input, pos);
    parser.nextToken();
    return parser.parseExpression()
  };

  Parser.tokenizer = function tokenizer (input, options) {
    return new this(options, input)
  };

  Object.defineProperties( Parser.prototype, prototypeAccessors );

  var pp$9 = Parser.prototype;

  // ## Parser utilities

  var literal = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;
  pp$9.strictDirective = function(start) {
    if (this.options.ecmaVersion < 5) { return false }
    for (;;) {
      // Try to find string literal.
      skipWhiteSpace.lastIndex = start;
      start += skipWhiteSpace.exec(this.input)[0].length;
      var match = literal.exec(this.input.slice(start));
      if (!match) { return false }
      if ((match[1] || match[2]) === "use strict") {
        skipWhiteSpace.lastIndex = start + match[0].length;
        var spaceAfter = skipWhiteSpace.exec(this.input), end = spaceAfter.index + spaceAfter[0].length;
        var next = this.input.charAt(end);
        return next === ";" || next === "}" ||
          (lineBreak.test(spaceAfter[0]) &&
           !(/[(`.[+\-/*%<>=,?^&]/.test(next) || next === "!" && this.input.charAt(end + 1) === "="))
      }
      start += match[0].length;

      // Skip semicolon, if any.
      skipWhiteSpace.lastIndex = start;
      start += skipWhiteSpace.exec(this.input)[0].length;
      if (this.input[start] === ";")
        { start++; }
    }
  };

  // Predicate that tests whether the next token is of the given
  // type, and if yes, consumes it as a side effect.

  pp$9.eat = function(type) {
    if (this.type === type) {
      this.next();
      return true
    } else {
      return false
    }
  };

  // Tests whether parsed token is a contextual keyword.

  pp$9.isContextual = function(name) {
    return this.type === types$1.name && this.value === name && !this.containsEsc
  };

  // Consumes contextual keyword if possible.

  pp$9.eatContextual = function(name) {
    if (!this.isContextual(name)) { return false }
    this.next();
    return true
  };

  pp$9.catchStackOverflow = function(f) {
    try {
      return f()
    } catch (e) {
      if (e instanceof Error && (/\bstack\b.*\b(exceeded|overflow)\b/i.test(e.message) || /\btoo much recursion\b/i.test(e.message)))
        { this.raise(this.start, "Not enough stack space to parse input"); }
      else
        { throw e }
    }
  };

  // Asserts that following token is given contextual keyword.

  pp$9.expectContextual = function(name) {
    if (!this.eatContextual(name)) { this.unexpected(); }
  };

  // Test whether a semicolon can be inserted at the current position.

  pp$9.canInsertSemicolon = function() {
    return this.type === types$1.eof ||
      this.type === types$1.braceR ||
      lineBreak.test(this.input.slice(this.lastTokEnd, this.start))
  };

  pp$9.insertSemicolon = function() {
    if (this.canInsertSemicolon()) {
      if (this.options.onInsertedSemicolon)
        { this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc); }
      return true
    }
  };

  // Consume a semicolon, or, failing that, see if we are allowed to
  // pretend that there is a semicolon at this position.

  pp$9.semicolon = function() {
    if (!this.eat(types$1.semi) && !this.insertSemicolon()) { this.unexpected(); }
  };

  pp$9.afterTrailingComma = function(tokType, notNext) {
    if (this.type === tokType) {
      if (this.options.onTrailingComma)
        { this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc); }
      if (!notNext)
        { this.next(); }
      return true
    }
  };

  // Expect a token of a given type. If found, consume it, otherwise,
  // raise an unexpected token error.

  pp$9.expect = function(type) {
    this.eat(type) || this.unexpected();
  };

  // Raise an unexpected token error.

  pp$9.unexpected = function(pos) {
    this.raise(pos != null ? pos : this.start, "Unexpected token");
  };

  var DestructuringErrors = function DestructuringErrors() {
    this.shorthandAssign =
    this.trailingComma =
    this.parenthesizedAssign =
    this.parenthesizedBind =
    this.doubleProto =
      -1;
  };

  pp$9.checkPatternErrors = function(refDestructuringErrors, isAssign) {
    if (!refDestructuringErrors) { return }
    if (refDestructuringErrors.trailingComma > -1)
      { this.raiseRecoverable(refDestructuringErrors.trailingComma, "Comma is not permitted after the rest element"); }
    var parens = isAssign ? refDestructuringErrors.parenthesizedAssign : refDestructuringErrors.parenthesizedBind;
    if (parens > -1) { this.raiseRecoverable(parens, isAssign ? "Assigning to rvalue" : "Parenthesized pattern"); }
  };

  pp$9.checkExpressionErrors = function(refDestructuringErrors, andThrow) {
    if (!refDestructuringErrors) { return false }
    var shorthandAssign = refDestructuringErrors.shorthandAssign;
    var doubleProto = refDestructuringErrors.doubleProto;
    if (!andThrow) { return shorthandAssign >= 0 || doubleProto >= 0 }
    if (shorthandAssign >= 0)
      { this.raise(shorthandAssign, "Shorthand property assignments are valid only in destructuring patterns"); }
    if (doubleProto >= 0)
      { this.raiseRecoverable(doubleProto, "Redefinition of __proto__ property"); }
  };

  pp$9.checkYieldAwaitInDefaultParams = function() {
    if (this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos))
      { this.raise(this.yieldPos, "Yield expression cannot be a default value"); }
    if (this.awaitPos)
      { this.raise(this.awaitPos, "Await expression cannot be a default value"); }
  };

  pp$9.isSimpleAssignTarget = function(expr) {
    if (expr.type === "ParenthesizedExpression")
      { return this.isSimpleAssignTarget(expr.expression) }
    return expr.type === "Identifier" || expr.type === "MemberExpression"
  };

  var pp$8 = Parser.prototype;

  // ### Statement parsing

  // Parse a program. Initializes the parser, reads any number of
  // statements, and wraps them in a Program node.  Optionally takes a
  // `program` argument.  If present, the statements will be appended
  // to its body instead of creating a new node.

  pp$8.parseTopLevel = function(node) {
    var exports$1 = Object.create(null);
    if (!node.body) { node.body = []; }
    while (this.type !== types$1.eof) {
      var stmt = this.parseStatement(null, true, exports$1);
      node.body.push(stmt);
    }
    if (this.inModule)
      { for (var i = 0, list = Object.keys(this.undefinedExports); i < list.length; i += 1)
        {
          var name = list[i];

          this.raiseRecoverable(this.undefinedExports[name].start, ("Export '" + name + "' is not defined"));
        } }
    this.adaptDirectivePrologue(node.body);
    this.next();
    node.sourceType = this.options.sourceType === "commonjs" ? "script" : this.options.sourceType;
    return this.finishNode(node, "Program")
  };

  var loopLabel = {kind: "loop"}, switchLabel = {kind: "switch"};

  pp$8.isLet = function(context) {
    if (this.options.ecmaVersion < 6 || !this.isContextual("let")) { return false }
    skipWhiteSpace.lastIndex = this.pos;
    var skip = skipWhiteSpace.exec(this.input);
    var next = this.pos + skip[0].length, nextCh = this.fullCharCodeAt(next);
    // For ambiguous cases, determine if a LexicalDeclaration (or only a
    // Statement) is allowed here. If context is not empty then only a Statement
    // is allowed. However, `let [` is an explicit negative lookahead for
    // ExpressionStatement, so special-case it first.
    if (nextCh === 91 || nextCh === 92) { return true } // '[', '\'
    if (context) { return false }

    if (nextCh === 123) { return true } // '{'
    if (isIdentifierStart(nextCh)) {
      var start = next;
      do { next += nextCh <= 0xffff ? 1 : 2; }
      while (isIdentifierChar(nextCh = this.fullCharCodeAt(next)))
      if (nextCh === 92) { return true }
      var ident = this.input.slice(start, next);
      if (!keywordRelationalOperator.test(ident)) { return true }
    }
    return false
  };

  // check 'async [no LineTerminator here] function'
  // - 'async /*foo*/ function' is OK.
  // - 'async /*\n*/ function' is invalid.
  pp$8.isAsyncFunction = function() {
    if (this.options.ecmaVersion < 8 || !this.isContextual("async"))
      { return false }

    skipWhiteSpace.lastIndex = this.pos;
    var skip = skipWhiteSpace.exec(this.input);
    var next = this.pos + skip[0].length, after;
    return !lineBreak.test(this.input.slice(this.pos, next)) &&
      this.input.slice(next, next + 8) === "function" &&
      (next + 8 === this.input.length ||
       !(isIdentifierChar(after = this.fullCharCodeAt(next + 8)) || after === 92 /* '\' */))
  };

  pp$8.isUsingKeyword = function(isAwaitUsing, isFor) {
    if (this.options.ecmaVersion < 17 || !this.isContextual(isAwaitUsing ? "await" : "using"))
      { return false }

    skipWhiteSpace.lastIndex = this.pos;
    var skip = skipWhiteSpace.exec(this.input);
    var next = this.pos + skip[0].length;

    if (lineBreak.test(this.input.slice(this.pos, next))) { return false }

    if (isAwaitUsing) {
      var usingEndPos = next + 5 /* using */, after;
      if (this.input.slice(next, usingEndPos) !== "using" ||
        usingEndPos === this.input.length ||
        isIdentifierChar(after = this.fullCharCodeAt(usingEndPos)) ||
        after === 92 /* '\' */
      ) { return false }

      skipWhiteSpace.lastIndex = usingEndPos;
      var skipAfterUsing = skipWhiteSpace.exec(this.input);
      next = usingEndPos + skipAfterUsing[0].length;
      if (skipAfterUsing && lineBreak.test(this.input.slice(usingEndPos, next))) { return false }
    }

    var ch = this.fullCharCodeAt(next);
    if (!isIdentifierStart(ch) && ch !== 92 /* '\' */) { return false }
    var idStart = next;
    do { next += ch <= 0xffff ? 1 : 2; }
    while (isIdentifierChar(ch = this.fullCharCodeAt(next)))
    if (ch === 92) { return true }
    var id = this.input.slice(idStart, next);
    if (keywordRelationalOperator.test(id)) { return false }
    if (isFor && !isAwaitUsing && id === "of") {
      // Look ahead for using declaration with initializer, i.e., `for (using of = ...)`
      skipWhiteSpace.lastIndex = next;
      var skipAfterOf = skipWhiteSpace.exec(this.input);
      next = next + skipAfterOf[0].length;
      if (this.input.charCodeAt(next) !== 61 /* '=' */ ||
        // Check for ==, === and => operators
        (ch = this.input.charCodeAt(next + 1)) === 61 /* '=' */ || ch === 62 /* '>' */) {
        return false
      }
    }
    return true
  };

  pp$8.isAwaitUsing = function(isFor) {
    return this.isUsingKeyword(true, isFor)
  };

  pp$8.isUsing = function(isFor) {
    return this.isUsingKeyword(false, isFor)
  };

  // Parse a single statement.
  //
  // If expecting a statement and finding a slash operator, parse a
  // regular expression literal. This is to handle cases like
  // `if (foo) /blah/.exec(foo)`, where looking at the previous token
  // does not help.

  pp$8.parseStatement = function(context, topLevel, exports$1) {
    var starttype = this.type, node = this.startNode(), kind;

    if (this.isLet(context)) {
      starttype = types$1._var;
      kind = "let";
    }

    // Most types of statements are recognized by the keyword they
    // start with. Many are trivial to parse, some require a bit of
    // complexity.

    switch (starttype) {
    case types$1._break: case types$1._continue: return this.parseBreakContinueStatement(node, starttype.keyword)
    case types$1._debugger: return this.parseDebuggerStatement(node)
    case types$1._do: return this.parseDoStatement(node)
    case types$1._for: return this.parseForStatement(node)
    case types$1._function:
      // Function as sole body of either an if statement or a labeled statement
      // works, but not when it is part of a labeled statement that is the sole
      // body of an if statement.
      if ((context && (this.strict || context !== "if" && context !== "label")) && this.options.ecmaVersion >= 6) { this.unexpected(); }
      return this.parseFunctionStatement(node, false, !context)
    case types$1._class:
      if (context) { this.unexpected(); }
      return this.parseClass(node, true)
    case types$1._if: return this.parseIfStatement(node)
    case types$1._return: return this.parseReturnStatement(node)
    case types$1._switch: return this.parseSwitchStatement(node)
    case types$1._throw: return this.parseThrowStatement(node)
    case types$1._try: return this.parseTryStatement(node)
    case types$1._const: case types$1._var:
      kind = kind || this.value;
      if (context && kind !== "var") { this.unexpected(); }
      return this.parseVarStatement(node, kind)
    case types$1._while: return this.parseWhileStatement(node)
    case types$1._with: return this.parseWithStatement(node)
    case types$1.braceL: return this.parseBlock(true, node)
    case types$1.semi: return this.parseEmptyStatement(node)
    case types$1._export:
    case types$1._import:
      if (this.options.ecmaVersion > 10 && starttype === types$1._import) {
        skipWhiteSpace.lastIndex = this.pos;
        var skip = skipWhiteSpace.exec(this.input);
        var next = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next);
        if (nextCh === 40 || nextCh === 46) // '(' or '.'
          { return this.parseExpressionStatement(node, this.parseExpression()) }
      }

      if (!this.options.allowImportExportEverywhere) {
        if (!topLevel)
          { this.raise(this.start, "'import' and 'export' may only appear at the top level"); }
        if (!this.inModule)
          { this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'"); }
      }
      return starttype === types$1._import ? this.parseImport(node) : this.parseExport(node, exports$1)

      // If the statement does not start with a statement keyword or a
      // brace, it's an ExpressionStatement or LabeledStatement. We
      // simply start parsing an expression, and afterwards, if the
      // next token is a colon and the expression was a simple
      // Identifier node, we switch to interpreting it as a label.
    default:
      if (this.isAsyncFunction()) {
        if (context) { this.unexpected(); }
        this.next();
        return this.parseFunctionStatement(node, true, !context)
      }

      var usingKind = this.isAwaitUsing(false) ? "await using" : this.isUsing(false) ? "using" : null;
      if (usingKind) {
        if (!this.allowUsing) {
          this.raise(this.start, "Using declaration cannot appear in the top level when source type is `script` or in the bare case statement");
        }
        if (context) {
          // Cases like `for (;;) using x = ...;`, `if (true) await using x = ...;`, etc. are not allowed.
          this.raise(this.start, "Using declaration is not allowed in single-statement positions");
        }
        if (usingKind === "await using") {
          if (!this.canAwait) {
            this.raise(this.start, "Await using cannot appear outside of async function");
          }
          this.next();
        }
        this.next();
        this.parseVar(node, false, usingKind);
        this.semicolon();
        return this.finishNode(node, "VariableDeclaration")
      }

      var maybeName = this.value, expr = this.parseExpression();
      if (starttype === types$1.name && expr.type === "Identifier" && this.eat(types$1.colon))
        { return this.parseLabeledStatement(node, maybeName, expr, context) }
      else { return this.parseExpressionStatement(node, expr) }
    }
  };

  pp$8.parseBreakContinueStatement = function(node, keyword) {
    var isBreak = keyword === "break";
    this.next();
    if (this.eat(types$1.semi) || this.insertSemicolon()) { node.label = null; }
    else if (this.type !== types$1.name) { this.unexpected(); }
    else {
      node.label = this.parseIdent();
      this.semicolon();
    }

    // Verify that there is an actual destination to break or
    // continue to.
    var i = 0;
    for (; i < this.labels.length; ++i) {
      var lab = this.labels[i];
      if (node.label == null || lab.name === node.label.name) {
        if (lab.kind != null && (isBreak || lab.kind === "loop")) { break }
        if (node.label && isBreak) { break }
      }
    }
    if (i === this.labels.length) { this.raise(node.start, "Unsyntactic " + keyword); }
    return this.finishNode(node, isBreak ? "BreakStatement" : "ContinueStatement")
  };

  pp$8.parseDebuggerStatement = function(node) {
    this.next();
    this.semicolon();
    return this.finishNode(node, "DebuggerStatement")
  };

  pp$8.parseDoStatement = function(node) {
    this.next();
    this.labels.push(loopLabel);
    node.body = this.parseStatement("do");
    this.labels.pop();
    this.expect(types$1._while);
    node.test = this.parseParenExpression();
    if (this.options.ecmaVersion >= 6)
      { this.eat(types$1.semi); }
    else
      { this.semicolon(); }
    return this.finishNode(node, "DoWhileStatement")
  };

  // Disambiguating between a `for` and a `for`/`in` or `for`/`of`
  // loop is non-trivial. Basically, we have to parse the init `var`
  // statement or expression, disallowing the `in` operator (see
  // the second parameter to `parseExpression`), and then check
  // whether the next token is `in` or `of`. When there is no init
  // part (semicolon immediately after the opening parenthesis), it
  // is a regular `for` loop.

  pp$8.parseForStatement = function(node) {
    this.next();
    var awaitAt = (this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await")) ? this.lastTokStart : -1;
    this.labels.push(loopLabel);
    this.enterScope(0);
    this.expect(types$1.parenL);
    if (this.type === types$1.semi) {
      if (awaitAt > -1) { this.unexpected(awaitAt); }
      return this.parseFor(node, null)
    }
    var isLet = this.isLet();
    if (this.type === types$1._var || this.type === types$1._const || isLet) {
      var init$1 = this.startNode(), kind = isLet ? "let" : this.value;
      this.next();
      this.parseVar(init$1, true, kind);
      this.finishNode(init$1, "VariableDeclaration");
      return this.parseForAfterInit(node, init$1, awaitAt)
    }
    var startsWithLet = this.isContextual("let"), isForOf = false;

    var usingKind = this.isUsing(true) ? "using" : this.isAwaitUsing(true) ? "await using" : null;
    if (usingKind) {
      var init$2 = this.startNode();
      this.next();
      if (usingKind === "await using") {
        if (!this.canAwait) {
          this.raise(this.start, "Await using cannot appear outside of async function");
        }
        this.next();
      }
      this.parseVar(init$2, true, usingKind);
      this.finishNode(init$2, "VariableDeclaration");
      return this.parseForAfterInit(node, init$2, awaitAt)
    }
    var containsEsc = this.containsEsc;
    var refDestructuringErrors = new DestructuringErrors;
    var initPos = this.start;
    var init = awaitAt > -1
      ? this.parseExprSubscripts(refDestructuringErrors, "await")
      : this.parseExpression(true, refDestructuringErrors);
    if (this.type === types$1._in || (isForOf = this.options.ecmaVersion >= 6 && this.isContextual("of"))) {
      if (awaitAt > -1) { // implies `ecmaVersion >= 9` (see declaration of awaitAt)
        if (this.type === types$1._in) { this.unexpected(awaitAt); }
        node.await = true;
      } else if (isForOf && this.options.ecmaVersion >= 8) {
        if (init.start === initPos && !containsEsc && init.type === "Identifier" && init.name === "async") { this.unexpected(); }
        else if (this.options.ecmaVersion >= 9) { node.await = false; }
      }
      if (startsWithLet && isForOf) { this.raise(init.start, "The left-hand side of a for-of loop may not start with 'let'."); }
      this.toAssignable(init, false, refDestructuringErrors);
      this.checkLValPattern(init);
      return this.parseForIn(node, init)
    } else {
      this.checkExpressionErrors(refDestructuringErrors, true);
    }
    if (awaitAt > -1) { this.unexpected(awaitAt); }
    return this.parseFor(node, init)
  };

  // Helper method to parse for loop after variable initialization
  pp$8.parseForAfterInit = function(node, init, awaitAt) {
    if ((this.type === types$1._in || (this.options.ecmaVersion >= 6 && this.isContextual("of"))) && init.declarations.length === 1) {
      if (this.type === types$1._in) {
        if ((init.kind === "using" || init.kind === "await using") && !init.declarations[0].init) {
          this.raise(this.start, "Using declaration is not allowed in for-in loops");
        }
        if (this.options.ecmaVersion >= 9 && awaitAt > -1) { this.unexpected(awaitAt); }
      } else if (this.options.ecmaVersion >= 9) { node.await = awaitAt > -1; }
      return this.parseForIn(node, init)
    }
    if (awaitAt > -1) { this.unexpected(awaitAt); }
    return this.parseFor(node, init)
  };

  pp$8.parseFunctionStatement = function(node, isAsync, declarationPosition) {
    this.next();
    return this.parseFunction(node, FUNC_STATEMENT | (declarationPosition ? 0 : FUNC_HANGING_STATEMENT), false, isAsync)
  };

  pp$8.parseIfStatement = function(node) {
    this.next();
    node.test = this.parseParenExpression();
    // allow function declarations in branches, but only in non-strict mode
    node.consequent = this.parseStatement("if");
    node.alternate = this.eat(types$1._else) ? this.parseStatement("if") : null;
    return this.finishNode(node, "IfStatement")
  };

  pp$8.parseReturnStatement = function(node) {
    if (!this.allowReturn)
      { this.raise(this.start, "'return' outside of function"); }
    this.next();

    // In `return` (and `break`/`continue`), the keywords with
    // optional arguments, we eagerly look for a semicolon or the
    // possibility to insert one.

    if (this.eat(types$1.semi) || this.insertSemicolon()) { node.argument = null; }
    else { node.argument = this.parseExpression(); this.semicolon(); }
    return this.finishNode(node, "ReturnStatement")
  };

  pp$8.parseSwitchStatement = function(node) {
    this.next();
    node.discriminant = this.parseParenExpression();
    node.cases = [];
    this.expect(types$1.braceL);
    this.labels.push(switchLabel);
    this.enterScope(SCOPE_SWITCH);

    // Statements under must be grouped (by label) in SwitchCase
    // nodes. `cur` is used to keep the node that we are currently
    // adding statements to.

    var cur;
    for (var sawDefault = false; this.type !== types$1.braceR;) {
      if (this.type === types$1._case || this.type === types$1._default) {
        var isCase = this.type === types$1._case;
        if (cur) { this.finishNode(cur, "SwitchCase"); }
        node.cases.push(cur = this.startNode());
        cur.consequent = [];
        this.next();
        if (isCase) {
          cur.test = this.parseExpression();
        } else {
          if (sawDefault) { this.raiseRecoverable(this.lastTokStart, "Multiple default clauses"); }
          sawDefault = true;
          cur.test = null;
        }
        this.expect(types$1.colon);
      } else {
        if (!cur) { this.unexpected(); }
        cur.consequent.push(this.parseStatement(null));
      }
    }
    this.exitScope();
    if (cur) { this.finishNode(cur, "SwitchCase"); }
    this.next(); // Closing brace
    this.labels.pop();
    return this.finishNode(node, "SwitchStatement")
  };

  pp$8.parseThrowStatement = function(node) {
    this.next();
    if (lineBreak.test(this.input.slice(this.lastTokEnd, this.start)))
      { this.raise(this.lastTokEnd, "Illegal newline after throw"); }
    node.argument = this.parseExpression();
    this.semicolon();
    return this.finishNode(node, "ThrowStatement")
  };

  // Reused empty array added for node fields that are always empty.

  var empty$1 = [];

  pp$8.parseCatchClauseParam = function() {
    var param = this.parseBindingAtom();
    var simple = param.type === "Identifier";
    this.enterScope(simple ? SCOPE_SIMPLE_CATCH : 0);
    this.checkLValPattern(param, simple ? BIND_SIMPLE_CATCH : BIND_LEXICAL);
    this.expect(types$1.parenR);

    return param
  };

  pp$8.parseTryStatement = function(node) {
    this.next();
    node.block = this.parseBlock();
    node.handler = null;
    if (this.type === types$1._catch) {
      var clause = this.startNode();
      this.next();
      if (this.eat(types$1.parenL)) {
        clause.param = this.parseCatchClauseParam();
      } else {
        if (this.options.ecmaVersion < 10) { this.unexpected(); }
        clause.param = null;
        this.enterScope(0);
      }
      clause.body = this.parseBlock(false);
      this.exitScope();
      node.handler = this.finishNode(clause, "CatchClause");
    }
    node.finalizer = this.eat(types$1._finally) ? this.parseBlock() : null;
    if (!node.handler && !node.finalizer)
      { this.raise(node.start, "Missing catch or finally clause"); }
    return this.finishNode(node, "TryStatement")
  };

  pp$8.parseVarStatement = function(node, kind, allowMissingInitializer) {
    this.next();
    this.parseVar(node, false, kind, allowMissingInitializer);
    this.semicolon();
    return this.finishNode(node, "VariableDeclaration")
  };

  pp$8.parseWhileStatement = function(node) {
    this.next();
    node.test = this.parseParenExpression();
    this.labels.push(loopLabel);
    node.body = this.parseStatement("while");
    this.labels.pop();
    return this.finishNode(node, "WhileStatement")
  };

  pp$8.parseWithStatement = function(node) {
    if (this.strict) { this.raise(this.start, "'with' in strict mode"); }
    this.next();
    node.object = this.parseParenExpression();
    node.body = this.parseStatement("with");
    return this.finishNode(node, "WithStatement")
  };

  pp$8.parseEmptyStatement = function(node) {
    this.next();
    return this.finishNode(node, "EmptyStatement")
  };

  pp$8.parseLabeledStatement = function(node, maybeName, expr, context) {
    for (var i$1 = 0, list = this.labels; i$1 < list.length; i$1 += 1)
      {
      var label = list[i$1];

      if (label.name === maybeName)
        { this.raise(expr.start, "Label '" + maybeName + "' is already declared");
    } }
    var kind = this.type.isLoop ? "loop" : this.type === types$1._switch ? "switch" : null;
    for (var i = this.labels.length - 1; i >= 0; i--) {
      var label$1 = this.labels[i];
      if (label$1.statementStart === node.start) {
        // Update information about previous labels on this node
        label$1.statementStart = this.start;
        label$1.kind = kind;
      } else { break }
    }
    this.labels.push({name: maybeName, kind: kind, statementStart: this.start});
    node.body = this.parseStatement(context ? context.indexOf("label") === -1 ? context + "label" : context : "label");
    this.labels.pop();
    node.label = expr;
    return this.finishNode(node, "LabeledStatement")
  };

  pp$8.parseExpressionStatement = function(node, expr) {
    node.expression = expr;
    this.semicolon();
    return this.finishNode(node, "ExpressionStatement")
  };

  // Parse a semicolon-enclosed block of statements, handling `"use
  // strict"` declarations when `allowStrict` is true (used for
  // function bodies).

  pp$8.parseBlock = function(createNewLexicalScope, node, exitStrict) {
    if ( createNewLexicalScope === void 0 ) createNewLexicalScope = true;
    if ( node === void 0 ) node = this.startNode();

    node.body = [];
    this.expect(types$1.braceL);
    if (createNewLexicalScope) { this.enterScope(0); }
    while (this.type !== types$1.braceR) {
      var stmt = this.parseStatement(null);
      node.body.push(stmt);
    }
    if (exitStrict) { this.strict = false; }
    this.next();
    if (createNewLexicalScope) { this.exitScope(); }
    return this.finishNode(node, "BlockStatement")
  };

  // Parse a regular `for` loop. The disambiguation code in
  // `parseStatement` will already have parsed the init statement or
  // expression.

  pp$8.parseFor = function(node, init) {
    node.init = init;
    this.expect(types$1.semi);
    node.test = this.type === types$1.semi ? null : this.parseExpression();
    this.expect(types$1.semi);
    node.update = this.type === types$1.parenR ? null : this.parseExpression();
    this.expect(types$1.parenR);
    node.body = this.parseStatement("for");
    this.exitScope();
    this.labels.pop();
    return this.finishNode(node, "ForStatement")
  };

  // Parse a `for`/`in` and `for`/`of` loop, which are almost
  // same from parser's perspective.

  pp$8.parseForIn = function(node, init) {
    var isForIn = this.type === types$1._in;
    this.next();

    if (
      init.type === "VariableDeclaration" &&
      init.declarations[0].init != null &&
      (
        !isForIn ||
        this.options.ecmaVersion < 8 ||
        this.strict ||
        init.kind !== "var" ||
        init.declarations[0].id.type !== "Identifier"
      )
    ) {
      this.raise(
        init.start,
        ((isForIn ? "for-in" : "for-of") + " loop variable declaration may not have an initializer")
      );
    }
    node.left = init;
    node.right = isForIn ? this.parseExpression() : this.parseMaybeAssign();
    this.expect(types$1.parenR);
    node.body = this.parseStatement("for");
    this.exitScope();
    this.labels.pop();
    return this.finishNode(node, isForIn ? "ForInStatement" : "ForOfStatement")
  };

  // Parse a list of variable declarations.

  pp$8.parseVar = function(node, isFor, kind, allowMissingInitializer) {
    node.declarations = [];
    node.kind = kind;
    for (;;) {
      var decl = this.startNode();
      this.parseVarId(decl, kind);
      if (this.eat(types$1.eq)) {
        decl.init = this.parseMaybeAssign(isFor);
      } else if (!allowMissingInitializer && kind === "const" && !(this.type === types$1._in || (this.options.ecmaVersion >= 6 && this.isContextual("of")))) {
        this.unexpected();
      } else if (!allowMissingInitializer && (kind === "using" || kind === "await using") && this.options.ecmaVersion >= 17 && this.type !== types$1._in && !this.isContextual("of")) {
        this.raise(this.lastTokEnd, ("Missing initializer in " + kind + " declaration"));
      } else if (!allowMissingInitializer && decl.id.type !== "Identifier" && !(isFor && (this.type === types$1._in || this.isContextual("of")))) {
        this.raise(this.lastTokEnd, "Complex binding patterns require an initialization value");
      } else {
        decl.init = null;
      }
      node.declarations.push(this.finishNode(decl, "VariableDeclarator"));
      if (!this.eat(types$1.comma)) { break }
    }
    return node
  };

  pp$8.parseVarId = function(decl, kind) {
    decl.id = kind === "using" || kind === "await using"
      ? this.parseIdent()
      : this.parseBindingAtom();

    this.checkLValPattern(decl.id, kind === "var" ? BIND_VAR : BIND_LEXICAL, false);
  };

  var FUNC_STATEMENT = 1, FUNC_HANGING_STATEMENT = 2, FUNC_NULLABLE_ID = 4;

  // Parse a function declaration or literal (depending on the
  // `statement & FUNC_STATEMENT`).

  // Remove `allowExpressionBody` for 7.0.0, as it is only called with false
  pp$8.parseFunction = function(node, statement, allowExpressionBody, isAsync, forInit) {
    this.initFunction(node);
    if (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !isAsync) {
      if (this.type === types$1.star && (statement & FUNC_HANGING_STATEMENT))
        { this.unexpected(); }
      node.generator = this.eat(types$1.star);
    }
    if (this.options.ecmaVersion >= 8)
      { node.async = !!isAsync; }

    if (statement & FUNC_STATEMENT) {
      node.id = (statement & FUNC_NULLABLE_ID) && this.type !== types$1.name ? null : this.parseIdent();
      if (node.id && !(statement & FUNC_HANGING_STATEMENT))
        // If it is a regular function declaration in sloppy mode, then it is
        // subject to Annex B semantics (BIND_FUNCTION). Otherwise, the binding
        // mode depends on properties of the current scope (see
        // treatFunctionsAsVar).
        { this.checkLValSimple(node.id, (this.strict || node.generator || node.async) ? this.treatFunctionsAsVar ? BIND_VAR : BIND_LEXICAL : BIND_FUNCTION); }
    }

    var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;
    this.enterScope(functionFlags(node.async, node.generator));

    if (!(statement & FUNC_STATEMENT))
      { node.id = this.type === types$1.name ? this.parseIdent() : null; }

    this.parseFunctionParams(node);
    this.parseFunctionBody(node, allowExpressionBody, false, forInit);

    this.yieldPos = oldYieldPos;
    this.awaitPos = oldAwaitPos;
    this.awaitIdentPos = oldAwaitIdentPos;
    return this.finishNode(node, (statement & FUNC_STATEMENT) ? "FunctionDeclaration" : "FunctionExpression")
  };

  pp$8.parseFunctionParams = function(node) {
    this.expect(types$1.parenL);
    node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
    this.checkYieldAwaitInDefaultParams();
  };

  // Parse a class declaration or literal (depending on the
  // `isStatement` parameter).

  pp$8.parseClass = function(node, isStatement) {
    this.next();

    // ecma-262 14.6 Class Definitions
    // A class definition is always strict mode code.
    var oldStrict = this.strict;
    this.strict = true;

    this.parseClassId(node, isStatement);
    this.parseClassSuper(node);
    var privateNameMap = this.enterClassBody();
    var classBody = this.startNode();
    var hadConstructor = false;
    classBody.body = [];
    this.expect(types$1.braceL);
    while (this.type !== types$1.braceR) {
      var element = this.parseClassElement(node.superClass !== null);
      if (element) {
        classBody.body.push(element);
        if (element.type === "MethodDefinition" && element.kind === "constructor") {
          if (hadConstructor) { this.raiseRecoverable(element.start, "Duplicate constructor in the same class"); }
          hadConstructor = true;
        } else if (element.key && element.key.type === "PrivateIdentifier" && isPrivateNameConflicted(privateNameMap, element)) {
          this.raiseRecoverable(element.key.start, ("Identifier '#" + (element.key.name) + "' has already been declared"));
        }
      }
    }
    this.strict = oldStrict;
    this.next();
    node.body = this.finishNode(classBody, "ClassBody");
    this.exitClassBody();
    return this.finishNode(node, isStatement ? "ClassDeclaration" : "ClassExpression")
  };

  pp$8.parseClassElement = function(constructorAllowsSuper) {
    if (this.eat(types$1.semi)) { return null }

    var ecmaVersion = this.options.ecmaVersion;
    var node = this.startNode();
    var keyName = "";
    var isGenerator = false;
    var isAsync = false;
    var kind = "method";
    var isStatic = false;

    if (this.eatContextual("static")) {
      // Parse static init block
      if (ecmaVersion >= 13 && this.eat(types$1.braceL)) {
        this.parseClassStaticBlock(node);
        return node
      }
      if (this.isClassElementNameStart() || this.type === types$1.star) {
        isStatic = true;
      } else {
        keyName = "static";
      }
    }
    node.static = isStatic;
    if (!keyName && ecmaVersion >= 8 && this.eatContextual("async")) {
      if ((this.isClassElementNameStart() || this.type === types$1.star) && !this.canInsertSemicolon()) {
        isAsync = true;
      } else {
        keyName = "async";
      }
    }
    if (!keyName && (ecmaVersion >= 9 || !isAsync) && this.eat(types$1.star)) {
      isGenerator = true;
    }
    if (!keyName && !isAsync && !isGenerator) {
      var lastValue = this.value;
      if (this.eatContextual("get") || this.eatContextual("set")) {
        if (this.isClassElementNameStart()) {
          kind = lastValue;
        } else {
          keyName = lastValue;
        }
      }
    }

    // Parse element name
    if (keyName) {
      // 'async', 'get', 'set', or 'static' were not a keyword contextually.
      // The last token is any of those. Make it the element name.
      node.computed = false;
      node.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc);
      node.key.name = keyName;
      this.finishNode(node.key, "Identifier");
    } else {
      this.parseClassElementName(node);
    }

    // Parse element value
    if (ecmaVersion < 13 || this.type === types$1.parenL || kind !== "method" || isGenerator || isAsync) {
      var isConstructor = !node.static && checkKeyName(node, "constructor");
      var allowsDirectSuper = isConstructor && constructorAllowsSuper;
      // Couldn't move this check into the 'parseClassMethod' method for backward compatibility.
      if (isConstructor && kind !== "method") { this.raise(node.key.start, "Constructor can't have get/set modifier"); }
      node.kind = isConstructor ? "constructor" : kind;
      this.parseClassMethod(node, isGenerator, isAsync, allowsDirectSuper);
    } else {
      this.parseClassField(node);
    }

    return node
  };

  pp$8.isClassElementNameStart = function() {
    return (
      this.type === types$1.name ||
      this.type === types$1.privateId ||
      this.type === types$1.num ||
      this.type === types$1.string ||
      this.type === types$1.bracketL ||
      this.type.keyword
    )
  };

  pp$8.parseClassElementName = function(element) {
    if (this.type === types$1.privateId) {
      if (this.value === "constructor") {
        this.raise(this.start, "Classes can't have an element named '#constructor'");
      }
      element.computed = false;
      element.key = this.parsePrivateIdent();
    } else {
      this.parsePropertyName(element);
    }
  };

  pp$8.parseClassMethod = function(method, isGenerator, isAsync, allowsDirectSuper) {
    // Check key and flags
    var key = method.key;
    if (method.kind === "constructor") {
      if (isGenerator) { this.raise(key.start, "Constructor can't be a generator"); }
      if (isAsync) { this.raise(key.start, "Constructor can't be an async method"); }
    } else if (method.static && checkKeyName(method, "prototype")) {
      this.raise(key.start, "Classes may not have a static property named prototype");
    }

    // Parse value
    var value = method.value = this.parseMethod(isGenerator, isAsync, allowsDirectSuper);

    // Check value
    if (method.kind === "get" && value.params.length !== 0)
      { this.raiseRecoverable(value.start, "getter should have no params"); }
    if (method.kind === "set" && value.params.length !== 1)
      { this.raiseRecoverable(value.start, "setter should have exactly one param"); }
    if (method.kind === "set" && value.params[0].type === "RestElement")
      { this.raiseRecoverable(value.params[0].start, "Setter cannot use rest params"); }

    return this.finishNode(method, "MethodDefinition")
  };

  pp$8.parseClassField = function(field) {
    if (checkKeyName(field, "constructor")) {
      this.raise(field.key.start, "Classes can't have a field named 'constructor'");
    } else if (field.static && checkKeyName(field, "prototype")) {
      this.raise(field.key.start, "Classes can't have a static field named 'prototype'");
    }

    if (this.eat(types$1.eq)) {
      // To raise SyntaxError if 'arguments' exists in the initializer.
      this.enterScope(SCOPE_CLASS_FIELD_INIT | SCOPE_SUPER);
      field.value = this.parseMaybeAssign();
      this.exitScope();
    } else {
      field.value = null;
    }
    this.semicolon();

    return this.finishNode(field, "PropertyDefinition")
  };

  pp$8.parseClassStaticBlock = function(node) {
    node.body = [];

    var oldLabels = this.labels;
    this.labels = [];
    this.enterScope(SCOPE_CLASS_STATIC_BLOCK | SCOPE_SUPER);
    while (this.type !== types$1.braceR) {
      var stmt = this.parseStatement(null);
      node.body.push(stmt);
    }
    this.next();
    this.exitScope();
    this.labels = oldLabels;

    return this.finishNode(node, "StaticBlock")
  };

  pp$8.parseClassId = function(node, isStatement) {
    if (this.type === types$1.name) {
      node.id = this.parseIdent();
      if (isStatement)
        { this.checkLValSimple(node.id, BIND_LEXICAL, false); }
    } else {
      if (isStatement === true)
        { this.unexpected(); }
      node.id = null;
    }
  };

  pp$8.parseClassSuper = function(node) {
    node.superClass = this.eat(types$1._extends) ? this.parseExprSubscripts(null, false) : null;
  };

  pp$8.enterClassBody = function() {
    var element = {declared: Object.create(null), used: []};
    this.privateNameStack.push(element);
    return element.declared
  };

  pp$8.exitClassBody = function() {
    var ref = this.privateNameStack.pop();
    var declared = ref.declared;
    var used = ref.used;
    if (!this.options.checkPrivateFields) { return }
    var len = this.privateNameStack.length;
    var parent = len === 0 ? null : this.privateNameStack[len - 1];
    for (var i = 0; i < used.length; ++i) {
      var id = used[i];
      if (!hasOwn(declared, id.name)) {
        if (parent) {
          parent.used.push(id);
        } else {
          this.raiseRecoverable(id.start, ("Private field '#" + (id.name) + "' must be declared in an enclosing class"));
        }
      }
    }
  };

  function isPrivateNameConflicted(privateNameMap, element) {
    var name = element.key.name;
    var curr = privateNameMap[name];

    var next = "true";
    if (element.type === "MethodDefinition" && (element.kind === "get" || element.kind === "set")) {
      next = (element.static ? "s" : "i") + element.kind;
    }

    // `class { get #a(){}; static set #a(_){} }` is also conflict.
    if (
      curr === "iget" && next === "iset" ||
      curr === "iset" && next === "iget" ||
      curr === "sget" && next === "sset" ||
      curr === "sset" && next === "sget"
    ) {
      privateNameMap[name] = "true";
      return false
    } else if (!curr) {
      privateNameMap[name] = next;
      return false
    } else {
      return true
    }
  }

  function checkKeyName(node, name) {
    var computed = node.computed;
    var key = node.key;
    return !computed && (
      key.type === "Identifier" && key.name === name ||
      key.type === "Literal" && key.value === name
    )
  }

  // Parses module export declaration.

  pp$8.parseExportAllDeclaration = function(node, exports$1) {
    if (this.options.ecmaVersion >= 11) {
      if (this.eatContextual("as")) {
        node.exported = this.parseModuleExportName();
        this.checkExport(exports$1, node.exported, this.lastTokStart);
      } else {
        node.exported = null;
      }
    }
    this.expectContextual("from");
    if (this.type !== types$1.string) { this.unexpected(); }
    node.source = this.parseExprAtom();
    if (this.options.ecmaVersion >= 16)
      { node.attributes = this.parseWithClause(); }
    this.semicolon();
    return this.finishNode(node, "ExportAllDeclaration")
  };

  pp$8.parseExport = function(node, exports$1) {
    this.next();
    // export * from '...'
    if (this.eat(types$1.star)) {
      return this.parseExportAllDeclaration(node, exports$1)
    }
    if (this.eat(types$1._default)) { // export default ...
      this.checkExport(exports$1, "default", this.lastTokStart);
      node.declaration = this.parseExportDefaultDeclaration();
      return this.finishNode(node, "ExportDefaultDeclaration")
    }
    // export var|const|let|function|class ...
    if (this.shouldParseExportStatement()) {
      node.declaration = this.parseExportDeclaration(node);
      if (node.declaration.type === "VariableDeclaration")
        { this.checkVariableExport(exports$1, node.declaration.declarations); }
      else
        { this.checkExport(exports$1, node.declaration.id, node.declaration.id.start); }
      node.specifiers = [];
      node.source = null;
      if (this.options.ecmaVersion >= 16)
        { node.attributes = []; }
    } else { // export { x, y as z } [from '...']
      node.declaration = null;
      node.specifiers = this.parseExportSpecifiers(exports$1);
      if (this.eatContextual("from")) {
        if (this.type !== types$1.string) { this.unexpected(); }
        node.source = this.parseExprAtom();
        if (this.options.ecmaVersion >= 16)
          { node.attributes = this.parseWithClause(); }
      } else {
        for (var i = 0, list = node.specifiers; i < list.length; i += 1) {
          // check for keywords used as local names
          var spec = list[i];

          this.checkUnreserved(spec.local);
          // check if export is defined
          this.checkLocalExport(spec.local);

          if (spec.local.type === "Literal") {
            this.raise(spec.local.start, "A string literal cannot be used as an exported binding without `from`.");
          }
        }

        node.source = null;
        if (this.options.ecmaVersion >= 16)
          { node.attributes = []; }
      }
      this.semicolon();
    }
    return this.finishNode(node, "ExportNamedDeclaration")
  };

  pp$8.parseExportDeclaration = function(node) {
    return this.parseStatement(null)
  };

  pp$8.parseExportDefaultDeclaration = function() {
    var isAsync;
    if (this.type === types$1._function || (isAsync = this.isAsyncFunction())) {
      var fNode = this.startNode();
      this.next();
      if (isAsync) { this.next(); }
      return this.parseFunction(fNode, FUNC_STATEMENT | FUNC_NULLABLE_ID, false, isAsync)
    } else if (this.type === types$1._class) {
      var cNode = this.startNode();
      return this.parseClass(cNode, "nullableID")
    } else {
      var declaration = this.parseMaybeAssign();
      this.semicolon();
      return declaration
    }
  };

  pp$8.checkExport = function(exports$1, name, pos) {
    if (!exports$1) { return }
    if (typeof name !== "string")
      { name = name.type === "Identifier" ? name.name : name.value; }
    if (hasOwn(exports$1, name))
      { this.raiseRecoverable(pos, "Duplicate export '" + name + "'"); }
    exports$1[name] = true;
  };

  pp$8.checkPatternExport = function(exports$1, pat) {
    var type = pat.type;
    if (type === "Identifier")
      { this.checkExport(exports$1, pat, pat.start); }
    else if (type === "ObjectPattern")
      { for (var i = 0, list = pat.properties; i < list.length; i += 1)
        {
          var prop = list[i];

          this.checkPatternExport(exports$1, prop);
        } }
    else if (type === "ArrayPattern")
      { for (var i$1 = 0, list$1 = pat.elements; i$1 < list$1.length; i$1 += 1) {
        var elt = list$1[i$1];

          if (elt) { this.checkPatternExport(exports$1, elt); }
      } }
    else if (type === "Property")
      { this.checkPatternExport(exports$1, pat.value); }
    else if (type === "AssignmentPattern")
      { this.checkPatternExport(exports$1, pat.left); }
    else if (type === "RestElement")
      { this.checkPatternExport(exports$1, pat.argument); }
  };

  pp$8.checkVariableExport = function(exports$1, decls) {
    if (!exports$1) { return }
    for (var i = 0, list = decls; i < list.length; i += 1)
      {
      var decl = list[i];

      this.checkPatternExport(exports$1, decl.id);
    }
  };

  pp$8.shouldParseExportStatement = function() {
    return this.type.keyword === "var" ||
      this.type.keyword === "const" ||
      this.type.keyword === "class" ||
      this.type.keyword === "function" ||
      this.isLet() ||
      this.isAsyncFunction()
  };

  // Parses a comma-separated list of module exports.

  pp$8.parseExportSpecifier = function(exports$1) {
    var node = this.startNode();
    node.local = this.parseModuleExportName();

    node.exported = this.eatContextual("as") ? this.parseModuleExportName() : node.local;
    this.checkExport(
      exports$1,
      node.exported,
      node.exported.start
    );

    return this.finishNode(node, "ExportSpecifier")
  };

  pp$8.parseExportSpecifiers = function(exports$1) {
    var nodes = [], first = true;
    // export { x, y as z } [from '...']
    this.expect(types$1.braceL);
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      nodes.push(this.parseExportSpecifier(exports$1));
    }
    return nodes
  };

  // Parses import declaration.

  pp$8.parseImport = function(node) {
    this.next();

    // import '...'
    if (this.type === types$1.string) {
      node.specifiers = empty$1;
      node.source = this.parseExprAtom();
    } else {
      node.specifiers = this.parseImportSpecifiers();
      this.expectContextual("from");
      node.source = this.type === types$1.string ? this.parseExprAtom() : this.unexpected();
    }
    if (this.options.ecmaVersion >= 16)
      { node.attributes = this.parseWithClause(); }
    this.semicolon();
    return this.finishNode(node, "ImportDeclaration")
  };

  // Parses a comma-separated list of module imports.

  pp$8.parseImportSpecifier = function() {
    var node = this.startNode();
    node.imported = this.parseModuleExportName();

    if (this.eatContextual("as")) {
      node.local = this.parseIdent();
    } else {
      this.checkUnreserved(node.imported);
      node.local = node.imported;
    }
    this.checkLValSimple(node.local, BIND_LEXICAL);

    return this.finishNode(node, "ImportSpecifier")
  };

  pp$8.parseImportDefaultSpecifier = function() {
    // import defaultObj, { x, y as z } from '...'
    var node = this.startNode();
    node.local = this.parseIdent();
    this.checkLValSimple(node.local, BIND_LEXICAL);
    return this.finishNode(node, "ImportDefaultSpecifier")
  };

  pp$8.parseImportNamespaceSpecifier = function() {
    var node = this.startNode();
    this.next();
    this.expectContextual("as");
    node.local = this.parseIdent();
    this.checkLValSimple(node.local, BIND_LEXICAL);
    return this.finishNode(node, "ImportNamespaceSpecifier")
  };

  pp$8.parseImportSpecifiers = function() {
    var nodes = [], first = true;
    if (this.type === types$1.name) {
      nodes.push(this.parseImportDefaultSpecifier());
      if (!this.eat(types$1.comma)) { return nodes }
    }
    if (this.type === types$1.star) {
      nodes.push(this.parseImportNamespaceSpecifier());
      return nodes
    }
    this.expect(types$1.braceL);
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      nodes.push(this.parseImportSpecifier());
    }
    return nodes
  };

  pp$8.parseWithClause = function() {
    var nodes = [];
    if (!this.eat(types$1._with)) {
      return nodes
    }
    this.expect(types$1.braceL);
    var attributeKeys = {};
    var first = true;
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      var attr = this.parseImportAttribute();
      var keyName = attr.key.type === "Identifier" ? attr.key.name : attr.key.value;
      if (hasOwn(attributeKeys, keyName))
        { this.raiseRecoverable(attr.key.start, "Duplicate attribute key '" + keyName + "'"); }
      attributeKeys[keyName] = true;
      nodes.push(attr);
    }
    return nodes
  };

  pp$8.parseImportAttribute = function() {
    var node = this.startNode();
    node.key = this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
    this.expect(types$1.colon);
    if (this.type !== types$1.string) {
      this.unexpected();
    }
    node.value = this.parseExprAtom();
    return this.finishNode(node, "ImportAttribute")
  };

  pp$8.parseModuleExportName = function() {
    if (this.options.ecmaVersion >= 13 && this.type === types$1.string) {
      var stringLiteral = this.parseLiteral(this.value);
      if (loneSurrogate.test(stringLiteral.value)) {
        this.raise(stringLiteral.start, "An export name cannot include a lone surrogate.");
      }
      return stringLiteral
    }
    return this.parseIdent(true)
  };

  // Set `ExpressionStatement#directive` property for directive prologues.
  pp$8.adaptDirectivePrologue = function(statements) {
    for (var i = 0; i < statements.length && this.isDirectiveCandidate(statements[i]); ++i) {
      statements[i].directive = statements[i].expression.raw.slice(1, -1);
    }
  };
  pp$8.isDirectiveCandidate = function(statement) {
    return (
      this.options.ecmaVersion >= 5 &&
      statement.type === "ExpressionStatement" &&
      statement.expression.type === "Literal" &&
      typeof statement.expression.value === "string" &&
      // Reject parenthesized strings.
      (this.input[statement.start] === "\"" || this.input[statement.start] === "'")
    )
  };

  var pp$7 = Parser.prototype;

  // Convert existing expression atom to assignable pattern
  // if possible.

  pp$7.toAssignable = function(node, isBinding, refDestructuringErrors) {
    if (this.options.ecmaVersion >= 6 && node) {
      switch (node.type) {
      case "Identifier":
        if (this.inAsync && node.name === "await")
          { this.raise(node.start, "Cannot use 'await' as identifier inside an async function"); }
        break

      case "ObjectPattern":
      case "ArrayPattern":
      case "AssignmentPattern":
      case "RestElement":
        break

      case "ObjectExpression":
        node.type = "ObjectPattern";
        if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
        for (var i = 0, list = node.properties; i < list.length; i += 1) {
          var prop = list[i];

        this.toAssignable(prop, isBinding);
          // Early error:
          //   AssignmentRestProperty[Yield, Await] :
          //     `...` DestructuringAssignmentTarget[Yield, Await]
          //
          //   It is a Syntax Error if |DestructuringAssignmentTarget| is an |ArrayLiteral| or an |ObjectLiteral|.
          if (
            prop.type === "RestElement" &&
            (prop.argument.type === "ArrayPattern" || prop.argument.type === "ObjectPattern")
          ) {
            this.raise(prop.argument.start, "Unexpected token");
          }
        }
        break

      case "Property":
        // AssignmentProperty has type === "Property"
        if (node.kind !== "init") { this.raise(node.key.start, "Object pattern can't contain getter or setter"); }
        this.toAssignable(node.value, isBinding);
        break

      case "ArrayExpression":
        node.type = "ArrayPattern";
        if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
        this.toAssignableList(node.elements, isBinding);
        break

      case "SpreadElement":
        node.type = "RestElement";
        this.toAssignable(node.argument, isBinding);
        if (node.argument.type === "AssignmentPattern")
          { this.raise(node.argument.start, "Rest elements cannot have a default value"); }
        break

      case "AssignmentExpression":
        if (node.operator !== "=") { this.raise(node.left.end, "Only '=' operator can be used for specifying default value."); }
        node.type = "AssignmentPattern";
        delete node.operator;
        this.toAssignable(node.left, isBinding);
        break

      case "ParenthesizedExpression":
        this.toAssignable(node.expression, isBinding, refDestructuringErrors);
        break

      case "ChainExpression":
        this.raiseRecoverable(node.start, "Optional chaining cannot appear in left-hand side");
        break

      case "MemberExpression":
        if (!isBinding) { break }

      default:
        this.raise(node.start, "Assigning to rvalue");
      }
    } else if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
    return node
  };

  // Convert list of expression atoms to binding list.

  pp$7.toAssignableList = function(exprList, isBinding) {
    var end = exprList.length;
    for (var i = 0; i < end; i++) {
      var elt = exprList[i];
      if (elt) { this.toAssignable(elt, isBinding); }
    }
    if (end) {
      var last = exprList[end - 1];
      if (this.options.ecmaVersion === 6 && isBinding && last && last.type === "RestElement" && last.argument.type !== "Identifier")
        { this.unexpected(last.argument.start); }
    }
    return exprList
  };

  // Parses spread element.

  pp$7.parseSpread = function(refDestructuringErrors) {
    var node = this.startNode();
    this.next();
    node.argument = this.parseMaybeAssign(false, refDestructuringErrors);
    return this.finishNode(node, "SpreadElement")
  };

  pp$7.parseRestBinding = function() {
    var node = this.startNode();
    this.next();

    // RestElement inside of a function parameter must be an identifier
    if (this.options.ecmaVersion === 6 && this.type !== types$1.name)
      { this.unexpected(); }

    node.argument = this.parseBindingAtom();

    return this.finishNode(node, "RestElement")
  };

  // Parses lvalue (assignable) atom.

  pp$7.parseBindingAtom = function() {
    if (this.options.ecmaVersion >= 6) {
      switch (this.type) {
      case types$1.bracketL:
        var node = this.startNode();
        this.next();
        node.elements = this.parseBindingList(types$1.bracketR, true, true);
        return this.finishNode(node, "ArrayPattern")

      case types$1.braceL:
        return this.parseObj(true)
      }
    }
    return this.parseIdent()
  };

  pp$7.parseBindingList = function(close, allowEmpty, allowTrailingComma, allowModifiers) {
    var elts = [], first = true;
    while (!this.eat(close)) {
      if (first) { first = false; }
      else { this.expect(types$1.comma); }
      if (allowEmpty && this.type === types$1.comma) {
        elts.push(null);
      } else if (allowTrailingComma && this.afterTrailingComma(close)) {
        break
      } else if (this.type === types$1.ellipsis) {
        var rest = this.parseRestBinding();
        this.parseBindingListItem(rest);
        elts.push(rest);
        if (this.type === types$1.comma) { this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"); }
        this.expect(close);
        break
      } else {
        elts.push(this.parseAssignableListItem(allowModifiers));
      }
    }
    return elts
  };

  pp$7.parseAssignableListItem = function(allowModifiers) {
    var elem = this.parseMaybeDefault(this.start, this.startLoc);
    this.parseBindingListItem(elem);
    return elem
  };

  pp$7.parseBindingListItem = function(param) {
    return param
  };

  // Parses assignment pattern around given atom if possible.

  pp$7.parseMaybeDefault = function(startPos, startLoc, left) {
    left = left || this.parseBindingAtom();
    if (this.options.ecmaVersion < 6 || !this.eat(types$1.eq)) { return left }
    var node = this.startNodeAt(startPos, startLoc);
    node.left = left;
    node.right = this.parseMaybeAssign();
    return this.finishNode(node, "AssignmentPattern")
  };

  // The following three functions all verify that a node is an lvalue —
  // something that can be bound, or assigned to. In order to do so, they perform
  // a variety of checks:
  //
  // - Check that none of the bound/assigned-to identifiers are reserved words.
  // - Record name declarations for bindings in the appropriate scope.
  // - Check duplicate argument names, if checkClashes is set.
  //
  // If a complex binding pattern is encountered (e.g., object and array
  // destructuring), the entire pattern is recursively checked.
  //
  // There are three versions of checkLVal*() appropriate for different
  // circumstances:
  //
  // - checkLValSimple() shall be used if the syntactic construct supports
  //   nothing other than identifiers and member expressions. Parenthesized
  //   expressions are also correctly handled. This is generally appropriate for
  //   constructs for which the spec says
  //
  //   > It is a Syntax Error if AssignmentTargetType of [the production] is not
  //   > simple.
  //
  //   It is also appropriate for checking if an identifier is valid and not
  //   defined elsewhere, like import declarations or function/class identifiers.
  //
  //   Examples where this is used include:
  //     a += …;
  //     import a from '…';
  //   where a is the node to be checked.
  //
  // - checkLValPattern() shall be used if the syntactic construct supports
  //   anything checkLValSimple() supports, as well as object and array
  //   destructuring patterns. This is generally appropriate for constructs for
  //   which the spec says
  //
  //   > It is a Syntax Error if [the production] is neither an ObjectLiteral nor
  //   > an ArrayLiteral and AssignmentTargetType of [the production] is not
  //   > simple.
  //
  //   Examples where this is used include:
  //     (a = …);
  //     const a = …;
  //     try { … } catch (a) { … }
  //   where a is the node to be checked.
  //
  // - checkLValInnerPattern() shall be used if the syntactic construct supports
  //   anything checkLValPattern() supports, as well as default assignment
  //   patterns, rest elements, and other constructs that may appear within an
  //   object or array destructuring pattern.
  //
  //   As a special case, function parameters also use checkLValInnerPattern(),
  //   as they also support defaults and rest constructs.
  //
  // These functions deliberately support both assignment and binding constructs,
  // as the logic for both is exceedingly similar. If the node is the target of
  // an assignment, then bindingType should be set to BIND_NONE. Otherwise, it
  // should be set to the appropriate BIND_* constant, like BIND_VAR or
  // BIND_LEXICAL.
  //
  // If the function is called with a non-BIND_NONE bindingType, then
  // additionally a checkClashes object may be specified to allow checking for
  // duplicate argument names. checkClashes is ignored if the provided construct
  // is an assignment (i.e., bindingType is BIND_NONE).

  pp$7.checkLValSimple = function(expr, bindingType, checkClashes) {
    if ( bindingType === void 0 ) bindingType = BIND_NONE;

    var isBind = bindingType !== BIND_NONE;

    switch (expr.type) {
    case "Identifier":
      if (this.strict && this.reservedWordsStrictBind.test(expr.name))
        { this.raiseRecoverable(expr.start, (isBind ? "Binding " : "Assigning to ") + expr.name + " in strict mode"); }
      if (isBind) {
        if (bindingType === BIND_LEXICAL && expr.name === "let")
          { this.raiseRecoverable(expr.start, "let is disallowed as a lexically bound name"); }
        if (checkClashes) {
          if (hasOwn(checkClashes, expr.name))
            { this.raiseRecoverable(expr.start, "Argument name clash"); }
          checkClashes[expr.name] = true;
        }
        if (bindingType !== BIND_OUTSIDE) { this.declareName(expr.name, bindingType, expr.start); }
      }
      break

    case "ChainExpression":
      this.raiseRecoverable(expr.start, "Optional chaining cannot appear in left-hand side");
      break

    case "MemberExpression":
      if (isBind) { this.raiseRecoverable(expr.start, "Binding member expression"); }
      break

    case "ParenthesizedExpression":
      if (isBind) { this.raiseRecoverable(expr.start, "Binding parenthesized expression"); }
      return this.checkLValSimple(expr.expression, bindingType, checkClashes)

    default:
      this.raise(expr.start, (isBind ? "Binding" : "Assigning to") + " rvalue");
    }
  };

  pp$7.checkLValPattern = function(expr, bindingType, checkClashes) {
    if ( bindingType === void 0 ) bindingType = BIND_NONE;

    switch (expr.type) {
    case "ObjectPattern":
      for (var i = 0, list = expr.properties; i < list.length; i += 1) {
        var prop = list[i];

      this.checkLValInnerPattern(prop, bindingType, checkClashes);
      }
      break

    case "ArrayPattern":
      for (var i$1 = 0, list$1 = expr.elements; i$1 < list$1.length; i$1 += 1) {
        var elem = list$1[i$1];

      if (elem) { this.checkLValInnerPattern(elem, bindingType, checkClashes); }
      }
      break

    default:
      this.checkLValSimple(expr, bindingType, checkClashes);
    }
  };

  pp$7.checkLValInnerPattern = function(expr, bindingType, checkClashes) {
    if ( bindingType === void 0 ) bindingType = BIND_NONE;

    switch (expr.type) {
    case "Property":
      // AssignmentProperty has type === "Property"
      this.checkLValInnerPattern(expr.value, bindingType, checkClashes);
      break

    case "AssignmentPattern":
      this.checkLValPattern(expr.left, bindingType, checkClashes);
      break

    case "RestElement":
      this.checkLValPattern(expr.argument, bindingType, checkClashes);
      break

    default:
      this.checkLValPattern(expr, bindingType, checkClashes);
    }
  };

  // The algorithm used to determine whether a regexp can appear at a
  // given point in the program is loosely based on sweet.js' approach.
  // See https://github.com/mozilla/sweet.js/wiki/design


  var TokContext = function TokContext(token, isExpr, preserveSpace, override, generator) {
    this.token = token;
    this.isExpr = !!isExpr;
    this.preserveSpace = !!preserveSpace;
    this.override = override;
    this.generator = !!generator;
  };

  var types = {
    b_stat: new TokContext("{", false),
    b_expr: new TokContext("{", true),
    b_tmpl: new TokContext("${", false),
    p_stat: new TokContext("(", false),
    p_expr: new TokContext("(", true),
    q_tmpl: new TokContext("`", true, true, function (p) { return p.tryReadTemplateToken(); }),
    f_stat: new TokContext("function", false),
    f_expr: new TokContext("function", true),
    f_expr_gen: new TokContext("function", true, false, null, true),
    f_gen: new TokContext("function", false, false, null, true)
  };

  var pp$6 = Parser.prototype;

  pp$6.initialContext = function() {
    return [types.b_stat]
  };

  pp$6.curContext = function() {
    return this.context[this.context.length - 1]
  };

  pp$6.braceIsBlock = function(prevType) {
    var parent = this.curContext();
    if (parent === types.f_expr || parent === types.f_stat)
      { return true }
    if (prevType === types$1.colon && (parent === types.b_stat || parent === types.b_expr))
      { return !parent.isExpr }

    // The check for `tt.name && exprAllowed` detects whether we are
    // after a `yield` or `of` construct. See the `updateContext` for
    // `tt.name`.
    if (prevType === types$1._return || prevType === types$1.name && this.exprAllowed)
      { return lineBreak.test(this.input.slice(this.lastTokEnd, this.start)) }
    if (prevType === types$1._else || prevType === types$1.semi || prevType === types$1.eof || prevType === types$1.parenR || prevType === types$1.arrow)
      { return true }
    if (prevType === types$1.braceL)
      { return parent === types.b_stat }
    if (prevType === types$1._var || prevType === types$1._const || prevType === types$1.name)
      { return false }
    return !this.exprAllowed
  };

  pp$6.inGeneratorContext = function() {
    for (var i = this.context.length - 1; i >= 1; i--) {
      var context = this.context[i];
      if (context.token === "function")
        { return context.generator }
    }
    return false
  };

  pp$6.updateContext = function(prevType) {
    var update, type = this.type;
    if (type.keyword && prevType === types$1.dot)
      { this.exprAllowed = false; }
    else if (update = type.updateContext)
      { update.call(this, prevType); }
    else
      { this.exprAllowed = type.beforeExpr; }
  };

  // Used to handle edge cases when token context could not be inferred correctly during tokenization phase

  pp$6.overrideContext = function(tokenCtx) {
    if (this.curContext() !== tokenCtx) {
      this.context[this.context.length - 1] = tokenCtx;
    }
  };

  // Token-specific context update code

  types$1.parenR.updateContext = types$1.braceR.updateContext = function() {
    if (this.context.length === 1) {
      this.exprAllowed = true;
      return
    }
    var out = this.context.pop();
    if (out === types.b_stat && this.curContext().token === "function") {
      out = this.context.pop();
    }
    this.exprAllowed = !out.isExpr;
  };

  types$1.braceL.updateContext = function(prevType) {
    this.context.push(this.braceIsBlock(prevType) ? types.b_stat : types.b_expr);
    this.exprAllowed = true;
  };

  types$1.dollarBraceL.updateContext = function() {
    this.context.push(types.b_tmpl);
    this.exprAllowed = true;
  };

  types$1.parenL.updateContext = function(prevType) {
    var statementParens = prevType === types$1._if || prevType === types$1._for || prevType === types$1._with || prevType === types$1._while;
    this.context.push(statementParens ? types.p_stat : types.p_expr);
    this.exprAllowed = true;
  };

  types$1.incDec.updateContext = function() {
    // tokExprAllowed stays unchanged
  };

  types$1._function.updateContext = types$1._class.updateContext = function(prevType) {
    if (prevType.beforeExpr && prevType !== types$1._else &&
        !(prevType === types$1.semi && this.curContext() !== types.p_stat) &&
        !(prevType === types$1._return && lineBreak.test(this.input.slice(this.lastTokEnd, this.start))) &&
        !((prevType === types$1.colon || prevType === types$1.braceL) && this.curContext() === types.b_stat))
      { this.context.push(types.f_expr); }
    else
      { this.context.push(types.f_stat); }
    this.exprAllowed = false;
  };

  types$1.colon.updateContext = function() {
    if (this.curContext().token === "function") { this.context.pop(); }
    this.exprAllowed = true;
  };

  types$1.backQuote.updateContext = function() {
    if (this.curContext() === types.q_tmpl)
      { this.context.pop(); }
    else
      { this.context.push(types.q_tmpl); }
    this.exprAllowed = false;
  };

  types$1.star.updateContext = function(prevType) {
    if (prevType === types$1._function) {
      var index = this.context.length - 1;
      if (this.context[index] === types.f_expr)
        { this.context[index] = types.f_expr_gen; }
      else
        { this.context[index] = types.f_gen; }
    }
    this.exprAllowed = true;
  };

  types$1.name.updateContext = function(prevType) {
    var allowed = false;
    if (this.options.ecmaVersion >= 6 && prevType !== types$1.dot) {
      if (this.value === "of" && !this.exprAllowed ||
          this.value === "yield" && this.inGeneratorContext())
        { allowed = true; }
    }
    this.exprAllowed = allowed;
  };

  // A recursive descent parser operates by defining functions for all
  // syntactic elements, and recursively calling those, each function
  // advancing the input stream and returning an AST node. Precedence
  // of constructs (for example, the fact that `!x[1]` means `!(x[1])`
  // instead of `(!x)[1]` is handled by the fact that the parser
  // function that parses unary prefix operators is called first, and
  // in turn calls the function that parses `[]` subscripts — that
  // way, it'll receive the node for `x[1]` already parsed, and wraps
  // *that* in the unary operator node.
  //
  // Acorn uses an [operator precedence parser][opp] to handle binary
  // operator precedence, because it is much more compact than using
  // the technique outlined above, which uses different, nesting
  // functions to specify precedence, for all of the ten binary
  // precedence levels that JavaScript defines.
  //
  // [opp]: http://en.wikipedia.org/wiki/Operator-precedence_parser


  var pp$5 = Parser.prototype;

  // Check if property name clashes with already added.
  // Object/class getters and setters are not allowed to clash —
  // either with each other or with an init property — and in
  // strict mode, init properties are also not allowed to be repeated.

  pp$5.checkPropClash = function(prop, propHash, refDestructuringErrors) {
    if (this.options.ecmaVersion >= 9 && prop.type === "SpreadElement")
      { return }
    if (this.options.ecmaVersion >= 6 && (prop.computed || prop.method || prop.shorthand))
      { return }
    var key = prop.key;
    var name;
    switch (key.type) {
    case "Identifier": name = key.name; break
    case "Literal": name = String(key.value); break
    default: return
    }
    var kind = prop.kind;
    if (this.options.ecmaVersion >= 6) {
      if (name === "__proto__" && kind === "init") {
        if (propHash.proto) {
          if (refDestructuringErrors) {
            if (refDestructuringErrors.doubleProto < 0) {
              refDestructuringErrors.doubleProto = key.start;
            }
          } else {
            this.raiseRecoverable(key.start, "Redefinition of __proto__ property");
          }
        }
        propHash.proto = true;
      }
      return
    }
    name = "$" + name;
    var other = propHash[name];
    if (other) {
      var redefinition;
      if (kind === "init") {
        redefinition = this.strict && other.init || other.get || other.set;
      } else {
        redefinition = other.init || other[kind];
      }
      if (redefinition)
        { this.raiseRecoverable(key.start, "Redefinition of property"); }
    } else {
      other = propHash[name] = {
        init: false,
        get: false,
        set: false
      };
    }
    other[kind] = true;
  };

  // ### Expression parsing

  // These nest, from the most general expression type at the top to
  // 'atomic', nondivisible expression types at the bottom. Most of
  // the functions will simply let the function(s) below them parse,
  // and, *if* the syntactic construct they handle is present, wrap
  // the AST node that the inner parser gave them in another node.

  // Parse a full expression. The optional arguments are used to
  // forbid the `in` operator (in for loops initalization expressions)
  // and provide reference for storing '=' operator inside shorthand
  // property assignment in contexts where both object expression
  // and object pattern might appear (so it's possible to raise
  // delayed syntax error at correct position).

  pp$5.parseExpression = function(forInit, refDestructuringErrors) {
    var this$1$1 = this;

    return this.catchStackOverflow(function () {
      var startPos = this$1$1.start, startLoc = this$1$1.startLoc;
      var expr = this$1$1.parseMaybeAssign(forInit, refDestructuringErrors);
      if (this$1$1.type === types$1.comma) {
        var node = this$1$1.startNodeAt(startPos, startLoc);
        node.expressions = [expr];
        while (this$1$1.eat(types$1.comma)) { node.expressions.push(this$1$1.parseMaybeAssign(forInit, refDestructuringErrors)); }
        return this$1$1.finishNode(node, "SequenceExpression")
      }
      return expr
    })
  };

  // Parse an assignment expression. This includes applications of
  // operators like `+=`.

  pp$5.parseMaybeAssign = function(forInit, refDestructuringErrors, afterLeftParse) {
    if (this.isContextual("yield")) {
      if (this.inGenerator) { return this.parseYield(forInit) }
      // The tokenizer will assume an expression is allowed after
      // `yield`, but this isn't that kind of yield
      else { this.exprAllowed = false; }
    }

    var ownDestructuringErrors = false, oldParenAssign = -1, oldTrailingComma = -1, oldDoubleProto = -1;
    if (refDestructuringErrors) {
      oldParenAssign = refDestructuringErrors.parenthesizedAssign;
      oldTrailingComma = refDestructuringErrors.trailingComma;
      oldDoubleProto = refDestructuringErrors.doubleProto;
      refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
    } else {
      refDestructuringErrors = new DestructuringErrors;
      ownDestructuringErrors = true;
    }

    var startPos = this.start, startLoc = this.startLoc;
    if (this.type === types$1.parenL || this.type === types$1.name) {
      this.potentialArrowAt = this.start;
      this.potentialArrowInForAwait = forInit === "await";
    }
    var left = this.parseMaybeConditional(forInit, refDestructuringErrors);
    if (afterLeftParse) { left = afterLeftParse.call(this, left, startPos, startLoc); }
    if (this.type.isAssign) {
      var node = this.startNodeAt(startPos, startLoc);
      node.operator = this.value;
      if (this.type === types$1.eq)
        { left = this.toAssignable(left, false, refDestructuringErrors); }
      if (!ownDestructuringErrors) {
        refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = refDestructuringErrors.doubleProto = -1;
      }
      if (refDestructuringErrors.shorthandAssign >= left.start)
        { refDestructuringErrors.shorthandAssign = -1; } // reset because shorthand default was used correctly
      if (this.type === types$1.eq)
        { this.checkLValPattern(left); }
      else
        { this.checkLValSimple(left); }
      node.left = left;
      this.next();
      node.right = this.parseMaybeAssign(forInit);
      if (oldDoubleProto > -1) { refDestructuringErrors.doubleProto = oldDoubleProto; }
      return this.finishNode(node, "AssignmentExpression")
    } else {
      if (ownDestructuringErrors) { this.checkExpressionErrors(refDestructuringErrors, true); }
    }
    if (oldParenAssign > -1) { refDestructuringErrors.parenthesizedAssign = oldParenAssign; }
    if (oldTrailingComma > -1) { refDestructuringErrors.trailingComma = oldTrailingComma; }
    return left
  };

  // Parse a ternary conditional (`?:`) operator.

  pp$5.parseMaybeConditional = function(forInit, refDestructuringErrors) {
    var startPos = this.start, startLoc = this.startLoc;
    var expr = this.parseExprOps(forInit, refDestructuringErrors);
    if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
    if (!(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.question)) {
      var node = this.startNodeAt(startPos, startLoc);
      node.test = expr;
      node.consequent = this.parseMaybeAssign();
      this.expect(types$1.colon);
      node.alternate = this.parseMaybeAssign(forInit);
      return this.finishNode(node, "ConditionalExpression")
    }
    return expr
  };

  // Start the precedence parser.

  pp$5.parseExprOps = function(forInit, refDestructuringErrors) {
    var startPos = this.start, startLoc = this.startLoc;
    var expr = this.parseMaybeUnary(refDestructuringErrors, false, false, forInit);
    if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
    return expr.start === startPos && expr.type === "ArrowFunctionExpression" ? expr : this.parseExprOp(expr, startPos, startLoc, -1, forInit)
  };

  // Parse binary operators with the operator precedence parsing
  // algorithm. `left` is the left-hand side of the operator.
  // `minPrec` provides context that allows the function to stop and
  // defer further parser to one of its callers when it encounters an
  // operator that has a lower precedence than the set it is parsing.

  pp$5.parseExprOp = function(left, leftStartPos, leftStartLoc, minPrec, forInit) {
    var prec = this.type.binop;
    if (prec != null && (!forInit || this.type !== types$1._in)) {
      if (prec > minPrec) {
        var logical = this.type === types$1.logicalOR || this.type === types$1.logicalAND;
        var coalesce = this.type === types$1.coalesce;
        if (coalesce) {
          // Handle the precedence of `tt.coalesce` as equal to the range of logical expressions.
          // In other words, `node.right` shouldn't contain logical expressions in order to check the mixed error.
          prec = types$1.logicalAND.binop;
        }
        var op = this.value;
        this.next();
        var startPos = this.start, startLoc = this.startLoc;
        var right = this.parseExprOp(this.parseMaybeUnary(null, false, false, forInit), startPos, startLoc, prec, forInit);
        var node = this.buildBinary(leftStartPos, leftStartLoc, left, right, op, logical || coalesce);
        if ((logical && this.type === types$1.coalesce) || (coalesce && (this.type === types$1.logicalOR || this.type === types$1.logicalAND))) {
          this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses");
        }
        return this.parseExprOp(node, leftStartPos, leftStartLoc, minPrec, forInit)
      }
    }
    return left
  };

  pp$5.buildBinary = function(startPos, startLoc, left, right, op, logical) {
    if (right.type === "PrivateIdentifier") { this.raise(right.start, "Private identifier can only be left side of binary expression"); }
    var node = this.startNodeAt(startPos, startLoc);
    node.left = left;
    node.operator = op;
    node.right = right;
    return this.finishNode(node, logical ? "LogicalExpression" : "BinaryExpression")
  };

  // Parse unary operators, both prefix and postfix.

  pp$5.parseMaybeUnary = function(refDestructuringErrors, sawUnary, incDec, forInit) {
    var startPos = this.start, startLoc = this.startLoc, expr;
    if (this.isContextual("await") && this.canAwait) {
      expr = this.parseAwait(forInit);
      sawUnary = true;
    } else if (this.type.prefix) {
      var node = this.startNode(), update = this.type === types$1.incDec;
      node.operator = this.value;
      node.prefix = true;
      this.next();
      node.argument = this.parseMaybeUnary(null, true, update, forInit);
      this.checkExpressionErrors(refDestructuringErrors, true);
      if (update) { this.checkLValSimple(node.argument); }
      else if (this.strict && node.operator === "delete" && isLocalVariableAccess(node.argument))
        { this.raiseRecoverable(node.start, "Deleting local variable in strict mode"); }
      else if (node.operator === "delete" && isPrivateFieldAccess(node.argument))
        { this.raiseRecoverable(node.start, "Private fields can not be deleted"); }
      else { sawUnary = true; }
      expr = this.finishNode(node, update ? "UpdateExpression" : "UnaryExpression");
    } else if (!sawUnary && this.type === types$1.privateId) {
      if ((forInit || this.privateNameStack.length === 0) && this.options.checkPrivateFields) { this.unexpected(); }
      expr = this.parsePrivateIdent();
      // only could be private fields in 'in', such as #x in obj
      if (this.type !== types$1._in) { this.unexpected(); }
    } else {
      expr = this.parseExprSubscripts(refDestructuringErrors, forInit);
      if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
      while (this.type.postfix && !this.canInsertSemicolon()) {
        var node$1 = this.startNodeAt(startPos, startLoc);
        node$1.operator = this.value;
        node$1.prefix = false;
        node$1.argument = expr;
        this.checkLValSimple(expr);
        this.next();
        expr = this.finishNode(node$1, "UpdateExpression");
      }
    }

    if (!incDec && !(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.starstar)) {
      if (sawUnary)
        { this.unexpected(this.lastTokStart); }
      else
        { return this.buildBinary(startPos, startLoc, expr, this.parseMaybeUnary(null, false, false, forInit), "**", false) }
    } else {
      return expr
    }
  };

  function isLocalVariableAccess(node) {
    return (
      node.type === "Identifier" ||
      node.type === "ParenthesizedExpression" && isLocalVariableAccess(node.expression)
    )
  }

  function isPrivateFieldAccess(node) {
    return (
      node.type === "MemberExpression" && node.property.type === "PrivateIdentifier" ||
      node.type === "ChainExpression" && isPrivateFieldAccess(node.expression) ||
      node.type === "ParenthesizedExpression" && isPrivateFieldAccess(node.expression)
    )
  }

  // Parse call, dot, and `[]`-subscript expressions.

  pp$5.parseExprSubscripts = function(refDestructuringErrors, forInit) {
    var startPos = this.start, startLoc = this.startLoc;
    var expr = this.parseExprAtom(refDestructuringErrors, forInit);
    if (expr.type === "ArrowFunctionExpression" && this.input.slice(this.lastTokStart, this.lastTokEnd) !== ")")
      { return expr }
    var result = this.parseSubscripts(expr, startPos, startLoc, false, forInit);
    if (refDestructuringErrors && result.type === "MemberExpression") {
      if (refDestructuringErrors.parenthesizedAssign >= result.start) { refDestructuringErrors.parenthesizedAssign = -1; }
      if (refDestructuringErrors.parenthesizedBind >= result.start) { refDestructuringErrors.parenthesizedBind = -1; }
      if (refDestructuringErrors.trailingComma >= result.start) { refDestructuringErrors.trailingComma = -1; }
    }
    return result
  };

  pp$5.parseSubscripts = function(base, startPos, startLoc, noCalls, forInit) {
    var maybeAsyncArrow = this.options.ecmaVersion >= 8 && base.type === "Identifier" && base.name === "async" &&
        this.lastTokEnd === base.end && !this.canInsertSemicolon() && base.end - base.start === 5 &&
        this.potentialArrowAt === base.start;
    var optionalChained = false;

    while (true) {
      var element = this.parseSubscript(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit);

      if (element.optional) { optionalChained = true; }
      if (element === base || element.type === "ArrowFunctionExpression") {
        if (optionalChained) {
          var chainNode = this.startNodeAt(startPos, startLoc);
          chainNode.expression = element;
          element = this.finishNode(chainNode, "ChainExpression");
        }
        return element
      }

      base = element;
    }
  };

  pp$5.shouldParseAsyncArrow = function() {
    return !this.canInsertSemicolon() && this.eat(types$1.arrow)
  };

  pp$5.parseSubscriptAsyncArrow = function(startPos, startLoc, exprList, forInit) {
    return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, true, forInit)
  };

  pp$5.parseSubscript = function(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit) {
    var optionalSupported = this.options.ecmaVersion >= 11;
    var optional = optionalSupported && this.eat(types$1.questionDot);
    if (noCalls && optional) { this.raise(this.lastTokStart, "Optional chaining cannot appear in the callee of new expressions"); }

    var computed = this.eat(types$1.bracketL);
    if (computed || (optional && this.type !== types$1.parenL && this.type !== types$1.backQuote) || this.eat(types$1.dot)) {
      var node = this.startNodeAt(startPos, startLoc);
      node.object = base;
      if (computed) {
        node.property = this.parseExpression();
        this.expect(types$1.bracketR);
      } else if (this.type === types$1.privateId && base.type !== "Super") {
        node.property = this.parsePrivateIdent();
      } else {
        node.property = this.parseIdent(this.options.allowReserved !== "never");
      }
      node.computed = !!computed;
      if (optionalSupported) {
        node.optional = optional;
      }
      base = this.finishNode(node, "MemberExpression");
    } else if (!noCalls && this.eat(types$1.parenL)) {
      var refDestructuringErrors = new DestructuringErrors, oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
      this.yieldPos = 0;
      this.awaitPos = 0;
      this.awaitIdentPos = 0;
      var exprList = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false, refDestructuringErrors);
      if (maybeAsyncArrow && !optional && this.shouldParseAsyncArrow()) {
        this.checkPatternErrors(refDestructuringErrors, false);
        this.checkYieldAwaitInDefaultParams();
        if (this.awaitIdentPos > 0)
          { this.raise(this.awaitIdentPos, "Cannot use 'await' as identifier inside an async function"); }
        this.yieldPos = oldYieldPos;
        this.awaitPos = oldAwaitPos;
        this.awaitIdentPos = oldAwaitIdentPos;
        return this.parseSubscriptAsyncArrow(startPos, startLoc, exprList, forInit)
      }
      this.checkExpressionErrors(refDestructuringErrors, true);
      this.yieldPos = oldYieldPos || this.yieldPos;
      this.awaitPos = oldAwaitPos || this.awaitPos;
      this.awaitIdentPos = oldAwaitIdentPos || this.awaitIdentPos;
      var node$1 = this.startNodeAt(startPos, startLoc);
      node$1.callee = base;
      node$1.arguments = exprList;
      if (optionalSupported) {
        node$1.optional = optional;
      }
      base = this.finishNode(node$1, "CallExpression");
    } else if (this.type === types$1.backQuote) {
      if (optional || optionalChained) {
        this.raise(this.start, "Optional chaining cannot appear in the tag of tagged template expressions");
      }
      var node$2 = this.startNodeAt(startPos, startLoc);
      node$2.tag = base;
      node$2.quasi = this.parseTemplate({isTagged: true});
      base = this.finishNode(node$2, "TaggedTemplateExpression");
    }
    return base
  };

  // Parse an atomic expression — either a single token that is an
  // expression, an expression started by a keyword like `function` or
  // `new`, or an expression wrapped in punctuation like `()`, `[]`,
  // or `{}`.

  pp$5.parseExprAtom = function(refDestructuringErrors, forInit, forNew) {
    // If a division operator appears in an expression position, the
    // tokenizer got confused, and we force it to read a regexp instead.
    if (this.type === types$1.slash) { this.readRegexp(); }

    var node, canBeArrow = this.potentialArrowAt === this.start;
    switch (this.type) {
    case types$1._super:
      if (!this.allowSuper)
        { this.raise(this.start, "'super' keyword outside a method"); }
      node = this.startNode();
      this.next();
      if (this.type === types$1.parenL && !this.allowDirectSuper)
        { this.raise(node.start, "super() call outside constructor of a subclass"); }
      // The `super` keyword can appear at below:
      // SuperProperty:
      //     super [ Expression ]
      //     super . IdentifierName
      // SuperCall:
      //     super ( Arguments )
      if (this.type !== types$1.dot && this.type !== types$1.bracketL && this.type !== types$1.parenL)
        { this.unexpected(); }
      return this.finishNode(node, "Super")

    case types$1._this:
      node = this.startNode();
      this.next();
      return this.finishNode(node, "ThisExpression")

    case types$1.name:
      var startPos = this.start, startLoc = this.startLoc, containsEsc = this.containsEsc;
      var id = this.parseIdent(false);
      if (this.options.ecmaVersion >= 8 && !containsEsc && id.name === "async" && !this.canInsertSemicolon() && this.eat(types$1._function)) {
        this.overrideContext(types.f_expr);
        return this.parseFunction(this.startNodeAt(startPos, startLoc), 0, false, true, forInit)
      }
      if (canBeArrow && !this.canInsertSemicolon()) {
        if (this.eat(types$1.arrow))
          { return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], false, forInit) }
        if (this.options.ecmaVersion >= 8 && id.name === "async" && this.type === types$1.name && !containsEsc &&
            (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc)) {
          id = this.parseIdent(false);
          if (this.canInsertSemicolon() || !this.eat(types$1.arrow))
            { this.unexpected(); }
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], true, forInit)
        }
      }
      return id

    case types$1.regexp:
      var value = this.value;
      node = this.parseLiteral(value.value);
      node.regex = {pattern: value.pattern, flags: value.flags};
      return node

    case types$1.num: case types$1.string:
      return this.parseLiteral(this.value)

    case types$1._null: case types$1._true: case types$1._false:
      node = this.startNode();
      node.value = this.type === types$1._null ? null : this.type === types$1._true;
      node.raw = this.type.keyword;
      this.next();
      return this.finishNode(node, "Literal")

    case types$1.parenL:
      var start = this.start, expr = this.parseParenAndDistinguishExpression(canBeArrow, forInit);
      if (refDestructuringErrors) {
        if (refDestructuringErrors.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(expr))
          { refDestructuringErrors.parenthesizedAssign = start; }
        if (refDestructuringErrors.parenthesizedBind < 0)
          { refDestructuringErrors.parenthesizedBind = start; }
      }
      return expr

    case types$1.bracketL:
      node = this.startNode();
      this.next();
      node.elements = this.parseExprList(types$1.bracketR, true, true, refDestructuringErrors);
      return this.finishNode(node, "ArrayExpression")

    case types$1.braceL:
      this.overrideContext(types.b_expr);
      return this.parseObj(false, refDestructuringErrors)

    case types$1._function:
      node = this.startNode();
      this.next();
      return this.parseFunction(node, 0)

    case types$1._class:
      return this.parseClass(this.startNode(), false)

    case types$1._new:
      return this.parseNew()

    case types$1.backQuote:
      return this.parseTemplate()

    case types$1._import:
      if (this.options.ecmaVersion >= 11) {
        return this.parseExprImport(forNew)
      } else {
        return this.unexpected()
      }

    default:
      return this.parseExprAtomDefault()
    }
  };

  pp$5.parseExprAtomDefault = function() {
    this.unexpected();
  };

  pp$5.parseExprImport = function(forNew) {
    var node = this.startNode();

    // Consume `import` as an identifier for `import.meta`.
    // Because `this.parseIdent(true)` doesn't check escape sequences, it needs the check of `this.containsEsc`.
    if (this.containsEsc) { this.raiseRecoverable(this.start, "Escape sequence in keyword import"); }
    this.next();

    if (this.type === types$1.parenL && !forNew) {
      return this.parseDynamicImport(node)
    } else if (this.type === types$1.dot) {
      var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
      meta.name = "import";
      node.meta = this.finishNode(meta, "Identifier");
      return this.parseImportMeta(node)
    } else {
      this.unexpected();
    }
  };

  pp$5.parseDynamicImport = function(node) {
    this.next(); // skip `(`

    // Parse node.source.
    node.source = this.parseMaybeAssign();

    if (this.options.ecmaVersion >= 16) {
      if (!this.eat(types$1.parenR)) {
        this.expect(types$1.comma);
        if (!this.afterTrailingComma(types$1.parenR)) {
          node.options = this.parseMaybeAssign();
          if (!this.eat(types$1.parenR)) {
            this.expect(types$1.comma);
            if (!this.afterTrailingComma(types$1.parenR)) {
              this.unexpected();
            }
          }
        } else {
          node.options = null;
        }
      } else {
        node.options = null;
      }
    } else {
      // Verify ending.
      if (!this.eat(types$1.parenR)) {
        var errorPos = this.start;
        if (this.eat(types$1.comma) && this.eat(types$1.parenR)) {
          this.raiseRecoverable(errorPos, "Trailing comma is not allowed in import()");
        } else {
          this.unexpected(errorPos);
        }
      }
    }

    return this.finishNode(node, "ImportExpression")
  };

  pp$5.parseImportMeta = function(node) {
    this.next(); // skip `.`

    var containsEsc = this.containsEsc;
    node.property = this.parseIdent(true);

    if (node.property.name !== "meta")
      { this.raiseRecoverable(node.property.start, "The only valid meta property for import is 'import.meta'"); }
    if (containsEsc)
      { this.raiseRecoverable(node.start, "'import.meta' must not contain escaped characters"); }
    if (this.options.sourceType !== "module" && !this.options.allowImportExportEverywhere)
      { this.raiseRecoverable(node.start, "Cannot use 'import.meta' outside a module"); }

    return this.finishNode(node, "MetaProperty")
  };

  pp$5.parseLiteral = function(value) {
    var node = this.startNode();
    node.value = value;
    node.raw = this.input.slice(this.start, this.end);
    if (node.raw.charCodeAt(node.raw.length - 1) === 110)
      { node.bigint = node.value != null ? node.value.toString() : node.raw.slice(0, -1).replace(/_/g, ""); }
    this.next();
    return this.finishNode(node, "Literal")
  };

  pp$5.parseParenExpression = function() {
    this.expect(types$1.parenL);
    var val = this.parseExpression();
    this.expect(types$1.parenR);
    return val
  };

  pp$5.shouldParseArrow = function(exprList) {
    return !this.canInsertSemicolon()
  };

  pp$5.parseParenAndDistinguishExpression = function(canBeArrow, forInit) {
    var startPos = this.start, startLoc = this.startLoc, val, allowTrailingComma = this.options.ecmaVersion >= 8;
    if (this.options.ecmaVersion >= 6) {
      this.next();

      var innerStartPos = this.start, innerStartLoc = this.startLoc;
      var exprList = [], first = true, lastIsComma = false;
      var refDestructuringErrors = new DestructuringErrors, oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, spreadStart;
      this.yieldPos = 0;
      this.awaitPos = 0;
      // Do not save awaitIdentPos to allow checking awaits nested in parameters
      while (this.type !== types$1.parenR) {
        first ? first = false : this.expect(types$1.comma);
        if (allowTrailingComma && this.afterTrailingComma(types$1.parenR, true)) {
          lastIsComma = true;
          break
        } else if (this.type === types$1.ellipsis) {
          spreadStart = this.start;
          exprList.push(this.parseParenItem(this.parseRestBinding()));
          if (this.type === types$1.comma) {
            this.raiseRecoverable(
              this.start,
              "Comma is not permitted after the rest element"
            );
          }
          break
        } else {
          exprList.push(this.parseMaybeAssign(false, refDestructuringErrors, this.parseParenItem));
        }
      }
      var innerEndPos = this.lastTokEnd, innerEndLoc = this.lastTokEndLoc;
      this.expect(types$1.parenR);

      if (canBeArrow && this.shouldParseArrow(exprList) && this.eat(types$1.arrow)) {
        this.checkPatternErrors(refDestructuringErrors, false);
        this.checkYieldAwaitInDefaultParams();
        this.yieldPos = oldYieldPos;
        this.awaitPos = oldAwaitPos;
        return this.parseParenArrowList(startPos, startLoc, exprList, forInit)
      }

      if (!exprList.length || lastIsComma) { this.unexpected(this.lastTokStart); }
      if (spreadStart) { this.unexpected(spreadStart); }
      this.checkExpressionErrors(refDestructuringErrors, true);
      this.yieldPos = oldYieldPos || this.yieldPos;
      this.awaitPos = oldAwaitPos || this.awaitPos;

      if (exprList.length > 1) {
        val = this.startNodeAt(innerStartPos, innerStartLoc);
        val.expressions = exprList;
        this.finishNodeAt(val, "SequenceExpression", innerEndPos, innerEndLoc);
      } else {
        val = exprList[0];
      }
    } else {
      val = this.parseParenExpression();
    }

    if (this.options.preserveParens) {
      var par = this.startNodeAt(startPos, startLoc);
      par.expression = val;
      return this.finishNode(par, "ParenthesizedExpression")
    } else {
      return val
    }
  };

  pp$5.parseParenItem = function(item) {
    return item
  };

  pp$5.parseParenArrowList = function(startPos, startLoc, exprList, forInit) {
    return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, false, forInit)
  };

  // New's precedence is slightly tricky. It must allow its argument to
  // be a `[]` or dot subscript expression, but not a call — at least,
  // not without wrapping it in parentheses. Thus, it uses the noCalls
  // argument to parseSubscripts to prevent it from consuming the
  // argument list.

  var empty = [];

  pp$5.parseNew = function() {
    if (this.containsEsc) { this.raiseRecoverable(this.start, "Escape sequence in keyword new"); }
    var node = this.startNode();
    this.next();
    if (this.options.ecmaVersion >= 6 && this.type === types$1.dot) {
      var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
      meta.name = "new";
      node.meta = this.finishNode(meta, "Identifier");
      this.next();
      var containsEsc = this.containsEsc;
      node.property = this.parseIdent(true);
      if (node.property.name !== "target")
        { this.raiseRecoverable(node.property.start, "The only valid meta property for new is 'new.target'"); }
      if (containsEsc)
        { this.raiseRecoverable(node.start, "'new.target' must not contain escaped characters"); }
      if (!this.allowNewDotTarget)
        { this.raiseRecoverable(node.start, "'new.target' can only be used in functions and class static block"); }
      return this.finishNode(node, "MetaProperty")
    }
    var startPos = this.start, startLoc = this.startLoc;
    node.callee = this.parseSubscripts(this.parseExprAtom(null, false, true), startPos, startLoc, true, false);
    if (node.callee.type === "Super")
      { this.raiseRecoverable(startPos, "Invalid use of 'super'"); }
    if (this.eat(types$1.parenL)) { node.arguments = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false); }
    else { node.arguments = empty; }
    return this.finishNode(node, "NewExpression")
  };

  // Parse template expression.

  pp$5.parseTemplateElement = function(ref) {
    var isTagged = ref.isTagged;

    var elem = this.startNode();
    if (this.type === types$1.invalidTemplate) {
      if (!isTagged) {
        this.raiseRecoverable(this.start, "Bad escape sequence in untagged template literal");
      }
      elem.value = {
        raw: this.value.replace(/\r\n?/g, "\n"),
        cooked: null
      };
    } else {
      elem.value = {
        raw: this.input.slice(this.start, this.end).replace(/\r\n?/g, "\n"),
        cooked: this.value
      };
    }
    this.next();
    elem.tail = this.type === types$1.backQuote;
    return this.finishNode(elem, "TemplateElement")
  };

  pp$5.parseTemplate = function(ref) {
    if ( ref === void 0 ) ref = {};
    var isTagged = ref.isTagged; if ( isTagged === void 0 ) isTagged = false;

    var node = this.startNode();
    this.next();
    node.expressions = [];
    var curElt = this.parseTemplateElement({isTagged: isTagged});
    node.quasis = [curElt];
    while (!curElt.tail) {
      if (this.type === types$1.eof) { this.raise(this.pos, "Unterminated template literal"); }
      this.expect(types$1.dollarBraceL);
      node.expressions.push(this.parseExpression());
      this.expect(types$1.braceR);
      node.quasis.push(curElt = this.parseTemplateElement({isTagged: isTagged}));
    }
    this.next();
    return this.finishNode(node, "TemplateLiteral")
  };

  pp$5.isAsyncProp = function(prop) {
    return !prop.computed && prop.key.type === "Identifier" && prop.key.name === "async" &&
      (this.type === types$1.name || this.type === types$1.num || this.type === types$1.string || this.type === types$1.bracketL || this.type.keyword || (this.options.ecmaVersion >= 9 && this.type === types$1.star)) &&
      !lineBreak.test(this.input.slice(this.lastTokEnd, this.start))
  };

  // Parse an object literal or binding pattern.

  pp$5.parseObj = function(isPattern, refDestructuringErrors) {
    var node = this.startNode(), first = true, propHash = {};
    node.properties = [];
    this.next();
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.options.ecmaVersion >= 5 && this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      var prop = this.parseProperty(isPattern, refDestructuringErrors);
      if (!isPattern) { this.checkPropClash(prop, propHash, refDestructuringErrors); }
      node.properties.push(prop);
    }
    return this.finishNode(node, isPattern ? "ObjectPattern" : "ObjectExpression")
  };

  pp$5.parseProperty = function(isPattern, refDestructuringErrors) {
    var prop = this.startNode(), isGenerator, isAsync, startPos, startLoc;
    if (this.options.ecmaVersion >= 9 && this.eat(types$1.ellipsis)) {
      if (isPattern) {
        prop.argument = this.parseIdent(false);
        if (this.type === types$1.comma) {
          this.raiseRecoverable(this.start, "Comma is not permitted after the rest element");
        }
        return this.finishNode(prop, "RestElement")
      }
      // Parse argument.
      prop.argument = this.parseMaybeAssign(false, refDestructuringErrors);
      // To disallow trailing comma via `this.toAssignable()`.
      if (this.type === types$1.comma && refDestructuringErrors && refDestructuringErrors.trailingComma < 0) {
        refDestructuringErrors.trailingComma = this.start;
      }
      // Finish
      return this.finishNode(prop, "SpreadElement")
    }
    if (this.options.ecmaVersion >= 6) {
      prop.method = false;
      prop.shorthand = false;
      if (isPattern || refDestructuringErrors) {
        startPos = this.start;
        startLoc = this.startLoc;
      }
      if (!isPattern)
        { isGenerator = this.eat(types$1.star); }
    }
    var containsEsc = this.containsEsc;
    this.parsePropertyName(prop);
    if (!isPattern && !containsEsc && this.options.ecmaVersion >= 8 && !isGenerator && this.isAsyncProp(prop)) {
      isAsync = true;
      isGenerator = this.options.ecmaVersion >= 9 && this.eat(types$1.star);
      this.parsePropertyName(prop);
    } else {
      isAsync = false;
    }
    this.parsePropertyValue(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc);
    return this.finishNode(prop, "Property")
  };

  pp$5.parseGetterSetter = function(prop) {
    var kind = prop.key.name;
    this.parsePropertyName(prop);
    prop.value = this.parseMethod(false);
    prop.kind = kind;
    var paramCount = prop.kind === "get" ? 0 : 1;
    if (prop.value.params.length !== paramCount) {
      var start = prop.value.start;
      if (prop.kind === "get")
        { this.raiseRecoverable(start, "getter should have no params"); }
      else
        { this.raiseRecoverable(start, "setter should have exactly one param"); }
    } else {
      if (prop.kind === "set" && prop.value.params[0].type === "RestElement")
        { this.raiseRecoverable(prop.value.params[0].start, "Setter cannot use rest params"); }
    }
  };

  pp$5.parsePropertyValue = function(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc) {
    if ((isGenerator || isAsync) && this.type === types$1.colon)
      { this.unexpected(); }

    if (this.eat(types$1.colon)) {
      prop.value = isPattern ? this.parseMaybeDefault(this.start, this.startLoc) : this.parseMaybeAssign(false, refDestructuringErrors);
      prop.kind = "init";
    } else if (this.options.ecmaVersion >= 6 && this.type === types$1.parenL) {
      if (isPattern) { this.unexpected(); }
      prop.method = true;
      prop.value = this.parseMethod(isGenerator, isAsync);
      prop.kind = "init";
    } else if (!isPattern && !containsEsc &&
               this.options.ecmaVersion >= 5 && !prop.computed && prop.key.type === "Identifier" &&
               (prop.key.name === "get" || prop.key.name === "set") &&
               (this.type !== types$1.comma && this.type !== types$1.braceR && this.type !== types$1.eq)) {
      if (isGenerator || isAsync) { this.unexpected(); }
      this.parseGetterSetter(prop);
    } else if (this.options.ecmaVersion >= 6 && !prop.computed && prop.key.type === "Identifier") {
      if (isGenerator || isAsync) { this.unexpected(); }
      this.checkUnreserved(prop.key);
      if (prop.key.name === "await" && !this.awaitIdentPos)
        { this.awaitIdentPos = startPos; }
      if (isPattern) {
        prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
      } else if (this.type === types$1.eq && refDestructuringErrors) {
        if (refDestructuringErrors.shorthandAssign < 0)
          { refDestructuringErrors.shorthandAssign = this.start; }
        prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
      } else {
        prop.value = this.copyNode(prop.key);
      }
      prop.kind = "init";
      prop.shorthand = true;
    } else { this.unexpected(); }
  };

  pp$5.parsePropertyName = function(prop) {
    if (this.options.ecmaVersion >= 6) {
      if (this.eat(types$1.bracketL)) {
        prop.computed = true;
        prop.key = this.parseMaybeAssign();
        this.expect(types$1.bracketR);
        return prop.key
      } else {
        prop.computed = false;
      }
    }
    return prop.key = this.type === types$1.num || this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never")
  };

  // Initialize empty function node.

  pp$5.initFunction = function(node) {
    node.id = null;
    if (this.options.ecmaVersion >= 6) { node.generator = node.expression = false; }
    if (this.options.ecmaVersion >= 8) { node.async = false; }
  };

  // Parse object or class method.

  pp$5.parseMethod = function(isGenerator, isAsync, allowDirectSuper) {
    var node = this.startNode(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;

    this.initFunction(node);
    if (this.options.ecmaVersion >= 6)
      { node.generator = isGenerator; }
    if (this.options.ecmaVersion >= 8)
      { node.async = !!isAsync; }

    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;
    this.enterScope(functionFlags(isAsync, node.generator) | SCOPE_SUPER | (allowDirectSuper ? SCOPE_DIRECT_SUPER : 0));

    this.expect(types$1.parenL);
    node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
    this.checkYieldAwaitInDefaultParams();
    this.parseFunctionBody(node, false, true, false);

    this.yieldPos = oldYieldPos;
    this.awaitPos = oldAwaitPos;
    this.awaitIdentPos = oldAwaitIdentPos;
    return this.finishNode(node, "FunctionExpression")
  };

  // Parse arrow function expression with given parameters.

  pp$5.parseArrowExpression = function(node, params, isAsync, forInit) {
    var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;

    this.enterScope(functionFlags(isAsync, false) | SCOPE_ARROW);
    this.initFunction(node);
    if (this.options.ecmaVersion >= 8) { node.async = !!isAsync; }

    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;

    node.params = this.toAssignableList(params, true);
    this.parseFunctionBody(node, true, false, forInit);

    this.yieldPos = oldYieldPos;
    this.awaitPos = oldAwaitPos;
    this.awaitIdentPos = oldAwaitIdentPos;
    return this.finishNode(node, "ArrowFunctionExpression")
  };

  // Parse function body and check parameters.

  pp$5.parseFunctionBody = function(node, isArrowFunction, isMethod, forInit) {
    var isExpression = isArrowFunction && this.type !== types$1.braceL;
    var oldStrict = this.strict, useStrict = false;

    if (isExpression) {
      node.body = this.parseMaybeAssign(forInit);
      node.expression = true;
      this.checkParams(node, false);
    } else {
      var nonSimple = this.options.ecmaVersion >= 7 && !this.isSimpleParamList(node.params);
      if (!oldStrict || nonSimple) {
        useStrict = this.strictDirective(this.end);
        // If this is a strict mode function, verify that argument names
        // are not repeated, and it does not try to bind the words `eval`
        // or `arguments`.
        if (useStrict && nonSimple)
          { this.raiseRecoverable(node.start, "Illegal 'use strict' directive in function with non-simple parameter list"); }
      }
      // Start a new scope with regard to labels and the `inFunction`
      // flag (restore them to their old value afterwards).
      var oldLabels = this.labels;
      this.labels = [];
      if (useStrict) { this.strict = true; }

      // Add the params to varDeclaredNames to ensure that an error is thrown
      // if a let/const declaration in the function clashes with one of the params.
      this.checkParams(node, !oldStrict && !useStrict && !isArrowFunction && !isMethod && this.isSimpleParamList(node.params));
      // Ensure the function name isn't a forbidden identifier in strict mode, e.g. 'eval'
      if (this.strict && node.id) { this.checkLValSimple(node.id, BIND_OUTSIDE); }
      node.body = this.parseBlock(false, undefined, useStrict && !oldStrict);
      node.expression = false;
      this.adaptDirectivePrologue(node.body.body);
      this.labels = oldLabels;
    }
    this.exitScope();
  };

  pp$5.isSimpleParamList = function(params) {
    for (var i = 0, list = params; i < list.length; i += 1)
      {
      var param = list[i];

      if (param.type !== "Identifier") { return false
    } }
    return true
  };

  // Checks function params for various disallowed patterns such as using "eval"
  // or "arguments" and duplicate parameters.

  pp$5.checkParams = function(node, allowDuplicates) {
    var nameHash = Object.create(null);
    for (var i = 0, list = node.params; i < list.length; i += 1)
      {
      var param = list[i];

      this.checkLValInnerPattern(param, BIND_VAR, allowDuplicates ? null : nameHash);
    }
  };

  // Parses a comma-separated list of expressions, and returns them as
  // an array. `close` is the token type that ends the list, and
  // `allowEmpty` can be turned on to allow subsequent commas with
  // nothing in between them to be parsed as `null` (which is needed
  // for array literals).

  pp$5.parseExprList = function(close, allowTrailingComma, allowEmpty, refDestructuringErrors) {
    var elts = [], first = true;
    while (!this.eat(close)) {
      if (!first) {
        this.expect(types$1.comma);
        if (allowTrailingComma && this.afterTrailingComma(close)) { break }
      } else { first = false; }

      var elt = (void 0);
      if (allowEmpty && this.type === types$1.comma)
        { elt = null; }
      else if (this.type === types$1.ellipsis) {
        elt = this.parseSpread(refDestructuringErrors);
        if (refDestructuringErrors && this.type === types$1.comma && refDestructuringErrors.trailingComma < 0)
          { refDestructuringErrors.trailingComma = this.start; }
      } else {
        elt = this.parseMaybeAssign(false, refDestructuringErrors);
      }
      elts.push(elt);
    }
    return elts
  };

  pp$5.checkUnreserved = function(ref) {
    var start = ref.start;
    var end = ref.end;
    var name = ref.name;

    if (this.inGenerator && name === "yield")
      { this.raiseRecoverable(start, "Cannot use 'yield' as identifier inside a generator"); }
    if (this.inAsync && name === "await")
      { this.raiseRecoverable(start, "Cannot use 'await' as identifier inside an async function"); }
    if (!(this.currentThisScope().flags & SCOPE_VAR) && name === "arguments")
      { this.raiseRecoverable(start, "Cannot use 'arguments' in class field initializer"); }
    if (this.inClassStaticBlock && (name === "arguments" || name === "await"))
      { this.raise(start, ("Cannot use " + name + " in class static initialization block")); }
    if (this.keywords.test(name))
      { this.raise(start, ("Unexpected keyword '" + name + "'")); }
    if (this.options.ecmaVersion < 6 &&
      this.input.slice(start, end).indexOf("\\") !== -1) { return }
    var re = this.strict ? this.reservedWordsStrict : this.reservedWords;
    if (re.test(name)) {
      if (!this.inAsync && name === "await")
        { this.raiseRecoverable(start, "Cannot use keyword 'await' outside an async function"); }
      this.raiseRecoverable(start, ("The keyword '" + name + "' is reserved"));
    }
  };

  // Parse the next token as an identifier. If `liberal` is true (used
  // when parsing properties), it will also convert keywords into
  // identifiers.

  pp$5.parseIdent = function(liberal) {
    var node = this.parseIdentNode();
    this.next(!!liberal);
    this.finishNode(node, "Identifier");
    if (!liberal) {
      this.checkUnreserved(node);
      if (node.name === "await" && !this.awaitIdentPos)
        { this.awaitIdentPos = node.start; }
    }
    return node
  };

  pp$5.parseIdentNode = function() {
    var node = this.startNode();
    if (this.type === types$1.name) {
      node.name = this.value;
    } else if (this.type.keyword) {
      node.name = this.type.keyword;

      // To fix https://github.com/acornjs/acorn/issues/575
      // `class` and `function` keywords push new context into this.context.
      // But there is no chance to pop the context if the keyword is consumed as an identifier such as a property name.
      // If the previous token is a dot, this does not apply because the context-managing code already ignored the keyword
      if ((node.name === "class" || node.name === "function") &&
        (this.lastTokEnd !== this.lastTokStart + 1 || this.input.charCodeAt(this.lastTokStart) !== 46)) {
        this.context.pop();
      }
      this.type = types$1.name;
    } else {
      this.unexpected();
    }
    return node
  };

  pp$5.parsePrivateIdent = function() {
    var node = this.startNode();
    if (this.type === types$1.privateId) {
      node.name = this.value;
    } else {
      this.unexpected();
    }
    this.next();
    this.finishNode(node, "PrivateIdentifier");

    // For validating existence
    if (this.options.checkPrivateFields) {
      if (this.privateNameStack.length === 0) {
        this.raise(node.start, ("Private field '#" + (node.name) + "' must be declared in an enclosing class"));
      } else {
        this.privateNameStack[this.privateNameStack.length - 1].used.push(node);
      }
    }

    return node
  };

  // Parses yield expression inside generator.

  pp$5.parseYield = function(forInit) {
    if (!this.yieldPos) { this.yieldPos = this.start; }

    var node = this.startNode();
    this.next();
    if (this.type === types$1.semi || this.canInsertSemicolon() || (this.type !== types$1.star && !this.type.startsExpr)) {
      node.delegate = false;
      node.argument = null;
    } else {
      node.delegate = this.eat(types$1.star);
      node.argument = this.parseMaybeAssign(forInit);
    }
    return this.finishNode(node, "YieldExpression")
  };

  pp$5.parseAwait = function(forInit) {
    if (!this.awaitPos) { this.awaitPos = this.start; }

    var node = this.startNode();
    this.next();
    node.argument = this.parseMaybeUnary(null, true, false, forInit);
    return this.finishNode(node, "AwaitExpression")
  };

  var pp$4 = Parser.prototype;

  // This function is used to raise exceptions on parse errors. It
  // takes an offset integer (into the current `input`) to indicate
  // the location of the error, attaches the position to the end
  // of the error message, and then raises a `SyntaxError` with that
  // message.

  pp$4.raise = function(pos, message) {
    var loc = getLineInfo(this.input, pos);
    message += " (" + loc.line + ":" + loc.column + ")";
    if (this.sourceFile) {
      message += " in " + this.sourceFile;
    }
    var err = new SyntaxError(message);
    err.pos = pos; err.loc = loc; err.raisedAt = this.pos;
    throw err
  };

  pp$4.raiseRecoverable = pp$4.raise;

  pp$4.curPosition = function() {
    if (this.options.locations) {
      return new Position(this.curLine, this.pos - this.lineStart)
    }
  };

  var pp$3 = Parser.prototype;

  var Scope = function Scope(flags) {
    this.flags = flags;
    // A list of var-declared names in the current lexical scope
    this.var = [];
    // A list of lexically-declared names in the current lexical scope
    this.lexical = [];
    // A list of lexically-declared FunctionDeclaration names in the current lexical scope
    this.functions = [];
  };

  // The functions in this module keep track of declared variables in the current scope in order to detect duplicate variable names.

  pp$3.enterScope = function(flags) {
    this.scopeStack.push(new Scope(flags));
  };

  pp$3.exitScope = function() {
    this.scopeStack.pop();
  };

  // The spec says:
  // > At the top level of a function, or script, function declarations are
  // > treated like var declarations rather than like lexical declarations.
  pp$3.treatFunctionsAsVarInScope = function(scope) {
    return (scope.flags & SCOPE_FUNCTION) || !this.inModule && (scope.flags & SCOPE_TOP)
  };

  pp$3.declareName = function(name, bindingType, pos) {
    var redeclared = false;
    if (bindingType === BIND_LEXICAL) {
      var scope = this.currentScope();
      redeclared = scope.lexical.indexOf(name) > -1 || scope.functions.indexOf(name) > -1 || scope.var.indexOf(name) > -1;
      scope.lexical.push(name);
      if (this.inModule && (scope.flags & SCOPE_TOP))
        { delete this.undefinedExports[name]; }
    } else if (bindingType === BIND_SIMPLE_CATCH) {
      var scope$1 = this.currentScope();
      scope$1.lexical.push(name);
    } else if (bindingType === BIND_FUNCTION) {
      var scope$2 = this.currentScope();
      if (this.treatFunctionsAsVar)
        { redeclared = scope$2.lexical.indexOf(name) > -1; }
      else
        { redeclared = scope$2.lexical.indexOf(name) > -1 || scope$2.var.indexOf(name) > -1; }
      scope$2.functions.push(name);
    } else {
      for (var i = this.scopeStack.length - 1; i >= 0; --i) {
        var scope$3 = this.scopeStack[i];
        if (scope$3.lexical.indexOf(name) > -1 && !((scope$3.flags & SCOPE_SIMPLE_CATCH) && scope$3.lexical[0] === name) ||
            !this.treatFunctionsAsVarInScope(scope$3) && scope$3.functions.indexOf(name) > -1) {
          redeclared = true;
          break
        }
        scope$3.var.push(name);
        if (this.inModule && (scope$3.flags & SCOPE_TOP))
          { delete this.undefinedExports[name]; }
        if (scope$3.flags & SCOPE_VAR) { break }
      }
    }
    if (redeclared) { this.raiseRecoverable(pos, ("Identifier '" + name + "' has already been declared")); }
  };

  pp$3.checkLocalExport = function(id) {
    // scope.functions must be empty as Module code is always strict.
    if (this.scopeStack[0].lexical.indexOf(id.name) === -1 &&
        this.scopeStack[0].var.indexOf(id.name) === -1) {
      this.undefinedExports[id.name] = id;
    }
  };

  pp$3.currentScope = function() {
    return this.scopeStack[this.scopeStack.length - 1]
  };

  pp$3.currentVarScope = function() {
    for (var i = this.scopeStack.length - 1;; i--) {
      var scope = this.scopeStack[i];
      if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK)) { return scope }
    }
  };

  // Could be useful for `this`, `new.target`, `super()`, `super.property`, and `super[property]`.
  pp$3.currentThisScope = function() {
    for (var i = this.scopeStack.length - 1;; i--) {
      var scope = this.scopeStack[i];
      if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK) &&
          !(scope.flags & SCOPE_ARROW)) { return scope }
    }
  };

  var Node = function Node(parser, pos, loc) {
    this.type = "";
    this.start = pos;
    this.end = 0;
    if (parser.options.locations)
      { this.loc = new SourceLocation(parser, loc); }
    if (parser.options.directSourceFile)
      { this.sourceFile = parser.options.directSourceFile; }
    if (parser.options.ranges)
      { this.range = [pos, 0]; }
  };

  // Start an AST node, attaching a start offset.

  var pp$2 = Parser.prototype;

  pp$2.startNode = function() {
    return new Node(this, this.start, this.startLoc)
  };

  pp$2.startNodeAt = function(pos, loc) {
    return new Node(this, pos, loc)
  };

  // Finish an AST node, adding `type` and `end` properties.

  function finishNodeAt(node, type, pos, loc) {
    node.type = type;
    node.end = pos;
    if (this.options.locations)
      { node.loc.end = loc; }
    if (this.options.ranges)
      { node.range[1] = pos; }
    return node
  }

  pp$2.finishNode = function(node, type) {
    return finishNodeAt.call(this, node, type, this.lastTokEnd, this.lastTokEndLoc)
  };

  // Finish node at given position

  pp$2.finishNodeAt = function(node, type, pos, loc) {
    return finishNodeAt.call(this, node, type, pos, loc)
  };

  pp$2.copyNode = function(node) {
    var newNode = new Node(this, node.start, this.startLoc);
    for (var prop in node) { newNode[prop] = node[prop]; }
    return newNode
  };

  // This file was generated by "bin/generate-unicode-script-values.js". Do not modify manually!
  var scriptValuesAddedInUnicode = "Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz";

  // This file contains Unicode properties extracted from the ECMAScript specification.
  // The lists are extracted like so:
  // $$('#table-binary-unicode-properties > figure > table > tbody > tr > td:nth-child(1) code').map(el => el.innerText)

  // #table-binary-unicode-properties
  var ecma9BinaryProperties = "ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS";
  var ecma10BinaryProperties = ecma9BinaryProperties + " Extended_Pictographic";
  var ecma11BinaryProperties = ecma10BinaryProperties;
  var ecma12BinaryProperties = ecma11BinaryProperties + " EBase EComp EMod EPres ExtPict";
  var ecma13BinaryProperties = ecma12BinaryProperties;
  var ecma14BinaryProperties = ecma13BinaryProperties;

  var unicodeBinaryProperties = {
    9: ecma9BinaryProperties,
    10: ecma10BinaryProperties,
    11: ecma11BinaryProperties,
    12: ecma12BinaryProperties,
    13: ecma13BinaryProperties,
    14: ecma14BinaryProperties
  };

  // #table-binary-unicode-properties-of-strings
  var ecma14BinaryPropertiesOfStrings = "Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji";

  var unicodeBinaryPropertiesOfStrings = {
    9: "",
    10: "",
    11: "",
    12: "",
    13: "",
    14: ecma14BinaryPropertiesOfStrings
  };

  // #table-unicode-general-category-values
  var unicodeGeneralCategoryValues = "Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu";

  // #table-unicode-script-values
  var ecma9ScriptValues = "Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb";
  var ecma10ScriptValues = ecma9ScriptValues + " Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd";
  var ecma11ScriptValues = ecma10ScriptValues + " Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho";
  var ecma12ScriptValues = ecma11ScriptValues + " Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi";
  var ecma13ScriptValues = ecma12ScriptValues + " Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith";
  var ecma14ScriptValues = ecma13ScriptValues + " " + scriptValuesAddedInUnicode;

  var unicodeScriptValues = {
    9: ecma9ScriptValues,
    10: ecma10ScriptValues,
    11: ecma11ScriptValues,
    12: ecma12ScriptValues,
    13: ecma13ScriptValues,
    14: ecma14ScriptValues
  };

  var data = {};
  function buildUnicodeData(ecmaVersion) {
    var d = data[ecmaVersion] = {
      binary: wordsRegexp(unicodeBinaryProperties[ecmaVersion] + " " + unicodeGeneralCategoryValues),
      binaryOfStrings: wordsRegexp(unicodeBinaryPropertiesOfStrings[ecmaVersion]),
      nonBinary: {
        General_Category: wordsRegexp(unicodeGeneralCategoryValues),
        Script: wordsRegexp(unicodeScriptValues[ecmaVersion])
      }
    };
    d.nonBinary.Script_Extensions = d.nonBinary.Script;

    d.nonBinary.gc = d.nonBinary.General_Category;
    d.nonBinary.sc = d.nonBinary.Script;
    d.nonBinary.scx = d.nonBinary.Script_Extensions;
  }

  for (var i = 0, list = [9, 10, 11, 12, 13, 14]; i < list.length; i += 1) {
    var ecmaVersion = list[i];

    buildUnicodeData(ecmaVersion);
  }

  var pp$1 = Parser.prototype;

  // Track disjunction structure to determine whether a duplicate
  // capture group name is allowed because it is in a separate branch.
  var BranchID = function BranchID(parent, base) {
    // Parent disjunction branch
    this.parent = parent;
    // Identifies this set of sibling branches
    this.base = base || this;
  };

  BranchID.prototype.separatedFrom = function separatedFrom (alt) {
    // A branch is separate from another branch if they or any of
    // their parents are siblings in a given disjunction
    for (var self = this; self; self = self.parent) {
      for (var other = alt; other; other = other.parent) {
        if (self.base === other.base && self !== other) { return true }
      }
    }
    return false
  };

  BranchID.prototype.sibling = function sibling () {
    return new BranchID(this.parent, this.base)
  };

  var RegExpValidationState = function RegExpValidationState(parser) {
    this.parser = parser;
    this.validFlags = "gim" + (parser.options.ecmaVersion >= 6 ? "uy" : "") + (parser.options.ecmaVersion >= 9 ? "s" : "") + (parser.options.ecmaVersion >= 13 ? "d" : "") + (parser.options.ecmaVersion >= 15 ? "v" : "");
    this.unicodeProperties = data[parser.options.ecmaVersion >= 14 ? 14 : parser.options.ecmaVersion];
    this.source = "";
    this.flags = "";
    this.start = 0;
    this.switchU = false;
    this.switchV = false;
    this.switchN = false;
    this.pos = 0;
    this.lastIntValue = 0;
    this.lastStringValue = "";
    this.lastAssertionIsQuantifiable = false;
    this.numCapturingParens = 0;
    this.maxBackReference = 0;
    this.groupNames = Object.create(null);
    this.backReferenceNames = [];
    this.branchID = null;
  };

  RegExpValidationState.prototype.reset = function reset (start, pattern, flags) {
    var unicodeSets = flags.indexOf("v") !== -1;
    var unicode = flags.indexOf("u") !== -1;
    this.start = start | 0;
    this.source = pattern + "";
    this.flags = flags;
    if (unicodeSets && this.parser.options.ecmaVersion >= 15) {
      this.switchU = true;
      this.switchV = true;
      this.switchN = true;
    } else {
      this.switchU = unicode && this.parser.options.ecmaVersion >= 6;
      this.switchV = false;
      this.switchN = unicode && this.parser.options.ecmaVersion >= 9;
    }
  };

  RegExpValidationState.prototype.raise = function raise (message) {
    this.parser.raiseRecoverable(this.start, ("Invalid regular expression: /" + (this.source) + "/: " + message));
  };

  // If u flag is given, this returns the code point at the index (it combines a surrogate pair).
  // Otherwise, this returns the code unit of the index (can be a part of a surrogate pair).
  RegExpValidationState.prototype.at = function at (i, forceU) {
      if ( forceU === void 0 ) forceU = false;

    var s = this.source;
    var l = s.length;
    if (i >= l) {
      return -1
    }
    var c = s.charCodeAt(i);
    if (!(forceU || this.switchU) || c <= 0xD7FF || c >= 0xE000 || i + 1 >= l) {
      return c
    }
    var next = s.charCodeAt(i + 1);
    return next >= 0xDC00 && next <= 0xDFFF ? (c << 10) + next - 0x35FDC00 : c
  };

  RegExpValidationState.prototype.nextIndex = function nextIndex (i, forceU) {
      if ( forceU === void 0 ) forceU = false;

    var s = this.source;
    var l = s.length;
    if (i >= l) {
      return l
    }
    var c = s.charCodeAt(i), next;
    if (!(forceU || this.switchU) || c <= 0xD7FF || c >= 0xE000 || i + 1 >= l ||
        (next = s.charCodeAt(i + 1)) < 0xDC00 || next > 0xDFFF) {
      return i + 1
    }
    return i + 2
  };

  RegExpValidationState.prototype.current = function current (forceU) {
      if ( forceU === void 0 ) forceU = false;

    return this.at(this.pos, forceU)
  };

  RegExpValidationState.prototype.lookahead = function lookahead (forceU) {
      if ( forceU === void 0 ) forceU = false;

    return this.at(this.nextIndex(this.pos, forceU), forceU)
  };

  RegExpValidationState.prototype.advance = function advance (forceU) {
      if ( forceU === void 0 ) forceU = false;

    this.pos = this.nextIndex(this.pos, forceU);
  };

  RegExpValidationState.prototype.eat = function eat (ch, forceU) {
      if ( forceU === void 0 ) forceU = false;

    if (this.current(forceU) === ch) {
      this.advance(forceU);
      return true
    }
    return false
  };

  RegExpValidationState.prototype.eatChars = function eatChars (chs, forceU) {
      if ( forceU === void 0 ) forceU = false;

    var pos = this.pos;
    for (var i = 0, list = chs; i < list.length; i += 1) {
      var ch = list[i];

        var current = this.at(pos, forceU);
      if (current === -1 || current !== ch) {
        return false
      }
      pos = this.nextIndex(pos, forceU);
    }
    this.pos = pos;
    return true
  };

  /**
   * Validate the flags part of a given RegExpLiteral.
   *
   * @param {RegExpValidationState} state The state to validate RegExp.
   * @returns {void}
   */
  pp$1.validateRegExpFlags = function(state) {
    var validFlags = state.validFlags;
    var flags = state.flags;

    var u = false;
    var v = false;

    for (var i = 0; i < flags.length; i++) {
      var flag = flags.charAt(i);
      if (validFlags.indexOf(flag) === -1) {
        this.raise(state.start, "Invalid regular expression flag");
      }
      if (flags.indexOf(flag, i + 1) > -1) {
        this.raise(state.start, "Duplicate regular expression flag");
      }
      if (flag === "u") { u = true; }
      if (flag === "v") { v = true; }
    }
    if (this.options.ecmaVersion >= 15 && u && v) {
      this.raise(state.start, "Invalid regular expression flag");
    }
  };

  function hasProp(obj) {
    for (var _ in obj) { return true }
    return false
  }

  /**
   * Validate the pattern part of a given RegExpLiteral.
   *
   * @param {RegExpValidationState} state The state to validate RegExp.
   * @returns {void}
   */
  pp$1.validateRegExpPattern = function(state) {
    this.regexp_pattern(state);

    // The goal symbol for the parse is |Pattern[~U, ~N]|. If the result of
    // parsing contains a |GroupName|, reparse with the goal symbol
    // |Pattern[~U, +N]| and use this result instead. Throw a *SyntaxError*
    // exception if _P_ did not conform to the grammar, if any elements of _P_
    // were not matched by the parse, or if any Early Error conditions exist.
    if (!state.switchN && this.options.ecmaVersion >= 9 && hasProp(state.groupNames)) {
      state.switchN = true;
      this.regexp_pattern(state);
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Pattern
  pp$1.regexp_pattern = function(state) {
    state.pos = 0;
    state.lastIntValue = 0;
    state.lastStringValue = "";
    state.lastAssertionIsQuantifiable = false;
    state.numCapturingParens = 0;
    state.maxBackReference = 0;
    state.groupNames = Object.create(null);
    state.backReferenceNames.length = 0;
    state.branchID = null;

    this.regexp_disjunction(state);

    if (state.pos !== state.source.length) {
      // Make the same messages as V8.
      if (state.eat(0x29 /* ) */)) {
        state.raise("Unmatched ')'");
      }
      if (state.eat(0x5D /* ] */) || state.eat(0x7D /* } */)) {
        state.raise("Lone quantifier brackets");
      }
    }
    if (state.maxBackReference > state.numCapturingParens) {
      state.raise("Invalid escape");
    }
    for (var i = 0, list = state.backReferenceNames; i < list.length; i += 1) {
      var name = list[i];

      if (!state.groupNames[name]) {
        state.raise("Invalid named capture referenced");
      }
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Disjunction
  pp$1.regexp_disjunction = function(state) {
    var trackDisjunction = this.options.ecmaVersion >= 16;
    if (trackDisjunction) { state.branchID = new BranchID(state.branchID, null); }
    this.regexp_alternative(state);
    while (state.eat(0x7C /* | */)) {
      if (trackDisjunction) { state.branchID = state.branchID.sibling(); }
      this.regexp_alternative(state);
    }
    if (trackDisjunction) { state.branchID = state.branchID.parent; }

    // Make the same message as V8.
    if (this.regexp_eatQuantifier(state, true)) {
      state.raise("Nothing to repeat");
    }
    if (state.eat(0x7B /* { */)) {
      state.raise("Lone quantifier brackets");
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Alternative
  pp$1.regexp_alternative = function(state) {
    while (state.pos < state.source.length && this.regexp_eatTerm(state)) {}
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-Term
  pp$1.regexp_eatTerm = function(state) {
    if (this.regexp_eatAssertion(state)) {
      // Handle `QuantifiableAssertion Quantifier` alternative.
      // `state.lastAssertionIsQuantifiable` is true if the last eaten Assertion
      // is a QuantifiableAssertion.
      if (state.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(state)) {
        // Make the same message as V8.
        if (state.switchU) {
          state.raise("Invalid quantifier");
        }
      }
      return true
    }

    if (state.switchU ? this.regexp_eatAtom(state) : this.regexp_eatExtendedAtom(state)) {
      this.regexp_eatQuantifier(state);
      return true
    }

    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-Assertion
  pp$1.regexp_eatAssertion = function(state) {
    var start = state.pos;
    state.lastAssertionIsQuantifiable = false;

    // ^, $
    if (state.eat(0x5E /* ^ */) || state.eat(0x24 /* $ */)) {
      return true
    }

    // \b \B
    if (state.eat(0x5C /* \ */)) {
      if (state.eat(0x42 /* B */) || state.eat(0x62 /* b */)) {
        return true
      }
      state.pos = start;
    }

    // Lookahead / Lookbehind
    if (state.eat(0x28 /* ( */) && state.eat(0x3F /* ? */)) {
      var lookbehind = false;
      if (this.options.ecmaVersion >= 9) {
        lookbehind = state.eat(0x3C /* < */);
      }
      if (state.eat(0x3D /* = */) || state.eat(0x21 /* ! */)) {
        this.regexp_disjunction(state);
        if (!state.eat(0x29 /* ) */)) {
          state.raise("Unterminated group");
        }
        state.lastAssertionIsQuantifiable = !lookbehind;
        return true
      }
    }

    state.pos = start;
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Quantifier
  pp$1.regexp_eatQuantifier = function(state, noError) {
    if ( noError === void 0 ) noError = false;

    if (this.regexp_eatQuantifierPrefix(state, noError)) {
      state.eat(0x3F /* ? */);
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-QuantifierPrefix
  pp$1.regexp_eatQuantifierPrefix = function(state, noError) {
    return (
      state.eat(0x2A /* * */) ||
      state.eat(0x2B /* + */) ||
      state.eat(0x3F /* ? */) ||
      this.regexp_eatBracedQuantifier(state, noError)
    )
  };
  pp$1.regexp_eatBracedQuantifier = function(state, noError) {
    var start = state.pos;
    if (state.eat(0x7B /* { */)) {
      var min = 0, max = -1;
      if (this.regexp_eatDecimalDigits(state)) {
        min = state.lastIntValue;
        if (state.eat(0x2C /* , */) && this.regexp_eatDecimalDigits(state)) {
          max = state.lastIntValue;
        }
        if (state.eat(0x7D /* } */)) {
          // SyntaxError in https://www.ecma-international.org/ecma-262/8.0/#sec-term
          if (max !== -1 && max < min && !noError) {
            state.raise("numbers out of order in {} quantifier");
          }
          return true
        }
      }
      if (state.switchU && !noError) {
        state.raise("Incomplete quantifier");
      }
      state.pos = start;
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Atom
  pp$1.regexp_eatAtom = function(state) {
    return (
      this.regexp_eatPatternCharacters(state) ||
      state.eat(0x2E /* . */) ||
      this.regexp_eatReverseSolidusAtomEscape(state) ||
      this.regexp_eatCharacterClass(state) ||
      this.regexp_eatUncapturingGroup(state) ||
      this.regexp_eatCapturingGroup(state)
    )
  };
  pp$1.regexp_eatReverseSolidusAtomEscape = function(state) {
    var start = state.pos;
    if (state.eat(0x5C /* \ */)) {
      if (this.regexp_eatAtomEscape(state)) {
        return true
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatUncapturingGroup = function(state) {
    var start = state.pos;
    if (state.eat(0x28 /* ( */)) {
      if (state.eat(0x3F /* ? */)) {
        if (this.options.ecmaVersion >= 16) {
          var addModifiers = this.regexp_eatModifiers(state);
          var hasHyphen = state.eat(0x2D /* - */);
          if (addModifiers || hasHyphen) {
            for (var i = 0; i < addModifiers.length; i++) {
              var modifier = addModifiers.charAt(i);
              if (addModifiers.indexOf(modifier, i + 1) > -1) {
                state.raise("Duplicate regular expression modifiers");
              }
            }
            if (hasHyphen) {
              var removeModifiers = this.regexp_eatModifiers(state);
              if (!addModifiers && !removeModifiers && state.current() === 0x3A /* : */) {
                state.raise("Invalid regular expression modifiers");
              }
              for (var i$1 = 0; i$1 < removeModifiers.length; i$1++) {
                var modifier$1 = removeModifiers.charAt(i$1);
                if (
                  removeModifiers.indexOf(modifier$1, i$1 + 1) > -1 ||
                  addModifiers.indexOf(modifier$1) > -1
                ) {
                  state.raise("Duplicate regular expression modifiers");
                }
              }
            }
          }
        }
        if (state.eat(0x3A /* : */)) {
          this.regexp_disjunction(state);
          if (state.eat(0x29 /* ) */)) {
            return true
          }
          state.raise("Unterminated group");
        }
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatCapturingGroup = function(state) {
    if (state.eat(0x28 /* ( */)) {
      if (this.options.ecmaVersion >= 9) {
        this.regexp_groupSpecifier(state);
      } else if (state.current() === 0x3F /* ? */) {
        state.raise("Invalid group");
      }
      this.regexp_disjunction(state);
      if (state.eat(0x29 /* ) */)) {
        state.numCapturingParens += 1;
        return true
      }
      state.raise("Unterminated group");
    }
    return false
  };
  // RegularExpressionModifiers ::
  //   [empty]
  //   RegularExpressionModifiers RegularExpressionModifier
  pp$1.regexp_eatModifiers = function(state) {
    var modifiers = "";
    var ch = 0;
    while ((ch = state.current()) !== -1 && isRegularExpressionModifier(ch)) {
      modifiers += codePointToString(ch);
      state.advance();
    }
    return modifiers
  };
  // RegularExpressionModifier :: one of
  //   `i` `m` `s`
  function isRegularExpressionModifier(ch) {
    return ch === 0x69 /* i */ || ch === 0x6d /* m */ || ch === 0x73 /* s */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ExtendedAtom
  pp$1.regexp_eatExtendedAtom = function(state) {
    return (
      state.eat(0x2E /* . */) ||
      this.regexp_eatReverseSolidusAtomEscape(state) ||
      this.regexp_eatCharacterClass(state) ||
      this.regexp_eatUncapturingGroup(state) ||
      this.regexp_eatCapturingGroup(state) ||
      this.regexp_eatInvalidBracedQuantifier(state) ||
      this.regexp_eatExtendedPatternCharacter(state)
    )
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-InvalidBracedQuantifier
  pp$1.regexp_eatInvalidBracedQuantifier = function(state) {
    if (this.regexp_eatBracedQuantifier(state, true)) {
      state.raise("Nothing to repeat");
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-SyntaxCharacter
  pp$1.regexp_eatSyntaxCharacter = function(state) {
    var ch = state.current();
    if (isSyntaxCharacter(ch)) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }
    return false
  };
  function isSyntaxCharacter(ch) {
    return (
      ch === 0x24 /* $ */ ||
      ch >= 0x28 /* ( */ && ch <= 0x2B /* + */ ||
      ch === 0x2E /* . */ ||
      ch === 0x3F /* ? */ ||
      ch >= 0x5B /* [ */ && ch <= 0x5E /* ^ */ ||
      ch >= 0x7B /* { */ && ch <= 0x7D /* } */
    )
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-PatternCharacter
  // But eat eager.
  pp$1.regexp_eatPatternCharacters = function(state) {
    var start = state.pos;
    var ch = 0;
    while ((ch = state.current()) !== -1 && !isSyntaxCharacter(ch)) {
      state.advance();
    }
    return state.pos !== start
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ExtendedPatternCharacter
  pp$1.regexp_eatExtendedPatternCharacter = function(state) {
    var ch = state.current();
    if (
      ch !== -1 &&
      ch !== 0x24 /* $ */ &&
      !(ch >= 0x28 /* ( */ && ch <= 0x2B /* + */) &&
      ch !== 0x2E /* . */ &&
      ch !== 0x3F /* ? */ &&
      ch !== 0x5B /* [ */ &&
      ch !== 0x5E /* ^ */ &&
      ch !== 0x7C /* | */
    ) {
      state.advance();
      return true
    }
    return false
  };

  // GroupSpecifier ::
  //   [empty]
  //   `?` GroupName
  pp$1.regexp_groupSpecifier = function(state) {
    if (state.eat(0x3F /* ? */)) {
      if (!this.regexp_eatGroupName(state)) { state.raise("Invalid group"); }
      var trackDisjunction = this.options.ecmaVersion >= 16;
      var known = state.groupNames[state.lastStringValue];
      if (known) {
        if (trackDisjunction) {
          for (var i = 0, list = known; i < list.length; i += 1) {
            var altID = list[i];

            if (!altID.separatedFrom(state.branchID))
              { state.raise("Duplicate capture group name"); }
          }
        } else {
          state.raise("Duplicate capture group name");
        }
      }
      if (trackDisjunction) {
        (known || (state.groupNames[state.lastStringValue] = [])).push(state.branchID);
      } else {
        state.groupNames[state.lastStringValue] = true;
      }
    }
  };

  // GroupName ::
  //   `<` RegExpIdentifierName `>`
  // Note: this updates `state.lastStringValue` property with the eaten name.
  pp$1.regexp_eatGroupName = function(state) {
    state.lastStringValue = "";
    if (state.eat(0x3C /* < */)) {
      if (this.regexp_eatRegExpIdentifierName(state) && state.eat(0x3E /* > */)) {
        return true
      }
      state.raise("Invalid capture group name");
    }
    return false
  };

  // RegExpIdentifierName ::
  //   RegExpIdentifierStart
  //   RegExpIdentifierName RegExpIdentifierPart
  // Note: this updates `state.lastStringValue` property with the eaten name.
  pp$1.regexp_eatRegExpIdentifierName = function(state) {
    state.lastStringValue = "";
    if (this.regexp_eatRegExpIdentifierStart(state)) {
      state.lastStringValue += codePointToString(state.lastIntValue);
      while (this.regexp_eatRegExpIdentifierPart(state)) {
        state.lastStringValue += codePointToString(state.lastIntValue);
      }
      return true
    }
    return false
  };

  // RegExpIdentifierStart ::
  //   UnicodeIDStart
  //   `$`
  //   `_`
  //   `\` RegExpUnicodeEscapeSequence[+U]
  pp$1.regexp_eatRegExpIdentifierStart = function(state) {
    var start = state.pos;
    var forceU = this.options.ecmaVersion >= 11;
    var ch = state.current(forceU);
    state.advance(forceU);

    if (ch === 0x5C /* \ */ && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
      ch = state.lastIntValue;
    }
    if (isRegExpIdentifierStart(ch)) {
      state.lastIntValue = ch;
      return true
    }

    state.pos = start;
    return false
  };
  function isRegExpIdentifierStart(ch) {
    return isIdentifierStart(ch, true) || ch === 0x24 /* $ */ || ch === 0x5F /* _ */
  }

  // RegExpIdentifierPart ::
  //   UnicodeIDContinue
  //   `$`
  //   `_`
  //   `\` RegExpUnicodeEscapeSequence[+U]
  //   <ZWNJ>
  //   <ZWJ>
  pp$1.regexp_eatRegExpIdentifierPart = function(state) {
    var start = state.pos;
    var forceU = this.options.ecmaVersion >= 11;
    var ch = state.current(forceU);
    state.advance(forceU);

    if (ch === 0x5C /* \ */ && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
      ch = state.lastIntValue;
    }
    if (isRegExpIdentifierPart(ch)) {
      state.lastIntValue = ch;
      return true
    }

    state.pos = start;
    return false
  };
  function isRegExpIdentifierPart(ch) {
    return isIdentifierChar(ch, true) || ch === 0x24 /* $ */ || ch === 0x5F /* _ */ || ch === 0x200C /* <ZWNJ> */ || ch === 0x200D /* <ZWJ> */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-AtomEscape
  pp$1.regexp_eatAtomEscape = function(state) {
    if (
      this.regexp_eatBackReference(state) ||
      this.regexp_eatCharacterClassEscape(state) ||
      this.regexp_eatCharacterEscape(state) ||
      (state.switchN && this.regexp_eatKGroupName(state))
    ) {
      return true
    }
    if (state.switchU) {
      // Make the same message as V8.
      if (state.current() === 0x63 /* c */) {
        state.raise("Invalid unicode escape");
      }
      state.raise("Invalid escape");
    }
    return false
  };
  pp$1.regexp_eatBackReference = function(state) {
    var start = state.pos;
    if (this.regexp_eatDecimalEscape(state)) {
      var n = state.lastIntValue;
      if (state.switchU) {
        // For SyntaxError in https://www.ecma-international.org/ecma-262/8.0/#sec-atomescape
        if (n > state.maxBackReference) {
          state.maxBackReference = n;
        }
        return true
      }
      if (n <= state.numCapturingParens) {
        return true
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatKGroupName = function(state) {
    if (state.eat(0x6B /* k */)) {
      if (this.regexp_eatGroupName(state)) {
        state.backReferenceNames.push(state.lastStringValue);
        return true
      }
      state.raise("Invalid named reference");
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-CharacterEscape
  pp$1.regexp_eatCharacterEscape = function(state) {
    return (
      this.regexp_eatControlEscape(state) ||
      this.regexp_eatCControlLetter(state) ||
      this.regexp_eatZero(state) ||
      this.regexp_eatHexEscapeSequence(state) ||
      this.regexp_eatRegExpUnicodeEscapeSequence(state, false) ||
      (!state.switchU && this.regexp_eatLegacyOctalEscapeSequence(state)) ||
      this.regexp_eatIdentityEscape(state)
    )
  };
  pp$1.regexp_eatCControlLetter = function(state) {
    var start = state.pos;
    if (state.eat(0x63 /* c */)) {
      if (this.regexp_eatControlLetter(state)) {
        return true
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatZero = function(state) {
    if (state.current() === 0x30 /* 0 */ && !isDecimalDigit(state.lookahead())) {
      state.lastIntValue = 0;
      state.advance();
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-ControlEscape
  pp$1.regexp_eatControlEscape = function(state) {
    var ch = state.current();
    if (ch === 0x74 /* t */) {
      state.lastIntValue = 0x09; /* \t */
      state.advance();
      return true
    }
    if (ch === 0x6E /* n */) {
      state.lastIntValue = 0x0A; /* \n */
      state.advance();
      return true
    }
    if (ch === 0x76 /* v */) {
      state.lastIntValue = 0x0B; /* \v */
      state.advance();
      return true
    }
    if (ch === 0x66 /* f */) {
      state.lastIntValue = 0x0C; /* \f */
      state.advance();
      return true
    }
    if (ch === 0x72 /* r */) {
      state.lastIntValue = 0x0D; /* \r */
      state.advance();
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-ControlLetter
  pp$1.regexp_eatControlLetter = function(state) {
    var ch = state.current();
    if (isControlLetter(ch)) {
      state.lastIntValue = ch % 0x20;
      state.advance();
      return true
    }
    return false
  };
  function isControlLetter(ch) {
    return (
      (ch >= 0x41 /* A */ && ch <= 0x5A /* Z */) ||
      (ch >= 0x61 /* a */ && ch <= 0x7A /* z */)
    )
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-RegExpUnicodeEscapeSequence
  pp$1.regexp_eatRegExpUnicodeEscapeSequence = function(state, forceU) {
    if ( forceU === void 0 ) forceU = false;

    var start = state.pos;
    var switchU = forceU || state.switchU;

    if (state.eat(0x75 /* u */)) {
      if (this.regexp_eatFixedHexDigits(state, 4)) {
        var lead = state.lastIntValue;
        if (switchU && lead >= 0xD800 && lead <= 0xDBFF) {
          var leadSurrogateEnd = state.pos;
          if (state.eat(0x5C /* \ */) && state.eat(0x75 /* u */) && this.regexp_eatFixedHexDigits(state, 4)) {
            var trail = state.lastIntValue;
            if (trail >= 0xDC00 && trail <= 0xDFFF) {
              state.lastIntValue = (lead - 0xD800) * 0x400 + (trail - 0xDC00) + 0x10000;
              return true
            }
          }
          state.pos = leadSurrogateEnd;
          state.lastIntValue = lead;
        }
        return true
      }
      if (
        switchU &&
        state.eat(0x7B /* { */) &&
        this.regexp_eatHexDigits(state) &&
        state.eat(0x7D /* } */) &&
        isValidUnicode(state.lastIntValue)
      ) {
        return true
      }
      if (switchU) {
        state.raise("Invalid unicode escape");
      }
      state.pos = start;
    }

    return false
  };
  function isValidUnicode(ch) {
    return ch >= 0 && ch <= 0x10FFFF
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-IdentityEscape
  pp$1.regexp_eatIdentityEscape = function(state) {
    if (state.switchU) {
      if (this.regexp_eatSyntaxCharacter(state)) {
        return true
      }
      if (state.eat(0x2F /* / */)) {
        state.lastIntValue = 0x2F; /* / */
        return true
      }
      return false
    }

    var ch = state.current();
    if (ch !== 0x63 /* c */ && (!state.switchN || ch !== 0x6B /* k */)) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }

    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-DecimalEscape
  pp$1.regexp_eatDecimalEscape = function(state) {
    state.lastIntValue = 0;
    var ch = state.current();
    if (ch >= 0x31 /* 1 */ && ch <= 0x39 /* 9 */) {
      do {
        state.lastIntValue = 10 * state.lastIntValue + (ch - 0x30 /* 0 */);
        state.advance();
      } while ((ch = state.current()) >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */)
      return true
    }
    return false
  };

  // Return values used by character set parsing methods, needed to
  // forbid negation of sets that can match strings.
  var CharSetNone = 0; // Nothing parsed
  var CharSetOk = 1; // Construct parsed, cannot contain strings
  var CharSetString = 2; // Construct parsed, can contain strings

  // https://www.ecma-international.org/ecma-262/8.0/#prod-CharacterClassEscape
  pp$1.regexp_eatCharacterClassEscape = function(state) {
    var ch = state.current();

    if (isCharacterClassEscape(ch)) {
      state.lastIntValue = -1;
      state.advance();
      return CharSetOk
    }

    var negate = false;
    if (
      state.switchU &&
      this.options.ecmaVersion >= 9 &&
      ((negate = ch === 0x50 /* P */) || ch === 0x70 /* p */)
    ) {
      state.lastIntValue = -1;
      state.advance();
      var result;
      if (
        state.eat(0x7B /* { */) &&
        (result = this.regexp_eatUnicodePropertyValueExpression(state)) &&
        state.eat(0x7D /* } */)
      ) {
        if (negate && result === CharSetString) { state.raise("Invalid property name"); }
        return result
      }
      state.raise("Invalid property name");
    }

    return CharSetNone
  };

  function isCharacterClassEscape(ch) {
    return (
      ch === 0x64 /* d */ ||
      ch === 0x44 /* D */ ||
      ch === 0x73 /* s */ ||
      ch === 0x53 /* S */ ||
      ch === 0x77 /* w */ ||
      ch === 0x57 /* W */
    )
  }

  // UnicodePropertyValueExpression ::
  //   UnicodePropertyName `=` UnicodePropertyValue
  //   LoneUnicodePropertyNameOrValue
  pp$1.regexp_eatUnicodePropertyValueExpression = function(state) {
    var start = state.pos;

    // UnicodePropertyName `=` UnicodePropertyValue
    if (this.regexp_eatUnicodePropertyName(state) && state.eat(0x3D /* = */)) {
      var name = state.lastStringValue;
      if (this.regexp_eatUnicodePropertyValue(state)) {
        var value = state.lastStringValue;
        this.regexp_validateUnicodePropertyNameAndValue(state, name, value);
        return CharSetOk
      }
    }
    state.pos = start;

    // LoneUnicodePropertyNameOrValue
    if (this.regexp_eatLoneUnicodePropertyNameOrValue(state)) {
      var nameOrValue = state.lastStringValue;
      return this.regexp_validateUnicodePropertyNameOrValue(state, nameOrValue)
    }
    return CharSetNone
  };

  pp$1.regexp_validateUnicodePropertyNameAndValue = function(state, name, value) {
    if (!hasOwn(state.unicodeProperties.nonBinary, name))
      { state.raise("Invalid property name"); }
    if (!state.unicodeProperties.nonBinary[name].test(value))
      { state.raise("Invalid property value"); }
  };

  pp$1.regexp_validateUnicodePropertyNameOrValue = function(state, nameOrValue) {
    if (state.unicodeProperties.binary.test(nameOrValue)) { return CharSetOk }
    if (state.switchV && state.unicodeProperties.binaryOfStrings.test(nameOrValue)) { return CharSetString }
    state.raise("Invalid property name");
  };

  // UnicodePropertyName ::
  //   UnicodePropertyNameCharacters
  pp$1.regexp_eatUnicodePropertyName = function(state) {
    var ch = 0;
    state.lastStringValue = "";
    while (isUnicodePropertyNameCharacter(ch = state.current())) {
      state.lastStringValue += codePointToString(ch);
      state.advance();
    }
    return state.lastStringValue !== ""
  };

  function isUnicodePropertyNameCharacter(ch) {
    return isControlLetter(ch) || ch === 0x5F /* _ */
  }

  // UnicodePropertyValue ::
  //   UnicodePropertyValueCharacters
  pp$1.regexp_eatUnicodePropertyValue = function(state) {
    var ch = 0;
    state.lastStringValue = "";
    while (isUnicodePropertyValueCharacter(ch = state.current())) {
      state.lastStringValue += codePointToString(ch);
      state.advance();
    }
    return state.lastStringValue !== ""
  };
  function isUnicodePropertyValueCharacter(ch) {
    return isUnicodePropertyNameCharacter(ch) || isDecimalDigit(ch)
  }

  // LoneUnicodePropertyNameOrValue ::
  //   UnicodePropertyValueCharacters
  pp$1.regexp_eatLoneUnicodePropertyNameOrValue = function(state) {
    return this.regexp_eatUnicodePropertyValue(state)
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-CharacterClass
  pp$1.regexp_eatCharacterClass = function(state) {
    if (state.eat(0x5B /* [ */)) {
      var negate = state.eat(0x5E /* ^ */);
      var result = this.regexp_classContents(state);
      if (!state.eat(0x5D /* ] */))
        { state.raise("Unterminated character class"); }
      if (negate && result === CharSetString)
        { state.raise("Negated character class may contain strings"); }
      return true
    }
    return false
  };

  // https://tc39.es/ecma262/#prod-ClassContents
  // https://www.ecma-international.org/ecma-262/8.0/#prod-ClassRanges
  pp$1.regexp_classContents = function(state) {
    if (state.current() === 0x5D /* ] */) { return CharSetOk }
    if (state.switchV) { return this.regexp_classSetExpression(state) }
    this.regexp_nonEmptyClassRanges(state);
    return CharSetOk
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-NonemptyClassRanges
  // https://www.ecma-international.org/ecma-262/8.0/#prod-NonemptyClassRangesNoDash
  pp$1.regexp_nonEmptyClassRanges = function(state) {
    while (this.regexp_eatClassAtom(state)) {
      var left = state.lastIntValue;
      if (state.eat(0x2D /* - */) && this.regexp_eatClassAtom(state)) {
        var right = state.lastIntValue;
        if (state.switchU && (left === -1 || right === -1)) {
          state.raise("Invalid character class");
        }
        if (left !== -1 && right !== -1 && left > right) {
          state.raise("Range out of order in character class");
        }
      }
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-ClassAtom
  // https://www.ecma-international.org/ecma-262/8.0/#prod-ClassAtomNoDash
  pp$1.regexp_eatClassAtom = function(state) {
    var start = state.pos;

    if (state.eat(0x5C /* \ */)) {
      if (this.regexp_eatClassEscape(state)) {
        return true
      }
      if (state.switchU) {
        // Make the same message as V8.
        var ch$1 = state.current();
        if (ch$1 === 0x63 /* c */ || isOctalDigit(ch$1)) {
          state.raise("Invalid class escape");
        }
        state.raise("Invalid escape");
      }
      state.pos = start;
    }

    var ch = state.current();
    if (ch !== 0x5D /* ] */) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }

    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ClassEscape
  pp$1.regexp_eatClassEscape = function(state) {
    var start = state.pos;

    if (state.eat(0x62 /* b */)) {
      state.lastIntValue = 0x08; /* <BS> */
      return true
    }

    if (state.switchU && state.eat(0x2D /* - */)) {
      state.lastIntValue = 0x2D; /* - */
      return true
    }

    if (!state.switchU && state.eat(0x63 /* c */)) {
      if (this.regexp_eatClassControlLetter(state)) {
        return true
      }
      state.pos = start;
    }

    return (
      this.regexp_eatCharacterClassEscape(state) ||
      this.regexp_eatCharacterEscape(state)
    )
  };

  // https://tc39.es/ecma262/#prod-ClassSetExpression
  // https://tc39.es/ecma262/#prod-ClassUnion
  // https://tc39.es/ecma262/#prod-ClassIntersection
  // https://tc39.es/ecma262/#prod-ClassSubtraction
  pp$1.regexp_classSetExpression = function(state) {
    var result = CharSetOk, subResult;
    if (this.regexp_eatClassSetRange(state)) ; else if (subResult = this.regexp_eatClassSetOperand(state)) {
      if (subResult === CharSetString) { result = CharSetString; }
      // https://tc39.es/ecma262/#prod-ClassIntersection
      var start = state.pos;
      while (state.eatChars([0x26, 0x26] /* && */)) {
        if (
          state.current() !== 0x26 /* & */ &&
          (subResult = this.regexp_eatClassSetOperand(state))
        ) {
          if (subResult !== CharSetString) { result = CharSetOk; }
          continue
        }
        state.raise("Invalid character in character class");
      }
      if (start !== state.pos) { return result }
      // https://tc39.es/ecma262/#prod-ClassSubtraction
      while (state.eatChars([0x2D, 0x2D] /* -- */)) {
        if (this.regexp_eatClassSetOperand(state)) { continue }
        state.raise("Invalid character in character class");
      }
      if (start !== state.pos) { return result }
    } else {
      state.raise("Invalid character in character class");
    }
    // https://tc39.es/ecma262/#prod-ClassUnion
    for (;;) {
      if (this.regexp_eatClassSetRange(state)) { continue }
      subResult = this.regexp_eatClassSetOperand(state);
      if (!subResult) { return result }
      if (subResult === CharSetString) { result = CharSetString; }
    }
  };

  // https://tc39.es/ecma262/#prod-ClassSetRange
  pp$1.regexp_eatClassSetRange = function(state) {
    var start = state.pos;
    if (this.regexp_eatClassSetCharacter(state)) {
      var left = state.lastIntValue;
      if (state.eat(0x2D /* - */) && this.regexp_eatClassSetCharacter(state)) {
        var right = state.lastIntValue;
        if (left !== -1 && right !== -1 && left > right) {
          state.raise("Range out of order in character class");
        }
        return true
      }
      state.pos = start;
    }
    return false
  };

  // https://tc39.es/ecma262/#prod-ClassSetOperand
  pp$1.regexp_eatClassSetOperand = function(state) {
    if (this.regexp_eatClassSetCharacter(state)) { return CharSetOk }
    return this.regexp_eatClassStringDisjunction(state) || this.regexp_eatNestedClass(state)
  };

  // https://tc39.es/ecma262/#prod-NestedClass
  pp$1.regexp_eatNestedClass = function(state) {
    var start = state.pos;
    if (state.eat(0x5B /* [ */)) {
      var negate = state.eat(0x5E /* ^ */);
      var result = this.regexp_classContents(state);
      if (state.eat(0x5D /* ] */)) {
        if (negate && result === CharSetString) {
          state.raise("Negated character class may contain strings");
        }
        return result
      }
      state.pos = start;
    }
    if (state.eat(0x5C /* \ */)) {
      var result$1 = this.regexp_eatCharacterClassEscape(state);
      if (result$1) {
        return result$1
      }
      state.pos = start;
    }
    return null
  };

  // https://tc39.es/ecma262/#prod-ClassStringDisjunction
  pp$1.regexp_eatClassStringDisjunction = function(state) {
    var start = state.pos;
    if (state.eatChars([0x5C, 0x71] /* \q */)) {
      if (state.eat(0x7B /* { */)) {
        var result = this.regexp_classStringDisjunctionContents(state);
        if (state.eat(0x7D /* } */)) {
          return result
        }
      } else {
        // Make the same message as V8.
        state.raise("Invalid escape");
      }
      state.pos = start;
    }
    return null
  };

  // https://tc39.es/ecma262/#prod-ClassStringDisjunctionContents
  pp$1.regexp_classStringDisjunctionContents = function(state) {
    var result = this.regexp_classString(state);
    while (state.eat(0x7C /* | */)) {
      if (this.regexp_classString(state) === CharSetString) { result = CharSetString; }
    }
    return result
  };

  // https://tc39.es/ecma262/#prod-ClassString
  // https://tc39.es/ecma262/#prod-NonEmptyClassString
  pp$1.regexp_classString = function(state) {
    var count = 0;
    while (this.regexp_eatClassSetCharacter(state)) { count++; }
    return count === 1 ? CharSetOk : CharSetString
  };

  // https://tc39.es/ecma262/#prod-ClassSetCharacter
  pp$1.regexp_eatClassSetCharacter = function(state) {
    var start = state.pos;
    if (state.eat(0x5C /* \ */)) {
      if (
        this.regexp_eatCharacterEscape(state) ||
        this.regexp_eatClassSetReservedPunctuator(state)
      ) {
        return true
      }
      if (state.eat(0x62 /* b */)) {
        state.lastIntValue = 0x08; /* <BS> */
        return true
      }
      state.pos = start;
      return false
    }
    var ch = state.current();
    if (ch < 0 || ch === state.lookahead() && isClassSetReservedDoublePunctuatorCharacter(ch)) { return false }
    if (isClassSetSyntaxCharacter(ch)) { return false }
    state.advance();
    state.lastIntValue = ch;
    return true
  };

  // https://tc39.es/ecma262/#prod-ClassSetReservedDoublePunctuator
  function isClassSetReservedDoublePunctuatorCharacter(ch) {
    return (
      ch === 0x21 /* ! */ ||
      ch >= 0x23 /* # */ && ch <= 0x26 /* & */ ||
      ch >= 0x2A /* * */ && ch <= 0x2C /* , */ ||
      ch === 0x2E /* . */ ||
      ch >= 0x3A /* : */ && ch <= 0x40 /* @ */ ||
      ch === 0x5E /* ^ */ ||
      ch === 0x60 /* ` */ ||
      ch === 0x7E /* ~ */
    )
  }

  // https://tc39.es/ecma262/#prod-ClassSetSyntaxCharacter
  function isClassSetSyntaxCharacter(ch) {
    return (
      ch === 0x28 /* ( */ ||
      ch === 0x29 /* ) */ ||
      ch === 0x2D /* - */ ||
      ch === 0x2F /* / */ ||
      ch >= 0x5B /* [ */ && ch <= 0x5D /* ] */ ||
      ch >= 0x7B /* { */ && ch <= 0x7D /* } */
    )
  }

  // https://tc39.es/ecma262/#prod-ClassSetReservedPunctuator
  pp$1.regexp_eatClassSetReservedPunctuator = function(state) {
    var ch = state.current();
    if (isClassSetReservedPunctuator(ch)) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }
    return false
  };

  // https://tc39.es/ecma262/#prod-ClassSetReservedPunctuator
  function isClassSetReservedPunctuator(ch) {
    return (
      ch === 0x21 /* ! */ ||
      ch === 0x23 /* # */ ||
      ch === 0x25 /* % */ ||
      ch === 0x26 /* & */ ||
      ch === 0x2C /* , */ ||
      ch === 0x2D /* - */ ||
      ch >= 0x3A /* : */ && ch <= 0x3E /* > */ ||
      ch === 0x40 /* @ */ ||
      ch === 0x60 /* ` */ ||
      ch === 0x7E /* ~ */
    )
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ClassControlLetter
  pp$1.regexp_eatClassControlLetter = function(state) {
    var ch = state.current();
    if (isDecimalDigit(ch) || ch === 0x5F /* _ */) {
      state.lastIntValue = ch % 0x20;
      state.advance();
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-HexEscapeSequence
  pp$1.regexp_eatHexEscapeSequence = function(state) {
    var start = state.pos;
    if (state.eat(0x78 /* x */)) {
      if (this.regexp_eatFixedHexDigits(state, 2)) {
        return true
      }
      if (state.switchU) {
        state.raise("Invalid escape");
      }
      state.pos = start;
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-DecimalDigits
  pp$1.regexp_eatDecimalDigits = function(state) {
    var start = state.pos;
    var ch = 0;
    state.lastIntValue = 0;
    while (isDecimalDigit(ch = state.current())) {
      state.lastIntValue = 10 * state.lastIntValue + (ch - 0x30 /* 0 */);
      state.advance();
    }
    return state.pos !== start
  };
  function isDecimalDigit(ch) {
    return ch >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-HexDigits
  pp$1.regexp_eatHexDigits = function(state) {
    var start = state.pos;
    var ch = 0;
    state.lastIntValue = 0;
    while (isHexDigit(ch = state.current())) {
      state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
      state.advance();
    }
    return state.pos !== start
  };
  function isHexDigit(ch) {
    return (
      (ch >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */) ||
      (ch >= 0x41 /* A */ && ch <= 0x46 /* F */) ||
      (ch >= 0x61 /* a */ && ch <= 0x66 /* f */)
    )
  }
  function hexToInt(ch) {
    if (ch >= 0x41 /* A */ && ch <= 0x46 /* F */) {
      return 10 + (ch - 0x41 /* A */)
    }
    if (ch >= 0x61 /* a */ && ch <= 0x66 /* f */) {
      return 10 + (ch - 0x61 /* a */)
    }
    return ch - 0x30 /* 0 */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-LegacyOctalEscapeSequence
  // Allows only 0-377(octal) i.e. 0-255(decimal).
  pp$1.regexp_eatLegacyOctalEscapeSequence = function(state) {
    if (this.regexp_eatOctalDigit(state)) {
      var n1 = state.lastIntValue;
      if (this.regexp_eatOctalDigit(state)) {
        var n2 = state.lastIntValue;
        if (n1 <= 3 && this.regexp_eatOctalDigit(state)) {
          state.lastIntValue = n1 * 64 + n2 * 8 + state.lastIntValue;
        } else {
          state.lastIntValue = n1 * 8 + n2;
        }
      } else {
        state.lastIntValue = n1;
      }
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-OctalDigit
  pp$1.regexp_eatOctalDigit = function(state) {
    var ch = state.current();
    if (isOctalDigit(ch)) {
      state.lastIntValue = ch - 0x30; /* 0 */
      state.advance();
      return true
    }
    state.lastIntValue = 0;
    return false
  };
  function isOctalDigit(ch) {
    return ch >= 0x30 /* 0 */ && ch <= 0x37 /* 7 */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Hex4Digits
  // https://www.ecma-international.org/ecma-262/8.0/#prod-HexDigit
  // And HexDigit HexDigit in https://www.ecma-international.org/ecma-262/8.0/#prod-HexEscapeSequence
  pp$1.regexp_eatFixedHexDigits = function(state, length) {
    var start = state.pos;
    state.lastIntValue = 0;
    for (var i = 0; i < length; ++i) {
      var ch = state.current();
      if (!isHexDigit(ch)) {
        state.pos = start;
        return false
      }
      state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
      state.advance();
    }
    return true
  };

  // Object type used to represent tokens. Note that normally, tokens
  // simply exist as properties on the parser object. This is only
  // used for the onToken callback and the external tokenizer.

  var Token = function Token(p) {
    this.type = p.type;
    this.value = p.value;
    this.start = p.start;
    this.end = p.end;
    if (p.options.locations)
      { this.loc = new SourceLocation(p, p.startLoc, p.endLoc); }
    if (p.options.ranges)
      { this.range = [p.start, p.end]; }
  };

  // ## Tokenizer

  var pp = Parser.prototype;

  // Move to the next token

  pp.next = function(ignoreEscapeSequenceInKeyword) {
    if (!ignoreEscapeSequenceInKeyword && this.type.keyword && this.containsEsc)
      { this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword); }
    if (this.options.onToken)
      { this.options.onToken(new Token(this)); }

    this.lastTokEnd = this.end;
    this.lastTokStart = this.start;
    this.lastTokEndLoc = this.endLoc;
    this.lastTokStartLoc = this.startLoc;
    this.nextToken();
  };

  pp.getToken = function() {
    this.next();
    return new Token(this)
  };

  // If we're in an ES6 environment, make parsers iterable
  if (typeof Symbol !== "undefined")
    { pp[Symbol.iterator] = function() {
      var this$1$1 = this;

      return {
        next: function () {
          var token = this$1$1.getToken();
          return {
            done: token.type === types$1.eof,
            value: token
          }
        }
      }
    }; }

  // Toggle strict mode. Re-reads the next number or string to please
  // pedantic tests (`"use strict"; 010;` should fail).

  // Read a single token, updating the parser object's token-related
  // properties.

  pp.nextToken = function() {
    var curContext = this.curContext();
    if (!curContext || !curContext.preserveSpace) { this.skipSpace(); }

    this.start = this.pos;
    if (this.options.locations) { this.startLoc = this.curPosition(); }
    if (this.pos >= this.input.length) { return this.finishToken(types$1.eof) }

    if (curContext.override) { return curContext.override(this) }
    else { this.readToken(this.fullCharCodeAtPos()); }
  };

  pp.readToken = function(code) {
    // Identifier or keyword. '\uXXXX' sequences are allowed in
    // identifiers, so '\' also dispatches to that.
    if (isIdentifierStart(code, this.options.ecmaVersion >= 6) || code === 92 /* '\' */)
      { return this.readWord() }

    return this.getTokenFromCode(code)
  };

  pp.fullCharCodeAt = function(pos) {
    var code = this.input.charCodeAt(pos);
    if (code <= 0xd7ff || code >= 0xdc00) { return code }
    var next = this.input.charCodeAt(pos + 1);
    return next <= 0xdbff || next >= 0xe000 ? code : (code << 10) + next - 0x35fdc00
  };

  pp.fullCharCodeAtPos = function() {
    return this.fullCharCodeAt(this.pos)
  };

  pp.skipBlockComment = function() {
    var startLoc = this.options.onComment && this.curPosition();
    var start = this.pos, end = this.input.indexOf("*/", this.pos += 2);
    if (end === -1) { this.raise(this.pos - 2, "Unterminated comment"); }
    this.pos = end + 2;
    if (this.options.locations) {
      for (var nextBreak = (void 0), pos = start; (nextBreak = nextLineBreak(this.input, pos, this.pos)) > -1;) {
        ++this.curLine;
        pos = this.lineStart = nextBreak;
      }
    }
    if (this.options.onComment)
      { this.options.onComment(true, this.input.slice(start + 2, end), start, this.pos,
                             startLoc, this.curPosition()); }
  };

  pp.skipLineComment = function(startSkip) {
    var start = this.pos;
    var startLoc = this.options.onComment && this.curPosition();
    var ch = this.input.charCodeAt(this.pos += startSkip);
    while (this.pos < this.input.length && !isNewLine(ch)) {
      ch = this.input.charCodeAt(++this.pos);
    }
    if (this.options.onComment)
      { this.options.onComment(false, this.input.slice(start + startSkip, this.pos), start, this.pos,
                             startLoc, this.curPosition()); }
  };

  // Called at the start of the parse and after every token. Skips
  // whitespace and comments, and.

  pp.skipSpace = function() {
    loop: while (this.pos < this.input.length) {
      var ch = this.input.charCodeAt(this.pos);
      switch (ch) {
      case 32: case 160: // ' '
        ++this.pos;
        break
      case 13:
        if (this.input.charCodeAt(this.pos + 1) === 10) {
          ++this.pos;
        }
      case 10: case 8232: case 8233:
        ++this.pos;
        if (this.options.locations) {
          ++this.curLine;
          this.lineStart = this.pos;
        }
        break
      case 47: // '/'
        switch (this.input.charCodeAt(this.pos + 1)) {
        case 42: // '*'
          this.skipBlockComment();
          break
        case 47:
          this.skipLineComment(2);
          break
        default:
          break loop
        }
        break
      default:
        if (ch > 8 && ch < 14 || ch >= 5760 && nonASCIIwhitespace.test(String.fromCharCode(ch))) {
          ++this.pos;
        } else {
          break loop
        }
      }
    }
  };

  // Called at the end of every token. Sets `end`, `val`, and
  // maintains `context` and `exprAllowed`, and skips the space after
  // the token, so that the next one's `start` will point at the
  // right position.

  pp.finishToken = function(type, val) {
    this.end = this.pos;
    if (this.options.locations) { this.endLoc = this.curPosition(); }
    var prevType = this.type;
    this.type = type;
    this.value = val;

    this.updateContext(prevType);
  };

  // ### Token reading

  // This is the function that is called to fetch the next token. It
  // is somewhat obscure, because it works in character codes rather
  // than characters, and because operator parsing has been inlined
  // into it.
  //
  // All in the name of speed.
  //
  pp.readToken_dot = function() {
    var next = this.input.charCodeAt(this.pos + 1);
    if (next >= 48 && next <= 57) { return this.readNumber(true) }
    var next2 = this.input.charCodeAt(this.pos + 2);
    if (this.options.ecmaVersion >= 6 && next === 46 && next2 === 46) { // 46 = dot '.'
      this.pos += 3;
      return this.finishToken(types$1.ellipsis)
    } else {
      ++this.pos;
      return this.finishToken(types$1.dot)
    }
  };

  pp.readToken_slash = function() { // '/'
    var next = this.input.charCodeAt(this.pos + 1);
    if (this.exprAllowed) { ++this.pos; return this.readRegexp() }
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(types$1.slash, 1)
  };

  pp.readToken_mult_modulo_exp = function(code) { // '%*'
    var next = this.input.charCodeAt(this.pos + 1);
    var size = 1;
    var tokentype = code === 42 ? types$1.star : types$1.modulo;

    // exponentiation operator ** and **=
    if (this.options.ecmaVersion >= 7 && code === 42 && next === 42) {
      ++size;
      tokentype = types$1.starstar;
      next = this.input.charCodeAt(this.pos + 2);
    }

    if (next === 61) { return this.finishOp(types$1.assign, size + 1) }
    return this.finishOp(tokentype, size)
  };

  pp.readToken_pipe_amp = function(code) { // '|&'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === code) {
      if (this.options.ecmaVersion >= 12) {
        var next2 = this.input.charCodeAt(this.pos + 2);
        if (next2 === 61) { return this.finishOp(types$1.assign, 3) }
      }
      return this.finishOp(code === 124 ? types$1.logicalOR : types$1.logicalAND, 2)
    }
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(code === 124 ? types$1.bitwiseOR : types$1.bitwiseAND, 1)
  };

  pp.readToken_caret = function() { // '^'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(types$1.bitwiseXOR, 1)
  };

  pp.readToken_plus_min = function(code) { // '+-'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === code) {
      if (next === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 &&
          (this.lastTokEnd === 0 || lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))) {
        // A `-->` line comment
        this.skipLineComment(3);
        this.skipSpace();
        return this.nextToken()
      }
      return this.finishOp(types$1.incDec, 2)
    }
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(types$1.plusMin, 1)
  };

  pp.readToken_lt_gt = function(code) { // '<>'
    var next = this.input.charCodeAt(this.pos + 1);
    var size = 1;
    if (next === code) {
      size = code === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
      if (this.input.charCodeAt(this.pos + size) === 61) { return this.finishOp(types$1.assign, size + 1) }
      return this.finishOp(types$1.bitShift, size)
    }
    if (next === 33 && code === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 &&
        this.input.charCodeAt(this.pos + 3) === 45) {
      // `<!--`, an XML-style comment that should be interpreted as a line comment
      this.skipLineComment(4);
      this.skipSpace();
      return this.nextToken()
    }
    if (next === 61) { size = 2; }
    return this.finishOp(types$1.relational, size)
  };

  pp.readToken_eq_excl = function(code) { // '=!'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 61) { return this.finishOp(types$1.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2) }
    if (code === 61 && next === 62 && this.options.ecmaVersion >= 6) { // '=>'
      this.pos += 2;
      return this.finishToken(types$1.arrow)
    }
    return this.finishOp(code === 61 ? types$1.eq : types$1.prefix, 1)
  };

  pp.readToken_question = function() { // '?'
    var ecmaVersion = this.options.ecmaVersion;
    if (ecmaVersion >= 11) {
      var next = this.input.charCodeAt(this.pos + 1);
      if (next === 46) {
        var next2 = this.input.charCodeAt(this.pos + 2);
        if (next2 < 48 || next2 > 57) { return this.finishOp(types$1.questionDot, 2) }
      }
      if (next === 63) {
        if (ecmaVersion >= 12) {
          var next2$1 = this.input.charCodeAt(this.pos + 2);
          if (next2$1 === 61) { return this.finishOp(types$1.assign, 3) }
        }
        return this.finishOp(types$1.coalesce, 2)
      }
    }
    return this.finishOp(types$1.question, 1)
  };

  pp.readToken_numberSign = function() { // '#'
    var ecmaVersion = this.options.ecmaVersion;
    var code = 35; // '#'
    if (ecmaVersion >= 13) {
      ++this.pos;
      code = this.fullCharCodeAtPos();
      if (isIdentifierStart(code, true) || code === 92 /* '\' */) {
        return this.finishToken(types$1.privateId, this.readWord1())
      }
    }

    this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
  };

  pp.getTokenFromCode = function(code) {
    switch (code) {
    // The interpretation of a dot depends on whether it is followed
    // by a digit or another two dots.
    case 46: // '.'
      return this.readToken_dot()

    // Punctuation tokens.
    case 40: ++this.pos; return this.finishToken(types$1.parenL)
    case 41: ++this.pos; return this.finishToken(types$1.parenR)
    case 59: ++this.pos; return this.finishToken(types$1.semi)
    case 44: ++this.pos; return this.finishToken(types$1.comma)
    case 91: ++this.pos; return this.finishToken(types$1.bracketL)
    case 93: ++this.pos; return this.finishToken(types$1.bracketR)
    case 123: ++this.pos; return this.finishToken(types$1.braceL)
    case 125: ++this.pos; return this.finishToken(types$1.braceR)
    case 58: ++this.pos; return this.finishToken(types$1.colon)

    case 96: // '`'
      if (this.options.ecmaVersion < 6) { break }
      ++this.pos;
      return this.finishToken(types$1.backQuote)

    case 48: // '0'
      var next = this.input.charCodeAt(this.pos + 1);
      if (next === 120 || next === 88) { return this.readRadixNumber(16) } // '0x', '0X' - hex number
      if (this.options.ecmaVersion >= 6) {
        if (next === 111 || next === 79) { return this.readRadixNumber(8) } // '0o', '0O' - octal number
        if (next === 98 || next === 66) { return this.readRadixNumber(2) } // '0b', '0B' - binary number
      }

    // Anything else beginning with a digit is an integer, octal
    // number, or float.
    case 49: case 50: case 51: case 52: case 53: case 54: case 55: case 56: case 57: // 1-9
      return this.readNumber(false)

    // Quotes produce strings.
    case 34: case 39: // '"', "'"
      return this.readString(code)

    // Operators are parsed inline in tiny state machines. '=' (61) is
    // often referred to. `finishOp` simply skips the amount of
    // characters it is given as second argument, and returns a token
    // of the type given by its first argument.
    case 47: // '/'
      return this.readToken_slash()

    case 37: case 42: // '%*'
      return this.readToken_mult_modulo_exp(code)

    case 124: case 38: // '|&'
      return this.readToken_pipe_amp(code)

    case 94: // '^'
      return this.readToken_caret()

    case 43: case 45: // '+-'
      return this.readToken_plus_min(code)

    case 60: case 62: // '<>'
      return this.readToken_lt_gt(code)

    case 61: case 33: // '=!'
      return this.readToken_eq_excl(code)

    case 63: // '?'
      return this.readToken_question()

    case 126: // '~'
      return this.finishOp(types$1.prefix, 1)

    case 35: // '#'
      return this.readToken_numberSign()
    }

    this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
  };

  pp.finishOp = function(type, size) {
    var str = this.input.slice(this.pos, this.pos + size);
    this.pos += size;
    return this.finishToken(type, str)
  };

  pp.readRegexp = function() {
    var escaped, inClass, start = this.pos;
    for (;;) {
      if (this.pos >= this.input.length) { this.raise(start, "Unterminated regular expression"); }
      var ch = this.input.charAt(this.pos);
      if (lineBreak.test(ch)) { this.raise(start, "Unterminated regular expression"); }
      if (!escaped) {
        if (ch === "[") { inClass = true; }
        else if (ch === "]" && inClass) { inClass = false; }
        else if (ch === "/" && !inClass) { break }
        escaped = ch === "\\";
      } else { escaped = false; }
      ++this.pos;
    }
    var pattern = this.input.slice(start, this.pos);
    ++this.pos;
    var flagsStart = this.pos;
    var flags = this.readWord1();
    if (this.containsEsc) { this.unexpected(flagsStart); }

    // Validate pattern
    var state = this.regexpState || (this.regexpState = new RegExpValidationState(this));
    state.reset(start, pattern, flags);
    this.validateRegExpFlags(state);
    this.validateRegExpPattern(state);

    // Create Literal#value property value.
    var value = null;
    try {
      value = new RegExp(pattern, flags);
    } catch (e) {
      // ESTree requires null if it failed to instantiate RegExp object.
      // https://github.com/estree/estree/blob/a27003adf4fd7bfad44de9cef372a2eacd527b1c/es5.md#regexpliteral
    }

    return this.finishToken(types$1.regexp, {pattern: pattern, flags: flags, value: value})
  };

  // Read an integer in the given radix. Return null if zero digits
  // were read, the integer value otherwise. When `len` is given, this
  // will return `null` unless the integer has exactly `len` digits.

  pp.readInt = function(radix, len, maybeLegacyOctalNumericLiteral) {
    // `len` is used for character escape sequences. In that case, disallow separators.
    var allowSeparators = this.options.ecmaVersion >= 12 && len === undefined;

    // `maybeLegacyOctalNumericLiteral` is true if it doesn't have prefix (0x,0o,0b)
    // and isn't fraction part nor exponent part. In that case, if the first digit
    // is zero then disallow separators.
    var isLegacyOctalNumericLiteral = maybeLegacyOctalNumericLiteral && this.input.charCodeAt(this.pos) === 48;

    var start = this.pos, total = 0, lastCode = 0;
    for (var i = 0, e = len == null ? Infinity : len; i < e; ++i, ++this.pos) {
      var code = this.input.charCodeAt(this.pos), val = (void 0);

      if (allowSeparators && code === 95) {
        if (isLegacyOctalNumericLiteral) { this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals"); }
        if (lastCode === 95) { this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore"); }
        if (i === 0) { this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits"); }
        lastCode = code;
        continue
      }

      if (code >= 97) { val = code - 97 + 10; } // a
      else if (code >= 65) { val = code - 65 + 10; } // A
      else if (code >= 48 && code <= 57) { val = code - 48; } // 0-9
      else { val = Infinity; }
      if (val >= radix) { break }
      lastCode = code;
      total = total * radix + val;
    }

    if (allowSeparators && lastCode === 95) { this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits"); }
    if (this.pos === start || len != null && this.pos - start !== len) { return null }

    return total
  };

  function stringToNumber(str, isLegacyOctalNumericLiteral) {
    if (isLegacyOctalNumericLiteral) {
      return parseInt(str, 8)
    }

    // `parseFloat(value)` stops parsing at the first numeric separator then returns a wrong value.
    return parseFloat(str.replace(/_/g, ""))
  }

  function stringToBigInt(str) {
    if (typeof BigInt !== "function") {
      return null
    }

    // `BigInt(value)` throws syntax error if the string contains numeric separators.
    return BigInt(str.replace(/_/g, ""))
  }

  pp.readRadixNumber = function(radix) {
    var start = this.pos;
    this.pos += 2; // 0x
    var val = this.readInt(radix);
    if (val == null) { this.raise(this.start + 2, "Expected number in radix " + radix); }
    if (this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110) {
      val = stringToBigInt(this.input.slice(start, this.pos));
      ++this.pos;
    } else if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }
    return this.finishToken(types$1.num, val)
  };

  // Read an integer, octal integer, or floating-point number.

  pp.readNumber = function(startsWithDot) {
    var start = this.pos;
    if (!startsWithDot && this.readInt(10, undefined, true) === null) { this.raise(start, "Invalid number"); }
    var octal = this.pos - start >= 2 && this.input.charCodeAt(start) === 48;
    if (octal && this.strict) { this.raise(start, "Invalid number"); }
    var next = this.input.charCodeAt(this.pos);
    if (!octal && !startsWithDot && this.options.ecmaVersion >= 11 && next === 110) {
      var val$1 = stringToBigInt(this.input.slice(start, this.pos));
      ++this.pos;
      if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }
      return this.finishToken(types$1.num, val$1)
    }
    if (octal && /[89]/.test(this.input.slice(start, this.pos))) { octal = false; }
    if (next === 46 && !octal) { // '.'
      ++this.pos;
      this.readInt(10);
      next = this.input.charCodeAt(this.pos);
    }
    if ((next === 69 || next === 101) && !octal) { // 'eE'
      next = this.input.charCodeAt(++this.pos);
      if (next === 43 || next === 45) { ++this.pos; } // '+-'
      if (this.readInt(10) === null) { this.raise(start, "Invalid number"); }
    }
    if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }

    var val = stringToNumber(this.input.slice(start, this.pos), octal);
    return this.finishToken(types$1.num, val)
  };

  // Read a string value, interpreting backslash-escapes.

  pp.readCodePoint = function() {
    var ch = this.input.charCodeAt(this.pos), code;

    if (ch === 123) { // '{'
      if (this.options.ecmaVersion < 6) { this.unexpected(); }
      var codePos = ++this.pos;
      code = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos);
      ++this.pos;
      if (code > 0x10FFFF) { this.invalidStringToken(codePos, "Code point out of bounds"); }
    } else {
      code = this.readHexChar(4);
    }
    return code
  };

  pp.readString = function(quote) {
    var out = "", chunkStart = ++this.pos;
    for (;;) {
      if (this.pos >= this.input.length) { this.raise(this.start, "Unterminated string constant"); }
      var ch = this.input.charCodeAt(this.pos);
      if (ch === quote) { break }
      if (ch === 92) { // '\'
        out += this.input.slice(chunkStart, this.pos);
        out += this.readEscapedChar(false);
        chunkStart = this.pos;
      } else if (ch === 0x2028 || ch === 0x2029) {
        if (this.options.ecmaVersion < 10) { this.raise(this.start, "Unterminated string constant"); }
        ++this.pos;
        if (this.options.locations) {
          this.curLine++;
          this.lineStart = this.pos;
        }
      } else {
        if (isNewLine(ch)) { this.raise(this.start, "Unterminated string constant"); }
        ++this.pos;
      }
    }
    out += this.input.slice(chunkStart, this.pos++);
    return this.finishToken(types$1.string, out)
  };

  // Reads template string tokens.

  var INVALID_TEMPLATE_ESCAPE_ERROR = {};

  pp.tryReadTemplateToken = function() {
    this.inTemplateElement = true;
    try {
      this.readTmplToken();
    } catch (err) {
      if (err === INVALID_TEMPLATE_ESCAPE_ERROR) {
        this.readInvalidTemplateToken();
      } else {
        throw err
      }
    }

    this.inTemplateElement = false;
  };

  pp.invalidStringToken = function(position, message) {
    if (this.inTemplateElement && this.options.ecmaVersion >= 9) {
      throw INVALID_TEMPLATE_ESCAPE_ERROR
    } else {
      this.raise(position, message);
    }
  };

  pp.readTmplToken = function() {
    var out = "", chunkStart = this.pos;
    for (;;) {
      if (this.pos >= this.input.length) { this.raise(this.start, "Unterminated template"); }
      var ch = this.input.charCodeAt(this.pos);
      if (ch === 96 || ch === 36 && this.input.charCodeAt(this.pos + 1) === 123) { // '`', '${'
        if (this.pos === this.start && (this.type === types$1.template || this.type === types$1.invalidTemplate)) {
          if (ch === 36) {
            this.pos += 2;
            return this.finishToken(types$1.dollarBraceL)
          } else {
            ++this.pos;
            return this.finishToken(types$1.backQuote)
          }
        }
        out += this.input.slice(chunkStart, this.pos);
        return this.finishToken(types$1.template, out)
      }
      if (ch === 92) { // '\'
        out += this.input.slice(chunkStart, this.pos);
        out += this.readEscapedChar(true);
        chunkStart = this.pos;
      } else if (isNewLine(ch)) {
        out += this.input.slice(chunkStart, this.pos);
        ++this.pos;
        switch (ch) {
        case 13:
          if (this.input.charCodeAt(this.pos) === 10) { ++this.pos; }
        case 10:
          out += "\n";
          break
        default:
          out += String.fromCharCode(ch);
          break
        }
        if (this.options.locations) {
          ++this.curLine;
          this.lineStart = this.pos;
        }
        chunkStart = this.pos;
      } else {
        ++this.pos;
      }
    }
  };

  // Reads a template token to search for the end, without validating any escape sequences
  pp.readInvalidTemplateToken = function() {
    for (; this.pos < this.input.length; this.pos++) {
      switch (this.input[this.pos]) {
      case "\\":
        ++this.pos;
        break

      case "$":
        if (this.input[this.pos + 1] !== "{") { break }
        // fall through
      case "`":
        return this.finishToken(types$1.invalidTemplate, this.input.slice(this.start, this.pos))

      case "\r":
        if (this.input[this.pos + 1] === "\n") { ++this.pos; }
        // fall through
      case "\n": case "\u2028": case "\u2029":
        ++this.curLine;
        this.lineStart = this.pos + 1;
        break
      }
    }
    this.raise(this.start, "Unterminated template");
  };

  // Used to read escaped characters

  pp.readEscapedChar = function(inTemplate) {
    var ch = this.input.charCodeAt(++this.pos);
    ++this.pos;
    switch (ch) {
    case 110: return "\n" // 'n' -> '\n'
    case 114: return "\r" // 'r' -> '\r'
    case 120: return String.fromCharCode(this.readHexChar(2)) // 'x'
    case 117: return codePointToString(this.readCodePoint()) // 'u'
    case 116: return "\t" // 't' -> '\t'
    case 98: return "\b" // 'b' -> '\b'
    case 118: return "\u000b" // 'v' -> '\u000b'
    case 102: return "\f" // 'f' -> '\f'
    case 13: if (this.input.charCodeAt(this.pos) === 10) { ++this.pos; } // '\r\n'
    case 10: // ' \n'
      if (this.options.locations) { this.lineStart = this.pos; ++this.curLine; }
      return ""
    case 56:
    case 57:
      if (this.strict) {
        this.invalidStringToken(
          this.pos - 1,
          "Invalid escape sequence"
        );
      }
      if (inTemplate) {
        var codePos = this.pos - 1;

        this.invalidStringToken(
          codePos,
          "Invalid escape sequence in template string"
        );
      }
    default:
      if (ch >= 48 && ch <= 55) {
        var octalStr = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0];
        var octal = parseInt(octalStr, 8);
        if (octal > 255) {
          octalStr = octalStr.slice(0, -1);
          octal = parseInt(octalStr, 8);
        }
        this.pos += octalStr.length - 1;
        ch = this.input.charCodeAt(this.pos);
        if ((octalStr !== "0" || ch === 56 || ch === 57) && (this.strict || inTemplate)) {
          this.invalidStringToken(
            this.pos - 1 - octalStr.length,
            inTemplate
              ? "Octal literal in template string"
              : "Octal literal in strict mode"
          );
        }
        return String.fromCharCode(octal)
      }
      if (isNewLine(ch)) {
        // Unicode new line characters after \ get removed from output in both
        // template literals and strings
        if (this.options.locations) { this.lineStart = this.pos; ++this.curLine; }
        return ""
      }
      return String.fromCharCode(ch)
    }
  };

  // Used to read character escape sequences ('\x', '\u', '\U').

  pp.readHexChar = function(len) {
    var codePos = this.pos;
    var n = this.readInt(16, len);
    if (n === null) { this.invalidStringToken(codePos, "Bad character escape sequence"); }
    return n
  };

  // Read an identifier, and return it as a string. Sets `this.containsEsc`
  // to whether the word contained a '\u' escape.
  //
  // Incrementally adds only escaped chars, adding other chunks as-is
  // as a micro-optimization.

  pp.readWord1 = function() {
    this.containsEsc = false;
    var word = "", first = true, chunkStart = this.pos;
    var astral = this.options.ecmaVersion >= 6;
    while (this.pos < this.input.length) {
      var ch = this.fullCharCodeAtPos();
      if (isIdentifierChar(ch, astral)) {
        this.pos += ch <= 0xffff ? 1 : 2;
      } else if (ch === 92) { // "\"
        this.containsEsc = true;
        word += this.input.slice(chunkStart, this.pos);
        var escStart = this.pos;
        if (this.input.charCodeAt(++this.pos) !== 117) // "u"
          { this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX"); }
        ++this.pos;
        var esc = this.readCodePoint();
        if (!(first ? isIdentifierStart : isIdentifierChar)(esc, astral))
          { this.invalidStringToken(escStart, "Invalid Unicode escape"); }
        word += codePointToString(esc);
        chunkStart = this.pos;
      } else {
        break
      }
      first = false;
    }
    return word + this.input.slice(chunkStart, this.pos)
  };

  // Read an identifier or keyword token. Will check for reserved
  // words when necessary.

  pp.readWord = function() {
    var word = this.readWord1();
    var type = types$1.name;
    if (this.keywords.test(word)) {
      type = keywords[word];
    }
    return this.finishToken(type, word)
  };

  // Acorn is a tiny, fast JavaScript parser written in JavaScript.
  //
  // Acorn was written by Marijn Haverbeke, Ingvar Stepanyan, and
  // various contributors and released under an MIT license.
  //
  // Git repositories for Acorn are available at
  //
  //     http://marijnhaverbeke.nl/git/acorn
  //     https://github.com/acornjs/acorn.git
  //
  // Please use the [github bug tracker][ghbt] to report issues.
  //
  // [ghbt]: https://github.com/acornjs/acorn/issues


  var version = "8.18.0";

  Parser.acorn = {
    Parser: Parser,
    version: version,
    defaultOptions: defaultOptions,
    Position: Position,
    SourceLocation: SourceLocation,
    getLineInfo: getLineInfo,
    Node: Node,
    TokenType: TokenType,
    tokTypes: types$1,
    keywordTypes: keywords,
    TokContext: TokContext,
    tokContexts: types,
    isIdentifierChar: isIdentifierChar,
    isIdentifierStart: isIdentifierStart,
    Token: Token,
    isNewLine: isNewLine,
    lineBreak: lineBreak,
    lineBreakG: lineBreakG,
    nonASCIIwhitespace: nonASCIIwhitespace
  };

  // The main exported interface (under `self.acorn` when in the
  // browser) is a `parse` function that takes a code string and returns
  // an abstract syntax tree as specified by the [ESTree spec][estree].
  //
  // [estree]: https://github.com/estree/estree

  function parse(input, options) {
    return Parser.parse(input, options)
  }

  // This function tries to parse a single expression at a given
  // offset in a string. Useful for parsing mixed-language formats
  // that embed JavaScript expressions.

  function parseExpressionAt(input, pos, options) {
    return Parser.parseExpressionAt(input, pos, options)
  }

  // Acorn is organized as a tokenizer and a recursive-descent parser.
  // The `tokenizer` export provides an interface to the tokenizer.

  function tokenizer(input, options) {
    return Parser.tokenizer(input, options)
  }

  exports.Node = Node;
  exports.Parser = Parser;
  exports.Position = Position;
  exports.SourceLocation = SourceLocation;
  exports.TokContext = TokContext;
  exports.Token = Token;
  exports.TokenType = TokenType;
  exports.defaultOptions = defaultOptions;
  exports.getLineInfo = getLineInfo;
  exports.isIdentifierChar = isIdentifierChar;
  exports.isIdentifierStart = isIdentifierStart;
  exports.isNewLine = isNewLine;
  exports.keywordTypes = keywords;
  exports.lineBreak = lineBreak;
  exports.lineBreakG = lineBreakG;
  exports.nonASCIIwhitespace = nonASCIIwhitespace;
  exports.parse = parse;
  exports.parseExpressionAt = parseExpressionAt;
  exports.tokContexts = types;
  exports.tokTypes = types$1;
  exports.tokenizer = tokenizer;
  exports.version = version;

}));


;/* ===== jszip.min.js ===== */
/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/

!function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).JSZip=e()}}(function(){return function s(a,o,h){function u(r,e){if(!o[r]){if(!a[r]){var t="function"==typeof require&&require;if(!e&&t)return t(r,!0);if(l)return l(r,!0);var n=new Error("Cannot find module '"+r+"'");throw n.code="MODULE_NOT_FOUND",n}var i=o[r]={exports:{}};a[r][0].call(i.exports,function(e){var t=a[r][1][e];return u(t||e)},i,i.exports,s,a,o,h)}return o[r].exports}for(var l="function"==typeof require&&require,e=0;e<h.length;e++)u(h[e]);return u}({1:[function(e,t,r){"use strict";var d=e("./utils"),c=e("./support"),p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";r.encode=function(e){for(var t,r,n,i,s,a,o,h=[],u=0,l=e.length,f=l,c="string"!==d.getTypeOf(e);u<e.length;)f=l-u,n=c?(t=e[u++],r=u<l?e[u++]:0,u<l?e[u++]:0):(t=e.charCodeAt(u++),r=u<l?e.charCodeAt(u++):0,u<l?e.charCodeAt(u++):0),i=t>>2,s=(3&t)<<4|r>>4,a=1<f?(15&r)<<2|n>>6:64,o=2<f?63&n:64,h.push(p.charAt(i)+p.charAt(s)+p.charAt(a)+p.charAt(o));return h.join("")},r.decode=function(e){var t,r,n,i,s,a,o=0,h=0,u="data:";if(e.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var l,f=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(e.charAt(e.length-1)===p.charAt(64)&&f--,e.charAt(e.length-2)===p.charAt(64)&&f--,f%1!=0)throw new Error("Invalid base64 input, bad content length.");for(l=c.uint8array?new Uint8Array(0|f):new Array(0|f);o<e.length;)t=p.indexOf(e.charAt(o++))<<2|(i=p.indexOf(e.charAt(o++)))>>4,r=(15&i)<<4|(s=p.indexOf(e.charAt(o++)))>>2,n=(3&s)<<6|(a=p.indexOf(e.charAt(o++))),l[h++]=t,64!==s&&(l[h++]=r),64!==a&&(l[h++]=n);return l}},{"./support":30,"./utils":32}],2:[function(e,t,r){"use strict";var n=e("./external"),i=e("./stream/DataWorker"),s=e("./stream/Crc32Probe"),a=e("./stream/DataLengthProbe");function o(e,t,r,n,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=r,this.compression=n,this.compressedContent=i}o.prototype={getContentWorker:function(){var e=new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),t=this;return e.on("end",function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),e},getCompressedWorker:function(){return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},o.createWorkerFrom=function(e,t,r){return e.pipe(new s).pipe(new a("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new a("compressedSize")).withStreamInfo("compression",t)},t.exports=o},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,r){"use strict";var n=e("./stream/GenericWorker");r.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},r.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,r){"use strict";var n=e("./utils");var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t){return void 0!==e&&e.length?"string"!==n.getTypeOf(e)?function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}(0|t,e,e.length,0):function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t.charCodeAt(a))];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,r){"use strict";r.base64=!1,r.binary=!1,r.dir=!1,r.createFolders=!0,r.date=null,r.compression=null,r.compressionOptions=null,r.comment=null,r.unixPermissions=null,r.dosPermissions=null},{}],6:[function(e,t,r){"use strict";var n=null;n="undefined"!=typeof Promise?Promise:e("lie"),t.exports={Promise:n}},{lie:37}],7:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Uint32Array,i=e("pako"),s=e("./utils"),a=e("./stream/GenericWorker"),o=n?"uint8array":"array";function h(e,t){a.call(this,"FlateWorker/"+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}r.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(e){this.meta=e.meta,null===this._pako&&this._createPako(),this._pako.push(s.transformTo(o,e.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),null===this._pako&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var t=this;this._pako.onData=function(e){t.push({data:e,meta:t.meta})}},r.compressWorker=function(e){return new h("Deflate",e)},r.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,r){"use strict";function A(e,t){var r,n="";for(r=0;r<t;r++)n+=String.fromCharCode(255&e),e>>>=8;return n}function n(e,t,r,n,i,s){var a,o,h=e.file,u=e.compression,l=s!==O.utf8encode,f=I.transformTo("string",s(h.name)),c=I.transformTo("string",O.utf8encode(h.name)),d=h.comment,p=I.transformTo("string",s(d)),m=I.transformTo("string",O.utf8encode(d)),_=c.length!==h.name.length,g=m.length!==d.length,b="",v="",y="",w=h.dir,k=h.date,x={crc32:0,compressedSize:0,uncompressedSize:0};t&&!r||(x.crc32=e.crc32,x.compressedSize=e.compressedSize,x.uncompressedSize=e.uncompressedSize);var S=0;t&&(S|=8),l||!_&&!g||(S|=2048);var z=0,C=0;w&&(z|=16),"UNIX"===i?(C=798,z|=function(e,t){var r=e;return e||(r=t?16893:33204),(65535&r)<<16}(h.unixPermissions,w)):(C=20,z|=function(e){return 63&(e||0)}(h.dosPermissions)),a=k.getUTCHours(),a<<=6,a|=k.getUTCMinutes(),a<<=5,a|=k.getUTCSeconds()/2,o=k.getUTCFullYear()-1980,o<<=4,o|=k.getUTCMonth()+1,o<<=5,o|=k.getUTCDate(),_&&(v=A(1,1)+A(B(f),4)+c,b+="up"+A(v.length,2)+v),g&&(y=A(1,1)+A(B(p),4)+m,b+="uc"+A(y.length,2)+y);var E="";return E+="\n\0",E+=A(S,2),E+=u.magic,E+=A(a,2),E+=A(o,2),E+=A(x.crc32,4),E+=A(x.compressedSize,4),E+=A(x.uncompressedSize,4),E+=A(f.length,2),E+=A(b.length,2),{fileRecord:R.LOCAL_FILE_HEADER+E+f+b,dirRecord:R.CENTRAL_FILE_HEADER+A(C,2)+E+A(p.length,2)+"\0\0\0\0"+A(z,4)+A(n,4)+f+b+p}}var I=e("../utils"),i=e("../stream/GenericWorker"),O=e("../utf8"),B=e("../crc32"),R=e("../signature");function s(e,t,r,n){i.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=r,this.encodeFileName=n,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}I.inherits(s,i),s.prototype.push=function(e){var t=e.meta.percent||0,r=this.entriesCount,n=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,i.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:r?(t+100*(r-n-1))/r:100}}))},s.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var r=n(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:r.fileRecord,meta:{percent:0}})}else this.accumulate=!0},s.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,r=n(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(r.dirRecord),t)this.push({data:function(e){return R.DATA_DESCRIPTOR+A(e.crc32,4)+A(e.compressedSize,4)+A(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:r.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},s.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var r=this.bytesWritten-e,n=function(e,t,r,n,i){var s=I.transformTo("string",i(n));return R.CENTRAL_DIRECTORY_END+"\0\0\0\0"+A(e,2)+A(e,2)+A(t,4)+A(r,4)+A(s.length,2)+s}(this.dirRecords.length,r,e,this.zipComment,this.encodeFileName);this.push({data:n,meta:{percent:100}})},s.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},s.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on("error",function(e){t.error(e)}),this},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},s.prototype.error=function(e){var t=this._sources;if(!i.prototype.error.call(this,e))return!1;for(var r=0;r<t.length;r++)try{t[r].error(e)}catch(e){}return!0},s.prototype.lock=function(){i.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=s},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,r){"use strict";var u=e("../compressions"),n=e("./ZipFileWorker");r.generateWorker=function(e,a,t){var o=new n(a.streamFiles,t,a.platform,a.encodeFileName),h=0;try{e.forEach(function(e,t){h++;var r=function(e,t){var r=e||t,n=u[r];if(!n)throw new Error(r+" is not a valid compression method !");return n}(t.options.compression,a.compression),n=t.options.compressionOptions||a.compressionOptions||{},i=t.dir,s=t.date;t._compressWorker(r,n).withStreamInfo("file",{name:e,dir:i,date:s,comment:t.comment||"",unixPermissions:t.unixPermissions,dosPermissions:t.dosPermissions}).pipe(o)}),o.entriesCount=h}catch(e){o.error(e)}return o}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,r){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var e=new n;for(var t in this)"function"!=typeof this[t]&&(e[t]=this[t]);return e}}(n.prototype=e("./object")).loadAsync=e("./load"),n.support=e("./support"),n.defaults=e("./defaults"),n.version="3.10.1",n.loadAsync=function(e,t){return(new n).loadAsync(e,t)},n.external=e("./external"),t.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,r){"use strict";var u=e("./utils"),i=e("./external"),n=e("./utf8"),s=e("./zipEntries"),a=e("./stream/Crc32Probe"),l=e("./nodejsUtils");function f(n){return new i.Promise(function(e,t){var r=n.decompressed.getContentWorker().pipe(new a);r.on("error",function(e){t(e)}).on("end",function(){r.streamInfo.crc32!==n.decompressed.crc32?t(new Error("Corrupted zip : CRC32 mismatch")):e()}).resume()})}t.exports=function(e,o){var h=this;return o=u.extend(o||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:n.utf8decode}),l.isNode&&l.isStream(e)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):u.prepareContent("the loaded zip file",e,!0,o.optimizedBinaryString,o.base64).then(function(e){var t=new s(o);return t.load(e),t}).then(function(e){var t=[i.Promise.resolve(e)],r=e.files;if(o.checkCRC32)for(var n=0;n<r.length;n++)t.push(f(r[n]));return i.Promise.all(t)}).then(function(e){for(var t=e.shift(),r=t.files,n=0;n<r.length;n++){var i=r[n],s=i.fileNameStr,a=u.resolve(i.fileNameStr);h.file(a,i.decompressed,{binary:!0,optimizedBinaryString:!0,date:i.date,dir:i.dir,comment:i.fileCommentStr.length?i.fileCommentStr:null,unixPermissions:i.unixPermissions,dosPermissions:i.dosPermissions,createFolders:o.createFolders}),i.dir||(h.file(a).unsafeOriginalName=s)}return t.zipComment.length&&(h.comment=t.zipComment),h})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../stream/GenericWorker");function s(e,t){i.call(this,"Nodejs stream input adapter for "+e),this._upstreamEnded=!1,this._bindStream(t)}n.inherits(s,i),s.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on("data",function(e){t.push({data:e,meta:{percent:0}})}).on("error",function(e){t.isPaused?this.generatedError=e:t.error(e)}).on("end",function(){t.isPaused?t._upstreamEnded=!0:t.end()})},s.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,r){"use strict";var i=e("readable-stream").Readable;function n(e,t,r){i.call(this,t),this._helper=e;var n=this;e.on("data",function(e,t){n.push(e)||n._helper.pause(),r&&r(t)}).on("error",function(e){n.emit("error",e)}).on("end",function(){n.push(null)})}e("../utils").inherits(n,i),n.prototype._read=function(){this._helper.resume()},t.exports=n},{"../utils":32,"readable-stream":16}],14:[function(e,t,r){"use strict";t.exports={isNode:"undefined"!=typeof Buffer,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if("number"==typeof e)throw new Error('The "data" argument must not be a number');return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&"function"==typeof e.on&&"function"==typeof e.pause&&"function"==typeof e.resume}}},{}],15:[function(e,t,r){"use strict";function s(e,t,r){var n,i=u.getTypeOf(t),s=u.extend(r||{},f);s.date=s.date||new Date,null!==s.compression&&(s.compression=s.compression.toUpperCase()),"string"==typeof s.unixPermissions&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=g(e)),s.createFolders&&(n=_(e))&&b.call(this,n,!0);var a="string"===i&&!1===s.binary&&!1===s.base64;r&&void 0!==r.binary||(s.binary=!a),(t instanceof c&&0===t.uncompressedSize||s.dir||!t||0===t.length)&&(s.base64=!1,s.binary=!0,t="",s.compression="STORE",i="string");var o=null;o=t instanceof c||t instanceof l?t:p.isNode&&p.isStream(t)?new m(e,t):u.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var h=new d(e,o,s);this.files[e]=h}var i=e("./utf8"),u=e("./utils"),l=e("./stream/GenericWorker"),a=e("./stream/StreamHelper"),f=e("./defaults"),c=e("./compressedObject"),d=e("./zipObject"),o=e("./generate"),p=e("./nodejsUtils"),m=e("./nodejs/NodejsStreamInputAdapter"),_=function(e){"/"===e.slice(-1)&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf("/");return 0<t?e.substring(0,t):""},g=function(e){return"/"!==e.slice(-1)&&(e+="/"),e},b=function(e,t){return t=void 0!==t?t:f.createFolders,e=g(e),this.files[e]||s.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function h(e){return"[object RegExp]"===Object.prototype.toString.call(e)}var n={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(e){var t,r,n;for(t in this.files)n=this.files[t],(r=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(r,n)},filter:function(r){var n=[];return this.forEach(function(e,t){r(e,t)&&n.push(t)}),n},file:function(e,t,r){if(1!==arguments.length)return e=this.root+e,s.call(this,e,t,r),this;if(h(e)){var n=e;return this.filter(function(e,t){return!t.dir&&n.test(e)})}var i=this.files[this.root+e];return i&&!i.dir?i:null},folder:function(r){if(!r)return this;if(h(r))return this.filter(function(e,t){return t.dir&&r.test(e)});var e=this.root+r,t=b.call(this,e),n=this.clone();return n.root=t.name,n},remove:function(r){r=this.root+r;var e=this.files[r];if(e||("/"!==r.slice(-1)&&(r+="/"),e=this.files[r]),e&&!e.dir)delete this.files[r];else for(var t=this.filter(function(e,t){return t.name.slice(0,r.length)===r}),n=0;n<t.length;n++)delete this.files[t[n].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(e){var t,r={};try{if((r=u.extend(e||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=r.type.toLowerCase(),r.compression=r.compression.toUpperCase(),"binarystring"===r.type&&(r.type="string"),!r.type)throw new Error("No output type specified.");u.checkSupport(r.type),"darwin"!==r.platform&&"freebsd"!==r.platform&&"linux"!==r.platform&&"sunos"!==r.platform||(r.platform="UNIX"),"win32"===r.platform&&(r.platform="DOS");var n=r.comment||this.comment||"";t=o.generateWorker(this,r,n)}catch(e){(t=new l("error")).error(e)}return new a(t,r.type||"string",r.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e=e||{}).type||(e.type="nodebuffer"),this.generateInternalStream(e).toNodejsStream(t)}};t.exports=n},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,r){"use strict";t.exports=e("stream")},{stream:void 0}],17:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.length-4;0<=s;--s)if(this.data[s]===t&&this.data[s+1]===r&&this.data[s+2]===n&&this.data[s+3]===i)return s-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.readData(4);return t===s[0]&&r===s[1]&&n===s[2]&&i===s[3]},i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,r){"use strict";var n=e("../utils");function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+e+"). Corrupted zip ?")},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,r=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)r=(r<<8)+this.byteAt(t);return this.index+=e,r},readString:function(e){return n.transformTo("string",this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,r){"use strict";var n=e("./Uint8ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,r){"use strict";var n=e("./ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return new Uint8Array(0);var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../support"),s=e("./ArrayReader"),a=e("./StringReader"),o=e("./NodeBufferReader"),h=e("./Uint8ArrayReader");t.exports=function(e){var t=n.getTypeOf(e);return n.checkSupport(t),"string"!==t||i.uint8array?"nodebuffer"===t?new o(e):i.uint8array?new h(n.transformTo("uint8array",e)):new s(n.transformTo("array",e)):new a(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,r){"use strict";r.LOCAL_FILE_HEADER="PK",r.CENTRAL_FILE_HEADER="PK",r.CENTRAL_DIRECTORY_END="PK",r.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK",r.ZIP64_CENTRAL_DIRECTORY_END="PK",r.DATA_DESCRIPTOR="PK\b"},{}],24:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../utils");function s(e){n.call(this,"ConvertWorker to "+e),this.destType=e}i.inherits(s,n),s.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(s,n),s.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataLengthProbe for "+e),this.propName=e,this.withStreamInfo(e,0)}n.inherits(s,i),s.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataWorker");var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=n.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}n.inherits(s,i),s.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":e=this.data.substring(this.index,t);break;case"uint8array":e=this.data.subarray(this.index,t);break;case"array":case"nodebuffer":e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,r){"use strict";function n(e){this.name=e||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(e){this.emit("data",e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(e){this.emit("error",e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit("error",e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var r=0;r<this._listeners[e].length;r++)this._listeners[e][r].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.end()}),e.on("error",function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e="Worker "+this.name;return this.previous?this.previous+" -> "+e:e}},t.exports=n},{}],29:[function(e,t,r){"use strict";var h=e("../utils"),i=e("./ConvertWorker"),s=e("./GenericWorker"),u=e("../base64"),n=e("../support"),a=e("../external"),o=null;if(n.nodestream)try{o=e("../nodejs/NodejsStreamOutputAdapter")}catch(e){}function l(e,o){return new a.Promise(function(t,r){var n=[],i=e._internalType,s=e._outputType,a=e._mimeType;e.on("data",function(e,t){n.push(e),o&&o(t)}).on("error",function(e){n=[],r(e)}).on("end",function(){try{var e=function(e,t,r){switch(e){case"blob":return h.newBlob(h.transformTo("arraybuffer",t),r);case"base64":return u.encode(t);default:return h.transformTo(e,t)}}(s,function(e,t){var r,n=0,i=null,s=0;for(r=0;r<t.length;r++)s+=t[r].length;switch(e){case"string":return t.join("");case"array":return Array.prototype.concat.apply([],t);case"uint8array":for(i=new Uint8Array(s),r=0;r<t.length;r++)i.set(t[r],n),n+=t[r].length;return i;case"nodebuffer":return Buffer.concat(t);default:throw new Error("concat : unsupported type '"+e+"'")}}(i,n),a);t(e)}catch(e){r(e)}n=[]}).resume()})}function f(e,t,r){var n=t;switch(t){case"blob":case"arraybuffer":n="uint8array";break;case"base64":n="string"}try{this._internalType=n,this._outputType=t,this._mimeType=r,h.checkSupport(n),this._worker=e.pipe(new i(n)),e.lock()}catch(e){this._worker=new s("error"),this._worker.error(e)}}f.prototype={accumulate:function(e){return l(this,e)},on:function(e,t){var r=this;return"data"===e?this._worker.on(e,function(e){t.call(r,e.data,e.meta)}):this._worker.on(e,function(){h.delay(t,arguments,r)}),this},resume:function(){return h.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(h.checkSupport("nodestream"),"nodebuffer"!==this._outputType)throw new Error(this._outputType+" is not supported by this method");return new o(this,{objectMode:"nodebuffer"!==this._outputType},e)}},t.exports=f},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,r){"use strict";if(r.base64=!0,r.array=!0,r.string=!0,r.arraybuffer="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array,r.nodebuffer="undefined"!=typeof Buffer,r.uint8array="undefined"!=typeof Uint8Array,"undefined"==typeof ArrayBuffer)r.blob=!1;else{var n=new ArrayBuffer(0);try{r.blob=0===new Blob([n],{type:"application/zip"}).size}catch(e){try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(n),r.blob=0===i.getBlob("application/zip").size}catch(e){r.blob=!1}}}try{r.nodestream=!!e("readable-stream").Readable}catch(e){r.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,s){"use strict";for(var o=e("./utils"),h=e("./support"),r=e("./nodejsUtils"),n=e("./stream/GenericWorker"),u=new Array(256),i=0;i<256;i++)u[i]=252<=i?6:248<=i?5:240<=i?4:224<=i?3:192<=i?2:1;u[254]=u[254]=1;function a(){n.call(this,"utf-8 decode"),this.leftOver=null}function l(){n.call(this,"utf-8 encode")}s.utf8encode=function(e){return h.nodebuffer?r.newBufferFrom(e,"utf-8"):function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=h.uint8array?new Uint8Array(o):new Array(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t}(e)},s.utf8decode=function(e){return h.nodebuffer?o.transformTo("nodebuffer",e).toString("utf-8"):function(e){var t,r,n,i,s=e.length,a=new Array(2*s);for(t=r=0;t<s;)if((n=e[t++])<128)a[r++]=n;else if(4<(i=u[n]))a[r++]=65533,t+=i-1;else{for(n&=2===i?31:3===i?15:7;1<i&&t<s;)n=n<<6|63&e[t++],i--;1<i?a[r++]=65533:n<65536?a[r++]=n:(n-=65536,a[r++]=55296|n>>10&1023,a[r++]=56320|1023&n)}return a.length!==r&&(a.subarray?a=a.subarray(0,r):a.length=r),o.applyFromCharCode(a)}(e=o.transformTo(h.uint8array?"uint8array":"array",e))},o.inherits(a,n),a.prototype.processChunk=function(e){var t=o.transformTo(h.uint8array?"uint8array":"array",e.data);if(this.leftOver&&this.leftOver.length){if(h.uint8array){var r=t;(t=new Uint8Array(r.length+this.leftOver.length)).set(this.leftOver,0),t.set(r,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var n=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}(t),i=t;n!==t.length&&(h.uint8array?(i=t.subarray(0,n),this.leftOver=t.subarray(n,t.length)):(i=t.slice(0,n),this.leftOver=t.slice(n,t.length))),this.push({data:s.utf8decode(i),meta:e.meta})},a.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=a,o.inherits(l,n),l.prototype.processChunk=function(e){this.push({data:s.utf8encode(e.data),meta:e.meta})},s.Utf8EncodeWorker=l},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,a){"use strict";var o=e("./support"),h=e("./base64"),r=e("./nodejsUtils"),u=e("./external");function n(e){return e}function l(e,t){for(var r=0;r<e.length;++r)t[r]=255&e.charCodeAt(r);return t}e("setimmediate"),a.newBlob=function(t,r){a.checkSupport("blob");try{return new Blob([t],{type:r})}catch(e){try{var n=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return n.append(t),n.getBlob(r)}catch(e){throw new Error("Bug : can't construct the Blob.")}}};var i={stringifyByChunk:function(e,t,r){var n=[],i=0,s=e.length;if(s<=r)return String.fromCharCode.apply(null,e);for(;i<s;)"array"===t||"nodebuffer"===t?n.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+r,s)))):n.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+r,s)))),i+=r;return n.join("")},stringifyByChar:function(e){for(var t="",r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t},applyCanBeUsed:{uint8array:function(){try{return o.uint8array&&1===String.fromCharCode.apply(null,new Uint8Array(1)).length}catch(e){return!1}}(),nodebuffer:function(){try{return o.nodebuffer&&1===String.fromCharCode.apply(null,r.allocBuffer(1)).length}catch(e){return!1}}()}};function s(e){var t=65536,r=a.getTypeOf(e),n=!0;if("uint8array"===r?n=i.applyCanBeUsed.uint8array:"nodebuffer"===r&&(n=i.applyCanBeUsed.nodebuffer),n)for(;1<t;)try{return i.stringifyByChunk(e,r,t)}catch(e){t=Math.floor(t/2)}return i.stringifyByChar(e)}function f(e,t){for(var r=0;r<e.length;r++)t[r]=e[r];return t}a.applyFromCharCode=s;var c={};c.string={string:n,array:function(e){return l(e,new Array(e.length))},arraybuffer:function(e){return c.string.uint8array(e).buffer},uint8array:function(e){return l(e,new Uint8Array(e.length))},nodebuffer:function(e){return l(e,r.allocBuffer(e.length))}},c.array={string:s,array:n,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(e)}},c.arraybuffer={string:function(e){return s(new Uint8Array(e))},array:function(e){return f(new Uint8Array(e),new Array(e.byteLength))},arraybuffer:n,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(new Uint8Array(e))}},c.uint8array={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:n,nodebuffer:function(e){return r.newBufferFrom(e)}},c.nodebuffer={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return c.nodebuffer.uint8array(e).buffer},uint8array:function(e){return f(e,new Uint8Array(e.length))},nodebuffer:n},a.transformTo=function(e,t){if(t=t||"",!e)return t;a.checkSupport(e);var r=a.getTypeOf(t);return c[r][e](t)},a.resolve=function(e){for(var t=e.split("/"),r=[],n=0;n<t.length;n++){var i=t[n];"."===i||""===i&&0!==n&&n!==t.length-1||(".."===i?r.pop():r.push(i))}return r.join("/")},a.getTypeOf=function(e){return"string"==typeof e?"string":"[object Array]"===Object.prototype.toString.call(e)?"array":o.nodebuffer&&r.isBuffer(e)?"nodebuffer":o.uint8array&&e instanceof Uint8Array?"uint8array":o.arraybuffer&&e instanceof ArrayBuffer?"arraybuffer":void 0},a.checkSupport=function(e){if(!o[e.toLowerCase()])throw new Error(e+" is not supported by this platform")},a.MAX_VALUE_16BITS=65535,a.MAX_VALUE_32BITS=-1,a.pretty=function(e){var t,r,n="";for(r=0;r<(e||"").length;r++)n+="\\x"+((t=e.charCodeAt(r))<16?"0":"")+t.toString(16).toUpperCase();return n},a.delay=function(e,t,r){setImmediate(function(){e.apply(r||null,t||[])})},a.inherits=function(e,t){function r(){}r.prototype=t.prototype,e.prototype=new r},a.extend=function(){var e,t,r={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&void 0===r[t]&&(r[t]=arguments[e][t]);return r},a.prepareContent=function(r,e,n,i,s){return u.Promise.resolve(e).then(function(n){return o.blob&&(n instanceof Blob||-1!==["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(n)))&&"undefined"!=typeof FileReader?new u.Promise(function(t,r){var e=new FileReader;e.onload=function(e){t(e.target.result)},e.onerror=function(e){r(e.target.error)},e.readAsArrayBuffer(n)}):n}).then(function(e){var t=a.getTypeOf(e);return t?("arraybuffer"===t?e=a.transformTo("uint8array",e):"string"===t&&(s?e=h.decode(e):n&&!0!==i&&(e=function(e){return l(e,o.uint8array?new Uint8Array(e.length):new Array(e.length))}(e))),e):u.Promise.reject(new Error("Can't read the data of '"+r+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),s=e("./signature"),a=e("./zipEntry"),o=e("./support");function h(e){this.files=[],this.loadOptions=e}h.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(t)+", expected "+i.pretty(e)+")")}},isSignature:function(e,t){var r=this.reader.index;this.reader.setIndex(e);var n=this.reader.readString(4)===t;return this.reader.setIndex(r),n},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=o.uint8array?"uint8array":"array",r=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(r)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,r,n=this.zip64EndOfCentralSize-44;0<n;)e=this.reader.readInt(2),t=this.reader.readInt(4),r=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:r}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(e=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&0!==this.centralDirRecords&&0===this.files.length)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(e<0)throw!this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"):new Error("Corrupted zip: can't find end of central directory");this.reader.setIndex(e);var t=e;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(e),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var r=this.centralDirOffset+this.centralDirSize;this.zip64&&(r+=20,r+=12+this.zip64EndOfCentralSize);var n=t-r;if(0<n)this.isSignature(t,s.CENTRAL_FILE_HEADER)||(this.reader.zero=n);else if(n<0)throw new Error("Corrupted zip: missing "+Math.abs(n)+" bytes.")},prepareReader:function(e){this.reader=n(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),s=e("./utils"),i=e("./compressedObject"),a=e("./crc32"),o=e("./utf8"),h=e("./compressions"),u=e("./support");function l(e,t){this.options=e,this.loadOptions=t}l.prototype={isEncrypted:function(){return 1==(1&this.bitFlag)},useUTF8:function(){return 2048==(2048&this.bitFlag)},readLocalPart:function(e){var t,r;if(e.skip(22),this.fileNameLength=e.readInt(2),r=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(r),-1===this.compressedSize||-1===this.uncompressedSize)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if(null===(t=function(e){for(var t in h)if(Object.prototype.hasOwnProperty.call(h,t)&&h[t].magic===e)return h[t];return null}(this.compressionMethod)))throw new Error("Corrupted zip : compression "+s.pretty(this.compressionMethod)+" unknown (inner file : "+s.transformTo("string",this.fileName)+")");this.decompressed=new i(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),0==e&&(this.dosPermissions=63&this.externalFileAttributes),3==e&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||"/"!==this.fileNameStr.slice(-1)||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=n(this.extraFields[1].value);this.uncompressedSize===s.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===s.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===s.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===s.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,r,n,i=e.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});e.index+4<i;)t=e.readInt(2),r=e.readInt(2),n=e.readData(r),this.extraFields[t]={id:t,length:r,value:n};e.setIndex(i)},handleUTF8:function(){var e=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=o.utf8decode(this.fileName),this.fileCommentStr=o.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(null!==t)this.fileNameStr=t;else{var r=s.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(r)}var n=this.findExtraFieldUnicodeComment();if(null!==n)this.fileCommentStr=n;else{var i=s.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(i)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileName)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileComment)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null}},t.exports=l},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,r){"use strict";function n(e,t,r){this.name=e,this.dir=r.dir,this.date=r.date,this.comment=r.comment,this.unixPermissions=r.unixPermissions,this.dosPermissions=r.dosPermissions,this._data=t,this._dataBinary=r.binary,this.options={compression:r.compression,compressionOptions:r.compressionOptions}}var s=e("./stream/StreamHelper"),i=e("./stream/DataWorker"),a=e("./utf8"),o=e("./compressedObject"),h=e("./stream/GenericWorker");n.prototype={internalStream:function(e){var t=null,r="string";try{if(!e)throw new Error("No output type specified.");var n="string"===(r=e.toLowerCase())||"text"===r;"binarystring"!==r&&"text"!==r||(r="string"),t=this._decompressWorker();var i=!this._dataBinary;i&&!n&&(t=t.pipe(new a.Utf8EncodeWorker)),!i&&n&&(t=t.pipe(new a.Utf8DecodeWorker))}catch(e){(t=new h("error")).error(e)}return new s(t,r,"")},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||"nodebuffer").toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof o&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var r=this._decompressWorker();return this._dataBinary||(r=r.pipe(new a.Utf8EncodeWorker)),o.createWorkerFrom(r,e,t)},_decompressWorker:function(){return this._data instanceof o?this._data.getContentWorker():this._data instanceof h?this._data:new i(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],l=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},f=0;f<u.length;f++)n.prototype[u[f]]=l;t.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,l,t){(function(t){"use strict";var r,n,e=t.MutationObserver||t.WebKitMutationObserver;if(e){var i=0,s=new e(u),a=t.document.createTextNode("");s.observe(a,{characterData:!0}),r=function(){a.data=i=++i%2}}else if(t.setImmediate||void 0===t.MessageChannel)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var e=t.document.createElement("script");e.onreadystatechange=function(){u(),e.onreadystatechange=null,e.parentNode.removeChild(e),e=null},t.document.documentElement.appendChild(e)}:function(){setTimeout(u,0)};else{var o=new t.MessageChannel;o.port1.onmessage=u,r=function(){o.port2.postMessage(0)}}var h=[];function u(){var e,t;n=!0;for(var r=h.length;r;){for(t=h,h=[],e=-1;++e<r;)t[e]();r=h.length}n=!1}l.exports=function(e){1!==h.push(e)||n||r()}}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],37:[function(e,t,r){"use strict";var i=e("immediate");function u(){}var l={},s=["REJECTED"],a=["FULFILLED"],n=["PENDING"];function o(e){if("function"!=typeof e)throw new TypeError("resolver must be a function");this.state=n,this.queue=[],this.outcome=void 0,e!==u&&d(this,e)}function h(e,t,r){this.promise=e,"function"==typeof t&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),"function"==typeof r&&(this.onRejected=r,this.callRejected=this.otherCallRejected)}function f(t,r,n){i(function(){var e;try{e=r(n)}catch(e){return l.reject(t,e)}e===t?l.reject(t,new TypeError("Cannot resolve promise with itself")):l.resolve(t,e)})}function c(e){var t=e&&e.then;if(e&&("object"==typeof e||"function"==typeof e)&&"function"==typeof t)return function(){t.apply(e,arguments)}}function d(t,e){var r=!1;function n(e){r||(r=!0,l.reject(t,e))}function i(e){r||(r=!0,l.resolve(t,e))}var s=p(function(){e(i,n)});"error"===s.status&&n(s.value)}function p(e,t){var r={};try{r.value=e(t),r.status="success"}catch(e){r.status="error",r.value=e}return r}(t.exports=o).prototype.finally=function(t){if("function"!=typeof t)return this;var r=this.constructor;return this.then(function(e){return r.resolve(t()).then(function(){return e})},function(e){return r.resolve(t()).then(function(){throw e})})},o.prototype.catch=function(e){return this.then(null,e)},o.prototype.then=function(e,t){if("function"!=typeof e&&this.state===a||"function"!=typeof t&&this.state===s)return this;var r=new this.constructor(u);this.state!==n?f(r,this.state===a?e:t,this.outcome):this.queue.push(new h(r,e,t));return r},h.prototype.callFulfilled=function(e){l.resolve(this.promise,e)},h.prototype.otherCallFulfilled=function(e){f(this.promise,this.onFulfilled,e)},h.prototype.callRejected=function(e){l.reject(this.promise,e)},h.prototype.otherCallRejected=function(e){f(this.promise,this.onRejected,e)},l.resolve=function(e,t){var r=p(c,t);if("error"===r.status)return l.reject(e,r.value);var n=r.value;if(n)d(e,n);else{e.state=a,e.outcome=t;for(var i=-1,s=e.queue.length;++i<s;)e.queue[i].callFulfilled(t)}return e},l.reject=function(e,t){e.state=s,e.outcome=t;for(var r=-1,n=e.queue.length;++r<n;)e.queue[r].callRejected(t);return e},o.resolve=function(e){if(e instanceof this)return e;return l.resolve(new this(u),e)},o.reject=function(e){var t=new this(u);return l.reject(t,e)},o.all=function(e){var r=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var n=e.length,i=!1;if(!n)return this.resolve([]);var s=new Array(n),a=0,t=-1,o=new this(u);for(;++t<n;)h(e[t],t);return o;function h(e,t){r.resolve(e).then(function(e){s[t]=e,++a!==n||i||(i=!0,l.resolve(o,s))},function(e){i||(i=!0,l.reject(o,e))})}},o.race=function(e){var t=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var r=e.length,n=!1;if(!r)return this.resolve([]);var i=-1,s=new this(u);for(;++i<r;)a=e[i],t.resolve(a).then(function(e){n||(n=!0,l.resolve(s,e))},function(e){n||(n=!0,l.reject(s,e))});var a;return s}},{immediate:36}],38:[function(e,t,r){"use strict";var n={};(0,e("./lib/utils/common").assign)(n,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),t.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,r){"use strict";var a=e("./zlib/deflate"),o=e("./utils/common"),h=e("./utils/strings"),i=e("./zlib/messages"),s=e("./zlib/zstream"),u=Object.prototype.toString,l=0,f=-1,c=0,d=8;function p(e){if(!(this instanceof p))return new p(e);this.options=o.assign({level:f,method:d,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var r=a.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(r!==l)throw new Error(i[r]);if(t.header&&a.deflateSetHeader(this.strm,t.header),t.dictionary){var n;if(n="string"==typeof t.dictionary?h.string2buf(t.dictionary):"[object ArrayBuffer]"===u.call(t.dictionary)?new Uint8Array(t.dictionary):t.dictionary,(r=a.deflateSetDictionary(this.strm,n))!==l)throw new Error(i[r]);this._dict_set=!0}}function n(e,t){var r=new p(t);if(r.push(e,!0),r.err)throw r.msg||i[r.err];return r.result}p.prototype.push=function(e,t){var r,n,i=this.strm,s=this.options.chunkSize;if(this.ended)return!1;n=t===~~t?t:!0===t?4:0,"string"==typeof e?i.input=h.string2buf(e):"[object ArrayBuffer]"===u.call(e)?i.input=new Uint8Array(e):i.input=e,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new o.Buf8(s),i.next_out=0,i.avail_out=s),1!==(r=a.deflate(i,n))&&r!==l)return this.onEnd(r),!(this.ended=!0);0!==i.avail_out&&(0!==i.avail_in||4!==n&&2!==n)||("string"===this.options.to?this.onData(h.buf2binstring(o.shrinkBuf(i.output,i.next_out))):this.onData(o.shrinkBuf(i.output,i.next_out)))}while((0<i.avail_in||0===i.avail_out)&&1!==r);return 4===n?(r=a.deflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===l):2!==n||(this.onEnd(l),!(i.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Deflate=p,r.deflate=n,r.deflateRaw=function(e,t){return(t=t||{}).raw=!0,n(e,t)},r.gzip=function(e,t){return(t=t||{}).gzip=!0,n(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,r){"use strict";var c=e("./zlib/inflate"),d=e("./utils/common"),p=e("./utils/strings"),m=e("./zlib/constants"),n=e("./zlib/messages"),i=e("./zlib/zstream"),s=e("./zlib/gzheader"),_=Object.prototype.toString;function a(e){if(!(this instanceof a))return new a(e);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new i,this.strm.avail_out=0;var r=c.inflateInit2(this.strm,t.windowBits);if(r!==m.Z_OK)throw new Error(n[r]);this.header=new s,c.inflateGetHeader(this.strm,this.header)}function o(e,t){var r=new a(t);if(r.push(e,!0),r.err)throw r.msg||n[r.err];return r.result}a.prototype.push=function(e,t){var r,n,i,s,a,o,h=this.strm,u=this.options.chunkSize,l=this.options.dictionary,f=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?m.Z_FINISH:m.Z_NO_FLUSH,"string"==typeof e?h.input=p.binstring2buf(e):"[object ArrayBuffer]"===_.call(e)?h.input=new Uint8Array(e):h.input=e,h.next_in=0,h.avail_in=h.input.length;do{if(0===h.avail_out&&(h.output=new d.Buf8(u),h.next_out=0,h.avail_out=u),(r=c.inflate(h,m.Z_NO_FLUSH))===m.Z_NEED_DICT&&l&&(o="string"==typeof l?p.string2buf(l):"[object ArrayBuffer]"===_.call(l)?new Uint8Array(l):l,r=c.inflateSetDictionary(this.strm,o)),r===m.Z_BUF_ERROR&&!0===f&&(r=m.Z_OK,f=!1),r!==m.Z_STREAM_END&&r!==m.Z_OK)return this.onEnd(r),!(this.ended=!0);h.next_out&&(0!==h.avail_out&&r!==m.Z_STREAM_END&&(0!==h.avail_in||n!==m.Z_FINISH&&n!==m.Z_SYNC_FLUSH)||("string"===this.options.to?(i=p.utf8border(h.output,h.next_out),s=h.next_out-i,a=p.buf2string(h.output,i),h.next_out=s,h.avail_out=u-s,s&&d.arraySet(h.output,h.output,i,s,0),this.onData(a)):this.onData(d.shrinkBuf(h.output,h.next_out)))),0===h.avail_in&&0===h.avail_out&&(f=!0)}while((0<h.avail_in||0===h.avail_out)&&r!==m.Z_STREAM_END);return r===m.Z_STREAM_END&&(n=m.Z_FINISH),n===m.Z_FINISH?(r=c.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===m.Z_OK):n!==m.Z_SYNC_FLUSH||(this.onEnd(m.Z_OK),!(h.avail_out=0))},a.prototype.onData=function(e){this.chunks.push(e)},a.prototype.onEnd=function(e){e===m.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Inflate=a,r.inflate=o,r.inflateRaw=function(e,t){return(t=t||{}).raw=!0,o(e,t)},r.ungzip=o},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;r.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var r=t.shift();if(r){if("object"!=typeof r)throw new TypeError(r+"must be non-object");for(var n in r)r.hasOwnProperty(n)&&(e[n]=r[n])}}return e},r.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,r,n,i){if(t.subarray&&e.subarray)e.set(t.subarray(r,r+n),i);else for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){var t,r,n,i,s,a;for(t=n=0,r=e.length;t<r;t++)n+=e[t].length;for(a=new Uint8Array(n),t=i=0,r=e.length;t<r;t++)s=e[t],a.set(s,i),i+=s.length;return a}},s={arraySet:function(e,t,r,n,i){for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){return[].concat.apply([],e)}};r.setTyped=function(e){e?(r.Buf8=Uint8Array,r.Buf16=Uint16Array,r.Buf32=Int32Array,r.assign(r,i)):(r.Buf8=Array,r.Buf16=Array,r.Buf32=Array,r.assign(r,s))},r.setTyped(n)},{}],42:[function(e,t,r){"use strict";var h=e("./common"),i=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch(e){i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){s=!1}for(var u=new h.Buf8(256),n=0;n<256;n++)u[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function l(e,t){if(t<65537&&(e.subarray&&s||!e.subarray&&i))return String.fromCharCode.apply(null,h.shrinkBuf(e,t));for(var r="",n=0;n<t;n++)r+=String.fromCharCode(e[n]);return r}u[254]=u[254]=1,r.string2buf=function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=new h.Buf8(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t},r.buf2binstring=function(e){return l(e,e.length)},r.binstring2buf=function(e){for(var t=new h.Buf8(e.length),r=0,n=t.length;r<n;r++)t[r]=e.charCodeAt(r);return t},r.buf2string=function(e,t){var r,n,i,s,a=t||e.length,o=new Array(2*a);for(r=n=0;r<a;)if((i=e[r++])<128)o[n++]=i;else if(4<(s=u[i]))o[n++]=65533,r+=s-1;else{for(i&=2===s?31:3===s?15:7;1<s&&r<a;)i=i<<6|63&e[r++],s--;1<s?o[n++]=65533:i<65536?o[n++]=i:(i-=65536,o[n++]=55296|i>>10&1023,o[n++]=56320|1023&i)}return l(o,n)},r.utf8border=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}},{"./common":41}],43:[function(e,t,r){"use strict";t.exports=function(e,t,r,n){for(var i=65535&e|0,s=e>>>16&65535|0,a=0;0!==r;){for(r-=a=2e3<r?2e3:r;s=s+(i=i+t[n++]|0)|0,--a;);i%=65521,s%=65521}return i|s<<16|0}},{}],44:[function(e,t,r){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,r){"use strict";var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}},{}],46:[function(e,t,r){"use strict";var h,c=e("../utils/common"),u=e("./trees"),d=e("./adler32"),p=e("./crc32"),n=e("./messages"),l=0,f=4,m=0,_=-2,g=-1,b=4,i=2,v=8,y=9,s=286,a=30,o=19,w=2*s+1,k=15,x=3,S=258,z=S+x+1,C=42,E=113,A=1,I=2,O=3,B=4;function R(e,t){return e.msg=n[t],t}function T(e){return(e<<1)-(4<e?9:0)}function D(e){for(var t=e.length;0<=--t;)e[t]=0}function F(e){var t=e.state,r=t.pending;r>e.avail_out&&(r=e.avail_out),0!==r&&(c.arraySet(e.output,t.pending_buf,t.pending_out,r,e.next_out),e.next_out+=r,t.pending_out+=r,e.total_out+=r,e.avail_out-=r,t.pending-=r,0===t.pending&&(t.pending_out=0))}function N(e,t){u._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,F(e.strm)}function U(e,t){e.pending_buf[e.pending++]=t}function P(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function L(e,t){var r,n,i=e.max_chain_length,s=e.strstart,a=e.prev_length,o=e.nice_match,h=e.strstart>e.w_size-z?e.strstart-(e.w_size-z):0,u=e.window,l=e.w_mask,f=e.prev,c=e.strstart+S,d=u[s+a-1],p=u[s+a];e.prev_length>=e.good_match&&(i>>=2),o>e.lookahead&&(o=e.lookahead);do{if(u[(r=t)+a]===p&&u[r+a-1]===d&&u[r]===u[s]&&u[++r]===u[s+1]){s+=2,r++;do{}while(u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&s<c);if(n=S-(c-s),s=c-S,a<n){if(e.match_start=t,o<=(a=n))break;d=u[s+a-1],p=u[s+a]}}}while((t=f[t&l])>h&&0!=--i);return a<=e.lookahead?a:e.lookahead}function j(e){var t,r,n,i,s,a,o,h,u,l,f=e.w_size;do{if(i=e.window_size-e.lookahead-e.strstart,e.strstart>=f+(f-z)){for(c.arraySet(e.window,e.window,f,f,0),e.match_start-=f,e.strstart-=f,e.block_start-=f,t=r=e.hash_size;n=e.head[--t],e.head[t]=f<=n?n-f:0,--r;);for(t=r=f;n=e.prev[--t],e.prev[t]=f<=n?n-f:0,--r;);i+=f}if(0===e.strm.avail_in)break;if(a=e.strm,o=e.window,h=e.strstart+e.lookahead,u=i,l=void 0,l=a.avail_in,u<l&&(l=u),r=0===l?0:(a.avail_in-=l,c.arraySet(o,a.input,a.next_in,l,h),1===a.state.wrap?a.adler=d(a.adler,o,l,h):2===a.state.wrap&&(a.adler=p(a.adler,o,l,h)),a.next_in+=l,a.total_in+=l,l),e.lookahead+=r,e.lookahead+e.insert>=x)for(s=e.strstart-e.insert,e.ins_h=e.window[s],e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+x-1])&e.hash_mask,e.prev[s&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=s,s++,e.insert--,!(e.lookahead+e.insert<x)););}while(e.lookahead<z&&0!==e.strm.avail_in)}function Z(e,t){for(var r,n;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!==r&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r)),e.match_length>=x)if(n=u._tr_tally(e,e.strstart-e.match_start,e.match_length-x),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=x){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,0!=--e.match_length;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else n=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(n&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function W(e,t){for(var r,n,i;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=x-1,0!==r&&e.prev_length<e.max_lazy_match&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r),e.match_length<=5&&(1===e.strategy||e.match_length===x&&4096<e.strstart-e.match_start)&&(e.match_length=x-1)),e.prev_length>=x&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-x,n=u._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-x),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!=--e.prev_length;);if(e.match_available=0,e.match_length=x-1,e.strstart++,n&&(N(e,!1),0===e.strm.avail_out))return A}else if(e.match_available){if((n=u._tr_tally(e,0,e.window[e.strstart-1]))&&N(e,!1),e.strstart++,e.lookahead--,0===e.strm.avail_out)return A}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(n=u._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function M(e,t,r,n,i){this.good_length=e,this.max_lazy=t,this.nice_length=r,this.max_chain=n,this.func=i}function H(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new c.Buf16(2*w),this.dyn_dtree=new c.Buf16(2*(2*a+1)),this.bl_tree=new c.Buf16(2*(2*o+1)),D(this.dyn_ltree),D(this.dyn_dtree),D(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new c.Buf16(k+1),this.heap=new c.Buf16(2*s+1),D(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new c.Buf16(2*s+1),D(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function G(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=i,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?C:E,e.adler=2===t.wrap?0:1,t.last_flush=l,u._tr_init(t),m):R(e,_)}function K(e){var t=G(e);return t===m&&function(e){e.window_size=2*e.w_size,D(e.head),e.max_lazy_match=h[e.level].max_lazy,e.good_match=h[e.level].good_length,e.nice_match=h[e.level].nice_length,e.max_chain_length=h[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=x-1,e.match_available=0,e.ins_h=0}(e.state),t}function Y(e,t,r,n,i,s){if(!e)return _;var a=1;if(t===g&&(t=6),n<0?(a=0,n=-n):15<n&&(a=2,n-=16),i<1||y<i||r!==v||n<8||15<n||t<0||9<t||s<0||b<s)return R(e,_);8===n&&(n=9);var o=new H;return(e.state=o).strm=e,o.wrap=a,o.gzhead=null,o.w_bits=n,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=i+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+x-1)/x),o.window=new c.Buf8(2*o.w_size),o.head=new c.Buf16(o.hash_size),o.prev=new c.Buf16(o.w_size),o.lit_bufsize=1<<i+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new c.Buf8(o.pending_buf_size),o.d_buf=1*o.lit_bufsize,o.l_buf=3*o.lit_bufsize,o.level=t,o.strategy=s,o.method=r,K(e)}h=[new M(0,0,0,0,function(e,t){var r=65535;for(r>e.pending_buf_size-5&&(r=e.pending_buf_size-5);;){if(e.lookahead<=1){if(j(e),0===e.lookahead&&t===l)return A;if(0===e.lookahead)break}e.strstart+=e.lookahead,e.lookahead=0;var n=e.block_start+r;if((0===e.strstart||e.strstart>=n)&&(e.lookahead=e.strstart-n,e.strstart=n,N(e,!1),0===e.strm.avail_out))return A;if(e.strstart-e.block_start>=e.w_size-z&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):(e.strstart>e.block_start&&(N(e,!1),e.strm.avail_out),A)}),new M(4,4,8,4,Z),new M(4,5,16,8,Z),new M(4,6,32,32,Z),new M(4,4,16,16,W),new M(8,16,32,32,W),new M(8,16,128,128,W),new M(8,32,128,256,W),new M(32,128,258,1024,W),new M(32,258,258,4096,W)],r.deflateInit=function(e,t){return Y(e,t,v,15,8,0)},r.deflateInit2=Y,r.deflateReset=K,r.deflateResetKeep=G,r.deflateSetHeader=function(e,t){return e&&e.state?2!==e.state.wrap?_:(e.state.gzhead=t,m):_},r.deflate=function(e,t){var r,n,i,s;if(!e||!e.state||5<t||t<0)return e?R(e,_):_;if(n=e.state,!e.output||!e.input&&0!==e.avail_in||666===n.status&&t!==f)return R(e,0===e.avail_out?-5:_);if(n.strm=e,r=n.last_flush,n.last_flush=t,n.status===C)if(2===n.wrap)e.adler=0,U(n,31),U(n,139),U(n,8),n.gzhead?(U(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),U(n,255&n.gzhead.time),U(n,n.gzhead.time>>8&255),U(n,n.gzhead.time>>16&255),U(n,n.gzhead.time>>24&255),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,255&n.gzhead.os),n.gzhead.extra&&n.gzhead.extra.length&&(U(n,255&n.gzhead.extra.length),U(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(e.adler=p(e.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=69):(U(n,0),U(n,0),U(n,0),U(n,0),U(n,0),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,3),n.status=E);else{var a=v+(n.w_bits-8<<4)<<8;a|=(2<=n.strategy||n.level<2?0:n.level<6?1:6===n.level?2:3)<<6,0!==n.strstart&&(a|=32),a+=31-a%31,n.status=E,P(n,a),0!==n.strstart&&(P(n,e.adler>>>16),P(n,65535&e.adler)),e.adler=1}if(69===n.status)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(65535&n.gzhead.extra.length)&&(n.pending!==n.pending_buf_size||(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending!==n.pending_buf_size));)U(n,255&n.gzhead.extra[n.gzindex]),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=73)}else n.status=73;if(73===n.status)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.name.length?255&n.gzhead.name.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.gzindex=0,n.status=91)}else n.status=91;if(91===n.status)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.comment.length?255&n.gzhead.comment.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.status=103)}else n.status=103;if(103===n.status&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&F(e),n.pending+2<=n.pending_buf_size&&(U(n,255&e.adler),U(n,e.adler>>8&255),e.adler=0,n.status=E)):n.status=E),0!==n.pending){if(F(e),0===e.avail_out)return n.last_flush=-1,m}else if(0===e.avail_in&&T(t)<=T(r)&&t!==f)return R(e,-5);if(666===n.status&&0!==e.avail_in)return R(e,-5);if(0!==e.avail_in||0!==n.lookahead||t!==l&&666!==n.status){var o=2===n.strategy?function(e,t){for(var r;;){if(0===e.lookahead&&(j(e),0===e.lookahead)){if(t===l)return A;break}if(e.match_length=0,r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):3===n.strategy?function(e,t){for(var r,n,i,s,a=e.window;;){if(e.lookahead<=S){if(j(e),e.lookahead<=S&&t===l)return A;if(0===e.lookahead)break}if(e.match_length=0,e.lookahead>=x&&0<e.strstart&&(n=a[i=e.strstart-1])===a[++i]&&n===a[++i]&&n===a[++i]){s=e.strstart+S;do{}while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<s);e.match_length=S-(s-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=x?(r=u._tr_tally(e,1,e.match_length-x),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):h[n.level].func(n,t);if(o!==O&&o!==B||(n.status=666),o===A||o===O)return 0===e.avail_out&&(n.last_flush=-1),m;if(o===I&&(1===t?u._tr_align(n):5!==t&&(u._tr_stored_block(n,0,0,!1),3===t&&(D(n.head),0===n.lookahead&&(n.strstart=0,n.block_start=0,n.insert=0))),F(e),0===e.avail_out))return n.last_flush=-1,m}return t!==f?m:n.wrap<=0?1:(2===n.wrap?(U(n,255&e.adler),U(n,e.adler>>8&255),U(n,e.adler>>16&255),U(n,e.adler>>24&255),U(n,255&e.total_in),U(n,e.total_in>>8&255),U(n,e.total_in>>16&255),U(n,e.total_in>>24&255)):(P(n,e.adler>>>16),P(n,65535&e.adler)),F(e),0<n.wrap&&(n.wrap=-n.wrap),0!==n.pending?m:1)},r.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==C&&69!==t&&73!==t&&91!==t&&103!==t&&t!==E&&666!==t?R(e,_):(e.state=null,t===E?R(e,-3):m):_},r.deflateSetDictionary=function(e,t){var r,n,i,s,a,o,h,u,l=t.length;if(!e||!e.state)return _;if(2===(s=(r=e.state).wrap)||1===s&&r.status!==C||r.lookahead)return _;for(1===s&&(e.adler=d(e.adler,t,l,0)),r.wrap=0,l>=r.w_size&&(0===s&&(D(r.head),r.strstart=0,r.block_start=0,r.insert=0),u=new c.Buf8(r.w_size),c.arraySet(u,t,l-r.w_size,r.w_size,0),t=u,l=r.w_size),a=e.avail_in,o=e.next_in,h=e.input,e.avail_in=l,e.next_in=0,e.input=t,j(r);r.lookahead>=x;){for(n=r.strstart,i=r.lookahead-(x-1);r.ins_h=(r.ins_h<<r.hash_shift^r.window[n+x-1])&r.hash_mask,r.prev[n&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=n,n++,--i;);r.strstart=n,r.lookahead=x-1,j(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=x-1,r.match_available=0,e.next_in=o,e.input=h,e.avail_in=a,r.wrap=s,m},r.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,r){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,t,r){"use strict";t.exports=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C;r=e.state,n=e.next_in,z=e.input,i=n+(e.avail_in-5),s=e.next_out,C=e.output,a=s-(t-e.avail_out),o=s+(e.avail_out-257),h=r.dmax,u=r.wsize,l=r.whave,f=r.wnext,c=r.window,d=r.hold,p=r.bits,m=r.lencode,_=r.distcode,g=(1<<r.lenbits)-1,b=(1<<r.distbits)-1;e:do{p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=m[d&g];t:for(;;){if(d>>>=y=v>>>24,p-=y,0===(y=v>>>16&255))C[s++]=65535&v;else{if(!(16&y)){if(0==(64&y)){v=m[(65535&v)+(d&(1<<y)-1)];continue t}if(32&y){r.mode=12;break e}e.msg="invalid literal/length code",r.mode=30;break e}w=65535&v,(y&=15)&&(p<y&&(d+=z[n++]<<p,p+=8),w+=d&(1<<y)-1,d>>>=y,p-=y),p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=_[d&b];r:for(;;){if(d>>>=y=v>>>24,p-=y,!(16&(y=v>>>16&255))){if(0==(64&y)){v=_[(65535&v)+(d&(1<<y)-1)];continue r}e.msg="invalid distance code",r.mode=30;break e}if(k=65535&v,p<(y&=15)&&(d+=z[n++]<<p,(p+=8)<y&&(d+=z[n++]<<p,p+=8)),h<(k+=d&(1<<y)-1)){e.msg="invalid distance too far back",r.mode=30;break e}if(d>>>=y,p-=y,(y=s-a)<k){if(l<(y=k-y)&&r.sane){e.msg="invalid distance too far back",r.mode=30;break e}if(S=c,(x=0)===f){if(x+=u-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}}else if(f<y){if(x+=u+f-y,(y-=f)<w){for(w-=y;C[s++]=c[x++],--y;);if(x=0,f<w){for(w-=y=f;C[s++]=c[x++],--y;);x=s-k,S=C}}}else if(x+=f-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}for(;2<w;)C[s++]=S[x++],C[s++]=S[x++],C[s++]=S[x++],w-=3;w&&(C[s++]=S[x++],1<w&&(C[s++]=S[x++]))}else{for(x=s-k;C[s++]=C[x++],C[s++]=C[x++],C[s++]=C[x++],2<(w-=3););w&&(C[s++]=C[x++],1<w&&(C[s++]=C[x++]))}break}}break}}while(n<i&&s<o);n-=w=p>>3,d&=(1<<(p-=w<<3))-1,e.next_in=n,e.next_out=s,e.avail_in=n<i?i-n+5:5-(n-i),e.avail_out=s<o?o-s+257:257-(s-o),r.hold=d,r.bits=p}},{}],49:[function(e,t,r){"use strict";var I=e("../utils/common"),O=e("./adler32"),B=e("./crc32"),R=e("./inffast"),T=e("./inftrees"),D=1,F=2,N=0,U=-2,P=1,n=852,i=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function s(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new I.Buf16(320),this.work=new I.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function a(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=1&t.wrap),t.mode=P,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new I.Buf32(n),t.distcode=t.distdyn=new I.Buf32(i),t.sane=1,t.back=-1,N):U}function o(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,a(e)):U}function h(e,t){var r,n;return e&&e.state?(n=e.state,t<0?(r=0,t=-t):(r=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=r,n.wbits=t,o(e))):U}function u(e,t){var r,n;return e?(n=new s,(e.state=n).window=null,(r=h(e,t))!==N&&(e.state=null),r):U}var l,f,c=!0;function j(e){if(c){var t;for(l=new I.Buf32(512),f=new I.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(T(D,e.lens,0,288,l,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;T(F,e.lens,0,32,f,0,e.work,{bits:5}),c=!1}e.lencode=l,e.lenbits=9,e.distcode=f,e.distbits=5}function Z(e,t,r,n){var i,s=e.state;return null===s.window&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new I.Buf8(s.wsize)),n>=s.wsize?(I.arraySet(s.window,t,r-s.wsize,s.wsize,0),s.wnext=0,s.whave=s.wsize):(n<(i=s.wsize-s.wnext)&&(i=n),I.arraySet(s.window,t,r-n,i,s.wnext),(n-=i)?(I.arraySet(s.window,t,r-n,n,0),s.wnext=n,s.whave=s.wsize):(s.wnext+=i,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=i))),0}r.inflateReset=o,r.inflateReset2=h,r.inflateResetKeep=a,r.inflateInit=function(e){return u(e,15)},r.inflateInit2=u,r.inflate=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C=0,E=new I.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(r=e.state).mode&&(r.mode=13),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,f=o,c=h,x=N;e:for(;;)switch(r.mode){case P:if(0===r.wrap){r.mode=13;break}for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(2&r.wrap&&35615===u){E[r.check=0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0),l=u=0,r.mode=2;break}if(r.flags=0,r.head&&(r.head.done=!1),!(1&r.wrap)||(((255&u)<<8)+(u>>8))%31){e.msg="incorrect header check",r.mode=30;break}if(8!=(15&u)){e.msg="unknown compression method",r.mode=30;break}if(l-=4,k=8+(15&(u>>>=4)),0===r.wbits)r.wbits=k;else if(k>r.wbits){e.msg="invalid window size",r.mode=30;break}r.dmax=1<<k,e.adler=r.check=1,r.mode=512&u?10:12,l=u=0;break;case 2:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.flags=u,8!=(255&r.flags)){e.msg="unknown compression method",r.mode=30;break}if(57344&r.flags){e.msg="unknown header flags set",r.mode=30;break}r.head&&(r.head.text=u>>8&1),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=3;case 3:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.time=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,E[2]=u>>>16&255,E[3]=u>>>24&255,r.check=B(r.check,E,4,0)),l=u=0,r.mode=4;case 4:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.xflags=255&u,r.head.os=u>>8),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=5;case 5:if(1024&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length=u,r.head&&(r.head.extra_len=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0}else r.head&&(r.head.extra=null);r.mode=6;case 6:if(1024&r.flags&&(o<(d=r.length)&&(d=o),d&&(r.head&&(k=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),I.arraySet(r.head.extra,n,s,d,k)),512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,r.length-=d),r.length))break e;r.length=0,r.mode=7;case 7:if(2048&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.name+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=8;case 8:if(4096&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.comment+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.comment=null);r.mode=9;case 9:if(512&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(65535&r.check)){e.msg="header crc mismatch",r.mode=30;break}l=u=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),e.adler=r.check=0,r.mode=12;break;case 10:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}e.adler=r.check=L(u),l=u=0,r.mode=11;case 11:if(0===r.havedict)return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,2;e.adler=r.check=1,r.mode=12;case 12:if(5===t||6===t)break e;case 13:if(r.last){u>>>=7&l,l-=7&l,r.mode=27;break}for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}switch(r.last=1&u,l-=1,3&(u>>>=1)){case 0:r.mode=14;break;case 1:if(j(r),r.mode=20,6!==t)break;u>>>=2,l-=2;break e;case 2:r.mode=17;break;case 3:e.msg="invalid block type",r.mode=30}u>>>=2,l-=2;break;case 14:for(u>>>=7&l,l-=7&l;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if((65535&u)!=(u>>>16^65535)){e.msg="invalid stored block lengths",r.mode=30;break}if(r.length=65535&u,l=u=0,r.mode=15,6===t)break e;case 15:r.mode=16;case 16:if(d=r.length){if(o<d&&(d=o),h<d&&(d=h),0===d)break e;I.arraySet(i,n,s,d,a),o-=d,s+=d,h-=d,a+=d,r.length-=d;break}r.mode=12;break;case 17:for(;l<14;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.nlen=257+(31&u),u>>>=5,l-=5,r.ndist=1+(31&u),u>>>=5,l-=5,r.ncode=4+(15&u),u>>>=4,l-=4,286<r.nlen||30<r.ndist){e.msg="too many length or distance symbols",r.mode=30;break}r.have=0,r.mode=18;case 18:for(;r.have<r.ncode;){for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.lens[A[r.have++]]=7&u,u>>>=3,l-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,S={bits:r.lenbits},x=T(0,r.lens,0,19,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid code lengths set",r.mode=30;break}r.have=0,r.mode=19;case 19:for(;r.have<r.nlen+r.ndist;){for(;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(b<16)u>>>=_,l-=_,r.lens[r.have++]=b;else{if(16===b){for(z=_+2;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u>>>=_,l-=_,0===r.have){e.msg="invalid bit length repeat",r.mode=30;break}k=r.lens[r.have-1],d=3+(3&u),u>>>=2,l-=2}else if(17===b){for(z=_+3;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=3+(7&(u>>>=_)),u>>>=3,l-=3}else{for(z=_+7;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=11+(127&(u>>>=_)),u>>>=7,l-=7}if(r.have+d>r.nlen+r.ndist){e.msg="invalid bit length repeat",r.mode=30;break}for(;d--;)r.lens[r.have++]=k}}if(30===r.mode)break;if(0===r.lens[256]){e.msg="invalid code -- missing end-of-block",r.mode=30;break}if(r.lenbits=9,S={bits:r.lenbits},x=T(D,r.lens,0,r.nlen,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid literal/lengths set",r.mode=30;break}if(r.distbits=6,r.distcode=r.distdyn,S={bits:r.distbits},x=T(F,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,S),r.distbits=S.bits,x){e.msg="invalid distances set",r.mode=30;break}if(r.mode=20,6===t)break e;case 20:r.mode=21;case 21:if(6<=o&&258<=h){e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,R(e,c),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,12===r.mode&&(r.back=-1);break}for(r.back=0;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(g&&0==(240&g)){for(v=_,y=g,w=b;g=(C=r.lencode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,r.length=b,0===g){r.mode=26;break}if(32&g){r.back=-1,r.mode=12;break}if(64&g){e.msg="invalid literal/length code",r.mode=30;break}r.extra=15&g,r.mode=22;case 22:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=23;case 23:for(;g=(C=r.distcode[u&(1<<r.distbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(0==(240&g)){for(v=_,y=g,w=b;g=(C=r.distcode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,64&g){e.msg="invalid distance code",r.mode=30;break}r.offset=b,r.extra=15&g,r.mode=24;case 24:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.offset+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){e.msg="invalid distance too far back",r.mode=30;break}r.mode=25;case 25:if(0===h)break e;if(d=c-h,r.offset>d){if((d=r.offset-d)>r.whave&&r.sane){e.msg="invalid distance too far back",r.mode=30;break}p=d>r.wnext?(d-=r.wnext,r.wsize-d):r.wnext-d,d>r.length&&(d=r.length),m=r.window}else m=i,p=a-r.offset,d=r.length;for(h<d&&(d=h),h-=d,r.length-=d;i[a++]=m[p++],--d;);0===r.length&&(r.mode=21);break;case 26:if(0===h)break e;i[a++]=r.length,h--,r.mode=21;break;case 27:if(r.wrap){for(;l<32;){if(0===o)break e;o--,u|=n[s++]<<l,l+=8}if(c-=h,e.total_out+=c,r.total+=c,c&&(e.adler=r.check=r.flags?B(r.check,i,c,a-c):O(r.check,i,c,a-c)),c=h,(r.flags?u:L(u))!==r.check){e.msg="incorrect data check",r.mode=30;break}l=u=0}r.mode=28;case 28:if(r.wrap&&r.flags){for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(4294967295&r.total)){e.msg="incorrect length check",r.mode=30;break}l=u=0}r.mode=29;case 29:x=1;break e;case 30:x=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,(r.wsize||c!==e.avail_out&&r.mode<30&&(r.mode<27||4!==t))&&Z(e,e.output,e.next_out,c-e.avail_out)?(r.mode=31,-4):(f-=e.avail_in,c-=e.avail_out,e.total_in+=f,e.total_out+=c,r.total+=c,r.wrap&&c&&(e.adler=r.check=r.flags?B(r.check,i,c,e.next_out-c):O(r.check,i,c,e.next_out-c)),e.data_type=r.bits+(r.last?64:0)+(12===r.mode?128:0)+(20===r.mode||15===r.mode?256:0),(0==f&&0===c||4===t)&&x===N&&(x=-5),x)},r.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,N},r.inflateGetHeader=function(e,t){var r;return e&&e.state?0==(2&(r=e.state).wrap)?U:((r.head=t).done=!1,N):U},r.inflateSetDictionary=function(e,t){var r,n=t.length;return e&&e.state?0!==(r=e.state).wrap&&11!==r.mode?U:11===r.mode&&O(1,t,n,0)!==r.check?-3:Z(e,t,n,n)?(r.mode=31,-4):(r.havedict=1,N):U},r.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,r){"use strict";var D=e("../utils/common"),F=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],N=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],P=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,r,n,i,s,a,o){var h,u,l,f,c,d,p,m,_,g=o.bits,b=0,v=0,y=0,w=0,k=0,x=0,S=0,z=0,C=0,E=0,A=null,I=0,O=new D.Buf16(16),B=new D.Buf16(16),R=null,T=0;for(b=0;b<=15;b++)O[b]=0;for(v=0;v<n;v++)O[t[r+v]]++;for(k=g,w=15;1<=w&&0===O[w];w--);if(w<k&&(k=w),0===w)return i[s++]=20971520,i[s++]=20971520,o.bits=1,0;for(y=1;y<w&&0===O[y];y++);for(k<y&&(k=y),b=z=1;b<=15;b++)if(z<<=1,(z-=O[b])<0)return-1;if(0<z&&(0===e||1!==w))return-1;for(B[1]=0,b=1;b<15;b++)B[b+1]=B[b]+O[b];for(v=0;v<n;v++)0!==t[r+v]&&(a[B[t[r+v]]++]=v);if(d=0===e?(A=R=a,19):1===e?(A=F,I-=257,R=N,T-=257,256):(A=U,R=P,-1),b=y,c=s,S=v=E=0,l=-1,f=(C=1<<(x=k))-1,1===e&&852<C||2===e&&592<C)return 1;for(;;){for(p=b-S,_=a[v]<d?(m=0,a[v]):a[v]>d?(m=R[T+a[v]],A[I+a[v]]):(m=96,0),h=1<<b-S,y=u=1<<x;i[c+(E>>S)+(u-=h)]=p<<24|m<<16|_|0,0!==u;);for(h=1<<b-1;E&h;)h>>=1;if(0!==h?(E&=h-1,E+=h):E=0,v++,0==--O[b]){if(b===w)break;b=t[r+a[v]]}if(k<b&&(E&f)!==l){for(0===S&&(S=k),c+=y,z=1<<(x=b-S);x+S<w&&!((z-=O[x+S])<=0);)x++,z<<=1;if(C+=1<<x,1===e&&852<C||2===e&&592<C)return 1;i[l=E&f]=k<<24|x<<16|c-s|0}}return 0!==E&&(i[c+E]=b-S<<24|64<<16|0),o.bits=k,0}},{"../utils/common":41}],51:[function(e,t,r){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,t,r){"use strict";var i=e("../utils/common"),o=0,h=1;function n(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,a=29,u=256,l=u+1+a,f=30,c=19,_=2*l+1,g=15,d=16,p=7,m=256,b=16,v=17,y=18,w=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],k=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],x=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],S=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],z=new Array(2*(l+2));n(z);var C=new Array(2*f);n(C);var E=new Array(512);n(E);var A=new Array(256);n(A);var I=new Array(a);n(I);var O,B,R,T=new Array(f);function D(e,t,r,n,i){this.static_tree=e,this.extra_bits=t,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=e&&e.length}function F(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function N(e){return e<256?E[e]:E[256+(e>>>7)]}function U(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function P(e,t,r){e.bi_valid>d-r?(e.bi_buf|=t<<e.bi_valid&65535,U(e,e.bi_buf),e.bi_buf=t>>d-e.bi_valid,e.bi_valid+=r-d):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=r)}function L(e,t,r){P(e,r[2*t],r[2*t+1])}function j(e,t){for(var r=0;r|=1&e,e>>>=1,r<<=1,0<--t;);return r>>>1}function Z(e,t,r){var n,i,s=new Array(g+1),a=0;for(n=1;n<=g;n++)s[n]=a=a+r[n-1]<<1;for(i=0;i<=t;i++){var o=e[2*i+1];0!==o&&(e[2*i]=j(s[o]++,o))}}function W(e){var t;for(t=0;t<l;t++)e.dyn_ltree[2*t]=0;for(t=0;t<f;t++)e.dyn_dtree[2*t]=0;for(t=0;t<c;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*m]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function M(e){8<e.bi_valid?U(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function H(e,t,r,n){var i=2*t,s=2*r;return e[i]<e[s]||e[i]===e[s]&&n[t]<=n[r]}function G(e,t,r){for(var n=e.heap[r],i=r<<1;i<=e.heap_len&&(i<e.heap_len&&H(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!H(t,n,e.heap[i],e.depth));)e.heap[r]=e.heap[i],r=i,i<<=1;e.heap[r]=n}function K(e,t,r){var n,i,s,a,o=0;if(0!==e.last_lit)for(;n=e.pending_buf[e.d_buf+2*o]<<8|e.pending_buf[e.d_buf+2*o+1],i=e.pending_buf[e.l_buf+o],o++,0===n?L(e,i,t):(L(e,(s=A[i])+u+1,t),0!==(a=w[s])&&P(e,i-=I[s],a),L(e,s=N(--n),r),0!==(a=k[s])&&P(e,n-=T[s],a)),o<e.last_lit;);L(e,m,t)}function Y(e,t){var r,n,i,s=t.dyn_tree,a=t.stat_desc.static_tree,o=t.stat_desc.has_stree,h=t.stat_desc.elems,u=-1;for(e.heap_len=0,e.heap_max=_,r=0;r<h;r++)0!==s[2*r]?(e.heap[++e.heap_len]=u=r,e.depth[r]=0):s[2*r+1]=0;for(;e.heap_len<2;)s[2*(i=e.heap[++e.heap_len]=u<2?++u:0)]=1,e.depth[i]=0,e.opt_len--,o&&(e.static_len-=a[2*i+1]);for(t.max_code=u,r=e.heap_len>>1;1<=r;r--)G(e,s,r);for(i=h;r=e.heap[1],e.heap[1]=e.heap[e.heap_len--],G(e,s,1),n=e.heap[1],e.heap[--e.heap_max]=r,e.heap[--e.heap_max]=n,s[2*i]=s[2*r]+s[2*n],e.depth[i]=(e.depth[r]>=e.depth[n]?e.depth[r]:e.depth[n])+1,s[2*r+1]=s[2*n+1]=i,e.heap[1]=i++,G(e,s,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var r,n,i,s,a,o,h=t.dyn_tree,u=t.max_code,l=t.stat_desc.static_tree,f=t.stat_desc.has_stree,c=t.stat_desc.extra_bits,d=t.stat_desc.extra_base,p=t.stat_desc.max_length,m=0;for(s=0;s<=g;s++)e.bl_count[s]=0;for(h[2*e.heap[e.heap_max]+1]=0,r=e.heap_max+1;r<_;r++)p<(s=h[2*h[2*(n=e.heap[r])+1]+1]+1)&&(s=p,m++),h[2*n+1]=s,u<n||(e.bl_count[s]++,a=0,d<=n&&(a=c[n-d]),o=h[2*n],e.opt_len+=o*(s+a),f&&(e.static_len+=o*(l[2*n+1]+a)));if(0!==m){do{for(s=p-1;0===e.bl_count[s];)s--;e.bl_count[s]--,e.bl_count[s+1]+=2,e.bl_count[p]--,m-=2}while(0<m);for(s=p;0!==s;s--)for(n=e.bl_count[s];0!==n;)u<(i=e.heap[--r])||(h[2*i+1]!==s&&(e.opt_len+=(s-h[2*i+1])*h[2*i],h[2*i+1]=s),n--)}}(e,t),Z(s,u,e.bl_count)}function X(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),t[2*(r+1)+1]=65535,n=0;n<=r;n++)i=a,a=t[2*(n+1)+1],++o<h&&i===a||(o<u?e.bl_tree[2*i]+=o:0!==i?(i!==s&&e.bl_tree[2*i]++,e.bl_tree[2*b]++):o<=10?e.bl_tree[2*v]++:e.bl_tree[2*y]++,s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4))}function V(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),n=0;n<=r;n++)if(i=a,a=t[2*(n+1)+1],!(++o<h&&i===a)){if(o<u)for(;L(e,i,e.bl_tree),0!=--o;);else 0!==i?(i!==s&&(L(e,i,e.bl_tree),o--),L(e,b,e.bl_tree),P(e,o-3,2)):o<=10?(L(e,v,e.bl_tree),P(e,o-3,3)):(L(e,y,e.bl_tree),P(e,o-11,7));s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4)}}n(T);var q=!1;function J(e,t,r,n){P(e,(s<<1)+(n?1:0),3),function(e,t,r,n){M(e),n&&(U(e,r),U(e,~r)),i.arraySet(e.pending_buf,e.window,t,r,e.pending),e.pending+=r}(e,t,r,!0)}r._tr_init=function(e){q||(function(){var e,t,r,n,i,s=new Array(g+1);for(n=r=0;n<a-1;n++)for(I[n]=r,e=0;e<1<<w[n];e++)A[r++]=n;for(A[r-1]=n,n=i=0;n<16;n++)for(T[n]=i,e=0;e<1<<k[n];e++)E[i++]=n;for(i>>=7;n<f;n++)for(T[n]=i<<7,e=0;e<1<<k[n]-7;e++)E[256+i++]=n;for(t=0;t<=g;t++)s[t]=0;for(e=0;e<=143;)z[2*e+1]=8,e++,s[8]++;for(;e<=255;)z[2*e+1]=9,e++,s[9]++;for(;e<=279;)z[2*e+1]=7,e++,s[7]++;for(;e<=287;)z[2*e+1]=8,e++,s[8]++;for(Z(z,l+1,s),e=0;e<f;e++)C[2*e+1]=5,C[2*e]=j(e,5);O=new D(z,w,u+1,l,g),B=new D(C,k,0,f,g),R=new D(new Array(0),x,0,c,p)}(),q=!0),e.l_desc=new F(e.dyn_ltree,O),e.d_desc=new F(e.dyn_dtree,B),e.bl_desc=new F(e.bl_tree,R),e.bi_buf=0,e.bi_valid=0,W(e)},r._tr_stored_block=J,r._tr_flush_block=function(e,t,r,n){var i,s,a=0;0<e.level?(2===e.strm.data_type&&(e.strm.data_type=function(e){var t,r=4093624447;for(t=0;t<=31;t++,r>>>=1)if(1&r&&0!==e.dyn_ltree[2*t])return o;if(0!==e.dyn_ltree[18]||0!==e.dyn_ltree[20]||0!==e.dyn_ltree[26])return h;for(t=32;t<u;t++)if(0!==e.dyn_ltree[2*t])return h;return o}(e)),Y(e,e.l_desc),Y(e,e.d_desc),a=function(e){var t;for(X(e,e.dyn_ltree,e.l_desc.max_code),X(e,e.dyn_dtree,e.d_desc.max_code),Y(e,e.bl_desc),t=c-1;3<=t&&0===e.bl_tree[2*S[t]+1];t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),i=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=i&&(i=s)):i=s=r+5,r+4<=i&&-1!==t?J(e,t,r,n):4===e.strategy||s===i?(P(e,2+(n?1:0),3),K(e,z,C)):(P(e,4+(n?1:0),3),function(e,t,r,n){var i;for(P(e,t-257,5),P(e,r-1,5),P(e,n-4,4),i=0;i<n;i++)P(e,e.bl_tree[2*S[i]+1],3);V(e,e.dyn_ltree,t-1),V(e,e.dyn_dtree,r-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,a+1),K(e,e.dyn_ltree,e.dyn_dtree)),W(e),n&&M(e)},r._tr_tally=function(e,t,r){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&r,e.last_lit++,0===t?e.dyn_ltree[2*r]++:(e.matches++,t--,e.dyn_ltree[2*(A[r]+u+1)]++,e.dyn_dtree[2*N(t)]++),e.last_lit===e.lit_bufsize-1},r._tr_align=function(e){P(e,2,3),L(e,m,z),function(e){16===e.bi_valid?(U(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,r){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,r){(function(e){!function(r,n){"use strict";if(!r.setImmediate){var i,s,t,a,o=1,h={},u=!1,l=r.document,e=Object.getPrototypeOf&&Object.getPrototypeOf(r);e=e&&e.setTimeout?e:r,i="[object process]"==={}.toString.call(r.process)?function(e){process.nextTick(function(){c(e)})}:function(){if(r.postMessage&&!r.importScripts){var e=!0,t=r.onmessage;return r.onmessage=function(){e=!1},r.postMessage("","*"),r.onmessage=t,e}}()?(a="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",d,!1):r.attachEvent("onmessage",d),function(e){r.postMessage(a+e,"*")}):r.MessageChannel?((t=new MessageChannel).port1.onmessage=function(e){c(e.data)},function(e){t.port2.postMessage(e)}):l&&"onreadystatechange"in l.createElement("script")?(s=l.documentElement,function(e){var t=l.createElement("script");t.onreadystatechange=function(){c(e),t.onreadystatechange=null,s.removeChild(t),t=null},s.appendChild(t)}):function(e){setTimeout(c,0,e)},e.setImmediate=function(e){"function"!=typeof e&&(e=new Function(""+e));for(var t=new Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];var n={callback:e,args:t};return h[o]=n,i(o),o++},e.clearImmediate=f}function f(e){delete h[e]}function c(e){if(u)setTimeout(c,0,e);else{var t=h[e];if(t){u=!0;try{!function(e){var t=e.callback,r=e.args;switch(r.length){case 0:t();break;case 1:t(r[0]);break;case 2:t(r[0],r[1]);break;case 3:t(r[0],r[1],r[2]);break;default:t.apply(n,r)}}(t)}finally{f(e),u=!1}}}}function d(e){e.source===r&&"string"==typeof e.data&&0===e.data.indexOf(a)&&c(+e.data.slice(a.length))}}("undefined"==typeof self?void 0===e?this:e:self)}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}]},{},[10])(10)});

;/* ===== analyzer.js ===== */
/* ============================================================
   Chef Sistem — motor de análise por AST
   Lê o código como árvore sintática (acorn), não como texto.
   Uso:
     const r = ChefSistem.analyze(codigo);          // JS ou HTML com <script>
     r.findings  -> lista de falhas (severidade, linha, correção)
     r.summary   -> nota, totais por severidade e categoria
   Adicionar regra nova:
     ChefSistem.addRule({ id, title, category, severity, visitors: {...} })
   Ignorar uma linha:  // chef-ignore   (ou // chef-ignore-next-line na linha de cima)
   ============================================================ */
(function (root, factory) {
  var nodeAcorn = null;
  if (typeof module === 'object' && module.exports) {
    try { nodeAcorn = require('acorn'); } catch (e) { try { nodeAcorn = require('./acorn.js'); } catch (e2) { /* segue sem acorn */ } }
    module.exports = factory(root, nodeAcorn);
  } else {
    root.ChefSistem = factory(root, null);
  }
})(typeof self !== 'undefined' ? self : this, function (root, nodeAcorn) {
  'use strict';

  /* ---------- metadados ---------- */
  var SEVERITY = {
    critica: { label: 'Crítica', weight: 20, order: 0 },
    alta:    { label: 'Alta',    weight: 10, order: 1 },
    media:   { label: 'Média',   weight: 4,  order: 2 },
    baixa:   { label: 'Baixa',   weight: 1,  order: 3 }
  };
  var CATEGORY = {
    seguranca: 'Segurança',
    bug: 'Bug',
    'boas-praticas': 'Boas práticas',
    desempenho: 'Desempenho'
  };

  // [CWE, categoria OWASP Top 10 2021]
  var META = {
    'SEC-EVAL': ['CWE-95', 'A03:2021 Injeção'], 'SEC-XSS': ['CWE-79', 'A03:2021 Injeção'],
    'SEC-SQLI': ['CWE-89', 'A03:2021 Injeção'], 'SEC-CMD': ['CWE-78', 'A03:2021 Injeção'],
    'SEC-SECRET': ['CWE-798', 'A07:2021 Falhas de identificação e autenticação'],
    'SEC-JWT': ['CWE-798', 'A07:2021 Falhas de identificação e autenticação'],
    'SEC-RANDOM': ['CWE-338', 'A02:2021 Falhas criptográficas'], 'SEC-WEAKHASH': ['CWE-328', 'A02:2021 Falhas criptográficas'],
    'SEC-STORAGE': ['CWE-922', 'A02:2021 Falhas criptográficas'], 'SEC-TLS': ['CWE-295', 'A02:2021 Falhas criptográficas'],
    'SEC-HTTP': ['CWE-319', 'A02:2021 Falhas criptográficas'], 'SEC-CORS': ['CWE-942', 'A05:2021 Configuração incorreta de segurança'],
    'SEC-COOKIE': ['CWE-614', 'A05:2021 Configuração incorreta de segurança'],
    'BUG-EMPTY-CATCH': ['CWE-390', 'A09:2021 Falhas de registro e monitoramento'], 'BUG-PROMISE': ['CWE-755', '']
  };

  /* ---------- helpers de AST ---------- */
  var isStr = function (n) { return !!n && n.type === 'Literal' && typeof n.value === 'string'; };

  function propName(m) {
    if (!m || m.type !== 'MemberExpression') return null;
    if (!m.computed && m.property.type === 'Identifier') return m.property.name;
    if (isStr(m.property)) return m.property.value;
    return null;
  }
  function dotted(n) {
    if (!n) return '';
    if (n.type === 'Identifier') return n.name;
    if (n.type === 'ThisExpression') return 'this';
    if (n.type === 'MemberExpression') {
      var o = dotted(n.object), p = propName(n);
      return o && p ? o + '.' + p : (p || '');
    }
    return '';
  }
  function keyName(prop) {
    if (!prop || !prop.key) return null;
    if (!prop.computed && prop.key.type === 'Identifier') return prop.key.name;
    if (isStr(prop.key)) return prop.key.value;
    return null;
  }
  // quebra concatenações e template strings em partes {s: texto fixo} ou {d: nó dinâmico}
  function flatten(node, out) {
    if (node.type === 'TemplateLiteral') {
      node.quasis.forEach(function (q, i) {
        out.push({ s: q.value.cooked == null ? '' : q.value.cooked });
        if (node.expressions[i]) out.push({ d: node.expressions[i] });
      });
    } else if (node.type === 'BinaryExpression' && node.operator === '+') {
      flatten(node.left, out); flatten(node.right, out);
    } else if (node.type === 'Literal' && (typeof node.value === 'string' || typeof node.value === 'number')) {
      out.push({ s: String(node.value) });
    } else {
      out.push({ d: node });
    }
    return out;
  }
  function isStatic(node) {
    return !!node && flatten(node, []).every(function (p) { return 's' in p; });
  }
  function staticText(node) {
    return flatten(node, []).map(function (p) { return 's' in p ? p.s : ''; }).join('');
  }
  function toEnv(name) {
    return String(name).replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/[^A-Za-z0-9]+/g, '_').toUpperCase();
  }
  function maskSecret(s) { return s.slice(0, 2) + '***'; }
  function isFn(n) {
    return n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression';
  }
  function patternNames(p, out) {
    if (!p) return out;
    if (p.type === 'Identifier') out.push(p);
    else if (p.type === 'ObjectPattern') p.properties.forEach(function (x) { patternNames(x.value || x.argument, out); });
    else if (p.type === 'ArrayPattern') p.elements.forEach(function (x) { patternNames(x, out); });
    else if (p.type === 'AssignmentPattern') patternNames(p.left, out);
    else if (p.type === 'RestElement') patternNames(p.argument, out);
    return out;
  }
  // procura o nome mais próximo (variável, propriedade, função) que contém o nó
  function contextNames(anc) {
    var names = [];
    for (var i = anc.length - 1; i >= 0 && names.length < 3; i--) {
      var a = anc[i];
      if (a.type === 'VariableDeclarator' && a.id.type === 'Identifier') names.push(a.id.name);
      else if (a.type === 'AssignmentExpression') names.push(dotted(a.left));
      else if (a.type === 'Property' || a.type === 'PropertyDefinition') names.push(keyName(a) || '');
      else if (a.type === 'FunctionDeclaration' && a.id) names.push(a.id.name);
      else if (a.type === 'MethodDefinition') names.push(keyName(a) || '');
    }
    return names.join(' ');
  }

  /* ============================================================
     REGRAS
     visitors[Tipo](node, ancestors, c)
       c.report(node, { message, why, fix:{text, after}, severity?, redact? })
       c.text(node)  c.swap(node, novoTexto)  c.state
     done(c) roda uma vez ao final (análises que precisam do arquivo inteiro)
     ============================================================ */
  var RULES = [];

  /* ---------- SEGURANÇA ---------- */

  RULES.push({
    id: 'SEC-EVAL', category: 'seguranca', severity: 'critica',
    title: 'Execução dinâmica de código',
    visitors: {
      CallExpression: function (n, anc, c) {
        var cal = n.callee;
        if (cal.type === 'Identifier' && cal.name === 'eval') {
          c.report(n, {
            message: 'Uso de eval(): executa texto como se fosse código.',
            why: 'Se qualquer parte dessa string vier do usuário, de uma URL ou de uma API, o atacante executa código dentro da sua aplicação.',
            fix: {
              text: 'Para ler dados use JSON.parse(). Para escolher uma ação, use um objeto de funções ou um switch em vez de montar código em texto.',
              after: n.arguments[0] ? c.swap(n, 'JSON.parse(' + c.text(n.arguments[0]) + ')') : null
            }
          });
        }
        var name = dotted(cal);
        if (/^(window\.|globalThis\.)?(setTimeout|setInterval)$/.test(name) && n.arguments[0] &&
            (isStr(n.arguments[0]) || n.arguments[0].type === 'TemplateLiteral' || n.arguments[0].type === 'BinaryExpression')) {
          c.report(n, {
            severity: 'media',
            message: name.replace(/^(window|globalThis)\./, '') + '() recebendo texto em vez de função.',
            why: 'Quando recebe uma string, o navegador a executa como eval().',
            fix: { text: 'Passe uma função.', after: name.replace(/^(window|globalThis)\./, '') + '(() => { /* seu código */ }, tempo);' }
          });
        }
      },
      NewExpression: function (n, anc, c) {
        if (n.callee.type === 'Identifier' && n.callee.name === 'Function') {
          c.report(n, {
            severity: 'alta',
            message: 'new Function() cria código a partir de texto.',
            why: 'Tem o mesmo risco do eval(): a string vira código executável.',
            fix: { text: 'Declare uma função normal e passe os valores por parâmetro.', after: 'const minhaFuncao = (a, b) => a + b;' }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'SEC-XSS', category: 'seguranca', severity: 'alta',
    title: 'Injeção de HTML (XSS)',
    visitors: {
      AssignmentExpression: function (n, anc, c) {
        var p = propName(n.left);
        if ((p === 'innerHTML' || p === 'outerHTML') && (n.operator === '=' || n.operator === '+=') && !isStatic(n.right)) {
          var target = c.text(n.left.object);
          c.report(n, {
            message: p + ' recebe um valor dinâmico sem tratamento.',
            why: 'Se o valor contiver <script> ou um atributo como onerror=, ele roda no navegador de quem abrir a página (roubo de sessão, redirecionamento, etc.).',
            fix: {
              text: 'Use textContent quando for só texto. Se precisar mesmo de HTML, passe antes por uma biblioteca de sanitização como DOMPurify.',
              after: c.swap(n, target + '.textContent = ' + c.text(n.right))
            }
          });
        }
      },
      CallExpression: function (n, anc, c) {
        var name = dotted(n.callee);
        if (/(^|\.)(document\.)?write(ln)?$/.test(name) && /document/.test(name) && n.arguments[0] && !isStatic(n.arguments[0])) {
          c.report(n, {
            message: 'document.write() com valor dinâmico.',
            why: 'Escreve HTML cru na página: abre brecha para XSS e ainda bloqueia o carregamento.',
            fix: { text: 'Crie o elemento com createElement e defina textContent.', after: "const el = document.createElement('p');\nel.textContent = valor;\ndocument.body.appendChild(el);" }
          });
        }
        if (propName(n.callee) === 'insertAdjacentHTML' && n.arguments[1] && !isStatic(n.arguments[1])) {
          c.report(n, {
            message: 'insertAdjacentHTML() com valor dinâmico.',
            why: 'Mesmo risco do innerHTML: o texto é interpretado como HTML.',
            fix: { text: 'Use insertAdjacentText ou sanitize o conteúdo antes.', after: c.swap(n, c.text(n.callee).replace('insertAdjacentHTML', 'insertAdjacentText') + '(' + c.text(n.arguments[0]) + ', ' + c.text(n.arguments[1]) + ')') }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'SEC-SQLI', category: 'seguranca', severity: 'critica',
    title: 'Injeção de SQL',
    visitors: (function () {
      function check(n, anc, c) {
        var parent = anc[anc.length - 1];
        if (parent && parent.type === 'TaggedTemplateExpression') return;
        if (parent && parent.type === 'BinaryExpression' && parent.operator === '+') return; // só o nó mais externo
        var parts = flatten(n, []);
        var dyn = parts.filter(function (p) { return 'd' in p; });
        if (!dyn.length) return;
        var joined = parts.map(function (p) { return 's' in p ? p.s : '?'; }).join('');
        if (!/^\s*(select\b[\s\S]+?\bfrom\b|insert\s+into\b|update\b[\s\S]+?\bset\b|delete\s+from\b)/i.test(joined)) return;
        var sql = joined.replace(/'\?'/g, '?').replace(/"\?"/g, '?');
        c.report(n, {
          message: 'Consulta SQL montada juntando texto com variáveis.',
          why: 'Quem controla essas variáveis controla a consulta. Um valor como  \' OR 1=1 --  pode expor ou apagar o banco inteiro.',
          fix: {
            text: 'Use consulta parametrizada: o SQL fica fixo e os valores vão separados, nunca interpretados como código.',
            after: 'db.query(' + JSON.stringify(sql) + ', [' + dyn.map(function (p) { return c.text(p.d); }).join(', ') + ']);'
          }
        });
      }
      return { TemplateLiteral: check, BinaryExpression: function (n, anc, c) { if (n.operator === '+') check(n, anc, c); } };
    })()
  });

  var SECRET_NAME = /(pass(word|wd)?|senha|secret|segredo|token|api[_-]?key|apikey|private[_-]?key|access[_-]?key|credential)/i;
  var SECRET_SKIP_NAME = /(type|label|placeholder|field|input|name|text|msg|message|title|regex|pattern|url|path|header|error|erro)$/i;
  var SECRET_SKIP_VALUE = /^(bearer|basic|password|text|hidden|none|true|false|null|undefined|example|exemplo|test|teste|your[_-].*|seu[_-].*|change.?me|x+|\*+|<.*>)$/i;
  var KNOWN_SECRETS = [
    [/^AKIA[0-9A-Z]{16}$/, 'chave de acesso da AWS'],
    [/^gh[pousr]_[A-Za-z0-9]{30,}$/, 'token do GitHub'],
    [/^sk-[A-Za-z0-9_-]{20,}$/, 'chave de API (padrão sk-)'],
    [/^xox[baprs]-[A-Za-z0-9-]{10,}$/, 'token do Slack'],
    [/^AIza[0-9A-Za-z_-]{35}$/, 'chave de API do Google'],
    [/^eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/, 'token JWT']
  ];

  RULES.push({
    id: 'SEC-SECRET', category: 'seguranca', severity: 'critica',
    title: 'Segredo escrito no código',
    state: { seen: {} },
    visitors: (function () {
      function test(name, valueNode, node, c, afterFn) {
        if (!name || !isStr(valueNode)) return;
        var v = valueNode.value;
        if (!SECRET_NAME.test(name) || SECRET_SKIP_NAME.test(name)) return;
        if (v.length < 6 || /\s/.test(v) || SECRET_SKIP_VALUE.test(v)) return;
        c.state.seen[valueNode.start] = true;
        c.report(node, {
          message: "O valor de '" + name + "' está escrito direto no código.",
          why: 'Quem tiver acesso ao código (repositório, DevTools, arquivo enviado) enxerga a credencial. Se já foi publicada, considere-a vazada.',
          fix: { text: 'Mova para variável de ambiente (.env), coloque o .env no .gitignore e gere uma credencial nova, pois a atual já ficou exposta.', after: afterFn(name) },
          redact: [v]
        });
      }
      return {
        VariableDeclarator: function (n, anc, c) {
          if (n.id.type === 'Identifier') test(n.id.name, n.init, n, c, function (nm) { return 'const ' + nm + ' = process.env.' + toEnv(nm) + ';'; });
        },
        Property: function (n, anc, c) {
          test(keyName(n), n.value, n, c, function (nm) { return nm + ': process.env.' + toEnv(nm) + ','; });
        },
        AssignmentExpression: function (n, anc, c) {
          if (n.operator === '=') test(dotted(n.left).split('.').pop(), n.right, n, c, function (nm) { return dotted(n.left) + ' = process.env.' + toEnv(nm) + ';'; });
        },
        Literal: function (n, anc, c) {
          if (!isStr(n) || c.state.seen[n.start]) return;
          for (var i = 0; i < KNOWN_SECRETS.length; i++) {
            if (KNOWN_SECRETS[i][0].test(n.value)) {
              c.report(n, {
                message: 'Texto com formato de ' + KNOWN_SECRETS[i][1] + '.',
                why: 'Credenciais nesse formato dão acesso a serviços reais e são varridas por robôs assim que aparecem em repositórios.',
                fix: { text: 'Revogue essa credencial agora, gere outra e leia-a de uma variável de ambiente.', after: 'process.env.NOME_DA_CHAVE' },
                redact: [n.value]
              });
              return;
            }
          }
        }
      };
    })()
  });

  RULES.push({
    id: 'SEC-JWT', category: 'seguranca', severity: 'critica',
    title: 'Segredo do JWT fixo',
    visitors: {
      CallExpression: function (n, anc, c) {
        var cal = n.callee, p = propName(cal);
        if ((p === 'sign' || p === 'verify') && /jwt|jsonwebtoken/i.test(dotted(cal.object)) && isStr(n.arguments[1]) && n.arguments[1].value) {
          c.report(n, {
            message: 'Chave de assinatura do JWT escrita no código.',
            why: 'Com a chave, qualquer pessoa consegue forjar tokens válidos e se passar por outro usuário.',
            fix: {
              text: 'Leia a chave de uma variável de ambiente (longa e aleatória) e defina expiração curta no token.',
              after: dotted(cal) + '(payload, process.env.JWT_SECRET, { expiresIn: \'15m\' });'
            },
            redact: [n.arguments[1].value]
          });
        }
      }
    }
  });

  RULES.push({
    id: 'SEC-RANDOM', category: 'seguranca', severity: 'alta',
    title: 'Aleatoriedade fraca em item sensível',
    visitors: {
      CallExpression: function (n, anc, c) {
        if (dotted(n.callee) !== 'Math.random') return;
        if (!/(token|senha|password|secret|session|sess[aã]o|otp|csrf|nonce|salt|api.?key|chave|reset|verif)/i.test(contextNames(anc))) return;
        c.report(n, {
          message: 'Math.random() usado para gerar algo sensível.',
          why: 'Math.random() é previsível. Um atacante pode deduzir os próximos valores e adivinhar tokens ou códigos.',
          fix: {
            text: 'Use o gerador criptográfico do navegador ou do Node.',
            after: "// navegador\nconst bytes = crypto.getRandomValues(new Uint8Array(32));\n// Node\nconst token = require('crypto').randomBytes(32).toString('hex');"
          }
        });
      }
    }
  });

  RULES.push({
    id: 'SEC-WEAKHASH', category: 'seguranca', severity: 'media',
    title: 'Hash fraco (MD5 / SHA-1)',
    visitors: {
      CallExpression: function (n, anc, c) {
        var p = propName(n.callee);
        var weak = p === 'createHash' && isStr(n.arguments[0]) && /^(md5|sha-?1)$/i.test(n.arguments[0].value);
        var lib = /^(MD5|SHA1)$/.test(p || '') && /crypto/i.test(dotted(n.callee.object));
        if (!weak && !lib) return;
        var forPass = /pass|senha/i.test(contextNames(anc) + ' ' + c.text(n));
        c.report(n, {
          severity: forPass ? 'alta' : 'media',
          message: 'Algoritmo de hash considerado quebrado.',
          why: 'MD5 e SHA-1 têm colisões conhecidas e são calculados rápido demais: senhas protegidas com eles caem em segundos.',
          fix: {
            text: 'Para senhas use bcrypt ou argon2. Para integridade de arquivos use SHA-256.',
            after: weak ? c.swap(n, c.text(n).replace(/(['"])(md5|sha-?1)\1/i, "'sha256'")) : "await bcrypt.hash(senha, 12);"
          }
        });
      }
    }
  });

  RULES.push({
    id: 'SEC-CORS', category: 'seguranca', severity: 'media',
    title: 'CORS aberto para qualquer origem',
    visitors: {
      Property: function (n, anc, c) {
        var k = (keyName(n) || '').toLowerCase();
        var inCors = anc.some(function (a) { return a.type === 'CallExpression' && /(^|\.)cors$/.test(dotted(a.callee)); });
        if (isStr(n.value) && n.value.value === '*' && (k === 'access-control-allow-origin' || (k === 'origin' && inCors))) {
          c.report(n, {
            message: 'Origem liberada com "*".',
            why: 'Qualquer site pode chamar sua API pelo navegador do visitante. Com cookies ou dados privados, isso vira vazamento.',
            fix: { text: 'Liste apenas os domínios que precisam acessar a API.', after: "origin: ['https://seusite.com.br']" }
          });
        }
      },
      CallExpression: function (n, anc, c) {
        var nm = dotted(n.callee);
        if (/(^|\.)cors$/.test(nm) && n.arguments.length === 0) {
          c.report(n, {
            message: 'cors() sem opções libera qualquer origem.',
            why: 'O padrão da biblioteca aceita requisições de todos os sites.',
            fix: { text: 'Defina as origens permitidas.', after: "app.use(cors({ origin: ['https://seusite.com.br'], credentials: true }));" }
          });
        }
        var p = propName(n.callee);
        if ((p === 'setHeader' || p === 'header' || p === 'set') && isStr(n.arguments[0]) &&
            n.arguments[0].value.toLowerCase() === 'access-control-allow-origin' && isStr(n.arguments[1]) && n.arguments[1].value === '*') {
          c.report(n, {
            message: 'Cabeçalho Access-Control-Allow-Origin definido como "*".',
            why: 'Qualquer site pode ler as respostas da sua API pelo navegador do visitante.',
            fix: { text: 'Responda com a origem específica permitida.', after: c.swap(n, c.text(n).replace(/(['"])\*\1/, "'https://seusite.com.br'")) }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'SEC-CMD', category: 'seguranca', severity: 'critica',
    title: 'Injeção de comando',
    visitors: {
      CallExpression: function (n, anc, c) {
        var cal = n.callee;
        var isExec = (cal.type === 'Identifier' && /^(exec|execSync)$/.test(cal.name)) ||
          (/^(exec|execSync)$/.test(propName(cal) || '') && /child_?process|^cp$/i.test(dotted(cal.object)));
        if (!isExec || !n.arguments[0] || isStatic(n.arguments[0])) return;
        if (n.arguments[0].type !== 'TemplateLiteral' && n.arguments[0].type !== 'BinaryExpression') return;
        c.report(n, {
          message: 'Comando de sistema montado com variáveis.',
          why: 'Um valor como  ; rm -rf /  vira parte do comando e é executado no servidor.',
          fix: { text: 'Use execFile/spawn passando os argumentos em lista, sem passar por um shell.', after: "execFile('comando', [argumento1, argumento2], callback);" }
        });
      }
    }
  });

  RULES.push({
    id: 'SEC-STORAGE', category: 'seguranca', severity: 'media',
    title: 'Credencial no localStorage',
    visitors: {
      CallExpression: function (n, anc, c) {
        if (!/^(localStorage|sessionStorage)\.setItem$/.test(dotted(n.callee))) return;
        if (isStr(n.arguments[0]) && /token|jwt|senha|password|secret/i.test(n.arguments[0].value)) {
          c.report(n, {
            message: 'Token ou senha guardado em ' + dotted(n.callee).split('.')[0] + '.',
            why: 'Qualquer script que rode na página (inclusive um XSS) consegue ler esse valor.',
            fix: { text: 'Prefira cookie HttpOnly + Secure + SameSite definido pelo servidor.', after: "res.cookie('sessao', token, { httpOnly: true, secure: true, sameSite: 'strict' });" }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'SEC-COOKIE', category: 'seguranca', severity: 'media',
    title: 'Cookie sem proteção',
    visitors: {
      AssignmentExpression: function (n, anc, c) {
        if (dotted(n.left) !== 'document.cookie' || !isStatic(n.right)) return;
        var t = staticText(n.right);
        if (!/secure/i.test(t) || !/samesite/i.test(t)) {
          c.report(n, {
            message: 'Cookie criado sem Secure e/ou SameSite.',
            why: 'Sem Secure ele trafega em conexões não criptografadas; sem SameSite fica exposto a CSRF.',
            fix: { text: 'Acrescente os atributos.', after: c.swap(n, 'document.cookie = ' + JSON.stringify(t.replace(/;?\s*$/, '') + '; Secure; SameSite=Strict')) }
          });
        }
      },
      CallExpression: function (n, anc, c) {
        if (propName(n.callee) !== 'cookie' || !/^(res|response|reply)$/i.test(dotted(n.callee.object)) || n.arguments.length < 2) return;
        var opt = n.arguments[2];
        if (opt && opt.type !== 'ObjectExpression') return;
        var keys = opt ? opt.properties.map(function (p) { return p.type === 'SpreadElement' ? '...' : keyName(p); }) : [];
        if (keys.indexOf('...') !== -1) return;
        if (keys.indexOf('httpOnly') === -1) {
          c.report(n, {
            message: 'res.cookie() sem httpOnly.',
            why: 'Sem httpOnly, JavaScript da página consegue ler o cookie, o que facilita o roubo de sessão via XSS.',
            fix: { text: 'Defina httpOnly, secure e sameSite.', after: 'res.cookie(' + c.text(n.arguments[0]) + ', ' + c.text(n.arguments[1]) + ", { httpOnly: true, secure: true, sameSite: 'strict' });" }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'SEC-TLS', category: 'seguranca', severity: 'alta',
    title: 'Verificação de certificado desligada',
    visitors: {
      Property: function (n, anc, c) {
        if (keyName(n) === 'rejectUnauthorized' && n.value.type === 'Literal' && n.value.value === false) {
          c.report(n, {
            message: 'rejectUnauthorized: false desativa a checagem do certificado TLS.',
            why: 'A conexão continua "segura" na aparência, mas qualquer intermediário pode se passar pelo servidor (ataque man-in-the-middle).',
            fix: { text: 'Remova a opção e instale o certificado correto (ou adicione a CA em "ca").', after: 'rejectUnauthorized: true' }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'SEC-HTTP', category: 'seguranca', severity: 'baixa',
    title: 'Endereço sem HTTPS',
    visitors: {
      Literal: function (n, anc, c) {
        if (isStr(n) && /^http:\/\//i.test(n.value) && !/^http:\/\/(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(n.value) && !/w3\.org|xmlns/i.test(n.value)) {
          c.report(n, {
            message: 'URL usando http:// (sem criptografia).',
            why: 'Os dados trafegam em texto puro e podem ser lidos ou alterados no caminho.',
            fix: { text: 'Use https://.', after: c.swap(n, JSON.stringify(n.value.replace(/^http:/i, 'https:'))) }
          });
        }
      }
    }
  });

  /* ---------- BUGS ---------- */

  RULES.push({
    id: 'BUG-EQ', category: 'bug', severity: 'baixa',
    title: 'Comparação frouxa (== / !=)',
    visitors: {
      BinaryExpression: function (n, anc, c) {
        if (n.operator !== '==' && n.operator !== '!=') return;
        var isNull = function (x) { return x.type === 'Literal' && x.value === null && !x.regex; };
        if (isNull(n.left) || isNull(n.right)) return; // x == null é um idioma aceito
        var strict = n.operator + '=';
        c.report(n, {
          message: 'Operador ' + n.operator + ' converte os tipos antes de comparar.',
          why: "Com == , 0 == '' e '1' == 1 dão verdadeiro. Isso gera condições que passam quando não deveriam.",
          fix: { text: 'Use ' + strict + ' para comparar valor e tipo.', after: c.swap(n, c.text(n.left) + ' ' + strict + ' ' + c.text(n.right)) }
        });
      }
    }
  });

  RULES.push({
    id: 'BUG-NAN', category: 'bug', severity: 'media',
    title: 'Comparação com NaN',
    visitors: {
      BinaryExpression: function (n, anc, c) {
        if (!/^[!=]==?$/.test(n.operator)) return;
        var isNaNId = function (x) { return x.type === 'Identifier' && x.name === 'NaN'; };
        if (!isNaNId(n.left) && !isNaNId(n.right)) return;
        var other = isNaNId(n.left) ? n.right : n.left;
        var neg = n.operator[0] === '!';
        c.report(n, {
          message: 'NaN nunca é igual a nada, nem a ele mesmo.',
          why: 'A comparação sempre dá falso (ou sempre verdadeiro com !=), então o teste nunca funciona.',
          fix: { text: 'Use Number.isNaN().', after: c.swap(n, (neg ? '!' : '') + 'Number.isNaN(' + c.text(other) + ')') }
        });
      }
    }
  });

  RULES.push({
    id: 'BUG-ASSIGN-COND', category: 'bug', severity: 'media',
    title: 'Atribuição dentro de condição',
    visitors: (function () {
      function check(n, anc, c) {
        var t = n.test;
        if (t && t.type === 'AssignmentExpression' && t.operator === '=') {
          c.report(t, {
            message: 'Atribuição (=) dentro da condição.',
            why: 'Provavelmente era uma comparação. A condição passa a valer o valor atribuído, e a variável é sobrescrita.',
            fix: { text: 'Para comparar use ===. Se a atribuição for proposital, faça-a numa linha separada.', after: c.swap(t, c.text(t.left) + ' === ' + c.text(t.right)) }
          });
        }
      }
      return { IfStatement: check, WhileStatement: check, DoWhileStatement: check };
    })()
  });

  RULES.push({
    id: 'BUG-EMPTY-CATCH', category: 'bug', severity: 'media',
    title: 'Erro engolido (catch vazio)',
    visitors: {
      CatchClause: function (n, anc, c) {
        if (n.body.body.length === 0) {
          c.report(n, {
            message: 'O bloco catch está vazio.',
            why: 'O erro acontece e ninguém fica sabendo: a falha some e o problema aparece depois, em outro lugar, sem pista.',
            fix: { text: 'Registre o erro e trate ou repasse.', after: 'catch (err) {\n  console.error("Falha ao executar a operação:", err);\n  // trate o erro ou lance novamente: throw err;\n}' }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'BUG-UNREACHABLE', category: 'bug', severity: 'media',
    title: 'Código inalcançável',
    visitors: (function () {
      function scan(list, c) {
        for (var i = 0; i < list.length - 1; i++) {
          var t = list[i].type;
          if (t === 'ReturnStatement' || t === 'ThrowStatement' || t === 'BreakStatement' || t === 'ContinueStatement') {
            for (var j = i + 1; j < list.length; j++) {
              if (list[j].type === 'FunctionDeclaration') continue; // declarações são "içadas"
              c.report(list[j], {
                message: 'Este código vem depois de ' + t.replace('Statement', '').toLowerCase() + ' e nunca executa.',
                why: 'A linha é ignorada em toda execução. Costuma indicar lógica fora de lugar.',
                fix: { text: 'Mova o trecho para antes do ' + t.replace('Statement', '').toLowerCase() + ' ou remova-o.' }
              });
              return;
            }
          }
        }
      }
      return {
        Program: function (n, anc, c) { scan(n.body, c); },
        BlockStatement: function (n, anc, c) { scan(n.body, c); },
        SwitchCase: function (n, anc, c) { scan(n.consequent, c); }
      };
    })()
  });

  RULES.push({
    id: 'BUG-DUP-KEY', category: 'bug', severity: 'media',
    title: 'Chave repetida no objeto',
    visitors: {
      ObjectExpression: function (n, anc, c) {
        var seen = {};
        n.properties.forEach(function (p) {
          if (p.type !== 'Property' || p.computed || p.kind !== 'init') return;
          var k = keyName(p);
          if (k == null) return;
          if (seen[k]) {
            c.report(p, {
              message: "A chave '" + k + "' aparece mais de uma vez.",
              why: 'A última sobrescreve a anterior em silêncio, então um dos valores é perdido.',
              fix: { text: 'Remova a duplicada ou renomeie uma das chaves.' }
            });
          }
          seen[k] = true;
        });
      }
    }
  });

  RULES.push({
    id: 'BUG-SELF-ASSIGN', category: 'bug', severity: 'baixa',
    title: 'Atribuição a si mesmo',
    visitors: {
      AssignmentExpression: function (n, anc, c) {
        if (n.operator === '=' && (n.left.type === 'Identifier' || n.left.type === 'MemberExpression') && c.text(n.left) === c.text(n.right)) {
          c.report(n, {
            message: "'" + c.text(n.left) + "' recebe o próprio valor.",
            why: 'A linha não faz nada. Geralmente é um erro de digitação (faltou o nome da outra variável).',
            fix: { text: 'Corrija o lado direito ou remova a linha.' }
          });
        }
      }
    }
  });

  RULES.push({
    id: 'BUG-PROMISE', category: 'bug', severity: 'media',
    title: 'Promise sem tratamento de erro',
    visitors: {
      CallExpression: function (n, anc, c) {
        var parent = anc[anc.length - 1];
        if (!parent || parent.type !== 'ExpressionStatement') return;
        var names = [], cur = n, handled = false;
        while (cur && cur.type === 'CallExpression' && cur.callee.type === 'MemberExpression') {
          var p = propName(cur.callee);
          names.push(p);
          if (p === 'then' && cur.arguments.length >= 2) handled = true;
          cur = cur.callee.object;
        }
        if (names.indexOf('then') === -1 || names.indexOf('catch') !== -1 || handled) return;
        c.report(n, {
          message: 'Cadeia de .then() sem .catch().',
          why: 'Se a requisição falhar, o erro vira "unhandled rejection": a tela não avisa o usuário e o log fica sem contexto.',
          fix: { text: 'Feche a cadeia com .catch() (ou use async/await com try/catch).', after: c.text(n) + '\n  .catch((err) => console.error("Falha:", err));' }
        });
      }
    }
  });

  RULES.push({
    id: 'BUG-UNUSED', category: 'bug', severity: 'baixa',
    title: 'Variável declarada e nunca usada',
    state: { count: {}, decls: [] },
    visitors: {
      Identifier: function (n, anc, c) {
        var p = anc[anc.length - 1];
        if (p) {
          if (p.type === 'MemberExpression' && p.property === n && !p.computed) return;
          if (p.type === 'Property' && p.key === n && !p.computed && !p.shorthand) return;
          if ((p.type === 'MethodDefinition' || p.type === 'PropertyDefinition') && p.key === n && !p.computed) return;
          if ((p.type === 'LabeledStatement' || p.type === 'BreakStatement' || p.type === 'ContinueStatement') && p.label === n) return;
        }
        c.state.count[n.name] = (c.state.count[n.name] || 0) + 1;
      },
      VariableDeclarator: function (n, anc, c) {
        if (n.id.type !== 'Identifier' || n.id.name[0] === '_') return;
        var insideFn = anc.some(isFn);
        if (insideFn) c.state.decls.push(n);
      }
    },
    done: function (c) {
      var totalDecl = {};
      c.state.decls.forEach(function (d) { totalDecl[d.id.name] = (totalDecl[d.id.name] || 0) + 1; });
      c.state.decls.forEach(function (d) {
        var nm = d.id.name;
        if ((c.state.count[nm] || 0) <= totalDecl[nm]) {
          c.report(d, {
            message: "'" + nm + "' é declarada mas nunca usada.",
            why: 'Código morto confunde quem lê e pode esconder um erro (você queria usar essa variável em algum lugar?).',
            fix: { text: 'Use a variável ou remova a declaração.' }
          });
        }
      });
    }
  });

  /* ---------- BOAS PRÁTICAS ---------- */

  RULES.push({
    id: 'BP-VAR', category: 'boas-praticas', severity: 'baixa',
    title: "Uso de 'var'",
    visitors: {
      VariableDeclaration: function (n, anc, c) {
        if (n.kind !== 'var') return;
        c.report(n, {
          message: "'var' ignora o escopo de bloco e permite redeclarar.",
          why: 'A variável "vaza" de if/for e pode ser usada antes de existir (valor undefined), fonte clássica de bugs.',
          fix: { text: "Use const (padrão) ou let se o valor for reatribuído.", after: c.swap(n, c.text(n).replace(/^var\b/, 'const')) }
        });
      }
    }
  });

  RULES.push({
    id: 'BP-DEBUGGER', category: 'boas-praticas', severity: 'baixa',
    title: 'debugger esquecido',
    visitors: {
      DebuggerStatement: function (n, anc, c) {
        c.report(n, {
          message: 'Instrução debugger no código.',
          why: 'Em produção trava a execução para quem abrir o DevTools.',
          fix: { text: 'Remova antes de publicar.' }
        });
      }
    }
  });

  RULES.push({
    id: 'BP-CONSOLE', category: 'boas-praticas', severity: 'baixa',
    title: 'console.log esquecido',
    state: { items: [] },
    visitors: {
      CallExpression: function (n, anc, c) {
        if (/^console\.(log|debug|info)$/.test(dotted(n.callee))) c.state.items.push(n);
      }
    },
    done: function (c) {
      var it = c.state.items;
      if (!it.length) return;
      c.report(it[0], {
        message: it.length === 1 ? 'console.log no código.' : it.length + ' chamadas de console.log/debug/info (primeira exibida aqui).',
        why: 'Em produção expõe dados internos no console de qualquer visitante e polui os logs.',
        fix: { text: 'Remova ou troque por um logger com níveis (que você desliga em produção).' }
      });
    }
  });

  /* ---------- DESEMPENHO ---------- */

  RULES.push({
    id: 'PERF-AWAIT-LOOP', category: 'desempenho', severity: 'baixa',
    title: 'await dentro de loop',
    visitors: {
      AwaitExpression: function (n, anc, c) {
        for (var i = anc.length - 1; i >= 0; i--) {
          var a = anc[i];
          if (isFn(a)) return;
          if (a.type === 'ForOfStatement' && a.await) return;
          if (/^(For|ForIn|ForOf|While|DoWhile)Statement$/.test(a.type)) {
            c.report(n, {
              message: 'Cada iteração espera a anterior terminar.',
              why: 'Se as operações não dependem umas das outras, o tempo total vira a soma de todas em vez da mais lenta.',
              fix: { text: 'Dispare todas juntas e aguarde com Promise.all (se a ordem for obrigatória, ignore este aviso).', after: 'const resultados = await Promise.all(itens.map((item) => funcaoAsync(item)));' }
            });
            return;
          }
        }
      }
    }
  });

  /* ============================================================
     MOTOR
     ============================================================ */
  var SYNTAX_PT = [
    [/^Unterminated string constant/, 'Texto entre aspas não foi fechado.'],
    [/^Unterminated template/, 'Template string não foi fechada (falta a crase `).'],
    [/^Unterminated comment/, 'Comentário /* ... */ não foi fechado.'],
    [/^Unterminated regular expression/, 'Expressão regular não foi fechada.'],
    [/^Identifier '(.+)' has already been declared/, function (m) { return "O nome '" + m[1] + "' já foi declarado neste escopo."; }],
    [/^Unexpected character '(.+)'/, function (m) { return "Caractere inesperado '" + m[1] + "'."; }],
    [/^Unexpected token/, 'Token inesperado: provável parêntese, chave, vírgula ou ponto e vírgula faltando/sobrando.'],
    [/^Unexpected reserved word/, 'Palavra reservada usada no lugar errado.'],
    [/^The keyword '(.+)' is reserved/, function (m) { return "'" + m[1] + "' é palavra reservada e não pode ser usada como nome."; }],
    [/^Assigning to rvalue/, 'Atribuição para algo que não é uma variável.'],
    [/^'return' outside of function/, "'return' fora de uma função."],
    [/^Invalid regular expression/, 'Expressão regular inválida.']
  ];
  function translateSyntax(msg) {
    var clean = msg.replace(/\s*\(\d+:\d+\)\s*$/, '');
    for (var i = 0; i < SYNTAX_PT.length; i++) {
      var m = clean.match(SYNTAX_PT[i][0]);
      if (m) return typeof SYNTAX_PT[i][1] === 'function' ? SYNTAX_PT[i][1](m) : SYNTAX_PT[i][1];
    }
    return 'Erro de sintaxe: ' + clean;
  }

  function getAcorn() { return nodeAcorn || root.acorn || null; }
  var foundSecrets = [];

  function runRules(code, lineOffset, lines, findings, soft) {
    var A = getAcorn();
    var base = { ecmaVersion: 'latest', locations: true, allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true, allowHashBang: true };
    var ast, e1, e2;
    try { ast = A.parse(code, Object.assign({ sourceType: 'module' }, base)); }
    catch (err1) {
      e1 = err1;
      try { ast = A.parse(code, Object.assign({ sourceType: 'script' }, base)); } catch (err2) { e2 = err2; }
    }
    if (!ast) {
      if (soft) return false;
      var e = /^\s*(import|export)\b/m.test(code) ? e1 : e2;
      var ln = (e.loc ? e.loc.line : 1) + lineOffset;
      findings.push({
        id: 'SYN-ERROR', rule: 'SYN-ERROR', title: 'Erro de sintaxe', category: 'bug', categoryLabel: CATEGORY.bug,
        severity: 'critica', severityLabel: SEVERITY.critica.label,
        line: ln, column: e.loc ? e.loc.column + 1 : 1,
        message: translateSyntax(e.message),
        why: 'Enquanto houver erro de sintaxe o código não executa, e a análise completa (segurança, bugs) só roda depois da correção.',
        before: (lines[ln - 1] || '').trim().slice(0, 240),
        fix: { text: 'Confira a linha indicada e a anterior: aspas, parênteses e chaves precisam abrir e fechar na mesma quantidade.', after: null }
      });
      return;
    }

    var visitors = {}, shared = {};
    var ctxs = RULES.map(function (rule) {
      var ctx = {
        shared: shared, source: code, ast: ast,
        at: function (i) {
          var pre = code.slice(0, i), loc = { line: (pre.match(/\n/g) || []).length + 1, column: i - (pre.lastIndexOf('\n') + 1) };
          return { start: i, end: i, loc: { start: loc, end: loc } };
        },
        state: rule.state ? JSON.parse(JSON.stringify(rule.state)) : {},
        text: function (n) { return code.slice(n.start, n.end); },
        swap: function (n, repl) {
          var t = code.slice(n.start, n.end);
          var l = lines[n.loc.start.line + lineOffset - 1] || '';
          var out = l.indexOf(t) !== -1 ? l.replace(t, repl).trim() : repl;
          ctx._swap = out;
          return out;
        },
        report: function (n, o) {
          var sev = o.severity || rule.severity;
          var ln = n.loc.start.line + lineOffset;
          var before = (lines[ln - 1] || '').trim();
          if (n.loc.end.line !== n.loc.start.line && before.length < 3) before = code.slice(n.start, n.end).split('\n')[0];
          var after = o.fix && o.fix.after ? o.fix.after : null;
          (o.redact || []).forEach(function (s) {
            if (foundSecrets.indexOf(s) === -1) foundSecrets.push(s);
            var re = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
            before = before.replace(re, maskSecret(s));
            if (after) after = after.replace(re, maskSecret(s));
          });
          var cm = META[rule.id] || [];
          findings.push({
            id: rule.id, rule: rule.id, title: rule.title, cwe: rule.cwe || cm[0] || '', owasp: rule.owasp || cm[1] || '',
            category: rule.category, categoryLabel: CATEGORY[rule.category],
            severity: sev, severityLabel: SEVERITY[sev].label,
            line: ln, column: n.loc.start.column + 1,
            message: o.message, why: o.why || '',
            before: before.slice(0, 240),
            fix: { text: (o.fix && o.fix.text) || '', after: after, exact: !!after && after === ctx._swap && !(o.redact && o.redact.length) }
          });
        }
      };
      Object.keys(rule.visitors || {}).forEach(function (type) {
        (visitors[type] = visitors[type] || []).push(function (n, anc) { rule.visitors[type](n, anc, ctx); });
      });
      return { rule: rule, ctx: ctx };
    });

    var anc = [];
    (function visit(node) {
      var fns = visitors[node.type];
      if (fns) for (var i = 0; i < fns.length; i++) fns[i](node, anc);
      anc.push(node);
      for (var key in node) {
        if (key === 'type' || key === 'start' || key === 'end' || key === 'loc') continue;
        var v = node[key];
        if (Array.isArray(v)) { for (var j = 0; j < v.length; j++) if (v[j] && typeof v[j].type === 'string') visit(v[j]); }
        else if (v && typeof v.type === 'string') visit(v);
      }
      anc.pop();
    })(ast);

    ctxs.forEach(function (x) { if (x.rule.done) x.rule.done(x.ctx); });
    return true;
  }

  function extractScripts(code) {
    var out = [], re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi, m;
    while ((m = re.exec(code))) {
      if (/\bsrc\s*=/i.test(m[1])) continue;
      var type = (m[1].match(/type\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
      if (type && !/javascript|module/i.test(type)) continue;
      var start = m.index + ('<script' + m[1] + '>').length;
      out.push({ code: m[2], offset: (code.slice(0, start).match(/\n/g) || []).length });
    }
    return out;
  }

  /* ---------- linguagens e padrões (para o que não é JavaScript) ---------- */
  var LANGS = [
    ['auto', 'Detectar automaticamente'], ['js', 'JavaScript / Node'], ['ts', 'TypeScript / JSX'], ['html', 'HTML'],
    ['php', 'PHP'], ['python', 'Python'], ['java', 'Java'], ['csharp', 'C#'], ['go', 'Go'], ['ruby', 'Ruby'], ['sql', 'SQL'],
    ['docker', 'Dockerfile'], ['compose', 'Docker Compose'], ['env', 'Arquivo .env'], ['nginx', 'Nginx'], ['npm', 'package.json'], ['pip', 'requirements.txt']
  ];
  var NOSTAR = { env: 1, compose: 1, npm: 1, pip: 1, docker: 1, nginx: 1 };
  var LANG_LABEL = {};
  LANGS.forEach(function (l) { LANG_LABEL[l[0]] = l[1]; });
  var PATTERNS = [];
  var BUMP = { baixa: 'media', media: 'alta', alta: 'critica', critica: 'critica' };
  var COMMENT = {
    php: /^\s*(\/\/|#|\*|\/\*)/, python: /^\s*#/, java: /^\s*(\/\/|\*|\/\*)/, csharp: /^\s*(\/\/|\*|\/\*)/,
    go: /^\s*(\/\/|\*|\/\*)/, docker: /^\s*#/, compose: /^\s*#/, env: /^\s*#/, nginx: /^\s*#/, pip: /^\s*#/, ruby: /^\s*#/, sql: /^\s*(--|#|\*|\/\*)/, ts: /^\s*(\/\/|\*|\/\*)/, js: /^\s*(\/\/|\*|\/\*)/
  };

  function addPatterns(list) {
    list.forEach(function (r) {
      if (r.re) {
        var flags = (r.re.flags || '').replace('g', '');
        r.re = new RegExp(r.re.source, r.file ? flags + 'g' : flags);
      }
      PATTERNS.push(r);
    });
  }
  function looksLikeTs(code) {
    return /\b(interface|enum)\s+\w+\s*[{<]|:\s*(string|number|boolean|any|void|unknown|never)\b|\bimport\s+type\b|\bas\s+(string|number|any|unknown)\b|<\/?[A-Z][A-Za-z]*[\s\/>]|return\s*\(\s*</.test(code);
  }
  function detectLanguage(code) {
    var c = code.slice(0, 8000);
    if (/<\?(php|=)/i.test(c)) return 'php';
    if (/^\s*(<!doctype\s+html|<html[\s>]|<head[\s>]|<body[\s>])/i.test(c) ||
        (/^\s*<[a-z][\w-]*[\s>]/i.test(c) && /<\/[a-z]+>/i.test(c) && !/^\s*(const|let|var|function|import)\b/m.test(c))) return 'html';
    if (/^\s*using\s+[\w.]+\s*;/m.test(c) || /\bConsole\.Write|\bnamespace\s+[\w.]+\s*[{;]/.test(c)) return 'csharp';
    if (/^\s*(package\s+[\w.]+\s*;|import\s+(java|javax|org|com)\.)|System\.out\.print|public\s+static\s+void\s+main/m.test(c)) return 'java';
    if (/^\s*package\s+\w+\s*$/m.test(c) && /\bfunc\b/.test(c)) return 'go';
    if (/^\s*(def|class)\s+\w+[^\n]*:\s*$/m.test(c) || (/^\s*(from\s+[\w.]+\s+import\s+[\w*, ]+|import\s+[\w., ]+)\s*$/m.test(c) && !/[;{}]/.test(c))) return 'python';
    if ((/^\s*(def\s+\w+|class\s+\w+\s*<\s*\w+|module\s+\w+)/m.test(c) || /^\s*require\s+['"]/m.test(c)) && /^\s*end\s*$/m.test(c)) return 'ruby';
    if (/^\s*(select\b|insert\s+into|update\s+\w+\s+set|delete\s+from|create\s+(table|user|database)|alter\s+table|drop\s+table|grant\b)/im.test(c) && !/\b(function|const|let|var)\b/.test(c)) return 'sql';
    return looksLikeTs(c) ? 'ts' : 'js';
  }
  function patternApplies(rule, lang) {
    return rule.langs.indexOf(lang) !== -1 || (rule.langs.indexOf('*') !== -1 && lang !== 'js' && lang !== 'html' && !NOSTAR[lang]);
  }
  function patternScan(code, lines, lang, findings) {
    var cmt = COMMENT[lang];
    function add(r, ln, col, m, lineText) {
      var sev = r.sev;
      if (r.raise && r.raise.test(lineText)) sev = BUMP[sev];
      var before = lineText.trim(), after = typeof r.after === 'function' ? r.after(m) : (r.after || null);
      (r.redact ? r.redact(m) : []).forEach(function (sec) {
        if (!sec) return;
        if (foundSecrets.indexOf(sec) === -1) foundSecrets.push(sec);
      });
      findings.push({
        id: r.id, rule: r.id, title: r.title, category: r.category || 'seguranca', categoryLabel: CATEGORY[r.category || 'seguranca'],
        severity: sev, severityLabel: SEVERITY[sev].label, cwe: r.cwe || '', owasp: r.owasp || '',
        line: ln, column: col, message: r.msg, why: r.risk || '', risk: r.risk || '',
        before: before.slice(0, 240), fix: { text: r.fix || '', after: after }
      });
    }
    PATTERNS.forEach(function (r) {
      if (!patternApplies(r, lang)) return;
      if (r.scan) {
        (r.scan(code, lines) || []).forEach(function (it) {
          var o = Object.assign({}, r, { msg: it.msg || r.msg, risk: it.risk || r.risk, fix: it.fix || r.fix, after: it.after || r.after, sev: it.sev || r.sev, redact: it.redact ? function () { return it.redact; } : r.redact });
          add(o, it.line, it.col || 1, [''], lines[it.line - 1] || '');
        });
      } else if (r.file) {
        var re = new RegExp(r.re.source, r.re.flags), m;
        while ((m = re.exec(code))) {
          if (m[0] === '') { re.lastIndex++; continue; }
          if (r.test && !r.test(m, code)) continue;
          var pre = code.slice(0, m.index), ln = (pre.match(/\n/g) || []).length + 1;
          add(r, ln, m.index - (pre.lastIndexOf('\n') + 1) + 1, m, lines[ln - 1] || '');
        }
      } else {
        lines.forEach(function (line, i) {
          if (cmt && cmt.test(line)) return;
          var m = r.re.exec(line);
          if (m && (!r.test || r.test(line, m))) add(r, i + 1, m.index + 1, m, line);
        });
      }
    });
  }

  function scoreOf(penalty, totalLines) { return Math.max(0, Math.min(100, Math.round(100 * Math.exp(-penalty / (60 + totalLines / 20))))); }
  function gradeOf(score) { return score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : score >= 40 ? 'D' : 'E'; }

  /* ---------- arquivos e projetos ---------- */
  var EXT = { js: 'js', mjs: 'js', cjs: 'js', jsx: 'ts', ts: 'ts', tsx: 'ts', html: 'html', htm: 'html', php: 'php', py: 'python', java: 'java', cs: 'csharp', go: 'go', rb: 'ruby', sql: 'sql' };
  function languageForFile(path) {
    var base = String(path).split('/').pop().toLowerCase(), m = base.match(/\.([a-z0-9]+)$/), ext = m ? m[1] : '';
    if (/^dockerfile(\.|$)/.test(base)) return 'docker';
    if (/^(docker-)?compose.*\.ya?ml$/.test(base)) return 'compose';
    if (/^\.env(\.|$)/.test(base) || ext === 'env') return /example|sample|template|dist$/.test(base) ? null : 'env';
    if (base === 'package.json') return 'npm';
    if (/^requirements.*\.txt$/.test(base)) return 'pip';
    if (/\.conf$/.test(base) && (/nginx/.test(path.toLowerCase()) || base === 'nginx.conf')) return 'nginx';
    return EXT[ext] || null;
  }
  var IGNORE = /(^|\/)(node_modules|\.git|dist|build|vendor|__pycache__|\.next|coverage|bin|obj)(\/|$)|\.min\.(js|css)$|-lock\.json$/i;
  function analyzeProject(files, options) {
    options = options || {};
    var all = [], per = [], skipped = [], totalLines = 0, penalty = 0;
    files.forEach(function (f) {
      var lang = languageForFile(f.path);
      if (!lang || IGNORE.test(f.path)) { skipped.push(f.path); return; }
      var r = analyze(f.code, { language: lang });
      if (!r.ok) { skipped.push(f.path); return; }
      r.findings.forEach(function (x) { x.file = f.path; });
      all = all.concat(r.findings);
      totalLines += r.summary.lines;
      per.push({ path: f.path, language: r.language, languageLabel: r.languageLabel, lines: r.summary.lines, total: r.summary.total, score: r.summary.score, note: r.note });
    });
    all.sort(function (a, b) { return SEVERITY[a.severity].order - SEVERITY[b.severity].order || (a.file < b.file ? -1 : a.file > b.file ? 1 : 0) || a.line - b.line; });
    all.forEach(function (f, i) { f.n = i + 1; });
    var bySeverity = { critica: 0, alta: 0, media: 0, baixa: 0 }, byCategory = {};
    all.forEach(function (f) { bySeverity[f.severity]++; byCategory[f.category] = (byCategory[f.category] || 0) + 1; penalty += SEVERITY[f.severity].weight; });
    var score = scoreOf(penalty, totalLines);
    return { ok: true, files: per, skipped: skipped, findings: all,
      summary: { total: all.length, bySeverity: bySeverity, byCategory: byCategory, score: score, grade: gradeOf(score), lines: totalLines, fileCount: per.length } };
  }

  function analyze(code, options) {
    options = options || {};
    var t0 = Date.now();
    code = String(code == null ? '' : code);
    var lines = code.split('\n');
    var lang = options.language && options.language !== 'auto' ? options.language : detectLanguage(code);
    var findings = [], note = '';
    foundSecrets = [];

    if ((lang === 'js' || lang === 'ts' || lang === 'html') && !getAcorn()) {
      return { ok: false, error: 'A biblioteca acorn não foi carregada. Inclua o acorn.js antes do analyzer.js.', findings: [], summary: null };
    }

    if (lang === 'js' || lang === 'ts') {
      var tmp = [];
      var parsed = runRules(code, 0, lines, tmp, looksLikeTs(code) || lang === 'ts');
      if (parsed === false) {
        lang = 'ts';
        patternScan(code, lines, 'ts', findings);
        note = 'TypeScript/JSX: esta análise usa padrões de código, sem árvore sintática. Revise cada achado.';
      } else {
        findings = tmp;
        patternScan(code, lines, 'js', findings);
      }
    } else if (lang === 'html') {
      extractScripts(code).forEach(function (s) { runRules(s.code, s.offset, lines, findings); });
      patternScan(code, lines, 'html', findings);
      note = 'HTML: os scripts internos passam pela análise por AST; as marcações HTML são checadas por padrões.';
    } else {
      patternScan(code, lines, lang, findings);
      note = LANG_LABEL[lang] + (NOSTAR[lang] ? ': arquivo de configuração analisado por regras específicas.' : ': análise por padrões de código (sem árvore sintática). Revise cada achado antes de agir.');
    }

    // nenhum achado pode exibir um segredo encontrado em outra regra
    foundSecrets.forEach(function (sec) {
      var re = new RegExp(sec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      findings.forEach(function (f) {
        f.before = f.before.replace(re, maskSecret(sec));
        if (f.fix && f.fix.after) f.fix.after = f.fix.after.replace(re, maskSecret(sec));
      });
    });
    foundSecrets = [];

    // ignora linhas marcadas e remove duplicatas
    var seen = {};
    findings = findings.filter(function (f) {
      var same = lines[f.line - 1] || '', prev = (lines[f.line - 2] || '').trim();
      if (/chef-ignore/.test(same) || /^(\/\/|#|--|<!--)\s*chef-ignore-next-line/.test(prev)) return false;
      var k = f.rule + ':' + f.line + ':' + f.column;
      if (seen[k]) return false;
      return (seen[k] = true);
    });
    findings.forEach(function (f) { f.risk = f.risk || f.why || ''; f.cwe = f.cwe || ''; f.owasp = f.owasp || ''; });

    findings.sort(function (a, b) { return SEVERITY[a.severity].order - SEVERITY[b.severity].order || a.line - b.line; });
    findings.forEach(function (f, i) { f.n = i + 1; });

    var bySeverity = { critica: 0, alta: 0, media: 0, baixa: 0 }, byCategory = {}, penalty = 0;
    findings.forEach(function (f) {
      bySeverity[f.severity]++;
      byCategory[f.category] = (byCategory[f.category] || 0) + 1;
      penalty += SEVERITY[f.severity].weight;
    });
    var score = scoreOf(penalty, lines.length);
    var grade = gradeOf(score);

    return {
      ok: true, language: lang, languageLabel: LANG_LABEL[lang], note: note,
      findings: findings,
      summary: { total: findings.length, bySeverity: bySeverity, byCategory: byCategory, score: score, grade: grade, lines: lines.length, ms: Date.now() - t0 }
    };
  }

  return {
    analyze: analyze,
    rules: RULES,
    severities: SEVERITY,
    categories: CATEGORY,
    languages: LANGS,
    languageForFile: languageForFile,
    ignored: function (p) { return IGNORE.test(p); },
    analyzeProject: analyzeProject,
    gradeOf: gradeOf,
    scoreOf: scoreOf,
    detectLanguage: detectLanguage,
    addRule: function (rule) { RULES.push(rule); },
    addPatterns: addPatterns,
    helpers: {
      isStr: isStr, propName: propName, dotted: dotted, keyName: keyName, flatten: flatten, isStatic: isStatic,
      staticText: staticText, patternNames: patternNames, contextNames: contextNames, isFn: isFn, toEnv: toEnv, maskSecret: maskSecret
    }
  };
});


;/* ===== rules-web.js ===== */
/* Chef Sistem — regras extras de AST para back-end (Node/Express) e front-end (DOM, jQuery).
   Rastreia dados vindos do usuário (req.body, req.query, location.search...) até chegar em pontos perigosos. */
(function (CS) {
  'use strict';
  var H = CS.helpers, isStr = H.isStr, propName = H.propName, dotted = H.dotted, keyName = H.keyName,
      isStatic = H.isStatic, staticText = H.staticText, patternNames = H.patternNames, flatten = H.flatten;

  var TAINT = /\b(req|request)\.(body|query|params|headers|cookies|files|header)\b|\bctx\.(request|query|params)\b|\blocation\.(search|hash|href|pathname)\b|\bdocument\.(URL|referrer|location|cookie)\b|\bwindow\.name\b|\bprocess\.argv\b|\bURLSearchParams\b|\bevent\.data\b/;
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function tainted(c, node) {
    var t = c.text(node);
    if (TAINT.test(t)) return true;
    var vars = c.shared.taint || {};
    for (var k in vars) if (new RegExp('(^|[^\\w$])' + esc(k) + '($|[^\\w$])').test(t)) return true;
    return false;
  }
  var REQ_WHOLE = /^(req|request)\.(body|query)$/;

  /* Marca variáveis que recebem dados do usuário */
  CS.addRule({
    id: 'TAINT-SRC', category: 'seguranca', severity: 'baixa', title: 'origem de dados do usuário',
    visitors: {
      VariableDeclarator: function (n, anc, c) {
        if (n.init && TAINT.test(c.text(n.init))) {
          c.shared.taint = c.shared.taint || {};
          patternNames(n.id, []).forEach(function (x) { c.shared.taint[x.name] = 1; });
        }
      },
      AssignmentExpression: function (n, anc, c) {
        if (n.left.type === 'Identifier' && TAINT.test(c.text(n.right))) {
          c.shared.taint = c.shared.taint || {};
          c.shared.taint[n.left.name] = 1;
        }
      }
    }
  });

  /* ---------- BACK-END ---------- */

  CS.addRule({
    id: 'SEC-PATH', category: 'seguranca', severity: 'alta', title: 'Acesso a arquivo com caminho do usuário',
    cwe: 'CWE-22', owasp: 'A01:2021 Controle de acesso quebrado',
    visitors: {
      CallExpression: function (n, anc, c) {
        var nm = dotted(n.callee);
        var fsCall = /^(fs\.|fsp\.|fs\.promises\.)?(readFile|readFileSync|createReadStream|writeFile|writeFileSync|appendFile|unlink|unlinkSync|readdir|readdirSync|rm|rmSync)$/.test(nm) && /^fs/.test(nm);
        var send = /(^|\.)(sendFile|download)$/.test(nm);
        var join = /^path\.(join|resolve)$/.test(nm);
        if (!fsCall && !send && !join) return;
        if (!n.arguments.some(function (a) { return tainted(c, a); })) return;
        c.report(n, {
          message: 'Caminho de arquivo montado com dado enviado pelo usuário.',
          why: 'Um valor como ../../etc/passwd ou ..\\..\\.env faz o servidor ler (ou apagar) arquivos fora da pasta prevista: código-fonte, chaves, banco de dados.',
          fix: { text: 'Pegue só o nome do arquivo com path.basename, junte a uma pasta fixa e confirme que o resultado continua dentro dela.',
            after: "const nome = path.basename(req.params.arquivo);\nconst caminho = path.join(PASTA_PERMITIDA, nome);\nif (!caminho.startsWith(PASTA_PERMITIDA + path.sep)) return res.sendStatus(400);" }
        });
      }
    }
  });

  CS.addRule({
    id: 'SEC-REDIRECT', category: 'seguranca', severity: 'media', title: 'Redirecionamento aberto',
    cwe: 'CWE-601', owasp: 'A01:2021 Controle de acesso quebrado',
    visitors: {
      CallExpression: function (n, anc, c) {
        var nm = dotted(n.callee), p = propName(n.callee);
        var hit = (p === 'redirect' && /^(res|response|reply|ctx)/i.test(dotted(n.callee.object))) ||
                  /^(window\.|document\.)?location\.(assign|replace)$/.test(nm) || nm === 'window.open';
        if (hit && n.arguments.length && tainted(c, n.arguments[0])) {
          c.report(n, {
            message: 'Destino do redirecionamento vem do usuário.',
            why: 'Um atacante envia um link do seu domínio que leva a um site falso (phishing). A vítima confia porque o endereço inicial é o seu.',
            fix: { text: 'Aceite apenas destinos de uma lista fixa ou caminhos internos que comecem com uma única barra.',
              after: "const permitidos = ['/painel', '/perfil'];\nconst destino = permitidos.includes(req.query.next) ? req.query.next : '/';\nres.redirect(destino);" }
          });
        }
      },
      AssignmentExpression: function (n, anc, c) {
        if (/^(window\.|document\.)?location(\.href)?$/.test(dotted(n.left)) && tainted(c, n.right)) {
          c.report(n, {
            severity: 'alta',
            message: 'Navegação para endereço montado com dados da URL ou do usuário.',
            why: 'Permite redirecionar a vítima para um site falso e, com javascript:, executar código na página (XSS).',
            fix: { text: 'Valide o destino contra uma lista de caminhos permitidos antes de navegar.',
              after: "const permitidos = ['/painel', '/perfil'];\nif (permitidos.includes(destino)) location.href = destino;" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-SSRF', category: 'seguranca', severity: 'alta', title: 'Requisição a endereço do usuário (SSRF)',
    cwe: 'CWE-918', owasp: 'A10:2021 SSRF',
    visitors: {
      CallExpression: function (n, anc, c) {
        var nm = dotted(n.callee);
        if (!/^(fetch|axios|axios\.(get|post|put|delete|request)|(http|https)\.(get|request)|request|got|got\.(get|post)|needle\.(get|post))$/.test(nm)) return;
        if (n.arguments[0] && tainted(c, n.arguments[0])) {
          c.report(n, {
            message: 'O servidor faz uma requisição para um endereço informado pelo usuário.',
            why: 'O atacante faz seu servidor acessar a rede interna (banco, painéis, metadados da nuvem em 169.254.169.254) e devolver o conteúdo.',
            fix: { text: 'Aceite só domínios de uma lista permitida, use https e bloqueie IPs internos e redirecionamentos.',
              after: "const url = new URL(req.query.url);\nif (!['api.parceiro.com'].includes(url.hostname)) return res.sendStatus(400);\nconst r = await fetch(url, { redirect: 'error' });" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-NOSQL', category: 'seguranca', severity: 'alta', title: 'Injeção NoSQL',
    cwe: 'CWE-943', owasp: 'A03:2021 Injeção',
    visitors: {
      CallExpression: function (n, anc, c) {
        var p = propName(n.callee);
        if (!/^(find|findOne|findOneAndUpdate|findOneAndDelete|updateOne|updateMany|deleteOne|deleteMany|countDocuments)$/.test(p || '')) return;
        var a = n.arguments[0];
        if (!a || a.type === 'ArrowFunctionExpression' || a.type === 'FunctionExpression') return;
        if (tainted(c, a)) {
          c.report(n, {
            message: 'Filtro da consulta montado direto com dados do usuário.',
            why: 'Enviando {"$ne": null} no lugar da senha, o atacante entra sem saber a senha. Operadores do Mongo viram parte da consulta.',
            fix: { text: 'Converta cada campo para o tipo esperado e valide o formato antes de consultar (Zod, Joi, express-mongo-sanitize).',
              after: "const email = String(req.body.email);\nconst usuario = await Usuario.findOne({ email });" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-MASS', category: 'seguranca', severity: 'alta', title: 'Atribuição em massa',
    cwe: 'CWE-915', owasp: 'A04:2021 Design inseguro',
    visitors: (function () {
      function wholeBody(c, a) {
        if (REQ_WHOLE.test(c.text(a))) return true;
        return a.type === 'ObjectExpression' && a.properties.some(function (p) { return p.type === 'SpreadElement' && REQ_WHOLE.test(c.text(p.argument)); });
      }
      function report(n, c) {
        c.report(n, {
          message: 'O corpo inteiro da requisição vai direto para o banco.',
          why: 'O usuário inclui campos extras como "isAdmin": true ou "saldo": 99999 e eles são gravados junto.',
          fix: { text: 'Receba apenas os campos que o usuário pode alterar, listados um a um.',
            after: "const { nome, email } = req.body;\nawait Usuario.create({ nome, email });" }
        });
      }
      return {
        CallExpression: function (n, anc, c) {
          var p = propName(n.callee), nm = dotted(n.callee);
          if (/^(create|insertOne|insertMany|update|updateOne|updateMany|findByIdAndUpdate|findOneAndUpdate|bulkCreate)$/.test(p || '') ||
              nm === 'Object.assign') {
            if (n.arguments.some(function (a) { return wholeBody(c, a); })) report(n, c);
          }
        },
        NewExpression: function (n, anc, c) { if (n.arguments.some(function (a) { return wholeBody(c, a); })) report(n, c); }
      };
    })()
  });

  CS.addRule({
    id: 'SEC-REFLECT', category: 'seguranca', severity: 'alta', title: 'XSS refletido na resposta',
    cwe: 'CWE-79', owasp: 'A03:2021 Injeção',
    visitors: {
      CallExpression: function (n, anc, c) {
        var p = propName(n.callee);
        if (!/^(send|write|end)$/.test(p || '') || !/^(res|response|reply)$/i.test(dotted(n.callee.object))) return;
        var a = n.arguments[0];
        if (!a) return;
        var parts = flatten(a, []);
        var htmlish = parts.some(function (x) { return 's' in x && /</.test(x.s); });
        if (tainted(c, a) && (htmlish || a.type === 'Identifier' || a.type === 'MemberExpression')) {
          c.report(n, {
            message: 'A resposta devolve dados do usuário sem escapar o HTML.',
            why: 'Basta enviar um link com <script> no parâmetro: o código roda no navegador da vítima e rouba sessão ou dados.',
            fix: { text: 'Escape o texto (ou use um motor de template com escape automático) e devolva JSON com res.json quando não for página.',
              after: "const escapar = (t) => String(t).replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\nres.send(escapar(req.query.q));" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-PROTO', category: 'seguranca', severity: 'alta', title: 'Poluição de protótipo',
    cwe: 'CWE-1321', owasp: 'A08:2021 Falhas de integridade de software e dados',
    visitors: {
      CallExpression: function (n, anc, c) {
        var nm = dotted(n.callee);
        if (/^(_|lodash)\.(merge|mergeWith|defaultsDeep|set|setWith)$/.test(nm) || /^(\$|jQuery)\.extend$/.test(nm) || /^(deepmerge|merge)$/.test(nm)) {
          if (n.arguments.slice(1).some(function (a) { return tainted(c, a); }) || (/set/.test(nm) && n.arguments[1] && tainted(c, n.arguments[1]))) {
            c.report(n, {
              message: 'Mesclagem profunda com objeto vindo do usuário.',
              why: 'Com a chave __proto__ o atacante altera todos os objetos da aplicação (ex.: vira administrador, quebra o servidor ou executa código).',
              fix: { text: 'Valide o formato com um schema, remova as chaves __proto__, constructor e prototype, ou use Object.create(null) e Map.',
                after: "const seguro = JSON.parse(JSON.stringify(req.body), (k, v) => (['__proto__', 'constructor', 'prototype'].includes(k) ? undefined : v));" }
            });
          }
        }
      },
      AssignmentExpression: function (n, anc, c) {
        var l = n.left;
        if (l.type === 'MemberExpression' && l.computed && l.object.type === 'MemberExpression' && l.object.computed &&
            (tainted(c, l.property) || tainted(c, l.object.property))) {
          c.report(n, {
            message: 'Atribuição em duas chaves dinâmicas vindas do usuário.',
            why: 'Se as chaves forem __proto__ e um nome qualquer, o atacante grava dentro do protótipo e contamina toda a aplicação.',
            fix: { text: 'Bloqueie __proto__, constructor e prototype nas chaves, ou use Map.', after: "if (['__proto__', 'constructor', 'prototype'].includes(chave)) throw new Error('chave inválida');" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-JWT-OPT', category: 'seguranca', severity: 'critica', title: 'JWT configurado de forma insegura',
    cwe: 'CWE-347', owasp: 'A02:2021 Falhas criptográficas',
    visitors: {
      Property: function (n, anc, c) {
        var k = keyName(n);
        var none = function (v) { return isStr(v) && /^none$/i.test(v.value); };
        if ((k === 'algorithm' && none(n.value)) || (k === 'algorithms' && n.value.type === 'ArrayExpression' && n.value.elements.some(none))) {
          c.report(n, {
            message: 'JWT aceita o algoritmo "none".',
            why: 'O atacante cria um token sem assinatura e o sistema o aceita como válido: acesso total a qualquer conta.',
            fix: { text: 'Fixe um algoritmo forte e nunca aceite "none".', after: "algorithms: ['HS256']" }
          });
        }
        if (k === 'ignoreExpiration' && n.value.type === 'Literal' && n.value.value === true) {
          c.report(n, {
            severity: 'media',
            message: 'A expiração do token está sendo ignorada.',
            why: 'Um token roubado continua valendo para sempre.',
            fix: { text: 'Remova a opção e use expiração curta com refresh token.', after: 'ignoreExpiration: false' }
          });
        }
      },
      CallExpression: function (n, anc, c) {
        if (propName(n.callee) === 'decode' && /jwt|jsonwebtoken/i.test(dotted(n.callee.object))) {
          c.report(n, {
            severity: 'media',
            message: 'jwt.decode() lê o token sem conferir a assinatura.',
            why: 'Qualquer um pode editar o conteúdo do token (por exemplo, o id do usuário) e o código vai confiar nele.',
            fix: { text: 'Use jwt.verify() com a chave secreta para validar antes de usar os dados.', after: "const dados = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-SESSION', category: 'seguranca', severity: 'media', title: 'Cookie de sessão sem proteção',
    cwe: 'CWE-1004', owasp: 'A05:2021 Configuração incorreta de segurança',
    visitors: {
      Property: function (n, anc, c) {
        var k = keyName(n);
        if ((k === 'httpOnly' || k === 'secure') && n.value.type === 'Literal' && n.value.value === false) {
          var ctxOk = anc.some(function (a) { return (a.type === 'CallExpression' && /session|cookie/i.test(dotted(a.callee))) || (a.type === 'Property' && /cookie/i.test(keyName(a) || '')); });
          if (!ctxOk) return;
          c.report(n, {
            message: k + ': false no cookie.',
            why: k === 'httpOnly' ? 'Qualquer script da página (inclusive um XSS) lê o cookie e rouba a sessão.' : 'O cookie trafega também em conexões sem HTTPS, onde pode ser interceptado.',
            fix: { text: 'Ative a proteção.', after: k + ': true' }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-LOGIN', category: 'seguranca', severity: 'alta', title: 'Verificação de senha insegura',
    cwe: 'CWE-256', owasp: 'A07:2021 Falhas de identificação e autenticação',
    visitors: {
      BinaryExpression: function (n, anc, c) {
        if (!/^[!=]==?$/.test(n.operator)) return;
        var PASS = /(^|[^a-z])(pass(word|wd)?|senha)([^a-z]|$)|pass(word|wd)?$|senha$/i;
        var lt = c.text(n.left), rt = c.text(n.right);
        var lPass = PASS.test(lt) && !isStr(n.left), rPass = PASS.test(rt) && !isStr(n.right);
        var lit = isStr(n.right) ? n.right : isStr(n.left) ? n.left : null;
        if (lit && (lPass || rPass) && lit.value.length >= 3) {
          c.report(n, {
            severity: 'critica',
            message: 'A senha é comparada com um valor escrito no código.',
            why: 'Quem abrir o código (ou o arquivo no navegador) vê a senha. Todos os usuários passam a compartilhar a mesma chave.',
            fix: { text: 'Guarde só o hash (bcrypt/argon2) no banco e compare com bcrypt.compare. Nunca deixe senha fixa no código.',
              after: 'const ok = await bcrypt.compare(senhaDigitada, usuario.senhaHash);' },
            redact: [lit.value]
          });
        } else if (lPass && rPass && !/confirm|repeat|repita|retype|confirma|nova|new|old|atual/i.test(lt + rt)) {
          c.report(n, {
            message: 'Duas senhas comparadas diretamente (texto puro).',
            why: 'Indica que a senha está guardada sem hash: se o banco vazar, todas as senhas vazam. A comparação com === também permite ataque por tempo de resposta.',
            fix: { text: 'Salve só o hash (bcrypt/argon2) e use bcrypt.compare.', after: 'const ok = await bcrypt.compare(req.body.senha, usuario.senhaHash);' }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-LOGLEAK', category: 'seguranca', severity: 'media', title: 'Dado sensível no log',
    cwe: 'CWE-532', owasp: 'A09:2021 Falhas de registro e monitoramento',
    visitors: {
      CallExpression: function (n, anc, c) {
        if (!/^(console|logger|log)\.(log|info|debug|warn|error)$/.test(dotted(n.callee))) return;
        var re = /(\bpass(word|wd)?\b|senha|token|secret|authorization|\bcpf\b|cart[aã]o|card.?number|\bcvv\b)/i;
        if (n.arguments.some(function (a) { return !isStr(a) && re.test(c.text(a)); })) {
          c.report(n, {
            message: 'O log imprime senha, token ou dado pessoal.',
            why: 'Logs vão para arquivos, painéis e serviços de terceiros que muita gente acessa. É um vazamento silencioso (e infração da LGPD no caso de dados pessoais).',
            fix: { text: 'Registre só identificadores (id do usuário) e mascare ou remova o dado sensível.', after: "logger.info('login', { userId: usuario.id });" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-ERRLEAK', category: 'seguranca', severity: 'media', title: 'Detalhes do erro na resposta',
    cwe: 'CWE-209', owasp: 'A05:2021 Configuração incorreta de segurança',
    visitors: {
      CallExpression: function (n, anc, c) {
        var p = propName(n.callee);
        if (/^(send|json|end|write)$/.test(p || '') && /^(res|response|reply)$/i.test(dotted(n.callee.object)) &&
            n.arguments.some(function (a) { return /\.stack\b/.test(c.text(a)); })) {
          c.report(n, {
            message: 'A resposta envia o stack trace do erro.',
            why: 'Mostra caminhos de arquivos, versões e a estrutura interna, o que facilita o próximo ataque.',
            fix: { text: 'Registre o erro no servidor e responda ao usuário com uma mensagem genérica.',
              after: "logger.error(err);\nres.status(500).json({ erro: 'Erro interno. Tente novamente.' });" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-POSTMESSAGE', category: 'seguranca', severity: 'media', title: 'postMessage sem checar a origem',
    cwe: 'CWE-346', owasp: 'A05:2021 Configuração incorreta de segurança',
    visitors: {
      CallExpression: function (n, anc, c) {
        if (propName(n.callee) === 'postMessage' && isStr(n.arguments[1]) && n.arguments[1].value === '*') {
          c.report(n, {
            message: "postMessage com destino '*'.",
            why: 'Qualquer site que esteja na janela de destino recebe a mensagem, inclusive dados sensíveis.',
            fix: { text: 'Informe a origem exata.', after: "janela.postMessage(dados, 'https://seusite.com.br');" }
          });
        }
        if (propName(n.callee) === 'addEventListener' && isStr(n.arguments[0]) && n.arguments[0].value === 'message' &&
            n.arguments[1] && (n.arguments[1].type === 'ArrowFunctionExpression' || n.arguments[1].type === 'FunctionExpression') &&
            !/origin/.test(c.text(n.arguments[1]))) {
          c.report(n, {
            message: "Listener de 'message' não confere event.origin.",
            why: 'Qualquer página aberta no navegador pode enviar mensagens e comandar essa função.',
            fix: { text: 'Compare event.origin com a origem esperada antes de usar os dados.', after: "if (event.origin !== 'https://seusite.com.br') return;" }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-CRYPTO', category: 'seguranca', severity: 'alta', title: 'Uso inseguro de criptografia/execução',
    cwe: 'CWE-327', owasp: 'A02:2021 Falhas criptográficas',
    visitors: {
      CallExpression: function (n, anc, c) {
        var nm = dotted(n.callee);
        if (/^crypto\.create(Cipher|Decipher)$/.test(nm)) {
          c.report(n, {
            message: nm + '() é obsoleto e inseguro (sem IV).',
            why: 'A mesma mensagem gera sempre o mesmo texto cifrado e a chave é derivada de forma fraca: a criptografia pode ser quebrada.',
            fix: { text: 'Use AES-256-GCM com chave aleatória e IV novo a cada mensagem.',
              after: "const iv = crypto.randomBytes(12);\nconst cifra = crypto.createCipheriv('aes-256-gcm', chave32bytes, iv);" }
          });
        }
        if (/^vm\.(runInNewContext|runInThisContext|runInContext)$/.test(nm) && n.arguments[0] && tainted(c, n.arguments[0])) {
          c.report(n, {
            severity: 'critica',
            message: 'vm executa código vindo do usuário.',
            why: 'O módulo vm não é uma barreira de segurança: o atacante escapa e executa comandos no servidor.',
            fix: { text: 'Não execute código recebido. Use uma lista de ações permitidas.' }
          });
        }
      },
      NewExpression: function (n, anc, c) {
        if (n.callee.type === 'Identifier' && n.callee.name === 'Buffer' && n.arguments.length) {
          c.report(n, {
            severity: 'baixa',
            message: 'new Buffer() é obsoleto.',
            why: 'Com um número no lugar de texto devolve memória não zerada, podendo expor dados de outras requisições.',
            fix: { text: 'Use Buffer.from() ou Buffer.alloc().', after: 'Buffer.from(texto, "utf8");' }
          });
        }
      }
    }
  });

  CS.addRule({
    id: 'SEC-HARDEN', category: 'seguranca', severity: 'media', title: 'Servidor sem proteções básicas',
    cwe: 'CWE-770', owasp: 'A05:2021 Configuração incorreta de segurança',
    done: function (c) {
      var src = c.source;
      var isExpress = /require\(\s*['"]express['"]\s*\)|from\s+['"]express['"]/.test(src);
      if (!isExpress) return;
      if (!/helmet/.test(src)) {
        var m = src.match(/(require\(\s*['"]express['"]\s*\)|from\s+['"]express['"])/);
        c.report(c.at(m.index), {
          severity: 'baixa',
          message: 'O servidor Express não usa helmet.',
          why: 'Faltam cabeçalhos que protegem contra clickjacking, sniffing de tipo de arquivo e outros ataques de navegador.',
          fix: { text: 'Instale e ative o helmet.', after: "const helmet = require('helmet');\napp.use(helmet());" }
        });
      }
      var login = src.match(/\.(post)\(\s*['"`][^'"`]*(login|signin|entrar|auth)[^'"`]*['"`]/i);
      if (login && !/rate.?limit|express-brute|slow-?down|limiter/i.test(src)) {
        c.report(c.at(login.index), {
          message: 'A rota de login não limita tentativas.',
          why: 'Um robô testa milhares de senhas por minuto (força bruta) até acertar uma conta.',
          fix: { text: 'Limite as tentativas por IP e por usuário e bloqueie temporariamente após várias falhas.',
            after: "const rateLimit = require('express-rate-limit');\napp.post('/login', rateLimit({ windowMs: 15 * 60 * 1000, max: 5 }), loginHandler);" }
        });
      }
    }
  });

  /* ---------- FRONT-END ---------- */

  CS.addRule({
    id: 'SEC-JQHTML', category: 'seguranca', severity: 'media', title: 'jQuery inserindo HTML dinâmico',
    cwe: 'CWE-79', owasp: 'A03:2021 Injeção',
    visitors: {
      CallExpression: function (n, anc, c) {
        var p = propName(n.callee);
        if (!/^(html|append|prepend|after|before|appendTo|replaceWith)$/.test(p || '') || !n.arguments.length) return;
        var obj = c.text(n.callee.object);
        if (!/^(\$|jQuery)\b|^\$\w*/.test(obj)) return;
        var a = n.arguments[0];
        if (isStatic(a) || a.type === 'ArrowFunctionExpression' || a.type === 'FunctionExpression') return;
        c.report(n, {
          severity: tainted(c, a) ? 'alta' : 'media',
          message: '.' + p + '() recebe texto dinâmico e o interpreta como HTML.',
          why: 'Se o valor tiver <img src=x onerror=...> o código roda no navegador de quem abrir a página.',
          fix: { text: 'Use .text() para texto. Para HTML de verdade, sanitize antes com DOMPurify.', after: c.swap(n, c.text(n.callee.object) + '.text(' + c.text(a) + ')') }
        });
      }
    }
  });
})(typeof module === 'object' && module.exports ? require('./analyzer.js') : window.ChefSistem);


;/* ===== patterns.js ===== */
/* Chef Sistem — padrões de segurança para PHP, Python, Java, C#, Go, Ruby, SQL, HTML e TypeScript/JSX.
   Aqui a análise é por padrões de texto (não há AST), então cada achado deve ser confirmado por uma pessoa.
   Para criar uma regra nova, acrescente um objeto na lista: { id, langs, sev, title, re, msg, risk, fix, after?, cwe, owasp } */
(function (CS) {
  'use strict';
  var SQLV = /(select\s.+\sfrom|insert\s+into|update\s.+\sset|delete\s+from)/i;
  var TOKENISH = /token|senha|password|secret|otp|csrf|session|reset|chave|api.?key/i;
  var PASS = /pass(word|wd)?|senha/i;
  var A03 = 'A03:2021 Injeção', A02 = 'A02:2021 Falhas criptográficas', A05 = 'A05:2021 Configuração incorreta de segurança',
      A07 = 'A07:2021 Falhas de identificação e autenticação', A01 = 'A01:2021 Controle de acesso quebrado',
      A08 = 'A08:2021 Falhas de integridade de software e dados';
  var SECRET_SKIP_VALUE = /^(bearer|basic|password|text|hidden|none|true|false|null|undefined|example|exemplo|test|teste|your[_-].*|seu[_-].*|change.?me|x+|\*+|<.*>|\$\{.*\}|%\(.*\)s)$/i;
  var SECRET_SKIP_NAME = /(type|label|placeholder|field|input|name|text|msg|message|title|regex|pattern|url|path|header|error|erro|env)$/i;

  var P = [];

  /* ===== GENÉRICAS (qualquer linguagem) ===== */
  P.push({
    id: 'GEN-SECRET', langs: ['*'], sev: 'critica', title: 'Segredo escrito no código', cwe: 'CWE-798', owasp: A07,
    re: /["']?([\w.\-]*(?:pass(?:word|wd)?|senha|secret|segredo|token|api[_-]?key|apikey|private[_-]?key|access[_-]?key)[\w.\-]*)["']?\s*(?:=>|=|:)\s*(["'])([^"'\s]{6,})\2/i,
    test: function (line, m) { return !SECRET_SKIP_NAME.test(m[1]) && !SECRET_SKIP_VALUE.test(m[3]) && !/^(os\.environ|getenv|process\.env|ENV\[)/i.test(m[3]); },
    redact: function (m) { return [m[3]]; },
    msg: 'Uma credencial está escrita direto no código.',
    risk: 'Quem tiver acesso ao código ou ao repositório enxerga a credencial. Se já foi publicada, considere-a vazada.',
    fix: 'Mova para variável de ambiente (ou cofre de segredos), coloque o arquivo .env no .gitignore e gere uma credencial nova, pois a atual já ficou exposta.'
  });
  P.push({
    id: 'GEN-TOKEN', langs: ['*', 'env', 'compose', 'docker'], sev: 'critica', title: 'Chave de serviço conhecida', cwe: 'CWE-798', owasp: A07,
    re: /\b(AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9_-]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35})/,
    redact: function (m) { return [m[1]]; },
    msg: 'Texto com formato de chave de serviço (AWS, GitHub, Slack, Google ou API).',
    risk: 'Essas chaves dão acesso a serviços reais e são varridas por robôs minutos depois de aparecerem em repositórios.',
    fix: 'Revogue a chave agora, gere outra e leia-a de uma variável de ambiente.'
  });
  P.push({
    id: 'GEN-PEM', langs: ['*', 'js', 'env', 'compose', 'docker', 'nginx'], sev: 'critica', title: 'Chave privada no código', cwe: 'CWE-321', owasp: A02,
    re: /-----BEGIN (RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY( BLOCK)?-----/,
    msg: 'Uma chave privada está dentro do arquivo.',
    risk: 'Com a chave privada, qualquer pessoa se passa pelo seu servidor, decifra tráfego ou assina como você.',
    fix: 'Tire a chave do código, guarde em um cofre (ou arquivo fora do repositório com permissão 600) e gere um novo par de chaves.'
  });
  P.push({
    id: 'GEN-CONNSTR', langs: ['*', 'env', 'compose', 'js'], sev: 'critica', title: 'Senha dentro da string de conexão', cwe: 'CWE-798', owasp: A07,
    re: /\b[a-z][a-z0-9+.-]*:\/\/[^\s:@\/"']+:([^\s@\/"']{3,})@[^\s"']+/i,
    test: function (l, m) { return !/^\$\{|^%\(|^<|^\{\{|^xxx|^\*+$/i.test(m[1]); },
    redact: function (m) { return [m[1]]; },
    msg: 'Usuário e senha escritos dentro do endereço de conexão.',
    risk: 'A string aparece em logs, mensagens de erro e no repositório, entregando acesso direto ao banco ou serviço.',
    fix: 'Monte a conexão com variáveis de ambiente separadas e mantenha a senha fora do código.'
  });
  P.push({
    id: 'GEN-TLS', langs: ['*'], sev: 'alta', title: 'Verificação de certificado desligada', cwe: 'CWE-295', owasp: A02,
    re: /(verify\s*=\s*False|InsecureSkipVerify\s*:\s*true|CURLOPT_SSL_VERIFY(PEER|HOST)\s*,\s*(false|0)|rejectUnauthorized\s*:\s*false|SSL_VERIFY_NONE|DangerousAcceptAnyServerCertificateValidator|ServerCertificateValidationCallback)/,
    msg: 'A checagem do certificado TLS está desativada.',
    risk: 'Qualquer intermediário (Wi-Fi público, provedor) se passa pelo servidor e lê ou altera os dados (ataque man-in-the-middle).',
    fix: 'Remova a opção e instale o certificado correto; se for CA interna, informe o arquivo da CA em vez de desligar a verificação.'
  });
  P.push({
    id: 'GEN-CHMOD', langs: ['*'], sev: 'alta', title: 'Permissão 777', cwe: 'CWE-732', owasp: A05,
    re: /chmod\s+(-R\s+)?0?777\b/,
    msg: 'Arquivo ou pasta liberados para todo mundo (777).',
    risk: 'Qualquer usuário ou processo do servidor pode alterar ou substituir esses arquivos, abrindo caminho para execução de código.',
    fix: 'Use o mínimo necessário: 644 para arquivos e 755 para pastas (600/700 para dados sensíveis).'
  });
  P.push({
    id: 'GEN-HTTP', langs: ['php', 'python', 'java', 'csharp', 'go', 'ruby', 'ts', 'sql'], sev: 'baixa', title: 'Endereço sem HTTPS', cwe: 'CWE-319', owasp: A02,
    re: /["']http:\/\/(?!localhost|127\.|0\.0\.0\.0|www\.w3\.org)[^"'\s]+["']/,
    msg: 'URL usando http:// (sem criptografia).',
    risk: 'Os dados trafegam em texto puro e podem ser lidos ou alterados no caminho.',
    fix: 'Troque para https://.'
  });

  /* ===== PHP ===== */
  var PHP_IN = /\$_(GET|POST|REQUEST|COOKIE|SERVER|FILES)/;
  P.push({
    id: 'PHP-SQLI', langs: ['php'], sev: 'critica', title: 'Injeção de SQL', cwe: 'CWE-89', owasp: A03,
    re: SQLV, test: function (l) { return /\$\w+/.test(l) && (PHP_IN.test(l) || /\.\s*\$|"[^"]*\$\w+[^"]*"|\{\$/.test(l)); },
    msg: 'Consulta SQL montada com variáveis dentro do texto.',
    risk: "Quem controla a variável controla a consulta: um valor como ' OR '1'='1 entra sem senha, e o atacante pode ler ou apagar o banco inteiro.",
    fix: 'Use consultas preparadas (PDO) com parâmetros: o SQL fica fixo e os valores viajam separados.',
    after: "$stmt = $pdo->prepare('SELECT * FROM usuarios WHERE email = :email');\n$stmt->execute([':email' => $email]);"
  });
  P.push({
    id: 'PHP-CMD', langs: ['php'], sev: 'critica', title: 'Injeção de comando', cwe: 'CWE-78', owasp: A03,
    re: /\b(system|exec|shell_exec|passthru|popen|proc_open|pcntl_exec)\s*\([^)]*\$/,
    msg: 'Comando do sistema montado com variável.',
    risk: 'Um valor como  ; rm -rf /  vira parte do comando e roda no servidor com as permissões do PHP.',
    fix: 'Evite chamar o sistema. Se for indispensável, valide contra uma lista e use escapeshellarg() em cada argumento.',
    after: '$arquivo = escapeshellarg($_GET["arquivo"]);\nexec("wc -l " . $arquivo);'
  });
  P.push({
    id: 'PHP-EVAL', langs: ['php'], sev: 'critica', title: 'Execução dinâmica de código', cwe: 'CWE-95', owasp: A03,
    re: /(^|[^>:\w])(eval|assert|create_function)\s*\(/,
    msg: 'Código executado a partir de texto (eval).',
    risk: 'Se qualquer parte do texto vier do usuário, ele executa código PHP próprio no seu servidor.',
    fix: 'Remova o eval. Para dados use json_decode; para escolher ações use um array de funções permitidas.'
  });
  P.push({
    id: 'PHP-INCLUDE', langs: ['php'], sev: 'alta', title: 'Inclusão de arquivo dinâmica', cwe: 'CWE-98', owasp: A03,
    re: /\b(include|require)(_once)?\b\s*\(?\s*[^;]*\$/,
    test: function (l) { return /\$_(GET|POST|REQUEST|COOKIE)|\$\w+\s*\)?\s*;/.test(l); },
    msg: 'include/require com caminho vindo de variável.',
    risk: 'O atacante inclui arquivos do servidor (../../etc/passwd) ou até código de outro site, executando-o (LFI/RFI).',
    fix: 'Escolha o arquivo por uma lista fixa de nomes permitidos.',
    after: "$paginas = ['home' => 'home.php', 'contato' => 'contato.php'];\ninclude $paginas[$_GET['p']] ?? 'home.php';"
  });
  P.push({
    id: 'PHP-XSS', langs: ['php'], sev: 'alta', title: 'XSS: dado do usuário na página', cwe: 'CWE-79', owasp: A03,
    re: /(\b(echo|print)\b[^;]*|<\?=\s*)\$_(GET|POST|REQUEST|COOKIE)/,
    msg: 'Dado enviado pelo usuário é impresso sem escapar.',
    risk: 'Um link com <script> no parâmetro executa código no navegador da vítima: rouba sessão, redireciona ou altera a página.',
    fix: 'Escape sempre na saída com htmlspecialchars.',
    after: "echo htmlspecialchars($_GET['nome'], ENT_QUOTES, 'UTF-8');"
  });
  P.push({
    id: 'PHP-UNSERIALIZE', langs: ['php'], sev: 'alta', title: 'Desserialização insegura', cwe: 'CWE-502', owasp: A08,
    re: /\bunserialize\s*\(/,
    msg: 'unserialize() em dados que podem vir de fora.',
    risk: 'Objetos montados pelo atacante disparam métodos mágicos e podem levar à execução de código no servidor.',
    fix: 'Use json_decode. Se precisar do unserialize, passe [\'allowed_classes\' => false].',
    after: '$dados = json_decode($entrada, true);'
  });
  P.push({
    id: 'PHP-HASH', langs: ['php'], sev: 'media', raise: PASS, title: 'Hash fraco (MD5 / SHA-1)', cwe: 'CWE-328', owasp: A02,
    re: /\b(md5|sha1)\s*\(/,
    msg: 'Algoritmo de hash quebrado.',
    risk: 'MD5 e SHA-1 são calculados rápido demais: senhas protegidas por eles caem em segundos com tabelas prontas.',
    fix: 'Para senhas use password_hash() e password_verify(). Para integridade use hash("sha256", ...).',
    after: '$hash = password_hash($senha, PASSWORD_DEFAULT);\nif (password_verify($digitada, $hash)) { /* ok */ }'
  });
  P.push({
    id: 'PHP-EXTRACT', langs: ['php'], sev: 'alta', title: 'Injeção de variáveis', cwe: 'CWE-621', owasp: A03,
    re: /\b(extract|parse_str)\s*\(\s*\$_(GET|POST|REQUEST|COOKIE)|\$\$\w+/,
    msg: 'Variáveis criadas a partir de dados do usuário.',
    risk: 'O usuário sobrescreve variáveis do seu código (ex.: $admin = 1) só mandando o nome no formulário.',
    fix: 'Leia cada campo de forma explícita e valide.',
    after: "$nome = trim($_POST['nome'] ?? '');"
  });
  P.push({
    id: 'PHP-UPLOAD', langs: ['php'], sev: 'media', title: 'Upload de arquivo', cwe: 'CWE-434', owasp: A04(),
    re: /move_uploaded_file\s*\(/,
    msg: 'Arquivo enviado pelo usuário é salvo no servidor.',
    risk: 'Sem validação, o atacante envia um .php e o executa acessando a URL (controle total do servidor).',
    fix: 'Valide a extensão e o tipo real (finfo), limite o tamanho, gere um nome novo aleatório e salve fora da pasta pública.'
  });
  P.push({
    id: 'PHP-ERRORS', langs: ['php'], sev: 'media', title: 'Erros exibidos ao visitante', cwe: 'CWE-209', owasp: A05,
    re: /display_errors['"]?\s*[,=]\s*['"]?(1|On|true)/i,
    msg: 'display_errors ligado.',
    risk: 'Mensagens de erro mostram caminhos, trechos de SQL e senhas de conexão, o que ajuda o atacante.',
    fix: 'Em produção use display_errors=Off e log_errors=On.'
  });
  P.push({
    id: 'PHP-REMOTE', langs: ['php'], sev: 'alta', title: 'Acesso a arquivo/URL do usuário', cwe: 'CWE-918', owasp: A01,
    re: /\b(file_get_contents|fopen|readfile|curl_init|file_put_contents|unlink)\s*\(\s*\$_(GET|POST|REQUEST)/,
    msg: 'Função de arquivo/rede recebe direto dado do usuário.',
    risk: 'Permite ler arquivos do servidor (path traversal), acessar a rede interna (SSRF) ou apagar arquivos.',
    fix: 'Aceite só nomes de uma lista permitida e monte o caminho a partir de uma pasta fixa com basename().'
  });
  P.push({
    id: 'PHP-REDIRECT', langs: ['php'], sev: 'media', title: 'Redirecionamento aberto', cwe: 'CWE-601', owasp: A01,
    re: /header\s*\(\s*["']Location:[^)]*\$_(GET|POST|REQUEST)/i,
    msg: 'Destino do redirecionamento vem do usuário.',
    risk: 'O atacante envia um link do seu domínio que leva a um site falso (phishing).',
    fix: 'Use uma lista de destinos permitidos ou aceite só caminhos internos.'
  });

  /* ===== PYTHON ===== */
  P.push({
    id: 'PY-SQLI', langs: ['python'], sev: 'critica', title: 'Injeção de SQL', cwe: 'CWE-89', owasp: A03,
    re: /\.(execute|executemany|raw|read_sql|read_sql_query)\s*\(\s*(f["']|["'][^"']*["']\s*(%|\+|\.format)|[^,)]*\+)/,
    test: function (l) { return SQLV.test(l); },
    msg: 'Consulta SQL montada juntando texto com variáveis.',
    risk: "Quem controla a variável controla a consulta: ' OR 1=1 -- expõe todos os registros e pode apagar tabelas.",
    fix: 'Passe os valores como parâmetros do driver, separados do texto SQL.',
    after: 'cursor.execute("SELECT * FROM usuarios WHERE email = %s", (email,))'
  });
  P.push({
    id: 'PY-EXEC', langs: ['python'], sev: 'alta', title: 'Execução dinâmica de código', cwe: 'CWE-95', owasp: A03,
    re: /(^|[^.\w])(eval|exec)\s*\(/,
    msg: 'eval()/exec() executam texto como código Python.',
    risk: 'Se o texto contiver qualquer dado do usuário, ele executa código no seu servidor.',
    fix: 'Use ast.literal_eval para dados simples ou json.loads; para escolher ações use um dicionário de funções.',
    after: 'import ast\ndados = ast.literal_eval(texto)'
  });
  P.push({
    id: 'PY-SHELL', langs: ['python'], sev: 'critica', title: 'Injeção de comando', cwe: 'CWE-78', owasp: A03,
    re: /subprocess\.\w+\([^)]*shell\s*=\s*True|os\.(system|popen)\s*\(/,
    msg: 'Comando executado por um shell.',
    risk: 'Se alguma parte do comando vier do usuário, um ";" ou "&&" executa outro comando no servidor.',
    fix: 'Passe os argumentos em lista e sem shell.',
    after: 'subprocess.run(["ls", "-l", pasta], check=True)'
  });
  P.push({
    id: 'PY-DESER', langs: ['python'], sev: 'alta', title: 'Desserialização insegura', cwe: 'CWE-502', owasp: A08,
    re: /\b(pickle|cPickle|dill|shelve)\.loads?\s*\(|yaml\.load\s*\((?![^)]*Loader\s*=\s*(yaml\.)?(Safe|CSafe)Loader)/,
    msg: 'Carrega objetos de dados que podem vir de fora.',
    risk: 'pickle e yaml.load executam código embutido no arquivo: abrir um dado malicioso entrega o servidor ao atacante.',
    fix: 'Use JSON ou yaml.safe_load; nunca carregue pickle de fonte não confiável.',
    after: 'dados = yaml.safe_load(texto)'
  });
  P.push({
    id: 'PY-DEBUG', langs: ['python'], sev: 'alta', title: 'Modo debug ligado', cwe: 'CWE-489', owasp: A05,
    re: /\.run\s*\([^)]*debug\s*=\s*True|^\s*DEBUG\s*=\s*True/,
    msg: 'debug=True no servidor.',
    risk: 'O depurador do Flask/Django permite executar código Python pelo navegador, e as páginas de erro expõem configurações e senhas.',
    fix: 'Desligue em produção e leia o valor de uma variável de ambiente.',
    after: "DEBUG = os.environ.get('DEBUG') == '1'"
  });
  P.push({
    id: 'PY-HASH', langs: ['python'], sev: 'media', raise: PASS, title: 'Hash fraco (MD5 / SHA-1)', cwe: 'CWE-328', owasp: A02,
    re: /hashlib\.(md5|sha1)\s*\(/,
    msg: 'Algoritmo de hash quebrado.',
    risk: 'Senhas protegidas por MD5/SHA-1 são quebradas em segundos com tabelas prontas.',
    fix: 'Para senhas use bcrypt, argon2 ou hashlib.scrypt. Para integridade use sha256.',
    after: 'import bcrypt\nhash = bcrypt.hashpw(senha.encode(), bcrypt.gensalt(12))'
  });
  P.push({
    id: 'PY-TEMPLATE', langs: ['python'], sev: 'alta', title: 'Template sem escape / injeção de template', cwe: 'CWE-79', owasp: A03,
    re: /render_template_string\s*\(|\|\s*safe\b|mark_safe\s*\(/,
    msg: 'Conteúdo marcado como seguro ou template montado em texto.',
    risk: 'Dados do usuário viram HTML (XSS) ou até código do template (SSTI, que leva à execução remota).',
    fix: 'Use render_template com arquivo fixo e deixe o escape automático ligado; evite |safe em dado do usuário.'
  });
  P.push({
    id: 'PY-RANDOM', langs: ['python'], sev: 'alta', title: 'Aleatoriedade fraca', cwe: 'CWE-338', owasp: A02,
    re: /\brandom\.(random|randint|choice|choices|getrandbits)\s*\(/,
    test: function (l) { return TOKENISH.test(l); },
    msg: 'random usado para gerar algo sensível.',
    risk: 'O módulo random é previsível: o atacante deduz os próximos tokens ou códigos.',
    fix: 'Use o módulo secrets.',
    after: 'import secrets\ntoken = secrets.token_urlsafe(32)'
  });
  P.push({
    id: 'PY-HOSTS', langs: ['python'], sev: 'media', title: 'Django aceitando qualquer host', cwe: 'CWE-644', owasp: A05,
    re: /ALLOWED_HOSTS\s*=\s*\[\s*["']\*["']/,
    msg: "ALLOWED_HOSTS = ['*'].",
    risk: 'Permite ataques de Host header (envenenamento de links de redefinição de senha, cache).',
    fix: 'Liste só os domínios do seu site.',
    after: "ALLOWED_HOSTS = ['meusite.com.br']"
  });
  P.push({
    id: 'PY-PATH', langs: ['python'], sev: 'alta', title: 'Acesso a arquivo com caminho do usuário', cwe: 'CWE-22', owasp: A01,
    re: /\b(open|send_file|send_from_directory)\s*\([^)]*request\.(args|form|values|json|files|view_args)/,
    msg: 'Caminho de arquivo vem da requisição.',
    risk: 'Com ../ o atacante lê arquivos fora da pasta prevista (código, chaves, banco).',
    fix: 'Use send_from_directory com pasta fixa e secure_filename no nome.',
    after: 'from werkzeug.utils import secure_filename\nreturn send_from_directory(PASTA, secure_filename(nome))'
  });

  /* ===== JAVA ===== */
  P.push({
    id: 'JV-SQLI', langs: ['java'], sev: 'critica', title: 'Injeção de SQL', cwe: 'CWE-89', owasp: A03,
    re: /(createStatement|executeQuery|executeUpdate|execute|prepareStatement|createQuery|createNativeQuery)\s*\(.*"\s*\+|"\s*(SELECT|INSERT|UPDATE|DELETE)\b[^"]*"\s*\+/i,
    msg: 'Consulta SQL concatenada com variáveis.',
    risk: "Quem controla a variável controla a consulta: ' OR '1'='1 burla login e expõe o banco inteiro.",
    fix: 'Use PreparedStatement (ou parâmetros nomeados do JPA).',
    after: 'PreparedStatement ps = con.prepareStatement("SELECT * FROM usuarios WHERE email = ?");\nps.setString(1, email);'
  });
  P.push({
    id: 'JV-CMD', langs: ['java'], sev: 'alta', title: 'Execução de comando do sistema', cwe: 'CWE-78', owasp: A03,
    re: /Runtime\.getRuntime\(\)\.exec\s*\(|new\s+ProcessBuilder\s*\(/,
    msg: 'Chamada de comando do sistema.',
    risk: 'Se algum argumento vier do usuário, ele executa comandos no servidor.',
    fix: 'Evite comandos externos; se indispensável, use ProcessBuilder com lista de argumentos fixos e valide cada valor contra uma lista.'
  });
  P.push({
    id: 'JV-DESER', langs: ['java'], sev: 'alta', title: 'Desserialização insegura', cwe: 'CWE-502', owasp: A08,
    re: /\bObjectInputStream\b|\.readObject\s*\(/,
    msg: 'Desserialização nativa do Java.',
    risk: 'Objetos montados pelo atacante podem executar código ao serem lidos (gadget chains).',
    fix: 'Troque por JSON (Jackson/Gson) ou aplique ObjectInputFilter com lista de classes permitidas.'
  });
  P.push({
    id: 'JV-HASH', langs: ['java'], sev: 'media', raise: PASS, title: 'Hash fraco (MD5 / SHA-1)', cwe: 'CWE-328', owasp: A02,
    re: /MessageDigest\.getInstance\(\s*"(MD5|SHA-?1)"\s*\)/i,
    msg: 'Algoritmo de hash quebrado.',
    risk: 'Senhas protegidas por MD5/SHA-1 são quebradas em segundos.',
    fix: 'Para senhas use BCrypt/Argon2 (Spring Security PasswordEncoder). Para integridade use SHA-256.',
    after: 'PasswordEncoder enc = new BCryptPasswordEncoder(12);\nString hash = enc.encode(senha);'
  });
  P.push({
    id: 'JV-RANDOM', langs: ['java'], sev: 'media', title: 'Aleatoriedade fraca', cwe: 'CWE-338', owasp: A02,
    re: /new\s+Random\s*\(|Math\.random\s*\(/, test: function (l) { return TOKENISH.test(l); },
    msg: 'Random/Math.random usado para algo sensível.',
    risk: 'É previsível: o atacante deduz tokens e códigos.',
    fix: 'Use SecureRandom.',
    after: 'SecureRandom r = new SecureRandom();\nbyte[] b = new byte[32];\nr.nextBytes(b);'
  });
  P.push({
    id: 'JV-XXE', langs: ['java'], sev: 'media', title: 'Leitor de XML sem proteção (XXE)', cwe: 'CWE-611', owasp: A05,
    re: /(DocumentBuilderFactory|SAXParserFactory|XMLInputFactory|TransformerFactory)\.newInstance\s*\(/,
    msg: 'Parser XML com configuração padrão.',
    risk: 'Um XML malicioso lê arquivos do servidor ou faz requisições internas (XXE).',
    fix: 'Desative DTDs e entidades externas.',
    after: 'factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);'
  });
  P.push({
    id: 'JV-TRUST', langs: ['java'], sev: 'alta', title: 'Confiança em qualquer certificado', cwe: 'CWE-295', owasp: A02,
    re: /(TrustAllCerts|X509TrustManager|setHostnameVerifier|ALLOW_ALL_HOSTNAME_VERIFIER|NoopHostnameVerifier)/,
    msg: 'Validação de certificado ou hostname personalizada/desligada.',
    risk: 'Permite ataque man-in-the-middle: qualquer um se passa pelo servidor.',
    fix: 'Use a validação padrão do Java e importe a CA no truststore se necessário.'
  });
  P.push({
    id: 'JV-CSRF', langs: ['java'], sev: 'alta', title: 'Proteção CSRF desligada', cwe: 'CWE-352', owasp: A01,
    re: /csrf\(\)\.disable\(\)|csrf\.disable\(\)|csrf\(\s*\w*\s*->\s*\w+\.disable\(\)\s*\)/,
    msg: 'CSRF desativado no Spring Security.',
    risk: 'Outro site faz o navegador do usuário logado executar ações no seu sistema (transferir, apagar, alterar senha).',
    fix: 'Mantenha o CSRF ligado em aplicações com sessão/cookie; desligue só para APIs puramente stateless com token.'
  });
  P.push({
    id: 'JV-CORS', langs: ['java'], sev: 'media', title: 'CORS aberto', cwe: 'CWE-942', owasp: A05,
    re: /@CrossOrigin(\s*\(\s*\))?\s*$|allowedOrigins\s*\(\s*"\*"\s*\)|origins\s*=\s*"\*"/,
    msg: 'Qualquer origem pode chamar a API.',
    risk: 'Qualquer site lê respostas da API pelo navegador do visitante.',
    fix: 'Liste apenas as origens necessárias.',
    after: '@CrossOrigin(origins = "https://meusite.com.br")'
  });

  /* ===== C# ===== */
  P.push({
    id: 'CS-SQLI', langs: ['csharp'], sev: 'critica', title: 'Injeção de SQL', cwe: 'CWE-89', owasp: A03,
    re: /new\s+(Sql|MySql|Npgsql|Oracle)Command\s*\(.*(\+|\$")|(ExecuteSqlRaw|FromSqlRaw|ExecuteSqlCommand)\s*\(\s*\$"|CommandText\s*=\s*(\$"|".*"\s*\+)/,
    msg: 'Consulta SQL montada com variáveis.',
    risk: "Quem controla a variável controla a consulta: ' OR 1=1 -- expõe e destrói dados.",
    fix: 'Use parâmetros (SqlParameter) ou FromSqlInterpolated/ExecuteSqlInterpolated.',
    after: 'var cmd = new SqlCommand("SELECT * FROM Usuarios WHERE Email = @email", con);\ncmd.Parameters.AddWithValue("@email", email);'
  });
  P.push({
    id: 'CS-DESER', langs: ['csharp'], sev: 'alta', title: 'Desserialização insegura', cwe: 'CWE-502', owasp: A08,
    re: /\b(BinaryFormatter|NetDataContractSerializer|SoapFormatter|LosFormatter)\b|TypeNameHandling\.(All|Auto|Objects|Arrays)/,
    msg: 'Serializador que permite execução de código.',
    risk: 'Dados malicioso(s) instanciam classes arbitrárias e executam código no servidor.',
    fix: 'Use System.Text.Json (ou Newtonsoft com TypeNameHandling.None).'
  });
  P.push({
    id: 'CS-HASH', langs: ['csharp'], sev: 'media', raise: PASS, title: 'Hash fraco (MD5 / SHA-1)', cwe: 'CWE-328', owasp: A02,
    re: /\b(MD5|SHA1)\.(Create|HashData)\s*\(|new\s+(MD5|SHA1)CryptoServiceProvider/,
    msg: 'Algoritmo de hash quebrado.',
    risk: 'Senhas protegidas por MD5/SHA-1 são quebradas em segundos.',
    fix: 'Para senhas use PasswordHasher do ASP.NET Identity (PBKDF2) ou BCrypt. Para integridade use SHA-256.'
  });
  P.push({
    id: 'CS-XSS', langs: ['csharp'], sev: 'alta', title: 'XSS: HTML sem escape', cwe: 'CWE-79', owasp: A03,
    re: /Html\.Raw\s*\(|\.InnerHtml\s*=|Response\.Write\s*\(\s*Request/,
    msg: 'Conteúdo escrito como HTML cru.',
    risk: 'Se vier do usuário, executa script no navegador da vítima.',
    fix: 'Deixe o Razor escapar (@valor). Se precisar de HTML, sanitize antes (HtmlSanitizer).'
  });
  P.push({
    id: 'CS-RANDOM', langs: ['csharp'], sev: 'media', title: 'Aleatoriedade fraca', cwe: 'CWE-338', owasp: A02,
    re: /new\s+Random\s*\(/, test: function (l) { return TOKENISH.test(l); },
    msg: 'Random usado para algo sensível.',
    risk: 'É previsível: tokens e códigos podem ser deduzidos.',
    fix: 'Use RandomNumberGenerator.',
    after: 'var bytes = RandomNumberGenerator.GetBytes(32);'
  });
  P.push({
    id: 'CS-PROC', langs: ['csharp'], sev: 'alta', title: 'Injeção de comando', cwe: 'CWE-78', owasp: A03,
    re: /Process\.Start\s*\(.*(\+|\$")/,
    msg: 'Processo iniciado com argumentos concatenados.',
    risk: 'Se algum trecho vier do usuário, ele executa outros comandos no servidor.',
    fix: 'Use ProcessStartInfo com ArgumentList e valide os valores contra uma lista.'
  });
  P.push({
    id: 'CS-CORS', langs: ['csharp'], sev: 'media', title: 'CORS aberto', cwe: 'CWE-942', owasp: A05,
    re: /AllowAnyOrigin\s*\(\s*\)/,
    msg: 'Qualquer origem pode chamar a API.',
    risk: 'Qualquer site lê respostas da API pelo navegador do visitante.',
    fix: 'Use WithOrigins("https://meusite.com.br").'
  });
  P.push({
    id: 'CS-VALIDATE', langs: ['csharp'], sev: 'alta', title: 'Validação de segurança desligada', cwe: 'CWE-20', owasp: A05,
    re: /ValidateRequest\s*=\s*"?false|\[ValidateInput\(\s*false\s*\)\]/,
    msg: 'A validação de entrada do ASP.NET foi desativada.',
    risk: 'Scripts enviados em formulários passam direto, facilitando XSS.',
    fix: 'Mantenha a validação ligada e escape a saída.'
  });

  /* ===== GO ===== */
  P.push({
    id: 'GO-SQLI', langs: ['go'], sev: 'critica', title: 'Injeção de SQL', cwe: 'CWE-89', owasp: A03,
    re: /\.(Query|QueryRow|Exec|QueryContext|ExecContext|Prepare)\w*\s*\(\s*(\w+\s*,\s*)?(fmt\.Sprintf\s*\(|"[^"]*"\s*\+)/,
    test: function (l) { return SQLV.test(l); },
    msg: 'Consulta SQL montada com Sprintf ou concatenação.',
    risk: "Quem controla a variável controla a consulta: ' OR 1=1 -- expõe e destrói dados.",
    fix: 'Use placeholders ($1, ?) e passe os valores como argumentos.',
    after: 'row := db.QueryRow("SELECT id FROM usuarios WHERE email = $1", email)'
  });
  P.push({
    id: 'GO-CMD', langs: ['go'], sev: 'alta', title: 'Injeção de comando', cwe: 'CWE-78', owasp: A03,
    re: /exec\.Command(Context)?\s*\(.*"(sh|bash|cmd)"\s*,\s*"(-c|\/c)"/,
    msg: 'Comando executado dentro de um shell.',
    risk: 'Se algum trecho vier do usuário, ";" ou "&&" executam outros comandos.',
    fix: 'Chame o programa direto, com cada argumento separado.',
    after: 'exec.Command("ls", "-l", pasta)'
  });
  P.push({
    id: 'GO-HASH', langs: ['go'], sev: 'media', raise: PASS, title: 'Hash fraco (MD5 / SHA-1)', cwe: 'CWE-328', owasp: A02,
    re: /\b(md5|sha1)\.(New|Sum)\s*\(/,
    msg: 'Algoritmo de hash quebrado.',
    risk: 'Senhas protegidas por MD5/SHA-1 são quebradas em segundos.',
    fix: 'Para senhas use bcrypt (golang.org/x/crypto/bcrypt). Para integridade use sha256.',
    after: 'hash, _ := bcrypt.GenerateFromPassword([]byte(senha), 12)'
  });
  P.push({
    id: 'GO-RANDOM', langs: ['go'], sev: 'alta', title: 'Aleatoriedade fraca', cwe: 'CWE-338', owasp: A02,
    re: /\brand\.(Int|Intn|Int63|Read|Seed)\s*\(/, test: function (l) { return TOKENISH.test(l); },
    msg: 'math/rand usado para algo sensível.',
    risk: 'É previsível: tokens e códigos podem ser deduzidos.',
    fix: 'Use crypto/rand.',
    after: 'b := make([]byte, 32)\n_, _ = rand.Read(b) // crypto/rand'
  });
  P.push({
    id: 'GO-PATH', langs: ['go'], sev: 'alta', title: 'Acesso a arquivo com caminho do usuário', cwe: 'CWE-22', owasp: A01,
    re: /(ioutil\.ReadFile|os\.(Open|ReadFile)|http\.ServeFile)\s*\([^)]*r\.(URL|FormValue)/,
    msg: 'Caminho de arquivo vem da requisição.',
    risk: 'Com ../ o atacante lê arquivos fora da pasta prevista.',
    fix: 'Use filepath.Base no nome e confirme que o caminho final está dentro da pasta permitida.'
  });
  P.push({
    id: 'GO-TEMPLATE', langs: ['go'], sev: 'media', title: 'Template sem escape', cwe: 'CWE-79', owasp: A03,
    re: /template\.(HTML|JS|URL)\s*\(/,
    msg: 'Conversão que desliga o escape do html/template.',
    risk: 'Se o conteúdo vier do usuário, vira XSS.',
    fix: 'Deixe o html/template escapar automaticamente; sanitize antes se precisar de HTML.'
  });

  /* ===== RUBY / RAILS ===== */
  P.push({
    id: 'RB-SQLI', langs: ['ruby'], sev: 'critica', title: 'Injeção de SQL', cwe: 'CWE-89', owasp: A03,
    re: /\.(where|find_by_sql|execute|order|group|joins|select|having)\s*\(?\s*"[^"]*#\{|\.where\s*\(\s*["'][^"']*["']\s*\+/,
    msg: 'Consulta montada com interpolação de texto.',
    risk: "Quem controla a variável controla a consulta: ' OR 1=1 -- expõe e destrói dados.",
    fix: 'Use placeholders ou hash de condições.',
    after: 'User.where("email = ?", email)\n# ou\nUser.where(email: email)'
  });
  P.push({
    id: 'RB-CMD', langs: ['ruby'], sev: 'critica', title: 'Injeção de comando', cwe: 'CWE-78', owasp: A03,
    re: /(\bsystem|\bexec|%x|`)[^\n]*#\{|\bsystem\s*\(\s*params|IO\.popen\s*\(|Open3\.\w+\s*\([^)]*#\{/,
    msg: 'Comando do sistema montado com interpolação.',
    risk: 'Um valor como  ; rm -rf /  vira parte do comando e executa no servidor.',
    fix: 'Passe os argumentos separados (system("ls", "-l", pasta)) e valide contra uma lista.'
  });
  P.push({
    id: 'RB-EVAL', langs: ['ruby'], sev: 'alta', title: 'Execução dinâmica de código', cwe: 'CWE-95', owasp: A03,
    re: /\b(eval|instance_eval|class_eval)\s*\(|\.(send|public_send|constantize)\s*\(?\s*(params|request)/,
    msg: 'Código ou método escolhido a partir de texto.',
    risk: 'Se vier do usuário, ele chama qualquer método (inclusive perigosos) ou executa código Ruby.',
    fix: 'Escolha a ação por uma lista fixa de nomes permitidos.'
  });
  P.push({
    id: 'RB-DESER', langs: ['ruby'], sev: 'alta', title: 'Desserialização insegura', cwe: 'CWE-502', owasp: A08,
    re: /Marshal\.load|YAML\.load\s*\((?![^)]*safe)|Oj\.load/,
    msg: 'Carrega objetos de dados que podem vir de fora.',
    risk: 'Marshal/YAML.load executam código embutido nos dados.',
    fix: 'Use JSON.parse ou YAML.safe_load.'
  });
  P.push({
    id: 'RB-XSS', langs: ['ruby'], sev: 'media', title: 'HTML sem escape', cwe: 'CWE-79', owasp: A03,
    re: /\.html_safe\b|\braw\s*[(@\w]|<%==/,
    msg: 'Conteúdo marcado como HTML seguro.',
    risk: 'Se vier do usuário, executa script no navegador da vítima.',
    fix: 'Remova html_safe/raw e deixe o Rails escapar, ou use sanitize().'
  });
  P.push({
    id: 'RB-MASS', langs: ['ruby'], sev: 'alta', title: 'Atribuição em massa', cwe: 'CWE-915', owasp: A04(),
    re: /params\.permit!|\.permit!\b/,
    msg: 'permit! libera todos os campos enviados.',
    risk: 'O usuário inclui campos extras (admin: true, saldo) e eles são gravados.',
    fix: 'Liste os campos permitidos.',
    after: 'params.require(:usuario).permit(:nome, :email)'
  });
  P.push({
    id: 'RB-CSRF', langs: ['ruby'], sev: 'alta', title: 'Proteção CSRF desligada', cwe: 'CWE-352', owasp: A01,
    re: /skip_before_action\s*:verify_authenticity_token|protect_from_forgery\s+with:\s*:null_session|skip_forgery_protection/,
    msg: 'Verificação de token CSRF desativada.',
    risk: 'Outro site faz o navegador do usuário logado executar ações no seu sistema.',
    fix: 'Mantenha a proteção ligada; desative só em APIs com autenticação por token.'
  });
  P.push({
    id: 'RB-REDIRECT', langs: ['ruby'], sev: 'media', title: 'Redirecionamento aberto', cwe: 'CWE-601', owasp: A01,
    re: /redirect_to\s*\(?\s*params/,
    msg: 'Destino do redirecionamento vem do usuário.',
    risk: 'O atacante envia um link do seu domínio que leva a um site falso (phishing).',
    fix: 'Use uma lista de destinos permitidos ou only_path: true.'
  });

  /* ===== SQL ===== */
  P.push({
    id: 'SQL-GRANT', langs: ['sql'], sev: 'media', title: 'Privilégio excessivo', cwe: 'CWE-250', owasp: A01,
    re: /\bGRANT\s+ALL\b/i,
    msg: 'GRANT ALL concede todos os poderes.',
    risk: 'Se essa conta for invadida (ou sofrer SQL injection), o atacante pode apagar, criar e alterar tudo.',
    fix: 'Conceda só o necessário (SELECT, INSERT, UPDATE) nas tabelas que a aplicação usa.',
    after: 'GRANT SELECT, INSERT, UPDATE ON app.pedidos TO app_user;'
  });
  P.push({
    id: 'SQL-PASS', langs: ['sql'], sev: 'alta', title: 'Senha escrita no script', cwe: 'CWE-798', owasp: A07,
    re: /(?:IDENTIFIED\s+BY|PASSWORD\s*=?)\s*['"]([^'"]{3,})['"]/i,
    redact: function (m) { return [m[1]]; },
    msg: 'Senha de usuário do banco escrita no script.',
    risk: 'Quem acessar o script ou o repositório conhece a senha do banco.',
    fix: 'Crie o usuário com senha gerada e guardada em cofre/variável de ambiente, fora do repositório.'
  });
  P.push({
    id: 'SQL-HOST', langs: ['sql'], sev: 'media', title: 'Usuário aceito de qualquer host', cwe: 'CWE-284', owasp: A01,
    re: /'[\w.-]+'@'%'/,
    msg: "Usuário criado com host '%'.",
    risk: 'A conta pode ser usada de qualquer lugar da internet.',
    fix: "Restrinja ao IP/host da aplicação (por exemplo 'app'@'10.0.0.5')."
  });
  P.push({
    id: 'SQL-HASH', langs: ['sql'], sev: 'media', title: 'Hash fraco', cwe: 'CWE-328', owasp: A02,
    re: /\b(md5|sha1)\s*\(/i,
    msg: 'MD5/SHA-1 no banco.',
    risk: 'Senhas assim são quebradas em segundos.',
    fix: 'Faça o hash com bcrypt/argon2 na aplicação e grave só o resultado.'
  });

  /* ===== TYPESCRIPT / JSX (quando não dá para montar AST) ===== */
  var DYN = '(`[^`]*\\$\\{|["\'][^"\']*["\']\\s*\\+)';
  P.push({
    id: 'TS-EVAL', langs: ['ts'], sev: 'critica', title: 'Execução dinâmica de código', cwe: 'CWE-95', owasp: A03,
    re: /(^|[^.\w])eval\s*\(|new\s+Function\s*\(/,
    msg: 'Texto executado como código.',
    risk: 'Se vier do usuário, ele executa código dentro da sua aplicação.',
    fix: 'Use JSON.parse para dados e funções mapeadas para ações.'
  });
  P.push({
    id: 'TS-XSS', langs: ['ts'], sev: 'alta', title: 'Injeção de HTML (XSS)', cwe: 'CWE-79', owasp: A03,
    re: /\.(innerHTML|outerHTML)\s*\+?=\s*(?:[^"'`\s;]|`[^`]*\$\{)|dangerouslySetInnerHTML|document\.write\s*\(|insertAdjacentHTML\s*\(|bypassSecurityTrust(Html|Script|Url|ResourceUrl)\s*\(/,
    msg: 'HTML inserido sem sanitização.',
    risk: 'Se o conteúdo tiver <script> ou onerror=, o código roda no navegador de quem abrir a página.',
    fix: 'Use textContent (ou o escape automático do React/Angular). Se precisar de HTML, sanitize com DOMPurify.',
    after: 'elemento.textContent = valor;\n// ou: <div>{valor}</div> no React'
  });
  P.push({
    id: 'TS-SQLI', langs: ['ts'], sev: 'critica', title: 'Injeção de SQL', cwe: 'CWE-89', owasp: A03,
    re: new RegExp('(query|execute|exec|raw|\\$queryRawUnsafe)\\s*\\(\\s*' + DYN), test: function (l) { return SQLV.test(l); },
    msg: 'Consulta SQL montada com variáveis.',
    risk: "Quem controla a variável controla a consulta: ' OR 1=1 -- expõe e destrói dados.",
    fix: 'Use consultas parametrizadas.',
    after: "await db.query('SELECT * FROM usuarios WHERE email = $1', [email]);"
  });
  P.push({
    id: 'TS-CMD', langs: ['ts'], sev: 'critica', title: 'Injeção de comando', cwe: 'CWE-78', owasp: A03,
    re: new RegExp('\\b(exec|execSync)\\s*\\(\\s*' + DYN),
    msg: 'Comando do sistema montado com variáveis.',
    risk: 'Um valor como  ; rm -rf /  executa no servidor.',
    fix: 'Use execFile/spawn com argumentos em lista, sem shell.'
  });
  P.push({
    id: 'TS-STORAGE', langs: ['ts'], sev: 'media', title: 'Credencial no localStorage', cwe: 'CWE-922', owasp: A02,
    re: /(localStorage|sessionStorage)\.setItem\(\s*["'][^"']*(token|jwt|senha|password|secret)/i,
    msg: 'Token ou senha guardado no navegador.',
    risk: 'Qualquer script da página (inclusive um XSS) lê esse valor.',
    fix: 'Prefira cookie HttpOnly + Secure + SameSite definido pelo servidor.'
  });
  P.push({
    id: 'TS-RANDOM', langs: ['ts'], sev: 'alta', title: 'Aleatoriedade fraca', cwe: 'CWE-338', owasp: A02,
    re: /Math\.random\s*\(/, test: function (l) { return TOKENISH.test(l); },
    msg: 'Math.random usado para algo sensível.',
    risk: 'É previsível: tokens e códigos podem ser deduzidos.',
    fix: 'Use crypto.getRandomValues ou crypto.randomBytes.'
  });
  P.push({
    id: 'TS-HASH', langs: ['ts'], sev: 'media', title: 'Hash fraco (MD5 / SHA-1)', cwe: 'CWE-328', owasp: A02,
    re: /createHash\(\s*["'](md5|sha-?1)["']\)/i,
    msg: 'Algoritmo de hash quebrado.',
    risk: 'Senhas protegidas por MD5/SHA-1 são quebradas em segundos.',
    fix: 'Para senhas use bcrypt/argon2; para integridade use sha256.'
  });
  P.push({
    id: 'TS-CORS', langs: ['ts'], sev: 'media', title: 'CORS aberto', cwe: 'CWE-942', owasp: A05,
    re: /origin\s*:\s*["']\*["']|\bcors\(\s*\)/,
    msg: 'Qualquer origem pode chamar a API.',
    risk: 'Qualquer site lê respostas da API pelo navegador do visitante.',
    fix: 'Liste apenas as origens necessárias.'
  });

  /* ===== HTML (front-end) ===== */
  function html(id, sev, title, re, test, msg, risk, fix, cwe, owasp, after) {
    P.push({ id: id, langs: ['html'], sev: sev, title: title, re: re, file: true, test: test, msg: msg, risk: risk, fix: fix, cwe: cwe, owasp: owasp, after: after });
  }
  html('HTML-BLANK', 'media', 'Link abre nova aba sem proteção', /<a\b[^>]*\btarget\s*=\s*["']?_blank["']?[^>]*>/gi,
    function (m) { return !/rel\s*=\s*["'][^"']*(noopener|noreferrer)/i.test(m[0]); },
    'Link com target="_blank" sem rel="noopener".',
    'A página aberta consegue mexer na sua aba (window.opener) e redirecioná-la para um site falso (tabnabbing).',
    'Acrescente rel="noopener noreferrer".', 'CWE-1022', A05, '<a href="..." target="_blank" rel="noopener noreferrer">');
  html('HTML-SRI', 'media', 'Script externo sem verificação', /<script\b[^>]*\bsrc\s*=\s*["']https?:\/\/[^"']+["'][^>]*>/gi,
    function (m) { return !/\bintegrity\s*=/i.test(m[0]); },
    'Script de outro domínio sem integrity (SRI).',
    'Se o CDN for invadido ou o arquivo trocado, o código malicioso roda na sua página com acesso a tudo que o usuário digita.',
    'Adicione integrity (hash) e crossorigin, ou hospede o arquivo no seu servidor.', 'CWE-829', A08,
    '<script src="https://cdn.exemplo.com/lib.js" integrity="sha384-..." crossorigin="anonymous"></script>');
  html('HTML-MIXED', 'alta', 'Recurso carregado sem HTTPS', /<(script|link|iframe|form)\b[^>]*\b(src|href|action)\s*=\s*["']http:\/\/(?!localhost|127\.)[^"']+["']/gi,
    null, 'Recurso ou formulário usando http://.',
    'O conteúdo pode ser alterado no caminho (código injetado em script) e dados de formulário viajam em texto puro.',
    'Troque para https://.', 'CWE-319', A02);
  html('HTML-FORM-PASS', 'alta', 'Formulário de senha sem POST', /<form\b[^>]*>[\s\S]*?<\/form>/gi,
    function (m) { return /type\s*=\s*["']?password/i.test(m[0]) && !/<form\b[^>]*method\s*=\s*["']?post/i.test(m[0]); },
    'Formulário com campo de senha sem method="post".',
    'Sem method, o padrão é GET: a senha vai na URL e fica em histórico do navegador, logs do servidor e cabeçalho Referer.',
    'Use method="post" (e HTTPS).', 'CWE-598', A02, '<form method="post" action="/login" autocomplete="on">');
  html('HTML-PASSTEXT', 'media', 'Campo de senha visível', /<input\b[^>]*\bname\s*=\s*["']?(password|senha|pass|passwd)["']?[^>]*>/gi,
    function (m) { return !/type\s*=\s*["']?password/i.test(m[0]); },
    'Campo de senha que não é type="password".',
    'A senha aparece na tela (ombro, gravação) e o navegador não oferece o gerenciador de senhas.',
    'Use type="password".', 'CWE-549', A07, '<input type="password" name="senha" autocomplete="current-password">');
  html('HTML-IFRAME', 'baixa', 'iframe sem sandbox', /<iframe\b(?![^>]*\bsandbox)[^>]*>/gi, null,
    'iframe sem atributo sandbox.',
    'O conteúdo incorporado pode abrir popups, redirecionar a página principal e rodar scripts com poderes demais.',
    'Acrescente sandbox e libere só o necessário.', 'CWE-1021', A05, '<iframe src="..." sandbox="allow-scripts"></iframe>');
  html('HTML-INLINE', 'baixa', 'Evento inline', /\son(click|load|error|mouseover|submit|focus|change|keyup|keydown)\s*=\s*["'][^"']+["']/gi, null,
    'Evento escrito direto no HTML (onclick=...).',
    'Impede o uso de Content-Security-Policy rigorosa e facilita XSS, porque qualquer HTML injetado já traz código executável.',
    'Use addEventListener no JavaScript.', 'CWE-79', A05, "botao.addEventListener('click', funcao);");
  html('HTML-JSURL', 'media', 'URL javascript:', /\b(href|src|action)\s*=\s*["']\s*javascript:/gi, null,
    'Endereço começando com javascript:.',
    'Executa código ao clicar e burla várias defesas de CSP; com dados do usuário vira XSS.',
    'Use um botão com addEventListener.', 'CWE-79', A03);
  html('HTML-COMMENT', 'media', 'Informação sensível em comentário', /<!--[\s\S]*?(senha|password|passwd|token|secret|chave|api[_-]?key)[\s\S]*?-->/gi, null,
    'Comentário HTML menciona senha, token ou chave.',
    'Todo visitante vê comentários com "Exibir código-fonte". É comum esquecerem credenciais de teste ali.',
    'Apague o comentário e troque qualquer credencial que tenha aparecido.', 'CWE-615', A05);
  html('HTML-CSP', 'baixa', 'Sem Content-Security-Policy', /<head\b[^>]*>/i,
    function (m, code) { return /<script/i.test(code) && !/Content-Security-Policy/i.test(code); },
    'A página tem scripts, mas nenhuma política de segurança de conteúdo (CSP).',
    'Se algum XSS escapar, o navegador não tem uma segunda barreira para bloquear scripts de origem desconhecida.',
    'Envie o cabeçalho Content-Security-Policy pelo servidor (ou meta equivalente).', 'CWE-693', A05,
    '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\'">');

  function A04() { return 'A04:2021 Design inseguro'; }

  CS.addPatterns(P);
})(typeof module === 'object' && module.exports ? require('./analyzer.js') : window.ChefSistem);


;/* ===== rules-config.js ===== */
/* Chef Sistem — regras para arquivos de configuração e dependências:
   Dockerfile, docker-compose, .env, nginx.conf, package.json e requirements.txt.
   A base de dependências vulneráveis é pequena e fixa (offline): ela NÃO substitui "npm audit" nem "pip-audit". */
(function (CS) {
  'use strict';
  var A02 = 'A02:2021 Falhas criptográficas', A05 = 'A05:2021 Configuração incorreta de segurança',
      A06 = 'A06:2021 Componentes vulneráveis e desatualizados', A07 = 'A07:2021 Falhas de identificação e autenticação',
      A08 = 'A08:2021 Falhas de integridade de software e dados';
  var SECRET_KEY = /(pass(word|wd)?|secret|token|api[_-]?key|private[_-]?key|access[_-]?key|senha)/i;
  var P = [];

  function ver(v) {                       // "^4.17.15" -> [4,17,15]
    var m = String(v).match(/(\d+)(?:\.(\d+))?(?:\.(\d+))?/);
    return m ? [+m[1], +(m[2] || 0), +(m[3] || 0)] : null;
  }
  function lt(a, b) { for (var i = 0; i < 3; i++) { if (a[i] !== b[i]) return a[i] < b[i]; } return false; }
  function lineOf(lines, re) { for (var i = 0; i < lines.length; i++) if (re.test(lines[i])) return i + 1; return 1; }

  /* ===== Dockerfile ===== */
  P.push({
    id: 'DOCK-ROOT', langs: ['docker'], sev: 'media', title: 'Contêiner executa como root', cwe: 'CWE-250', owasp: A05,
    scan: function (code, lines) {
      var last = -1, user = null;
      lines.forEach(function (l, i) { if (/^\s*FROM\b/i.test(l)) last = i + 1; var m = l.match(/^\s*USER\s+(\S+)/i); if (m) user = m[1]; });
      if (last > 0 && (!user || /^(root|0)(:|$)/.test(user))) return [{ line: last }];
      return [];
    },
    msg: 'Nenhum usuário comum definido: o processo roda como root dentro do contêiner.',
    risk: 'Se a aplicação for invadida, o atacante já entra com poderes de administrador e fica mais perto de escapar do contêiner.',
    fix: 'Crie um usuário sem privilégios e use USER antes do comando final.',
    after: 'RUN addgroup -S app && adduser -S app -G app\nUSER app'
  });
  P.push({
    id: 'DOCK-LATEST', langs: ['docker'], sev: 'baixa', title: 'Imagem sem versão fixa', cwe: 'CWE-1104', owasp: A06,
    re: /^\s*FROM\s+(?!scratch)(\S+?)(:latest)?(\s+AS\s+\S+)?\s*$/i,
    test: function (l, m) { return !!m[2] || !/[:@]/.test(m[1]); },
    msg: 'A imagem base usa a tag latest (ou nenhuma tag).',
    risk: 'A cada build a base pode mudar sem aviso, trazendo falhas novas ou quebrando o sistema; fica impossível reproduzir uma versão antiga.',
    fix: 'Fixe a versão (ou o digest sha256) da imagem.', after: 'FROM node:22.11-alpine'
  });
  P.push({
    id: 'DOCK-CURLSH', langs: ['docker'], sev: 'alta', title: 'Script baixado e executado direto', cwe: 'CWE-494', owasp: A08,
    re: /(curl|wget)\b[^|]*\|\s*(sudo\s+)?(ba)?sh\b/i,
    msg: 'Baixa um script da internet e executa na hora (curl | sh).',
    risk: 'Se o servidor de origem for comprometido, código malicioso entra na imagem sem nenhuma verificação.',
    fix: 'Baixe o arquivo, confira o hash (sha256sum -c) e só então execute; prefira pacotes oficiais.'
  });
  P.push({
    id: 'DOCK-ADDURL', langs: ['docker'], sev: 'media', title: 'ADD com endereço remoto', cwe: 'CWE-494', owasp: A08,
    re: /^\s*ADD\s+https?:\/\//i,
    msg: 'ADD baixa arquivo de uma URL sem verificar integridade.',
    risk: 'O conteúdo pode ser trocado no caminho ou na origem.',
    fix: 'Use curl/wget com verificação de hash em um RUN, ou copie o arquivo já validado com COPY.'
  });
  P.push({
    id: 'DOCK-SECRET', langs: ['docker'], sev: 'critica', title: 'Segredo em ENV/ARG', cwe: 'CWE-798', owasp: A07,
    re: /^\s*(ENV|ARG)\s+(\w*(PASS|SECRET|TOKEN|KEY)\w*)\s*[= ]\s*["']?([^\s"'$]{4,})/i,
    redact: function (m) { return [m[4]]; },
    msg: 'Credencial gravada na imagem por ENV/ARG.',
    risk: 'O valor fica no histórico da imagem (docker history) e em todo contêiner criado a partir dela; quem baixar a imagem o enxerga.',
    fix: 'Passe o segredo em tempo de execução (variável do orquestrador, Docker secrets) e nunca no build.'
  });
  P.push({
    id: 'DOCK-INSECURE', langs: ['docker', 'compose'], sev: 'media', title: 'Download sem verificar certificado', cwe: 'CWE-295', owasp: A02,
    re: /(--no-check-certificate|curl\s+[^|\n]*(\s-k\b|--insecure)|--trusted-host|NODE_TLS_REJECT_UNAUTHORIZED\s*[=:]\s*["']?0)/i,
    msg: 'A verificação do certificado HTTPS foi desligada.',
    risk: 'Permite interceptar e alterar o que é baixado ou enviado (man-in-the-middle).',
    fix: 'Remova a opção e instale a CA correta.'
  });
  P.push({
    id: 'DOCK-SSH', langs: ['docker'], sev: 'media', title: 'Porta SSH exposta', cwe: 'CWE-284', owasp: A05,
    re: /^\s*EXPOSE\s+(?:[\d\s]*\b)?22\b/i,
    msg: 'A imagem expõe a porta 22 (SSH).',
    risk: 'Um servidor SSH dentro do contêiner amplia a superfície de ataque e costuma ficar com senhas fracas.',
    fix: 'Use docker exec / kubectl exec para administrar e remova o SSH da imagem.'
  });

  /* ===== docker-compose ===== */
  P.push({
    id: 'COMP-PRIV', langs: ['compose'], sev: 'alta', title: 'Contêiner privilegiado', cwe: 'CWE-250', owasp: A05,
    re: /^\s*privileged\s*:\s*true/i,
    msg: 'privileged: true dá ao contêiner acesso quase total ao servidor.',
    risk: 'Quem invadir esse contêiner consegue sair dele e controlar a máquina inteira.',
    fix: 'Remova e conceda só as capacidades necessárias com cap_add.'
  });
  P.push({
    id: 'COMP-SOCK', langs: ['compose'], sev: 'alta', title: 'docker.sock montado no contêiner', cwe: 'CWE-250', owasp: A05,
    re: /\/var\/run\/docker\.sock/,
    msg: 'O socket do Docker está montado dentro do contêiner.',
    risk: 'Equivale a dar acesso root ao servidor: o contêiner pode criar outros contêineres com tudo liberado.',
    fix: 'Evite montar o socket; se indispensável, use um proxy com permissões mínimas (docker-socket-proxy) e somente leitura.'
  });
  P.push({
    id: 'COMP-HOSTNET', langs: ['compose'], sev: 'media', title: 'Rede do host compartilhada', cwe: 'CWE-668', owasp: A05,
    re: /^\s*network_mode\s*:\s*["']?host/i,
    msg: 'network_mode: host remove o isolamento de rede.',
    risk: 'O contêiner enxerga e abre portas direto no servidor, sem a proteção da rede do Docker.',
    fix: 'Use redes do Compose e publique só as portas necessárias.'
  });
  P.push({
    id: 'COMP-DBPORT', langs: ['compose'], sev: 'media', title: 'Porta de banco publicada', cwe: 'CWE-284', owasp: A05,
    re: /^\s*-\s*["']?(?:\d+\.\d+\.\d+\.\d+:)?(3306|5432|27017|6379|9200|11211)(?::\d+)?["']?\s*$/,
    test: function (l) { return !/127\.0\.0\.1/.test(l); },
    msg: 'Porta de banco/cache publicada para fora do servidor.',
    risk: 'Bancos expostos à internet são varridos por robôs o tempo todo; senha fraca ou ausente significa vazamento total.',
    fix: 'Não publique a porta; deixe o banco só na rede interna do Compose, ou publique em 127.0.0.1.',
    after: '- "127.0.0.1:5432:5432"'
  });
  P.push({
    id: 'COMP-SECRET', langs: ['compose'], sev: 'critica', title: 'Senha escrita no compose', cwe: 'CWE-798', owasp: A07,
    re: /["']?(\w*(PASSWORD|SECRET|TOKEN|API_?KEY|PRIVATE_?KEY)\w*)["']?\s*[:=]\s*["']?([^\s"'$#][^\s"'#]{3,})/i,
    test: function (l, m) { return !/^\$\{/.test(m[3]) && !/^(\*+|changeme|xxx)$/i.test(m[3]); },
    redact: function (m) { return [m[3]]; },
    msg: 'Credencial escrita direto no arquivo do compose.',
    risk: 'O arquivo costuma ir para o repositório; qualquer pessoa com acesso lê as senhas do banco e dos serviços.',
    fix: 'Use ${VARIAVEL} lida de um .env fora do repositório, ou Docker secrets.',
    after: 'POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}'
  });
  P.push({
    id: 'COMP-CAPS', langs: ['compose'], sev: 'media', title: 'Capacidades excessivas', cwe: 'CWE-250', owasp: A05,
    re: /(cap_add\s*:.*\b(ALL|SYS_ADMIN)\b|^\s*-\s*(ALL|SYS_ADMIN)\s*$|seccomp\s*[:=]\s*unconfined|apparmor\s*[:=]\s*unconfined)/i,
    msg: 'Capacidades do kernel ou proteções desligadas no contêiner.',
    risk: 'Facilita a fuga do contêiner para o servidor.',
    fix: 'Conceda só as capacidades estritamente necessárias e mantenha seccomp/apparmor padrão.'
  });
  P.push({
    id: 'COMP-LATEST', langs: ['compose'], sev: 'baixa', title: 'Imagem sem versão fixa', cwe: 'CWE-1104', owasp: A06,
    re: /^\s*image\s*:\s*\S+:latest\s*$/i,
    msg: 'Imagem usando a tag latest.',
    risk: 'A base pode mudar sem aviso, trazendo falhas novas ou quebrando o sistema.',
    fix: 'Fixe uma versão específica.', after: 'image: postgres:16.4'
  });

  /* ===== .env ===== */
  P.push({
    id: 'ENV-SECRET', langs: ['env'], sev: 'critica', title: 'Segredo em arquivo .env no projeto', cwe: 'CWE-798', owasp: A07,
    re: /^\s*(?:export\s+)?([A-Z0-9_]*(PASS|PASSWORD|SECRET|TOKEN|KEY|PRIVATE)[A-Z0-9_]*)\s*=\s*["']?([^\s"'#]{4,})/i,
    test: function (l, m) { return !/^\$\{|^<|^(changeme|xxx+|\*+|your[_-].*|seu[_-].*)$/i.test(m[3]); },
    redact: function (m) { return [m[3]]; },
    msg: 'Credencial real dentro de um arquivo .env no projeto.',
    risk: 'Se o .env for enviado ao repositório, ou ficar acessível no servidor web, todas as senhas e chaves ficam públicas.',
    fix: 'Coloque .env no .gitignore, nunca o publique no servidor web, gere credenciais novas e mantenha só um .env.example sem valores reais.'
  });
  P.push({
    id: 'ENV-DEBUG', langs: ['env'], sev: 'media', title: 'Modo debug ligado', cwe: 'CWE-489', owasp: A05,
    re: /^\s*(APP_)?DEBUG\s*=\s*(true|1|on)\b/i,
    msg: 'DEBUG ligado na configuração.',
    risk: 'Páginas de erro mostram caminhos, trechos de código e variáveis, e alguns frameworks liberam um console de execução.',
    fix: 'Use DEBUG=false (ou 0) fora do ambiente de desenvolvimento.'
  });

  /* ===== nginx ===== */
  P.push({
    id: 'NGX-AUTOINDEX', langs: ['nginx'], sev: 'media', title: 'Listagem de diretórios ligada', cwe: 'CWE-548', owasp: A05,
    re: /^\s*autoindex\s+on\s*;/i,
    msg: 'autoindex on mostra a lista de arquivos das pastas.',
    risk: 'Visitantes descobrem backups, arquivos de configuração e outros itens que não deveriam ser vistos.',
    fix: 'Use autoindex off.', after: 'autoindex off;'
  });
  P.push({
    id: 'NGX-TLS', langs: ['nginx'], sev: 'alta', title: 'Protocolos TLS antigos', cwe: 'CWE-327', owasp: A02,
    re: /^\s*ssl_protocols\b[^;]*\b(SSLv2|SSLv3|TLSv1(?![.\d])|TLSv1\.1)\b/i,
    msg: 'Versões antigas de SSL/TLS habilitadas.',
    risk: 'Esses protocolos têm falhas conhecidas (POODLE, BEAST) que permitem decifrar o tráfego.',
    fix: 'Permita só TLS 1.2 e 1.3.', after: 'ssl_protocols TLSv1.2 TLSv1.3;'
  });
  P.push({
    id: 'NGX-CIPHER', langs: ['nginx'], sev: 'alta', title: 'Cifras fracas', cwe: 'CWE-327', owasp: A02,
    re: /^\s*ssl_ciphers\b[^;]*\b(RC4|DES|3DES|MD5|NULL|aNULL|eNULL|EXPORT)\b/i,
    msg: 'Lista de cifras inclui algoritmos fracos.',
    risk: 'Permite negociar criptografia que pode ser quebrada.',
    fix: 'Use as cifras recomendadas (ex.: perfil "intermediate" do Mozilla SSL Config).'
  });
  P.push({
    id: 'NGX-PROXYSSL', langs: ['nginx'], sev: 'alta', title: 'Verificação TLS desligada no proxy', cwe: 'CWE-295', owasp: A02,
    re: /^\s*proxy_ssl_verify\s+off\s*;/i,
    msg: 'O proxy não verifica o certificado do servidor de origem.',
    risk: 'Um intermediário pode se passar pelo servidor interno e ler o tráfego.',
    fix: 'Use proxy_ssl_verify on e informe a CA em proxy_ssl_trusted_certificate.'
  });
  P.push({
    id: 'NGX-CORS', langs: ['nginx'], sev: 'media', title: 'CORS aberto', cwe: 'CWE-942', owasp: A05,
    re: /add_header\s+Access-Control-Allow-Origin\s+["']?\*/i,
    msg: 'Access-Control-Allow-Origin "*".',
    risk: 'Qualquer site pode ler respostas da sua API pelo navegador do visitante.',
    fix: 'Informe as origens permitidas.'
  });
  P.push({
    id: 'NGX-HEADERS', langs: ['nginx'], sev: 'media', title: 'HTTPS sem cabeçalhos de proteção', cwe: 'CWE-693', owasp: A05,
    scan: function (code, lines) {
      var out = [];
      if (/listen\s+[^;]*\b443\b|ssl_certificate\b/.test(code)) {
        var at = lineOf(lines, /listen\s+[^;]*\b443\b|ssl_certificate\b/);
        if (!/Strict-Transport-Security/i.test(code)) out.push({ line: at, msg: 'Falta o cabeçalho Strict-Transport-Security (HSTS).', risk: 'Sem HSTS o navegador aceita voltar para HTTP, o que permite ataques de downgrade e interceptação.', fix: 'Acrescente o cabeçalho.', after: 'add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;' });
        if (!/X-Frame-Options|frame-ancestors/i.test(code)) out.push({ line: at, sev: 'baixa', msg: 'Falta proteção contra clickjacking (X-Frame-Options / frame-ancestors).', risk: 'Outro site pode exibir o seu dentro de um iframe invisível e enganar o usuário a clicar em ações.', fix: 'Acrescente o cabeçalho.', after: 'add_header X-Frame-Options "SAMEORIGIN" always;' });
      }
      return out;
    },
    msg: 'Cabeçalhos de segurança ausentes.', risk: '', fix: ''
  });

  /* ===== package.json ===== */
  var NPM_VULN = [
    ['lodash', '4.17.21', 'CVE-2021-23337', 'injeção de comando e poluição de protótipo'],
    ['minimist', '1.2.6', 'CVE-2021-44906', 'poluição de protótipo'],
    ['jsonwebtoken', '9.0.0', 'CVE-2022-23529', 'validação fraca de chave e assinatura'],
    ['node-fetch', '2.6.7', 'CVE-2022-0235', 'vazamento de cabeçalhos em redirecionamentos'],
    ['axios', '1.6.0', 'CVE-2023-45857', 'vazamento do token XSRF para outros domínios'],
    ['moment', '2.29.4', 'CVE-2022-31129', 'negação de serviço (ReDoS)'],
    ['handlebars', '4.7.7', 'CVE-2021-23369', 'execução remota de código'],
    ['ejs', '3.1.7', 'CVE-2022-29078', 'execução remota de código por injeção de template'],
    ['express', '4.17.3', 'CVE-2022-24999', 'poluição de protótipo / negação de serviço (qs)'],
    ['qs', '6.10.3', 'CVE-2022-24999', 'poluição de protótipo / negação de serviço'],
    ['marked', '4.0.10', 'CVE-2022-21680', 'negação de serviço (ReDoS)'],
    ['serialize-javascript', '3.1.0', 'CVE-2020-7660', 'execução remota de código'],
    ['underscore', '1.12.1', 'CVE-2021-23358', 'execução de código via template'],
    ['jquery', '3.5.0', 'CVE-2020-11022', 'XSS']
  ];
  P.push({
    id: 'NPM-VULN', langs: ['npm'], sev: 'alta', title: 'Dependência com falha conhecida', cwe: 'CWE-1104', owasp: A06,
    scan: function (code, lines) {
      var out = [], pkg;
      try { pkg = JSON.parse(code); } catch (e) { return [{ line: 1, sev: 'media', msg: 'package.json inválido: não foi possível ler as dependências.', risk: 'Sem ler o arquivo, a análise de dependências fica incompleta.', fix: 'Corrija o JSON.' }]; }
      var deps = Object.assign({}, pkg.dependencies, pkg.devDependencies, pkg.optionalDependencies);
      Object.keys(deps).forEach(function (name) {
        var spec = String(deps[name]), at = lineOf(lines, new RegExp('"' + name.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') + '"\\s*:'));
        var v = ver(spec), hit = NPM_VULN.filter(function (x) { return x[0] === name; })[0];
        if (name === 'node-serialize') out.push({ line: at, sev: 'critica', msg: "'node-serialize' permite executar código ao desserializar (CVE-2017-5941).", risk: 'Um dado malicioso executa comandos no servidor. O pacote não tem versão corrigida.', fix: 'Remova e use JSON.parse ou outra biblioteca segura.' });
        else if (name === 'request') out.push({ line: at, sev: 'baixa', msg: "'request' está descontinuado.", risk: 'Não recebe mais correções de segurança.', fix: 'Troque por fetch nativo, axios ou undici.' });
        else if (hit && v && lt(v, ver(hit[1]))) out.push({ line: at, msg: "'" + name + "' " + spec + ': versões anteriores a ' + hit[1] + ' têm falha (' + hit[2] + ').', risk: 'Falha conhecida: ' + hit[3] + '.', fix: 'Atualize para ' + hit[1] + ' ou superior e rode "npm audit fix"; confira também o package-lock.json.', after: '"' + name + '": "^' + hit[1] + '"' });
        if (/^(\*|latest|x)?$/.test(spec.trim()) || spec === 'latest') out.push({ line: at, sev: 'baixa', msg: "'" + name + "' sem versão definida (" + (spec || 'vazio') + ').', risk: 'Qualquer versão nova, inclusive uma comprometida, é instalada automaticamente.', fix: 'Fixe uma faixa de versão e use o package-lock.json.' });
        if (/^(git(\+\w+)?|https?|github):/i.test(spec) || /^[\w-]+\/[\w.-]+(#.*)?$/.test(spec)) out.push({ line: at, sev: 'media', msg: "'" + name + "' vem de um endereço externo (" + spec.slice(0, 40) + ').', risk: 'Sem o controle do registro npm, o código pode mudar a qualquer momento.', fix: 'Publique/instale por versão do registro, ou fixe o commit exato.' });
      });
      Object.keys(pkg.scripts || {}).forEach(function (k) {
        if (/(curl|wget)\b[^|]*\|\s*(ba)?sh/.test(pkg.scripts[k])) out.push({ line: lineOf(lines, new RegExp('"' + k + '"\\s*:')), sev: 'media', msg: "O script '" + k + "' baixa e executa código direto (curl | sh).", risk: 'Se a origem for comprometida, código malicioso roda na máquina de quem instalar.', fix: 'Baixe, confira o hash e só depois execute.' });
      });
      return out;
    },
    msg: 'Dependência com problema.', risk: '', fix: ''
  });

  /* ===== requirements.txt ===== */
  var PIP_VULN = [
    ['pyyaml', '5.4', 'CVE-2020-14343', 'execução de código ao carregar YAML'],
    ['requests', '2.31.0', 'CVE-2023-32681', 'vazamento do cabeçalho Proxy-Authorization'],
    ['urllib3', '1.26.5', 'CVE-2021-33503', 'negação de serviço (ReDoS)'],
    ['pillow', '10.0.1', 'CVE-2023-4863', 'estouro de memória (libwebp)'],
    ['jinja2', '2.11.3', 'CVE-2020-28493', 'negação de serviço (ReDoS)'],
    ['flask', '2.2.5', 'CVE-2023-30861', 'cookie de sessão pode ser exposto por cache']
  ];
  P.push({
    id: 'PIP-VULN', langs: ['pip'], sev: 'alta', title: 'Dependência Python com falha conhecida', cwe: 'CWE-1104', owasp: A06,
    scan: function (code, lines) {
      var out = [];
      lines.forEach(function (l, i) {
        var m = l.trim().match(/^([A-Za-z0-9_.\-]+)\s*(==|>=|~=|<=|>|<)?\s*([\d][\w.\-]*)?/);
        if (!m || /^(#|-)/.test(l.trim()) || !l.trim()) return;
        var name = m[1].toLowerCase().replace(/_/g, '-'), v = m[3] ? ver(m[3]) : null;
        var hit = PIP_VULN.filter(function (x) { return x[0] === name; })[0];
        if (hit && v && (m[2] === '==' || m[2] === '>=' || m[2] === '~=') && lt(v, ver(hit[1])))
          out.push({ line: i + 1, msg: name + ' ' + m[3] + ': versões anteriores a ' + hit[1] + ' têm falha (' + hit[2] + ').', risk: 'Falha conhecida: ' + hit[3] + '.', fix: 'Atualize para ' + hit[1] + ' ou superior e rode pip-audit.', after: name + '>=' + hit[1] });
        else if (!m[2]) out.push({ line: i + 1, sev: 'baixa', msg: name + ' sem versão definida.', risk: 'Qualquer versão nova, inclusive uma comprometida, é instalada automaticamente.', fix: 'Fixe a versão (name==x.y.z) e use um arquivo de lock/hashes.' });
      });
      return out;
    },
    msg: 'Dependência com problema.', risk: '', fix: ''
  });

  CS.addPatterns(P);
})(typeof module === 'object' && module.exports ? require('./analyzer.js') : window.ChefSistem);


;/* ===== ui.js ===== */
/* Chef Sistem — utilidades de interface: DOM seguro (sem innerHTML), API, janelas, avisos e gráficos */
(function () {
  'use strict';
  var App = window.App = { user: null, ai: false, config: {}, views: {} };

  App.local = !!window.CHEF_LOCAL;      // versão de arquivo único: dados guardados no navegador
  App.SEV = ['critica', 'alta', 'media', 'baixa'];
  App.SEV_LABEL = { critica: 'Crítica', alta: 'Alta', media: 'Média', baixa: 'Baixa' };
  App.STATUS = ['aberta', 'em_correcao', 'corrigida', 'falso_positivo', 'risco_aceito'];
  App.STATUS_LABEL = { aberta: 'Aberta', em_correcao: 'Em correção', corrigida: 'Corrigida', falso_positivo: 'Falso positivo', risco_aceito: 'Risco aceito' };
  App.ROLE_LABEL = { admin: 'Administrador', analista: 'Analista', leitor: 'Leitor' };
  App.can = function (min) { var o = { leitor: 1, analista: 2, admin: 3 }; return App.user && o[App.user.role] >= o[min]; };

  /* ---------- DOM: tudo vira texto, nada de innerHTML ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (p) { el.style.setProperty(p, v[p]); });
      else if (k === 'on') Object.keys(v).forEach(function (ev) { el.addEventListener(ev, v[ev]); });
      else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'selected') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    (function add(list) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c == null || c === false) continue;
        if (Array.isArray(c)) add(c);
        else el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
      }
    })(Array.prototype.slice.call(arguments, 2));
    return el;
  }
  App.h = h;
  App.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  var NS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) el.appendChild(arguments[i]);
    return el;
  }

  /* ---------- formatação ---------- */
  App.fmtDate = function (iso) { if (!iso) return '—'; var d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }); };
  App.fmtDay = function (iso) { if (!iso) return '—'; var d = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(iso + 'T12:00:00') : new Date(iso); return isNaN(d) ? '—' : d.toLocaleDateString('pt-BR'); };
  App.sevBadge = function (sev) { return h('span', { class: 'sev-badge sev-' + sev, text: App.SEV_LABEL[sev] || sev }); };
  App.grade = function (g) { return g ? h('span', { class: 'grade g-' + g, text: g }) : h('span', { class: 'muted', text: '—' }); };
  App.statusPill = function (st) { return h('span', { class: 'pill st-' + st, text: App.STATUS_LABEL[st] || st }); };

  /* ---------- API ---------- */
  App.api = function (method, path, body) {
    return fetch('/api' + path, {
      method: method, credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'chef-sistem' },
      body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (data) {
        if (!r.ok) {
          if (r.status === 401 && data && data.login && App.onExpired) App.onExpired();
          var e = new Error((data && data.error) || 'Erro ' + r.status); e.status = r.status; e.data = data; throw e;
        }
        return data;
      });
    });
  };
  App.get = function (p) { return App.api('GET', p); };
  App.post = function (p, b) { return App.api('POST', p, b || {}); };
  App.patch = function (p, b) { return App.api('PATCH', p, b || {}); };
  App.put = function (p, b) { return App.api('PUT', p, b || {}); };
  App.del = function (p) { return App.api('DELETE', p); };

  /* ---------- avisos ---------- */
  App.toast = function (msg, kind) {
    var t = h('div', { class: 'toast' + (kind === 'err' ? ' err' : ''), role: 'status', text: msg });
    document.getElementById('toasts').appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, kind === 'err' ? 7000 : 4200);
  };
  App.fail = function (e) { App.toast(e && e.message ? e.message : 'Algo deu errado.', 'err'); };

  /* ---------- janelas ---------- */
  App.modal = function (opts) {
    var root = document.getElementById('modal-root'), prev = document.activeElement;
    var back = h('div', { class: 'modal-back' });
    var close = function () { if (back.parentNode) back.parentNode.removeChild(back); document.removeEventListener('keydown', onKey); if (prev && prev.focus) prev.focus(); };
    var onKey = function (e) { if (e.key === 'Escape') close(); };
    var foot = h('div', { class: 'modal-foot' });
    (opts.actions || []).forEach(function (a) {
      var b = h('button', { class: 'btn ' + (a.kind || 'ghost'), type: 'button', text: a.label });
      b.addEventListener('click', function () {
        var r = a.onClick ? a.onClick(close, b) : undefined;
        if (r && r.then) { b.disabled = true; r.then(function (keep) { b.disabled = false; if (keep !== false) close(); }, function (e) { b.disabled = false; App.fail(e); }); }
        else if (r !== false) close();
      });
      foot.appendChild(b);
    });
    var m = h('div', { class: 'modal' + (opts.wide ? ' wide' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.title },
      h('div', { class: 'modal-head' }, h('h2', { text: opts.title }), h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Fechar', text: '✕', on: { click: close } })),
      h('div', { class: 'modal-body' }, opts.body), opts.actions && opts.actions.length ? foot : null);
    back.appendChild(m);
    back.addEventListener('mousedown', function (e) { if (e.target === back) close(); });
    document.addEventListener('keydown', onKey);
    root.appendChild(back);
    var first = m.querySelector('input, select, textarea, button.primary'); if (first) first.focus();
    return close;
  };
  App.confirm = function (msg, okLabel, danger) {
    return new Promise(function (resolve) {
      var done = false, fin = function (v) { if (!done) { done = true; resolve(v); } };
      App.modal({ title: 'Confirmar', body: h('p', { text: msg }), actions: [
        { label: 'Cancelar', onClick: function () { fin(false); } },
        { label: okLabel || 'Confirmar', kind: danger ? 'danger' : 'primary', onClick: function () { fin(true); } }] });
    });
  };
  App.prompt = function (title, label, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var done = false, input = opts.multiline ? h('textarea', { class: 'field', rows: '3', maxlength: '500' }) : h('input', { type: 'text', maxlength: '300' });
      var err = h('p', { class: 'error', hidden: true });
      var fin = function (v) { if (!done) { done = true; resolve(v); } };
      App.modal({ title: title, body: [h('label', { class: 'lbl', text: label, style: { 'margin-top': '0' } }), input, err], actions: [
        { label: 'Cancelar', onClick: function () { fin(null); } },
        { label: opts.ok || 'Salvar', kind: 'primary', onClick: function () {
          var v = input.value.trim();
          if (opts.min && v.length < opts.min) { err.textContent = 'Escreva pelo menos ' + opts.min + ' caracteres.'; err.hidden = false; return false; }
          fin(v);
        } }] });
    });
  };

  /* ---------- gráficos (SVG próprio, sem bibliotecas) ---------- */
  App.lineChart = function (points, o) {
    o = o || {};
    var W = 640, H = 220, L = 34, R = 14, T = 14, B = 28;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'chart', role: 'img', 'aria-label': o.label || 'Evolução da nota' });
    [0, 25, 50, 75, 100].forEach(function (v) {
      var y = T + (H - T - B) * (1 - v / 100);
      svg.appendChild(s('line', { x1: L, x2: W - R, y1: y, y2: y, class: 'grid' }));
      var t = s('text', { x: L - 6, y: y + 4, 'text-anchor': 'end' }); t.textContent = v; svg.appendChild(t);
    });
    if (!points.length) return svg;
    var xs = function (i) { return points.length === 1 ? (L + W - R) / 2 : L + (W - L - R) * i / (points.length - 1); };
    var ys = function (v) { return T + (H - T - B) * (1 - v / 100); };
    var d = points.map(function (p, i) { return (i ? 'L' : 'M') + xs(i).toFixed(1) + ' ' + ys(p.y).toFixed(1); }).join(' ');
    svg.appendChild(s('path', { d: d + ' L' + xs(points.length - 1).toFixed(1) + ' ' + (H - B) + ' L' + xs(0).toFixed(1) + ' ' + (H - B) + ' Z', class: 'area' }));
    svg.appendChild(s('path', { d: d, class: 'line' }));
    points.forEach(function (p, i) {
      var c = s('circle', { cx: xs(i), cy: ys(p.y), r: 4, class: 'dot' });
      var tt = s('title'); tt.textContent = (p.tip || '') + ' — nota ' + p.y; c.appendChild(tt); svg.appendChild(c);
    });
    [0, points.length - 1].forEach(function (i, k) {
      if (k && points.length === 1) return;
      var t = s('text', { x: xs(i), y: H - 8, 'text-anchor': i === 0 && points.length > 1 ? 'start' : 'end' }); t.textContent = points[i].x; svg.appendChild(t);
    });
    return svg;
  };
  App.bars = function (items, o) {
    o = o || {};
    var max = Math.max.apply(null, items.map(function (i) { return i.value; }).concat([1]));
    return h('div', { class: 'bars' }, items.map(function (i) {
      var bar = h('span'); bar.style.width = Math.max(2, i.value / max * 100) + '%';
      var track = h('div', { class: 'bar-track' }, bar);
      return h('div', { class: 'bar-row ' + (i.cls || ''), title: i.label }, h('span', { class: 'lab', text: i.label }), track, h('span', { class: 'n', text: String(i.value) }));
    }));
  };
  App.stackBar = function (counts, total) {
    var bar = h('div', { class: 'stackbar' + (total === 0 ? ' clean' : ''), role: 'img', 'aria-label': 'Distribuição das falhas por severidade' });
    App.SEV.forEach(function (k) { if (counts[k]) { var seg = h('span', { class: 'sev-' + k }); seg.style.width = (counts[k] / total * 100) + '%'; bar.appendChild(seg); } });
    return bar;
  };

  /* ---------- arquivos ---------- */
  App.download = function (name, text, type) {
    var blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
    var a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  };
  App.copy = function (text, btn) {
    var done = function () { var old = btn.textContent; btn.textContent = 'Copiado'; setTimeout(function () { btn.textContent = old; }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done);
    else { var t = h('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) { /* sem suporte */ } document.body.removeChild(t); }
  };
})();


;/* ===== local-backend.js ===== */
/* Chef Sistem — armazenamento local (versão de arquivo único).
   Faz o papel do servidor: guarda projetos, análises e falhas no navegador (localStorage). */
(function () {
  'use strict';
  var App = window.App; if (!App || !App.local) return;
  var CS = window.ChefSistem;
  var KEY = 'chef_local_db_v1', SESSION = 'chef_local_session';
  var HASH0 = '3f815db5669b5df0a42009f38aa3498db8733a828b8b560be0ebeacdef5bc62d';                                  // SHA-256 da senha inicial
  var OPEN = { aberta: 1, em_correcao: 1 };
  var STATUS = ['aberta', 'em_correcao', 'corrigida', 'falso_positivo', 'risco_aceito'];

  /* ---------- SHA-256 e hash de fingerprint ---------- */
  var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function sha256(str) {
    var b = new TextEncoder().encode(str), l = b.length, n = ((l + 9 + 63) >> 6) << 6, m = new Uint8Array(n);
    m.set(b); m[l] = 0x80; var dv = new DataView(m.buffer); dv.setUint32(n - 4, (l * 8) >>> 0); dv.setUint32(n - 8, Math.floor(l * 8 / 4294967296));
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], w = new Uint32Array(64);
    var rr = function (x, k) { return (x >>> k) | (x << (32 - k)); };
    for (var o = 0; o < n; o += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (i = 16; i < 64; i++) { var s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
      var a = H[0], bb = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25), ch = (e & f) ^ (~e & g), t1 = (h + S1 + ch + K[i] + w[i]) | 0, S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22), mj = (a & bb) ^ (a & c) ^ (bb & c), t2 = (S0 + mj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + bb) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }
  function h53(s) {                                         // hash rápido para a identidade das falhas
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0, ch; i < s.length; i++) { ch = s.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  /* ---------- banco local ---------- */
  function fresh() {
    return { v: 1, seq: { p: 0, a: 0, i: 0, c: 0 }, projects: [], analyses: [], issues: [], links: {}, comments: [], audit: [],
      settings: { company_name: 'Chef Sistem', logo: '', members: ['Vitor'] }, user: { username: 'vitor', name: 'Vitor', hash: HASH0 } };
  }
  var db = (function () { try { var raw = localStorage.getItem(KEY); if (raw) { var d = JSON.parse(raw); if (d && d.v === 1) return d; } } catch (e) { /* começa vazio */ } return fresh(); })();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { throw err(507, 'O armazenamento do navegador está cheio. Baixe um backup em Configurações e apague análises antigas.'); }
  }
  function err(status, msg, data) { var e = new Error(msg); e.status = status; e.data = data || null; return e; }
  var now = function () { return new Date().toISOString(); };
  var clip = function (s, n) { return String(s == null ? '' : s).slice(0, n); };
  function audit(action, detail) { db.audit.push({ at: now(), username: db.user.name, action: action, detail: clip(detail, 300) }); if (db.audit.length > 300) db.audit.splice(0, db.audit.length - 300); }
  function project(id) { var p = db.projects.filter(function (x) { return x.id === Number(id); })[0]; if (!p) throw err(404, 'Projeto não encontrado.'); return p; }
  function userObj() { return { id: 1, username: db.user.username, name: db.user.name, role: 'admin', totp_enabled: false, must_change: false }; }
  var members = function () { return db.settings.members.map(function (n, i) { return { id: i + 1, name: n, username: n, role: 'analista', active: 1 }; }); };
  var memberName = function (id) { var m = db.settings.members[id - 1]; return m || null; };
  var sevIdx = function (s) { return App.SEV.indexOf(s); };

  function issueView(i) { var o = Object.assign({}, i); o.assignee_name = i.assignee_id ? memberName(i.assignee_id) : null; return o; }
  function openCount(pid, sev) { return db.issues.filter(function (i) { return i.project_id === pid && OPEN[i.status] && (!sev || i.severity === sev); }).length; }
  function lastAnalysis(pid) { var l = db.analyses.filter(function (a) { return a.project_id === pid; }); return l.length ? l[l.length - 1] : null; }

  /* ---------- rotas ---------- */
  var routes = [];
  function R(method, pattern, auth, fn) { routes.push({ method: method, re: new RegExp('^' + pattern.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$'), auth: auth, fn: fn }); }
  var fails = { n: 0, until: 0 };

  R('GET', '/config', false, function () { return { company: db.settings.company_name, logo: db.settings.logo, ai: false }; });
  R('GET', '/me', true, function () { return { user: userObj(), ai: false }; });
  R('POST', '/login', false, function (c) {
    if (Date.now() < fails.until) throw err(429, 'Muitas tentativas. Aguarde ' + Math.ceil((fails.until - Date.now()) / 1000) + ' s.');
    var ok = String(c.body.username || '').trim().toLowerCase() === db.user.username.toLowerCase() && sha256(String(c.body.password || '')) === db.user.hash;
    if (!ok) { fails.n++; if (fails.n >= 5) { fails.until = Date.now() + 30000; fails.n = 0; } throw err(401, 'Usuário ou senha incorretos.'); }
    fails.n = 0; sessionStorage.setItem(SESSION, '1'); audit('login', 'entrada no sistema'); save(); return { user: userObj() };
  });
  R('POST', '/logout', true, function () { sessionStorage.removeItem(SESSION); return { ok: true }; });
  R('POST', '/me/password', true, function (c) {
    if (sha256(String(c.body.current || '')) !== db.user.hash) throw err(400, 'A senha atual está incorreta.');
    var n = String(c.body.next || ''); if (n.length < 5) throw err(400, 'A nova senha precisa ter pelo menos 5 caracteres.');
    db.user.hash = sha256(n); audit('senha_alterada', ''); save(); return { ok: true };
  });
  R('GET', '/users', true, function () { return { users: members() }; });

  R('GET', '/settings', true, function () { return { company_name: db.settings.company_name, logo: db.settings.logo, webhook_url: '', alert_min: 'alta', members: db.settings.members }; });
  R('PUT', '/settings', true, function (c) {
    var b = c.body;
    if (b.company_name !== undefined) { var n = clip(b.company_name, 60).trim(); if (!n) throw err(400, 'Informe o nome da empresa.'); db.settings.company_name = n; }
    if (b.logo !== undefined) { if (b.logo && (!/^data:image\//.test(b.logo) || b.logo.length > 400000)) throw err(400, 'Logo inválida ou grande demais.'); db.settings.logo = b.logo || ''; }
    if (Array.isArray(b.members)) { var m = b.members.map(function (x) { return clip(x, 60).trim(); }).filter(Boolean).slice(0, 30); db.settings.members = m.length ? m : [db.user.name]; }
    audit('configuracao_alterada', Object.keys(b).join(', ')); save(); return { ok: true };
  });

  /* projetos */
  R('GET', '/projects', true, function () {
    return { projects: db.projects.map(function (p) {
      var la = lastAnalysis(p.id);
      return Object.assign({}, p, { analyses: db.analyses.filter(function (a) { return a.project_id === p.id; }).length, score: la ? la.score : null, grade: la ? la.grade : null, last_at: la ? la.created_at : null, open_issues: openCount(p.id), open_critical: openCount(p.id, 'critica') });
    }).sort(function (a, b) { return a.name.localeCompare(b.name, 'pt-BR'); }) };
  });
  R('POST', '/projects', true, function (c) {
    var name = clip(c.body.name, 80).trim(); if (!name) throw err(400, 'Informe o nome do projeto.');
    var p = { id: ++db.seq.p, name: name, description: clip(c.body.description, 300), created_at: now() }; db.projects.push(p); audit('projeto_criado', name); save(); return { id: p.id };
  });
  R('PATCH', '/projects/:id', true, function (c) {
    var p = project(c.params.id), name = c.body.name !== undefined ? clip(c.body.name, 80).trim() : p.name; if (!name) throw err(400, 'Informe o nome do projeto.');
    p.name = name; if (c.body.description !== undefined) p.description = clip(c.body.description, 300); audit('projeto_alterado', name); save(); return { ok: true };
  });
  R('DELETE', '/projects/:id', true, function (c) {
    var p = project(c.params.id), ids = db.analyses.filter(function (a) { return a.project_id === p.id; }).map(function (a) { return a.id; });
    var issueIds = {}; db.issues.forEach(function (i) { if (i.project_id === p.id) issueIds[i.id] = 1; });
    db.projects = db.projects.filter(function (x) { return x.id !== p.id; }); db.analyses = db.analyses.filter(function (a) { return a.project_id !== p.id; });
    db.issues = db.issues.filter(function (i) { return i.project_id !== p.id; }); db.comments = db.comments.filter(function (x) { return !issueIds[x.issue_id]; }); ids.forEach(function (i) { delete db.links[i]; });
    audit('projeto_excluido', p.name); save(); return { ok: true };
  });

  /* análises */
  R('POST', '/projects/:id/analyses', true, function (c) {
    var p = project(c.params.id), b = c.body;
    if (!Array.isArray(b.findings) || b.findings.length > 5000) throw err(400, 'Lista de falhas inválida ou grande demais (máximo 5000).');
    var files = (Array.isArray(b.files) ? b.files : []).slice(0, 3000).map(function (f) { return { path: clip(f.path, 300), language: clip(f.language, 30), languageLabel: clip(f.languageLabel, 40), lines: Number(f.lines) || 0, total: Number(f.total) || 0, score: Number(f.score) || 0 }; });
    var scope = {}; files.forEach(function (f) { scope[f.path] = 1; });
    var counts = { critica: 0, alta: 0, media: 0, baixa: 0 }, pen = 0, W = { critica: 20, alta: 10, media: 4, baixa: 1 };
    var list = b.findings.map(function (f) {
      if (!counts.hasOwnProperty(f.severity)) throw err(400, 'Severidade inválida em uma das falhas.');
      counts[f.severity]++; pen += W[f.severity];
      return { file: clip(f.file, 300), line: Number(f.line) || 0, rule: clip(f.rule, 40), severity: f.severity, category: clip(f.category, 30), message: clip(f.message, 500), risk: clip(f.risk, 1200),
        fix_text: clip(f.fix && f.fix.text, 1200), fix_after: clip(f.fix && f.fix.after, 2500), before: clip(f.before, 400), cwe: clip(f.cwe, 20), owasp: clip(f.owasp, 80) };
    });
    var lines = Math.max(0, Number(b.lines) || 0), score = CS.scoreOf(pen, lines), prev = lastAnalysis(p.id);
    var A = { id: ++db.seq.a, project_id: p.id, user_id: 1, label: clip(b.label, 120), source: clip(b.source, 20), language: clip(b.language, 30), created_at: now(), score: score, grade: CS.gradeOf(score), total: list.length,
      critica: counts.critica, alta: counts.alta, media: counts.media, baixa: counts.baixa, lines: lines, file_count: files.length || 1, new_count: 0, fixed_count: 0, files: files };
    db.analyses.push(A);
    var stats = { new: 0, fixed: 0, persistent: 0, reopened: 0 }, seen = {}, link = [], byFp = {};
    db.issues.forEach(function (i) { if (i.project_id === p.id) byFp[i.fingerprint] = i; });
    list.forEach(function (f) {
      var base = h53(f.rule + '|' + f.file + '|' + (f.before || f.message).replace(/\s+/g, ' ').trim()); seen[base] = (seen[base] || 0) + 1;
      var fp = base + '#' + seen[base]; scope[f.file] = 1; var isNew = 0, i = byFp[fp];
      if (i) {
        var reopen = i.status === 'corrigida';
        Object.assign(i, { line: f.line, severity: f.severity, message: f.message, risk: f.risk, fix_text: f.fix_text, fix_after: f.fix_after, before: f.before, cwe: f.cwe, owasp: f.owasp, last_seen: A.id, updated_at: now() });
        if (reopen) { i.status = 'aberta'; i.fixed_in = null; stats.reopened++; isNew = 1; } else stats.persistent++;
      } else {
        i = { id: ++db.seq.i, project_id: p.id, fingerprint: fp, file: f.file, line: f.line, rule: f.rule, severity: f.severity, category: f.category, message: f.message, risk: f.risk, fix_text: f.fix_text, fix_after: f.fix_after, before: f.before, cwe: f.cwe, owasp: f.owasp,
          status: 'aberta', assignee_id: null, due: null, justification: null, first_seen: A.id, last_seen: A.id, fixed_in: null, created_at: now(), updated_at: now() };
        db.issues.push(i); byFp[fp] = i; isNew = 1; stats.new++;
      }
      link.push([i.id, isNew, f.line]);
    });
    db.issues.forEach(function (i) { if (i.project_id === p.id && OPEN[i.status] && i.last_seen !== A.id && scope[i.file]) { i.status = 'corrigida'; i.fixed_in = A.id; i.updated_at = now(); stats.fixed++; } });
    A.new_count = stats.new + stats.reopened; A.fixed_count = stats.fixed; db.links[A.id] = link;
    audit('analise_salva', p.name + ': nota ' + score + ', ' + list.length + ' falhas (' + stats.new + ' novas, ' + stats.fixed + ' corrigidas)'); save();
    return Object.assign({ id: A.id, score: score, grade: A.grade, previous_score: prev ? prev.score : null }, stats);
  });
  R('GET', '/projects/:id/analyses', true, function (c) {
    project(c.params.id);
    return { analyses: db.analyses.filter(function (a) { return a.project_id === Number(c.params.id); }).slice().reverse().slice(0, 200).map(function (a) { var o = Object.assign({}, a, { user_name: db.user.name }); delete o.files; return o; }) };
  });
  R('GET', '/analyses/:id', true, function (c) {
    var a = db.analyses.filter(function (x) { return x.id === Number(c.params.id); })[0]; if (!a) throw err(404, 'Análise não encontrada.');
    var byId = {}; db.issues.forEach(function (i) { byId[i.id] = i; });
    var issues = (db.links[a.id] || []).map(function (l) { var i = issueView(byId[l[0]] || {}); i.is_new = l[1]; i.seen_line = l[2]; return i; }).filter(function (i) { return i.id; })
      .sort(function (x, y) { return sevIdx(x.severity) - sevIdx(y.severity) || (x.file < y.file ? -1 : x.file > y.file ? 1 : 0) || x.seen_line - y.seen_line; });
    var fixed = db.issues.filter(function (i) { return i.fixed_in === a.id; }).map(function (i) { return { id: i.id, file: i.file, line: i.line, rule: i.rule, severity: i.severity, message: i.message }; });
    return Object.assign({}, a, { project_name: project(a.project_id).name, user_name: db.user.name, issues: issues, fixed: fixed });
  });
  R('GET', '/projects/:id/compare', true, function (c) {
    project(c.params.id); var A = Number(c.query.get('a')), B = Number(c.query.get('b'));
    var get = function (id) { var x = db.analyses.filter(function (a) { return a.id === id && a.project_id === Number(c.params.id); })[0]; if (!x) throw err(404, 'Análise não encontrada neste projeto.'); return { id: x.id, label: x.label, created_at: x.created_at, score: x.score, total: x.total }; };
    var a = get(A), b = get(B), set = function (id) { var o = {}; (db.links[id] || []).forEach(function (l) { o[l[0]] = 1; }); return o; }, sa = set(A), sb = set(B);
    var info = function (id) { var i = db.issues.filter(function (x) { return x.id === Number(id); })[0]; return { id: i.id, file: i.file, line: i.line, rule: i.rule, severity: i.severity, message: i.message, status: i.status }; };
    return { a: a, b: b, added: Object.keys(sb).filter(function (k) { return !sa[k]; }).map(info), removed: Object.keys(sa).filter(function (k) { return !sb[k]; }).map(info), persistent: Object.keys(sb).filter(function (k) { return sa[k]; }).length };
  });

  /* falhas */
  R('GET', '/projects/:id/issues', true, function (c) {
    project(c.params.id); var st = c.query.get('status'), sev = c.query.get('severity'), as = c.query.get('assignee'), term = (c.query.get('q') || '').toLowerCase();
    var list = db.issues.filter(function (i) {
      if (i.project_id !== Number(c.params.id)) return false;
      if (st === 'abertas' ? !OPEN[i.status] : (st && STATUS.indexOf(st) >= 0 && i.status !== st)) return false;
      if (sev && i.severity !== sev) return false;
      if (as === 'me' ? i.assignee_id !== 1 : as === 'none' ? i.assignee_id : (as && i.assignee_id !== Number(as))) return false;
      if (term && (i.message + ' ' + i.file + ' ' + i.rule).toLowerCase().indexOf(term) < 0) return false;
      return true;
    }).sort(function (x, y) { return sevIdx(x.severity) - sevIdx(y.severity) || (x.updated_at < y.updated_at ? 1 : -1); }).slice(0, 1000).map(issueView);
    return { issues: list };
  });
  function issue(id) { var i = db.issues.filter(function (x) { return x.id === Number(id); })[0]; if (!i) throw err(404, 'Falha não encontrada.'); return i; }
  R('GET', '/issues/:id', true, function (c) {
    var i = issue(c.params.id);
    return Object.assign(issueView(i), { project_name: project(i.project_id).name, comments: db.comments.filter(function (x) { return x.issue_id === i.id; }).map(function (x) { return { id: x.id, text: x.text, created_at: x.created_at, user_name: db.user.name }; }) });
  });
  R('PATCH', '/issues/:id', true, function (c) {
    var i = issue(c.params.id), b = c.body, ch = [];
    if (b.status !== undefined) {
      if (STATUS.indexOf(b.status) < 0) throw err(400, 'Status inválido.');
      if ((b.status === 'falso_positivo' || b.status === 'risco_aceito') && clip(b.justification, 500).trim().length < 5) throw err(400, 'Explique o motivo (mínimo de 5 caracteres) para marcar como falso positivo ou risco aceito.');
      ch.push('status ' + i.status + ' → ' + b.status); i.status = b.status; i.justification = (b.status === 'falso_positivo' || b.status === 'risco_aceito') ? clip(b.justification, 500).trim() : null;
    }
    if (b.assignee_id !== undefined) { if (b.assignee_id !== null && !memberName(Number(b.assignee_id))) throw err(400, 'Responsável inválido.'); i.assignee_id = b.assignee_id; ch.push('responsável'); }
    if (b.due !== undefined) { if (b.due !== null && !/^\d{4}-\d{2}-\d{2}$/.test(b.due)) throw err(400, 'Prazo inválido.'); i.due = b.due; ch.push('prazo'); }
    i.updated_at = now(); audit('falha_alterada', '#' + i.id + ' ' + i.rule + ': ' + ch.join(', ')); save(); return { ok: true };
  });
  R('POST', '/issues/:id/comments', true, function (c) {
    var i = issue(c.params.id), t = clip(c.body.text, 1000).trim(); if (!t) throw err(400, 'Escreva o comentário.');
    db.comments.push({ id: ++db.seq.c, issue_id: i.id, text: t, created_at: now() }); audit('falha_comentada', '#' + i.id + ' ' + i.rule); save(); return { ok: true };
  });

  /* painel */
  R('GET', '/dashboard', true, function () {
    var openI = db.issues.filter(function (i) { return OPEN[i.status]; }), by = { critica: 0, alta: 0, media: 0, baixa: 0 };
    openI.forEach(function (i) { by[i.severity]++; });
    var latest = db.projects.map(function (p) { var la = lastAnalysis(p.id); return { id: p.id, name: p.name, score: la ? la.score : null, grade: la ? la.grade : null, last_at: la ? la.created_at : null, open_issues: openCount(p.id), open_critical: openCount(p.id, 'critica') }; });
    var scored = latest.filter(function (p) { return p.score != null; }), since = new Date(Date.now() - 30 * 86400000).toISOString(), today = new Date().toISOString().slice(0, 10);
    var owasp = {}, rules = {};
    openI.forEach(function (i) { var k = i.owasp || 'Sem classificação'; owasp[k] = (owasp[k] || 0) + 1; var r = rules[i.rule] || (rules[i.rule] = { rule: i.rule, message: i.message, sev: i.severity, n: 0 }); r.n++; if (sevIdx(i.severity) < sevIdx(r.sev)) r.sev = i.severity; });
    return {
      totals: { projects: latest.length, analyses: db.analyses.length, avg_score: scored.length ? Math.round(scored.reduce(function (s, p) { return s + p.score; }, 0) / scored.length) : null, open: openI.length, by_severity: by,
        fixed_30d: db.issues.filter(function (i) { return i.status === 'corrigida' && i.updated_at >= since; }).length, new_30d: db.issues.filter(function (i) { return i.created_at >= since; }).length,
        mine: openI.filter(function (i) { return i.assignee_id === 1; }).length, overdue: openI.filter(function (i) { return i.due && i.due < today; }).length },
      trend: db.analyses.slice(-40).map(function (a) { return { at: a.created_at, score: a.score, project: project(a.project_id).name }; }),
      owasp: Object.keys(owasp).map(function (k) { return { name: k, n: owasp[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 10),
      top_rules: Object.keys(rules).map(function (k) { return rules[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 8),
      projects: latest.sort(function (a, b) { return a.name.localeCompare(b.name, 'pt-BR'); }),
      activity: db.audit.filter(function (a) { return /analise_salva|falha_alterada|falha_comentada|projeto_criado/.test(a.action); }).slice(-12).reverse()
    };
  });

  /* ---------- despacho ---------- */
  App.api = function (method, path, body) {
    return new Promise(function (resolve, reject) {
      try {
        var u = new URL(path, 'http://local'), m = String(method).toUpperCase(), r = null, params = null;
        for (var k = 0; k < routes.length; k++) { if (routes[k].method === m) { var mt = u.pathname.match(routes[k].re); if (mt) { r = routes[k]; params = mt.groups || {}; break; } } }
        if (!r) throw err(404, 'Rota não encontrada.');
        if (r.auth && sessionStorage.getItem(SESSION) !== '1') throw err(401, 'Sessão expirada. Entre de novo.', { login: true });
        var out = r.fn({ body: body || {}, params: params, query: u.searchParams });
        setTimeout(function () { resolve(JSON.parse(JSON.stringify(out))); }, 0);
      } catch (e) { setTimeout(function () { if (e.status === 401 && e.data && e.data.login && App.onExpired) App.onExpired(); reject(e); }, 0); }
    });
  };

  App.localDb = {
    export: function () { return JSON.stringify(db); },
    import: function (text) {
      return new Promise(function (resolve, reject) {
        try { var d = JSON.parse(text); if (!d || d.v !== 1 || !Array.isArray(d.projects) || !Array.isArray(d.issues) || !Array.isArray(d.analyses) || !d.user || !d.settings) throw new Error('x'); db = d; save(); App.config = { company: db.settings.company_name, logo: db.settings.logo }; App.applyBrand(); resolve(); }
        catch (e) { reject(new Error('Arquivo de backup inválido.')); }
      });
    },
    reset: function () { var u = db.user, s = db.settings; db = fresh(); db.user = u; db.settings = s; save(); }
  };
})();


;/* ===== report.js ===== */
/* Chef Sistem — relatórios: PDF (impressão), CSV, JSON, SARIF e Markdown */
(function () {
  'use strict';
  var App = window.App, h = App.h;

  // aceita falhas vindas da análise local (f.fix.text) ou do servidor (f.fix_text)
  function norm(f) {
    return {
      file: f.file || '', line: f.line || 0, severity: f.severity, category: f.categoryLabel || f.category || '', rule: f.rule, cwe: f.cwe || '', owasp: f.owasp || '',
      message: f.message || '', risk: f.risk || f.why || '', before: f.before || '',
      fixText: f.fix ? (f.fix.text || '') : (f.fix_text || ''), fixAfter: f.fix ? (f.fix.after || '') : (f.fix_after || ''), status: f.status || ''
    };
  }
  function listOf(r) { return (r.findings || r.issues || []).map(norm); }
  function counts(list) { var c = { critica: 0, alta: 0, media: 0, baixa: 0 }; list.forEach(function (f) { c[f.severity]++; }); return c; }
  var stamp = function () { return new Date().toISOString().slice(0, 10); };
  var slug = function (s) { return String(s || 'relatorio').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'relatorio'; };

  /* ----- CSV (separador ";" para abrir direto no Excel em português; células que começam com = + - @ ganham aspas simples para evitar injeção de fórmulas) ----- */
  function cell(v) { v = String(v == null ? '' : v).replace(/\r?\n/g, ' ').trim(); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
  function toCSV(r) {
    var head = ['Arquivo', 'Linha', 'Severidade', 'Categoria', 'Regra', 'CWE', 'OWASP', 'Falha', 'Risco', 'Como resolver', 'Trecho', 'Status'];
    var rows = listOf(r).map(function (f) { return [f.file, f.line, App.SEV_LABEL[f.severity], f.category, f.rule, f.cwe, f.owasp, f.message, f.risk, f.fixText, f.before, App.STATUS_LABEL[f.status] || f.status].map(cell).join(';'); });
    return '\ufeff' + [head.map(cell).join(';')].concat(rows).join('\r\n');
  }

  /* ----- SARIF 2.1.0 (GitHub Code Scanning, VS Code, Azure DevOps...) ----- */
  function toSARIF(r) {
    var list = listOf(r), rules = {}, level = { critica: 'error', alta: 'error', media: 'warning', baixa: 'note' };
    list.forEach(function (f) {
      if (!rules[f.rule]) rules[f.rule] = { id: f.rule, name: f.rule, shortDescription: { text: f.message }, fullDescription: { text: f.risk || f.message }, help: { text: f.fixText || 'Revise o trecho indicado.' }, properties: { tags: ['security'].concat(f.cwe ? [f.cwe] : []).concat(f.owasp ? ['OWASP ' + f.owasp] : []) } };
    });
    return JSON.stringify({
      $schema: 'https://json.schemastore.org/sarif-2.1.0.json', version: '2.1.0',
      runs: [{ tool: { driver: { name: 'Chef Sistem', rules: Object.keys(rules).map(function (k) { return rules[k]; }) } },
        results: list.map(function (f) { return { ruleId: f.rule, level: level[f.severity], message: { text: f.message + (f.risk ? ' Risco: ' + f.risk : '') },
          locations: [{ physicalLocation: { artifactLocation: { uri: f.file || 'codigo' }, region: { startLine: Math.max(1, f.line) } } }] }; }) }]
    }, null, 2);
  }

  function toJSON(r, meta) {
    return JSON.stringify({ gerado_em: new Date().toISOString(), ...(meta || {}), resumo: r.summary || { total: (r.findings || r.issues || []).length, nota: r.score }, arquivos: r.files || [], falhas: listOf(r) }, null, 2);
  }

  function toMD(r, meta) {
    meta = meta || {};
    var list = listOf(r), c = counts(list), L = ['# Relatório de segurança' + (meta.project ? ' — ' + meta.project : ''), ''];
    L.push('- Data: ' + new Date().toLocaleString('pt-BR'));
    if (meta.label) L.push('- Análise: ' + meta.label);
    var sc = r.summary ? r.summary.score : r.score;
    L.push('- Nota: ' + sc + '/100', '- Falhas: ' + list.length + ' (críticas ' + c.critica + ', altas ' + c.alta + ', médias ' + c.media + ', baixas ' + c.baixa + ')', '');
    list.forEach(function (f, i) {
      L.push('## ' + (i + 1) + '. [' + App.SEV_LABEL[f.severity] + '] ' + f.message);
      L.push('- ' + (f.file ? f.file + ':' : 'Linha ') + f.line + ' · ' + f.rule + (f.cwe ? ' · ' + f.cwe : '') + (f.owasp ? ' · OWASP ' + f.owasp : ''), '');
      if (f.before) L.push('```', f.before, '```', '');
      if (f.risk) L.push('**Risco:** ' + f.risk, '');
      if (f.fixText) L.push('**Como resolver:** ' + f.fixText, '');
      if (f.fixAfter) L.push('```', f.fixAfter, '```', '');
    });
    return L.join('\n');
  }

  /* ----- PDF: monta o relatório num iframe e abre a impressão (escolha "Salvar como PDF") ----- */
  var PRINT_CSS = '@page{size:A4;margin:16mm 14mm}*{box-sizing:border-box}body{font-family:"Segoe UI",system-ui,Arial,sans-serif;color:#1c1719;font-size:12px;line-height:1.5;margin:0}' +
    'h1{font-size:22px;margin:0}h2{font-size:15px;margin:22px 0 8px;padding-bottom:4px;border-bottom:2px solid #7a1c2e}h3{font-size:13px;margin:0 0 4px}p{margin:0 0 6px}' +
    '.head{display:flex;align-items:center;gap:14px;border-bottom:3px solid #7a1c2e;padding-bottom:12px;margin-bottom:14px}.head img{max-height:48px;max-width:140px}.sub{color:#6b6165}' +
    '.meta{display:grid;grid-template-columns:repeat(2,1fr);gap:2px 24px;font-size:12px;margin-bottom:6px}.score{display:flex;align-items:center;gap:18px;margin:10px 0}' +
    '.big{font-size:44px;font-weight:800;line-height:1}.grade{border:2px solid #7a1c2e;color:#7a1c2e;border-radius:6px;padding:2px 12px;font-weight:800;font-size:20px}' +
    '.bar{display:flex;height:12px;border-radius:6px;overflow:hidden;background:#eee;margin:8px 0}.bar span{display:block;height:100%}table{border-collapse:collapse;width:100%;margin:6px 0}th,td{border:1px solid #ddd;padding:5px 8px;text-align:left;vertical-align:top}th{background:#f4f0f1}' +
    '.f{border:1px solid #ddd;border-left:5px solid var(--c);border-radius:4px;padding:8px 10px;margin:8px 0;page-break-inside:avoid}.sev{font-weight:800;color:var(--c)}.tag{font-family:Consolas,monospace;font-size:10.5px;border:1px solid #ccc;border-radius:3px;padding:0 5px;margin-right:4px;color:#555}' +
    'pre{background:#f4f0f1;border:1px solid #e3dcde;border-radius:3px;padding:6px 8px;font:11px/1.5 Consolas,monospace;white-space:pre-wrap;word-break:break-all;margin:4px 0}.lab{font-weight:700}.foot{margin-top:24px;color:#6b6165;font-size:10.5px;border-top:1px solid #ddd;padding-top:6px}' +
    '.critica{--c:#c4243f}.alta{--c:#c06812}.media{--c:#95790d}.baixa{--c:#5a6878}.pb{page-break-before:always}';
  var COLORS = { critica: '#c4243f', alta: '#c06812', media: '#95790d', baixa: '#5a6878' };

  function printReport(r, meta) {
    meta = meta || {};
    var list = listOf(r), c = counts(list), total = list.length;
    var sum = r.summary || {}, score = sum.score != null ? sum.score : r.score, grade = sum.grade || r.grade || '';
    var company = (App.config && App.config.company) || 'Chef Sistem', logo = App.config && App.config.logo;
    var frame = h('iframe', { style: { position: 'fixed', left: '-9999px', top: '0', width: '900px', height: '600px', border: '0' }, 'aria-hidden': 'true', srcdoc: '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relatório de segurança</title><style>' + PRINT_CSS + '</style></head><body></body></html>' });
    frame.addEventListener('load', function () {
      var doc = frame.contentDocument;
      function E(tag, attrs) {
        var el = doc.createElement(tag);
        Object.keys(attrs || {}).forEach(function (k) { if (k === 'text') el.textContent = attrs[k]; else if (k === 'class') el.className = attrs[k]; else if (k === 'style') el.setAttribute('style', attrs[k]); else el.setAttribute(k, attrs[k]); });
        for (var i = 2; i < arguments.length; i++) { var x = arguments[i]; if (x == null || x === false) continue; (Array.isArray(x) ? x : [x]).forEach(function (n) { el.appendChild(n.nodeType ? n : doc.createTextNode(String(n))); }); }
        return el;
      }
      var body = doc.body;
      body.appendChild(E('div', { class: 'head' }, logo ? E('img', { src: logo, alt: '' }) : null, E('div', {}, E('h1', { text: 'Relatório de segurança de código' }), E('div', { class: 'sub', text: company }))));
      body.appendChild(E('div', { class: 'meta' },
        E('div', {}, E('span', { class: 'lab', text: 'Projeto: ' }), meta.project || '—'), E('div', {}, E('span', { class: 'lab', text: 'Data: ' }), App.fmtDate(meta.at || new Date().toISOString())),
        E('div', {}, E('span', { class: 'lab', text: 'Análise: ' }), meta.label || '—'), E('div', {}, E('span', { class: 'lab', text: 'Responsável: ' }), meta.by || (App.user && App.user.name) || '—'),
        E('div', {}, E('span', { class: 'lab', text: 'Arquivos analisados: ' }), String(sum.fileCount || (r.files || []).length || 1)), E('div', {}, E('span', { class: 'lab', text: 'Linhas: ' }), String(sum.lines || r.lines || '—'))));

      body.appendChild(E('h2', { text: 'Resumo para a gestão' }));
      var meaning = { A: 'Excelente', B: 'Bom', C: 'Requer atenção', D: 'Risco alto', E: 'Risco crítico' }[grade] || '';
      body.appendChild(E('div', { class: 'score' }, E('div', { class: 'big', text: String(score) + '/100' }), grade ? E('div', { class: 'grade', text: grade }) : null, E('div', {}, E('strong', { text: meaning }))));
      var bar = E('div', { class: 'bar' });
      App.SEV.forEach(function (k) { if (c[k]) bar.appendChild(E('span', { style: 'width:' + (c[k] / total * 100) + '%;background:' + COLORS[k] })); });
      body.appendChild(bar);
      body.appendChild(E('p', { text: total === 0 ? 'Nenhuma falha foi encontrada pelas regras do Chef Sistem.' : 'Foram encontradas ' + total + ' falhas: ' + c.critica + ' críticas, ' + c.alta + ' altas, ' + c.media + ' médias e ' + c.baixa + ' baixas.' }));
      body.appendChild(E('p', { text: c.critica ? 'Recomendação: priorize as falhas críticas. Elas podem permitir acesso indevido a dados, controle do servidor ou vazamento de credenciais, e devem ser corrigidas antes de publicar ou manter o sistema em produção.' : c.alta ? 'Recomendação: corrija as falhas de severidade alta no próximo ciclo de desenvolvimento; elas aumentam de forma relevante o risco de ataque.' : total ? 'Recomendação: o sistema não tem falhas graves detectadas. Aplique os ajustes de prevenção e repita a análise a cada entrega.' : 'Recomendação: mantenha análises periódicas a cada nova versão.' }));
      var tb = E('table', {}, E('tr', {}, E('th', { text: 'Severidade' }), E('th', { text: 'Quantidade' })));
      App.SEV.forEach(function (k) { tb.appendChild(E('tr', {}, E('td', { text: App.SEV_LABEL[k] }), E('td', { text: String(c[k]) }))); });
      body.appendChild(tb);

      if (total) {
        body.appendChild(E('h2', { text: 'Principais riscos' }));
        list.slice(0, 5).forEach(function (f, i) { body.appendChild(E('p', {}, E('strong', { text: (i + 1) + '. ' + f.message }), ' ', f.risk)); });
        body.appendChild(E('h2', { class: 'pb', text: 'Detalhamento técnico' }));
        list.forEach(function (f, i) {
          body.appendChild(E('div', { class: 'f ' + f.severity },
            E('h3', {}, E('span', { class: 'sev', text: App.SEV_LABEL[f.severity] + ' ' }), (i + 1) + '. ' + f.message),
            E('div', {}, E('span', { class: 'tag', text: (f.file ? f.file + ':' : 'linha ') + f.line }), E('span', { class: 'tag', text: f.rule }), f.cwe ? E('span', { class: 'tag', text: f.cwe }) : null, f.owasp ? E('span', { class: 'tag', text: 'OWASP ' + f.owasp }) : null),
            f.before ? E('pre', { text: f.before }) : null,
            f.risk ? E('p', {}, E('span', { class: 'lab', text: 'Risco: ' }), f.risk) : null,
            f.fixText ? E('p', {}, E('span', { class: 'lab', text: 'Como resolver: ' }), f.fixText) : null,
            f.fixAfter ? E('pre', { text: f.fixAfter }) : null));
        });
      }
      body.appendChild(E('div', { class: 'foot', text: 'Gerado pelo Chef Sistem em ' + new Date().toLocaleString('pt-BR') + '. A análise automática é uma triagem inicial e não substitui um teste de invasão ou a revisão por especialistas.' }));
      setTimeout(function () { frame.contentWindow.focus(); frame.contentWindow.print(); setTimeout(function () { if (frame.parentNode) frame.parentNode.removeChild(frame); }, 60000); }, 250);
    });
    document.body.appendChild(frame);
  }

  /* ----- janela "Exportar" ----- */
  function openExport(getResult, meta) {
    meta = meta || {};
    var r = getResult(); if (!r) return;
    var base = slug(meta.project || meta.label) + '-' + stamp();
    var opt = function (title, desc, fn) { return h('button', { class: 'btn ghost block', type: 'button', style: { 'justify-content': 'space-between', 'margin-bottom': '8px', height: '52px' }, on: { click: function () { fn(); close(); } } }, h('span', { style: { 'text-align': 'left' } }, h('strong', { text: title }), h('br'), h('span', { class: 'hint', text: desc })), '↓'); };
    var close = App.modal({ title: 'Exportar relatório', body: [
      opt('PDF', 'Abre a impressão: escolha "Salvar como PDF". Resumo para a gestão + parte técnica.', function () { printReport(r, meta); }),
      opt('CSV (Excel)', 'Uma linha por falha, abre direto no Excel.', function () { App.download(base + '.csv', toCSV(r), 'text/csv;charset=utf-8'); }),
      opt('JSON', 'Dados completos para integrar com outros sistemas.', function () { App.download(base + '.json', toJSON(r, meta), 'application/json'); }),
      opt('SARIF', 'Formato padrão de ferramentas de segurança (GitHub, VS Code, Azure DevOps).', function () { App.download(base + '.sarif', toSARIF(r), 'application/json'); }),
      opt('Markdown', 'Texto simples para colar em tickets e documentação.', function () { App.download(base + '.md', toMD(r, meta), 'text/markdown;charset=utf-8'); })
    ] });
  }

  App.report = { csv: toCSV, sarif: toSARIF, json: toJSON, md: toMD, print: printReport, openExport: openExport };
})();


;/* ===== view-analyze.js ===== */
/* Chef Sistem — tela "Analisar": código colado, arquivos/pasta, ZIP e GitHub */
(function () {
  'use strict';
  var App = window.App, h = App.h, CS = window.ChefSistem;
  var MAX_FILE = 500 * 1024, MAX_FILES = 1500, LINE_H = 21;

  var SAMPLES = {
    js: ['JavaScript / Node (back-end)', [
      "const express = require('express');", "const jwt = require('jsonwebtoken');", "const app = express();", "const apiKey = \"chave-de-exemplo-123456\";", "",
      "app.post('/login', (req, res) => {", "  const { user, senha } = req.body;", "  const sql = \"SELECT * FROM users WHERE email = '\" + user + \"'\";", "  db.query(sql);",
      "  if (senha === 'admin123') {", "    const token = jwt.sign({ id: user }, 'segredo-fixo', {});", "    return res.json({ token });", "  }", "  res.redirect(req.query.next);", "});", "",
      "app.get('/arquivo', (req, res) => {", "  fs.readFile('/dados/' + req.query.nome, (e, d) => res.send(d));", "});", "",
      "app.post('/perfil', (req, res) => {", "  User.create(req.body);", "  document.getElementById('msg').innerHTML = req.body.nome;", "});"].join('\n')],
    php: ['PHP (back-end)', ["<?php", "$id = $_GET['id'];", "$r = mysqli_query($con, \"SELECT * FROM users WHERE id = \" . $id);", "echo $_GET['nome'];", "system(\"ping \" . $_GET['host']);",
      "$senha_admin = 'abc12345';", "include($_GET['pagina']);", "$hash = md5($senha);", "$obj = unserialize($_COOKIE['dados']);"].join('\n')],
    python: ['Python (Flask)', ["import os, pickle, random", "from flask import Flask, request", "app = Flask(__name__)", "SECRET_KEY = \"minha-chave-super-secreta\"", "", "@app.route('/buscar')", "def buscar():",
      "    cur.execute(f\"SELECT * FROM produtos WHERE nome = '{request.args['q']}'\")", "    os.system('ls ' + request.args['pasta'])", "    dados = pickle.loads(request.data)", "    token = random.randint(100000, 999999)", "", "app.run(debug=True)"].join('\n')],
    html: ['HTML (front-end)', ["<!DOCTYPE html>", "<html>", "<head><title>Login</title></head>", "<body>", "  <!-- usuário de teste: admin / senha: 12345 -->", "  <form action=\"/login\">",
      "    <input type=\"text\" name=\"usuario\">", "    <input type=\"password\" name=\"senha\">", "  </form>", "  <a href=\"https://exemplo.com\" target=\"_blank\">Parceiro</a>", "  <script src=\"https://cdn.exemplo.com/lib.js\"></script>",
      "  <button onclick=\"entrar()\">Entrar</button>", "  <script>", "    document.getElementById('aviso').innerHTML = location.hash;", "  </script>", "</body>", "</html>"].join('\n')],
    docker: ['Dockerfile + compose', ["FROM node:latest", "ENV DB_PASSWORD=minhasenha123", "RUN curl -sL https://exemplo.com/setup.sh | bash", "EXPOSE 22 3000", "CMD [\"node\", \"app.js\"]"].join('\n')]
  };

  /* estado mantido ao navegar entre telas */
  var S = { mode: 'codigo', code: '', lang: 'auto', files: [], sourceLabel: '', result: null, saved: null, filters: { critica: true, alta: true, media: true, baixa: true }, shown: 50, showFiles: false, busy: false };

  /* ---------- resultado unificado ---------- */
  function unify(parts, source, label) {
    var findings = [], files = [], skipped = [], lines = 0, pen = 0, by = { critica: 0, alta: 0, media: 0, baixa: 0 }, cat = {}, note = '';
    parts.forEach(function (p) {
      findings = findings.concat(p.findings); files = files.concat(p.files); skipped = skipped.concat(p.skipped || []); lines += p.lines; if (p.note && !note) note = p.note;
    });
    findings.sort(function (a, b) { return App.SEV.indexOf(a.severity) - App.SEV.indexOf(b.severity) || (a.file < b.file ? -1 : a.file > b.file ? 1 : 0) || a.line - b.line; });
    findings.forEach(function (f, i) { f.n = i + 1; by[f.severity]++; cat[f.category] = (cat[f.category] || 0) + 1; pen += CS.severities[f.severity].weight; });
    var score = CS.scoreOf(pen, lines);
    return { source: source, label: label, files: files, findings: findings, skipped: skipped, note: note,
      summary: { total: findings.length, bySeverity: by, byCategory: cat, score: score, grade: CS.gradeOf(score), lines: lines, fileCount: files.length } };
  }

  /* ---------- leitura de arquivos ---------- */
  function wanted(path) { return !!CS.languageForFile(path) && !CS.ignored(path); }
  function readFileList(list, progress) {
    var arr = Array.prototype.slice.call(list), out = [], skipped = [], i = 0;
    function next() {
      if (i >= arr.length || out.length >= MAX_FILES) return Promise.resolve();
      var f = arr[i++], path = f.path || f.webkitRelativePath || f.name;
      progress('Lendo arquivos…', i / arr.length);
      if (!wanted(path) || f.size > MAX_FILE) { skipped.push(path); return next(); }
      return f.text().then(function (code) { out.push({ path: path, code: code }); }).then(next);
    }
    return next().then(function () { return { files: out, skipped: skipped }; });
  }
  function entryFiles(entry, base) {
    return new Promise(function (resolve) {
      if (entry.isFile) return entry.file(function (f) { f.path = (base || '') + f.name; resolve([f]); }, function () { resolve([]); });
      if (!entry.isDirectory || CS.ignored((base || '') + entry.name + '/x')) return resolve([]);
      var reader = entry.createReader(), all = [];
      (function more() {
        reader.readEntries(function (ents) {
          if (!ents.length) return Promise.all(all).then(function (lists) { resolve([].concat.apply([], lists)); });
          ents.forEach(function (e) { all.push(entryFiles(e, (base || '') + entry.name + '/')); });
          more();
        }, function () { resolve([]); });
      })();
    });
  }
  function readZip(file, progress) {
    return JSZip.loadAsync(file).then(function (zip) {
      var entries = []; zip.forEach(function (p, e) { if (!e.dir) entries.push([p, e]); });
      var first = entries.length ? entries[0][0].split('/')[0] : '', strip = entries.length > 1 && entries.every(function (x) { return x[0].indexOf(first + '/') === 0; });
      var out = [], skipped = [], i = 0;
      function next() {
        if (i >= entries.length || out.length >= MAX_FILES) return Promise.resolve();
        var p = entries[i][0], e = entries[i][1]; i++;
        var path = strip ? p.slice(first.length + 1) : p;
        progress('Descompactando…', i / entries.length);
        if (!wanted(path)) { skipped.push(path); return next(); }
        return e.async('string').then(function (code) { if (code.length > MAX_FILE) skipped.push(path); else out.push({ path: path, code: code }); }).then(next);
      }
      return next().then(function () { return { files: out, skipped: skipped }; });
    });
  }
  function parseGithub(u) {
    u = String(u || '').trim().replace(/\.git$/, '').replace(/\/$/, '');
    var m = u.match(/github\.com[\/:]([^\/\s]+)\/([^\/\s#?]+)(?:\/tree\/([^\/\s#?]+))?/i) || u.match(/^([\w.-]+)\/([\w.-]+)$/);
    return m ? { owner: m[1], repo: m[2], branch: m[3] || '' } : null;
  }
  function gh(url, token, raw) {
    var headers = { Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    return fetch(url, { headers: headers }).then(function (r) {
      if (r.status === 404) throw new Error('Repositório, branch ou arquivo não encontrado (se for privado, informe um token).');
      if (r.status === 401) throw new Error('Token do GitHub inválido.');
      if (r.status === 403 || r.status === 429) throw new Error('Limite de requisições do GitHub atingido. Tente mais tarde ou informe um token.');
      if (!r.ok) throw new Error('O GitHub respondeu com erro ' + r.status + '.');
      return raw ? r.text() : r.json();
    });
  }
  function readGithub(spec, token, progress) {
    var base = 'https://api.github.com/repos/' + spec.owner + '/' + spec.repo;
    progress('Consultando o repositório…', 0.05);
    return (spec.branch ? Promise.resolve(spec.branch) : gh(base, token).then(function (r) { return r.default_branch; })).then(function (branch) {
      return gh(base + '/git/trees/' + encodeURIComponent(branch) + '?recursive=1', token).then(function (tree) {
        var list = (tree.tree || []).filter(function (t) { return t.type === 'blob' && t.size <= MAX_FILE && wanted(t.path); });
        var truncated = !!tree.truncated || list.length > 400;
        list = list.slice(0, 400);
        var out = [], i = 0, workers = 6;
        function work() {
          if (i >= list.length) return Promise.resolve();
          var t = list[i++];
          progress('Baixando arquivos…', 0.1 + 0.9 * i / list.length);
          var url = token ? base + '/contents/' + t.path.split('/').map(encodeURIComponent).join('/') + '?ref=' + encodeURIComponent(branch)
            : 'https://raw.githubusercontent.com/' + spec.owner + '/' + spec.repo + '/' + encodeURIComponent(branch) + '/' + t.path.split('/').map(encodeURIComponent).join('/');
          return gh(url, token, true).then(function (code) { out.push({ path: t.path, code: code }); }, function (e) { if (/Limite|Token/.test(e.message)) throw e; }).then(work);
        }
        var ws = []; for (var k = 0; k < workers; k++) ws.push(work());
        return Promise.all(ws).then(function () { return { files: out, skipped: [], note: truncated ? 'O repositório é grande: foram analisados os primeiros 400 arquivos de código e configuração.' : '', branch: branch }; });
      });
    });
  }

  /* ---------- execução ---------- */
  var ui = {};   // referências à tela atual
  function setProgress(text, frac) {
    if (!ui.progress) return;
    ui.progress.hidden = false; ui.progressText.textContent = text;
    ui.progressBar.style.width = Math.round(Math.max(0, Math.min(1, frac)) * 100) + '%';
  }
  function yieldUI() { return new Promise(function (r) { setTimeout(r, 0); }); }

  function analyzeFiles(read, source, label) {
    S.busy = true; S.saved = null; renderSource();
    var files = read.files, parts = [], i = 0;
    if (!files.length) { S.busy = false; renderSource(); App.toast('Nenhum arquivo de código ou configuração reconhecido.', 'err'); return Promise.resolve(); }
    function step() {
      if (i >= files.length) return Promise.resolve();
      var chunk = files.slice(i, i + 5); i += 5;
      setProgress('Analisando… ' + Math.min(i, files.length) + ' de ' + files.length + ' arquivos', Math.min(i, files.length) / files.length);
      var r = CS.analyzeProject(chunk);
      parts.push({ findings: r.findings, files: r.files, skipped: r.skipped, lines: r.summary.lines });
      return yieldUI().then(step);
    }
    return step().then(function () {
      parts[0].skipped = (parts[0].skipped || []).concat(read.skipped || []);
      var res = unify(parts, source, label);
      if (read.note) res.note = read.note;
      S.result = res; S.shown = 50; S.showFiles = false; S.busy = false;
      renderSource(); renderOutput();
    });
  }
  function fail(e) { S.busy = false; renderSource(); App.fail(e); }

  function runCode() {
    var code = ui.code ? ui.code.value : S.code;
    if (!code.trim()) return App.toast('Cole um código no editor antes de analisar.', 'err');
    var r = CS.analyze(code, { language: S.lang });
    if (!r.ok) return App.toast(r.error, 'err');
    var label = S.sourceLabel || 'codigo-colado';
    r.findings.forEach(function (f) { f.file = label; });
    S.result = unify([{ findings: r.findings, files: [{ path: label, language: r.language, languageLabel: r.languageLabel, lines: r.summary.lines, total: r.summary.total, score: r.summary.score }], skipped: [], lines: r.summary.lines, note: r.note }], 'editor', label);
    S.result.languageLabel = r.languageLabel; S.saved = null; S.shown = 50;
    renderOutput(); renderGutter(markers());
  }

  /* ---------- editor ---------- */
  function renderGutter(mk) {
    if (!ui.gutter) return;
    var total = ui.code.value.split('\n').length;
    App.clear(ui.gutter);
    for (var i = 1; i <= total; i++) ui.gutter.appendChild(h('div', { text: String(i), class: mk && mk[i] ? 'sev-' + mk[i] : '' }));
    ui.gutter.scrollTop = ui.code.scrollTop;
  }
  function markers() {
    var m = {};
    if (S.result && S.result.source === 'editor') S.result.findings.forEach(function (f) { var c = m[f.line]; if (!c || App.SEV.indexOf(f.severity) < App.SEV.indexOf(c)) m[f.line] = f.severity; });
    return m;
  }
  function goToLine(n) {
    if (S.mode !== 'codigo' || !ui.code) return;
    var lines = ui.code.value.split('\n'), start = 0;
    for (var i = 0; i < n - 1 && i < lines.length; i++) start += lines[i].length + 1;
    ui.code.focus(); ui.code.setSelectionRange(start, start + (lines[n - 1] || '').length);
    ui.code.scrollTop = Math.max(0, (n - 4) * LINE_H); ui.gutter.scrollTop = ui.code.scrollTop;
  }
  function applyFix(f) {
    var lines = ui.code.value.split('\n'), cur = lines[f.line - 1];
    if (cur == null || cur.trim().indexOf(f.before.trim().slice(0, 60)) !== 0) return App.toast('O código mudou desde a análise. Analise de novo antes de aplicar.', 'err');
    var indent = cur.match(/^\s*/)[0], news = f.fix.after.split('\n').map(function (l) { return indent + l; });
    var diff = h('div', { class: 'diff' }, h('div', { class: 'del', text: '- ' + cur }), news.map(function (l) { return h('div', { class: 'add', text: '+ ' + l }); }));
    App.modal({ title: 'Aplicar correção na linha ' + f.line, body: [h('p', { class: 'hint', text: 'Confira a mudança. Depois de aplicar, rode a análise de novo.', style: { 'margin-bottom': '10px' } }), diff],
      actions: [{ label: 'Cancelar' }, { label: 'Aplicar no editor', kind: 'primary', onClick: function () {
        lines.splice.apply(lines, [f.line - 1, 1].concat(news)); ui.code.value = lines.join('\n'); S.code = ui.code.value; renderGutter(); goToLine(f.line); App.toast('Correção aplicada. Analise de novo para confirmar.');
      } }] });
  }
  function explain(f) {
    var body = h('p', { text: 'Gerando explicação…' });
    App.modal({ title: 'Em linguagem simples', body: body, actions: [{ label: 'Fechar' }] });
    App.post('/explain', { message: f.message, risk: f.risk, fix_text: f.fix && f.fix.text || f.fix_text, before: f.before }).then(function (r) { body.textContent = r.text; }, function (e) { body.textContent = e.message; });
  }

  /* ---------- cartão de falha (usado também no detalhe de análise) ---------- */
  App.findingCard = function (f, o) {
    o = o || {};
    var fix = f.fix || { text: f.fix_text, after: f.fix_after };
    var loc = (o.showFile && f.file ? f.file + ':' : 'Linha ') + f.line;
    var head = h('div', { class: 'f-head' }, h('div', { class: 'f-sev' }, App.SEV_LABEL[f.severity], h('span', { text: f.categoryLabel || f.category_label || ({ seguranca: 'Segurança', bug: 'Bug', 'boas-praticas': 'Boas práticas', desempenho: 'Desempenho' }[f.category] || f.category || '') })),
      h('button', { class: 'f-line', type: 'button', title: o.onJump ? 'Ir para a linha' : '', text: loc, on: { click: function () { if (o.onJump) o.onJump(f); } } }));
    var tags = h('div', { class: 'f-tags' }, h('span', { class: 'tag', text: f.rule }), f.cwe ? h('span', { class: 'tag', text: f.cwe }) : null, f.owasp ? h('span', { class: 'tag', text: 'OWASP ' + f.owasp }) : null, f.status ? App.statusPill(f.status) : null);
    var sec = function (cls, t, x) { return h('div', { class: 'f-sec ' + cls }, h('h4', { text: t }), h('p', { text: x })); };
    var block = function (kind, label, text) {
      var b = h('button', { class: 'copy', type: 'button', text: 'Copiar' }); b.addEventListener('click', function () { App.copy(text, b); });
      return h('div', { class: 'code-block ' + kind }, h('div', { class: 'code-label', text: label }), b, h('pre', { text: text }));
    };
    var actions = [];
    if (o.onApply && fix.exact && fix.after && f.before) actions.push(h('button', { class: 'btn ghost small', type: 'button', text: 'Aplicar correção no editor', on: { click: function () { o.onApply(f); } } }));
    if (App.ai) actions.push(h('button', { class: 'btn ghost small', type: 'button', text: 'Explicar em linguagem simples', on: { click: function () { explain(f); } } }));
    return h('article', { class: 'finding sev-' + f.severity }, head, h('h3', { class: 'f-title', text: f.message }), tags,
      f.before ? block('before', 'Trecho encontrado', f.before) : null, (f.risk || f.why) ? sec('f-risk', 'Risco', f.risk || f.why) : null,
      fix.text ? sec('f-fix', 'Como resolver', fix.text) : null, fix.after ? block('after', 'Exemplo corrigido', fix.after) : null, actions.length ? h('div', { class: 'f-actions' }, actions) : null);
  };

  /* ---------- salvar no projeto ---------- */
  function saveModal(params) {
    var r = S.result; if (!r) return;
    App.get('/projects').then(function (d) {
      var sel = h('select', { style: { width: '100%', height: '40px' } }, d.projects.map(function (p) { return h('option', { value: String(p.id), text: p.name, selected: String(p.id) === String(params && params.projeto) }); }), h('option', { value: 'new', text: '＋ Criar novo projeto…', selected: !d.projects.length }));
      var nameIn = h('input', { type: 'text', maxlength: '80', placeholder: 'Nome do novo projeto' });
      var nameWrap = h('div', {}, h('label', { class: 'lbl', text: 'Nome do projeto' }), nameIn);
      var labelIn = h('input', { type: 'text', maxlength: '120', value: r.label || '' });
      var sync = function () { nameWrap.hidden = sel.value !== 'new'; }; sel.addEventListener('change', sync); sync();
      App.modal({ title: 'Salvar análise no projeto', body: [h('label', { class: 'lbl', text: 'Projeto', style: { 'margin-top': '0' } }), sel, nameWrap, h('label', { class: 'lbl', text: 'Nome desta análise (ex.: versão 1.2, sprint 14)' }), labelIn,
        h('p', { class: 'hint', text: 'As falhas ficam registradas no projeto. Nas próximas análises, o sistema marca sozinho o que foi corrigido.', style: { 'margin-top': '12px' } })],
        actions: [{ label: 'Cancelar' }, { label: 'Salvar', kind: 'primary', onClick: function () {
          var go = function (pid) {
            var label = labelIn.value.trim() || r.label || 'Análise';
            if (r.source === 'editor') r.findings.forEach(function (f) { f.file = label; }), r.files.forEach(function (f) { f.path = label; });
            return App.post('/projects/' + pid + '/analyses', { label: label, source: r.source, language: r.languageLabel || '', lines: r.summary.lines, files: r.files, findings: r.findings }).then(function (res) {
              S.saved = { projectId: pid, name: sel.options[sel.selectedIndex].text, res: res }; renderOutput(); App.toast('Análise salva no projeto.');
            });
          };
          if (sel.value === 'new') {
            if (!nameIn.value.trim()) { App.toast('Informe o nome do novo projeto.', 'err'); return false; }
            return App.post('/projects', { name: nameIn.value.trim() }).then(function (p) { S.saved = null; return go(p.id).then(function () { S.saved.name = nameIn.value.trim(); renderOutput(); }); });
          }
          return go(Number(sel.value));
        } }] });
    }, App.fail);
  }

  /* ---------- painel de resultado ---------- */
  function renderOutput() {
    var box = ui.out; if (!box) return; App.clear(box);
    var head = h('div', { class: 'panel-head' }, h('h2', { text: 'Resultado' }), h('span', { class: 'hint', text: S.result ? (S.result.label || '') : '' }));
    box.appendChild(head);
    var r = S.result;
    if (!r) { box.appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Nenhuma análise ainda' }), h('p', { text: 'Escolha a origem do código à esquerda e clique em analisar. Cada falha aparece com a linha, o risco e como corrigir.' }))); return; }
    var s = r.summary;
    var verdict = s.total === 0 ? 'Nenhuma falha encontrada' : s.bySeverity.critica ? 'Há falhas críticas para corrigir primeiro' : s.bySeverity.alta ? 'Há falhas de severidade alta' : 'Só ajustes de qualidade e prevenção';
    var cats = Object.keys(s.byCategory).map(function (k) { return ({ seguranca: 'Segurança', bug: 'Bug', 'boas-praticas': 'Boas práticas', desempenho: 'Desempenho' }[k] || k) + ' ' + s.byCategory[k]; }).join('  ·  ');
    box.appendChild(h('div', { class: 'summary' }, h('div', { class: 'score-row' }, h('div', { class: 'score' }, String(s.score), h('small', { text: '/100' })),
      h('div', { class: 'score-text' }, h('strong', { text: verdict }), h('span', { text: 'Nota ' + s.grade + ' · ' + s.total + (s.total === 1 ? ' falha' : ' falhas') + ' · ' + (s.fileCount > 1 ? s.fileCount + ' arquivos' : (r.languageLabel || (r.files[0] && r.files[0].languageLabel) || '1 arquivo')) + ' · ' + s.lines + ' linhas' }))),
      App.stackBar(s.bySeverity, s.total), cats ? h('p', { class: 'cats', text: cats }) : null));
    if (r.note) box.appendChild(h('div', { style: { padding: '12px 18px 0' } }, h('p', { class: 'notice', text: r.note })));
    if (r.skipped && r.skipped.length) box.appendChild(h('div', { style: { padding: '8px 18px 0' } }, h('p', { class: 'hint', text: r.skipped.length + ' arquivo(s) ignorado(s) (tipos não analisados, pastas como node_modules ou arquivos grandes).' })));
    if (S.saved) {
      var x = S.saved.res;
      box.appendChild(h('div', { style: { padding: '12px 18px 0' } }, h('p', { class: 'notice' }, 'Salvo em ', h('a', { href: '#/projeto/' + S.saved.projectId, text: S.saved.name }), ': nota ' + x.score + (x.previous_score != null ? ' (antes ' + x.previous_score + ')' : '') + ' · ' + x.new + ' nova(s) · ' + x.fixed + ' corrigida(s) · ' + x.persistent + ' continuam abertas' + (x.reopened ? ' · ' + x.reopened + ' reaberta(s)' : '') + '.')));
    }
    var acts = h('div', { class: 'result-actions' });
    if (App.can('analista')) acts.appendChild(h('button', { class: 'btn primary small', type: 'button', text: 'Salvar no projeto', on: { click: function () { saveModal(ui.params); } } }));
    acts.appendChild(h('button', { class: 'btn ghost small', type: 'button', text: 'Exportar relatório', on: { click: function () { App.report.openExport(function () { return S.result; }, { project: S.saved ? S.saved.name : '', label: r.label }); } } }));
    if (r.files.length > 1) acts.appendChild(h('button', { class: 'btn ghost small', type: 'button', text: S.showFiles ? 'Ocultar arquivos' : 'Ver arquivos (' + r.files.length + ')', on: { click: function () { S.showFiles = !S.showFiles; renderOutput(); } } }));
    box.appendChild(acts);
    if (S.showFiles) {
      var rows = r.files.slice().sort(function (a, b) { return a.score - b.score; }).map(function (f) { return h('tr', {}, h('td', { class: 'mono', text: f.path }), h('td', { text: f.languageLabel || f.language }), h('td', { class: 'num', text: String(f.total) }), h('td', { class: 'num', text: String(f.score) })); });
      box.appendChild(h('div', { class: 'table-wrap', style: { 'max-height': '280px', overflow: 'auto', 'border-bottom': '1px solid var(--line)' } }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', { text: 'Arquivo' }), h('th', { text: 'Tipo' }), h('th', { class: 'num', text: 'Falhas' }), h('th', { class: 'num', text: 'Nota' }))), h('tbody', {}, rows))));
    }
    if (s.total) {
      var fl = h('div', { class: 'filters', style: { padding: '12px 18px', 'border-bottom': '1px solid var(--line)' } });
      App.SEV.forEach(function (k) {
        if (!s.bySeverity[k]) return;
        fl.appendChild(h('button', { class: 'chip sev-' + k, type: 'button', 'aria-pressed': String(S.filters[k]), on: { click: function () { S.filters[k] = !S.filters[k]; S.shown = 50; renderOutput(); } } }, h('i'), App.SEV_LABEL[k], h('span', { class: 'n', text: String(s.bySeverity[k]) })));
      });
      box.appendChild(fl);
    }
    var list = h('div', { class: 'list' });
    var shown = r.findings.filter(function (f) { return S.filters[f.severity]; });
    if (!s.total) list.appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Código limpo' }), h('p', { text: 'Nenhuma das regras encontrou problemas.' })));
    else if (!shown.length) list.appendChild(h('div', { class: 'empty' }, h('p', { text: 'Todos os níveis de severidade estão ocultos nos filtros.' })));
    shown.slice(0, S.shown).forEach(function (f) { list.appendChild(App.findingCard(f, { showFile: r.source !== 'editor', onJump: r.source === 'editor' ? function (x) { goToLine(x.line); } : null, onApply: r.source === 'editor' ? applyFix : null })); });
    if (shown.length > S.shown) list.appendChild(h('button', { class: 'btn ghost', type: 'button', text: 'Mostrar mais (' + (shown.length - S.shown) + ' restantes)', on: { click: function () { S.shown += 50; renderOutput(); } } }));
    box.appendChild(list);
  }

  /* ---------- painel de origem ---------- */
  function dropZone(onFiles, extra) {
    var dz = h('div', { class: 'dropzone' });
    ['dragenter', 'dragover'].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('over'); }); });
    dz.addEventListener('drop', function (e) {
      var items = e.dataTransfer.items;
      if (items && items.length && items[0].webkitGetAsEntry) {
        var ents = []; for (var i = 0; i < items.length; i++) { var en = items[i].webkitGetAsEntry(); if (en) ents.push(en); }
        Promise.all(ents.map(function (en) { return entryFiles(en, ''); })).then(function (l) { onFiles([].concat.apply([], l)); });
      } else onFiles(e.dataTransfer.files);
    });
    return dz;
  }
  function renderSource() {
    var box = ui.src; if (!box) return; App.clear(box);
    var tabs = [['codigo', 'Colar código'], ['arquivos', 'Arquivos / pasta'], ['zip', 'ZIP'], ['github', 'GitHub']];
    box.appendChild(h('div', { class: 'panel-head', style: { padding: '0 10px' } }, h('div', { class: 'tabs', role: 'tablist', style: { margin: 0, border: 0 } }, tabs.map(function (t) {
      return h('button', { class: 'tab', role: 'tab', type: 'button', 'aria-selected': String(S.mode === t[0]), text: t[1], on: { click: function () { if (S.busy) return; S.mode = t[0]; renderSource(); } } });
    }))));
    ui.code = ui.gutter = null;
    ui.progressText = h('span', { class: 'hint' }); ui.progressBar = h('div');
    ui.progress = h('div', { hidden: true }, h('div', { class: 'progress' }, ui.progressBar), h('p', { class: 'hint', style: { margin: '6px 18px 14px' } }, ui.progressText));

    if (S.mode === 'codigo') {
      var lang = h('select', { 'aria-label': 'Linguagem', on: { change: function () { S.lang = lang.value; if (ui.code.value.trim()) runCode(); } } }, CS.languages.map(function (l) { return h('option', { value: l[0], text: l[1], selected: S.lang === l[0] }); }));
      var smp = h('select', { 'aria-label': 'Exemplos', on: { change: function () { var x = SAMPLES[smp.value]; if (!x) return; ui.code.value = x[1]; S.code = x[1]; S.lang = 'auto'; S.sourceLabel = 'exemplo-' + smp.value; renderGutter(); lang.value = 'auto'; smp.value = ''; runCode(); } } },
        h('option', { value: '', text: 'Carregar exemplo…' }), Object.keys(SAMPLES).map(function (k) { return h('option', { value: k, text: SAMPLES[k][0] }); }));
      var file = h('input', { type: 'file', hidden: true, accept: '.js,.mjs,.cjs,.ts,.tsx,.jsx,.html,.htm,.php,.py,.java,.cs,.go,.rb,.sql,.txt', on: { change: function (e) {
        var f = e.target.files[0]; if (!f) return; f.text().then(function (t) { ui.code.value = t; S.code = t; S.lang = 'auto'; S.sourceLabel = f.name; renderGutter(); runCode(); }); e.target.value = '';
      } } });
      box.appendChild(h('div', { class: 'row', style: { padding: '10px 14px', 'border-bottom': '1px solid var(--line)' } }, lang, smp, h('button', { class: 'btn ghost small', type: 'button', text: 'Abrir arquivo', on: { click: function () { file.click(); } } }), file));
      ui.gutter = h('div', { class: 'gutter', 'aria-hidden': 'true' });
      ui.code = h('textarea', { id: 'code-editor', 'aria-label': 'Código a analisar', spellcheck: 'false', wrap: 'off', autocomplete: 'off', placeholder: 'Cole aqui o código que você quer analisar (back-end, front-end ou full stack) ou abra um arquivo.', on: {
        input: function () { S.code = ui.code.value; renderGutter(); }, scroll: function () { ui.gutter.scrollTop = ui.code.scrollTop; },
        keydown: function (e) {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(); }
          if (e.key === 'Tab') { e.preventDefault(); var p = ui.code.selectionStart; ui.code.value = ui.code.value.slice(0, p) + '  ' + ui.code.value.slice(ui.code.selectionEnd); ui.code.selectionStart = ui.code.selectionEnd = p + 2; S.code = ui.code.value; renderGutter(); }
        } } });
      ui.code.value = S.code;
      box.appendChild(h('div', { class: 'code-wrap' }, ui.gutter, ui.code));
      box.appendChild(h('div', { class: 'panel-foot' }, h('span', { class: 'hint', text: 'Ctrl + Enter para analisar' }), h('button', { class: 'btn primary', type: 'button', text: 'Analisar código', on: { click: runCode } })));
      renderGutter(markers());
    } else if (S.mode === 'arquivos') {
      var go = function (list) { if (!list || !list.length) return; readFileList(list, setProgress).then(function (read) { analyzeFiles(read, 'arquivos', 'Pasta ' + new Date().toLocaleDateString('pt-BR')); }, fail); };
      var f1 = h('input', { type: 'file', multiple: true, hidden: true, on: { change: function (e) { go(e.target.files); e.target.value = ''; } } });
      var f2 = h('input', { type: 'file', multiple: true, hidden: true, webkitdirectory: true, on: { change: function (e) { var l = e.target.files; var nm = l[0] && l[0].webkitRelativePath ? l[0].webkitRelativePath.split('/')[0] : ''; readFileList(l, setProgress).then(function (read) { analyzeFiles(read, 'arquivos', nm || 'Pasta'); }, fail); e.target.value = ''; } } });
      var dz = dropZone(go);
      dz.appendChild(h('p', { text: 'Arraste arquivos ou uma pasta de projeto para cá' }));
      dz.appendChild(h('p', { class: 'hint', text: 'Reconhece JavaScript, TypeScript, HTML, PHP, Python, Java, C#, Go, Ruby, SQL, Dockerfile, docker-compose, .env, nginx, package.json e requirements.txt. Ignora node_modules, .git e arquivos grandes.', style: { 'margin-top': '6px' } }));
      dz.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', text: 'Escolher arquivos', disabled: S.busy, on: { click: function () { f1.click(); } } }), h('button', { class: 'btn primary', type: 'button', text: 'Escolher pasta', disabled: S.busy, on: { click: function () { f2.click(); } } }), f1, f2));
      box.appendChild(dz); box.appendChild(ui.progress); if (S.busy) ui.progress.hidden = false;
    } else if (S.mode === 'zip') {
      var runZip = function (file) { if (!file) return; setProgress('Abrindo o ZIP…', 0.02); readZip(file, setProgress).then(function (read) { analyzeFiles(read, 'zip', file.name.replace(/\.zip$/i, '')); }, function (e) { fail(new Error('Não foi possível ler o ZIP: ' + e.message)); }); };
      var fz = h('input', { type: 'file', accept: '.zip,application/zip', hidden: true, on: { change: function (e) { runZip(e.target.files[0]); e.target.value = ''; } } });
      var dz2 = dropZone(function (l) { runZip(l[0]); });
      dz2.appendChild(h('p', { text: 'Arraste o .zip do projeto para cá' }));
      dz2.appendChild(h('p', { class: 'hint', text: 'O arquivo é aberto no seu navegador: nada é enviado a servidores. Só o resultado da análise é guardado se você salvar no projeto.', style: { 'margin-top': '6px' } }));
      dz2.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', text: 'Escolher arquivo ZIP', disabled: S.busy, on: { click: function () { fz.click(); } } }), fz));
      box.appendChild(dz2); box.appendChild(ui.progress); if (S.busy) ui.progress.hidden = false;
    } else {
      var url = h('input', { type: 'text', placeholder: 'https://github.com/usuario/repositorio', spellcheck: 'false' }), br = h('input', { type: 'text', placeholder: 'padrão do repositório', spellcheck: 'false' }), tk = h('input', { type: 'password', autocomplete: 'off', placeholder: 'só para repositório privado' });
      box.appendChild(h('div', { style: { padding: '18px' } }, h('label', { class: 'lbl', text: 'Endereço do repositório', style: { 'margin-top': 0 } }), url, h('div', { class: 'field-row' }, h('div', {}, h('label', { class: 'lbl', text: 'Branch (opcional)' }), br), h('div', {}, h('label', { class: 'lbl', text: 'Token do GitHub (opcional)' }), tk)),
        h('p', { class: 'hint', text: 'Repositórios públicos funcionam sem token. O token fica só neste navegador durante a importação e não é guardado.', style: { margin: '12px 0 16px' } }),
        h('button', { class: 'btn primary', type: 'button', text: 'Importar e analisar', disabled: S.busy, on: { click: function () {
          var spec = parseGithub(url.value); if (!spec) return App.toast('Informe o endereço do repositório, por exemplo https://github.com/usuario/projeto.', 'err');
          if (br.value.trim()) spec.branch = br.value.trim();
          S.busy = true; renderSource(); setProgress('Conectando ao GitHub…', 0.02);
          readGithub(spec, tk.value.trim(), setProgress).then(function (read) { analyzeFiles(read, 'github', spec.owner + '/' + spec.repo + '@' + read.branch); }, fail);
        } } })));
      box.appendChild(ui.progress); if (S.busy) ui.progress.hidden = false;
    }
  }

  App.views.analisar = function (page, params) {
    params = params || {};
    App.clear(page);
    ui.params = params;
    ui.src = h('section', { class: 'panel', 'aria-label': 'Origem do código' });
    ui.out = h('section', { class: 'panel', 'aria-label': 'Resultado da análise', 'aria-live': 'polite' });
    page.appendChild(h('div', { class: 'analyze' }, ui.src, ui.out));
    renderSource(); renderOutput();
  };
})();


;/* ===== view-main.js ===== */
/* Chef Sistem — painel, projetos, histórico, comparação, detalhe de análise e gestão de falhas */
(function () {
  'use strict';
  var App = window.App, h = App.h;
  var loading = function (page) { App.clear(page).appendChild(h('p', { class: 'muted', text: 'Carregando…' })); };
  var shortDay = function (iso) { var d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); };
  var ACTION = { analise_salva: 'salvou uma análise', falha_alterada: 'atualizou uma falha', falha_comentada: 'comentou uma falha', projeto_criado: 'criou o projeto' };
  function panel(title, body, actions) { return h('section', { class: 'panel' }, h('div', { class: 'panel-head' }, h('h2', { text: title }), actions || null), h('div', { class: 'panel-body' }, body)); }
  function kpi(v, l, cls) { return h('div', { class: 'kpi ' + (cls || '') }, h('div', { class: 'v', text: String(v) }), h('div', { class: 'l', text: l })); }
  function go(hash) { location.hash = hash; }

  /* ================= PAINEL ================= */
  App.views.painel = function (page) {
    loading(page);
    App.get('/dashboard').then(function (d) {
      App.clear(page);
      var t = d.totals;
      if (!t.projects) {
        page.appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Seu painel começa aqui' }), h('p', { text: 'Analise um código e salve em um projeto para acompanhar a nota de segurança, as falhas abertas e a evolução ao longo do tempo.' }),
          h('a', { class: 'btn primary', href: '#/analisar', text: 'Fazer a primeira análise' })));
        return;
      }
      var avgGrade = t.avg_score == null ? '' : window.ChefSistem.gradeOf(t.avg_score);
      page.appendChild(h('div', { class: 'kpis' },
        kpi(t.avg_score == null ? '—' : t.avg_score + ' (' + avgGrade + ')', 'Nota média dos projetos', t.avg_score != null && t.avg_score < 60 ? 'crit' : ''),
        kpi(t.open, 'Falhas abertas'), kpi(t.by_severity.critica, 'Críticas abertas', t.by_severity.critica ? 'crit' : ''),
        kpi(t.fixed_30d, 'Corrigidas em 30 dias', 'ok'), kpi(t.new_30d, 'Novas em 30 dias'),
        kpi(t.mine, 'Atribuídas a mim'), t.overdue ? kpi(t.overdue, 'Com prazo vencido', 'crit') : null));

      var trend = d.trend.map(function (p) { return { x: shortDay(p.at), y: p.score, tip: p.project + ' · ' + App.fmtDate(p.at) }; });
      var sevItems = App.SEV.map(function (k) { return { label: App.SEV_LABEL[k], value: t.by_severity[k], cls: 'sev-' + k }; });
      page.appendChild(h('div', { class: 'grid-2', style: { 'margin-bottom': '20px' } },
        panel('Evolução da nota', trend.length ? App.lineChart(trend) : h('p', { class: 'muted', text: 'Salve análises para ver a evolução.' })),
        panel('Falhas abertas por severidade', t.open ? App.bars(sevItems) : h('p', { class: 'muted', text: 'Nenhuma falha aberta. Bom trabalho!' }))));

      var rules = d.top_rules.length ? h('div', { class: 'table-wrap' }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', { text: 'Falha mais frequente' }), h('th', { text: 'Regra' }), h('th', { class: 'num', text: 'Abertas' }))),
        h('tbody', {}, d.top_rules.map(function (r) { return h('tr', {}, h('td', { text: r.message }), h('td', {}, h('span', { class: 'tag', text: r.rule })), h('td', { class: 'num', text: String(r.n) })); })))) : h('p', { class: 'muted', text: 'Sem dados.' });
      page.appendChild(h('div', { class: 'grid-2', style: { 'margin-bottom': '20px' } },
        panel('Categorias OWASP das falhas abertas', d.owasp.length ? App.bars(d.owasp.map(function (o) { return { label: o.name, value: o.n }; })) : h('p', { class: 'muted', text: 'Sem dados.' })),
        panel('Regras mais frequentes', rules)));

      var prow = d.projects.map(function (p) {
        return h('tr', { class: 'click', tabindex: '0', on: { click: function () { go('#/projeto/' + p.id); }, keydown: function (e) { if (e.key === 'Enter') go('#/projeto/' + p.id); } } },
          h('td', {}, h('strong', { text: p.name })), h('td', {}, p.score == null ? '—' : [String(p.score), ' ', App.grade(p.grade)]), h('td', { class: 'num', text: String(p.open_issues) }), h('td', { class: 'num', text: String(p.open_critical) }), h('td', { text: App.fmtDate(p.last_at) }));
      });
      var act = d.activity.length ? h('ul', { class: 'activity' }, d.activity.map(function (a) { return h('li', {}, h('time', { text: App.fmtDate(a.at) }), h('span', {}, h('strong', { text: a.username || 'Sistema' }), ' ' + (ACTION[a.action] || a.action) + (a.detail ? ': ' + a.detail : ''))); })) : h('p', { class: 'muted', text: 'Sem atividade ainda.' });
      page.appendChild(h('div', { class: 'grid-2' },
        panel('Projetos', h('div', { class: 'table-wrap' }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', { text: 'Projeto' }), h('th', { text: 'Nota' }), h('th', { class: 'num', text: 'Abertas' }), h('th', { class: 'num', text: 'Críticas' }), h('th', { text: 'Última análise' }))), h('tbody', {}, prow)))),
        panel('Atividade recente', act)));
    }, App.fail);
  };

  /* ================= PROJETOS ================= */
  function newProjectModal() {
    var name = h('input', { type: 'text', maxlength: '80' }), desc = h('textarea', { class: 'field', maxlength: '300', rows: '3' });
    App.modal({ title: 'Novo projeto', body: [h('label', { class: 'lbl', text: 'Nome', style: { 'margin-top': 0 } }), name, h('label', { class: 'lbl', text: 'Descrição (opcional)' }), desc],
      actions: [{ label: 'Cancelar' }, { label: 'Criar projeto', kind: 'primary', onClick: function () {
        if (!name.value.trim()) { App.toast('Informe o nome do projeto.', 'err'); return false; }
        return App.post('/projects', { name: name.value.trim(), description: desc.value.trim() }).then(function (r) { go('#/projeto/' + r.id); });
      } }] });
  }
  App.views.projetos = function (page) {
    loading(page);
    App.get('/projects').then(function (d) {
      App.clear(page);
      page.appendChild(h('div', { class: 'page-head' }, h('h2', { text: 'Projetos' }), h('span', { class: 'muted', text: d.projects.length + ' cadastrado(s)' }),
        App.can('analista') ? h('button', { class: 'btn primary right', type: 'button', text: 'Novo projeto', on: { click: newProjectModal } }) : null));
      if (!d.projects.length) { page.appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Nenhum projeto ainda' }), h('p', { text: 'Um projeto agrupa as análises de um mesmo sistema, para acompanhar a evolução e saber o que foi corrigido.' }))); return; }
      var rows = d.projects.map(function (p) {
        return h('tr', { class: 'click', tabindex: '0', on: { click: function () { go('#/projeto/' + p.id); }, keydown: function (e) { if (e.key === 'Enter') go('#/projeto/' + p.id); } } },
          h('td', {}, h('strong', { text: p.name }), p.description ? h('div', { class: 'cell-sub', text: p.description }) : null),
          h('td', {}, p.score == null ? h('span', { class: 'muted', text: 'sem análise' }) : [String(p.score) + ' ', App.grade(p.grade)]), h('td', { class: 'num', text: String(p.open_issues) }),
          h('td', { class: 'num', text: String(p.open_critical) }), h('td', { class: 'num', text: String(p.analyses) }), h('td', { text: App.fmtDate(p.last_at) }));
      });
      page.appendChild(h('section', { class: 'panel' }, h('div', { class: 'table-wrap' }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', { text: 'Projeto' }), h('th', { text: 'Nota' }), h('th', { class: 'num', text: 'Falhas abertas' }), h('th', { class: 'num', text: 'Críticas' }), h('th', { class: 'num', text: 'Análises' }), h('th', { text: 'Última análise' }))), h('tbody', {}, rows)))));
    }, App.fail);
  };

  /* ================= PROJETO ================= */
  function compareModal(projectId, a, b) {
    App.get('/projects/' + projectId + '/compare?a=' + a + '&b=' + b).then(function (c) {
      var list = function (items, empty) { return items.length ? h('ul', { class: 'activity' }, items.map(function (i) { return h('li', {}, App.sevBadge(i.severity), h('span', {}, i.message, h('span', { class: 'cell-sub', text: '  ' + (i.file || '') + ':' + i.line }))); })) : h('p', { class: 'muted', text: empty }); };
      var delta = c.b.score - c.a.score;
      App.modal({ title: 'Comparação de análises', wide: true, body: [
        h('div', { class: 'kpis' }, kpi(c.a.score, 'Antes: ' + (c.a.label || '#' + c.a.id)), kpi(c.b.score, 'Depois: ' + (c.b.label || '#' + c.b.id), delta >= 0 ? 'ok' : 'crit'), kpi((delta >= 0 ? '+' : '') + delta, 'Variação da nota', delta >= 0 ? 'ok' : 'crit'), kpi(c.persistent, 'Continuam abertas')),
        h('h3', { text: 'Corrigidas (' + c.removed.length + ')', style: { margin: '6px 0 8px' } }), list(c.removed, 'Nenhuma falha deixou de aparecer.'),
        h('h3', { text: 'Novas (' + c.added.length + ')', style: { margin: '18px 0 8px' } }), list(c.added, 'Nenhuma falha nova.')], actions: [{ label: 'Fechar', kind: 'primary' }] });
    }, App.fail);
  }

  App.views.projeto = function (page, params) {
    loading(page);
    var id = params.id, tab = params.tab === 'falhas' ? 'falhas' : 'historico';
    Promise.all([App.get('/projects'), App.get('/projects/' + id + '/analyses')]).then(function (res) {
      var p = res[0].projects.filter(function (x) { return String(x.id) === String(id); })[0];
      if (!p) { App.clear(page).appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Projeto não encontrado' }), h('a', { href: '#/projetos', text: 'Voltar aos projetos' }))); return; }
      var an = res[1].analyses; App.clear(page);
      page.appendChild(h('div', { class: 'page-head' }, h('a', { href: '#/projetos', text: '← Projetos' }), h('h2', { text: p.name }), p.score != null ? [h('span', { class: 'muted', text: 'nota ' + p.score }), App.grade(p.grade)] : null,
        h('div', { class: 'row right' },
          App.can('analista') ? h('a', { class: 'btn primary small', href: '#/analisar?projeto=' + p.id, text: 'Nova análise' }) : null,
          App.can('analista') ? h('button', { class: 'btn ghost small', type: 'button', text: 'Renomear', on: { click: function () {
            App.prompt('Renomear projeto', 'Nome do projeto', { ok: 'Salvar' }).then(function (v) { if (v) App.patch('/projects/' + p.id, { name: v }).then(function () { App.views.projeto(page, params); }, App.fail); }); } } }) : null,
          App.can('admin') ? h('button', { class: 'btn danger small', type: 'button', text: 'Excluir', on: { click: function () {
            App.confirm('Excluir o projeto "' + p.name + '" e todo o histórico de análises e falhas? Isso não pode ser desfeito.', 'Excluir projeto', true).then(function (ok) { if (ok) App.del('/projects/' + p.id).then(function () { go('#/projetos'); }, App.fail); }); } } }) : null)));
      if (p.description) page.appendChild(h('p', { class: 'muted', text: p.description, style: { margin: '-8px 0 16px' } }));
      page.appendChild(h('div', { class: 'kpis' }, kpi(p.open_issues, 'Falhas abertas'), kpi(p.open_critical, 'Críticas abertas', p.open_critical ? 'crit' : ''), kpi(p.analyses, 'Análises salvas')));
      var tabs = h('div', { class: 'tabs', role: 'tablist' }, [['historico', 'Histórico'], ['falhas', 'Falhas']].map(function (t) {
        return h('button', { class: 'tab', role: 'tab', type: 'button', 'aria-selected': String(tab === t[0]), text: t[1], on: { click: function () { go('#/projeto/' + id + (t[0] === 'falhas' ? '?tab=falhas' : '')); } } });
      }));
      page.appendChild(tabs);
      if (tab === 'falhas') { page.appendChild(App.issuesPanel(id)); return; }

      if (!an.length) { page.appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Sem análises neste projeto' }), h('p', { text: 'Analise um código e use "Salvar no projeto".' }))); return; }
      var chron = an.slice().reverse();
      page.appendChild(h('div', { style: { 'margin-bottom': '20px' } }, panel('Evolução da nota', App.lineChart(chron.map(function (a) { return { x: shortDay(a.created_at), y: a.score, tip: (a.label || '#' + a.id) + ' · ' + App.fmtDate(a.created_at) }; })))));
      var sel = {};
      var cmp = h('button', { class: 'btn primary small', type: 'button', text: 'Comparar selecionadas', disabled: true, on: { click: function () { var ids = Object.keys(sel).filter(function (k) { return sel[k]; }).map(Number).sort(function (x, y) { return x - y; }); compareModal(id, ids[0], ids[1]); } } });
      var rows = an.map(function (a) {
        var cb = h('input', { type: 'checkbox', 'aria-label': 'Selecionar análise ' + a.id, on: { change: function () {
          sel[a.id] = cb.checked; var n = Object.keys(sel).filter(function (k) { return sel[k]; }).length; cmp.disabled = n !== 2;
        } } });
        return h('tr', {}, h('td', {}, cb), h('td', {}, h('a', { href: '#/analise/' + a.id, text: a.label || 'Análise #' + a.id })), h('td', { text: App.fmtDate(a.created_at) }), h('td', { text: ({ editor: 'Código colado', arquivos: 'Pasta', zip: 'ZIP', github: 'GitHub' }[a.source] || a.source || '') }),
          h('td', {}, String(a.score) + ' ', App.grade(a.grade)), h('td', { class: 'num', text: String(a.total) }), h('td', { class: 'num', text: '+' + a.new_count }), h('td', { class: 'num', text: '−' + a.fixed_count }), h('td', { text: a.user_name || '—' }));
      });
      page.appendChild(panel('Histórico de análises', h('div', { class: 'table-wrap' }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', {}), h('th', { text: 'Análise' }), h('th', { text: 'Data' }), h('th', { text: 'Origem' }), h('th', { text: 'Nota' }), h('th', { class: 'num', text: 'Falhas' }), h('th', { class: 'num', text: 'Novas' }), h('th', { class: 'num', text: 'Corrigidas' }), h('th', { text: 'Por' }))), h('tbody', {}, rows))), cmp));
    }, App.fail);
  };

  /* ================= DETALHE DA ANÁLISE ================= */
  App.views.analise = function (page, params) {
    loading(page);
    App.get('/analyses/' + params.id).then(function (a) {
      App.clear(page);
      var by = { critica: a.critica, alta: a.alta, media: a.media, baixa: a.baixa };
      var res = { issues: a.issues, files: a.files, summary: { total: a.total, score: a.score, grade: a.grade, lines: a.lines, fileCount: a.file_count } };
      var meta = { project: a.project_name, label: a.label, by: a.user_name, at: a.created_at };
      page.appendChild(h('div', { class: 'page-head' }, h('a', { href: '#/projeto/' + a.project_id, text: '← ' + a.project_name }), h('h2', { text: a.label || 'Análise #' + a.id }),
        h('button', { class: 'btn primary small right', type: 'button', text: 'Exportar relatório', on: { click: function () { App.report.openExport(function () { return res; }, meta); } } })));
      page.appendChild(h('div', { class: 'kpis' }, kpi(a.score + ' (' + a.grade + ')', 'Nota'), kpi(a.total, 'Falhas'), kpi(a.new_count, 'Novas nesta análise'), kpi(a.fixed_count, 'Corrigidas nesta análise', 'ok')));
      page.appendChild(panel('Resumo', [App.stackBar(by, a.total), h('p', { class: 'muted', text: App.fmtDate(a.created_at) + ' · ' + (a.user_name || '—') + ' · ' + a.lines + ' linhas em ' + a.file_count + ' arquivo(s)', style: { 'margin-top': '10px' } })]));
      if (a.fixed.length) page.appendChild(h('div', { style: { 'margin-top': '20px' } }, panel('Corrigidas nesta análise (' + a.fixed.length + ')', h('ul', { class: 'activity' }, a.fixed.map(function (f) { return h('li', {}, App.sevBadge(f.severity), h('span', {}, f.message, h('span', { class: 'cell-sub', text: '  ' + (f.file || '') + ':' + f.line }))); })))));
      var list = h('div', { class: 'list', style: { padding: 0, 'margin-top': '20px' } });
      if (!a.issues.length) list.appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Nenhuma falha nesta análise' })));
      a.issues.slice(0, 200).forEach(function (i) { i.line = i.seen_line || i.line; list.appendChild(App.findingCard(i, { showFile: true })); });
      if (a.issues.length > 200) list.appendChild(h('p', { class: 'muted', text: 'Mostrando as 200 primeiras. Use o relatório para ver todas.' }));
      page.appendChild(list);
    }, App.fail);
  };

  /* ================= GESTÃO DE FALHAS ================= */
  function issueModal(id, reload) {
    App.get('/issues/' + id).then(function (i) {
      var card = App.findingCard(Object.assign({}, i, { status: i.status }), { showFile: true });
      var coms = h('div', {}, i.comments.length ? i.comments.map(function (c) { return h('div', { style: { padding: '8px 0', 'border-bottom': '1px solid var(--line)' } }, h('strong', { text: c.user_name || 'Usuário' }), h('span', { class: 'cell-sub', text: '  ' + App.fmtDate(c.created_at) }), h('p', { text: c.text })); }) : h('p', { class: 'muted', text: 'Nenhum comentário.' }));
      var box = h('textarea', { class: 'field', maxlength: '1000', rows: '2', placeholder: 'Escreva um comentário…' });
      App.modal({ title: i.project_name + ' · falha #' + i.id, wide: true, body: [card, i.justification ? h('p', { class: 'notice', text: 'Justificativa: ' + i.justification, style: { 'margin-top': '12px' } }) : null,
        h('h3', { text: 'Comentários', style: { margin: '18px 0 6px' } }), coms, App.can('analista') ? [h('div', { style: { height: '10px' } }), box] : null],
        actions: [{ label: 'Fechar' }].concat(App.can('analista') ? [{ label: 'Comentar', kind: 'primary', onClick: function () {
          if (!box.value.trim()) { App.toast('Escreva o comentário.', 'err'); return false; }
          return App.post('/issues/' + id + '/comments', { text: box.value.trim() }).then(function () { App.toast('Comentário adicionado.'); issueModal(id, reload); });
        } }] : []) });
    }, App.fail);
  }

  App.issuesPanel = function (projectId) {
    var f = { status: 'abertas', severity: '', assignee: '', q: '' }, users = [], root = h('div'), tbody = h('tbody'), info = h('span', { class: 'hint' });
    var editable = App.can('analista');
    var sel = function (opts, val, on) { return h('select', { on: { change: function (e) { on(e.target.value); } } }, opts.map(function (o) { return h('option', { value: o[0], text: o[1], selected: o[0] === val }); })); };
    var userOpts = function () { return [['', 'Sem responsável']].concat(users.map(function (u) { return [String(u.id), u.name]; })); };

    function load() {
      var qs = ['status=' + encodeURIComponent(f.status)]; if (f.severity) qs.push('severity=' + f.severity); if (f.assignee) qs.push('assignee=' + f.assignee); if (f.q) qs.push('q=' + encodeURIComponent(f.q));
      App.get('/projects/' + projectId + '/issues?' + qs.join('&')).then(function (d) {
        info.textContent = d.issues.length + ' falha(s)'; App.clear(tbody);
        if (!d.issues.length) tbody.appendChild(h('tr', {}, h('td', { colspan: '6', class: 'muted', text: 'Nenhuma falha com esses filtros.', style: { padding: '24px', 'text-align': 'center' } })));
        d.issues.forEach(function (i) {
          var st = h('select', { 'aria-label': 'Status', disabled: !editable, on: { change: function () {
            var v = st.value;
            var send = function (just) { App.patch('/issues/' + i.id, { status: v, justification: just }).then(function () { App.toast('Status atualizado.'); load(); }, function (e) { App.fail(e); load(); }); };
            if (v === 'falso_positivo' || v === 'risco_aceito') App.prompt(v === 'falso_positivo' ? 'Marcar como falso positivo' : 'Aceitar o risco', 'Explique o motivo (fica registrado)', { multiline: true, min: 5, ok: 'Confirmar' }).then(function (t) { if (t) send(t); else load(); });
            else send();
          } } }, App.STATUS.map(function (s) { return h('option', { value: s, text: App.STATUS_LABEL[s], selected: s === i.status }); }));
          var as = h('select', { 'aria-label': 'Responsável', disabled: !editable, on: { change: function () { App.patch('/issues/' + i.id, { assignee_id: as.value ? Number(as.value) : null }).then(function () { App.toast('Responsável atualizado.'); }, App.fail); } } },
            userOpts().map(function (o) { return h('option', { value: o[0], text: o[1], selected: o[0] === String(i.assignee_id || '') }); }));
          var due = h('input', { type: 'date', value: i.due || '', disabled: !editable, 'aria-label': 'Prazo', style: { height: '34px', width: '150px' }, on: { change: function () { App.patch('/issues/' + i.id, { due: due.value || null }).then(function () { App.toast('Prazo atualizado.'); load(); }, App.fail); } } });
          var overdue = i.due && i.due < new Date().toISOString().slice(0, 10) && (i.status === 'aberta' || i.status === 'em_correcao');
          if (overdue) due.style.setProperty('border-color', 'var(--sev-critica)');
          tbody.appendChild(h('tr', {}, h('td', {}, App.sevBadge(i.severity)), h('td', { style: { 'min-width': '260px' } }, h('strong', { text: i.message }), h('div', { class: 'cell-sub mono', text: (i.file || '') + ':' + i.line + ' · ' + i.rule })),
            h('td', {}, st), h('td', {}, as), h('td', {}, due), h('td', {}, h('button', { class: 'btn ghost small', type: 'button', text: 'Detalhes', on: { click: function () { issueModal(i.id, load); } } }))));
        });
      }, App.fail);
    }
    var search = h('input', { type: 'search', placeholder: 'Buscar por falha, arquivo ou regra…', style: { 'max-width': '280px', height: '34px' }, on: { input: function () { clearTimeout(search._t); search._t = setTimeout(function () { f.q = search.value.trim(); load(); }, 300); } } });
    var bar = h('div', { class: 'row', style: { 'margin-bottom': '14px' } },
      sel([['abertas', 'Abertas'], ['', 'Todas'], ['aberta', 'Aberta'], ['em_correcao', 'Em correção'], ['corrigida', 'Corrigida'], ['falso_positivo', 'Falso positivo'], ['risco_aceito', 'Risco aceito']], f.status, function (v) { f.status = v; load(); }),
      sel([['', 'Toda severidade']].concat(App.SEV.map(function (k) { return [k, App.SEV_LABEL[k]]; })), '', function (v) { f.severity = v; load(); }), search, info);
    var assigneeSel = null;
    App.get('/users').then(function (d) {
      users = d.users.filter(function (u) { return u.active !== 0; });
      assigneeSel = sel([['', 'Qualquer responsável'], ['me', 'Atribuídas a mim'], ['none', 'Sem responsável']].concat(users.map(function (u) { return [String(u.id), u.name]; })), '', function (v) { f.assignee = v; load(); });
      bar.insertBefore(assigneeSel, search); load();
    }, App.fail);
    root.appendChild(bar);
    root.appendChild(h('section', { class: 'panel' }, h('div', { class: 'table-wrap' }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', { text: 'Severidade' }), h('th', { text: 'Falha' }), h('th', { text: 'Status' }), h('th', { text: 'Responsável' }), h('th', { text: 'Prazo' }), h('th'))), tbody))));
    return root;
  };

  App.views.falhas = function (page, params) {
    loading(page);
    App.get('/projects').then(function (d) {
      App.clear(page);
      if (!d.projects.length) { page.appendChild(h('div', { class: 'empty' }, h('p', { class: 'empty-title', text: 'Nenhum projeto ainda' }), h('p', { text: 'As falhas aparecem aqui depois que você salvar uma análise em um projeto.' }), h('a', { class: 'btn primary', href: '#/analisar', text: 'Analisar código' }))); return; }
      var cur = params.projeto || String(d.projects[0].id), holder = h('div');
      var pick = h('select', { 'aria-label': 'Projeto', style: { height: '38px' }, on: { change: function () { go('#/falhas?projeto=' + pick.value); } } }, d.projects.map(function (p) { return h('option', { value: String(p.id), text: p.name, selected: String(p.id) === cur }); }));
      page.appendChild(h('div', { class: 'page-head' }, h('h2', { text: 'Gestão de falhas' }), h('div', { class: 'right' }, pick)));
      holder.appendChild(App.issuesPanel(cur)); page.appendChild(holder);
    }, App.fail);
  };
})();


;/* ===== view-admin.js ===== */
/* Chef Sistem — equipe, auditoria, configurações e minha conta (2FA, senha) */
(function () {
  'use strict';
  var App = window.App, h = App.h;
  var loading = function (page) { App.clear(page).appendChild(h('p', { class: 'muted', text: 'Carregando…' })); };
  var ACTIONS = { login: 'Entrada', login_falhou: 'Tentativa de entrada falhou', logout: 'Saída', senha_alterada: 'Senha alterada', '2fa_ativado': '2FA ativado', '2fa_desativado': '2FA desativado', usuario_criado: 'Usuário criado', usuario_alterado: 'Usuário alterado',
    projeto_criado: 'Projeto criado', projeto_alterado: 'Projeto alterado', projeto_excluido: 'Projeto excluído', analise_salva: 'Análise salva', falha_alterada: 'Falha alterada', falha_comentada: 'Falha comentada', configuracao_alterada: 'Configuração alterada', webhook_teste: 'Teste de webhook' };
  var field = function (label, input, hint) { return h('div', {}, h('label', { class: 'lbl', text: label }), input, hint ? h('p', { class: 'hint', text: hint, style: { 'margin-top': '4px' } }) : null); };

  /* ================= EQUIPE ================= */
  function userModal(done) {
    var u = h('input', { type: 'text', maxlength: '40', autocomplete: 'off' }), n = h('input', { type: 'text', maxlength: '80' }), p = h('input', { type: 'password', autocomplete: 'new-password' });
    var r = h('select', { style: { width: '100%', height: '40px' } }, ['analista', 'leitor', 'admin'].map(function (x) { return h('option', { value: x, text: App.ROLE_LABEL[x] }); }));
    App.modal({ title: 'Novo usuário', body: [field('Nome completo', n), field('Usuário (para entrar)', u), field('Perfil', r, 'Administrador: tudo. Analista: analisa, salva e gerencia falhas. Leitor: só consulta.'), field('Senha inicial', p, 'Mínimo de 8 caracteres, com letras e números. A pessoa deverá trocá-la no primeiro acesso.')],
      actions: [{ label: 'Cancelar' }, { label: 'Criar usuário', kind: 'primary', onClick: function () {
        return App.post('/users', { name: n.value, username: u.value.trim(), role: r.value, password: p.value }).then(function () { App.toast('Usuário criado.'); done(); });
      } }] });
  }
  App.views.equipe = function (page) {
    loading(page);
    App.get('/users').then(function (d) {
      App.clear(page);
      page.appendChild(h('div', { class: 'page-head' }, h('h2', { text: 'Equipe' }), h('span', { class: 'muted', text: d.users.length + ' usuário(s)' }), h('button', { class: 'btn primary right', type: 'button', text: 'Novo usuário', on: { click: function () { userModal(function () { App.views.equipe(page); }); } } })));
      var rows = d.users.map(function (u) {
        var self = u.id === App.user.id;
        var role = h('select', { disabled: self, 'aria-label': 'Perfil', on: { change: function () { App.patch('/users/' + u.id, { role: role.value }).then(function () { App.toast('Perfil atualizado.'); }, function (e) { App.fail(e); App.views.equipe(page); }); } } }, ['admin', 'analista', 'leitor'].map(function (x) { return h('option', { value: x, text: App.ROLE_LABEL[x], selected: x === u.role }); }));
        return h('tr', {}, h('td', {}, h('strong', { text: u.name }), self ? h('span', { class: 'cell-sub', text: '  (você)' }) : null, h('div', { class: 'cell-sub mono', text: u.username })), h('td', {}, role), h('td', { text: u.totp_enabled ? 'Ativo' : 'Desligado' }), h('td', { text: App.fmtDate(u.last_login) }),
          h('td', {}, h('span', { class: 'pill ' + (u.active ? 'st-corrigida' : 'st-falso_positivo'), text: u.active ? 'Ativo' : 'Inativo' })),
          h('td', {}, h('div', { class: 'row' },
            h('button', { class: 'btn ghost small', type: 'button', text: 'Redefinir senha', on: { click: function () {
              var pw = h('input', { type: 'password', autocomplete: 'new-password' });
              App.modal({ title: 'Redefinir senha de ' + u.name, body: [field('Nova senha', pw, 'A pessoa será obrigada a trocá-la no próximo acesso e todas as sessões dela serão encerradas.')], actions: [{ label: 'Cancelar' }, { label: 'Redefinir', kind: 'primary', onClick: function () { return App.patch('/users/' + u.id, { password: pw.value }).then(function () { App.toast('Senha redefinida.'); }); } }] });
            } } }),
            u.totp_enabled ? h('button', { class: 'btn ghost small', type: 'button', text: 'Zerar 2FA', on: { click: function () { App.confirm('Desligar o 2FA de ' + u.name + '? A pessoa poderá ativar de novo depois.', 'Zerar 2FA').then(function (ok) { if (ok) App.patch('/users/' + u.id, { reset2fa: true }).then(function () { App.toast('2FA desligado.'); App.views.equipe(page); }, App.fail); }); } } }) : null,
            self ? null : h('button', { class: 'btn ' + (u.active ? 'danger' : 'ghost') + ' small', type: 'button', text: u.active ? 'Desativar' : 'Reativar', on: { click: function () { App.patch('/users/' + u.id, { active: !u.active }).then(function () { App.views.equipe(page); }, App.fail); } } }))));
      });
      page.appendChild(h('section', { class: 'panel' }, h('div', { class: 'table-wrap' }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', { text: 'Pessoa' }), h('th', { text: 'Perfil' }), h('th', { text: '2FA' }), h('th', { text: 'Último acesso' }), h('th', { text: 'Situação' }), h('th'))), h('tbody', {}, rows)))));
    }, App.fail);
  };

  /* ================= AUDITORIA ================= */
  App.views.auditoria = function (page) {
    var f = { q: '', action: '' }, body = h('tbody'), info = h('span', { class: 'hint' }), events = [];
    function load() {
      var qs = ['limit=500']; if (f.q) qs.push('q=' + encodeURIComponent(f.q)); if (f.action) qs.push('action=' + f.action);
      App.get('/audit?' + qs.join('&')).then(function (d) {
        events = d.events; info.textContent = events.length + ' evento(s)'; App.clear(body);
        events.forEach(function (e) { body.appendChild(h('tr', {}, h('td', { text: App.fmtDate(e.at), style: { 'white-space': 'nowrap' } }), h('td', { text: e.username || '—' }), h('td', {}, h('span', { class: 'pill' + (e.action === 'login_falhou' ? ' st-aberta' : ''), text: ACTIONS[e.action] || e.action })), h('td', { text: e.detail || '' }), h('td', { class: 'mono', text: e.ip || '' }))); });
        if (!events.length) body.appendChild(h('tr', {}, h('td', { colspan: '5', class: 'muted', text: 'Nenhum evento.', style: { padding: '24px', 'text-align': 'center' } })));
      }, App.fail);
    }
    var q = h('input', { type: 'search', placeholder: 'Buscar por usuário ou detalhe…', style: { 'max-width': '300px', height: '34px' }, on: { input: function () { clearTimeout(q._t); q._t = setTimeout(function () { f.q = q.value.trim(); load(); }, 300); } } });
    var act = h('select', { 'aria-label': 'Tipo de evento', on: { change: function () { f.action = act.value; load(); } } }, h('option', { value: '', text: 'Todos os eventos' }), Object.keys(ACTIONS).map(function (k) { return h('option', { value: k, text: ACTIONS[k] }); }));
    var csv = function (c) { c = String(c == null ? '' : c).replace(/\r?\n/g, ' '); if (/^[=+\-@\t]/.test(c)) c = "'" + c; return '"' + c.replace(/"/g, '""') + '"'; };
    App.clear(page).appendChild(h('div', { class: 'page-head' }, h('h2', { text: 'Registro de auditoria' }), q, act, info, h('button', { class: 'btn ghost small right', type: 'button', text: 'Exportar CSV', on: { click: function () {
      App.download('auditoria-' + new Date().toISOString().slice(0, 10) + '.csv', '\ufeff' + ['Data;Usuário;Evento;Detalhe;IP'].concat(events.map(function (e) { return [e.at, e.username, ACTIONS[e.action] || e.action, e.detail, e.ip].map(csv).join(';'); })).join('\r\n'), 'text/csv;charset=utf-8');
    } } })));
    page.appendChild(h('section', { class: 'panel' }, h('div', { class: 'table-wrap' }, h('table', { class: 't' }, h('thead', {}, h('tr', {}, h('th', { text: 'Data' }), h('th', { text: 'Usuário' }), h('th', { text: 'Evento' }), h('th', { text: 'Detalhe' }), h('th', { text: 'IP' }))), body))));
    load();
  };

  /* ================= CONFIGURAÇÕES ================= */
  function logoFromFile(file) {
    return new Promise(function (resolve, reject) {
      if (!/^image\/(png|jpeg|svg\+xml|webp)$/.test(file.type)) return reject(new Error('Use uma imagem PNG, JPG, SVG ou WEBP.'));
      var rd = new FileReader();
      rd.onerror = function () { reject(new Error('Não foi possível ler a imagem.')); };
      rd.onload = function () {
        var url = String(rd.result);
        if (file.size <= 250 * 1024 || file.type === 'image/svg+xml') return file.size > 250 * 1024 ? reject(new Error('Imagem muito grande (máximo de 250 KB).')) : resolve(url);
        var img = new Image();                                   // reduz imagens grandes
        img.onload = function () { var k = Math.min(1, 320 / img.width), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); resolve(c.toDataURL('image/png')); };
        img.onerror = function () { reject(new Error('Imagem inválida.')); }; img.src = url;
      };
      rd.readAsDataURL(file);
    });
  }
  App.views.config = function (page) {
    loading(page);
    App.get('/settings').then(function (s) {
      var logo = s.logo, name = h('input', { type: 'text', maxlength: '60', value: s.company_name });
      var prev = h('img', { class: 'brand-logo', alt: 'Logo atual', style: { 'max-height': '56px', 'max-width': '200px' } }); if (logo) prev.src = logo; prev.hidden = !logo;
      var fileIn = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/svg+xml,image/webp', hidden: true, on: { change: function (e) { var f = e.target.files[0]; if (!f) return; logoFromFile(f).then(function (u) { logo = u; prev.src = u; prev.hidden = false; }, App.fail); e.target.value = ''; } } });
      var hook = h('input', { type: 'url', value: s.webhook_url, placeholder: 'https://hooks.slack.com/services/…', spellcheck: 'false' });
      var min = h('select', { style: { height: '40px', width: '100%' } }, App.SEV.map(function (k) { return h('option', { value: k, text: App.SEV_LABEL[k] + ' ou mais grave', selected: k === s.alert_min }); }));
      var membersArea = null;
      var save = function () { return App.put('/settings', { company_name: name.value, logo: logo || '', webhook_url: hook.value.trim(), alert_min: min.value, members: membersArea ? membersArea.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean) : undefined }).then(function () { return App.get('/config'); }).then(function (c) { App.config = c; App.applyBrand(); App.toast('Configurações salvas.'); }); };
      App.clear(page);
      page.appendChild(h('div', { class: 'page-head' }, h('h2', { text: 'Configurações' })));
      page.appendChild(h('div', { class: 'grid-2' },
        h('section', { class: 'panel' }, h('div', { class: 'panel-head' }, h('h2', { text: 'Identidade da empresa' })), h('div', { class: 'panel-body' }, field('Nome da empresa (aparece no menu e nos relatórios)', name),
          h('label', { class: 'lbl', text: 'Logo' }), h('div', { class: 'row' }, prev, h('button', { class: 'btn ghost small', type: 'button', text: 'Escolher imagem', on: { click: function () { fileIn.click(); } } }), h('button', { class: 'btn ghost small', type: 'button', text: 'Remover', on: { click: function () { logo = ''; prev.hidden = true; } } }), fileIn),
          h('p', { class: 'hint', text: 'PNG, JPG, SVG ou WEBP. Imagens grandes são reduzidas automaticamente.', style: { 'margin-top': '6px' } }))),
        h('section', { class: 'panel' }, h('div', { class: 'panel-head' }, h('h2', { text: 'Alertas (Slack, Teams, Discord)' })), h('div', { class: 'panel-body' }, field('Endereço do webhook', hook, 'Precisa ser https. Quando uma análise salva trouxer falhas novas, o sistema envia o aviso.'),
          field('Avisar a partir de', min), h('div', { class: 'row', style: { 'margin-top': '14px' } }, h('button', { class: 'btn ghost small', type: 'button', text: 'Salvar e testar', on: { click: function (e) { var b = e.target; b.disabled = true; save().then(function () { return App.post('/settings/test-webhook'); }).then(function () { App.toast('Mensagem de teste enviada.'); }, App.fail).then(function () { b.disabled = false; }); } } }))))));
      if (App.local) {
        membersArea = h('textarea', { class: 'field', rows: '4', value: (s.members || []).join('\n') });
        var imp = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, on: { change: function (e) { var f = e.target.files[0]; if (!f) return; f.text().then(function (t) { return App.localDb.import(t); }).then(function () { App.toast('Dados importados.'); App.views.config(page); }, App.fail); e.target.value = ''; } } });
        page.querySelectorAll('.grid-2 > .panel')[1].replaceWith(h('section', { class: 'panel' }, h('div', { class: 'panel-head' }, h('h2', { text: 'Equipe e seus dados' })), h('div', { class: 'panel-body' },
          field('Pessoas que podem receber falhas (uma por linha)', membersArea, 'Aparecem na lista "Responsável" da gestão de falhas.'),
          h('p', { class: 'notice warn', text: 'Esta versão guarda tudo no navegador deste computador. Se você limpar os dados do navegador, perde o histórico. Faça backup com frequência.', style: { margin: '16px 0 10px' } }),
          h('div', { class: 'row' }, h('button', { class: 'btn ghost small', type: 'button', text: 'Baixar backup', on: { click: function () { App.download('chef-sistem-backup-' + new Date().toISOString().slice(0, 10) + '.json', App.localDb.export(), 'application/json'); } } }),
            h('button', { class: 'btn ghost small', type: 'button', text: 'Restaurar backup', on: { click: function () { imp.click(); } } }), imp,
            h('button', { class: 'btn danger small', type: 'button', text: 'Apagar todos os dados', on: { click: function () { App.confirm('Apagar todos os projetos, análises e falhas deste navegador? Isso não pode ser desfeito.', 'Apagar tudo', true).then(function (ok) { if (ok) { App.localDb.reset(); App.toast('Dados apagados.'); App.views.config(page); } }); } } })))));
      }
      page.appendChild(h('div', { style: { 'margin-top': '20px' } }, h('button', { class: 'btn primary', type: 'button', text: 'Salvar configurações', on: { click: function () { save().catch(App.fail); } } })));
    }, App.fail);
  };

  /* ================= MINHA CONTA ================= */
  App.views.conta = function (page) {
    App.clear(page);
    var u = App.user;
    if (u.must_change) page.appendChild(h('p', { class: 'notice warn', text: 'Por segurança, troque a senha inicial antes de continuar usando o sistema.', style: { 'margin-bottom': '18px' } }));
    var cur = h('input', { type: 'password', autocomplete: 'current-password' }), nw = h('input', { type: 'password', autocomplete: 'new-password' }), nw2 = h('input', { type: 'password', autocomplete: 'new-password' });
    var passPanel = h('section', { class: 'panel' }, h('div', { class: 'panel-head' }, h('h2', { text: 'Trocar senha' })), h('div', { class: 'panel-body' },
      field('Senha atual', cur), field('Nova senha', nw, 'Mínimo de 8 caracteres, com letras e números, sem sequências comuns.'), field('Repita a nova senha', nw2),
      h('div', { style: { 'margin-top': '16px' } }, h('button', { class: 'btn primary', type: 'button', text: 'Trocar senha', on: { click: function (e) {
        if (nw.value !== nw2.value) return App.toast('As senhas novas não são iguais.', 'err');
        var b = e.target; b.disabled = true;
        App.post('/me/password', { current: cur.value, next: nw.value }).then(function () { App.user.must_change = false; cur.value = nw.value = nw2.value = ''; App.toast('Senha alterada. Outras sessões foram encerradas.'); }, App.fail).then(function () { b.disabled = false; });
      } } }))));

    var twoBody = h('div', { class: 'panel-body' });
    function renderTwo() {
      App.clear(twoBody);
      if (App.user.totp_enabled) {
        var pw = h('input', { type: 'password', autocomplete: 'current-password' }), cd = h('input', { type: 'text', inputmode: 'numeric', maxlength: '7', autocomplete: 'one-time-code' });
        twoBody.appendChild(h('p', {}, h('span', { class: 'pill st-corrigida', text: 'Ativo' }), '  Sua conta pede o código do aplicativo autenticador ao entrar.'));
        twoBody.appendChild(field('Para desligar, informe sua senha', pw)); twoBody.appendChild(field('e um código atual do aplicativo', cd));
        twoBody.appendChild(h('div', { style: { 'margin-top': '16px' } }, h('button', { class: 'btn danger', type: 'button', text: 'Desligar 2FA', on: { click: function () { App.post('/2fa/disable', { password: pw.value, code: cd.value }).then(function () { App.user.totp_enabled = false; App.toast('2FA desligado.'); renderTwo(); }, App.fail); } } })));
      } else {
        twoBody.appendChild(h('p', { text: 'Adicione uma segunda camada de proteção: além da senha, o login exige um código de 6 dígitos gerado no celular (Google Authenticator, Microsoft Authenticator, Authy…).' }));
        twoBody.appendChild(h('div', { style: { 'margin-top': '14px' } }, h('button', { class: 'btn primary', type: 'button', text: 'Configurar 2FA', on: { click: function () {
          App.post('/2fa/setup').then(function (r) {
            App.clear(twoBody);
            var cd = h('input', { type: 'text', inputmode: 'numeric', maxlength: '7', autocomplete: 'one-time-code', placeholder: '000000' });
            twoBody.appendChild(h('ol', { style: { 'padding-left': '18px', margin: '0 0 14px' } }, h('li', { text: 'No aplicativo autenticador, escolha "Adicionar conta" e depois "Inserir chave de configuração".' }), h('li', { text: 'Digite o nome da conta (qualquer um) e a chave abaixo, com tipo "baseada em tempo".' }), h('li', { text: 'Informe aqui o código de 6 dígitos que o aplicativo mostrar.' })));
            twoBody.appendChild(h('div', { class: 'secret', text: r.secret.replace(/(.{4})/g, '$1 ').trim() }));
            twoBody.appendChild(h('p', { class: 'hint', text: 'Endereço otpauth (alguns aplicativos aceitam colar): ' + r.uri, style: { 'margin-top': '8px', 'word-break': 'break-all' } }));
            twoBody.appendChild(field('Código de 6 dígitos', cd));
            twoBody.appendChild(h('div', { class: 'row', style: { 'margin-top': '16px' } }, h('button', { class: 'btn primary', type: 'button', text: 'Ativar', on: { click: function () { App.post('/2fa/enable', { code: cd.value }).then(function () { App.user.totp_enabled = true; App.toast('2FA ativado.'); renderTwo(); }, App.fail); } } }), h('button', { class: 'btn ghost', type: 'button', text: 'Cancelar', on: { click: renderTwo } })));
          }, App.fail);
        } } })));
      }
    }
    renderTwo();
    page.appendChild(h('div', { class: 'page-head' }, h('h2', { text: 'Minha conta' }), h('span', { class: 'muted', text: u.name + ' · ' + u.username + ' · ' + App.ROLE_LABEL[u.role] })));
    page.appendChild(h('div', { class: 'grid-2' }, passPanel, (App.local ? h('section', { class: 'panel' }, h('div', { class: 'panel-head' }, h('h2', { text: 'Sobre esta versão' })), h('div', { class: 'panel-body' }, h('p', { text: 'Nesta versão de arquivo único o acesso é feito só neste navegador, sem servidor. Por isso não há verificação em duas etapas, vários usuários nem registro de auditoria. Esses recursos existem na versão com servidor.' }))) : h('section', { class: 'panel' }, h('div', { class: 'panel-head' }, h('h2', { text: 'Verificação em duas etapas (2FA)' })), twoBody))));
  };
})();


;/* ===== app.js ===== */
/* Chef Sistem — inicialização: login (com 2FA), menu, rotas e tema */
(function () {
  'use strict';
  var App = window.App, h = App.h;
  var $ = function (id) { return document.getElementById(id); };
  var viewLogin = $('view-login'), viewApp = $('view-app'), page = $('page');

  var NAV = [
    ['painel', 'Painel', 'leitor'], ['analisar', 'Analisar código', 'leitor'], ['projetos', 'Projetos', 'leitor'], ['falhas', 'Gestão de falhas', 'leitor'],
    ['--', 'Administração', 'admin'], ['equipe', 'Equipe', 'admin'], ['auditoria', 'Auditoria', 'admin'], ['config', 'Configurações', 'admin'], ['--', 'Conta', 'leitor'], ['conta', 'Minha conta', 'leitor']
  ];
  var TITLE = { painel: 'Painel', analisar: 'Analisar código', projetos: 'Projetos', projeto: 'Projeto', analise: 'Análise', falhas: 'Gestão de falhas', equipe: 'Equipe', auditoria: 'Auditoria', config: 'Configurações', conta: 'Minha conta' };
  var ADMIN_ONLY = { equipe: 1, auditoria: 1, config: 1 };

  /* ---------- marca e tema ---------- */
  App.applyBrand = function () {
    var name = (App.config && App.config.company) || 'Chef Sistem', logo = App.config && App.config.logo;
    $('side-company').textContent = name; $('login-company').textContent = name; document.title = name + ' — análise de segurança de código';
    [['side-logo'], ['login-logo']].forEach(function (x) { var el = $(x[0]); if (logo) { el.src = logo; el.hidden = false; } else { el.hidden = true; el.removeAttribute('src'); } });
  };
  function setTheme(t) {
    document.body.dataset.theme = t; $('btn-theme').textContent = t === 'light' ? 'Tema escuro' : 'Tema claro';
    try { localStorage.setItem('chef_theme', t); } catch (e) { /* sem storage */ }
  }
  var saved = null; try { saved = localStorage.getItem('chef_theme'); } catch (e) { /* sem storage */ }
  setTheme(saved === 'light' ? 'light' : 'dark');
  $('btn-theme').addEventListener('click', function () { setTheme(document.body.dataset.theme === 'light' ? 'dark' : 'light'); });

  /* ---------- login ---------- */
  var form = $('login-form'), userIn = $('user'), passIn = $('pass'), codeIn = $('code'), codeWrap = $('code-wrap'), errEl = $('login-error'), btn = $('btn-login');
  function showError(m) { errEl.textContent = m || ''; errEl.hidden = !m; }
  function showLogin(msg) {
    viewApp.hidden = true; viewLogin.hidden = false; passIn.value = ''; codeIn.value = ''; codeWrap.hidden = true; showError(msg || ''); userIn.focus();
  }
  $('toggle-pass').addEventListener('click', function () { var s = passIn.type === 'password'; passIn.type = s ? 'text' : 'password'; this.textContent = s ? 'Ocultar' : 'Mostrar'; });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!userIn.value.trim()) { showError('Informe o usuário.'); return userIn.focus(); }
    if (!passIn.value) { showError('Informe a senha.'); return passIn.focus(); }
    if (!codeWrap.hidden && !codeIn.value.trim()) { showError('Informe o código do autenticador.'); return codeIn.focus(); }
    btn.disabled = true;
    App.post('/login', { username: userIn.value.trim(), password: passIn.value, code: codeIn.value.trim() }).then(function (r) {
      App.user = r.user; return App.get('/me');
    }).then(function (me) { App.user = me.user; App.ai = me.ai; showError(''); enter(); }, function (err) {
      if (err.data && err.data.need2fa) { codeWrap.hidden = false; codeIn.focus(); }
      passIn.value = codeWrap.hidden ? '' : passIn.value;
      showError(err.message);
    }).then(function () { btn.disabled = false; });
  });
  $('btn-logout').addEventListener('click', function () { App.post('/logout').catch(function () {}).then(function () { App.user = null; location.hash = ''; showLogin(); }); });
  App.onExpired = function () { if (App.user) { App.user = null; showLogin('Sua sessão expirou. Entre de novo.'); } };

  /* ---------- menu e rotas ---------- */
  function buildNav(active) {
    var nav = App.clear($('nav'));
    NAV.forEach(function (n) {
      if (!App.can(n[2])) return;
      if (App.local && (n[0] === 'equipe' || n[0] === 'auditoria')) return;
      if (n[0] === '--') return nav.appendChild(h('div', { class: 'sep', text: n[1] }));
      nav.appendChild(h('a', { href: '#/' + n[0], text: n[1], 'aria-current': n[0] === active ? 'page' : null, on: { click: function () { $('side').classList.remove('open'); } } }));
    });
  }
  function parseHash() {
    var raw = location.hash.replace(/^#\/?/, ''), q = raw.split('?'), parts = q[0].split('/').filter(Boolean), params = {};
    (q[1] || '').split('&').forEach(function (kv) { if (kv) { var p = kv.split('='); params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); } });
    return { name: parts[0] || 'painel', id: parts[1], params: params };
  }
  function route() {
    if (!App.user) return;
    var r = parseHash(), name = r.name;
    if (!App.views[name] || (ADMIN_ONLY[name] && !App.can('admin')) || (App.local && (name === 'equipe' || name === 'auditoria'))) { location.hash = '#/painel'; return; }
    if (App.user.must_change && name !== 'conta') { location.hash = '#/conta'; return; }
    var active = name === 'projeto' || name === 'analise' ? (name === 'projeto' ? 'projetos' : 'projetos') : name;
    buildNav(active);
    $('page-title').textContent = TITLE[name] || '';
    var params = Object.assign({}, r.params, { id: r.id });
    App.views[name](page, params);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  $('btn-menu').addEventListener('click', function () { $('side').classList.toggle('open'); });

  function enter() {
    viewLogin.hidden = true; viewApp.hidden = false;
    $('user-name').textContent = App.user.name; $('user-role').textContent = App.ROLE_LABEL[App.user.role];
    $('avatar').textContent = (App.user.name || '?').trim().charAt(0).toUpperCase();
    if (!location.hash || location.hash === '#') location.hash = '#/painel';
    route();
  }

  /* ---------- início ---------- */
  App.get('/config').then(function (c) { App.config = c; App.applyBrand(); }, function () {}).then(function () {
    return App.get('/me').then(function (me) { App.user = me.user; App.ai = me.ai; enter(); }, function () { showLogin(); });
  });
})();
