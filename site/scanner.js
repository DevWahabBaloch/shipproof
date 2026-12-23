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
if(a[b]!==t){A.iX(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.m(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dX(b)
return new t(c,this)}:function(){if(t===null)t=A.dX(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dX(a).prototype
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
e1(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dZ(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.e_==null){A.iC()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.d(A.eC("Return interceptor for "+A.f(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.cP
if(p==null)p=$.cP=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.iI(a)
if(q!=null)return q
if(typeof a=="function")return B.H
t=Object.getPrototypeOf(a)
if(t==null)return B.p
if(t===Object.prototype)return B.p
if(typeof r=="function"){p=$.cP
if(p==null)p=$.cP=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.j,enumerable:false,writable:true,configurable:true})
return B.j}return B.j},
fS(a,b){if(a<0||a>4294967295)throw A.d(A.U(a,0,4294967295,"length",null))
return J.fU(new Array(a),b)},
fT(a,b){if(a<0)throw A.d(A.dD("Length must be a non-negative integer: "+a))
return A.m(new Array(a),b.h("q<0>"))},
fU(a,b){var t=A.m(a,b.h("q<0>"))
t.$flags=1
return t},
fV(a,b){var t=u.U
return J.fE(t.a(a),t.a(b))},
eg(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
eh(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.eg(s))break;++b}return b},
ei(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.b(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.eg(r))break}return b},
az(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aY.prototype
return J.bS.prototype}if(typeof a=="string")return J.a6.prototype
if(a==null)return J.aZ.prototype
if(typeof a=="boolean")return J.bR.prototype
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a7.prototype
if(typeof a=="symbol")return J.b2.prototype
if(typeof a=="bigint")return J.b_.prototype
return a}if(a instanceof A.l)return a
return J.dZ(a)},
aN(a){if(typeof a=="string")return J.a6.prototype
if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a7.prototype
if(typeof a=="symbol")return J.b2.prototype
if(typeof a=="bigint")return J.b_.prototype
return a}if(a instanceof A.l)return a
return J.dZ(a)},
dm(a){if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a7.prototype
if(typeof a=="symbol")return J.b2.prototype
if(typeof a=="bigint")return J.b_.prototype
return a}if(a instanceof A.l)return a
return J.dZ(a)},
iv(a){if(typeof a=="number")return J.aF.prototype
if(typeof a=="string")return J.a6.prototype
if(a==null)return a
if(!(a instanceof A.l))return J.aq.prototype
return a},
iw(a){if(typeof a=="string")return J.a6.prototype
if(a==null)return a
if(!(a instanceof A.l))return J.aq.prototype
return a},
bD(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.az(a).S(a,b)},
cn(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iG(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.aN(a).u(a,b)},
fB(a,b){return J.dm(a).l(a,b)},
fC(a,b){return J.iw(a).q(a,b)},
fD(a,b){return J.dm(a).a0(a,b)},
fE(a,b){return J.iv(a).P(a,b)},
bE(a,b){return J.dm(a).A(a,b)},
V(a){return J.az(a).gB(a)},
dC(a){return J.aN(a).gt(a)},
e6(a){return J.aN(a).gH(a)},
W(a){return J.dm(a).gn(a)},
X(a){return J.aN(a).gi(a)},
fF(a){return J.az(a).gL(a)},
a4(a){return J.az(a).k(a)},
bO:function bO(){},
bR:function bR(){},
aZ:function aZ(){},
b1:function b1(){},
a8:function a8(){},
c0:function c0(){},
aq:function aq(){},
a7:function a7(){},
b_:function b_(){},
b2:function b2(){},
q:function q(a){this.$ti=a},
bQ:function bQ(){},
cw:function cw(a){this.$ti=a},
Y:function Y(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aF:function aF(){},
aY:function aY(){},
bS:function bS(){},
a6:function a6(){}},A={dF:function dF(){},
ec(a,b,c){if(u.O.b(a))return new A.bp(a,b.h("@<0>").C(c).h("bp<1,2>"))
return new A.ag(a,b.h("@<0>").C(c).h("ag<1,2>"))},
el(a){return new A.bW("Field '"+a+"' has been assigned during initialization.")},
fb(a){var t,s=a^48
if(s<=9)return s
t=a|32
if(97<=t&&t<=102)return t-87
return-1},
aa(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
dN(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
e0(a){var t,s
for(t=$.I.length,s=0;s<t;++s)if(a===$.I[s])return!0
return!1},
h_(a,b,c,d){if(u.O.b(a))return new A.aW(a,b,c.h("@<0>").C(d).h("aW<1,2>"))
return new A.an(a,b,c.h("@<0>").C(d).h("an<1,2>"))},
fP(a,b,c){return new A.aV(a,b,c.h("aV<0>"))},
bP(){return new A.bk("No element")},
ab:function ab(){},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
ag:function ag(a,b){this.a=a
this.$ti=b},
bp:function bp(a,b){this.a=a
this.$ti=b},
bo:function bo(){},
Z:function Z(a,b){this.a=a
this.$ti=b},
ah:function ah(a,b){this.a=a
this.$ti=b},
cq:function cq(a,b){this.a=a
this.b=b},
bW:function bW(a){this.a=a},
cI:function cI(){},
i:function i(){},
B:function B(){},
bl:function bl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
am:function am(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
an:function an(a,b,c){this.a=a
this.b=b
this.$ti=c},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
b9:function b9(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a2:function a2(a,b,c){this.a=a
this.b=b
this.$ti=c},
Q:function Q(a,b,c){this.a=a
this.b=b
this.$ti=c},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bc:function bc(a,b){this.a=a
this.$ti=b},
bd:function bd(a,b){this.a=a
this.b=null
this.$ti=b},
aX:function aX(a,b,c){this.a=a
this.b=b
this.$ti=c},
aV:function aV(a,b,c){this.a=a
this.b=b
this.$ti=c},
ak:function ak(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aE:function aE(){},
bh:function bh(a,b){this.a=a
this.$ti=b},
bA:function bA(){},
fN(){throw A.d(A.eD("Cannot modify constant Set"))},
fi(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
iG(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.p.b(a)},
f(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.a4(a)
return t},
c2(a){var t,s=$.eq
if(s==null)s=$.eq=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
h0(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.b(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
c3(a){var t,s,r,q
if(a instanceof A.l)return A.H(A.aA(a),null)
t=J.az(a)
if(t===B.F||t===B.I||u.B.b(a)){s=B.k(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.H(A.aA(a),null)},
ex(a){var t,s,r
if(a==null||typeof a=="number"||A.dV(a))return J.a4(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.a5)return a.k(0)
if(a instanceof A.au)return a.aA(!0)
t=$.fA()
for(s=0;s<1;++s){r=t[s].bn(a)
if(r!=null)return r}return"Instance of '"+A.c3(a)+"'"},
h1(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
r(a){var t
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.a_(t,10)|55296)>>>0,t&1023|56320)}}throw A.d(A.U(a,0,1114111,null,null))},
aI(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
c1(a){var t=A.aI(a).getFullYear()+0
return t},
ev(a){var t=A.aI(a).getMonth()+1
return t},
er(a){var t=A.aI(a).getDate()+0
return t},
es(a){var t=A.aI(a).getHours()+0
return t},
eu(a){var t=A.aI(a).getMinutes()+0
return t},
ew(a){var t=A.aI(a).getSeconds()+0
return t},
et(a){var t=A.aI(a).getMilliseconds()+0
return t},
b(a,b){if(a==null)J.X(a)
throw A.d(A.dk(a,b))},
dk(a,b){var t,s="index"
if(!A.f1(b))return new A.af(!0,b,s,null)
t=J.X(a)
if(b<0||b>=t)return A.cv(b,t,a,s)
return A.ey(b,s)},
d(a){return A.y(a,new Error())},
y(a,b){var t
if(a==null)a=new A.bm()
b.dartException=a
t=A.iY
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
iY(){return J.a4(this.dartException)},
ae(a,b){throw A.y(a,b==null?new Error():b)},
aP(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.ae(A.hH(a,b,c),t)},
hH(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.bn("'"+t+"': Cannot "+p+" "+m+l+o)},
bC(a){throw A.d(A.F(a))},
a3(a){var t,s,r,q,p,o
a=A.ff(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.m([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.cJ(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
cK(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
eB(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
dG(a,b){var t=b==null,s=t?null:b.method
return new A.bT(a,s,t?null:b.receiver)},
e3(a){if(a==null)return new A.cE(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aC(a,a.dartException)
return A.id(a)},
aC(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
id(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.a_(s,16)&8191)===10)switch(r){case 438:return A.aC(a,A.dG(A.f(t)+" (Error "+r+")",null))
case 445:case 5007:A.f(t)
return A.aC(a,new A.bf())}}if(a instanceof TypeError){q=$.fj()
p=$.fk()
o=$.fl()
n=$.fm()
m=$.fp()
l=$.fq()
k=$.fo()
$.fn()
j=$.fs()
i=$.fr()
h=q.K(t)
if(h!=null)return A.aC(a,A.dG(A.o(t),h))
else{h=p.K(t)
if(h!=null){h.method="call"
return A.aC(a,A.dG(A.o(t),h))}else if(o.K(t)!=null||n.K(t)!=null||m.K(t)!=null||l.K(t)!=null||k.K(t)!=null||n.K(t)!=null||j.K(t)!=null||i.K(t)!=null){A.o(t)
return A.aC(a,new A.bf())}}return A.aC(a,new A.ce(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.bj()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.aC(a,new A.af(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.bj()
return a},
fc(a){if(a==null)return J.V(a)
if(typeof a=="object")return A.c2(a)
return J.V(a)},
iu(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.E(0,a[t],a[s])}return b},
hS(a,b,c,d,e,f){u._.a(a)
switch(A.bB(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.cO("Unsupported number of arguments for wrapped closure"))},
io(a,b){var t=a.$identity
if(!!t)return t
t=A.ip(a,b)
a.$identity=t
return t},
ip(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.hS)},
fM(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.c9().constructor.prototype):Object.create(new A.aD(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.ed(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.fI(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.ed(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
fI(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fG)}throw A.d("Error in functionType of tearoff")},
fJ(a,b,c,d){var t=A.eb
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
ed(a,b,c,d){if(c)return A.fL(a,b,d)
return A.fJ(b.length,d,a,b)},
fK(a,b,c,d){var t=A.eb,s=A.fH
switch(b?-1:a){case 0:throw A.d(new A.c7("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
fL(a,b,c){var t,s
if($.e9==null)$.e9=A.e8("interceptor")
if($.ea==null)$.ea=A.e8("receiver")
t=b.length
s=A.fK(t,c,a,b)
return s},
dX(a){return A.fM(a)},
fG(a,b){return A.bz(v.typeUniverse,A.aA(a.a),b)},
eb(a){return a.a},
fH(a){return a.b},
e8(a){var t,s,r,q=new A.aD("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.dD("Field name "+a+" not found."))},
ix(a){return v.getIsolateTag(a)},
iI(a){var t,s,r,q,p,o=A.o($.fa.$1(a)),n=$.dl[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.du[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.dT($.f7.$2(a,o))
if(r!=null){n=$.dl[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.du[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.dw(t)
$.dl[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.du[o]=t
return t}if(q==="-"){p=A.dw(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.fd(a,t)
if(q==="*")throw A.d(A.eC(o))
if(v.leafTags[o]===true){p=A.dw(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.fd(a,t)},
fd(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.e1(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
dw(a){return J.e1(a,!1,null,!!a.$ib0)},
iK(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.dw(t)
else return J.e1(t,c,null,null)},
iC(){if(!0===$.e_)return
$.e_=!0
A.iD()},
iD(){var t,s,r,q,p,o,n,m
$.dl=Object.create(null)
$.du=Object.create(null)
A.iB()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.fe.$1(p)
if(o!=null){n=A.iK(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
iB(){var t,s,r,q,p,o,n=B.x()
n=A.aM(B.y,A.aM(B.z,A.aM(B.l,A.aM(B.l,A.aM(B.A,A.aM(B.B,A.aM(B.C(B.k),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.fa=new A.dr(q)
$.f7=new A.ds(p)
$.fe=new A.dt(o)},
aM(a,b){return a(b)||b},
is(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
ej(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.d(A.A("Illegal RegExp pattern ("+String(p)+")",a,null))},
iR(a,b,c){var t=a.indexOf(b,c)
return t>=0},
dY(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
iV(a,b,c,d){var t=b.ao(a,d)
if(t==null)return a
return A.fg(a,t.b.index,t.gR(),c)},
ff(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dz(a,b,c){var t
if(typeof b=="string")return A.iU(a,b,c)
if(b instanceof A.aG){t=b.gaw()
t.lastIndex=0
return a.replace(t,A.dY(c))}return A.iT(a,b,c)},
iT(a,b,c){var t,s,r,q
for(t=J.fC(b,a),t=t.gn(t),s=0,r="";t.j();){q=t.gm()
r=r+a.substring(s,q.gak())+c
s=q.gR()}t=r+a.substring(s)
return t.charCodeAt(0)==0?t:t},
iU(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
for(s=c,r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ff(b),"g"),A.dY(c))},
f6(a){return a},
iS(a,b,c,d){var t,s,r,q,p,o,n
for(t=b.q(0,a),t=new A.R(t.a,t.b,t.c),s=u.F,r=0,q="";t.j();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.f(A.f6(B.a.p(a,r,n)))+A.f(c.$1(p))
r=n+o[0].length}t=q+A.f(A.f6(B.a.T(a,r)))
return t.charCodeAt(0)==0?t:t},
iW(a,b,c,d){return d===0?a.replace(b.b,A.dY(c)):A.iV(a,b,c,d)},
fg(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
z:function z(a,b){this.a=a
this.b=b},
aS:function aS(){},
aU:function aU(a,b,c){this.a=a
this.b=b
this.$ti=c},
bq:function bq(a,b){this.a=a
this.$ti=b},
ar:function ar(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aT:function aT(){},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
bi:function bi(){},
cJ:function cJ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bf:function bf(){},
bT:function bT(a,b,c){this.a=a
this.b=b
this.c=c},
ce:function ce(a){this.a=a},
cE:function cE(a){this.a=a},
a5:function a5(){},
bI:function bI(){},
bJ:function bJ(){},
cc:function cc(){},
c9:function c9(){},
aD:function aD(a,b){this.a=a
this.b=b},
c7:function c7(a){this.a=a},
a1:function a1(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cx:function cx(a){this.a=a},
cB:function cB(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
al:function al(a,b){this.a=a
this.$ti=b},
b6:function b6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b8:function b8(a,b){this.a=a
this.$ti=b},
b7:function b7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b4:function b4(a,b){this.a=a
this.$ti=b},
b5:function b5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dr:function dr(a){this.a=a},
ds:function ds(a){this.a=a},
dt:function dt(a){this.a=a},
au:function au(){},
aJ:function aJ(){},
aG:function aG(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
br:function br(a){this.b=a},
cf:function cf(a,b,c){this.a=a
this.b=b
this.c=c},
R:function R(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cb:function cb(a,b){this.a=a
this.c=b},
cl:function cl(a,b,c){this.a=a
this.b=b
this.c=c},
cm:function cm(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
hI(a){return a},
eo(a){return new Uint8Array(a)},
eY(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.dk(b,a))},
bb:function bb(){},
aH:function aH(){},
ba:function ba(){},
bX:function bX(){},
bY:function bY(){},
bs:function bs(){},
bt:function bt(){},
dM(a,b){var t=b.c
return t==null?b.c=A.bx(a,"ef",[b.x]):t},
ez(a){var t=a.w
if(t===6||t===7)return A.ez(a.x)
return t===11||t===12},
h4(a){return a.as},
ay(a){return A.cV(v.typeUniverse,a,!1)},
aw(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.aw(a0,t,a2,a3)
if(s===t)return a1
return A.eP(a0,s,!0)
case 7:t=a1.x
s=A.aw(a0,t,a2,a3)
if(s===t)return a1
return A.eO(a0,s,!0)
case 8:r=a1.y
q=A.aL(a0,r,a2,a3)
if(q===r)return a1
return A.bx(a0,a1.x,q)
case 9:p=a1.x
o=A.aw(a0,p,a2,a3)
n=a1.y
m=A.aL(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dQ(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aL(a0,k,a2,a3)
if(j===k)return a1
return A.eQ(a0,l,j)
case 11:i=a1.x
h=A.aw(a0,i,a2,a3)
g=a1.y
f=A.i9(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.eN(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aL(a0,e,a2,a3)
p=a1.x
o=A.aw(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dR(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.bG("Attempted to substitute unexpected RTI kind "+a))}},
aL(a,b,c,d){var t,s,r,q,p=b.length,o=A.cZ(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.aw(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
ia(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.cZ(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.aw(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
i9(a,b,c,d){var t,s=b.a,r=A.aL(a,s,c,d),q=b.b,p=A.aL(a,q,c,d),o=b.c,n=A.ia(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.ch()
t.a=r
t.b=p
t.c=n
return t},
m(a,b){a[v.arrayRti]=b
return a},
f8(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.iz(t)
return a.$S()}return null},
iE(a,b){var t
if(A.ez(b))if(a instanceof A.a5){t=A.f8(a)
if(t!=null)return t}return A.aA(a)},
aA(a){if(a instanceof A.l)return A.j(a)
if(Array.isArray(a))return A.x(a)
return A.dU(J.az(a))},
x(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
j(a){var t=a.$ti
return t!=null?t:A.dU(a)},
dU(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hQ(a,t)},
hQ(a,b){var t=a instanceof A.a5?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.hr(v.typeUniverse,t.name)
b.$ccache=s
return s},
iz(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cV(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
iy(a){return A.ax(A.j(a))},
dW(a){var t
if(a instanceof A.au)return A.it(a.$r,a.ar())
t=a instanceof A.a5?A.f8(a):null
if(t!=null)return t
if(u.r.b(a))return J.fF(a).a
if(Array.isArray(a))return A.x(a)
return A.aA(a)},
ax(a){var t=a.r
return t==null?a.r=new A.cU(a):t},
it(a,b){var t,s,r=b,q=r.length
if(q===0)return u.h
if(0>=q)return A.b(r,0)
t=A.bz(v.typeUniverse,A.dW(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.b(r,s)
t=A.eR(v.typeUniverse,t,A.dW(r[s]))}return A.bz(v.typeUniverse,t,a)},
e2(a){return A.ax(A.cV(v.typeUniverse,a,!1))},
hP(a){var t=this
t.b=A.i8(t)
return t.b(a)},
i8(a){var t,s,r,q,p
if(a===u.K)return A.hY
if(A.aB(a))return A.i2
t=a.w
if(t===6)return A.hN
if(t===1)return A.f3
if(t===7)return A.hT
s=A.i7(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.aB)){a.f="$i"+r
if(r==="u")return A.hW
if(a===u.m)return A.hV
return A.i1}}else if(t===10){q=A.is(a.x,a.y)
p=q==null?A.f3:q
return p==null?A.dS(p):p}return A.hL},
i7(a){if(a.w===8){if(a===u.S)return A.f1
if(a===u.i||a===u.H)return A.hX
if(a===u.N)return A.i0
if(a===u.y)return A.dV}return null},
hO(a){var t=this,s=A.hK
if(A.aB(t))s=A.hD
else if(t===u.K)s=A.dS
else if(A.aO(t)){s=A.hM
if(t===u.a3)s=A.hA
else if(t===u.aD)s=A.dT
else if(t===u.u)s=A.hx
else if(t===u.n)s=A.eW
else if(t===u.dd)s=A.hz
else if(t===u.z)s=A.hC}else if(t===u.S)s=A.bB
else if(t===u.N)s=A.o
else if(t===u.y)s=A.hw
else if(t===u.H)s=A.eV
else if(t===u.i)s=A.hy
else if(t===u.m)s=A.hB
t.a=s
return t.a(a)},
hL(a){var t=this
if(a==null)return A.aO(t)
return A.iH(v.typeUniverse,A.iE(a,t),t)},
hN(a){if(a==null)return!0
return this.x.b(a)},
i1(a){var t,s=this
if(a==null)return A.aO(s)
t=s.f
if(a instanceof A.l)return!!a[t]
return!!J.az(a)[t]},
hW(a){var t,s=this
if(a==null)return A.aO(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.l)return!!a[t]
return!!J.az(a)[t]},
hV(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.l)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
f2(a){if(typeof a=="object"){if(a instanceof A.l)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hK(a){var t=this
if(a==null){if(A.aO(t))return a}else if(t.b(a))return a
throw A.y(A.eZ(a,t),new Error())},
hM(a){var t=this
if(a==null||t.b(a))return a
throw A.y(A.eZ(a,t),new Error())},
eZ(a,b){return new A.bv("TypeError: "+A.eF(a,A.H(b,null)))},
eF(a,b){return A.bM(a)+": type '"+A.H(A.dW(a),null)+"' is not a subtype of type '"+b+"'"},
J(a,b){return new A.bv("TypeError: "+A.eF(a,b))},
hT(a){var t=this
return t.x.b(a)||A.dM(v.typeUniverse,t).b(a)},
hY(a){return a!=null},
dS(a){if(a!=null)return a
throw A.y(A.J(a,"Object"),new Error())},
i2(a){return!0},
hD(a){return a},
f3(a){return!1},
dV(a){return!0===a||!1===a},
hw(a){if(!0===a)return!0
if(!1===a)return!1
throw A.y(A.J(a,"bool"),new Error())},
hx(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.y(A.J(a,"bool?"),new Error())},
hy(a){if(typeof a=="number")return a
throw A.y(A.J(a,"double"),new Error())},
hz(a){if(typeof a=="number")return a
if(a==null)return a
throw A.y(A.J(a,"double?"),new Error())},
f1(a){return typeof a=="number"&&Math.floor(a)===a},
bB(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.y(A.J(a,"int"),new Error())},
hA(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.y(A.J(a,"int?"),new Error())},
hX(a){return typeof a=="number"},
eV(a){if(typeof a=="number")return a
throw A.y(A.J(a,"num"),new Error())},
eW(a){if(typeof a=="number")return a
if(a==null)return a
throw A.y(A.J(a,"num?"),new Error())},
i0(a){return typeof a=="string"},
o(a){if(typeof a=="string")return a
throw A.y(A.J(a,"String"),new Error())},
dT(a){if(typeof a=="string")return a
if(a==null)return a
throw A.y(A.J(a,"String?"),new Error())},
hB(a){if(A.f2(a))return a
throw A.y(A.J(a,"JSObject"),new Error())},
hC(a){if(a==null)return a
if(A.f2(a))return a
throw A.y(A.J(a,"JSObject?"),new Error())},
f5(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.H(a[r],b)
return t},
i5(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.f5(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.H(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
f_(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.m([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.l(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.b(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.H(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.H(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.H(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.H(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.H(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
H(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.H(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.H(a.x,b)+">"
if(m===8){q=A.ic(a.x)
p=a.y
return p.length>0?q+("<"+A.f5(p,b)+">"):q}if(m===10)return A.i5(a,b)
if(m===11)return A.f_(a,b,null)
if(m===12)return A.f_(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
ic(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
hs(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
hr(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cV(a,b,!1)
else if(typeof n=="number"){t=n
s=A.by(a,5,"#")
r=A.cZ(t)
for(q=0;q<t;++q)r[q]=s
p=A.bx(a,b,r)
o[b]=p
return p}else return n},
hq(a,b){return A.eT(a.tR,b)},
hp(a,b){return A.eT(a.eT,b)},
cV(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.eK(A.eI(a,null,b,!1))
s.set(b,t)
return t},
bz(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.eK(A.eI(a,b,c,!0))
r.set(c,s)
return s},
eR(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dQ(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
ad(a,b){b.a=A.hO
b.b=A.hP
return b},
by(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.O(null,null)
t.w=b
t.as=c
s=A.ad(a,t)
a.eC.set(c,s)
return s},
eP(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.hn(a,b,s,c)
a.eC.set(s,t)
return t},
hn(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.aB(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aO(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.O(null,null)
r.w=6
r.x=b
r.as=c
return A.ad(a,r)},
eO(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.hl(a,b,s,c)
a.eC.set(s,t)
return t},
hl(a,b,c,d){var t,s
if(d){t=b.w
if(A.aB(b)||b===u.K)return b
else if(t===1)return A.bx(a,"ef",[b])
else if(b===u.P||b===u.T)return u.bc}s=new A.O(null,null)
s.w=7
s.x=b
s.as=c
return A.ad(a,s)},
ho(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.O(null,null)
t.w=13
t.x=b
t.as=r
s=A.ad(a,t)
a.eC.set(r,s)
return s},
bw(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
hk(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bx(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bw(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.O(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.ad(a,s)
a.eC.set(q,r)
return r},
dQ(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bw(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.O(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.ad(a,p)
a.eC.set(r,o)
return o},
eQ(a,b,c){var t,s,r="+"+(b+"("+A.bw(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.O(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.ad(a,t)
a.eC.set(r,s)
return s},
eN(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bw(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bw(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.hk(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.O(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.ad(a,q)
a.eC.set(s,p)
return p},
dR(a,b,c,d){var t,s=b.as+("<"+A.bw(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.hm(a,b,c,s,d)
a.eC.set(s,t)
return t},
hm(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.cZ(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.aw(a,b,s,0)
n=A.aL(a,c,s,0)
return A.dR(a,o,n,c!==n)}}m=new A.O(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.ad(a,m)},
eI(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
eK(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.hf(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.eJ(a,s,m,l,!1)
else if(r===46)s=A.eJ(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.at(a.u,a.e,l.pop()))
break
case 94:l.push(A.ho(a.u,l.pop()))
break
case 35:l.push(A.by(a.u,5,"#"))
break
case 64:l.push(A.by(a.u,2,"@"))
break
case 126:l.push(A.by(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.hh(a,l)
break
case 38:A.hg(a,l)
break
case 63:q=a.u
l.push(A.eP(q,A.at(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.eO(q,A.at(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.he(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.eL(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.hj(a.u,a.e,p)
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
return A.at(a.u,a.e,n)},
hf(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
eJ(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.hs(t,p.x)[q]
if(o==null)A.ae('No "'+q+'" in "'+A.h4(p)+'"')
d.push(A.bz(t,p,o))}else d.push(q)
return n},
hh(a,b){var t,s=a.u,r=A.eH(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bx(s,q,r))
else{t=A.at(s,a.e,q)
switch(t.w){case 11:b.push(A.dR(s,t,r,a.n))
break
default:b.push(A.dQ(s,t,r))
break}}},
he(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.eH(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.at(q,a.e,p)
r=new A.ch()
r.a=t
r.b=o
r.c=n
b.push(A.eN(q,s,r))
return
case-4:b.push(A.eQ(q,b.pop(),t))
return
default:throw A.d(A.bG("Unexpected state under `()`: "+A.f(p)))}},
hg(a,b){var t=b.pop()
if(0===t){b.push(A.by(a.u,1,"0&"))
return}if(1===t){b.push(A.by(a.u,4,"1&"))
return}throw A.d(A.bG("Unexpected extended operation "+A.f(t)))},
eH(a,b){var t=b.splice(a.p)
A.eL(a.u,a.e,t)
a.p=b.pop()
return t},
at(a,b,c){if(typeof c=="string")return A.bx(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hi(a,b,c)}else return c},
eL(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.at(a,b,c[t])},
hj(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.at(a,b,c[t])},
hi(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.bG("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.bG("Bad index "+c+" for "+b.k(0)))},
iH(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.v(a,b,null,c,null)
s.set(c,t)}return t},
v(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.aB(d))return!0
t=b.w
if(t===4)return!0
if(A.aB(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.v(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.v(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.v(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.v(a,b.x,c,d,e))return!1
return A.v(a,A.dM(a,b),c,d,e)}if(t===6)return A.v(a,q,c,d,e)&&A.v(a,b.x,c,d,e)
if(r===7){if(A.v(a,b,c,d.x,e))return!0
return A.v(a,b,c,A.dM(a,d),e)}if(r===6)return A.v(a,b,c,q,e)||A.v(a,b,c,d.x,e)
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
if(!A.v(a,k,c,j,e)||!A.v(a,j,e,k,c))return!1}return A.f0(a,b.x,c,d.x,e)}if(r===11){if(b===u.R)return!0
if(q)return!1
return A.f0(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hU(a,b,c,d,e)}if(p&&r===10)return A.hZ(a,b,c,d,e)
return!1},
f0(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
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
hU(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bz(a,b,s[p])
return A.eU(a,q,null,c,d.y,e)}return A.eU(a,b.y,null,c,d.y,e)},
eU(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.v(a,b[t],d,e[t],f))return!1
return!0},
hZ(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.v(a,s[t],c,r[t],e))return!1
return!0},
aO(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.aB(a))if(t!==6)s=t===7&&A.aO(a.x)
return s},
aB(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
eT(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
cZ(a){return a>0?new Array(a):v.typeUniverse.sEA},
O:function O(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ch:function ch(){this.c=this.b=this.a=null},
cU:function cU(a){this.a=a},
cg:function cg(){},
bv:function bv(a){this.a=a},
eM(a,b,c){return 0},
av:function av(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aK:function aK(a,b){this.a=a
this.$ti=b},
ca:function ca(){},
fW(a,b){return new A.a1(a.h("@<0>").C(b).h("a1<1,2>"))},
cC(a,b,c){return b.h("@<0>").C(c).h("em<1,2>").a(A.iu(a,new A.a1(b.h("@<0>").C(c).h("a1<1,2>"))))},
dH(a,b){return new A.a1(a.h("@<0>").C(b).h("a1<1,2>"))},
fX(a){return new A.ac(a.h("ac<0>"))},
dI(a){return new A.ac(a.h("ac<0>"))},
dP(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
eG(a,b,c){var t=new A.as(a,b,c.h("as<0>"))
t.c=a.e
return t},
dK(a){var t,s
if(A.e0(a))return"{...}"
t=new A.P("")
try{s={}
B.b.l($.I,a)
t.a+="{"
s.a=!0
a.D(0,new A.cD(s,t))
t.a+="}"}finally{if(0>=$.I.length)return A.b($.I,-1)
$.I.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
ac:function ac(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ck:function ck(a){this.a=a
this.b=null},
as:function as(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
D:function D(){},
w:function w(){},
cD:function cD(a,b){this.a=a
this.b=b},
a9:function a9(){},
bu:function bu(){},
i4(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.e3(s)
r=A.A(String(t),null,null)
throw A.d(r)}r=A.d_(q)
return r},
d_(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.ci(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.d_(a[t])
return a},
hu(a,b,c){var t,s,r,q,p,o=c-b
if(o<=4096)t=$.fw()
else t=new Uint8Array(o)
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q<s))return A.b(a,q)
p=a[q]
if((p&255)!==p)p=255
t[r]=p}return t},
ht(a,b,c,d){var t=a?$.fv():$.fu()
if(t==null)return null
if(0===c&&d===b.length)return A.eS(t,b)
return A.eS(t,b.subarray(c,d))},
eS(a,b){var t,s
try{t=a.decode(b)
return t}catch(s){}return null},
e7(a,b,c,d,e,f){if(B.c.a4(f,4)!==0)throw A.d(A.A("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.d(A.A("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.d(A.A("Invalid base64 padding, more than two '=' characters",a,b))},
hb(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j="Invalid encoding before padding",i="Invalid character",h=B.c.a_(a0,2),g=a0&3,f=$.e5()
for(t=a.length,s=f.length,r=d.$flags|0,q=b,p=0;q<c;++q){if(!(q<t))return A.b(a,q)
o=a.charCodeAt(q)
p|=o
n=o&127
if(!(n<s))return A.b(f,n)
m=f[n]
if(m>=0){h=(h<<6|m)&16777215
g=g+1&3
if(g===0){l=e+1
r&2&&A.aP(d)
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
if(g===3){if((h&3)!==0)throw A.d(A.A(j,a,q))
l=e+1
r&2&&A.aP(d)
t=d.length
if(!(e<t))return A.b(d,e)
d[e]=h>>>10
if(!(l<t))return A.b(d,l)
d[l]=h>>>2}else{if((h&15)!==0)throw A.d(A.A(j,a,q))
r&2&&A.aP(d)
if(!(e<d.length))return A.b(d,e)
d[e]=h>>>4}k=(3-g)*3
if(o===37)k+=2
return A.eE(a,q+1,c,-k-1)}throw A.d(A.A(i,a,q))}if(p>=0&&p<=127)return(h<<2|g)>>>0
for(q=b;q<c;++q){if(!(q<t))return A.b(a,q)
if(a.charCodeAt(q)>127)break}throw A.d(A.A(i,a,q))},
h9(a,b,c,d){var t=A.ha(a,b,c),s=(d&3)+(t-b),r=B.c.a_(s,2)*3,q=s&3
if(q!==0&&t<c)r+=q-1
if(r>0)return new Uint8Array(r)
return $.ft()},
ha(a,b,c){var t,s=a.length,r=c,q=r,p=0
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
eE(a,b,c,d){var t,s,r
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
if(b===c)break}if(b!==c)throw A.d(A.A("Invalid padding character",a,b))
return-t-1},
ek(a,b,c){return new A.b3(a,b)},
hG(a){return a.aJ()},
hc(a,b){return new A.cQ(a,[],A.iq())},
hd(a,b,c){var t,s=new A.P(""),r=A.hc(s,b)
r.a3(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
hv(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
ci:function ci(a,b){this.a=a
this.b=b
this.c=null},
cj:function cj(a){this.a=a},
cY:function cY(){},
cX:function cX(){},
bH:function bH(){},
cp:function cp(){},
co:function co(){},
cM:function cM(){this.a=0},
aR:function aR(){},
bL:function bL(){},
cu:function cu(){},
ct:function ct(){},
b3:function b3(a,b){this.a=a
this.b=b},
bV:function bV(a,b){this.a=a
this.b=b},
bU:function bU(){},
cz:function cz(a){this.b=a},
cy:function cy(a){this.a=a},
cR:function cR(){},
cS:function cS(a,b){this.a=a
this.b=b},
cQ:function cQ(a,b,c){this.c=a
this.a=b
this.b=c},
cA:function cA(){},
cL:function cL(a){this.a=a},
cW:function cW(a){this.a=a
this.b=16
this.c=0},
iF(a){var t=A.h0(a,null)
if(t!=null)return t
throw A.d(A.A(a,null,null))},
fY(a,b,c,d){var t,s=c?J.fT(a,d):J.fS(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fZ(a,b,c){var t,s,r=A.m([],c.h("q<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.bC)(a),++s)B.b.l(r,c.a(a[s]))
r.$flags=1
return r},
dJ(a,b){var t,s
if(Array.isArray(a))return A.m(a.slice(0),b.h("q<0>"))
t=A.m([],b.h("q<0>"))
for(s=J.W(a);s.j();)B.b.l(t,s.gm())
return t},
h7(a,b,c){var t,s
A.c5(b,"start")
if(c!=null){t=c-b
if(t<0)throw A.d(A.U(c,b,null,"end",null))
if(t===0)return""}s=A.h8(a,b,c)
return s},
h8(a,b,c){var t=a.length
if(b>=t)return""
return A.h1(a,b,c==null||c>t?t:c)},
k(a,b){return new A.aG(a,A.ej(a,!1,b,!1,!1,""))},
eA(a,b,c){var t=J.W(b)
if(!t.j())return a
if(c.length===0){do a+=A.f(t.gm())
while(t.j())}else{a+=A.f(t.gm())
while(t.j())a=a+c+A.f(t.gm())}return a},
ee(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
fO(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
cr(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
a0(a){if(a>=10)return""+a
return"0"+a},
bM(a){if(typeof a=="number"||A.dV(a)||a==null)return J.a4(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ex(a)},
bG(a){return new A.bF(a)},
dD(a){return new A.af(!1,null,null,a)},
ey(a,b){return new A.bg(null,null,!0,a,b,"Value not in range")},
U(a,b,c,d,e){return new A.bg(b,c,!0,a,d,"Invalid value")},
c6(a,b,c){if(0>a||a>c)throw A.d(A.U(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.U(b,a,c,"end",null))
return b}return c},
c5(a,b){if(a<0)throw A.d(A.U(a,0,null,b,null))
return a},
cv(a,b,c,d){return new A.bN(b,!0,a,d,"Index out of range")},
eD(a){return new A.bn(a)},
eC(a){return new A.cd(a)},
h5(a){return new A.bk(a)},
F(a){return new A.bK(a)},
A(a,b,c){return new A.cs(a,b,c)},
fR(a,b,c){var t,s
if(A.e0(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.m([],u.s)
B.b.l($.I,a)
try{A.i3(a,t)}finally{if(0>=$.I.length)return A.b($.I,-1)
$.I.pop()}s=A.eA(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
dE(a,b,c){var t,s
if(A.e0(a))return b+"..."+c
t=new A.P(b)
B.b.l($.I,a)
try{s=t
s.a=A.eA(s.a,a,", ")}finally{if(0>=$.I.length)return A.b($.I,-1)
$.I.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
i3(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.j())return
t=A.f(m.gm())
B.b.l(b,t)
l+=t.length+2;++k}if(!m.j()){if(k<=5)return
if(0>=b.length)return A.b(b,-1)
s=b.pop()
if(0>=b.length)return A.b(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.j()){if(k<=4){B.b.l(b,A.f(q))
return}s=A.f(q)
if(0>=b.length)return A.b(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.j();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2;--k}B.b.l(b,"...")
return}}r=A.f(q)
s=A.f(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.l(b,n)
B.b.l(b,r)
B.b.l(b,s)},
en(a,b,c,d,e){return new A.ah(a,b.h("@<0>").C(c).C(d).C(e).h("ah<1,2,3,4>"))},
ep(a,b,c,d){var t
if(B.i===c){t=B.c.gB(a)
b=J.V(b)
return A.dN(A.aa(A.aa($.dB(),t),b))}if(B.i===d){t=B.c.gB(a)
b=J.V(b)
c=J.V(c)
return A.dN(A.aa(A.aa(A.aa($.dB(),t),b),c))}t=B.c.gB(a)
b=J.V(b)
c=J.V(c)
d=J.V(d)
d=A.dN(A.aa(A.aa(A.aa(A.aa($.dB(),t),b),c),d))
return d},
ai:function ai(a,b,c){this.a=a
this.b=b
this.c=c},
cN:function cN(){},
p:function p(){},
bF:function bF(a){this.a=a},
bm:function bm(){},
af:function af(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bg:function bg(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bN:function bN(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bn:function bn(a){this.a=a},
cd:function cd(a){this.a=a},
bk:function bk(a){this.a=a},
bK:function bK(a){this.a=a},
bZ:function bZ(){},
bj:function bj(){},
cO:function cO(a){this.a=a},
cs:function cs(a,b,c){this.a=a
this.b=b
this.c=c},
c:function c(){},
N:function N(a,b,c){this.a=a
this.b=b
this.$ti=c},
be:function be(){},
l:function l(){},
P:function P(a){this.a=a},
C:function C(a,b){this.a=a
this.b=b},
h:function h(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
h2(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=b.bk(b)
if(!j.v(0,"pubspec.yaml"))throw A.d(new A.c4('No pubspec.yaml in "'+a+'". Point shipproof at the root of a Flutter app.'))
t=u.s
s=A.m([],t)
for(r=A.eG(j,j.r,A.j(j).c),q=u.q,p=q.h("B.E"),o=q.h("bl<B.E>"),n=r.$ti.c;r.j();){m=r.d
if(m==null)m=n.a(m)
l=new A.bh(A.m(m.split("/"),t),q)
k=new A.bl(l,1,null,o)
k.aO(l,1,null,p)
if(!k.N(0,B.q.ga1(B.q)))s.push(m)}B.b.aM(s)
return new A.ao(a,s,j.ga1(j),new A.cG(c))},
h3(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.dI(u.N),g=A.m([],u.s)
for(t=B.D.W(a),s=t.length,r="",q=!1,p=0;p<t.length;t.length===s||(0,A.bC)(t),++p){o=t[p]
n=A.k("(^|\\s)#.*$",!0)
m=B.a.bm(A.iW(o,n,"",0))
n=m.length
if(n===0)continue
l=n-B.a.bl(m).length
k=B.a.Y(m)
if(l===0&&!B.a.F(k,"-")){r=B.b.gaD(k.split(":"))
q=!1}else if(r==="dependencies"&&l===2)h.l(0,B.b.gaD(k.split(":")))
else if(r==="flutter")if(k==="assets:")q=!0
else if(q&&B.a.F(k,"-")){n=B.a.Y(B.a.T(k,1))
j=A.k("[\"']",!0)
i=A.dz(n,j,"")
B.b.l(g,B.a.F(i,"path:")?B.a.Y(B.a.T(i,5)):i)}else if(!B.a.F(k,"-")&&l<=2)q=!1}return new A.cH(h,g)},
dA(a){var t,s,r,q,p,o,n,m,l,k=new A.P("")
for(t=a.length,s=null,r=!1,q=0;q<t;){if(!(q>=0))return A.b(a,q)
p=a[q]
if(s!=null)if(!r&&p==="\\"&&q+1<t){o=q+2
k.a+=B.a.p(a,q,o)
q=o}else if(B.a.V(a,s,q)){k.a+=s
q+=s.length
s=null}else{if(p==="\n"&&s.length===1)s=null
k.a+=p;++q}else if(B.a.V(a,"//",q))for(;;){if(!(q<t&&a[q]!=="\n"))break;++q}else if(B.a.V(a,"/*",q)){n=B.a.be(a,"*/",q+2)
m=n<0?t:n+2
l=B.a.U("\n",B.a.q("\n",B.a.p(a,q,m)).gi(0))
k.a+=l
q=m}else if(p==='"'||p==="'"){r=q>0&&a[q-1]==="r"
s=B.a.V(a,B.a.U(p,3),q)?B.a.U(p,3):p
k.a+=s
q+=s.length}else{k.a+=p;++q}}l=k.a
return l.charCodeAt(0)==0?l:l},
ao:function ao(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.f=_.e=$},
cG:function cG(a){this.a=a},
cF:function cF(){},
c4:function c4(a){this.a=a},
cH:function cH(a,b){this.a=a
this.b=b},
ir(a){var t,s,r,q,p=A.dH(u.v,u.S)
for(t=A.x(a),s=t.h("t(1)"),t=t.h("Q<1>"),r=0;r<4;++r){q=B.o[r]
p.E(0,q,new A.Q(a,s.a(new A.dj(q)),t).gi(0))}return p},
iA(a,b,c){var t,s,r,q,p,o,n,m=new A.dq(),l=A.ir(a),k=new A.P("Fix these release issues in this Flutter app. Fix one at a time, run the tests after each, and show proof.\n")
for(t=A.fP(a,0,u.Z),s=J.W(t.a),r=t.b,t=new A.ak(s,r,A.j(t).h("ak<1>"));t.j();){q=t.c
q=q>=0?new A.z(r+q,s.gm()):A.ae(A.bP())
p=q.b
o=p.f
if(o==null)o=""
else{n=p.r
o=n==null?o:o+":"+A.f(n)
n=A.k("[\\x00-\\x1f\\x7f-\\x9f]",!0)
o=" ("+A.dz(o,n,"?")+")"}o=""+(q.a+1)+". ["+p.b.b+"] "+p.c+o+": "+p.e+"\n"
k.a+=o}t=A.f(m.$1(b))
s=A.f(m.$1(b))
r=A.f(m.$1(B.a.p(c.bj(),0,10)))
q=new A.a2(B.o,u.E.a(new A.dn(l)),u.W).aG(0)
o=A.x(a)
o=new A.a2(a,o.h("a(1)").a(new A.dp(m)),o.h("a2<1,a>")).aG(0)
n=a.length===0?"<p>No known release blockers found.</p>":"<h2>Fix prompt for your coding agent</h2><pre>"+A.f(m.$1(k))+"</pre>"
return'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'">\n<title>Launch report - '+t+"</title>\n<style>\nbody{font:16px/1.55 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:0 16px 48px;color:#14233b;background:#f4fbff}\nh1{margin:0 -16px;padding:40px 24px 8px;background:#bfe6ff;color:#0d2b45;border-radius:0 0 0 0;font-size:2rem;line-height:1.15}\nh1+p{margin:0 -16px;padding:0 24px 28px;background:#bfe6ff;color:#33546e;border-bottom:6px solid #ff7a1a}\n.sum{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0}.sum div{background:#fff;border-radius:8px;padding:8px 18px}.sum strong{font-size:1.7rem;display:block}\narticle{background:#fff;border-left:8px solid;border-radius:8px;padding:0 18px;margin:16px 0;animation:in .5s both}\narticle:nth-of-type(2){animation-delay:.08s}article:nth-of-type(3){animation-delay:.16s}article:nth-of-type(n+4){animation-delay:.24s}\n@keyframes in{from{opacity:0;transform:translateX(-24px)}}\n.critical{border-left-color:#b4291f}.high{border-left-color:#e8702a}.medium{border-left-color:#c28a00}.low{border-left-color:#8894ac}\ncode,pre{background:#e4e8f0;border-radius:4px;overflow-wrap:anywhere}pre{padding:16px;white-space:pre-wrap}\n@media(prefers-reduced-motion:reduce){article{animation:none}}@media print{article{animation:none}}\n</style></head><body>\n<h1>Launch readiness: "+s+"</h1>\n<p>Generated "+r+' by shipproof. Static checks only; this is not a penetration test or a guarantee of store approval.</p>\n<div class="sum">'+q+"</div>\n"+o+"\n"+n+"\n</body></html>\n"},
dj:function dj(a){this.a=a},
dq:function dq(){},
dn:function dn(a){this.a=a},
dp:function dp(a){this.a=a},
ii(a){var t
u.f.a(a)
t=A.dJ(A.hJ(a),u.Z)
B.b.M(t,A.hF(a))
B.b.M(t,A.ib(a))
return t},
hJ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.m([],u.Y)
for(t=a.b,s=A.x(t),r=s.h("t(1)").a(u.Q.a(new A.d2())),t=B.b.gn(t),s=new A.E(t,r,s.h("E<1>")),r=u.F,q=u.o,p=a.d;s.j();){o=t.gm()
n=p.$1(o)
if(n==null||!B.a.v(n,"service "))continue
m=A.dA(n)
l=A.k("match\\s+((?:\\{[^}]*\\}|[^\\s{])+)\\s*\\{|\\{|\\}|allow\\s+([a-z,\\s]+?)\\s*(?::\\s*if\\s+([^;{}]+?))?\\s*;",!0)
k=A.m([],q)
for(n=l.q(0,m),n=new A.R(n.a,n.b,n.c);n.j();){j=n.d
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
f=B.a.Y(i==null?"true":i)
i=A.k("write|create|update|delete",!0)
e=i.b.test(g)
d=B.b.N(k,new A.d3())
i=new A.d1(o,m,j)
if(f==="true")if(e)B.b.l(c,i.$4("BE001",B.e,"Security rules let anyone write","Any person on the internet can change or delete this data without opening your app."))
else B.b.l(c,i.$4("BE002",d?B.d:B.f,"Security rules let anyone read","Anyone can download this data. Fine only if it is meant to be public."))
else{if(d){h=A.k("^request\\.auth(\\.uid)?\\s*!=\\s*null$",!0)
h=h.b.test(f)}else h=!1
if(h)B.b.l(c,i.$4("BE003",B.d,"Any signed-in user can access everything","Anyone can create an account and then reach every other user's data."))}}}}}return c},
hF(a){var t,s,r,q,p,o,n,m=A.m([],u.Y)
for(t=a.b,s=A.x(t),r=s.h("t(1)").a(u.Q.a(new A.d0())),t=B.b.gn(t),s=new A.E(t,r,s.h("E<1>")),r=a.d;s.j();){q=t.gm()
p=r.$1(q)
o=A.dA(p==null?"":p)
n=A.k('"\\.write"\\s*:\\s*(true|"true")',!0).I(o)
if(n!=null)B.b.l(m,new A.h("BE001",B.e,"Realtime Database lets anyone write","Any person on the internet can change or delete this data.",'Replace `true` with an auth and ownership check such as "auth != null && auth.uid === $uid".',q,B.a.q("\n",B.a.p(o,0,n.b.index)).gi(0)+1))}return m},
ib(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.b,d=A.x(e),c=d.h("Q<1>"),b=A.dJ(new A.Q(e,d.h("t(1)").a(u.Q.a(new A.d5())),c),c.h("c.E"))
if(b.length===0)return B.n
t=new A.d7()
s=A.k('create\\s+table\\s+(?:if\\s+not\\s+exists\\s+)?((?:"?\\w+"?\\.)?"?\\w+"?)\\s*\\(',!1)
r=A.k('alter\\s+table\\s+(?:if\\s+exists\\s+)?(?:only\\s+)?((?:"?\\w+"?\\.)?"?\\w+"?)\\s+enable\\s+row\\s+level\\s+security',!1)
q=A.k('drop\\s+table\\s+(?:if\\s+exists\\s+)?((?:"?\\w+"?\\.)?"?\\w+"?)',!1)
e=u.N
p=A.dH(e,u.x)
o=A.dI(e)
for(d=b.length,c=u.F,n=a.d,m=0;m<b.length;b.length===d||(0,A.bC)(b),++m){l=b[m]
k=n.$1(l)
if(k==null)k=""
j=A.k("--[^\\n]*",!0)
i=A.dz(k,j,"")
for(k=q.q(0,i),k=new A.R(k.a,k.b,k.c);k.j();){h=k.d
j=(h==null?c.a(h):h).b
if(1>=j.length)return A.b(j,1)
j=j[1]
j.toString
p.bi(0,t.$1(j))}for(k=s.q(0,i),k=new A.R(k.a,k.b,k.c);k.j();){h=k.d
j=(h==null?c.a(h):h).b
if(1>=j.length)return A.b(j,1)
g=j[1]
g.toString
p.E(0,t.$1(g),new A.z(l,B.a.q("\n",B.a.p(i,0,j.index)).gi(0)+1))}k=r.q(0,i)
j=A.j(k)
o.M(0,A.h_(k,j.h("a(c.E)").a(new A.d6(t)),j.h("c.E"),e))}e=A.m([],u.Y)
for(d=new A.b4(p,p.$ti.h("b4<1,2>")).gn(0);d.j();){f=d.d
c=f.a
if(B.a.F(c,"public.")&&!o.v(0,c)){n=f.b
e.push(new A.h("BE004",B.e,"Table "+c+" has no Row Level Security in migrations","The anon key inside your app can read and write every row of this table.","Add `alter table "+c+" enable row level security;` and policies that restrict rows to their owner. Check the dashboard too, in case it was enabled by hand.",n.a,n.b))}}return e},
d2:function d2(){},
d3:function d3(){},
d1:function d1(a,b,c){this.a=a
this.b=b
this.c=c},
d0:function d0(){},
d5:function d5(){},
d7:function d7(){},
d6:function d6(a){this.a=a},
ik(a){var t,s,r
u.f.a(a)
t=A.m([],u.Y)
s=A.k("badCertificateCallback\\s*=\\s*(?:\\([^)]*\\)|\\w+)\\s*(?:=>\\s*true\\b|\\{\\s*return\\s+true\\s*;)",!0)
r=A.k("[\"']http://(?!localhost|127\\.|10\\.|192\\.168\\.|0\\.0\\.0\\.0|\\[::1\\]|www\\.w3\\.org|schemas\\.|\\$)[\\w\\-]+\\.[\\w\\-.]+",!0)
a.gae().D(0,new A.db(s,t,r))
return t},
db:function db(a,b,c){this.a=a
this.b=b
this.c=c},
f4(a){return A.iS(a,A.k("<!--[\\s\\S]*?-->",!0),u.A.a(u.c.a(new A.d4())),null)},
ih(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="android/app/src/main/AndroidManifest.xml"
u.f.a(a)
t=A.m([],u.Y)
s=a.d
r=s.$1(b)
q=A.f4(r==null?"":r)
p=new A.da(q,t)
p.$6('android:debuggable\\s*=\\s*"true"',"AND001",B.e,"Release manifest is debuggable","Play rejects debuggable builds, and others can inspect the running app.","Remove android:debuggable.")
p.$6('android:usesCleartextTraffic\\s*=\\s*"true"',"AND002",B.d,"Cleartext HTTP is allowed app-wide","Any request can silently go out unencrypted.","Remove usesCleartextTraffic, or limit it to specific hosts with a network security config.")
o=a.gX().a
n=o.N(0,B.r.ga1(B.r))
m=o.N(0,new A.d9())
if(q.length!==0&&n&&!m&&!B.a.v(q,"android.permission.INTERNET"))B.b.l(t,new A.h("AND003",B.e,"INTERNET permission missing from the release manifest","Networking works in debug and fails for every user of the release build.",'Add <uses-permission android:name="android.permission.INTERNET"/> to the main AndroidManifest.xml.',b,null))
for(l=0;l<2;++l){k=B.T[l]
r=s.$1(k)
if(r==null)continue
j=A.dA(r)
i=A.eX(j,A.k("buildTypes\\s*\\{",!0))
if(i!=null){h=A.eX(i.b,A.k("(?:\\brelease|getByName\\(\\s*[\"']release[\"']\\s*\\))\\s*\\{",!0))
g=h==null?null:A.k("signingConfig\\b[\\s\\S]*?(signingConfigs\\.(?:debug\\b|(?:getByName|findByName)\\(\\s*[\"']debug[\"']))",!0).I(h.b)
s=g!=null
if(s){r=A.k("signingConfigs\\.(?!debug\\b|(?:getByName|findByName)\\(\\s*[\"']debug)\\w",!0)
f=h.b
e=r.b.test(f)}else e=!1
if(e){if(!a.c.$1("android/key.properties"))B.b.l(t,new A.h("AND007",B.f,"Release build falls back to the debug key","android/key.properties is missing, so a release built from this copy is likely debug-signed and Google Play will reject it.","Create android/key.properties for your upload keystore, or make the release build fail when it is missing.",k,B.a.q("\n",B.a.p(j,0,i.a+h.a+g.b.index)).gi(0)+1))}else if(s)B.b.l(t,new A.h("AND004",B.d,"Release build is signed with the debug key","Google Play rejects the upload, and you cannot publish updates.","Create an upload keystore, load it from android/key.properties and use it in buildTypes.release.",k,B.a.q("\n",B.a.p(j,0,i.a+h.a+g.b.index)).gi(0)+1))}d=A.k("applicationId\\s*=?\\s*[\"']com\\.example\\.",!0).I(j)
if(d!=null)B.b.l(t,new A.h("AND005",B.d,"Application ID still uses com.example","Google Play does not accept com.example packages, and the ID cannot change after the first release.","Set applicationId to a domain you control, and update namespace and iOS bundle id to match.",k,B.a.q("\n",B.a.p(j,0,d.b.index)).gi(0)+1))
c=A.k("targetSdk(?:Version)?\\s*=?\\s*(\\d+)",!0).I(j)
if(c!=null){s=c.b
if(1>=s.length)return A.b(s,1)
s=s[1]
s.toString
s=A.iF(s)<36}else s=!1
if(s){s=c.b
if(1>=s.length)return A.b(s,1)
B.b.l(t,new A.h("AND006",B.d,"targetSdk "+A.f(s[1])+" is below Google Play's minimum of 36","Play Console will refuse new releases.","Set targetSdk to 36 (or use flutter.targetSdkVersion on a current Flutter) and retest permissions and edge-to-edge layout.",k,B.a.q("\n",B.a.p(j,0,s.index)).gi(0)+1))}break}return t},
eX(a,b){var t,s,r,q,p=b.I(a)
if(p==null)return null
for(t=p.gR(),s=a.length,r=1;t<s;++t){if(!(t>=0))return A.b(a,t)
q=a[t]
if(q==="{")++r
if(q==="}"){--r
q=r===0}else q=!1
if(q){s=p.b
s=s.index+s[0].length
return new A.z(s,B.a.p(a,s,t))}}return new A.z(p.gR(),B.a.T(a,p.gR()))},
ij(a){var t,s,r,q,p,o,n,m,l="ios/Runner/Info.plist"
u.f.a(a)
t=a.d.$1(l)
if(t==null)return B.n
s=A.f4(t)
r=A.m([],u.Y)
for(t=B.U.gaC(),q=t.$ti,t=new A.av(t.a(),q.h("av<1>")),q=q.c;t.j();){p=t.b
if(p==null)p=q.a(p)
o=a.gX()
n=p.a
if(!o.a.v(0,n))continue
for(p=J.W(p.b),n+=" is used but ";p.j();){o=p.gm()
if(!B.a.v(s,"<key>"+o+"</key>"))B.b.l(r,new A.h("IOS001",B.e,n+o+" is missing","App Store Connect rejects builds with a missing purpose string, and iOS terminates the app if the permission is requested without one.","Add "+o+" to Info.plist with a sentence explaining why the app needs this access.",l,null))}}m=A.k("<key>NSAllowsArbitraryLoads</key>\\s*<true\\s*/>",!0).I(s)
if(m!=null)B.b.l(r,new A.h("IOS002",B.d,"App Transport Security is disabled","All traffic may go out unencrypted and App Review asks for a justification.","Remove NSAllowsArbitraryLoads or replace it with per-domain exceptions.",l,B.a.q("\n",B.a.p(s,0,m.b.index)).gi(0)+1))
return r},
d4:function d4(){},
da:function da(a,b){this.a=a
this.b=b},
d9:function d9(){},
il(a){var t,s,r,q,p,o,n,m=null,l={}
u.f.a(a)
t=A.m([],u.Y)
s=a.gX().a
r=a.gae()
q=new A.b8(r,A.j(r).h("b8<2>")).a2(0,"\n")
if(s.v(0,"firebase_auth")||s.v(0,"supabase_flutter")||s.v(0,"firebase_ui_auth")){p=A.k("createUserWithEmailAndPassword|\\.signUp\\(|signInWithCredential|signInWithOAuth|signInWithIdToken|RegisterScreen|SignInScreen",!0)
o=p.b.test(q)
p=A.k("delete_?(?:my_?)?(?:account|user)|(?:currentUser|user)[!?]?\\s*\\.delete\\(|deleteUser\\(|DeleteAccountButton|ProfileScreen\\(",!1)
n=p.b.test(q)
if(o&&!n)B.b.l(t,new A.h("REL001",B.d,"Sign-up exists but no account deletion was found","Apple (guideline 5.1.1(v)) and Google Play both require users to be able to delete their account.",'Add an in-app "Delete account" action that removes the auth user and their data, plus a web deletion link for the Play listing.',m,m))}if(!B.b.N(a.b,new A.dc()))B.b.l(t,new A.h("QA001",B.f,"The app has no tests","Each change, especially an AI-generated one, can break things nobody notices until users do.","Start with tests for sign-in, payments and whatever loses data when it breaks.",m,m))
l.a=0
l.b=l.c=null
r.D(0,new A.dd(l))
r=l.a
if(r>0)B.b.l(t,new A.h("QA002",B.t,""+r+" print() call(s) left in lib/","print() still writes to device logs in release builds and can leak tokens or personal data.","Use debugPrint behind kDebugMode or a logger that is silent in release.",l.c,l.b))
return t},
dc:function dc(){},
dd:function dd(a){this.a=a},
i_(a){var t,s,r
try{s=u.L.a(B.v.W(B.u.bh(a)))
t=B.a4.W(s)
s=J.bD(u.G.a(B.h.aB(t,null)).u(0,"role"),"service_role")
return s}catch(r){return!1}},
ig(a){var t,s,r,q,p,o,n,m,l,k=A.dI(u.N)
for(t=a.gX().b,s=t.length,r=a.c,q=u.Q,p=a.b,o=A.x(p),n=o.h("t(1)"),o=o.h("Q<1>"),m=0;m<t.length;t.length===s||(0,A.bC)(t),++m){l=t[m]
if(B.a.G(l,"/"))k.M(0,new A.Q(p,n.a(q.a(new A.d8(l))),o))
else if(r.$1(l))k.l(0,l)}return k},
im(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.f.a(a)
t=A.m([],u.Y)
s=A.ig(a)
r=A.k("\\.(json|ya?ml|txt|env|properties|xml|pem|key|cfg|ini|toml)$|(^|/)\\.env[\\w.\\-]*$",!0)
q=a.gae()
p=u.N
p=A.fW(p,p)
p.M(0,q)
for(q=A.j(s),o=q.h("t(1)").a(r.gbc()),n=s.gn(0),o=new A.E(n,o,q.h("E<1>")),m=a.d;o.j();){l=n.gm()
k=m.$1(l)
if(k!=null)p.E(0,l,k)}p.D(0,new A.de(t))
for(q=A.eG(s,s.r,q.c),p=q.$ti.c;q.j();){o=q.d
if(o==null)o=p.a(o)
n=A.k("(^|/)\\.env[\\w.\\-]*$|\\.env$",!0)
if(n.b.test(o)&&!B.a.G(o,".example"))B.b.l(t,new A.h("SEC002",B.d,"Environment file is bundled as an app asset","Every value in it is readable by anyone who downloads the app. Loading it with flutter_dotenv does not hide it.","Keep only public values in this file. Move secrets to a backend and rotate any that already shipped.",o,null))}j=new A.bc(A.m([m.$1(".gitignore"),m.$1("android/.gitignore")],u.o),u.t).a2(0,"\n")
for(q=a.b,p=A.x(q),o=p.h("t(1)").a(u.Q.a(new A.df())),q=B.b.gn(q),p=new A.E(q,o,p.h("E<1>")),o=u.s,n=u.l,m=u.e;p.j();){l=q.gm()
i=B.b.gaH(l.split("/"))
if(i==="debug.keystore")continue
h=B.b.gaH(i.split("."))
if(!new A.a2(A.m(j.split("\n"),o),n.a(new A.dg()),m).N(0,new A.dh(i,l,h)))B.b.l(t,new A.h("SEC009",B.d,"Signing material is not covered by .gitignore","If it reaches a repository, others can sign builds as you.","Add "+i+" to .gitignore, remove it from git history if it was committed, and keep an offline backup.",l,null))}return t},
d8:function d8(a){this.a=a},
de:function de(a){this.a=a},
di:function di(a,b,c){this.a=a
this.b=b
this.c=c},
df:function df(){},
dg:function dg(){},
dh:function dh(a,b,c){this.a=a
this.b=b
this.c=c},
iP(a){var t,s,r,q=A.m([],u.Y)
for(t=0;t<6;++t)B.b.M(q,B.S[t].$1(a))
s=u.w
r=A.dJ(new A.Q(q,u.D.a(new A.dx(B.a_)),s),s.h("c.E"))
B.b.aj(r,new A.dy())
return r},
dx:function dx(a){this.a=a},
dy:function dy(){},
i6(a){var t,s,r,q,p,o,n,m,l,k,j,i=null
try{t=u.J.a(B.h.aB(a,i))
n=u.N
s=A.h2(A.o(J.cn(t,"name")),J.fD(u.j.a(J.cn(t,"paths")),n),u.G.a(J.cn(t,"contents")).ad(0,n,n))
if(!s.gX().a.v(0,"flutter")){q=B.h.af(A.cC(["error","This is not a Flutter app: pubspec.yaml has no flutter dependency."],n,n),i)
return q}r=A.iP(s)
q=A.m([],u.d)
for(m=r,l=m.length,k=0;k<m.length;m.length===l||(0,A.bC)(m),++k){p=m[k]
J.fB(q,p.aJ())}q=B.h.af(A.cC(["findings",q,"report",A.iA(r,s.a,new A.ai(Date.now(),0,!1))],n,u.K),i)
return q}catch(j){q=A.e3(j)
if(q instanceof A.c4){o=q
q=u.N
return B.h.af(A.cC(["error",o.a],q,q),i)}else throw j}},
iJ(){var t,s=new A.dv()
if(typeof s=="function")A.ae(A.dD("Attempting to rewrap a JS function."))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.hE,s)
t[$.e4()]=s
v.G.shipproofScan=t},
dv:function dv(){},
iX(a){throw A.y(A.el(a),new Error())},
fh(){throw A.y(A.el(""),new Error())},
hE(a,b,c){u._.a(a)
if(A.bB(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.dF.prototype={}
J.bO.prototype={
S(a,b){return a===b},
gB(a){return A.c2(a)},
k(a){return"Instance of '"+A.c3(a)+"'"},
gL(a){return A.ax(A.dU(this))}}
J.bR.prototype={
k(a){return String(a)},
gB(a){return a?519018:218159},
gL(a){return A.ax(u.y)},
$iG:1,
$it:1}
J.aZ.prototype={
S(a,b){return null==b},
k(a){return"null"},
gB(a){return 0},
$iG:1}
J.b1.prototype={$iL:1}
J.a8.prototype={
gB(a){return 0},
k(a){return String(a)}}
J.c0.prototype={}
J.aq.prototype={}
J.a7.prototype={
k(a){var t=a[$.e4()]
if(t==null)return this.aN(a)
return"JavaScript function for "+J.a4(t)},
$iaj:1}
J.b_.prototype={
gB(a){return 0},
k(a){return String(a)}}
J.b2.prototype={
gB(a){return 0},
k(a){return String(a)}}
J.q.prototype={
a0(a,b){return new A.Z(a,A.x(a).h("@<1>").C(b).h("Z<1,2>"))},
l(a,b){A.x(a).c.a(b)
a.$flags&1&&A.aP(a,29)
a.push(b)},
M(a,b){var t
A.x(a).h("c<1>").a(b)
a.$flags&1&&A.aP(a,"addAll",2)
if(Array.isArray(b)){this.aQ(a,b)
return}for(t=J.W(b);t.j();)a.push(t.gm())},
aQ(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.d(A.F(a))
for(s=0;s<t;++s)a.push(b[s])},
A(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gaD(a){if(a.length>0)return a[0]
throw A.d(A.bP())},
gaH(a){var t=a.length
if(t>0)return a[t-1]
throw A.d(A.bP())},
N(a,b){var t,s
A.x(a).h("t(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.d(A.F(a))}return!1},
aj(a,b){var t,s,r,q,p,o=A.x(a)
o.h("e(1,1)?").a(b)
a.$flags&2&&A.aP(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.hR()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.br()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.io(b,2))
if(q>0)this.b_(a,q)},
aM(a){return this.aj(a,null)},
b_(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
gt(a){return a.length===0},
gH(a){return a.length!==0},
k(a){return A.dE(a,"[","]")},
gn(a){return new J.Y(a,a.length,A.x(a).h("Y<1>"))},
gB(a){return A.c2(a)},
gi(a){return a.length},
u(a,b){if(!(b>=0&&b<a.length))throw A.d(A.dk(a,b))
return a[b]},
E(a,b,c){A.x(a).c.a(c)
a.$flags&2&&A.aP(a)
if(!(b>=0&&b<a.length))throw A.d(A.dk(a,b))
a[b]=c},
$ii:1,
$ic:1,
$iu:1}
J.bQ.prototype={
bn(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.c3(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.cw.prototype={}
J.Y.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.bC(r)
throw A.d(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$in:1}
J.aF.prototype={
P(a,b){var t
A.eV(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gah(b)
if(this.gah(a)===t)return 0
if(this.gah(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gah(a){return a===0?1/a<0:a<0},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gB(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
a4(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
b3(a,b){return(a|0)===a?a/b|0:this.b4(a,b)},
b4(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.eD("Result of truncating division is "+A.f(t)+": "+A.f(a)+" ~/ "+b))},
a_(a,b){var t
if(a>0)t=this.b1(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
b1(a,b){return b>31?0:a>>>b},
gL(a){return A.ax(u.H)},
$iS:1,
$iK:1}
J.aY.prototype={
gL(a){return A.ax(u.S)},
$iG:1,
$ie:1}
J.bS.prototype={
gL(a){return A.ax(u.i)},
$iG:1}
J.a6.prototype={
ac(a,b,c){var t=b.length
if(c>t)throw A.d(A.U(c,0,t,null,null))
return new A.cl(b,a,c)},
q(a,b){return this.ac(a,b,0)},
G(a,b){var t=b.length,s=a.length
if(t>s)return!1
return b===this.T(a,s-t)},
aI(a,b,c,d){var t=A.c6(b,c,a.length)
return A.fg(a,b,t,d)},
V(a,b,c){var t
if(c<0||c>a.length)throw A.d(A.U(c,0,a.length,null,null))
t=c+b.length
if(t>a.length)return!1
return b===a.substring(c,t)},
F(a,b){return this.V(a,b,0)},
p(a,b,c){return a.substring(b,A.c6(b,c,a.length))},
T(a,b){return this.p(a,b,null)},
Y(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.b(q,0)
if(q.charCodeAt(0)===133){t=J.eh(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.b(q,s)
r=q.charCodeAt(s)===133?J.ei(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
bl(a){var t=a.trimStart(),s=t.length
if(s===0)return t
if(0>=s)return A.b(t,0)
if(t.charCodeAt(0)!==133)return t
return t.substring(J.eh(t,1))},
bm(a){var t,s=a.trimEnd(),r=s.length
if(r===0)return s
t=r-1
if(!(t>=0))return A.b(s,t)
if(s.charCodeAt(t)!==133)return s
return s.substring(0,J.ei(s,t))},
U(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.d(B.E)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
be(a,b,c){var t
if(c<0||c>a.length)throw A.d(A.U(c,0,a.length,null,null))
t=a.indexOf(b,c)
return t},
v(a,b){return A.iR(a,b,0)},
P(a,b){var t
A.o(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
k(a){return a},
gB(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gL(a){return A.ax(u.N)},
gi(a){return a.length},
$iG:1,
$iS:1,
$ic_:1,
$ia:1}
A.ab.prototype={
gn(a){return new A.aQ(J.W(this.gO()),A.j(this).h("aQ<1,2>"))},
gi(a){return J.X(this.gO())},
gt(a){return J.dC(this.gO())},
gH(a){return J.e6(this.gO())},
A(a,b){return A.j(this).y[1].a(J.bE(this.gO(),b))},
k(a){return J.a4(this.gO())}}
A.aQ.prototype={
j(){return this.a.j()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$in:1}
A.ag.prototype={
gO(){return this.a}}
A.bp.prototype={$ii:1}
A.bo.prototype={
u(a,b){return this.$ti.y[1].a(J.cn(this.a,b))},
$ii:1,
$iu:1}
A.Z.prototype={
a0(a,b){return new A.Z(this.a,this.$ti.h("@<1>").C(b).h("Z<1,2>"))},
gO(){return this.a}}
A.ah.prototype={
ad(a,b,c){return new A.ah(this.a,this.$ti.h("@<1,2>").C(b).C(c).h("ah<1,2,3,4>"))},
u(a,b){return this.$ti.h("4?").a(this.a.u(0,b))},
D(a,b){this.a.D(0,new A.cq(this,this.$ti.h("~(3,4)").a(b)))},
gJ(){var t=this.$ti
return A.ec(this.a.gJ(),t.c,t.y[2])},
gi(a){var t=this.a
return t.gi(t)},
gt(a){var t=this.a
return t.gt(t)}}
A.cq.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.bW.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.cI.prototype={}
A.i.prototype={}
A.B.prototype={
gn(a){var t=this
return new A.am(t,t.gi(t),A.j(t).h("am<B.E>"))},
gt(a){return this.gi(this)===0},
N(a,b){var t,s,r=this
A.j(r).h("t(B.E)").a(b)
t=r.gi(r)
for(s=0;s<t;++s){if(b.$1(r.A(0,s)))return!0
if(t!==r.gi(r))throw A.d(A.F(r))}return!1},
a2(a,b){var t,s,r,q=this,p=q.gi(q)
if(b.length!==0){if(p===0)return""
t=A.f(q.A(0,0))
if(p!==q.gi(q))throw A.d(A.F(q))
for(s=t,r=1;r<p;++r){s=s+b+A.f(q.A(0,r))
if(p!==q.gi(q))throw A.d(A.F(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.f(q.A(0,r))
if(p!==q.gi(q))throw A.d(A.F(q))}return s.charCodeAt(0)==0?s:s}},
aG(a){return this.a2(0,"")}}
A.bl.prototype={
aO(a,b,c,d){var t,s=this.b
A.c5(s,"start")
t=this.c
if(t!=null){A.c5(t,"end")
if(s>t)throw A.d(A.U(s,0,t,"start",null))}},
gaV(){var t=J.X(this.a),s=this.c
if(s==null||s>t)return t
return s},
gb2(){var t=J.X(this.a),s=this.b
if(s>t)return t
return s},
gi(a){var t,s=J.X(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
A(a,b){var t=this,s=t.gb2()+b
if(b<0||s>=t.gaV())throw A.d(A.cv(b,t.gi(0),t,"index"))
return J.bE(t.a,s)}}
A.am.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=J.aN(r),p=q.gi(r)
if(s.b!==p)throw A.d(A.F(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.A(r,t);++s.c
return!0},
$in:1}
A.an.prototype={
gn(a){return new A.b9(J.W(this.a),this.b,A.j(this).h("b9<1,2>"))},
gi(a){return J.X(this.a)},
gt(a){return J.dC(this.a)},
A(a,b){return this.b.$1(J.bE(this.a,b))}}
A.aW.prototype={$ii:1}
A.b9.prototype={
j(){var t=this,s=t.b
if(s.j()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$in:1}
A.a2.prototype={
gi(a){return J.X(this.a)},
A(a,b){return this.b.$1(J.bE(this.a,b))}}
A.Q.prototype={
gn(a){return new A.E(J.W(this.a),this.b,this.$ti.h("E<1>"))}}
A.E.prototype={
j(){var t,s
for(t=this.a,s=this.b;t.j();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$in:1}
A.bc.prototype={
gaq(){var t,s,r
for(t=this.a,s=0;s<2;++s){r=t[s]
if(r!=null)return r}return null},
gt(a){return this.gaq()==null},
gH(a){return this.gaq()!=null},
gn(a){var t=this.a
return new A.bd(new J.Y(t,2,A.x(t).h("Y<1>")),this.$ti.h("bd<1>"))}}
A.bd.prototype={
j(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gm(){var t=this.b
return t==null?A.ae(A.bP()):t},
$in:1}
A.aX.prototype={
gi(a){return J.X(this.a)},
gt(a){return J.dC(this.a)},
gH(a){return J.e6(this.a)},
A(a,b){return new A.z(b+this.b,J.bE(this.a,b))},
gn(a){return new A.ak(J.W(this.a),this.b,A.j(this).h("ak<1>"))}}
A.aV.prototype={$ii:1}
A.ak.prototype={
j(){if(++this.c>=0&&this.a.j())return!0
this.c=-2
return!1},
gm(){var t=this.c
return t>=0?new A.z(this.b+t,this.a.gm()):A.ae(A.bP())},
$in:1}
A.aE.prototype={}
A.bh.prototype={
gi(a){return J.X(this.a)},
A(a,b){var t=this.a,s=J.aN(t)
return s.A(t,s.gi(t)-1-b)}}
A.bA.prototype={}
A.z.prototype={$r:"+(1,2)",$s:1}
A.aS.prototype={
ad(a,b,c){var t=A.j(this)
return A.en(this,t.c,t.y[1],b,c)},
gt(a){return this.gi(this)===0},
k(a){return A.dK(this)},
gaC(){return new A.aK(this.bb(),A.j(this).h("aK<N<1,2>>"))},
bb(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gaC(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gJ(),p=p.gn(p),o=A.j(t),n=o.y[1],o=o.h("N<1,2>")
case 2:if(!p.j()){s=3
break}m=p.gm()
l=t.u(0,m)
s=4
return a.b=new A.N(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$iM:1}
A.aU.prototype={
gi(a){return this.b.length},
gau(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
b6(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
u(a,b){if(!this.b6(b))return null
return this.b[this.a[b]]},
D(a,b){var t,s,r,q
this.$ti.h("~(1,2)").a(b)
t=this.gau()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gJ(){return new A.bq(this.gau(),this.$ti.h("bq<1>"))}}
A.bq.prototype={
gi(a){return this.a.length},
gt(a){return 0===this.a.length},
gH(a){return 0!==this.a.length},
gn(a){var t=this.a
return new A.ar(t,t.length,this.$ti.h("ar<1>"))}}
A.ar.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$in:1}
A.aT.prototype={
l(a,b){A.j(this).c.a(b)
A.fN()}}
A.a_.prototype={
gi(a){return this.b},
gt(a){return this.b===0},
gH(a){return this.b!==0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.ar(t,t.length,s.$ti.h("ar<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bi.prototype={}
A.cJ.prototype={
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
A.bf.prototype={
k(a){return"Null check operator used on a null value"}}
A.bT.prototype={
k(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.ce.prototype={
k(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.cE.prototype={
k(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.a5.prototype={
k(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.fi(s==null?"unknown":s)+"'"},
$iaj:1,
gbq(){return this},
$C:"$1",
$R:1,
$D:null}
A.bI.prototype={$C:"$0",$R:0}
A.bJ.prototype={$C:"$2",$R:2}
A.cc.prototype={}
A.c9.prototype={
k(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.fi(t)+"'"}}
A.aD.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aD))return!1
return this.$_target===b.$_target&&this.a===b.a},
gB(a){return(A.fc(this.a)^A.c2(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.c3(this.a)+"'")}}
A.c7.prototype={
k(a){return"RuntimeError: "+this.a}}
A.a1.prototype={
gi(a){return this.a},
gt(a){return this.a===0},
gJ(){return new A.al(this,A.j(this).h("al<1>"))},
M(a,b){A.j(this).h("M<1,2>").a(b).D(0,new A.cx(this))},
u(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.bf(b)},
bf(a){var t,s,r=this.d
if(r==null)return null
t=r[this.aE(a)]
s=this.aF(t,a)
if(s<0)return null
return t[s].b},
E(a,b,c){var t,s,r=this,q=A.j(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.al(t==null?r.b=r.aa():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.al(s==null?r.c=r.aa():s,b,c)}else r.bg(b,c)},
bg(a,b){var t,s,r,q,p=this,o=A.j(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aa()
s=p.aE(a)
r=t[s]
if(r==null)t[s]=[p.ab(a,b)]
else{q=p.aF(r,a)
if(q>=0)r[q].b=b
else r.push(p.ab(a,b))}},
bi(a,b){var t=this.aZ(this.b,b)
return t},
D(a,b){var t,s,r=this
A.j(r).h("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.F(r))
t=t.c}},
al(a,b,c){var t,s=A.j(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.ab(b,c)
else t.b=c},
aZ(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.b5(t)
delete a[b]
return t.b},
av(){this.r=this.r+1&1073741823},
ab(a,b){var t=this,s=A.j(t),r=new A.cB(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.av()
return r},
b5(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.av()},
aE(a){return J.V(a)&1073741823},
aF(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bD(a[s].a,b))return s
return-1},
k(a){return A.dK(this)},
aa(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$iem:1}
A.cx.prototype={
$2(a,b){var t=this.a,s=A.j(t)
t.E(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.j(this.a).h("~(1,2)")}}
A.cB.prototype={}
A.al.prototype={
gi(a){return this.a.a},
gt(a){return this.a.a===0},
gn(a){var t=this.a
return new A.b6(t,t.r,t.e,this.$ti.h("b6<1>"))}}
A.b6.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.F(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$in:1}
A.b8.prototype={
gi(a){return this.a.a},
gt(a){return this.a.a===0},
gn(a){var t=this.a
return new A.b7(t,t.r,t.e,this.$ti.h("b7<1>"))}}
A.b7.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.F(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$in:1}
A.b4.prototype={
gi(a){return this.a.a},
gt(a){return this.a.a===0},
gn(a){var t=this.a
return new A.b5(t,t.r,t.e,this.$ti.h("b5<1,2>"))}}
A.b5.prototype={
gm(){var t=this.d
t.toString
return t},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.F(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.N(t.a,t.b,s.$ti.h("N<1,2>"))
s.c=t.c
return!0}},
$in:1}
A.dr.prototype={
$1(a){return this.a(a)},
$S:5}
A.ds.prototype={
$2(a,b){return this.a(a,b)},
$S:9}
A.dt.prototype={
$1(a){return this.a(A.o(a))},
$S:10}
A.au.prototype={
k(a){return this.aA(!1)},
aA(a){var t,s,r,q,p,o=this.aX(),n=this.ar(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.b(n,r)
p=n[r]
m=a?m+A.ex(p):m+A.f(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
aX(){var t,s=this.$s
while($.cT.length<=s)B.b.l($.cT,null)
t=$.cT[s]
if(t==null){t=this.aR()
B.b.E($.cT,s,t)}return t},
aR(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.m(new Array(m),u.I)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.b.E(l,r,s[t])}}l=A.fZ(l,!1,u.K)
l.$flags=3
return l}}
A.aJ.prototype={
ar(){return[this.a,this.b]},
S(a,b){if(b==null)return!1
return b instanceof A.aJ&&this.$s===b.$s&&J.bD(this.a,b.a)&&J.bD(this.b,b.b)},
gB(a){return A.ep(this.$s,this.a,this.b,B.i)}}
A.aG.prototype={
k(a){return"RegExp/"+this.a+"/"+this.b.flags},
gaw(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.ej(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
I(a){var t=this.b.exec(a)
if(t==null)return null
return new A.br(t)},
bd(a){A.o(a)
return this.b.test(a)},
ac(a,b,c){var t=b.length
if(c>t)throw A.d(A.U(c,0,t,null,null))
return new A.cf(this,b,c)},
q(a,b){return this.ac(0,b,0)},
ao(a,b){var t,s=this.gaw()
if(s==null)s=A.dS(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.br(t)},
$ic_:1,
$idL:1}
A.br.prototype={
gak(){return this.b.index},
gR(){var t=this.b
return t.index+t[0].length},
u(a,b){var t=this.b
if(!(b<t.length))return A.b(t,b)
return t[b]},
$iT:1,
$iap:1}
A.cf.prototype={
gn(a){return new A.R(this.a,this.b,this.c)}}
A.R.prototype={
gm(){var t=this.d
return t==null?u.F.a(t):t},
j(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.ao(m,t)
if(q!=null){n.d=q
p=q.gR()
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
$in:1}
A.cb.prototype={
gR(){return this.a+this.c.length},
u(a,b){if(b!==0)A.ae(A.ey(b,null))
return this.c},
$iT:1,
gak(){return this.a}}
A.cl.prototype={
gn(a){return new A.cm(this.a,this.b,this.c)}}
A.cm.prototype={
j(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.cb(t,p)
r.c=s===r.c?s+1:s
return!0},
gm(){var t=this.d
t.toString
return t},
$in:1}
A.bb.prototype={}
A.aH.prototype={
gi(a){return a.length},
$ib0:1}
A.ba.prototype={$ii:1,$ic:1,$iu:1}
A.bX.prototype={
gL(a){return B.a1},
u(a,b){A.eY(b,a,a.length)
return a[b]},
$iG:1}
A.bY.prototype={
gL(a){return B.a3},
gi(a){return a.length},
u(a,b){A.eY(b,a,a.length)
return a[b]},
$iG:1,
$idO:1}
A.bs.prototype={}
A.bt.prototype={}
A.O.prototype={
h(a){return A.bz(v.typeUniverse,this,a)},
C(a){return A.eR(v.typeUniverse,this,a)}}
A.ch.prototype={}
A.cU.prototype={
k(a){return A.H(this.a,null)}}
A.cg.prototype={
k(a){return this.a}}
A.bv.prototype={}
A.av.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
b0(a,b){var t,s,r
a=A.bB(a)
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
p.d=null}r=p.b0(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.eM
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
p.a=A.eM
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.d(A.h5("sync*"))}return!1},
bs(a){var t,s,r=this
if(a instanceof A.aK){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.b.l(s,r.a)
r.a=t
return 2}else{r.d=J.W(a)
return 2}},
$in:1}
A.aK.prototype={
gn(a){return new A.av(this.a(),this.$ti.h("av<1>"))}}
A.ca.prototype={}
A.ac.prototype={
gn(a){var t=this,s=new A.as(t,t.r,A.j(t).h("as<1>"))
s.c=t.e
return s},
gi(a){return this.a},
gt(a){return this.a===0},
gH(a){return this.a!==0},
v(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.g.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.g.a(s[b])!=null}else return this.aS(b)},
aS(a){var t=this.d
if(t==null)return!1
return this.ap(t[this.an(a)],a)>=0},
l(a,b){var t,s,r=this
A.j(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.am(t==null?r.b=A.dP():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.am(s==null?r.c=A.dP():s,b)}else return r.aP(b)},
aP(a){var t,s,r,q=this
A.j(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.dP()
s=q.an(a)
r=t[s]
if(r==null)t[s]=[q.a6(a)]
else{if(q.ap(r,a)>=0)return!1
r.push(q.a6(a))}return!0},
am(a,b){A.j(this).c.a(b)
if(u.g.a(a[b])!=null)return!1
a[b]=this.a6(b)
return!0},
a6(a){var t=this,s=new A.ck(A.j(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
an(a){return J.V(a)&1073741823},
ap(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bD(a[s].a,b))return s
return-1}}
A.ck.prototype={}
A.as.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.d(A.F(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.h("1?").a(s.a)
t.c=s.b
return!0}},
$in:1}
A.D.prototype={
gn(a){return new A.am(a,this.gi(a),A.aA(a).h("am<D.E>"))},
A(a,b){return this.u(a,b)},
gt(a){return this.gi(a)===0},
gH(a){return!this.gt(a)},
bk(a){var t,s=A.fX(A.aA(a).h("D.E"))
for(t=0;t<this.gi(a);++t)s.l(0,this.u(a,t))
return s},
a0(a,b){return new A.Z(a,A.aA(a).h("@<D.E>").C(b).h("Z<1,2>"))},
k(a){return A.dE(a,"[","]")}}
A.w.prototype={
ad(a,b,c){var t=A.j(this)
return A.en(this,t.h("w.K"),t.h("w.V"),b,c)},
D(a,b){var t,s,r,q=A.j(this)
q.h("~(w.K,w.V)").a(b)
for(t=this.gJ(),t=t.gn(t),q=q.h("w.V");t.j();){s=t.gm()
r=this.u(0,s)
b.$2(s,r==null?q.a(r):r)}},
gi(a){var t=this.gJ()
return t.gi(t)},
gt(a){var t=this.gJ()
return t.gt(t)},
k(a){return A.dK(this)},
$iM:1}
A.cD.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.f(a)
s.a=(s.a+=t)+": "
t=A.f(b)
s.a+=t},
$S:6}
A.a9.prototype={
gt(a){return this.gi(this)===0},
gH(a){return this.gi(this)!==0},
M(a,b){var t
A.j(this).h("c<1>").a(b)
for(t=b.gn(b);t.j();)this.l(0,t.gm())},
k(a){return A.dE(this,"{","}")},
N(a,b){var t
A.j(this).h("t(1)").a(b)
for(t=this.gn(this);t.j();)if(b.$1(t.gm()))return!0
return!1},
A(a,b){var t,s
A.c5(b,"index")
t=this.gn(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.d(A.cv(b,b-s,this,"index"))},
$ii:1,
$ic:1,
$ic8:1}
A.bu.prototype={}
A.ci.prototype={
u(a,b){var t,s=this.b
if(s==null)return this.c.u(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aY(b):t}},
gi(a){return this.b==null?this.c.a:this.Z().length},
gt(a){return this.gi(0)===0},
gJ(){if(this.b==null){var t=this.c
return new A.al(t,A.j(t).h("al<1>"))}return new A.cj(this)},
D(a,b){var t,s,r,q,p=this
u.cQ.a(b)
if(p.b==null)return p.c.D(0,b)
t=p.Z()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.d_(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.d(A.F(p))}},
Z(){var t=u.aL.a(this.c)
if(t==null)t=this.c=A.m(Object.keys(this.a),u.s)
return t},
aY(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.d_(this.a[a])
return this.b[a]=t}}
A.cj.prototype={
gi(a){return this.a.gi(0)},
A(a,b){var t=this.a
if(t.b==null)t=t.gJ().A(0,b)
else{t=t.Z()
if(!(b>=0&&b<t.length))return A.b(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gJ()
t=t.gn(t)}else{t=t.Z()
t=new J.Y(t,t.length,A.x(t).h("Y<1>"))}return t}}
A.cY.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:true})
return t}catch(s){}return null},
$S:7}
A.cX.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:false})
return t}catch(s){}return null},
$S:7}
A.bH.prototype={
bh(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",b="Invalid base64 encoding length ",a=a2.length,a0=A.c6(0,null,a),a1=$.e5()
for(t=a1.length,s=null,r=0,q=-1,p=-1,o=0,n=0;n<a0;n=m){m=n+1
if(!(n<a))return A.b(a2,n)
l=a2.charCodeAt(n)
if(l===37){k=m+2
if(k<=a0){if(!(m<a))return A.b(a2,m)
j=A.fb(a2.charCodeAt(m))
i=m+1
if(!(i<a))return A.b(a2,i)
h=A.fb(a2.charCodeAt(i))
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
if(l===61)continue}l=g}if(f!==-2){if(s==null){s=new A.P("")
i=s}else i=s
i.a+=B.a.p(a2,r,n)
e=A.r(l)
i.a+=e
r=m
continue}}throw A.d(A.A("Invalid base64 data",a2,n))}if(s!=null){a=B.a.p(a2,r,a0)
a=s.a+=a
t=a.length
if(q>=0)A.e7(a2,p,a0,q,o,t)
else{d=B.c.a4(t-1,4)+1
if(d===1)throw A.d(A.A(b,a2,a0))
while(d<4){a+="="
s.a=a;++d}}a=s.a
return B.a.aI(a2,0,a0,a.charCodeAt(0)==0?a:a)}if(q>=0)A.e7(a2,p,a0,q,o,a0)
else{d=B.c.a4(a0,4)
if(d===1)throw A.d(A.A(b,a2,a0))
if(d>1)a2=B.a.aI(a2,a0,a0,d===2?"==":"=")}return a2}}
A.cp.prototype={}
A.co.prototype={
W(a){var t,s,r,q=A.c6(0,null,a.length)
if(0===q)return new Uint8Array(0)
t=new A.cM()
s=t.b7(a,0,q)
s.toString
r=t.a
if(r<-1)A.ae(A.A("Missing padding character",a,q))
if(r>0)A.ae(A.A("Invalid length, must be multiple of four",a,q))
t.a=-1
return s}}
A.cM.prototype={
b7(a,b,c){var t,s=this,r=s.a
if(r<0){s.a=A.eE(a,b,c,r)
return null}if(b===c)return new Uint8Array(0)
t=A.h9(a,b,c,r)
s.a=A.hb(a,b,c,t,0,s.a)
return t}}
A.aR.prototype={}
A.bL.prototype={}
A.cu.prototype={
k(a){return"unknown"}}
A.ct.prototype={
aT(a,b,c){var t,s,r,q
for(t=a.length,s=b,r=null;s<c;++s){if(!(s<t))return A.b(a,s)
switch(a[s]){case"&":q="&amp;"
break
case'"':q="&quot;"
break
case"'":q="&#39;"
break
case"<":q="&lt;"
break
case">":q="&gt;"
break
case"/":q="&#47;"
break
default:q=null}if(q!=null){if(r==null)r=new A.P("")
if(s>b)r.a+=B.a.p(a,b,s)
r.a+=q
b=s+1}}if(r==null)return null
if(c>b){t=B.a.p(a,b,c)
r.a+=t}t=r.a
return t.charCodeAt(0)==0?t:t}}
A.b3.prototype={
k(a){var t=A.bM(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.bV.prototype={
k(a){return"Cyclic error in JSON stringify"}}
A.bU.prototype={
aB(a,b){var t=A.i4(a,this.gb9().a)
return t},
af(a,b){var t=A.hd(a,this.gba().b,null)
return t},
gba(){return B.K},
gb9(){return B.J}}
A.cz.prototype={}
A.cy.prototype={}
A.cR.prototype={
aL(a){var t,s,r,q,p,o,n=a.length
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
a5(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.d(new A.bV(a,null))}B.b.l(t,a)},
a3(a){var t,s,r,q,p=this
if(p.aK(a))return
p.a5(a)
try{t=p.b.$1(a)
if(!p.aK(t)){r=A.ek(a,null,p.gaz())
throw A.d(r)}r=p.a
if(0>=r.length)return A.b(r,-1)
r.pop()}catch(q){s=A.e3(q)
r=A.ek(a,s,p.gaz())
throw A.d(r)}},
aK(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.G.k(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.aL(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.a5(a)
r.bo(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return!0}else if(u.G.b(a)){r.a5(a)
s=r.bp(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return s}else return!1},
bo(a){var t,s,r=this.c
r.a+="["
t=J.aN(a)
if(t.gH(a)){this.a3(t.u(a,0))
for(s=1;s<t.gi(a);++s){r.a+=","
this.a3(t.u(a,s))}}r.a+="]"},
bp(a){var t,s,r,q,p,o,n=this,m={}
if(a.gt(a)){n.c.a+="{}"
return!0}t=a.gi(a)*2
s=A.fY(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.D(0,new A.cS(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.aL(A.o(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.b(s,o)
n.a3(s[o])}q.a+="}"
return!0}}
A.cS.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.b.E(t,s.a++,a)
B.b.E(t,s.a++,b)},
$S:6}
A.cQ.prototype={
gaz(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.cA.prototype={
W(a){var t,s,r,q,p=A.m([],u.s),o=a.length
for(t=0,s=0,r=0;r<o;++r,s=q){q=a.charCodeAt(r)
if(q!==13){if(q!==10)continue
if(s===13){t=r+1
continue}}B.b.l(p,B.a.p(a,t,r))
t=r+1}if(t<o)B.b.l(p,B.a.p(a,t,o))
return p}}
A.cL.prototype={
W(a){return new A.cW(this.a).aU(u.L.a(a),0,null,!0)}}
A.cW.prototype={
aU(a,b,c,d){var t,s,r,q,p,o,n,m=this
u.L.a(a)
t=A.c6(b,c,a.length)
if(b===t)return""
if(a instanceof Uint8Array){s=a
r=s
q=0}else{r=A.hu(a,b,t)
t-=b
q=b
b=0}if(t-b>=15){p=m.a
o=A.ht(p,r,b,t)
if(o!=null){if(!p)return o
if(o.indexOf("\ufffd")<0)return o}}o=m.a7(r,b,t,!0)
p=m.b
if((p&1)!==0){n=A.hv(p)
m.b=0
throw A.d(A.A(n,a,q+m.c))}return o},
a7(a,b,c,d){var t,s,r=this
if(c-b>1000){t=B.c.b3(b+c,2)
s=r.a7(a,b,t,!1)
if((r.b&1)!==0)return s
return s+r.a7(a,t,c,d)}return r.b8(a,b,c,d)},
b8(a,b,c,a0){var t,s,r,q,p,o,n,m,l=this,k="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",j=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",i=65533,h=l.b,g=l.c,f=new A.P(""),e=b+1,d=a.length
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
f.a+=q}else{q=A.h7(a,e,o)
f.a+=q}if(o===c)break A
e=p}else e=p}if(a0&&h>32)if(s){d=A.r(i)
f.a+=d}else{l.b=77
l.c=c
return""}l.b=h
l.c=g
d=f.a
return d.charCodeAt(0)==0?d:d}}
A.ai.prototype={
S(a,b){var t
if(b==null)return!1
t=!1
if(b instanceof A.ai)if(this.a===b.a)t=this.b===b.b
return t},
gB(a){return A.ep(this.a,this.b,B.i,B.i)},
P(a,b){var t
u.k.a(b)
t=B.c.P(this.a,b.a)
if(t!==0)return t
return B.c.P(this.b,b.b)},
k(a){var t=this,s=A.ee(A.c1(t)),r=A.a0(A.ev(t)),q=A.a0(A.er(t)),p=A.a0(A.es(t)),o=A.a0(A.eu(t)),n=A.a0(A.ew(t)),m=A.cr(A.et(t)),l=t.b,k=l===0?"":A.cr(l)
return s+"-"+r+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
bj(){var t=this,s=A.c1(t)>=-9999&&A.c1(t)<=9999?A.ee(A.c1(t)):A.fO(A.c1(t)),r=A.a0(A.ev(t)),q=A.a0(A.er(t)),p=A.a0(A.es(t)),o=A.a0(A.eu(t)),n=A.a0(A.ew(t)),m=A.cr(A.et(t)),l=t.b,k=l===0?"":A.cr(l)
return s+"-"+r+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$iS:1}
A.cN.prototype={
k(a){return this.aW()}}
A.p.prototype={}
A.bF.prototype={
k(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bM(t)
return"Assertion failed"}}
A.bm.prototype={}
A.af.prototype={
ga9(){return"Invalid argument"+(!this.a?"(s)":"")},
ga8(){return""},
k(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.ga9()+r+p
if(!t.a)return o
return o+t.ga8()+": "+A.bM(t.gag())},
gag(){return this.b}}
A.bg.prototype={
gag(){return A.eW(this.b)},
ga9(){return"RangeError"},
ga8(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.f(r):""
else if(r==null)t=": Not greater than or equal to "+A.f(s)
else if(r>s)t=": Not in inclusive range "+A.f(s)+".."+A.f(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.f(s)
return t}}
A.bN.prototype={
gag(){return A.bB(this.b)},
ga9(){return"RangeError"},
ga8(){if(A.bB(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gi(a){return this.f}}
A.bn.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.cd.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.bk.prototype={
k(a){return"Bad state: "+this.a}}
A.bK.prototype={
k(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bM(t)+"."}}
A.bZ.prototype={
k(a){return"Out of Memory"},
$ip:1}
A.bj.prototype={
k(a){return"Stack Overflow"},
$ip:1}
A.cO.prototype={
k(a){return"Exception: "+this.a}}
A.cs.prototype={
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
l=""}return h+m+B.a.p(f,j,k)+l+"\n"+B.a.U(" ",g-j+m.length)+"^\n"}else return g!=null?h+(" (at offset "+A.f(g)+")"):h}}
A.c.prototype={
a0(a,b){return A.ec(this,A.j(this).h("c.E"),b)},
a2(a,b){var t,s,r=this.gn(this)
if(!r.j())return""
t=J.a4(r.gm())
if(!r.j())return t
if(b.length===0){s=t
do s+=J.a4(r.gm())
while(r.j())}else{s=t
do s=s+b+J.a4(r.gm())
while(r.j())}return s.charCodeAt(0)==0?s:s},
gi(a){var t,s=this.gn(this)
for(t=0;s.j();)++t
return t},
gt(a){return!this.gn(this).j()},
gH(a){return!this.gt(this)},
A(a,b){var t,s
A.c5(b,"index")
t=this.gn(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.d(A.cv(b,b-s,this,"index"))},
k(a){return A.fR(this,"(",")")}}
A.N.prototype={
k(a){return"MapEntry("+A.f(this.a)+": "+A.f(this.b)+")"}}
A.be.prototype={
gB(a){return A.l.prototype.gB.call(this,0)},
k(a){return"null"}}
A.l.prototype={$il:1,
S(a,b){return this===b},
gB(a){return A.c2(this)},
k(a){return"Instance of '"+A.c3(this)+"'"},
gL(a){return A.iy(this)},
toString(){return this.k(this)}}
A.P.prototype={
gi(a){return this.a.length},
k(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ih6:1}
A.C.prototype={
aW(){return"Severity."+this.b}}
A.h.prototype={
gai(){var t,s=this.f
if(s==null)s=""
else{t=this.r
s=t==null?s:s+":"+A.f(t)}return s},
aJ(){var t=this
return A.cC(["id",t.a,"severity",t.b.b,"title",t.c,"why",t.d,"fix",t.e,"file",t.f,"line",t.r],u.N,u.X)}}
A.ao.prototype={
gX(){var t,s,r=this,q=r.e
if(q===$){t=r.d.$1("pubspec.yaml")
s=A.h3(t==null?"":t)
r.e!==$&&A.fh()
r.e=s
q=s}return q},
gae(){var t,s,r,q,p,o,n=this,m=n.f
if(m===$){t=u.N
t=A.dH(t,t)
for(s=n.b,r=A.x(s),q=r.h("t(1)").a(u.Q.a(new A.cF())),s=B.b.gn(s),r=new A.E(s,q,r.h("E<1>")),q=n.d;r.j();){p=s.gm()
o=q.$1(p)
if(o!=null)t.E(0,p,A.dA(o))}n.f!==$&&A.fh()
n.f=t
m=t}return m}}
A.cG.prototype={
$1(a){var t=this.a
return t.$ti.h("4?").a(t.a.u(0,A.o(a)))},
$S:11}
A.cF.prototype={
$1(a){A.o(a)
return B.a.F(a,"lib/")&&B.a.G(a,".dart")},
$S:0}
A.c4.prototype={
k(a){return this.a}}
A.cH.prototype={}
A.dj.prototype={
$1(a){return u.Z.a(a).b===this.a},
$S:8}
A.dq.prototype={
$1(a){var t=A.f(a),s=B.w.aT(t,0,t.length)
return s==null?t:s},
$S:12}
A.dn.prototype={
$1(a){u.v.a(a)
return"<div><strong>"+A.f(this.a.u(0,a))+"</strong> "+a.b+"</div>"},
$S:13}
A.dp.prototype={
$1(a){var t,s,r,q
u.Z.a(a)
t=a.b.b
s=this.a
r=A.f(s.$1(a.c))
q=a.f==null?"":" \xb7 <code>"+A.f(s.$1(a.gai()))+"</code>"
return'<article class="'+t+'">\n<h3>'+r+"</h3>\n<p><strong>"+t.toUpperCase()+"</strong> \xb7 "+a.a+q+"</p>\n<p>"+A.f(s.$1(a.d))+"</p><p><strong>Fix:</strong> "+A.f(s.$1(a.e))+"</p>\n</article>"},
$S:14}
A.d2.prototype={
$1(a){return B.a.G(A.o(a),".rules")},
$S:0}
A.d3.prototype={
$1(a){A.dT(a)
return a!=null&&B.a.v(a,"=**}")},
$S:15}
A.d1.prototype={
$4(a,b,c,d){return new A.h(a,b,c,d,"Scope access to the owner, e.g. `allow read, write: if request.auth != null && request.auth.uid == userId;`, then test the rules in the Firebase emulator.",this.a,B.a.q("\n",B.a.p(this.b,0,this.c.b.index)).gi(0)+1)},
$S:16}
A.d0.prototype={
$1(a){return B.a.G(A.o(a),"database.rules.json")},
$S:0}
A.d5.prototype={
$1(a){A.o(a)
return B.a.F(a,"supabase/migrations/")&&B.a.G(a,".sql")},
$S:0}
A.d7.prototype={
$1(a){var t=A.dz(a,'"',"").toLowerCase()
return B.a.v(t,".")?t:"public."+t},
$S:2}
A.d6.prototype={
$1(a){var t=u.F.a(a).b
if(1>=t.length)return A.b(t,1)
t=t[1]
t.toString
return this.a.$1(t)},
$S:17}
A.db.prototype={
$2(a,b){var t,s,r,q
A.o(a)
A.o(b)
for(t=this.a.q(0,b),t=new A.R(t.a,t.b,t.c),s=this.b,r=u.F;t.j();){q=t.d
B.b.l(s,new A.h("SEC004",B.e,"TLS certificate checks are disabled","Anyone on the same Wi-Fi can read and alter your users' traffic, including passwords.","Delete the badCertificateCallback override. If a test server needs it, guard it with kDebugMode.",a,B.a.q("\n",B.a.p(b,0,(q==null?r.a(q):q).b.index)).gi(0)+1))}q=this.c.I(b)
if(q!=null)B.b.l(s,new A.h("SEC005",B.f,"Unencrypted http:// URL","Traffic can be read or modified, and release builds on Android and iOS block cleartext by default.","Switch the endpoint to https://.",a,B.a.q("\n",B.a.p(b,0,q.b.index)).gi(0)+1))},
$S:3}
A.d4.prototype={
$1(a){var t=a.u(0,0)
t.toString
return B.a.U("\n",B.a.q("\n",t).gi(0))},
$S:18}
A.da.prototype={
$6(a,b,c,d,e,f){var t=this.a,s=A.k(a,!0).I(t)
if(s!=null)B.b.l(this.b,new A.h(b,c,d,e,f,"android/app/src/main/AndroidManifest.xml",B.a.q("\n",B.a.p(t,0,s.b.index)).gi(0)+1))},
$S:19}
A.d9.prototype={
$1(a){A.o(a)
return B.a.F(a,"firebase_")||B.a.F(a,"cloud_")||B.a0.v(0,a)},
$S:0}
A.dc.prototype={
$1(a){A.o(a)
return B.a.F(a,"test/")&&B.a.G(a,"_test.dart")},
$S:0}
A.dd.prototype={
$2(a,b){var t,s,r,q
A.o(a)
A.o(b)
for(t=A.k("(?<![\\w.])print\\(",!0).q(0,b),t=new A.R(t.a,t.b,t.c),s=this.a,r=u.F;t.j();){q=t.d
if(q==null)q=r.a(q);++s.a
if(s.c==null)s.c=a
if(s.b==null)s.b=B.a.q("\n",B.a.p(b,0,q.b.index)).gi(0)+1}},
$S:3}
A.d8.prototype={
$1(a){var t
A.o(a)
t=this.a
return B.a.F(a,t)&&!B.a.v(B.a.T(a,t.length),"/")},
$S:0}
A.de.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l
A.o(a)
A.o(b)
t=this.a
s=new A.di(t,a,b)
for(r=$.fz(),q=0;q<7;++q){p=r[q]
o=p.b.I(b)
if(o!=null)s.$2(p.a,o.b.index)}for(r=$.fy().q(0,b),r=new A.R(r.a,r.b,r.c),p=u.F;r.j();){o=r.d
n=(o==null?p.a(o):o).b
if(1>=n.length)return A.b(n,1)
m=n[1]
m.toString
if(A.i_(m)){s.$2("Supabase service_role key",n.index)
break}}l=$.fx().I(b)
if(l!=null&&!B.a.G(a,"firebase_options.dart")&&!B.a.G(a,"google-services.json"))B.b.l(t,new A.h("SEC008",B.f,"Google API key in app code","Firebase client keys are public by design, but a Gemini or Maps key without restrictions can be billed to you by anyone.","In Google Cloud Console restrict the key to your app and to the APIs it needs. Move AI keys behind a backend.",a,B.a.q("\n",B.a.p(b,0,l.b.index)).gi(0)+1))},
$S:3}
A.di.prototype={
$2(a,b){return B.b.l(this.a,new A.h("SEC001",B.e,"Hardcoded "+a+" ships inside the app","Anyone can unpack your APK or IPA, read this value and use it at your expense.","Revoke this key now, then call the service from your own backend or an Edge/Cloud Function so the key never reaches the device.",this.b,B.a.q("\n",B.a.p(this.c,0,b)).gi(0)+1))},
$S:20}
A.df.prototype={
$1(a){A.o(a)
return B.a.G(a,".jks")||B.a.G(a,".keystore")||a==="android/key.properties"},
$S:0}
A.dg.prototype={
$1(a){return B.a.Y(A.o(a))},
$S:2}
A.dh.prototype={
$1(a){var t,s,r
A.o(a)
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
A.dx.prototype={
$1(a){return!this.a.v(0,u.Z.a(a).a)},
$S:8}
A.dy.prototype={
$2(a,b){var t,s=u.Z
s.a(a)
s.a(b)
t=B.c.P(a.b.a,b.b.a)
return t!==0?t:B.a.P(a.gai(),b.gai())},
$S:21}
A.dv.prototype={
$1(a){return A.i6(A.o(a))},
$S:2};(function aliases(){var t=J.a8.prototype
t.aN=t.k})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1
t(J,"hR","fV",22)
s(A.a_.prototype,"ga1","v",4)
r(A.aG.prototype,"gbc","bd",0)
s(A.ac.prototype,"ga1","v",4)
q(A,"iq","hG",5)
q(A,"ie","ii",1)
q(A,"iL","ik",1)
q(A,"iM","ih",1)
q(A,"iN","ij",1)
q(A,"iO","il",1)
q(A,"iQ","im",1)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.l,null)
r(A.l,[A.dF,J.bO,A.bi,J.Y,A.c,A.aQ,A.w,A.a5,A.p,A.cI,A.am,A.b9,A.E,A.bd,A.ak,A.aE,A.au,A.aS,A.ar,A.a9,A.cJ,A.cE,A.cB,A.b6,A.b7,A.b5,A.aG,A.br,A.R,A.cb,A.cm,A.O,A.ch,A.cU,A.av,A.ca,A.ck,A.as,A.D,A.aR,A.bL,A.cM,A.cu,A.cR,A.cW,A.ai,A.cN,A.bZ,A.bj,A.cO,A.cs,A.N,A.be,A.P,A.h,A.ao,A.c4,A.cH])
r(J.bO,[J.bR,J.aZ,J.b1,J.b_,J.b2,J.aF,J.a6])
r(J.b1,[J.a8,J.q,A.bb])
r(J.a8,[J.c0,J.aq,J.a7])
s(J.bQ,A.bi)
s(J.cw,J.q)
r(J.aF,[J.aY,J.bS])
r(A.c,[A.ab,A.i,A.an,A.Q,A.bc,A.aX,A.bq,A.cf,A.cl,A.aK])
r(A.ab,[A.ag,A.bA])
s(A.bp,A.ag)
s(A.bo,A.bA)
s(A.Z,A.bo)
r(A.w,[A.ah,A.a1,A.ci])
r(A.a5,[A.bJ,A.bI,A.cc,A.dr,A.dt,A.cG,A.cF,A.dj,A.dq,A.dn,A.dp,A.d2,A.d3,A.d1,A.d0,A.d5,A.d7,A.d6,A.d4,A.da,A.d9,A.dc,A.d8,A.df,A.dg,A.dh,A.dx,A.dv])
r(A.bJ,[A.cq,A.cx,A.ds,A.cD,A.cS,A.db,A.dd,A.de,A.di,A.dy])
r(A.p,[A.bW,A.bm,A.bT,A.ce,A.c7,A.cg,A.b3,A.bF,A.af,A.bn,A.cd,A.bk,A.bK])
r(A.i,[A.B,A.al,A.b8,A.b4])
r(A.B,[A.bl,A.a2,A.bh,A.cj])
s(A.aW,A.an)
s(A.aV,A.aX)
s(A.aJ,A.au)
s(A.z,A.aJ)
s(A.aU,A.aS)
r(A.a9,[A.aT,A.bu])
s(A.a_,A.aT)
s(A.bf,A.bm)
r(A.cc,[A.c9,A.aD])
s(A.aH,A.bb)
s(A.bs,A.aH)
s(A.bt,A.bs)
s(A.ba,A.bt)
r(A.ba,[A.bX,A.bY])
s(A.bv,A.cg)
s(A.ac,A.bu)
r(A.bI,[A.cY,A.cX])
r(A.aR,[A.bH,A.bU])
r(A.bL,[A.cp,A.co,A.ct,A.cz,A.cy,A.cL])
s(A.bV,A.b3)
s(A.cQ,A.cR)
s(A.cA,A.ca)
r(A.af,[A.bg,A.bN])
s(A.C,A.cN)
t(A.bA,A.D)
t(A.bs,A.D)
t(A.bt,A.aE)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{e:"int",f9:"double",K:"num",a:"String",t:"bool",be:"Null",u:"List",l:"Object",M:"Map",L:"JSObject"},mangledNames:{},types:["t(a)","u<h>(ao)","a(a)","~(a,a)","t(l?)","@(@)","~(l?,l?)","@()","t(h)","@(@,a)","@(a)","a?(a)","a(l?)","a(C)","a(h)","t(a?)","h(a,C,a,a)","a(ap)","a(T)","~(a,a,C,a,a,a)","~(a,e)","e(h,h)","e(@,@)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.z&&a.b(c.a)&&b.b(c.b)}}
A.hq(v.typeUniverse,JSON.parse('{"a7":"a8","c0":"a8","aq":"a8","bR":{"t":[],"G":[]},"aZ":{"G":[]},"b1":{"L":[]},"a8":{"L":[]},"q":{"u":["1"],"i":["1"],"L":[],"c":["1"]},"bQ":{"bi":[]},"cw":{"q":["1"],"u":["1"],"i":["1"],"L":[],"c":["1"]},"Y":{"n":["1"]},"aF":{"K":[],"S":["K"]},"aY":{"e":[],"K":[],"S":["K"],"G":[]},"bS":{"K":[],"S":["K"],"G":[]},"a6":{"a":[],"S":["a"],"c_":[],"G":[]},"ab":{"c":["2"]},"aQ":{"n":["2"]},"ag":{"ab":["1","2"],"c":["2"],"c.E":"2"},"bp":{"ag":["1","2"],"ab":["1","2"],"i":["2"],"c":["2"],"c.E":"2"},"bo":{"D":["2"],"u":["2"],"ab":["1","2"],"i":["2"],"c":["2"]},"Z":{"bo":["1","2"],"D":["2"],"u":["2"],"ab":["1","2"],"i":["2"],"c":["2"],"D.E":"2","c.E":"2"},"ah":{"w":["3","4"],"M":["3","4"],"w.K":"3","w.V":"4"},"bW":{"p":[]},"i":{"c":["1"]},"B":{"i":["1"],"c":["1"]},"bl":{"B":["1"],"i":["1"],"c":["1"],"c.E":"1","B.E":"1"},"am":{"n":["1"]},"an":{"c":["2"],"c.E":"2"},"aW":{"an":["1","2"],"i":["2"],"c":["2"],"c.E":"2"},"b9":{"n":["2"]},"a2":{"B":["2"],"i":["2"],"c":["2"],"c.E":"2","B.E":"2"},"Q":{"c":["1"],"c.E":"1"},"E":{"n":["1"]},"bc":{"c":["1"],"c.E":"1"},"bd":{"n":["1"]},"aX":{"c":["+(e,1)"],"c.E":"+(e,1)"},"aV":{"aX":["1"],"i":["+(e,1)"],"c":["+(e,1)"],"c.E":"+(e,1)"},"ak":{"n":["+(e,1)"]},"bh":{"B":["1"],"i":["1"],"c":["1"],"c.E":"1","B.E":"1"},"z":{"aJ":[],"au":[]},"aS":{"M":["1","2"]},"aU":{"aS":["1","2"],"M":["1","2"]},"bq":{"c":["1"],"c.E":"1"},"ar":{"n":["1"]},"aT":{"a9":["1"],"c8":["1"],"i":["1"],"c":["1"]},"a_":{"aT":["1"],"a9":["1"],"c8":["1"],"i":["1"],"c":["1"]},"bf":{"p":[]},"bT":{"p":[]},"ce":{"p":[]},"a5":{"aj":[]},"bI":{"aj":[]},"bJ":{"aj":[]},"cc":{"aj":[]},"c9":{"aj":[]},"aD":{"aj":[]},"c7":{"p":[]},"a1":{"w":["1","2"],"em":["1","2"],"M":["1","2"],"w.K":"1","w.V":"2"},"al":{"i":["1"],"c":["1"],"c.E":"1"},"b6":{"n":["1"]},"b8":{"i":["1"],"c":["1"],"c.E":"1"},"b7":{"n":["1"]},"b4":{"i":["N<1,2>"],"c":["N<1,2>"],"c.E":"N<1,2>"},"b5":{"n":["N<1,2>"]},"aJ":{"au":[]},"aG":{"dL":[],"c_":[]},"br":{"ap":[],"T":[]},"cf":{"c":["ap"],"c.E":"ap"},"R":{"n":["ap"]},"cb":{"T":[]},"cl":{"c":["T"],"c.E":"T"},"cm":{"n":["T"]},"bb":{"L":[]},"aH":{"b0":["1"],"L":[]},"ba":{"D":["e"],"u":["e"],"b0":["e"],"i":["e"],"L":[],"c":["e"],"aE":["e"]},"bX":{"D":["e"],"u":["e"],"b0":["e"],"i":["e"],"L":[],"c":["e"],"aE":["e"],"G":[],"D.E":"e"},"bY":{"dO":[],"D":["e"],"u":["e"],"b0":["e"],"i":["e"],"L":[],"c":["e"],"aE":["e"],"G":[],"D.E":"e"},"cg":{"p":[]},"bv":{"p":[]},"av":{"n":["1"]},"aK":{"c":["1"],"c.E":"1"},"ac":{"a9":["1"],"c8":["1"],"i":["1"],"c":["1"]},"as":{"n":["1"]},"w":{"M":["1","2"]},"a9":{"c8":["1"],"i":["1"],"c":["1"]},"bu":{"a9":["1"],"c8":["1"],"i":["1"],"c":["1"]},"ci":{"w":["a","@"],"M":["a","@"],"w.K":"a","w.V":"@"},"cj":{"B":["a"],"i":["a"],"c":["a"],"c.E":"a","B.E":"a"},"bH":{"aR":["u<e>","a"]},"b3":{"p":[]},"bV":{"p":[]},"bU":{"aR":["l?","a"]},"ai":{"S":["ai"]},"e":{"K":[],"S":["K"]},"u":{"i":["1"],"c":["1"]},"K":{"S":["K"]},"dL":{"c_":[]},"ap":{"T":[]},"a":{"S":["a"],"c_":[]},"bF":{"p":[]},"bm":{"p":[]},"af":{"p":[]},"bg":{"p":[]},"bN":{"p":[]},"bn":{"p":[]},"cd":{"p":[]},"bk":{"p":[]},"bK":{"p":[]},"bZ":{"p":[]},"bj":{"p":[]},"P":{"h6":[]},"fQ":{"u":["e"],"i":["e"],"c":["e"]},"dO":{"u":["e"],"i":["e"],"c":["e"]}}'))
A.hp(v.typeUniverse,JSON.parse('{"bA":2,"aH":1,"ca":2,"bu":1,"bL":2}'))
var u=(function rtii(){var t=A.ay
return{U:t("S<@>"),M:t("a_<a>"),k:t("ai"),O:t("i<@>"),C:t("p"),Z:t("h"),_:t("aj"),V:t("c<@>"),Y:t("q<h>"),d:t("q<M<a,l?>>"),I:t("q<l>"),s:t("q<a>"),b:t("q<@>"),o:t("q<a?>"),T:t("aZ"),m:t("L"),R:t("a7"),p:t("b0<@>"),j:t("u<@>"),L:t("u<e>"),G:t("M<@,@>"),J:t("M<a,l?>"),W:t("a2<C,a>"),e:t("a2<a,a>"),t:t("bc<a>"),P:t("be"),K:t("l"),f:t("ao"),a:t("j_"),h:t("+()"),x:t("+(a,e)"),F:t("ap"),q:t("bh<a>"),v:t("C"),N:t("a"),c:t("a(T)"),E:t("a(C)"),l:t("a(a)"),r:t("G"),B:t("aq"),w:t("Q<h>"),y:t("t"),D:t("t(h)"),Q:t("t(a)"),i:t("f9"),S:t("e"),bc:t("ef<be>?"),z:t("L?"),aL:t("u<@>?"),X:t("l?"),aD:t("a?"),A:t("a(T)?"),g:t("ck?"),u:t("t?"),dd:t("f9?"),a3:t("e?"),n:t("K?"),H:t("K"),cQ:t("~(a,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.F=J.bO.prototype
B.b=J.q.prototype
B.c=J.aY.prototype
B.G=J.aF.prototype
B.a=J.a6.prototype
B.H=J.a7.prototype
B.I=J.b1.prototype
B.p=J.c0.prototype
B.j=J.aq.prototype
B.a5=new A.cp()
B.u=new A.bH()
B.v=new A.co()
B.a6=new A.cu()
B.w=new A.ct()
B.k=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.x=function() {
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
B.C=function(getTagFallback) {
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
B.y=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.B=function(hooks) {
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
B.A=function(hooks) {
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
B.z=function(hooks) {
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

B.h=new A.bU()
B.D=new A.cA()
B.E=new A.bZ()
B.i=new A.cI()
B.J=new A.cy(null)
B.K=new A.cz(null)
B.S=t([A.iQ(),A.ie(),A.iL(),A.iM(),A.iN(),A.iO()],A.ay("q<u<h>(ao)>"))
B.n=t([],u.Y)
B.e=new A.C(0,"critical")
B.d=new A.C(1,"high")
B.f=new A.C(2,"medium")
B.t=new A.C(3,"low")
B.o=t([B.e,B.d,B.f,B.t],A.ay("q<C>"))
B.T=t(["android/app/build.gradle.kts","android/app/build.gradle"],u.s)
B.Y={image_picker:0,camera:1,mobile_scanner:2,geolocator:3,record:4,speech_to_text:5,local_auth:6,flutter_contacts:7,flutter_blue_plus:8}
B.R=t(["NSPhotoLibraryUsageDescription"],u.s)
B.m=t(["NSCameraUsageDescription"],u.s)
B.L=t(["NSLocationWhenInUseUsageDescription"],u.s)
B.Q=t(["NSMicrophoneUsageDescription"],u.s)
B.N=t(["NSSpeechRecognitionUsageDescription","NSMicrophoneUsageDescription"],u.s)
B.P=t(["NSFaceIDUsageDescription"],u.s)
B.O=t(["NSContactsUsageDescription"],u.s)
B.M=t(["NSBluetoothAlwaysUsageDescription"],u.s)
B.U=new A.aU(B.Y,[B.R,B.m,B.m,B.L,B.Q,B.N,B.P,B.O,B.M],A.ay("aU<a,u<a>>"))
B.V={".git":0,".dart_tool":1,build:2,Pods:3,".symlinks":4,ephemeral:5,node_modules:6,".gradle":7,".idea":8,".fvm":9,example:10,test_driver:11}
B.q=new A.a_(B.V,12,u.M)
B.X={http:0,dio:1,chopper:2,graphql:3,graphql_flutter:4,web_socket_channel:5,socket_io_client:6}
B.r=new A.a_(B.X,7,u.M)
B.Z={}
B.a_=new A.a_(B.Z,0,u.M)
B.W={google_mobile_ads:0,webview_flutter:1,video_player:2,google_maps_flutter:3,flutter_inappwebview:4,connectivity_plus:5,sentry_flutter:6}
B.a0=new A.a_(B.W,7,u.M)
B.a1=A.e2("fQ")
B.a2=A.e2("l")
B.a3=A.e2("dO")
B.a4=new A.cL(!1)})();(function staticFields(){$.cP=null
$.I=A.m([],u.I)
$.eq=null
$.ea=null
$.e9=null
$.fa=null
$.f7=null
$.fe=null
$.dl=null
$.du=null
$.e_=null
$.cT=A.m([],A.ay("q<u<l>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal,s=hunkHelpers.lazy
t($,"iZ","e4",()=>A.ix("_$dart_dartClosure"))
t($,"jj","fA",()=>A.m([new J.bQ()],A.ay("q<bi>")))
t($,"j0","fj",()=>A.a3(A.cK({
toString:function(){return"$receiver$"}})))
t($,"j1","fk",()=>A.a3(A.cK({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"j2","fl",()=>A.a3(A.cK(null)))
t($,"j3","fm",()=>A.a3(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"j6","fp",()=>A.a3(A.cK(void 0)))
t($,"j7","fq",()=>A.a3(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"j5","fo",()=>A.a3(A.eB(null)))
t($,"j4","fn",()=>A.a3(function(){try{null.$method$}catch(r){return r.message}}()))
t($,"j9","fs",()=>A.a3(A.eB(void 0)))
t($,"j8","fr",()=>A.a3(function(){try{(void 0).$method$}catch(r){return r.message}}()))
t($,"je","fw",()=>A.eo(4096))
t($,"jc","fu",()=>new A.cY().$0())
t($,"jd","fv",()=>new A.cX().$0())
t($,"jb","e5",()=>new Int8Array(A.hI(A.m([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],A.ay("q<e>")))))
s($,"ja","ft",()=>A.eo(0))
t($,"jg","dB",()=>A.fc(B.a2))
t($,"ji","fz",()=>A.m([new A.z("Anthropic API key",A.k("sk-ant-[A-Za-z0-9_\\-]{24,}",!0)),new A.z("OpenAI API key",A.k("\\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_\\-]{32,}",!0)),new A.z("Stripe secret key",A.k("\\b[sr]k_live_[A-Za-z0-9]{20,}",!0)),new A.z("AWS access key",A.k("\\bAKIA[0-9A-Z]{16}\\b",!0)),new A.z("GitHub token",A.k("\\b(?:ghp_[A-Za-z0-9]{36}|github_pat_\\w{40,})",!0)),new A.z("private key",A.k("-----BEGIN (?:RSA |EC )?PRIVATE KEY-----\\s*(?:\\\\n)?[A-Za-z0-9+/]{20}",!0)),new A.z("Supabase secret key",A.k("\\bsb_secret_[A-Za-z0-9_\\-]{20,}",!0))],A.ay("q<+(a,dL)>")))
t($,"jh","fy",()=>A.k("eyJ[A-Za-z0-9_\\-]{10,}\\.(eyJ[A-Za-z0-9_\\-]{10,})\\.[A-Za-z0-9_\\-]{10,}",!0))
t($,"jf","fx",()=>A.k("\\bAIza[0-9A-Za-z_\\-]{35}",!0))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBufferView:A.bb,Int8Array:A.bX,Uint8Array:A.bY})
hunkHelpers.setOrUpdateLeafTags({ArrayBufferView:false,Int8Array:true,Uint8Array:false})
A.aH.$nativeSuperclassTag="ArrayBufferView"
A.bs.$nativeSuperclassTag="ArrayBufferView"
A.bt.$nativeSuperclassTag="ArrayBufferView"
A.ba.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.iJ
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()