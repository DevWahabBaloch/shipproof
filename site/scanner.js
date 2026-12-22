(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.iy(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.l(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dG(b)
return new t(c,this)}:function(){if(t===null)t=A.dG(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dG(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dL(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dI(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.dJ==null){A.ib()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.d(A.ef("Return interceptor for "+A.m(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.cE
if(p==null)p=$.cE=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.ii(a)
if(q!=null)return q
if(typeof a=="function")return B.E
t=Object.getPrototypeOf(a)
if(t==null)return B.o
if(t===Object.prototype)return B.o
if(typeof r=="function"){p=$.cE
if(p==null)p=$.cE=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.j,enumerable:false,writable:true,configurable:true})
return B.j}return B.j},
fu(a,b){if(a<0||a>4294967295)throw A.d(A.Q(a,0,4294967295,"length",null))
return J.fw(new Array(a),b)},
fv(a,b){if(a<0)throw A.d(A.dl("Length must be a non-negative integer: "+a))
return A.l(new Array(a),b.h("q<0>"))},
fw(a,b){var t=A.l(a,b.h("q<0>"))
t.$flags=1
return t},
fx(a,b){var t=u.U
return J.fh(t.a(a),t.a(b))},
e_(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
e0(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.e_(s))break;++b}return b},
e1(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.b(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.e_(r))break}return b},
at(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aR.prototype
return J.bK.prototype}if(typeof a=="string")return J.a3.prototype
if(a==null)return J.aS.prototype
if(typeof a=="boolean")return J.bJ.prototype
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a4.prototype
if(typeof a=="symbol")return J.aW.prototype
if(typeof a=="bigint")return J.aT.prototype
return a}if(a instanceof A.k)return a
return J.dI(a)},
aH(a){if(typeof a=="string")return J.a3.prototype
if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a4.prototype
if(typeof a=="symbol")return J.aW.prototype
if(typeof a=="bigint")return J.aT.prototype
return a}if(a instanceof A.k)return a
return J.dI(a)},
da(a){if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a4.prototype
if(typeof a=="symbol")return J.aW.prototype
if(typeof a=="bigint")return J.aT.prototype
return a}if(a instanceof A.k)return a
return J.dI(a)},
i5(a){if(typeof a=="number")return J.az.prototype
if(typeof a=="string")return J.a3.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.al.prototype
return a},
i6(a){if(typeof a=="string")return J.a3.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.al.prototype
return a},
bx(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.at(a).S(a,b)},
ce(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.ig(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.aH(a).u(a,b)},
fe(a,b){return J.da(a).l(a,b)},
ff(a,b){return J.i6(a).q(a,b)},
fg(a,b){return J.da(a).a_(a,b)},
fh(a,b){return J.i5(a).a0(a,b)},
cf(a,b){return J.da(a).C(a,b)},
S(a){return J.at(a).gA(a)},
dR(a){return J.aH(a).gt(a)},
fi(a){return J.aH(a).gI(a)},
ab(a){return J.da(a).gn(a)},
a_(a){return J.aH(a).gi(a)},
fj(a){return J.at(a).gL(a)},
a0(a){return J.at(a).k(a)},
bH:function bH(){},
bJ:function bJ(){},
aS:function aS(){},
aV:function aV(){},
a5:function a5(){},
bT:function bT(){},
al:function al(){},
a4:function a4(){},
aT:function aT(){},
aW:function aW(){},
q:function q(a){this.$ti=a},
bI:function bI(){},
cl:function cl(a){this.$ti=a},
T:function T(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
az:function az(){},
aR:function aR(){},
bK:function bK(){},
a3:function a3(){}},A={dp:function dp(){},
dX(a,b,c){if(u.O.b(a))return new A.bj(a,b.h("@<0>").B(c).h("bj<1,2>"))
return new A.ad(a,b.h("@<0>").B(c).h("ad<1,2>"))},
e4(a){return new A.bO("Field '"+a+"' has been assigned during initialization.")},
eP(a){var t,s=a^48
if(s<=9)return s
t=a|32
if(97<=t&&t<=102)return t-87
return-1},
a7(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
dw(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dK(a){var t,s
for(t=$.G.length,s=0;s<t;++s)if(a===$.G[s])return!0
return!1},
fC(a,b,c,d){if(u.O.b(a))return new A.aQ(a,b,c.h("@<0>").B(d).h("aQ<1,2>"))
return new A.ai(a,b,c.h("@<0>").B(d).h("ai<1,2>"))},
dm(){return new A.be("No element")},
a8:function a8(){},
aL:function aL(a,b){this.a=a
this.$ti=b},
ad:function ad(a,b){this.a=a
this.$ti=b},
bj:function bj(a,b){this.a=a
this.$ti=b},
bi:function bi(){},
U:function U(a,b){this.a=a
this.$ti=b},
ae:function ae(a,b){this.a=a
this.$ti=b},
ci:function ci(a,b){this.a=a
this.b=b},
bO:function bO(a){this.a=a},
cx:function cx(){},
h:function h(){},
z:function z(){},
bf:function bf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
ah:function ah(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ai:function ai(a,b,c){this.a=a
this.b=b
this.$ti=c},
aQ:function aQ(a,b,c){this.a=a
this.b=b
this.$ti=c},
b2:function b2(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
b3:function b3(a,b,c){this.a=a
this.b=b
this.$ti=c},
Z:function Z(a,b,c){this.a=a
this.b=b
this.$ti=c},
C:function C(a,b,c){this.a=a
this.b=b
this.$ti=c},
b6:function b6(a,b){this.a=a
this.$ti=b},
b7:function b7(a,b){this.a=a
this.b=null
this.$ti=b},
ay:function ay(){},
bb:function bb(a,b){this.a=a
this.$ti=b},
bu:function bu(){},
fr(){throw A.d(A.eg("Cannot modify constant Set"))},
eW(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
ig(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.p.b(a)},
m(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.a0(a)
return t},
bU(a){var t,s=$.e9
if(s==null)s=$.e9=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
fE(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.b(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
bV(a){var t,s,r,q
if(a instanceof A.k)return A.F(A.au(a),null)
t=J.at(a)
if(t===B.C||t===B.F||u.B.b(a)){s=B.k(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.F(A.au(a),null)},
ea(a){var t,s,r
if(a==null||typeof a=="number"||A.dE(a))return J.a0(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.a1)return a.k(0)
if(a instanceof A.ap)return a.aw(!0)
t=$.fd()
for(s=0;s<1;++s){r=t[s].bk(a)
if(r!=null)return r}return"Instance of '"+A.bV(a)+"'"},
fF(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
r(a){var t
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.Z(t,10)|55296)>>>0,t&1023|56320)}}throw A.d(A.Q(a,0,1114111,null,null))},
b(a,b){if(a==null)J.a_(a)
throw A.d(A.d8(a,b))},
d8(a,b){var t,s="index"
if(!A.eF(b))return new A.ac(!0,b,s,null)
t=J.a_(a)
if(b<0||b>=t)return A.ck(b,t,a,s)
return A.eb(b,s)},
d(a){return A.x(a,new Error())},
x(a,b){var t
if(a==null)a=new A.bg()
b.dartException=a
t=A.iz
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
iz(){return J.a0(this.dartException)},
aJ(a,b){throw A.x(a,b==null?new Error():b)},
aK(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aJ(A.hk(a,b,c),t)},
hk(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.bh("'"+t+"': Cannot "+p+" "+m+l+o)},
bw(a){throw A.d(A.O(a))},
Y(a){var t,s,r,q,p,o
a=A.eT(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.l([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.cy(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
cz(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
ee(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
dq(a,b){var t=b==null,s=t?null:b.method
return new A.bL(a,s,t?null:b.receiver)},
dO(a){if(a==null)return new A.ct(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aw(a,a.dartException)
return A.hR(a)},
aw(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
hR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.Z(s,16)&8191)===10)switch(r){case 438:return A.aw(a,A.dq(A.m(t)+" (Error "+r+")",null))
case 445:case 5007:A.m(t)
return A.aw(a,new A.b9())}}if(a instanceof TypeError){q=$.eX()
p=$.eY()
o=$.eZ()
n=$.f_()
m=$.f2()
l=$.f3()
k=$.f1()
$.f0()
j=$.f5()
i=$.f4()
h=q.K(t)
if(h!=null)return A.aw(a,A.dq(A.n(t),h))
else{h=p.K(t)
if(h!=null){h.method="call"
return A.aw(a,A.dq(A.n(t),h))}else if(o.K(t)!=null||n.K(t)!=null||m.K(t)!=null||l.K(t)!=null||k.K(t)!=null||n.K(t)!=null||j.K(t)!=null||i.K(t)!=null){A.n(t)
return A.aw(a,new A.b9())}}return A.aw(a,new A.c5(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.bd()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.aw(a,new A.ac(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.bd()
return a},
eQ(a){if(a==null)return J.S(a)
if(typeof a=="object")return A.bU(a)
return J.S(a)},
i4(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.G(0,a[t],a[s])}return b},
hv(a,b,c,d,e,f){u._.a(a)
switch(A.bv(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.cD("Unsupported number of arguments for wrapped closure"))},
i_(a,b){var t=a.$identity
if(!!t)return t
t=A.i0(a,b)
a.$identity=t
return t},
i0(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.hv)},
fq(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.c0().constructor.prototype):Object.create(new A.ax(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.dY(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.fm(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.dY(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
fm(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fk)}throw A.d("Error in functionType of tearoff")},
fn(a,b,c,d){var t=A.dW
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
dY(a,b,c,d){if(c)return A.fp(a,b,d)
return A.fn(b.length,d,a,b)},
fo(a,b,c,d){var t=A.dW,s=A.fl
switch(b?-1:a){case 0:throw A.d(new A.bZ("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
fp(a,b,c){var t,s
if($.dU==null)$.dU=A.dT("interceptor")
if($.dV==null)$.dV=A.dT("receiver")
t=b.length
s=A.fo(t,c,a,b)
return s},
dG(a){return A.fq(a)},
fk(a,b){return A.bt(v.typeUniverse,A.au(a.a),b)},
dW(a){return a.a},
fl(a){return a.b},
dT(a){var t,s,r,q=new A.ax("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.dl("Field name "+a+" not found."))},
i7(a){return v.getIsolateTag(a)},
ii(a){var t,s,r,q,p,o=A.n($.eO.$1(a)),n=$.d9[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.de[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.dC($.eL.$2(a,o))
if(r!=null){n=$.d9[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.de[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.dg(t)
$.d9[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.de[o]=t
return t}if(q==="-"){p=A.dg(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.eR(a,t)
if(q==="*")throw A.d(A.ef(o))
if(v.leafTags[o]===true){p=A.dg(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.eR(a,t)},
eR(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.dL(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
dg(a){return J.dL(a,!1,null,!!a.$iaU)},
ik(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.dg(t)
else return J.dL(t,c,null,null)},
ib(){if(!0===$.dJ)return
$.dJ=!0
A.ic()},
ic(){var t,s,r,q,p,o,n,m
$.d9=Object.create(null)
$.de=Object.create(null)
A.ia()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.eS.$1(p)
if(o!=null){n=A.ik(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
ia(){var t,s,r,q,p,o,n=B.u()
n=A.aF(B.v,A.aF(B.w,A.aF(B.l,A.aF(B.l,A.aF(B.x,A.aF(B.y,A.aF(B.z(B.k),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.eO=new A.db(q)
$.eL=new A.dc(p)
$.eS=new A.dd(o)},
aF(a,b){return a(b)||b},
i2(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
e2(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.d(A.y("Illegal RegExp pattern ("+String(p)+")",a,null))},
is(a,b,c){var t=a.indexOf(b,c)
return t>=0},
dH(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
iw(a,b,c,d){var t=b.am(a,d)
if(t==null)return a
return A.eU(a,t.b.index,t.gP(),c)},
eT(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dM(a,b,c){var t
if(typeof b=="string")return A.iv(a,b,c)
if(b instanceof A.aA){t=b.gau()
t.lastIndex=0
return a.replace(t,A.dH(c))}return A.iu(a,b,c)},
iu(a,b,c){var t,s,r,q
for(t=J.ff(b,a),t=t.gn(t),s=0,r="";t.j();){q=t.gm()
r=r+a.substring(s,q.gai())+c
s=q.gP()}t=r+a.substring(s)
return t.charCodeAt(0)==0?t:t},
iv(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
for(s=c,r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.eT(b),"g"),A.dH(c))},
eK(a){return a},
it(a,b,c,d){var t,s,r,q,p,o,n
for(t=b.q(0,a),t=new A.N(t.a,t.b,t.c),s=u.F,r=0,q="";t.j();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.m(A.eK(B.a.p(a,r,n)))+A.m(c.$1(p))
r=n+o[0].length}t=q+A.m(A.eK(B.a.R(a,r)))
return t.charCodeAt(0)==0?t:t},
ix(a,b,c,d){return d===0?a.replace(b.b,A.dH(c)):A.iw(a,b,c,d)},
eU(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
D:function D(a,b){this.a=a
this.b=b},
aN:function aN(){},
aP:function aP(a,b,c){this.a=a
this.b=b
this.$ti=c},
bk:function bk(a,b){this.a=a
this.$ti=b},
am:function am(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aO:function aO(){},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
bc:function bc(){},
cy:function cy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
b9:function b9(){},
bL:function bL(a,b,c){this.a=a
this.b=b
this.c=c},
c5:function c5(a){this.a=a},
ct:function ct(a){this.a=a},
a1:function a1(){},
bB:function bB(){},
bC:function bC(){},
c3:function c3(){},
c0:function c0(){},
ax:function ax(a,b){this.a=a
this.b=b},
bZ:function bZ(a){this.a=a},
W:function W(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cm:function cm(a){this.a=a},
cq:function cq(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ag:function ag(a,b){this.a=a
this.$ti=b},
b_:function b_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b1:function b1(a,b){this.a=a
this.$ti=b},
b0:function b0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aY:function aY(a,b){this.a=a
this.$ti=b},
aZ:function aZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
db:function db(a){this.a=a},
dc:function dc(a){this.a=a},
dd:function dd(a){this.a=a},
ap:function ap(){},
aC:function aC(){},
aA:function aA(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
bl:function bl(a){this.b=a},
c6:function c6(a,b,c){this.a=a
this.b=b
this.c=c},
N:function N(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
c2:function c2(a,b){this.a=a
this.c=b},
cc:function cc(a,b,c){this.a=a
this.b=b
this.c=c},
cd:function cd(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
hl(a){return a},
e8(a){return new Uint8Array(a)},
eB(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.d8(b,a))},
b5:function b5(){},
aB:function aB(){},
b4:function b4(){},
bP:function bP(){},
bQ:function bQ(){},
bm:function bm(){},
bn:function bn(){},
dv(a,b){var t=b.c
return t==null?b.c=A.br(a,"dZ",[b.x]):t},
ec(a){var t=a.w
if(t===6||t===7)return A.ec(a.x)
return t===11||t===12},
fI(a){return a.as},
aG(a){return A.cK(v.typeUniverse,a,!1)},
ar(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.ar(a0,t,a2,a3)
if(s===t)return a1
return A.es(a0,s,!0)
case 7:t=a1.x
s=A.ar(a0,t,a2,a3)
if(s===t)return a1
return A.er(a0,s,!0)
case 8:r=a1.y
q=A.aE(a0,r,a2,a3)
if(q===r)return a1
return A.br(a0,a1.x,q)
case 9:p=a1.x
o=A.ar(a0,p,a2,a3)
n=a1.y
m=A.aE(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dz(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aE(a0,k,a2,a3)
if(j===k)return a1
return A.et(a0,l,j)
case 11:i=a1.x
h=A.ar(a0,i,a2,a3)
g=a1.y
f=A.hN(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.eq(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aE(a0,e,a2,a3)
p=a1.x
o=A.ar(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dA(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.bz("Attempted to substitute unexpected RTI kind "+a))}},
aE(a,b,c,d){var t,s,r,q,p=b.length,o=A.cO(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.ar(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
hO(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.cO(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.ar(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hN(a,b,c,d){var t,s=b.a,r=A.aE(a,s,c,d),q=b.b,p=A.aE(a,q,c,d),o=b.c,n=A.hO(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.c8()
t.a=r
t.b=p
t.c=n
return t},
l(a,b){a[v.arrayRti]=b
return a},
eM(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.i9(t)
return a.$S()}return null},
id(a,b){var t
if(A.ec(b))if(a instanceof A.a1){t=A.eM(a)
if(t!=null)return t}return A.au(a)},
au(a){if(a instanceof A.k)return A.j(a)
if(Array.isArray(a))return A.A(a)
return A.dD(J.at(a))},
A(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
j(a){var t=a.$ti
return t!=null?t:A.dD(a)},
dD(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.ht(a,t)},
ht(a,b){var t=a instanceof A.a1?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.h4(v.typeUniverse,t.name)
b.$ccache=s
return s},
i9(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cK(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
i8(a){return A.as(A.j(a))},
dF(a){var t
if(a instanceof A.ap)return A.i3(a.$r,a.ap())
t=a instanceof A.a1?A.eM(a):null
if(t!=null)return t
if(u.l.b(a))return J.fj(a).a
if(Array.isArray(a))return A.A(a)
return A.au(a)},
as(a){var t=a.r
return t==null?a.r=new A.cJ(a):t},
i3(a,b){var t,s,r=b,q=r.length
if(q===0)return u.h
if(0>=q)return A.b(r,0)
t=A.bt(v.typeUniverse,A.dF(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.b(r,s)
t=A.eu(v.typeUniverse,t,A.dF(r[s]))}return A.bt(v.typeUniverse,t,a)},
dN(a){return A.as(A.cK(v.typeUniverse,a,!1))},
hs(a){var t=this
t.b=A.hM(t)
return t.b(a)},
hM(a){var t,s,r,q,p
if(a===u.K)return A.hB
if(A.av(a))return A.hG
t=a.w
if(t===6)return A.hq
if(t===1)return A.eH
if(t===7)return A.hw
s=A.hL(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.av)){a.f="$i"+r
if(r==="t")return A.hz
if(a===u.m)return A.hy
return A.hF}}else if(t===10){q=A.i2(a.x,a.y)
p=q==null?A.eH:q
return p==null?A.dB(p):p}return A.ho},
hL(a){if(a.w===8){if(a===u.S)return A.eF
if(a===u.i||a===u.H)return A.hA
if(a===u.N)return A.hE
if(a===u.y)return A.dE}return null},
hr(a){var t=this,s=A.hn
if(A.av(t))s=A.hg
else if(t===u.K)s=A.dB
else if(A.aI(t)){s=A.hp
if(t===u.a3)s=A.hd
else if(t===u.E)s=A.dC
else if(t===u.u)s=A.ha
else if(t===u.n)s=A.ez
else if(t===u.dd)s=A.hc
else if(t===u.z)s=A.hf}else if(t===u.S)s=A.bv
else if(t===u.N)s=A.n
else if(t===u.y)s=A.h9
else if(t===u.H)s=A.ey
else if(t===u.i)s=A.hb
else if(t===u.m)s=A.he
t.a=s
return t.a(a)},
ho(a){var t=this
if(a==null)return A.aI(t)
return A.ih(v.typeUniverse,A.id(a,t),t)},
hq(a){if(a==null)return!0
return this.x.b(a)},
hF(a){var t,s=this
if(a==null)return A.aI(s)
t=s.f
if(a instanceof A.k)return!!a[t]
return!!J.at(a)[t]},
hz(a){var t,s=this
if(a==null)return A.aI(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.k)return!!a[t]
return!!J.at(a)[t]},
hy(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.k)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
eG(a){if(typeof a=="object"){if(a instanceof A.k)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hn(a){var t=this
if(a==null){if(A.aI(t))return a}else if(t.b(a))return a
throw A.x(A.eC(a,t),new Error())},
hp(a){var t=this
if(a==null||t.b(a))return a
throw A.x(A.eC(a,t),new Error())},
eC(a,b){return new A.bp("TypeError: "+A.ei(a,A.F(b,null)))},
ei(a,b){return A.bF(a)+": type '"+A.F(A.dF(a),null)+"' is not a subtype of type '"+b+"'"},
I(a,b){return new A.bp("TypeError: "+A.ei(a,b))},
hw(a){var t=this
return t.x.b(a)||A.dv(v.typeUniverse,t).b(a)},
hB(a){return a!=null},
dB(a){if(a!=null)return a
throw A.x(A.I(a,"Object"),new Error())},
hG(a){return!0},
hg(a){return a},
eH(a){return!1},
dE(a){return!0===a||!1===a},
h9(a){if(!0===a)return!0
if(!1===a)return!1
throw A.x(A.I(a,"bool"),new Error())},
ha(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.x(A.I(a,"bool?"),new Error())},
hb(a){if(typeof a=="number")return a
throw A.x(A.I(a,"double"),new Error())},
hc(a){if(typeof a=="number")return a
if(a==null)return a
throw A.x(A.I(a,"double?"),new Error())},
eF(a){return typeof a=="number"&&Math.floor(a)===a},
bv(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.x(A.I(a,"int"),new Error())},
hd(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.x(A.I(a,"int?"),new Error())},
hA(a){return typeof a=="number"},
ey(a){if(typeof a=="number")return a
throw A.x(A.I(a,"num"),new Error())},
ez(a){if(typeof a=="number")return a
if(a==null)return a
throw A.x(A.I(a,"num?"),new Error())},
hE(a){return typeof a=="string"},
n(a){if(typeof a=="string")return a
throw A.x(A.I(a,"String"),new Error())},
dC(a){if(typeof a=="string")return a
if(a==null)return a
throw A.x(A.I(a,"String?"),new Error())},
he(a){if(A.eG(a))return a
throw A.x(A.I(a,"JSObject"),new Error())},
hf(a){if(a==null)return a
if(A.eG(a))return a
throw A.x(A.I(a,"JSObject?"),new Error())},
eJ(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.F(a[r],b)
return t},
hJ(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eJ(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.F(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
eD(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.l([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.l(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.b(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.F(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.F(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.F(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.F(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.F(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
F(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.F(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.F(a.x,b)+">"
if(m===8){q=A.hQ(a.x)
p=a.y
return p.length>0?q+("<"+A.eJ(p,b)+">"):q}if(m===10)return A.hJ(a,b)
if(m===11)return A.eD(a,b,null)
if(m===12)return A.eD(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
hQ(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
h5(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
h4(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cK(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bs(a,5,"#")
r=A.cO(t)
for(q=0;q<t;++q)r[q]=s
p=A.br(a,b,r)
o[b]=p
return p}else return n},
h3(a,b){return A.ew(a.tR,b)},
h2(a,b){return A.ew(a.eT,b)},
cK(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.en(A.el(a,null,b,!1))
s.set(b,t)
return t},
bt(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.en(A.el(a,b,c,!0))
r.set(c,s)
return s},
eu(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dz(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
aa(a,b){b.a=A.hr
b.b=A.hs
return b},
bs(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.M(null,null)
t.w=b
t.as=c
s=A.aa(a,t)
a.eC.set(c,s)
return s},
es(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.h0(a,b,s,c)
a.eC.set(s,t)
return t},
h0(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.av(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aI(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.M(null,null)
r.w=6
r.x=b
r.as=c
return A.aa(a,r)},
er(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fZ(a,b,s,c)
a.eC.set(s,t)
return t},
fZ(a,b,c,d){var t,s
if(d){t=b.w
if(A.av(b)||b===u.K)return b
else if(t===1)return A.br(a,"dZ",[b])
else if(b===u.P||b===u.T)return u.w}s=new A.M(null,null)
s.w=7
s.x=b
s.as=c
return A.aa(a,s)},
h1(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.M(null,null)
t.w=13
t.x=b
t.as=r
s=A.aa(a,t)
a.eC.set(r,s)
return s},
bq(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fY(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
br(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bq(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.M(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.aa(a,s)
a.eC.set(q,r)
return r},
dz(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bq(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.M(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.aa(a,p)
a.eC.set(r,o)
return o},
et(a,b,c){var t,s,r="+"+(b+"("+A.bq(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.M(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.aa(a,t)
a.eC.set(r,s)
return s},
eq(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bq(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bq(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fY(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.M(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.aa(a,q)
a.eC.set(s,p)
return p},
dA(a,b,c,d){var t,s=b.as+("<"+A.bq(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.h_(a,b,c,s,d)
a.eC.set(s,t)
return t},
h_(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.cO(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.ar(a,b,s,0)
n=A.aE(a,c,s,0)
return A.dA(a,o,n,c!==n)}}m=new A.M(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.aa(a,m)},
el(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
en(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fT(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.em(a,s,m,l,!1)
else if(r===46)s=A.em(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.ao(a.u,a.e,l.pop()))
break
case 94:l.push(A.h1(a.u,l.pop()))
break
case 35:l.push(A.bs(a.u,5,"#"))
break
case 64:l.push(A.bs(a.u,2,"@"))
break
case 126:l.push(A.bs(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fV(a,l)
break
case 38:A.fU(a,l)
break
case 63:q=a.u
l.push(A.es(q,A.ao(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.er(q,A.ao(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fS(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.eo(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fX(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.ao(a.u,a.e,n)},
fT(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
em(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.h5(t,p.x)[q]
if(o==null)A.aJ('No "'+q+'" in "'+A.fI(p)+'"')
d.push(A.bt(t,p,o))}else d.push(q)
return n},
fV(a,b){var t,s=a.u,r=A.ek(a,b),q=b.pop()
if(typeof q=="string")b.push(A.br(s,q,r))
else{t=A.ao(s,a.e,q)
switch(t.w){case 11:b.push(A.dA(s,t,r,a.n))
break
default:b.push(A.dz(s,t,r))
break}}},
fS(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.ek(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.ao(q,a.e,p)
r=new A.c8()
r.a=t
r.b=o
r.c=n
b.push(A.eq(q,s,r))
return
case-4:b.push(A.et(q,b.pop(),t))
return
default:throw A.d(A.bz("Unexpected state under `()`: "+A.m(p)))}},
fU(a,b){var t=b.pop()
if(0===t){b.push(A.bs(a.u,1,"0&"))
return}if(1===t){b.push(A.bs(a.u,4,"1&"))
return}throw A.d(A.bz("Unexpected extended operation "+A.m(t)))},
ek(a,b){var t=b.splice(a.p)
A.eo(a.u,a.e,t)
a.p=b.pop()
return t},
ao(a,b,c){if(typeof c=="string")return A.br(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fW(a,b,c)}else return c},
eo(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.ao(a,b,c[t])},
fX(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.ao(a,b,c[t])},
fW(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.bz("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.bz("Bad index "+c+" for "+b.k(0)))},
ih(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.v(a,b,null,c,null)
s.set(c,t)}return t},
v(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.av(d))return!0
t=b.w
if(t===4)return!0
if(A.av(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.v(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.v(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.v(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.v(a,b.x,c,d,e))return!1
return A.v(a,A.dv(a,b),c,d,e)}if(t===6)return A.v(a,q,c,d,e)&&A.v(a,b.x,c,d,e)
if(r===7){if(A.v(a,b,c,d.x,e))return!0
return A.v(a,b,c,A.dv(a,d),e)}if(r===6)return A.v(a,b,c,q,e)||A.v(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u._)return!0
p=t===10
if(p&&d===u.a)return!0
if(r===12){if(b===u.R)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.v(a,k,c,j,e)||!A.v(a,j,e,k,c))return!1}return A.eE(a,b.x,c,d.x,e)}if(r===11){if(b===u.R)return!0
if(q)return!1
return A.eE(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hx(a,b,c,d,e)}if(p&&r===10)return A.hC(a,b,c,d,e)
return!1},
eE(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.v(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.v(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.v(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.v(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.v(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
hx(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bt(a,b,s[p])
return A.ex(a,q,null,c,d.y,e)}return A.ex(a,b.y,null,c,d.y,e)},
ex(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.v(a,b[t],d,e[t],f))return!1
return!0},
hC(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.v(a,s[t],c,r[t],e))return!1
return!0},
aI(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.av(a))if(t!==6)s=t===7&&A.aI(a.x)
return s},
av(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
ew(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
cO(a){return a>0?new Array(a):v.typeUniverse.sEA},
M:function M(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
c8:function c8(){this.c=this.b=this.a=null},
cJ:function cJ(a){this.a=a},
c7:function c7(){},
bp:function bp(a){this.a=a},
ep(a,b,c){return 0},
aq:function aq(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aD:function aD(a,b){this.a=a
this.$ti=b},
c1:function c1(){},
fy(a,b){return new A.W(a.h("@<0>").B(b).h("W<1,2>"))},
cr(a,b,c){return b.h("@<0>").B(c).h("e5<1,2>").a(A.i4(a,new A.W(b.h("@<0>").B(c).h("W<1,2>"))))},
e6(a,b){return new A.W(a.h("@<0>").B(b).h("W<1,2>"))},
fz(a){return new A.a9(a.h("a9<0>"))},
dr(a){return new A.a9(a.h("a9<0>"))},
dy(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
ej(a,b,c){var t=new A.an(a,b,c.h("an<0>"))
t.c=a.e
return t},
dt(a){var t,s
if(A.dK(a))return"{...}"
t=new A.X("")
try{s={}
B.b.l($.G,a)
t.a+="{"
s.a=!0
a.D(0,new A.cs(s,t))
t.a+="}"}finally{if(0>=$.G.length)return A.b($.G,-1)
$.G.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
a9:function a9(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cb:function cb(a){this.a=a
this.b=null},
an:function an(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
B:function B(){},
w:function w(){},
cs:function cs(a,b){this.a=a
this.b=b},
a6:function a6(){},
bo:function bo(){},
hI(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.dO(s)
r=A.y(String(t),null,null)
throw A.d(r)}r=A.cP(q)
return r},
cP(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.c9(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.cP(a[t])
return a},
h7(a,b,c){var t,s,r,q,p,o=c-b
if(o<=4096)t=$.f9()
else t=new Uint8Array(o)
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q<s))return A.b(a,q)
p=a[q]
if((p&255)!==p)p=255
t[r]=p}return t},
h6(a,b,c,d){var t=a?$.f8():$.f7()
if(t==null)return null
if(0===c&&d===b.length)return A.ev(t,b)
return A.ev(t,b.subarray(c,d))},
ev(a,b){var t,s
try{t=a.decode(b)
return t}catch(s){}return null},
dS(a,b,c,d,e,f){if(B.c.a3(f,4)!==0)throw A.d(A.y("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.d(A.y("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.d(A.y("Invalid base64 padding, more than two '=' characters",a,b))},
fP(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j="Invalid encoding before padding",i="Invalid character",h=B.c.Z(a0,2),g=a0&3,f=$.dQ()
for(t=a.length,s=f.length,r=d.$flags|0,q=b,p=0;q<c;++q){if(!(q<t))return A.b(a,q)
o=a.charCodeAt(q)
p|=o
n=o&127
if(!(n<s))return A.b(f,n)
m=f[n]
if(m>=0){h=(h<<6|m)&16777215
g=g+1&3
if(g===0){l=e+1
r&2&&A.aK(d)
n=d.length
if(!(e<n))return A.b(d,e)
d[e]=h>>>16&255
e=l+1
if(!(l<n))return A.b(d,l)
d[l]=h>>>8&255
l=e+1
if(!(e<n))return A.b(d,e)
d[e]=h&255
e=l
h=0}continue}else if(m===-1&&g>1){if(p>127)break
if(g===3){if((h&3)!==0)throw A.d(A.y(j,a,q))
l=e+1
r&2&&A.aK(d)
t=d.length
if(!(e<t))return A.b(d,e)
d[e]=h>>>10
if(!(l<t))return A.b(d,l)
d[l]=h>>>2}else{if((h&15)!==0)throw A.d(A.y(j,a,q))
r&2&&A.aK(d)
if(!(e<d.length))return A.b(d,e)
d[e]=h>>>4}k=(3-g)*3
if(o===37)k+=2
return A.eh(a,q+1,c,-k-1)}throw A.d(A.y(i,a,q))}if(p>=0&&p<=127)return(h<<2|g)>>>0
for(q=b;q<c;++q){if(!(q<t))return A.b(a,q)
if(a.charCodeAt(q)>127)break}throw A.d(A.y(i,a,q))},
fN(a,b,c,d){var t=A.fO(a,b,c),s=(d&3)+(t-b),r=B.c.Z(s,2)*3,q=s&3
if(q!==0&&t<c)r+=q-1
if(r>0)return new Uint8Array(r)
return $.f6()},
fO(a,b,c){var t,s=a.length,r=c,q=r,p=0
for(;;){if(!(q>b&&p<2))break
A:{--q
if(!(q>=0&&q<s))return A.b(a,q)
t=a.charCodeAt(q)
if(t===61){++p
r=q
break A}if((t|32)===100){if(q===b)break;--q
if(!(q>=0&&q<s))return A.b(a,q)
t=a.charCodeAt(q)}if(t===51){if(q===b)break;--q
if(!(q>=0&&q<s))return A.b(a,q)
t=a.charCodeAt(q)}if(t===37){++p
r=q
break A}break}}return r},
eh(a,b,c,d){var t,s,r
if(b===c)return d
t=-d-1
for(s=a.length;t>0;){if(!(b<s))return A.b(a,b)
r=a.charCodeAt(b)
if(t===3){if(r===61){t-=3;++b
break}if(r===37){--t;++b
if(b===c)break
if(!(b<s))return A.b(a,b)
r=a.charCodeAt(b)}else break}if((t>3?t-3:t)===2){if(r!==51)break;++b;--t
if(b===c)break
if(!(b<s))return A.b(a,b)
r=a.charCodeAt(b)}if((r|32)!==100)break;++b;--t
if(b===c)break}if(b!==c)throw A.d(A.y("Invalid padding character",a,b))
return-t-1},
e3(a,b,c){return new A.aX(a,b)},
hj(a){return a.aI()},
fQ(a,b){return new A.cF(a,[],A.i1())},
fR(a,b,c){var t,s=new A.X(""),r=A.fQ(s,b)
r.a2(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
h8(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
c9:function c9(a,b){this.a=a
this.b=b
this.c=null},
ca:function ca(a){this.a=a},
cN:function cN(){},
cM:function cM(){},
bA:function bA(){},
ch:function ch(){},
cg:function cg(){},
cB:function cB(){this.a=0},
aM:function aM(){},
bE:function bE(){},
aX:function aX(a,b){this.a=a
this.b=b},
bN:function bN(a,b){this.a=a
this.b=b},
bM:function bM(){},
co:function co(a){this.b=a},
cn:function cn(a){this.a=a},
cG:function cG(){},
cH:function cH(a,b){this.a=a
this.b=b},
cF:function cF(a,b,c){this.c=a
this.a=b
this.b=c},
cp:function cp(){},
cA:function cA(a){this.a=a},
cL:function cL(a){this.a=a
this.b=16
this.c=0},
ie(a){var t=A.fE(a,null)
if(t!=null)return t
throw A.d(A.y(a,null,null))},
fA(a,b,c,d){var t,s=c?J.fv(a,d):J.fu(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fB(a,b,c){var t,s,r=A.l([],c.h("q<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.bw)(a),++s)B.b.l(r,c.a(a[s]))
r.$flags=1
return r},
ds(a,b){var t,s
if(Array.isArray(a))return A.l(a.slice(0),b.h("q<0>"))
t=A.l([],b.h("q<0>"))
for(s=J.ab(a);s.j();)B.b.l(t,s.gm())
return t},
fL(a,b,c){var t,s
A.bX(b,"start")
if(c!=null){t=c-b
if(t<0)throw A.d(A.Q(c,b,null,"end",null))
if(t===0)return""}s=A.fM(a,b,c)
return s},
fM(a,b,c){var t=a.length
if(b>=t)return""
return A.fF(a,b,c==null||c>t?t:c)},
i(a,b){return new A.aA(a,A.e2(a,!1,b,!1,!1,""))},
ed(a,b,c){var t=J.ab(b)
if(!t.j())return a
if(c.length===0){do a+=A.m(t.gm())
while(t.j())}else{a+=A.m(t.gm())
while(t.j())a=a+c+A.m(t.gm())}return a},
bF(a){if(typeof a=="number"||A.dE(a)||a==null)return J.a0(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ea(a)},
bz(a){return new A.by(a)},
dl(a){return new A.ac(!1,null,null,a)},
eb(a,b){return new A.ba(null,null,!0,a,b,"Value not in range")},
Q(a,b,c,d,e){return new A.ba(b,c,!0,a,d,"Invalid value")},
bY(a,b,c){if(0>a||a>c)throw A.d(A.Q(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.Q(b,a,c,"end",null))
return b}return c},
bX(a,b){if(a<0)throw A.d(A.Q(a,0,null,b,null))
return a},
ck(a,b,c,d){return new A.bG(b,!0,a,d,"Index out of range")},
eg(a){return new A.bh(a)},
ef(a){return new A.c4(a)},
fJ(a){return new A.be(a)},
O(a){return new A.bD(a)},
y(a,b,c){return new A.cj(a,b,c)},
ft(a,b,c){var t,s
if(A.dK(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.l([],u.s)
B.b.l($.G,a)
try{A.hH(a,t)}finally{if(0>=$.G.length)return A.b($.G,-1)
$.G.pop()}s=A.ed(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
dn(a,b,c){var t,s
if(A.dK(a))return b+"..."+c
t=new A.X(b)
B.b.l($.G,a)
try{s=t
s.a=A.ed(s.a,a,", ")}finally{if(0>=$.G.length)return A.b($.G,-1)
$.G.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
hH(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.j())return
t=A.m(m.gm())
B.b.l(b,t)
l+=t.length+2;++k}if(!m.j()){if(k<=5)return
if(0>=b.length)return A.b(b,-1)
s=b.pop()
if(0>=b.length)return A.b(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.j()){if(k<=4){B.b.l(b,A.m(q))
return}s=A.m(q)
if(0>=b.length)return A.b(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.j();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2;--k}B.b.l(b,"...")
return}}r=A.m(q)
s=A.m(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.l(b,n)
B.b.l(b,r)
B.b.l(b,s)},
e7(a,b,c,d,e){return new A.ae(a,b.h("@<0>").B(c).B(d).B(e).h("ae<1,2,3,4>"))},
fD(a,b,c,d){var t
if(B.i===c){t=B.c.gA(a)
b=J.S(b)
return A.dw(A.a7(A.a7($.dk(),t),b))}if(B.i===d){t=B.c.gA(a)
b=J.S(b)
c=J.S(c)
return A.dw(A.a7(A.a7(A.a7($.dk(),t),b),c))}t=B.c.gA(a)
b=J.S(b)
c=J.S(c)
d=J.S(d)
d=A.dw(A.a7(A.a7(A.a7(A.a7($.dk(),t),b),c),d))
return d},
cC:function cC(){},
o:function o(){},
by:function by(a){this.a=a},
bg:function bg(){},
ac:function ac(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ba:function ba(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bG:function bG(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bh:function bh(a){this.a=a},
c4:function c4(a){this.a=a},
be:function be(a){this.a=a},
bD:function bD(a){this.a=a},
bR:function bR(){},
bd:function bd(){},
cD:function cD(a){this.a=a},
cj:function cj(a,b,c){this.a=a
this.b=b
this.c=c},
c:function c(){},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
b8:function b8(){},
k:function k(){},
X:function X(a){this.a=a},
R:function R(a,b){this.a=a
this.b=b},
f:function f(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
fG(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=b.bh(b)
if(!j.v(0,"pubspec.yaml"))throw A.d(new A.bW('No pubspec.yaml in "'+a+'". Point shipproof at the root of a Flutter app.'))
t=u.s
s=A.l([],t)
for(r=A.ej(j,j.r,A.j(j).c),q=u.q,p=q.h("z.E"),o=q.h("bf<z.E>"),n=r.$ti.c;r.j();){m=r.d
if(m==null)m=n.a(m)
l=new A.bb(A.l(m.split("/"),t),q)
k=new A.bf(l,1,null,o)
k.aN(l,1,null,p)
if(!k.N(0,B.p.ga1(B.p)))s.push(m)}B.b.aL(s)
return new A.aj(s,j.ga1(j),new A.cv(c))},
fH(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.dr(u.N),g=A.l([],u.s)
for(t=B.A.V(a),s=t.length,r="",q=!1,p=0;p<t.length;t.length===s||(0,A.bw)(t),++p){o=t[p]
n=A.i("(^|\\s)#.*$",!0)
m=B.a.bj(A.ix(o,n,"",0))
n=m.length
if(n===0)continue
l=n-B.a.bi(m).length
k=B.a.X(m)
if(l===0&&!B.a.E(k,"-")){r=B.b.gaB(k.split(":"))
q=!1}else if(r==="dependencies"&&l===2)h.l(0,B.b.gaB(k.split(":")))
else if(r==="flutter")if(k==="assets:")q=!0
else if(q&&B.a.E(k,"-")){n=B.a.X(B.a.R(k,1))
j=A.i("[\"']",!0)
i=A.dM(n,j,"")
B.b.l(g,B.a.E(i,"path:")?B.a.X(B.a.R(i,5)):i)}else if(!B.a.E(k,"-")&&l<=2)q=!1}return new A.cw(h,g)},
dj(a){var t,s,r,q,p,o,n,m,l,k=new A.X("")
for(t=a.length,s=null,r=!1,q=0;q<t;){if(!(q>=0))return A.b(a,q)
p=a[q]
if(s!=null)if(!r&&p==="\\"&&q+1<t){o=q+2
k.a+=B.a.p(a,q,o)
q=o}else if(B.a.U(a,s,q)){k.a+=s
q+=s.length
s=null}else{if(p==="\n"&&s.length===1)s=null
k.a+=p;++q}else if(B.a.U(a,"//",q))for(;;){if(!(q<t&&a[q]!=="\n"))break;++q}else if(B.a.U(a,"/*",q)){n=B.a.bc(a,"*/",q+2)
m=n<0?t:n+2
l=B.a.T("\n",B.a.q("\n",B.a.p(a,q,m)).gi(0))
k.a+=l
q=m}else if(p==='"'||p==="'"){r=q>0&&a[q-1]==="r"
s=B.a.U(a,B.a.T(p,3),q)?B.a.T(p,3):p
k.a+=s
q+=s.length}else{k.a+=p;++q}}l=k.a
return l.charCodeAt(0)==0?l:l},
aj:function aj(a,b,c){var _=this
_.b=a
_.c=b
_.d=c
_.f=_.e=$},
cv:function cv(a){this.a=a},
cu:function cu(){},
bW:function bW(a){this.a=a},
cw:function cw(a,b){this.a=a
this.b=b},
hV(a){var t
u.f.a(a)
t=A.ds(A.hm(a),u.Z)
B.b.M(t,A.hi(a))
B.b.M(t,A.hP(a))
return t},
hm(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.l([],u.Y)
for(t=a.b,s=A.A(t),r=s.h("u(1)").a(u.Q.a(new A.cS())),t=B.b.gn(t),s=new A.C(t,r,s.h("C<1>")),r=u.F,q=u.o,p=a.d;s.j();){o=t.gm()
n=p.$1(o)
if(n==null||!B.a.v(n,"service "))continue
m=A.dj(n)
l=A.i("match\\s+((?:\\{[^}]*\\}|[^\\s{])+)\\s*\\{|\\{|\\}|allow\\s+([a-z,\\s]+?)\\s*(?::\\s*if\\s+([^;{}]+?))?\\s*;",!0)
k=A.l([],q)
for(n=l.q(0,m),n=new A.N(n.a,n.b,n.c);n.j();){j=n.d
if(j==null)j=r.a(j)
i=j.b
h=i.length
if(1>=h)return A.b(i,1)
g=i[1]
if(g!=null)B.b.l(k,g)
else{g=i[0]
if(g==="{")B.b.l(k,null)
else if(g==="}"){i=k.length
if(i!==0){if(0>=i)return A.b(k,-1)
k.pop()}}else{if(2>=h)return A.b(i,2)
g=i[2]
g.toString
if(3>=h)return A.b(i,3)
i=i[3]
f=B.a.X(i==null?"true":i)
i=A.i("write|create|update|delete",!0)
e=i.b.test(g)
d=B.b.N(k,new A.cT())
i=new A.cR(o,m,j)
if(f==="true")if(e)B.b.l(c,i.$4("BE001",B.e,"Security rules let anyone write","Any person on the internet can change or delete this data without opening your app."))
else B.b.l(c,i.$4("BE002",d?B.d:B.h,"Security rules let anyone read","Anyone can download this data. Fine only if it is meant to be public."))
else{if(d){h=A.i("^request\\.auth(\\.uid)?\\s*!=\\s*null$",!0)
h=h.b.test(f)}else h=!1
if(h)B.b.l(c,i.$4("BE003",B.d,"Any signed-in user can access everything","Anyone can create an account and then reach every other user's data."))}}}}}return c},
hi(a){var t,s,r,q,p,o,n,m=A.l([],u.Y)
for(t=a.b,s=A.A(t),r=s.h("u(1)").a(u.Q.a(new A.cQ())),t=B.b.gn(t),s=new A.C(t,r,s.h("C<1>")),r=a.d;s.j();){q=t.gm()
p=r.$1(q)
o=A.dj(p==null?"":p)
n=A.i('"\\.write"\\s*:\\s*(true|"true")',!0).H(o)
if(n!=null)B.b.l(m,new A.f("BE001",B.e,"Realtime Database lets anyone write","Any person on the internet can change or delete this data.",'Replace `true` with an auth and ownership check such as "auth != null && auth.uid === $uid".',q,B.a.q("\n",B.a.p(o,0,n.b.index)).gi(0)+1))}return m},
hP(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.b,d=A.A(e),c=d.h("Z<1>"),b=A.ds(new A.Z(e,d.h("u(1)").a(u.Q.a(new A.cV())),c),c.h("c.E"))
if(b.length===0)return B.n
t=new A.cX()
s=A.i('create\\s+table\\s+(?:if\\s+not\\s+exists\\s+)?((?:"?\\w+"?\\.)?"?\\w+"?)\\s*\\(',!1)
r=A.i('alter\\s+table\\s+(?:if\\s+exists\\s+)?(?:only\\s+)?((?:"?\\w+"?\\.)?"?\\w+"?)\\s+enable\\s+row\\s+level\\s+security',!1)
q=A.i('drop\\s+table\\s+(?:if\\s+exists\\s+)?((?:"?\\w+"?\\.)?"?\\w+"?)',!1)
e=u.N
p=A.e6(e,u.x)
o=A.dr(e)
for(d=b.length,c=u.F,n=a.d,m=0;m<b.length;b.length===d||(0,A.bw)(b),++m){l=b[m]
k=n.$1(l)
if(k==null)k=""
j=A.i("--[^\\n]*",!0)
i=A.dM(k,j,"")
for(k=q.q(0,i),k=new A.N(k.a,k.b,k.c);k.j();){h=k.d
j=(h==null?c.a(h):h).b
if(1>=j.length)return A.b(j,1)
j=j[1]
j.toString
p.bg(0,t.$1(j))}for(k=s.q(0,i),k=new A.N(k.a,k.b,k.c);k.j();){h=k.d
j=(h==null?c.a(h):h).b
if(1>=j.length)return A.b(j,1)
g=j[1]
g.toString
p.G(0,t.$1(g),new A.D(l,B.a.q("\n",B.a.p(i,0,j.index)).gi(0)+1))}k=r.q(0,i)
j=A.j(k)
o.M(0,A.fC(k,j.h("a(c.E)").a(new A.cW(t)),j.h("c.E"),e))}e=A.l([],u.Y)
for(d=new A.aY(p,p.$ti.h("aY<1,2>")).gn(0);d.j();){f=d.d
c=f.a
if(B.a.E(c,"public.")&&!o.v(0,c)){n=f.b
e.push(new A.f("BE004",B.e,"Table "+c+" has no Row Level Security in migrations","The anon key inside your app can read and write every row of this table.","Add `alter table "+c+" enable row level security;` and policies that restrict rows to their owner. Check the dashboard too, in case it was enabled by hand.",n.a,n.b))}}return e},
cS:function cS(){},
cT:function cT(){},
cR:function cR(a,b,c){this.a=a
this.b=b
this.c=c},
cQ:function cQ(){},
cV:function cV(){},
cX:function cX(){},
cW:function cW(a){this.a=a},
hX(a){var t,s,r
u.f.a(a)
t=A.l([],u.Y)
s=A.i("badCertificateCallback\\s*=\\s*(?:\\([^)]*\\)|\\w+)\\s*(?:=>\\s*true\\b|\\{\\s*return\\s+true\\s*;)",!0)
r=A.i("[\"']http://(?!localhost|127\\.|10\\.|192\\.168\\.|0\\.0\\.0\\.0|\\[::1\\]|www\\.w3\\.org|schemas\\.|\\$)[\\w\\-]+\\.[\\w\\-.]+",!0)
a.gad().D(0,new A.d0(s,t,r))
return t},
d0:function d0(a,b,c){this.a=a
this.b=b
this.c=c},
eI(a){return A.it(a,A.i("<!--[\\s\\S]*?-->",!0),u.A.a(u.c.a(new A.cU())),null)},
hU(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="android/app/src/main/AndroidManifest.xml"
u.f.a(a)
t=A.l([],u.Y)
s=a.d
r=s.$1(b)
q=A.eI(r==null?"":r)
p=new A.d_(q,t)
p.$6('android:debuggable\\s*=\\s*"true"',"AND001",B.e,"Release manifest is debuggable","Play rejects debuggable builds, and others can inspect the running app.","Remove android:debuggable.")
p.$6('android:usesCleartextTraffic\\s*=\\s*"true"',"AND002",B.d,"Cleartext HTTP is allowed app-wide","Any request can silently go out unencrypted.","Remove usesCleartextTraffic, or limit it to specific hosts with a network security config.")
o=a.gW().a
n=o.N(0,B.q.ga1(B.q))
m=o.N(0,new A.cZ())
if(q.length!==0&&n&&!m&&!B.a.v(q,"android.permission.INTERNET"))B.b.l(t,new A.f("AND003",B.e,"INTERNET permission missing from the release manifest","Networking works in debug and fails for every user of the release build.",'Add <uses-permission android:name="android.permission.INTERNET"/> to the main AndroidManifest.xml.',b,null))
for(l=0;l<2;++l){k=B.Q[l]
r=s.$1(k)
if(r==null)continue
j=A.dj(r)
i=A.eA(j,A.i("buildTypes\\s*\\{",!0))
if(i!=null){h=A.eA(i.b,A.i("(?:\\brelease|getByName\\(\\s*[\"']release[\"']\\s*\\))\\s*\\{",!0))
g=h==null?null:A.i("signingConfig\\b[\\s\\S]*?(signingConfigs\\.(?:debug\\b|(?:getByName|findByName)\\(\\s*[\"']debug[\"']))",!0).H(h.b)
s=g!=null
if(s){r=A.i("signingConfigs\\.(?!debug\\b|(?:getByName|findByName)\\(\\s*[\"']debug)\\w",!0)
f=h.b
e=r.b.test(f)}else e=!1
if(e){if(!a.c.$1("android/key.properties"))B.b.l(t,new A.f("AND007",B.h,"Release build falls back to the debug key","android/key.properties is missing, so a release built from this copy is likely debug-signed and Google Play will reject it.","Create android/key.properties for your upload keystore, or make the release build fail when it is missing.",k,B.a.q("\n",B.a.p(j,0,i.a+h.a+g.b.index)).gi(0)+1))}else if(s)B.b.l(t,new A.f("AND004",B.d,"Release build is signed with the debug key","Google Play rejects the upload, and you cannot publish updates.","Create an upload keystore, load it from android/key.properties and use it in buildTypes.release.",k,B.a.q("\n",B.a.p(j,0,i.a+h.a+g.b.index)).gi(0)+1))}d=A.i("applicationId\\s*=?\\s*[\"']com\\.example\\.",!0).H(j)
if(d!=null)B.b.l(t,new A.f("AND005",B.d,"Application ID still uses com.example","Google Play does not accept com.example packages, and the ID cannot change after the first release.","Set applicationId to a domain you control, and update namespace and iOS bundle id to match.",k,B.a.q("\n",B.a.p(j,0,d.b.index)).gi(0)+1))
c=A.i("targetSdk(?:Version)?\\s*=?\\s*(\\d+)",!0).H(j)
if(c!=null){s=c.b
if(1>=s.length)return A.b(s,1)
s=s[1]
s.toString
s=A.ie(s)<36}else s=!1
if(s){s=c.b
if(1>=s.length)return A.b(s,1)
B.b.l(t,new A.f("AND006",B.d,"targetSdk "+A.m(s[1])+" is below Google Play's minimum of 36","Play Console will refuse new releases.","Set targetSdk to 36 (or use flutter.targetSdkVersion on a current Flutter) and retest permissions and edge-to-edge layout.",k,B.a.q("\n",B.a.p(j,0,s.index)).gi(0)+1))}break}return t},
eA(a,b){var t,s,r,q,p=b.H(a)
if(p==null)return null
for(t=p.gP(),s=a.length,r=1;t<s;++t){if(!(t>=0))return A.b(a,t)
q=a[t]
if(q==="{")++r
if(q==="}"){--r
q=r===0}else q=!1
if(q){s=p.b
s=s.index+s[0].length
return new A.D(s,B.a.p(a,s,t))}}return new A.D(p.gP(),B.a.R(a,p.gP()))},
hW(a){var t,s,r,q,p,o,n,m,l="ios/Runner/Info.plist"
u.f.a(a)
t=a.d.$1(l)
if(t==null)return B.n
s=A.eI(t)
r=A.l([],u.Y)
for(t=B.R.gaA(),q=t.$ti,t=new A.aq(t.a(),q.h("aq<1>")),q=q.c;t.j();){p=t.b
if(p==null)p=q.a(p)
o=a.gW()
n=p.a
if(!o.a.v(0,n))continue
for(p=J.ab(p.b),n+=" is used but ";p.j();){o=p.gm()
if(!B.a.v(s,"<key>"+o+"</key>"))B.b.l(r,new A.f("IOS001",B.e,n+o+" is missing","App Store Connect rejects builds with a missing purpose string, and iOS terminates the app if the permission is requested without one.","Add "+o+" to Info.plist with a sentence explaining why the app needs this access.",l,null))}}m=A.i("<key>NSAllowsArbitraryLoads</key>\\s*<true\\s*/>",!0).H(s)
if(m!=null)B.b.l(r,new A.f("IOS002",B.d,"App Transport Security is disabled","All traffic may go out unencrypted and App Review asks for a justification.","Remove NSAllowsArbitraryLoads or replace it with per-domain exceptions.",l,B.a.q("\n",B.a.p(s,0,m.b.index)).gi(0)+1))
return r},
cU:function cU(){},
d_:function d_(a,b){this.a=a
this.b=b},
cZ:function cZ(){},
hY(a){var t,s,r,q,p,o,n,m=null,l={}
u.f.a(a)
t=A.l([],u.Y)
s=a.gW().a
r=a.gad()
q=new A.b1(r,A.j(r).h("b1<2>")).aE(0,"\n")
if(s.v(0,"firebase_auth")||s.v(0,"supabase_flutter")||s.v(0,"firebase_ui_auth")){p=A.i("createUserWithEmailAndPassword|\\.signUp\\(|signInWithCredential|signInWithOAuth|signInWithIdToken|RegisterScreen|SignInScreen",!0)
o=p.b.test(q)
p=A.i("delete_?(?:my_?)?(?:account|user)|(?:currentUser|user)[!?]?\\s*\\.delete\\(|deleteUser\\(|DeleteAccountButton|ProfileScreen\\(",!1)
n=p.b.test(q)
if(o&&!n)B.b.l(t,new A.f("REL001",B.d,"Sign-up exists but no account deletion was found","Apple (guideline 5.1.1(v)) and Google Play both require users to be able to delete their account.",'Add an in-app "Delete account" action that removes the auth user and their data, plus a web deletion link for the Play listing.',m,m))}if(!B.b.N(a.b,new A.d1()))B.b.l(t,new A.f("QA001",B.h,"The app has no tests","Each change, especially an AI-generated one, can break things nobody notices until users do.","Start with tests for sign-in, payments and whatever loses data when it breaks.",m,m))
l.a=0
l.b=l.c=null
r.D(0,new A.d2(l))
r=l.a
if(r>0)B.b.l(t,new A.f("QA002",B.Z,""+r+" print() call(s) left in lib/","print() still writes to device logs in release builds and can leak tokens or personal data.","Use debugPrint behind kDebugMode or a logger that is silent in release.",l.c,l.b))
return t},
d1:function d1(){},
d2:function d2(a){this.a=a},
hD(a){var t,s,r
try{s=u.L.a(B.t.V(B.r.bf(a)))
t=B.a2.V(s)
s=J.bx(u.G.a(B.f.az(t,null)).u(0,"role"),"service_role")
return s}catch(r){return!1}},
hT(a){var t,s,r,q,p,o,n,m,l,k=A.dr(u.N)
for(t=a.gW().b,s=t.length,r=a.c,q=u.Q,p=a.b,o=A.A(p),n=o.h("u(1)"),o=o.h("Z<1>"),m=0;m<t.length;t.length===s||(0,A.bw)(t),++m){l=t[m]
if(B.a.F(l,"/"))k.M(0,new A.Z(p,n.a(q.a(new A.cY(l))),o))
else if(r.$1(l))k.l(0,l)}return k},
hZ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.f.a(a)
t=A.l([],u.Y)
s=A.hT(a)
r=A.i("\\.(json|ya?ml|txt|env|properties|xml|pem|key|cfg|ini|toml)$|(^|/)\\.env[\\w.\\-]*$",!0)
q=a.gad()
p=u.N
p=A.fy(p,p)
p.M(0,q)
for(q=A.j(s),o=q.h("u(1)").a(r.gba()),n=s.gn(0),o=new A.C(n,o,q.h("C<1>")),m=a.d;o.j();){l=n.gm()
k=m.$1(l)
if(k!=null)p.G(0,l,k)}p.D(0,new A.d3(t))
for(q=A.ej(s,s.r,q.c),p=q.$ti.c;q.j();){o=q.d
if(o==null)o=p.a(o)
n=A.i("(^|/)\\.env[\\w.\\-]*$|\\.env$",!0)
if(n.b.test(o)&&!B.a.F(o,".example"))B.b.l(t,new A.f("SEC002",B.d,"Environment file is bundled as an app asset","Every value in it is readable by anyone who downloads the app. Loading it with flutter_dotenv does not hide it.","Keep only public values in this file. Move secrets to a backend and rotate any that already shipped.",o,null))}j=new A.b6(A.l([m.$1(".gitignore"),m.$1("android/.gitignore")],u.o),u.t).aE(0,"\n")
for(q=a.b,p=A.A(q),o=p.h("u(1)").a(u.Q.a(new A.d4())),q=B.b.gn(q),p=new A.C(q,o,p.h("C<1>")),o=u.s,n=u.k,m=u.e;p.j();){l=q.gm()
i=B.b.gaF(l.split("/"))
if(i==="debug.keystore")continue
h=B.b.gaF(i.split("."))
if(!new A.b3(A.l(j.split("\n"),o),n.a(new A.d5()),m).N(0,new A.d6(i,l,h)))B.b.l(t,new A.f("SEC009",B.d,"Signing material is not covered by .gitignore","If it reaches a repository, others can sign builds as you.","Add "+i+" to .gitignore, remove it from git history if it was committed, and keep an offline backup.",l,null))}return t},
cY:function cY(a){this.a=a},
d3:function d3(a){this.a=a},
d7:function d7(a,b,c){this.a=a
this.b=b
this.c=c},
d4:function d4(){},
d5:function d5(){},
d6:function d6(a,b,c){this.a=a
this.b=b
this.c=c},
iq(a){var t,s,r,q=A.l([],u.Y)
for(t=0;t<6;++t)B.b.M(q,B.P[t].$1(a))
s=u.r
r=A.ds(new A.Z(q,u.v.a(new A.dh(B.X)),s),s.h("c.E"))
B.b.ah(r,new A.di())
return r},
dh:function dh(a){this.a=a},
di:function di(){},
hK(a){var t,s,r,q,p,o,n,m,l,k,j=null
try{t=u.W.a(B.f.az(a,j))
o=u.N
s=A.fG(A.n(J.ce(t,"name")),J.fg(u.j.a(J.ce(t,"paths")),o),u.G.a(J.ce(t,"contents")).ac(0,o,o))
if(!s.gW().a.v(0,"flutter")){r=B.f.ae(A.cr(["error","This is not a Flutter app: pubspec.yaml has no flutter dependency."],o,o),j)
return r}r=A.l([],u.d)
for(n=A.iq(s),m=n.length,l=0;l<n.length;n.length===m||(0,A.bw)(n),++l){q=n[l]
J.fe(r,q.aI())}r=B.f.ae(A.cr(["findings",r],o,u.J),j)
return r}catch(k){r=A.dO(k)
if(r instanceof A.bW){p=r
r=u.N
return B.f.ae(A.cr(["error",p.a],r,r),j)}else throw k}},
ij(){var t,s=new A.df()
if(typeof s=="function")A.aJ(A.dl("Attempting to rewrap a JS function."))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.hh,s)
t[$.dP()]=s
v.G.shipproofScan=t},
df:function df(){},
iy(a){throw A.x(A.e4(a),new Error())},
eV(){throw A.x(A.e4(""),new Error())},
hh(a,b,c){u._.a(a)
if(A.bv(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.dp.prototype={}
J.bH.prototype={
S(a,b){return a===b},
gA(a){return A.bU(a)},
k(a){return"Instance of '"+A.bV(a)+"'"},
gL(a){return A.as(A.dD(this))}}
J.bJ.prototype={
k(a){return String(a)},
gA(a){return a?519018:218159},
gL(a){return A.as(u.y)},
$iE:1,
$iu:1}
J.aS.prototype={
S(a,b){return null==b},
k(a){return"null"},
gA(a){return 0},
$iE:1}
J.aV.prototype={$iK:1}
J.a5.prototype={
gA(a){return 0},
k(a){return String(a)}}
J.bT.prototype={}
J.al.prototype={}
J.a4.prototype={
k(a){var t=a[$.dP()]
if(t==null)return this.aM(a)
return"JavaScript function for "+J.a0(t)},
$iaf:1}
J.aT.prototype={
gA(a){return 0},
k(a){return String(a)}}
J.aW.prototype={
gA(a){return 0},
k(a){return String(a)}}
J.q.prototype={
a_(a,b){return new A.U(a,A.A(a).h("@<1>").B(b).h("U<1,2>"))},
l(a,b){A.A(a).c.a(b)
a.$flags&1&&A.aK(a,29)
a.push(b)},
M(a,b){var t
A.A(a).h("c<1>").a(b)
a.$flags&1&&A.aK(a,"addAll",2)
if(Array.isArray(b)){this.aP(a,b)
return}for(t=J.ab(b);t.j();)a.push(t.gm())},
aP(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.d(A.O(a))
for(s=0;s<t;++s)a.push(b[s])},
C(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gaB(a){if(a.length>0)return a[0]
throw A.d(A.dm())},
gaF(a){var t=a.length
if(t>0)return a[t-1]
throw A.d(A.dm())},
N(a,b){var t,s
A.A(a).h("u(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.d(A.O(a))}return!1},
ah(a,b){var t,s,r,q,p,o=A.A(a)
o.h("e(1,1)?").a(b)
a.$flags&2&&A.aK(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.hu()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.bo()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.i_(b,2))
if(q>0)this.aY(a,q)},
aL(a){return this.ah(a,null)},
aY(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
gt(a){return a.length===0},
gI(a){return a.length!==0},
k(a){return A.dn(a,"[","]")},
gn(a){return new J.T(a,a.length,A.A(a).h("T<1>"))},
gA(a){return A.bU(a)},
gi(a){return a.length},
u(a,b){if(!(b>=0&&b<a.length))throw A.d(A.d8(a,b))
return a[b]},
G(a,b,c){A.A(a).c.a(c)
a.$flags&2&&A.aK(a)
if(!(b>=0&&b<a.length))throw A.d(A.d8(a,b))
a[b]=c},
$ih:1,
$ic:1,
$it:1}
J.bI.prototype={
bk(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bV(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.cl.prototype={}
J.T.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.bw(r)
throw A.d(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$ip:1}
J.az.prototype={
a0(a,b){var t
A.ey(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gag(b)
if(this.gag(a)===t)return 0
if(this.gag(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gag(a){return a===0?1/a<0:a<0},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gA(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
a3(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
b1(a,b){return(a|0)===a?a/b|0:this.b2(a,b)},
b2(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.eg("Result of truncating division is "+A.m(t)+": "+A.m(a)+" ~/ "+b))},
Z(a,b){var t
if(a>0)t=this.b_(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
b_(a,b){return b>31?0:a>>>b},
gL(a){return A.as(u.H)},
$ia2:1,
$iJ:1}
J.aR.prototype={
gL(a){return A.as(u.S)},
$iE:1,
$ie:1}
J.bK.prototype={
gL(a){return A.as(u.i)},
$iE:1}
J.a3.prototype={
ab(a,b,c){var t=b.length
if(c>t)throw A.d(A.Q(c,0,t,null,null))
return new A.cc(b,a,c)},
q(a,b){return this.ab(a,b,0)},
F(a,b){var t=b.length,s=a.length
if(t>s)return!1
return b===this.R(a,s-t)},
aH(a,b,c,d){var t=A.bY(b,c,a.length)
return A.eU(a,b,t,d)},
U(a,b,c){var t
if(c<0||c>a.length)throw A.d(A.Q(c,0,a.length,null,null))
t=c+b.length
if(t>a.length)return!1
return b===a.substring(c,t)},
E(a,b){return this.U(a,b,0)},
p(a,b,c){return a.substring(b,A.bY(b,c,a.length))},
R(a,b){return this.p(a,b,null)},
X(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.b(q,0)
if(q.charCodeAt(0)===133){t=J.e0(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.b(q,s)
r=q.charCodeAt(s)===133?J.e1(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
bi(a){var t=a.trimStart(),s=t.length
if(s===0)return t
if(0>=s)return A.b(t,0)
if(t.charCodeAt(0)!==133)return t
return t.substring(J.e0(t,1))},
bj(a){var t,s=a.trimEnd(),r=s.length
if(r===0)return s
t=r-1
if(!(t>=0))return A.b(s,t)
if(s.charCodeAt(t)!==133)return s
return s.substring(0,J.e1(s,t))},
T(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.d(B.B)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
bc(a,b,c){var t
if(c<0||c>a.length)throw A.d(A.Q(c,0,a.length,null,null))
t=a.indexOf(b,c)
return t},
v(a,b){return A.is(a,b,0)},
a0(a,b){var t
A.n(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
k(a){return a},
gA(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gL(a){return A.as(u.N)},
gi(a){return a.length},
$iE:1,
$ia2:1,
$ibS:1,
$ia:1}
A.a8.prototype={
gn(a){return new A.aL(J.ab(this.gO()),A.j(this).h("aL<1,2>"))},
gi(a){return J.a_(this.gO())},
gt(a){return J.dR(this.gO())},
gI(a){return J.fi(this.gO())},
C(a,b){return A.j(this).y[1].a(J.cf(this.gO(),b))},
k(a){return J.a0(this.gO())}}
A.aL.prototype={
j(){return this.a.j()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$ip:1}
A.ad.prototype={
gO(){return this.a}}
A.bj.prototype={$ih:1}
A.bi.prototype={
u(a,b){return this.$ti.y[1].a(J.ce(this.a,b))},
$ih:1,
$it:1}
A.U.prototype={
a_(a,b){return new A.U(this.a,this.$ti.h("@<1>").B(b).h("U<1,2>"))},
gO(){return this.a}}
A.ae.prototype={
ac(a,b,c){return new A.ae(this.a,this.$ti.h("@<1,2>").B(b).B(c).h("ae<1,2,3,4>"))},
u(a,b){return this.$ti.h("4?").a(this.a.u(0,b))},
D(a,b){this.a.D(0,new A.ci(this,this.$ti.h("~(3,4)").a(b)))},
gJ(){var t=this.$ti
return A.dX(this.a.gJ(),t.c,t.y[2])},
gi(a){var t=this.a
return t.gi(t)},
gt(a){var t=this.a
return t.gt(t)}}
A.ci.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.bO.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.cx.prototype={}
A.h.prototype={}
A.z.prototype={
gn(a){var t=this
return new A.ah(t,t.gi(t),A.j(t).h("ah<z.E>"))},
gt(a){return this.gi(this)===0},
N(a,b){var t,s,r=this
A.j(r).h("u(z.E)").a(b)
t=r.gi(r)
for(s=0;s<t;++s){if(b.$1(r.C(0,s)))return!0
if(t!==r.gi(r))throw A.d(A.O(r))}return!1}}
A.bf.prototype={
aN(a,b,c,d){var t,s=this.b
A.bX(s,"start")
t=this.c
if(t!=null){A.bX(t,"end")
if(s>t)throw A.d(A.Q(s,0,t,"start",null))}},
gaT(){var t=J.a_(this.a),s=this.c
if(s==null||s>t)return t
return s},
gb0(){var t=J.a_(this.a),s=this.b
if(s>t)return t
return s},
gi(a){var t,s=J.a_(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
C(a,b){var t=this,s=t.gb0()+b
if(b<0||s>=t.gaT())throw A.d(A.ck(b,t.gi(0),t,"index"))
return J.cf(t.a,s)}}
A.ah.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=J.aH(r),p=q.gi(r)
if(s.b!==p)throw A.d(A.O(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.C(r,t);++s.c
return!0},
$ip:1}
A.ai.prototype={
gn(a){return new A.b2(J.ab(this.a),this.b,A.j(this).h("b2<1,2>"))},
gi(a){return J.a_(this.a)},
gt(a){return J.dR(this.a)},
C(a,b){return this.b.$1(J.cf(this.a,b))}}
A.aQ.prototype={$ih:1}
A.b2.prototype={
j(){var t=this,s=t.b
if(s.j()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$ip:1}
A.b3.prototype={
gi(a){return J.a_(this.a)},
C(a,b){return this.b.$1(J.cf(this.a,b))}}
A.Z.prototype={
gn(a){return new A.C(J.ab(this.a),this.b,this.$ti.h("C<1>"))}}
A.C.prototype={
j(){var t,s
for(t=this.a,s=this.b;t.j();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$ip:1}
A.b6.prototype={
gao(){var t,s,r
for(t=this.a,s=0;s<2;++s){r=t[s]
if(r!=null)return r}return null},
gt(a){return this.gao()==null},
gI(a){return this.gao()!=null},
gn(a){var t=this.a
return new A.b7(new J.T(t,2,A.A(t).h("T<1>")),this.$ti.h("b7<1>"))}}
A.b7.prototype={
j(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gm(){var t=this.b
return t==null?A.aJ(A.dm()):t},
$ip:1}
A.ay.prototype={}
A.bb.prototype={
gi(a){return J.a_(this.a)},
C(a,b){var t=this.a,s=J.aH(t)
return s.C(t,s.gi(t)-1-b)}}
A.bu.prototype={}
A.D.prototype={$r:"+(1,2)",$s:1}
A.aN.prototype={
ac(a,b,c){var t=A.j(this)
return A.e7(this,t.c,t.y[1],b,c)},
gt(a){return this.gi(this)===0},
k(a){return A.dt(this)},
gaA(){return new A.aD(this.b9(),A.j(this).h("aD<L<1,2>>"))},
b9(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gaA(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gJ(),p=p.gn(p),o=A.j(t),n=o.y[1],o=o.h("L<1,2>")
case 2:if(!p.j()){s=3
break}m=p.gm()
l=t.u(0,m)
s=4
return a.b=new A.L(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$iH:1}
A.aP.prototype={
gi(a){return this.b.length},
gaq(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
b4(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
u(a,b){if(!this.b4(b))return null
return this.b[this.a[b]]},
D(a,b){var t,s,r,q
this.$ti.h("~(1,2)").a(b)
t=this.gaq()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gJ(){return new A.bk(this.gaq(),this.$ti.h("bk<1>"))}}
A.bk.prototype={
gi(a){return this.a.length},
gt(a){return 0===this.a.length},
gI(a){return 0!==this.a.length},
gn(a){var t=this.a
return new A.am(t,t.length,this.$ti.h("am<1>"))}}
A.am.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$ip:1}
A.aO.prototype={
l(a,b){A.j(this).c.a(b)
A.fr()}}
A.V.prototype={
gi(a){return this.b},
gt(a){return this.b===0},
gI(a){return this.b!==0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.am(t,t.length,s.$ti.h("am<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bc.prototype={}
A.cy.prototype={
K(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.b9.prototype={
k(a){return"Null check operator used on a null value"}}
A.bL.prototype={
k(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.c5.prototype={
k(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.ct.prototype={
k(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.a1.prototype={
k(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eW(s==null?"unknown":s)+"'"},
$iaf:1,
gbn(){return this},
$C:"$1",
$R:1,
$D:null}
A.bB.prototype={$C:"$0",$R:0}
A.bC.prototype={$C:"$2",$R:2}
A.c3.prototype={}
A.c0.prototype={
k(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eW(t)+"'"}}
A.ax.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ax))return!1
return this.$_target===b.$_target&&this.a===b.a},
gA(a){return(A.eQ(this.a)^A.bU(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bV(this.a)+"'")}}
A.bZ.prototype={
k(a){return"RuntimeError: "+this.a}}
A.W.prototype={
gi(a){return this.a},
gt(a){return this.a===0},
gJ(){return new A.ag(this,A.j(this).h("ag<1>"))},
M(a,b){A.j(this).h("H<1,2>").a(b).D(0,new A.cm(this))},
u(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.bd(b)},
bd(a){var t,s,r=this.d
if(r==null)return null
t=r[this.aC(a)]
s=this.aD(t,a)
if(s<0)return null
return t[s].b},
G(a,b,c){var t,s,r=this,q=A.j(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.aj(t==null?r.b=r.a9():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.aj(s==null?r.c=r.a9():s,b,c)}else r.be(b,c)},
be(a,b){var t,s,r,q,p=this,o=A.j(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.a9()
s=p.aC(a)
r=t[s]
if(r==null)t[s]=[p.aa(a,b)]
else{q=p.aD(r,a)
if(q>=0)r[q].b=b
else r.push(p.aa(a,b))}},
bg(a,b){var t=this.aX(this.b,b)
return t},
D(a,b){var t,s,r=this
A.j(r).h("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.O(r))
t=t.c}},
aj(a,b,c){var t,s=A.j(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aa(b,c)
else t.b=c},
aX(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.b3(t)
delete a[b]
return t.b},
ar(){this.r=this.r+1&1073741823},
aa(a,b){var t=this,s=A.j(t),r=new A.cq(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.ar()
return r},
b3(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.ar()},
aC(a){return J.S(a)&1073741823},
aD(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bx(a[s].a,b))return s
return-1},
k(a){return A.dt(this)},
a9(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ie5:1}
A.cm.prototype={
$2(a,b){var t=this.a,s=A.j(t)
t.G(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.j(this.a).h("~(1,2)")}}
A.cq.prototype={}
A.ag.prototype={
gi(a){return this.a.a},
gt(a){return this.a.a===0},
gn(a){var t=this.a
return new A.b_(t,t.r,t.e,this.$ti.h("b_<1>"))}}
A.b_.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.O(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$ip:1}
A.b1.prototype={
gi(a){return this.a.a},
gt(a){return this.a.a===0},
gn(a){var t=this.a
return new A.b0(t,t.r,t.e,this.$ti.h("b0<1>"))}}
A.b0.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.O(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$ip:1}
A.aY.prototype={
gi(a){return this.a.a},
gt(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aZ(t,t.r,t.e,this.$ti.h("aZ<1,2>"))}}
A.aZ.prototype={
gm(){var t=this.d
t.toString
return t},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.O(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.L(t.a,t.b,s.$ti.h("L<1,2>"))
s.c=t.c
return!0}},
$ip:1}
A.db.prototype={
$1(a){return this.a(a)},
$S:5}
A.dc.prototype={
$2(a,b){return this.a(a,b)},
$S:8}
A.dd.prototype={
$1(a){return this.a(A.n(a))},
$S:9}
A.ap.prototype={
k(a){return this.aw(!1)},
aw(a){var t,s,r,q,p,o=this.aV(),n=this.ap(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.b(n,r)
p=n[r]
m=a?m+A.ea(p):m+A.m(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
aV(){var t,s=this.$s
while($.cI.length<=s)B.b.l($.cI,null)
t=$.cI[s]
if(t==null){t=this.aQ()
B.b.G($.cI,s,t)}return t},
aQ(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.l(new Array(m),u.I)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.b.G(l,r,s[t])}}l=A.fB(l,!1,u.K)
l.$flags=3
return l}}
A.aC.prototype={
ap(){return[this.a,this.b]},
S(a,b){if(b==null)return!1
return b instanceof A.aC&&this.$s===b.$s&&J.bx(this.a,b.a)&&J.bx(this.b,b.b)},
gA(a){return A.fD(this.$s,this.a,this.b,B.i)}}
A.aA.prototype={
k(a){return"RegExp/"+this.a+"/"+this.b.flags},
gau(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.e2(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
H(a){var t=this.b.exec(a)
if(t==null)return null
return new A.bl(t)},
bb(a){A.n(a)
return this.b.test(a)},
ab(a,b,c){var t=b.length
if(c>t)throw A.d(A.Q(c,0,t,null,null))
return new A.c6(this,b,c)},
q(a,b){return this.ab(0,b,0)},
am(a,b){var t,s=this.gau()
if(s==null)s=A.dB(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.bl(t)},
$ibS:1,
$idu:1}
A.bl.prototype={
gai(){return this.b.index},
gP(){var t=this.b
return t.index+t[0].length},
u(a,b){var t=this.b
if(!(b<t.length))return A.b(t,b)
return t[b]},
$iP:1,
$iak:1}
A.c6.prototype={
gn(a){return new A.N(this.a,this.b,this.c)}}
A.N.prototype={
gm(){var t=this.d
return t==null?u.F.a(t):t},
j(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.am(m,t)
if(q!=null){n.d=q
p=q.gP()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.b(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.b(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$ip:1}
A.c2.prototype={
gP(){return this.a+this.c.length},
u(a,b){if(b!==0)A.aJ(A.eb(b,null))
return this.c},
$iP:1,
gai(){return this.a}}
A.cc.prototype={
gn(a){return new A.cd(this.a,this.b,this.c)}}
A.cd.prototype={
j(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.c2(t,p)
r.c=s===r.c?s+1:s
return!0},
gm(){var t=this.d
t.toString
return t},
$ip:1}
A.b5.prototype={}
A.aB.prototype={
gi(a){return a.length},
$iaU:1}
A.b4.prototype={$ih:1,$ic:1,$it:1}
A.bP.prototype={
gL(a){return B.a_},
u(a,b){A.eB(b,a,a.length)
return a[b]},
$iE:1}
A.bQ.prototype={
gL(a){return B.a1},
gi(a){return a.length},
u(a,b){A.eB(b,a,a.length)
return a[b]},
$iE:1,
$idx:1}
A.bm.prototype={}
A.bn.prototype={}
A.M.prototype={
h(a){return A.bt(v.typeUniverse,this,a)},
B(a){return A.eu(v.typeUniverse,this,a)}}
A.c8.prototype={}
A.cJ.prototype={
k(a){return A.F(this.a,null)}}
A.c7.prototype={
k(a){return this.a}}
A.bp.prototype={}
A.aq.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
aZ(a,b){var t,s,r
a=A.bv(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
j(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.j()){p.b=t.gm()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.aZ(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.ep
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.ep
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.d(A.fJ("sync*"))}return!1},
bp(a){var t,s,r=this
if(a instanceof A.aD){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.b.l(s,r.a)
r.a=t
return 2}else{r.d=J.ab(a)
return 2}},
$ip:1}
A.aD.prototype={
gn(a){return new A.aq(this.a(),this.$ti.h("aq<1>"))}}
A.c1.prototype={}
A.a9.prototype={
gn(a){var t=this,s=new A.an(t,t.r,A.j(t).h("an<1>"))
s.c=t.e
return s},
gi(a){return this.a},
gt(a){return this.a===0},
gI(a){return this.a!==0},
v(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.g.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.g.a(s[b])!=null}else return this.aR(b)},
aR(a){var t=this.d
if(t==null)return!1
return this.an(t[this.al(a)],a)>=0},
l(a,b){var t,s,r=this
A.j(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.ak(t==null?r.b=A.dy():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.ak(s==null?r.c=A.dy():s,b)}else return r.aO(b)},
aO(a){var t,s,r,q=this
A.j(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.dy()
s=q.al(a)
r=t[s]
if(r==null)t[s]=[q.a5(a)]
else{if(q.an(r,a)>=0)return!1
r.push(q.a5(a))}return!0},
ak(a,b){A.j(this).c.a(b)
if(u.g.a(a[b])!=null)return!1
a[b]=this.a5(b)
return!0},
a5(a){var t=this,s=new A.cb(A.j(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
al(a){return J.S(a)&1073741823},
an(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bx(a[s].a,b))return s
return-1}}
A.cb.prototype={}
A.an.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.d(A.O(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.h("1?").a(s.a)
t.c=s.b
return!0}},
$ip:1}
A.B.prototype={
gn(a){return new A.ah(a,this.gi(a),A.au(a).h("ah<B.E>"))},
C(a,b){return this.u(a,b)},
gt(a){return this.gi(a)===0},
gI(a){return!this.gt(a)},
bh(a){var t,s=A.fz(A.au(a).h("B.E"))
for(t=0;t<this.gi(a);++t)s.l(0,this.u(a,t))
return s},
a_(a,b){return new A.U(a,A.au(a).h("@<B.E>").B(b).h("U<1,2>"))},
k(a){return A.dn(a,"[","]")}}
A.w.prototype={
ac(a,b,c){var t=A.j(this)
return A.e7(this,t.h("w.K"),t.h("w.V"),b,c)},
D(a,b){var t,s,r,q=A.j(this)
q.h("~(w.K,w.V)").a(b)
for(t=this.gJ(),t=t.gn(t),q=q.h("w.V");t.j();){s=t.gm()
r=this.u(0,s)
b.$2(s,r==null?q.a(r):r)}},
gi(a){var t=this.gJ()
return t.gi(t)},
gt(a){var t=this.gJ()
return t.gt(t)},
k(a){return A.dt(this)},
$iH:1}
A.cs.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.m(a)
s.a=(s.a+=t)+": "
t=A.m(b)
s.a+=t},
$S:6}
A.a6.prototype={
gt(a){return this.gi(this)===0},
gI(a){return this.gi(this)!==0},
M(a,b){var t
A.j(this).h("c<1>").a(b)
for(t=b.gn(b);t.j();)this.l(0,t.gm())},
k(a){return A.dn(this,"{","}")},
N(a,b){var t
A.j(this).h("u(1)").a(b)
for(t=this.gn(this);t.j();)if(b.$1(t.gm()))return!0
return!1},
C(a,b){var t,s
A.bX(b,"index")
t=this.gn(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.d(A.ck(b,b-s,this,"index"))},
$ih:1,
$ic:1,
$ic_:1}
A.bo.prototype={}
A.c9.prototype={
u(a,b){var t,s=this.b
if(s==null)return this.c.u(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aW(b):t}},
gi(a){return this.b==null?this.c.a:this.Y().length},
gt(a){return this.gi(0)===0},
gJ(){if(this.b==null){var t=this.c
return new A.ag(t,A.j(t).h("ag<1>"))}return new A.ca(this)},
D(a,b){var t,s,r,q,p=this
u.cQ.a(b)
if(p.b==null)return p.c.D(0,b)
t=p.Y()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.cP(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.d(A.O(p))}},
Y(){var t=u.D.a(this.c)
if(t==null)t=this.c=A.l(Object.keys(this.a),u.s)
return t},
aW(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.cP(this.a[a])
return this.b[a]=t}}
A.ca.prototype={
gi(a){return this.a.gi(0)},
C(a,b){var t=this.a
if(t.b==null)t=t.gJ().C(0,b)
else{t=t.Y()
if(!(b>=0&&b<t.length))return A.b(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gJ()
t=t.gn(t)}else{t=t.Y()
t=new J.T(t,t.length,A.A(t).h("T<1>"))}return t}}
A.cN.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:true})
return t}catch(s){}return null},
$S:7}
A.cM.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:false})
return t}catch(s){}return null},
$S:7}
A.bA.prototype={
bf(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",b="Invalid base64 encoding length ",a=a2.length,a0=A.bY(0,null,a),a1=$.dQ()
for(t=a1.length,s=null,r=0,q=-1,p=-1,o=0,n=0;n<a0;n=m){m=n+1
if(!(n<a))return A.b(a2,n)
l=a2.charCodeAt(n)
if(l===37){k=m+2
if(k<=a0){if(!(m<a))return A.b(a2,m)
j=A.eP(a2.charCodeAt(m))
i=m+1
if(!(i<a))return A.b(a2,i)
h=A.eP(a2.charCodeAt(i))
g=j*16+h-(h&256)
if(g===37)g=-1
m=k}else g=-1}else g=l
if(0<=g&&g<=127){if(!(g>=0&&g<t))return A.b(a1,g)
f=a1[g]
if(f>=0){if(!(f<64))return A.b(c,f)
g=c.charCodeAt(f)
if(g===l)continue
l=g}else{if(f===-1){if(q<0){i=s==null?null:s.a.length
if(i==null)i=0
q=i+(n-r)
p=n}++o
if(l===61)continue}l=g}if(f!==-2){if(s==null){s=new A.X("")
i=s}else i=s
i.a+=B.a.p(a2,r,n)
e=A.r(l)
i.a+=e
r=m
continue}}throw A.d(A.y("Invalid base64 data",a2,n))}if(s!=null){a=B.a.p(a2,r,a0)
a=s.a+=a
t=a.length
if(q>=0)A.dS(a2,p,a0,q,o,t)
else{d=B.c.a3(t-1,4)+1
if(d===1)throw A.d(A.y(b,a2,a0))
while(d<4){a+="="
s.a=a;++d}}a=s.a
return B.a.aH(a2,0,a0,a.charCodeAt(0)==0?a:a)}if(q>=0)A.dS(a2,p,a0,q,o,a0)
else{d=B.c.a3(a0,4)
if(d===1)throw A.d(A.y(b,a2,a0))
if(d>1)a2=B.a.aH(a2,a0,a0,d===2?"==":"=")}return a2}}
A.ch.prototype={}
A.cg.prototype={
V(a){var t,s,r,q=A.bY(0,null,a.length)
if(0===q)return new Uint8Array(0)
t=new A.cB()
s=t.b5(a,0,q)
s.toString
r=t.a
if(r<-1)A.aJ(A.y("Missing padding character",a,q))
if(r>0)A.aJ(A.y("Invalid length, must be multiple of four",a,q))
t.a=-1
return s}}
A.cB.prototype={
b5(a,b,c){var t,s=this,r=s.a
if(r<0){s.a=A.eh(a,b,c,r)
return null}if(b===c)return new Uint8Array(0)
t=A.fN(a,b,c,r)
s.a=A.fP(a,b,c,t,0,s.a)
return t}}
A.aM.prototype={}
A.bE.prototype={}
A.aX.prototype={
k(a){var t=A.bF(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.bN.prototype={
k(a){return"Cyclic error in JSON stringify"}}
A.bM.prototype={
az(a,b){var t=A.hI(a,this.gb7().a)
return t},
ae(a,b){var t=A.fR(a,this.gb8().b,null)
return t},
gb8(){return B.H},
gb7(){return B.G}}
A.co.prototype={}
A.cn.prototype={}
A.cG.prototype={
aK(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.a.p(a,s,r)
s=r+1
p=A.r(92)
t.a+=p
p=A.r(117)
t.a+=p
p=A.r(100)
t.a+=p
p=q>>>8&15
p=A.r(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.r(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.r(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.a.p(a,s,r)
s=r+1
p=A.r(92)
t.a+=p
switch(q){case 8:p=A.r(98)
t.a+=p
break
case 9:p=A.r(116)
t.a+=p
break
case 10:p=A.r(110)
t.a+=p
break
case 12:p=A.r(102)
t.a+=p
break
case 13:p=A.r(114)
t.a+=p
break
default:p=A.r(117)
t.a+=p
p=A.r(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.r(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.r(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.a.p(a,s,r)
s=r+1
p=A.r(92)
t.a+=p
p=A.r(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.a.p(a,s,n)},
a4(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.d(new A.bN(a,null))}B.b.l(t,a)},
a2(a){var t,s,r,q,p=this
if(p.aJ(a))return
p.a4(a)
try{t=p.b.$1(a)
if(!p.aJ(t)){r=A.e3(a,null,p.gav())
throw A.d(r)}r=p.a
if(0>=r.length)return A.b(r,-1)
r.pop()}catch(q){s=A.dO(q)
r=A.e3(a,s,p.gav())
throw A.d(r)}},
aJ(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.D.k(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.aK(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.a4(a)
r.bl(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return!0}else if(u.G.b(a)){r.a4(a)
s=r.bm(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return s}else return!1},
bl(a){var t,s,r=this.c
r.a+="["
t=J.aH(a)
if(t.gI(a)){this.a2(t.u(a,0))
for(s=1;s<t.gi(a);++s){r.a+=","
this.a2(t.u(a,s))}}r.a+="]"},
bm(a){var t,s,r,q,p,o,n=this,m={}
if(a.gt(a)){n.c.a+="{}"
return!0}t=a.gi(a)*2
s=A.fA(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.D(0,new A.cH(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.aK(A.n(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.b(s,o)
n.a2(s[o])}q.a+="}"
return!0}}
A.cH.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.b.G(t,s.a++,a)
B.b.G(t,s.a++,b)},
$S:6}
A.cF.prototype={
gav(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.cp.prototype={
V(a){var t,s,r,q,p=A.l([],u.s),o=a.length
for(t=0,s=0,r=0;r<o;++r,s=q){q=a.charCodeAt(r)
if(q!==13){if(q!==10)continue
if(s===13){t=r+1
continue}}B.b.l(p,B.a.p(a,t,r))
t=r+1}if(t<o)B.b.l(p,B.a.p(a,t,o))
return p}}
A.cA.prototype={
V(a){return new A.cL(this.a).aS(u.L.a(a),0,null,!0)}}
A.cL.prototype={
aS(a,b,c,d){var t,s,r,q,p,o,n,m=this
u.L.a(a)
t=A.bY(b,c,a.length)
if(b===t)return""
if(a instanceof Uint8Array){s=a
r=s
q=0}else{r=A.h7(a,b,t)
t-=b
q=b
b=0}if(t-b>=15){p=m.a
o=A.h6(p,r,b,t)
if(o!=null){if(!p)return o
if(o.indexOf("\ufffd")<0)return o}}o=m.a6(r,b,t,!0)
p=m.b
if((p&1)!==0){n=A.h8(p)
m.b=0
throw A.d(A.y(n,a,q+m.c))}return o},
a6(a,b,c,d){var t,s,r=this
if(c-b>1000){t=B.c.b1(b+c,2)
s=r.a6(a,b,t,!1)
if((r.b&1)!==0)return s
return s+r.a6(a,t,c,d)}return r.b6(a,b,c,d)},
b6(a,b,c,a0){var t,s,r,q,p,o,n,m,l=this,k="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",j=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",i=65533,h=l.b,g=l.c,f=new A.X(""),e=b+1,d=a.length
if(!(b>=0&&b<d))return A.b(a,b)
t=a[b]
A:for(s=l.a;;){for(;;e=p){if(!(t>=0&&t<256))return A.b(k,t)
r=k.charCodeAt(t)&31
g=h<=32?t&61694>>>r:(t&63|g<<6)>>>0
q=h+r
if(!(q>=0&&q<144))return A.b(j,q)
h=j.charCodeAt(q)
if(h===0){q=A.r(g)
f.a+=q
if(e===c)break A
break}else if((h&1)!==0){if(s)switch(h){case 69:case 67:q=A.r(i)
f.a+=q
break
case 65:q=A.r(i)
f.a+=q;--e
break
default:q=A.r(i)
f.a=(f.a+=q)+q
break}else{l.b=h
l.c=e-1
return""}h=0}if(e===c)break A
p=e+1
if(!(e>=0&&e<d))return A.b(a,e)
t=a[e]}p=e+1
if(!(e>=0&&e<d))return A.b(a,e)
t=a[e]
if(t<128){for(;;){if(!(p<c)){o=c
break}n=p+1
if(!(p>=0&&p<d))return A.b(a,p)
t=a[p]
if(t>=128){o=n-1
p=n
break}p=n}if(o-e<20)for(m=e;m<o;++m){if(!(m<d))return A.b(a,m)
q=A.r(a[m])
f.a+=q}else{q=A.fL(a,e,o)
f.a+=q}if(o===c)break A
e=p}else e=p}if(a0&&h>32)if(s){d=A.r(i)
f.a+=d}else{l.b=77
l.c=c
return""}l.b=h
l.c=g
d=f.a
return d.charCodeAt(0)==0?d:d}}
A.cC.prototype={
k(a){return this.aU()}}
A.o.prototype={}
A.by.prototype={
k(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bF(t)
return"Assertion failed"}}
A.bg.prototype={}
A.ac.prototype={
ga8(){return"Invalid argument"+(!this.a?"(s)":"")},
ga7(){return""},
k(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.ga8()+r+p
if(!t.a)return o
return o+t.ga7()+": "+A.bF(t.gaf())},
gaf(){return this.b}}
A.ba.prototype={
gaf(){return A.ez(this.b)},
ga8(){return"RangeError"},
ga7(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.m(r):""
else if(r==null)t=": Not greater than or equal to "+A.m(s)
else if(r>s)t=": Not in inclusive range "+A.m(s)+".."+A.m(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.m(s)
return t}}
A.bG.prototype={
gaf(){return A.bv(this.b)},
ga8(){return"RangeError"},
ga7(){if(A.bv(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gi(a){return this.f}}
A.bh.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.c4.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.be.prototype={
k(a){return"Bad state: "+this.a}}
A.bD.prototype={
k(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bF(t)+"."}}
A.bR.prototype={
k(a){return"Out of Memory"},
$io:1}
A.bd.prototype={
k(a){return"Stack Overflow"},
$io:1}
A.cD.prototype={
k(a){return"Exception: "+this.a}}
A.cj.prototype={
k(a){var t,s,r,q,p,o,n,m,l,k,j,i=this.a,h=""!==i?"FormatException: "+i:"FormatException",g=this.c,f=this.b
if(typeof f=="string"){if(g!=null)t=g<0||g>f.length
else t=!1
if(t)g=null
if(g==null){if(f.length>78)f=B.a.p(f,0,75)+"..."
return h+"\n"+f}for(s=f.length,r=1,q=0,p=!1,o=0;o<g;++o){if(!(o<s))return A.b(f,o)
n=f.charCodeAt(o)
if(n===10){if(q!==o||!p)++r
q=o+1
p=!1}else if(n===13){++r
q=o+1
p=!0}}h=r>1?h+(" (at line "+r+", character "+(g-q+1)+")\n"):h+(" (at character "+(g+1)+")\n")
for(o=g;o<s;++o){if(!(o>=0))return A.b(f,o)
n=f.charCodeAt(o)
if(n===10||n===13){s=o
break}}m=""
if(s-q>78){l="..."
if(g-q<75){k=q+75
j=q}else{if(s-g<75){j=s-75
k=s
l=""}else{j=g-36
k=g+36}m="..."}}else{k=s
j=q
l=""}return h+m+B.a.p(f,j,k)+l+"\n"+B.a.T(" ",g-j+m.length)+"^\n"}else return g!=null?h+(" (at offset "+A.m(g)+")"):h}}
A.c.prototype={
a_(a,b){return A.dX(this,A.j(this).h("c.E"),b)},
aE(a,b){var t,s,r=this.gn(this)
if(!r.j())return""
t=J.a0(r.gm())
if(!r.j())return t
if(b.length===0){s=t
do s+=J.a0(r.gm())
while(r.j())}else{s=t
do s=s+b+J.a0(r.gm())
while(r.j())}return s.charCodeAt(0)==0?s:s},
gi(a){var t,s=this.gn(this)
for(t=0;s.j();)++t
return t},
gt(a){return!this.gn(this).j()},
gI(a){return!this.gt(this)},
C(a,b){var t,s
A.bX(b,"index")
t=this.gn(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.d(A.ck(b,b-s,this,"index"))},
k(a){return A.ft(this,"(",")")}}
A.L.prototype={
k(a){return"MapEntry("+A.m(this.a)+": "+A.m(this.b)+")"}}
A.b8.prototype={
gA(a){return A.k.prototype.gA.call(this,0)},
k(a){return"null"}}
A.k.prototype={$ik:1,
S(a,b){return this===b},
gA(a){return A.bU(this)},
k(a){return"Instance of '"+A.bV(this)+"'"},
gL(a){return A.i8(this)},
toString(){return this.k(this)}}
A.X.prototype={
gi(a){return this.a.length},
k(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ifK:1}
A.R.prototype={
aU(){return"Severity."+this.b}}
A.f.prototype={
gaG(){var t,s=this.f
if(s==null)s=""
else{t=this.r
s=t==null?s:s+":"+A.m(t)}return s},
aI(){var t=this
return A.cr(["id",t.a,"severity",t.b.b,"title",t.c,"why",t.d,"fix",t.e,"file",t.f,"line",t.r],u.N,u.X)}}
A.aj.prototype={
gW(){var t,s,r=this,q=r.e
if(q===$){t=r.d.$1("pubspec.yaml")
s=A.fH(t==null?"":t)
r.e!==$&&A.eV()
r.e=s
q=s}return q},
gad(){var t,s,r,q,p,o,n=this,m=n.f
if(m===$){t=u.N
t=A.e6(t,t)
for(s=n.b,r=A.A(s),q=r.h("u(1)").a(u.Q.a(new A.cu())),s=B.b.gn(s),r=new A.C(s,q,r.h("C<1>")),q=n.d;r.j();){p=s.gm()
o=q.$1(p)
if(o!=null)t.G(0,p,A.dj(o))}n.f!==$&&A.eV()
n.f=t
m=t}return m}}
A.cv.prototype={
$1(a){var t=this.a
return t.$ti.h("4?").a(t.a.u(0,A.n(a)))},
$S:10}
A.cu.prototype={
$1(a){A.n(a)
return B.a.E(a,"lib/")&&B.a.F(a,".dart")},
$S:0}
A.bW.prototype={
k(a){return this.a}}
A.cw.prototype={}
A.cS.prototype={
$1(a){return B.a.F(A.n(a),".rules")},
$S:0}
A.cT.prototype={
$1(a){A.dC(a)
return a!=null&&B.a.v(a,"=**}")},
$S:11}
A.cR.prototype={
$4(a,b,c,d){return new A.f(a,b,c,d,"Scope access to the owner, e.g. `allow read, write: if request.auth != null && request.auth.uid == userId;`, then test the rules in the Firebase emulator.",this.a,B.a.q("\n",B.a.p(this.b,0,this.c.b.index)).gi(0)+1)},
$S:12}
A.cQ.prototype={
$1(a){return B.a.F(A.n(a),"database.rules.json")},
$S:0}
A.cV.prototype={
$1(a){A.n(a)
return B.a.E(a,"supabase/migrations/")&&B.a.F(a,".sql")},
$S:0}
A.cX.prototype={
$1(a){var t=A.dM(a,'"',"").toLowerCase()
return B.a.v(t,".")?t:"public."+t},
$S:2}
A.cW.prototype={
$1(a){var t=u.F.a(a).b
if(1>=t.length)return A.b(t,1)
t=t[1]
t.toString
return this.a.$1(t)},
$S:13}
A.d0.prototype={
$2(a,b){var t,s,r,q
A.n(a)
A.n(b)
for(t=this.a.q(0,b),t=new A.N(t.a,t.b,t.c),s=this.b,r=u.F;t.j();){q=t.d
B.b.l(s,new A.f("SEC004",B.e,"TLS certificate checks are disabled","Anyone on the same Wi-Fi can read and alter your users' traffic, including passwords.","Delete the badCertificateCallback override. If a test server needs it, guard it with kDebugMode.",a,B.a.q("\n",B.a.p(b,0,(q==null?r.a(q):q).b.index)).gi(0)+1))}q=this.c.H(b)
if(q!=null)B.b.l(s,new A.f("SEC005",B.h,"Unencrypted http:// URL","Traffic can be read or modified, and release builds on Android and iOS block cleartext by default.","Switch the endpoint to https://.",a,B.a.q("\n",B.a.p(b,0,q.b.index)).gi(0)+1))},
$S:3}
A.cU.prototype={
$1(a){var t=a.u(0,0)
t.toString
return B.a.T("\n",B.a.q("\n",t).gi(0))},
$S:14}
A.d_.prototype={
$6(a,b,c,d,e,f){var t=this.a,s=A.i(a,!0).H(t)
if(s!=null)B.b.l(this.b,new A.f(b,c,d,e,f,"android/app/src/main/AndroidManifest.xml",B.a.q("\n",B.a.p(t,0,s.b.index)).gi(0)+1))},
$S:15}
A.cZ.prototype={
$1(a){A.n(a)
return B.a.E(a,"firebase_")||B.a.E(a,"cloud_")||B.Y.v(0,a)},
$S:0}
A.d1.prototype={
$1(a){A.n(a)
return B.a.E(a,"test/")&&B.a.F(a,"_test.dart")},
$S:0}
A.d2.prototype={
$2(a,b){var t,s,r,q
A.n(a)
A.n(b)
for(t=A.i("(?<![\\w.])print\\(",!0).q(0,b),t=new A.N(t.a,t.b,t.c),s=this.a,r=u.F;t.j();){q=t.d
if(q==null)q=r.a(q);++s.a
if(s.c==null)s.c=a
if(s.b==null)s.b=B.a.q("\n",B.a.p(b,0,q.b.index)).gi(0)+1}},
$S:3}
A.cY.prototype={
$1(a){var t
A.n(a)
t=this.a
return B.a.E(a,t)&&!B.a.v(B.a.R(a,t.length),"/")},
$S:0}
A.d3.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l
A.n(a)
A.n(b)
t=this.a
s=new A.d7(t,a,b)
for(r=$.fc(),q=0;q<7;++q){p=r[q]
o=p.b.H(b)
if(o!=null)s.$2(p.a,o.b.index)}for(r=$.fb().q(0,b),r=new A.N(r.a,r.b,r.c),p=u.F;r.j();){o=r.d
n=(o==null?p.a(o):o).b
if(1>=n.length)return A.b(n,1)
m=n[1]
m.toString
if(A.hD(m)){s.$2("Supabase service_role key",n.index)
break}}l=$.fa().H(b)
if(l!=null&&!B.a.F(a,"firebase_options.dart")&&!B.a.F(a,"google-services.json"))B.b.l(t,new A.f("SEC008",B.h,"Google API key in app code","Firebase client keys are public by design, but a Gemini or Maps key without restrictions can be billed to you by anyone.","In Google Cloud Console restrict the key to your app and to the APIs it needs. Move AI keys behind a backend.",a,B.a.q("\n",B.a.p(b,0,l.b.index)).gi(0)+1))},
$S:3}
A.d7.prototype={
$2(a,b){return B.b.l(this.a,new A.f("SEC001",B.e,"Hardcoded "+a+" ships inside the app","Anyone can unpack your APK or IPA, read this value and use it at your expense.","Revoke this key now, then call the service from your own backend or an Edge/Cloud Function so the key never reaches the device.",this.b,B.a.q("\n",B.a.p(this.c,0,b)).gi(0)+1))},
$S:16}
A.d4.prototype={
$1(a){A.n(a)
return B.a.F(a,".jks")||B.a.F(a,".keystore")||a==="android/key.properties"},
$S:0}
A.d5.prototype={
$1(a){return B.a.X(A.n(a))},
$S:2}
A.d6.prototype={
$1(a){var t,s,r
A.n(a)
t=this.a
s=!0
if(a!==t)if(a!==this.b){r=this.c
if(a!=="*."+r)if(a!=="**/*."+r)if(a!=="**/"+t)t=a==="key.properties"&&t===a
else t=s
else t=s
else t=s}else t=s
else t=s
return t},
$S:0}
A.dh.prototype={
$1(a){return!this.a.v(0,u.Z.a(a).a)},
$S:17}
A.di.prototype={
$2(a,b){var t,s=u.Z
s.a(a)
s.a(b)
t=B.c.a0(a.b.a,b.b.a)
return t!==0?t:B.a.a0(a.gaG(),b.gaG())},
$S:18}
A.df.prototype={
$1(a){return A.hK(A.n(a))},
$S:2};(function aliases(){var t=J.a5.prototype
t.aM=t.k})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1
t(J,"hu","fx",19)
s(A.V.prototype,"ga1","v",4)
r(A.aA.prototype,"gba","bb",0)
s(A.a9.prototype,"ga1","v",4)
q(A,"i1","hj",5)
q(A,"hS","hV",1)
q(A,"il","hX",1)
q(A,"im","hU",1)
q(A,"io","hW",1)
q(A,"ip","hY",1)
q(A,"ir","hZ",1)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.k,null)
r(A.k,[A.dp,J.bH,A.bc,J.T,A.c,A.aL,A.w,A.a1,A.o,A.cx,A.ah,A.b2,A.C,A.b7,A.ay,A.ap,A.aN,A.am,A.a6,A.cy,A.ct,A.cq,A.b_,A.b0,A.aZ,A.aA,A.bl,A.N,A.c2,A.cd,A.M,A.c8,A.cJ,A.aq,A.c1,A.cb,A.an,A.B,A.aM,A.bE,A.cB,A.cG,A.cL,A.cC,A.bR,A.bd,A.cD,A.cj,A.L,A.b8,A.X,A.f,A.aj,A.bW,A.cw])
r(J.bH,[J.bJ,J.aS,J.aV,J.aT,J.aW,J.az,J.a3])
r(J.aV,[J.a5,J.q,A.b5])
r(J.a5,[J.bT,J.al,J.a4])
s(J.bI,A.bc)
s(J.cl,J.q)
r(J.az,[J.aR,J.bK])
r(A.c,[A.a8,A.h,A.ai,A.Z,A.b6,A.bk,A.c6,A.cc,A.aD])
r(A.a8,[A.ad,A.bu])
s(A.bj,A.ad)
s(A.bi,A.bu)
s(A.U,A.bi)
r(A.w,[A.ae,A.W,A.c9])
r(A.a1,[A.bC,A.bB,A.c3,A.db,A.dd,A.cv,A.cu,A.cS,A.cT,A.cR,A.cQ,A.cV,A.cX,A.cW,A.cU,A.d_,A.cZ,A.d1,A.cY,A.d4,A.d5,A.d6,A.dh,A.df])
r(A.bC,[A.ci,A.cm,A.dc,A.cs,A.cH,A.d0,A.d2,A.d3,A.d7,A.di])
r(A.o,[A.bO,A.bg,A.bL,A.c5,A.bZ,A.c7,A.aX,A.by,A.ac,A.bh,A.c4,A.be,A.bD])
r(A.h,[A.z,A.ag,A.b1,A.aY])
r(A.z,[A.bf,A.b3,A.bb,A.ca])
s(A.aQ,A.ai)
s(A.aC,A.ap)
s(A.D,A.aC)
s(A.aP,A.aN)
r(A.a6,[A.aO,A.bo])
s(A.V,A.aO)
s(A.b9,A.bg)
r(A.c3,[A.c0,A.ax])
s(A.aB,A.b5)
s(A.bm,A.aB)
s(A.bn,A.bm)
s(A.b4,A.bn)
r(A.b4,[A.bP,A.bQ])
s(A.bp,A.c7)
s(A.a9,A.bo)
r(A.bB,[A.cN,A.cM])
r(A.aM,[A.bA,A.bM])
r(A.bE,[A.ch,A.cg,A.co,A.cn,A.cA])
s(A.bN,A.aX)
s(A.cF,A.cG)
s(A.cp,A.c1)
r(A.ac,[A.ba,A.bG])
s(A.R,A.cC)
t(A.bu,A.B)
t(A.bm,A.B)
t(A.bn,A.ay)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{e:"int",eN:"double",J:"num",a:"String",u:"bool",b8:"Null",t:"List",k:"Object",H:"Map",K:"JSObject"},mangledNames:{},types:["u(a)","t<f>(aj)","a(a)","~(a,a)","u(k?)","@(@)","~(k?,k?)","@()","@(@,a)","@(a)","a?(a)","u(a?)","f(a,R,a,a)","a(ak)","a(P)","~(a,a,R,a,a,a)","~(a,e)","u(f)","e(f,f)","e(@,@)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.D&&a.b(c.a)&&b.b(c.b)}}
A.h3(v.typeUniverse,JSON.parse('{"a4":"a5","bT":"a5","al":"a5","bJ":{"u":[],"E":[]},"aS":{"E":[]},"aV":{"K":[]},"a5":{"K":[]},"q":{"t":["1"],"h":["1"],"K":[],"c":["1"]},"bI":{"bc":[]},"cl":{"q":["1"],"t":["1"],"h":["1"],"K":[],"c":["1"]},"T":{"p":["1"]},"az":{"J":[],"a2":["J"]},"aR":{"e":[],"J":[],"a2":["J"],"E":[]},"bK":{"J":[],"a2":["J"],"E":[]},"a3":{"a":[],"a2":["a"],"bS":[],"E":[]},"a8":{"c":["2"]},"aL":{"p":["2"]},"ad":{"a8":["1","2"],"c":["2"],"c.E":"2"},"bj":{"ad":["1","2"],"a8":["1","2"],"h":["2"],"c":["2"],"c.E":"2"},"bi":{"B":["2"],"t":["2"],"a8":["1","2"],"h":["2"],"c":["2"]},"U":{"bi":["1","2"],"B":["2"],"t":["2"],"a8":["1","2"],"h":["2"],"c":["2"],"B.E":"2","c.E":"2"},"ae":{"w":["3","4"],"H":["3","4"],"w.K":"3","w.V":"4"},"bO":{"o":[]},"h":{"c":["1"]},"z":{"h":["1"],"c":["1"]},"bf":{"z":["1"],"h":["1"],"c":["1"],"c.E":"1","z.E":"1"},"ah":{"p":["1"]},"ai":{"c":["2"],"c.E":"2"},"aQ":{"ai":["1","2"],"h":["2"],"c":["2"],"c.E":"2"},"b2":{"p":["2"]},"b3":{"z":["2"],"h":["2"],"c":["2"],"c.E":"2","z.E":"2"},"Z":{"c":["1"],"c.E":"1"},"C":{"p":["1"]},"b6":{"c":["1"],"c.E":"1"},"b7":{"p":["1"]},"bb":{"z":["1"],"h":["1"],"c":["1"],"c.E":"1","z.E":"1"},"D":{"aC":[],"ap":[]},"aN":{"H":["1","2"]},"aP":{"aN":["1","2"],"H":["1","2"]},"bk":{"c":["1"],"c.E":"1"},"am":{"p":["1"]},"aO":{"a6":["1"],"c_":["1"],"h":["1"],"c":["1"]},"V":{"aO":["1"],"a6":["1"],"c_":["1"],"h":["1"],"c":["1"]},"b9":{"o":[]},"bL":{"o":[]},"c5":{"o":[]},"a1":{"af":[]},"bB":{"af":[]},"bC":{"af":[]},"c3":{"af":[]},"c0":{"af":[]},"ax":{"af":[]},"bZ":{"o":[]},"W":{"w":["1","2"],"e5":["1","2"],"H":["1","2"],"w.K":"1","w.V":"2"},"ag":{"h":["1"],"c":["1"],"c.E":"1"},"b_":{"p":["1"]},"b1":{"h":["1"],"c":["1"],"c.E":"1"},"b0":{"p":["1"]},"aY":{"h":["L<1,2>"],"c":["L<1,2>"],"c.E":"L<1,2>"},"aZ":{"p":["L<1,2>"]},"aC":{"ap":[]},"aA":{"du":[],"bS":[]},"bl":{"ak":[],"P":[]},"c6":{"c":["ak"],"c.E":"ak"},"N":{"p":["ak"]},"c2":{"P":[]},"cc":{"c":["P"],"c.E":"P"},"cd":{"p":["P"]},"b5":{"K":[]},"aB":{"aU":["1"],"K":[]},"b4":{"B":["e"],"t":["e"],"aU":["e"],"h":["e"],"K":[],"c":["e"],"ay":["e"]},"bP":{"B":["e"],"t":["e"],"aU":["e"],"h":["e"],"K":[],"c":["e"],"ay":["e"],"E":[],"B.E":"e"},"bQ":{"dx":[],"B":["e"],"t":["e"],"aU":["e"],"h":["e"],"K":[],"c":["e"],"ay":["e"],"E":[],"B.E":"e"},"c7":{"o":[]},"bp":{"o":[]},"aq":{"p":["1"]},"aD":{"c":["1"],"c.E":"1"},"a9":{"a6":["1"],"c_":["1"],"h":["1"],"c":["1"]},"an":{"p":["1"]},"w":{"H":["1","2"]},"a6":{"c_":["1"],"h":["1"],"c":["1"]},"bo":{"a6":["1"],"c_":["1"],"h":["1"],"c":["1"]},"c9":{"w":["a","@"],"H":["a","@"],"w.K":"a","w.V":"@"},"ca":{"z":["a"],"h":["a"],"c":["a"],"c.E":"a","z.E":"a"},"bA":{"aM":["t<e>","a"]},"aX":{"o":[]},"bN":{"o":[]},"bM":{"aM":["k?","a"]},"e":{"J":[],"a2":["J"]},"t":{"h":["1"],"c":["1"]},"J":{"a2":["J"]},"du":{"bS":[]},"ak":{"P":[]},"a":{"a2":["a"],"bS":[]},"by":{"o":[]},"bg":{"o":[]},"ac":{"o":[]},"ba":{"o":[]},"bG":{"o":[]},"bh":{"o":[]},"c4":{"o":[]},"be":{"o":[]},"bD":{"o":[]},"bR":{"o":[]},"bd":{"o":[]},"X":{"fK":[]},"fs":{"t":["e"],"h":["e"],"c":["e"]},"dx":{"t":["e"],"h":["e"],"c":["e"]}}'))
A.h2(v.typeUniverse,JSON.parse('{"bu":2,"aB":1,"c1":2,"bo":1,"bE":2}'))
var u=(function rtii(){var t=A.aG
return{U:t("a2<@>"),M:t("V<a>"),O:t("h<@>"),C:t("o"),Z:t("f"),_:t("af"),V:t("c<@>"),Y:t("q<f>"),d:t("q<H<a,k?>>"),I:t("q<k>"),s:t("q<a>"),b:t("q<@>"),o:t("q<a?>"),T:t("aS"),m:t("K"),R:t("a4"),p:t("aU<@>"),J:t("t<H<a,k?>>"),j:t("t<@>"),L:t("t<e>"),G:t("H<@,@>"),W:t("H<a,k?>"),e:t("b3<a,a>"),t:t("b6<a>"),P:t("b8"),K:t("k"),f:t("aj"),a:t("iB"),h:t("+()"),x:t("+(a,e)"),F:t("ak"),q:t("bb<a>"),N:t("a"),c:t("a(P)"),k:t("a(a)"),l:t("E"),B:t("al"),r:t("Z<f>"),y:t("u"),v:t("u(f)"),Q:t("u(a)"),i:t("eN"),S:t("e"),w:t("dZ<b8>?"),z:t("K?"),D:t("t<@>?"),X:t("k?"),E:t("a?"),A:t("a(P)?"),g:t("cb?"),u:t("u?"),dd:t("eN?"),a3:t("e?"),n:t("J?"),H:t("J"),cQ:t("~(a,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.C=J.bH.prototype
B.b=J.q.prototype
B.c=J.aR.prototype
B.D=J.az.prototype
B.a=J.a3.prototype
B.E=J.a4.prototype
B.F=J.aV.prototype
B.o=J.bT.prototype
B.j=J.al.prototype
B.a3=new A.ch()
B.r=new A.bA()
B.t=new A.cg()
B.k=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.u=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.z=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.v=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.y=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.x=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.w=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.l=function(hooks) { return hooks; }

B.f=new A.bM()
B.A=new A.cp()
B.B=new A.bR()
B.i=new A.cx()
B.G=new A.cn(null)
B.H=new A.co(null)
B.P=t([A.ir(),A.hS(),A.il(),A.im(),A.io(),A.ip()],A.aG("q<t<f>(aj)>"))
B.n=t([],u.Y)
B.Q=t(["android/app/build.gradle.kts","android/app/build.gradle"],u.s)
B.V={image_picker:0,camera:1,mobile_scanner:2,geolocator:3,record:4,speech_to_text:5,local_auth:6,flutter_contacts:7,flutter_blue_plus:8}
B.O=t(["NSPhotoLibraryUsageDescription"],u.s)
B.m=t(["NSCameraUsageDescription"],u.s)
B.I=t(["NSLocationWhenInUseUsageDescription"],u.s)
B.N=t(["NSMicrophoneUsageDescription"],u.s)
B.K=t(["NSSpeechRecognitionUsageDescription","NSMicrophoneUsageDescription"],u.s)
B.M=t(["NSFaceIDUsageDescription"],u.s)
B.L=t(["NSContactsUsageDescription"],u.s)
B.J=t(["NSBluetoothAlwaysUsageDescription"],u.s)
B.R=new A.aP(B.V,[B.O,B.m,B.m,B.I,B.N,B.K,B.M,B.L,B.J],A.aG("aP<a,t<a>>"))
B.S={".git":0,".dart_tool":1,build:2,Pods:3,".symlinks":4,ephemeral:5,node_modules:6,".gradle":7,".idea":8,".fvm":9,example:10,test_driver:11}
B.p=new A.V(B.S,12,u.M)
B.U={http:0,dio:1,chopper:2,graphql:3,graphql_flutter:4,web_socket_channel:5,socket_io_client:6}
B.q=new A.V(B.U,7,u.M)
B.W={}
B.X=new A.V(B.W,0,u.M)
B.T={google_mobile_ads:0,webview_flutter:1,video_player:2,google_maps_flutter:3,flutter_inappwebview:4,connectivity_plus:5,sentry_flutter:6}
B.Y=new A.V(B.T,7,u.M)
B.e=new A.R(0,"critical")
B.d=new A.R(1,"high")
B.h=new A.R(2,"medium")
B.Z=new A.R(3,"low")
B.a_=A.dN("fs")
B.a0=A.dN("k")
B.a1=A.dN("dx")
B.a2=new A.cA(!1)})();(function staticFields(){$.cE=null
$.G=A.l([],u.I)
$.e9=null
$.dV=null
$.dU=null
$.eO=null
$.eL=null
$.eS=null
$.d9=null
$.de=null
$.dJ=null
$.cI=A.l([],A.aG("q<t<k>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal,s=hunkHelpers.lazy
t($,"iA","dP",()=>A.i7("_$dart_dartClosure"))
t($,"iV","fd",()=>A.l([new J.bI()],A.aG("q<bc>")))
t($,"iC","eX",()=>A.Y(A.cz({
toString:function(){return"$receiver$"}})))
t($,"iD","eY",()=>A.Y(A.cz({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"iE","eZ",()=>A.Y(A.cz(null)))
t($,"iF","f_",()=>A.Y(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"iI","f2",()=>A.Y(A.cz(void 0)))
t($,"iJ","f3",()=>A.Y(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"iH","f1",()=>A.Y(A.ee(null)))
t($,"iG","f0",()=>A.Y(function(){try{null.$method$}catch(r){return r.message}}()))
t($,"iL","f5",()=>A.Y(A.ee(void 0)))
t($,"iK","f4",()=>A.Y(function(){try{(void 0).$method$}catch(r){return r.message}}()))
t($,"iQ","f9",()=>A.e8(4096))
t($,"iO","f7",()=>new A.cN().$0())
t($,"iP","f8",()=>new A.cM().$0())
t($,"iN","dQ",()=>new Int8Array(A.hl(A.l([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],A.aG("q<e>")))))
s($,"iM","f6",()=>A.e8(0))
t($,"iS","dk",()=>A.eQ(B.a0))
t($,"iU","fc",()=>A.l([new A.D("Anthropic API key",A.i("sk-ant-[A-Za-z0-9_\\-]{24,}",!0)),new A.D("OpenAI API key",A.i("\\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_\\-]{32,}",!0)),new A.D("Stripe secret key",A.i("\\b[sr]k_live_[A-Za-z0-9]{20,}",!0)),new A.D("AWS access key",A.i("\\bAKIA[0-9A-Z]{16}\\b",!0)),new A.D("GitHub token",A.i("\\b(?:ghp_[A-Za-z0-9]{36}|github_pat_\\w{40,})",!0)),new A.D("private key",A.i("-----BEGIN (?:RSA |EC )?PRIVATE KEY-----\\s*(?:\\\\n)?[A-Za-z0-9+/]{20}",!0)),new A.D("Supabase secret key",A.i("\\bsb_secret_[A-Za-z0-9_\\-]{20,}",!0))],A.aG("q<+(a,du)>")))
t($,"iT","fb",()=>A.i("eyJ[A-Za-z0-9_\\-]{10,}\\.(eyJ[A-Za-z0-9_\\-]{10,})\\.[A-Za-z0-9_\\-]{10,}",!0))
t($,"iR","fa",()=>A.i("\\bAIza[0-9A-Za-z_\\-]{35}",!0))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBufferView:A.b5,Int8Array:A.bP,Uint8Array:A.bQ})
hunkHelpers.setOrUpdateLeafTags({ArrayBufferView:false,Int8Array:true,Uint8Array:false})
A.aB.$nativeSuperclassTag="ArrayBufferView"
A.bm.$nativeSuperclassTag="ArrayBufferView"
A.bn.$nativeSuperclassTag="ArrayBufferView"
A.b4.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.ij
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()