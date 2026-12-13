/* 기억 서재 · 라이트판 — 마리나라 엔진용 기억 모듈(비공식)의 화면. MIT License, 원작 Copyright (c) 2026 tlsiddl (github.com/tlsiddl/marinara-memory-module). 함께 묶음: Preact (MIT, (c) 2015-present Jason Miller), @preact/signals (MIT, (c) 2022-present Preact Team). */
"use strict";(()=>{var ql=Object.defineProperty;var Bl=(t,n,a)=>n in t?ql(t,n,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[n]=a;var Ws=(t,n,a)=>Bl(t,typeof n!="symbol"?n+"":n,a);var Nn,Ae,Ys,Da,Dt,Us,Qs,Xs,Ma,Dn,vn,Zs,La,Ta,Ea,eo,In={},Rn=[],Hl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Pn=Array.isArray;function Mt(t,n){for(var a in n)t[a]=n[a];return t}function Ia(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function Ra(t,n,a){var s,i,o,r={};for(o in n)o=="key"?s=n[o]:o=="ref"?i=n[o]:r[o]=n[o];if(arguments.length>2&&(r.children=arguments.length>3?Nn.call(arguments,2):a),typeof t=="function"&&t.defaultProps!=null)for(o in t.defaultProps)r[o]===void 0&&(r[o]=t.defaultProps[o]);return Ln(t,r,s,i,null)}function Ln(t,n,a,s,i){var o={type:t,props:n,key:a,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Ys,__i:-1,__u:0};return i==null&&Ae.vnode!=null&&Ae.vnode(o),o}function z(t){return t.children}function nn(t,n){this.props=t,this.context=n}function qt(t,n){if(n==null)return t.__?qt(t.__,t.__i+1):null;for(var a;n<t.__k.length;n++)if((a=t.__k[n])!=null&&a.__e!=null)return a.__e;return typeof t.type=="function"?qt(t):null}function Vl(t){if(t.__P&&t.__d){var n=t.__v,a=n.__e,s=[],i=[],o=Mt({},n);o.__v=n.__v+1,Ae.vnode&&Ae.vnode(o),Fa(t.__P,o,n,t.__n,t.__P.namespaceURI,32&n.__u?[a]:null,s,a??qt(n),!!(32&n.__u),i),o.__v=n.__v,o.__.__k[o.__i]=o,oo(s,o,i),n.__e=n.__=null,o.__e!=a&&to(o)}}function to(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(n){if(n!=null&&n.__e!=null)return t.__e=t.__c.base=n.__e}),to(t)}function Aa(t){(!t.__d&&(t.__d=!0)&&Dt.push(t)&&!Fn.__r++||Us!=Ae.debounceRendering)&&((Us=Ae.debounceRendering)||Qs)(Fn)}function Fn(){try{for(var t,n=1;Dt.length;)Dt.length>n&&Dt.sort(Xs),t=Dt.shift(),n=Dt.length,Vl(t)}finally{Dt.length=Fn.__r=0}}function no(t,n,a,s,i,o,r,l,m,c,f){var d,u,p,g,h,k,x=s&&s.__k||Rn,E=n.length;for(m=Kl(a,n,x,m,E),d=0;d<E;d++)(p=a.__k[d])!=null&&(u=p.__i!=-1&&x[p.__i]||In,p.__i=d,k=Fa(t,p,u,i,o,r,l,m,c,f),g=p.__e,p.ref&&u.ref!=p.ref&&(u.ref&&Na(u.ref,null,p),f.push(p.ref,p.__c||g,p)),h==null&&g!=null&&(h=g),4&p.__u?(m=ao(p,m,t),u.__e&&(u.__e=null)):typeof p.type=="function"&&k!==void 0?m=k:g&&(m=g.nextSibling),p.__u&=-7);return a.__e=h,m}function Kl(t,n,a,s,i){var o,r,l,m,c,f=a.length,d=f,u=0;for(t.__k=new Array(i),o=0;o<i;o++)(r=n[o])!=null&&typeof r!="boolean"&&typeof r!="function"?(typeof r=="string"||typeof r=="number"||typeof r=="bigint"||r.constructor==String?r=t.__k[o]=Ln(null,r,null,null,null):Pn(r)?r=t.__k[o]=Ln(z,{children:r},null,null,null):r.constructor===void 0&&r.__b>0?r=t.__k[o]=Ln(r.type,r.props,r.key,r.ref?r.ref:null,r.__v):t.__k[o]=r,m=o+u,r.__=t,r.__b=t.__b+1,l=null,(c=r.__i=Wl(r,a,m,d))!=-1&&(d--,(l=a[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>f?u--:i<f&&u++),typeof r.type!="function"&&(r.__u|=4)):c!=m&&(c==m-1?u--:c==m+1?u++:(c>m?u--:u++,r.__u|=4))):t.__k[o]=null;if(d)for(o=0;o<f;o++)(l=a[o])!=null&&(2&l.__u)==0&&(l.__e==s&&(s=qt(l)),lo(l,l));return s}function ao(t,n,a){var s,i;if(typeof t.type=="function"){for(s=t.__k,i=0;s&&i<s.length;i++)s[i]&&(s[i].__=t,n=ao(s[i],n,a));return n}t.__e!=n&&(n&&t.type&&!n.parentNode&&(n=qt(t)),n=a.insertBefore(t.__e,n||null));do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Wl(t,n,a,s){var i,o,r,l=t.key,m=t.type,c=n[a],f=c!=null&&(2&c.__u)==0;if(c===null&&l==null||f&&l==c.key&&m==c.type)return a;if(s>(f?1:0)){for(i=a-1,o=a+1;i>=0||o<n.length;)if((c=n[r=i>=0?i--:o++])!=null&&(2&c.__u)==0&&l==c.key&&m==c.type)return r}return-1}function Js(t,n,a){n[0]=="-"?t.setProperty(n,a??""):t[n]=a==null?"":typeof a!="number"||Hl.test(n)?a:a+"px"}function An(t,n,a,s,i){var o,r;e:if(n=="style")if(typeof a=="string")t.style.cssText=a;else{if(typeof s=="string"&&(t.style.cssText=s=""),s)for(n in s)a&&n in a||Js(t.style,n,"");if(a)for(n in a)s&&a[n]==s[n]||Js(t.style,n,a[n])}else if(n[0]=="o"&&n[1]=="n")o=n!=(n=n.replace(Zs,"$1")),r=n.toLowerCase(),n=r in t||n=="onFocusOut"||n=="onFocusIn"?r.slice(2):n.slice(2),t.l||(t.l={}),t.l[n+o]=a,a?s?a[vn]=s[vn]:(a[vn]=La,t.addEventListener(n,o?Ea:Ta,o)):t.removeEventListener(n,o?Ea:Ta,o);else{if(i=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in t)try{t[n]=a??"";break e}catch{}typeof a=="function"||(a==null||a===!1&&n[4]!="-"?t.removeAttribute(n):t.setAttribute(n,n=="popover"&&a==1?"":a))}}function Gs(t){return function(n){if(this.l){var a=this.l[n.type+t];if(n[Dn]==null)n[Dn]=La++;else if(n[Dn]<a[vn])return;return a(Ae.event?Ae.event(n):n)}}}function Fa(t,n,a,s,i,o,r,l,m,c){var f,d,u,p,g,h,k,x,E,_,v,y,I,M,S,F,K=n.type;if(n.constructor!==void 0)return null;128&a.__u&&(m=!!(32&a.__u),o=[l=n.__e=a.__e]),(f=Ae.__b)&&f(n);e:if(typeof K=="function"){d=r.length;try{if(E=n.props,_=K.prototype&&K.prototype.render,v=(f=K.contextType)&&s[f.__c],y=f?v?v.props.value:f.__:s,a.__c?x=(u=n.__c=a.__c).__=u.__E:(_?n.__c=u=new K(E,y):(n.__c=u=new nn(E,y),u.constructor=K,u.render=Jl),v&&v.sub(u),u.state||(u.state={}),u.__n=s,p=u.__d=!0,u.__h=[],u._sb=[]),_&&u.__s==null&&(u.__s=u.state),_&&K.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Mt({},u.__s)),Mt(u.__s,K.getDerivedStateFromProps(E,u.__s))),g=u.props,h=u.state,u.__v=n,p)_&&K.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),_&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(_&&K.getDerivedStateFromProps==null&&E!==g&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(E,y),n.__v==a.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(E,u.__s,y)===!1){n.__v!=a.__v&&(u.props=E,u.state=u.__s,u.__d=!1),n.__e=a.__e,n.__k=a.__k,n.__k.some(function(C){C&&(C.__=n)}),Rn.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&r.push(u),l=qt(a);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(E,u.__s,y),_&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(g,h,k)})}if(u.context=y,u.props=E,u.__P=t,u.__e=!1,I=Ae.__r,M=0,_)u.state=u.__s,u.__d=!1,I&&I(n),f=u.render(u.props,u.state,u.context),Rn.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,I&&I(n),f=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++M<25);u.state=u.__s,u.getChildContext!=null&&(s=Mt(Mt({},s),u.getChildContext())),_&&!p&&u.getSnapshotBeforeUpdate!=null&&(k=u.getSnapshotBeforeUpdate(g,h)),S=f!=null&&f.type===z&&f.key==null?io(f.props.children):f,l=no(t,Pn(S)?S:[S],n,a,s,i,o,r,l,m,c),u.base=n.__e,n.__u&=-161,u.__h.length&&r.push(u),x&&(u.__E=u.__=null)}catch(C){if(r.length=d,n.__v=null,m||o!=null){if(C.then){for(n.__u|=m?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),n.__e=l}else if(o!=null)for(F=o.length;F--;)Ia(o[F])}else n.__e=a.__e;n.__k==null&&(n.__k=a.__k||[]),C.then||so(n),Ae.__e(C,n,a)}}else o==null&&n.__v==a.__v?(n.__k=a.__k,n.__e=a.__e):l=n.__e=Ul(a.__e,n,a,s,i,o,r,m,c);return(f=Ae.diffed)&&f(n),128&n.__u?void 0:l}function so(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(so))}function oo(t,n,a){for(var s=0;s<a.length;s++)Na(a[s],a[++s],a[++s]);Ae.__c&&Ae.__c(n,t),t.some(function(i){try{t=i.__h,i.__h=[],t.some(function(o){o.call(i)})}catch(o){Ae.__e(o,i.__v)}})}function io(t){return typeof t!="object"||t==null||t.__b>0?t:Pn(t)?t.map(io):t.constructor!==void 0?null:Mt({},t)}function Ul(t,n,a,s,i,o,r,l,m){var c,f,d,u,p,g,h,k=a.props||In,x=n.props,E=n.type;if(E=="svg"?i="http://www.w3.org/2000/svg":E=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((p=o[c])&&"setAttribute"in p==!!E&&(E?p.localName==E:p.nodeType==3)){t=p,o[c]=null;break}}if(t==null){if(E==null)return document.createTextNode(x);t=document.createElementNS(i,E,x.is&&x),l&&(Ae.__m&&Ae.__m(n,o),l=!1),o=null}if(E==null)k===x||l&&t.data==x||(t.data=x);else{if(o=E=="textarea"&&x.defaultValue!=null?null:o&&Nn.call(t.childNodes),!l&&o!=null)for(k={},c=0;c<t.attributes.length;c++)k[(p=t.attributes[c]).name]=p.value;for(c in k)p=k[c],c=="dangerouslySetInnerHTML"?d=p:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||An(t,c,null,p,i);for(c in x)p=x[c],c=="children"?u=p:c=="dangerouslySetInnerHTML"?f=p:c=="value"?g=p:c=="checked"?h=p:l&&typeof p!="function"||k[c]===p||An(t,c,p,k[c],i);if(f)l||d&&(f.__html==d.__html||f.__html==t.innerHTML)||(t.innerHTML=f.__html),n.__k=[];else if(d&&(t.innerHTML=""),no(n.type=="template"?t.content:t,Pn(u)?u:[u],n,a,s,E=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,r,o?o[0]:a.__k&&qt(a,0),l,m),o!=null)for(c=o.length;c--;)Ia(o[c]);l&&E!="textarea"||(c="value",E=="progress"&&g==null?t.removeAttribute("value"):g!=null&&(g!==t[c]||E=="progress"&&!g||E=="option"&&g!=k[c])&&An(t,c,g,k[c],i),c="checked",h!=null&&h!=t[c]&&An(t,c,h,k[c],i))}return t}function Na(t,n,a){try{if(typeof t=="function"){var s=typeof t.__u=="function";s&&t.__u(),s&&n==null||(t.__u=t(n))}else t.current=n}catch(i){Ae.__e(i,a)}}function lo(t,n,a){var s,i;if(Ae.unmount&&Ae.unmount(t),(s=t.ref)&&(s.current&&s.current!=t.__e||Na(s,null,n)),(s=t.__c)!=null){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(o){Ae.__e(o,n)}s.base=s.__P=s.__n=null}if(s=t.__k)for(i=0;i<s.length;i++)s[i]&&lo(s[i],n,a||typeof t.type!="function");a||Ia(t.__e),t.__c=t.__=t.__e=void 0}function Jl(t,n,a){return this.constructor(t,a)}function Pa(t,n,a){var s,i,o,r;n==document&&(n=document.documentElement),Ae.__&&Ae.__(t,n),i=(s=typeof a=="function")?null:a&&a.__k||n.__k,o=[],r=[],Fa(n,t=(!s&&a||n).__k=Ra(z,null,[t]),i||In,In,n.namespaceURI,!s&&a?[a]:i?null:n.firstChild?Nn.call(n.childNodes):null,o,!s&&a?a:i?i.__e:n.firstChild,s,r),oo(o,t,r),t.props.children=null}function ro(t){function n(a){var s,i;return this.getChildContext||(s=new Set,(i={})[n.__c]=this,this.getChildContext=function(){return i},this.componentWillUnmount=function(){s=null},this.shouldComponentUpdate=function(o){this.props.value!=o.value&&s.forEach(function(r){r.__e=!0,Aa(r)})},this.sub=function(o){s.add(o);var r=o.componentWillUnmount;o.componentWillUnmount=function(){s&&s.delete(o),r&&r.call(o)}}),a.children}return n.__c="__cC"+eo++,n.__=t,n.Provider=n.__l=(n.Consumer=function(a,s){return a.children(s)}).contextType=n,n}Nn=Rn.slice,Ae={__e:function(t,n,a,s){for(var i,o,r;n=n.__;)if((i=n.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(t)),r=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(t,s||{}),r=i.__d),r)return i.__E=i}catch(l){t=l}throw t}},Ys=0,Da=function(t){return t!=null&&t.constructor===void 0},nn.prototype.setState=function(t,n){var a;a=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Mt({},this.state),typeof t=="function"&&(t=t(Mt({},a),this.props)),t&&Mt(a,t),t!=null&&this.__v&&(n&&this._sb.push(n),Aa(this))},nn.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),Aa(this))},nn.prototype.render=z,Dt=[],Qs=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Xs=function(t,n){return t.__v.__b-n.__v.__b},Fn.__r=0,Ma=Math.random().toString(8),Dn="__d"+Ma,vn="__a"+Ma,Zs=/(PointerCapture)$|Capture$/i,La=0,Ta=Gs(!1),Ea=Gs(!0),eo=0;var Bt,qe,Oa,co,jn=0,vo=[],at=Ae,mo=at.__b,po=at.__r,uo=at.diffed,fo=at.__c,go=at.unmount,bo=at.__;function yn(t,n){at.__h&&at.__h(qe,t,jn||n),jn=0;var a=qe.__H||(qe.__H={__:[],__h:[]});return t>=a.__.length&&a.__.push({}),a.__[t]}function w(t){return jn=1,Gl(ko,t)}function Gl(t,n,a){var s=yn(Bt++,2);if(s.t=t,!s.__c&&(s.__=[a?a(n):ko(void 0,n),function(l){var m=s.__N?s.__N[0]:s.__[0],c=s.t(m,l);m!==c&&(s.__N=[c,s.__[1]],s.__c.setState({}))}],s.__c=qe,!qe.__f)){var i=function(l,m,c){if(!s.__c.__H)return!0;var f=!1,d=s.__c.props!==l;if(s.__c.__H.__.some(function(p){if(p.__N){f=!0;var g=p.__[0];p.__=p.__N,p.__N=void 0,g!==p.__[0]&&(d=!0)}}),o){var u=o.call(this,l,m,c);return f?u||d:u}return!f||d};qe.__f=!0;var o=qe.shouldComponentUpdate,r=qe.componentWillUpdate;qe.componentWillUpdate=function(l,m,c){if(this.__e){var f=o;o=void 0,i(l,m,c),o=f}r&&r.call(this,l,m,c)},qe.shouldComponentUpdate=i}return s.__N||s.__}function Q(t,n){var a=yn(Bt++,3);!at.__s&&qa(a.__H,n)&&(a.__=t,a.u=n,qe.__H.__h.push(a))}function za(t,n){var a=yn(Bt++,4);!at.__s&&qa(a.__H,n)&&(a.__=t,a.u=n,qe.__h.push(a))}function Ie(t){return jn=5,lt(function(){return{current:t}},[])}function lt(t,n){var a=yn(Bt++,7);return qa(a.__H,n)&&(a.__=t(),a.__H=n,a.__h=t),a.__}function yo(t){var n=qe.context[t.__c],a=yn(Bt++,9);return a.c=t,n?(a.__==null&&(a.__=!0,n.sub(qe)),n.props.value):t.__}function Yl(){for(var t;t=vo.shift();){var n=t.__H;if(t.__P&&n)try{n.__h.some(On),n.__h.some(ja),n.__h=[]}catch(a){n.__h=[],at.__e(a,t.__v)}}}at.__b=function(t){qe=null,mo&&mo(t)},at.__=function(t,n){t&&n.__k&&n.__k.__m&&(t.__m=n.__k.__m),bo&&bo(t,n)},at.__r=function(t){po&&po(t),Bt=0;var n=(qe=t.__c).__H;n&&(Oa===qe?(n.__h=[],qe.__h=[],n.__.some(function(a){a.__N&&(a.__=a.__N),a.u=a.__N=void 0})):(n.__h.some(On),n.__h.some(ja),n.__h=[],Bt=0)),Oa=qe},at.diffed=function(t){uo&&uo(t);var n=t.__c;n&&n.__H&&(n.__H.__h.length&&(vo.push(n)!==1&&co===at.requestAnimationFrame||((co=at.requestAnimationFrame)||Ql)(Yl)),n.__H.__.some(function(a){a.u&&(a.__H=a.u,a.u=void 0)})),Oa=qe=null},at.__c=function(t,n){n.some(function(a){try{a.__h.some(On),a.__h=a.__h.filter(function(s){return!s.__||ja(s)})}catch(s){n.some(function(i){i.__h&&(i.__h=[])}),n=[],at.__e(s,a.__v)}}),fo&&fo(t,n)},at.unmount=function(t){go&&go(t);var n,a=t.__c;a&&a.__H&&(a.__H.__.some(function(s){try{On(s)}catch(i){n=i}}),a.__H=void 0,n&&at.__e(n,a.__v))};var ho=typeof requestAnimationFrame=="function";function Ql(t){var n,a=function(){clearTimeout(s),ho&&cancelAnimationFrame(n),setTimeout(t)},s=setTimeout(a,35);ho&&(n=requestAnimationFrame(a))}function On(t){var n=qe,a=t.__c;typeof a=="function"&&(t.__c=void 0,a()),qe=n}function ja(t){var n=qe;t.__c=t.__(),qe=n}function qa(t,n){return!t||t.length!==n.length||n.some(function(a,s){return a!==t[s]})}function ko(t,n){return typeof n=="function"?n(t):n}var Xl=Symbol.for("preact-signals");function Hn(){if(Tt>1)Tt--;else{var t,n=!1;for((function(){var i=qn;for(qn=void 0;i!==void 0;){var o=i.S;if(o.v===i.v)for(var r=o.t;r!==void 0;r=r.x)r.i===i.i&&(r.i=o.i);i=i.o}})();xn!==void 0;){var a=xn;for(xn=void 0,zn++;a!==void 0;){var s=a.u;if(a.u=void 0,a.f&=-3,!(8&a.f)&&wo(a))try{a.c()}catch(i){n||(t=i,n=!0)}a=s}}if(zn=0,Tt--,n)throw t}}function Ha(t){if(Tt>0)return t();Ba=++Zl,Tt++;try{return t()}finally{Hn()}}var kn,Be=void 0;function Ht(t){var n=Be,a=kn;Be=void 0,kn=void 0;try{return t()}finally{Be=n,kn=a}}var xn=void 0,Tt=0,zn=0,Zl=0,Ba=0,qn=void 0,Bn=0;function xo(t){if(Be!==void 0){var n=t.n;if(n===void 0||n.t!==Be)return n={i:0,S:t,p:Be.s,n:void 0,t:Be,e:void 0,x:void 0,r:n},Be.s!==void 0&&(Be.s.n=n),Be.s=n,t.n=n,32&Be.f&&t.S(n),n;if(n.i===-1)return n.i=0,n.n!==void 0&&(n.n.p=n.p,n.p!==void 0&&(n.p.n=n.n),n.p=Be.s,n.n=void 0,Be.s.n=n,Be.s=n),n}}function dt(t,n){this.v=t,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=n?.watched,this.Z=n?.unwatched,this.name=n?.name}dt.prototype.brand=Xl;dt.prototype.h=function(){return!0};dt.prototype.S=function(t){var n=this,a=this.t;a!==t&&t.e===void 0&&(t.x=a,this.t=t,a!==void 0?a.e=t:Ht(function(){var s;(s=n.W)==null||s.call(n)}))};dt.prototype.U=function(t){var n=this;if(this.t!==void 0){var a=t.e,s=t.x;a!==void 0&&(a.x=s,t.e=void 0),s!==void 0&&(s.e=a,t.x=void 0),t===this.t&&(this.t=s,s===void 0&&Ht(function(){var i;(i=n.Z)==null||i.call(n)}))}};dt.prototype.subscribe=function(t){var n=this;return Kt(function(){var a=n.value;Ht(function(){return t(a)})},{name:"sub"})};dt.prototype.valueOf=function(){return this.value};dt.prototype.toString=function(){return this.value+""};dt.prototype.toJSON=function(){return this.value};dt.prototype.peek=function(){var t=this;return Ht(function(){return t.value})};Object.defineProperty(dt.prototype,"value",{get:function(){var t=xo(this);return t!==void 0&&(t.i=this.i),this.v},set:function(t){if(t!==this.v){if(zn>100)throw new Error("Cycle detected");(function(a){Tt!==0&&zn===0&&a.l!==Ba&&(a.l=Ba,qn={S:a,v:a.v,i:a.i,o:qn})})(this),this.v=t,this.i++,Bn++,Tt++;try{for(var n=this.t;n!==void 0;n=n.x)n.t.N()}finally{Hn()}}}});function ut(t,n){return new dt(t,n)}function wo(t){for(var n=t.s;n!==void 0;n=n.n)if(n.S.i!==n.i||!n.S.h()||n.S.i!==n.i)return!0;return!1}function Co(t){for(var n=t.s;n!==void 0;n=n.n){var a=n.S.n;if(a!==void 0&&(n.r=a),n.S.n=n,n.i=-1,n.n===void 0){t.s=n;break}}}function _o(t){for(var n=t.s,a=void 0;n!==void 0;){var s=n.p;n.i===-1?(n.S.U(n),s!==void 0&&(s.n=n.n),n.n!==void 0&&(n.n.p=s)):a=n,n.S.n=n.r,n.r!==void 0&&(n.r=void 0),n=s}t.s=a}function Vt(t,n){dt.call(this,void 0,n),this.x=t,this.s=void 0,this.g=Bn-1,this.f=4}Vt.prototype=new dt;Vt.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Bn))return!0;if(this.g=Bn,this.f|=1,this.i>0&&!wo(this))return this.f&=-2,!0;var t=Be;try{Co(this),Be=this;var n=this.x();(16&this.f||this.v!==n||this.i===0)&&(this.v=n,this.f&=-17,this.i++)}catch(a){this.v=a,this.f|=16,this.i++}return Be=t,_o(this),this.f&=-2,!0};Vt.prototype.S=function(t){if(this.t===void 0){this.f|=36;for(var n=this.s;n!==void 0;n=n.n)n.S.S(n)}dt.prototype.S.call(this,t)};Vt.prototype.U=function(t){if(this.t!==void 0&&(dt.prototype.U.call(this,t),this.t===void 0)){this.f&=-33;for(var n=this.s;n!==void 0;n=n.n)n.S.U(n)}};Vt.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var t=this.t;t!==void 0;t=t.x)t.t.N()}};Object.defineProperty(Vt.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var t=xo(this);if(this.h(),t!==void 0&&(t.i=this.i),16&this.f)throw this.v;return this.v}});function Vn(t,n){return new Vt(t,n)}function So(t){var n=t.j;if(t.j=void 0,typeof n=="function"){Tt++;var a=Be;Be=void 0;try{n()}catch(s){throw t.x=void 0,t.f&=-2,t.f|=8,Va(t),s}finally{Be=a,Hn()}}}function Va(t){for(var n=t.s;n!==void 0;n=n.n)n.S.U(n);t.s=void 0,So(t)}function er(t){if(Be!==this)throw new Error("Out-of-order effect");_o(this),Be=t,this.f&=-2;try{8&this.f&&Va(this)}finally{Hn()}}function an(t,n){this.x=t,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=n?.name,kn&&kn.push(this)}an.prototype.c=function(){var t=this.S();try{if(8&this.f||this.x===void 0)return;var n=this.x();typeof n=="function"&&(this.j=n)}finally{t()}};an.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,So(this),Co(this),Tt++;var t=Be;return Be=this,er.bind(this,t)};an.prototype.N=function(){2&this.f||(this.f|=2,this.u=xn,xn=this)};an.prototype.d=function(){this.x=void 0,this.f|=8,1&this.f||Va(this)};an.prototype.dispose=function(){this.d()};function Kt(t,n){var a=new an(t,n);try{a.c()}catch(i){throw a.d(),i}var s=a.d.bind(a);return s[Symbol.dispose]=s,s}var $o,Wn,Kn,nr=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__;var Mo=[];Kt(function(){$o=this.N})();function Wt(t,n){Ae[t]=n.bind(null,Ae[t]||function(){})}function wn(t){if(Kn){var n=Kn;Kn=void 0,n()}Kn=t&&t.S()}function To(t){var n=this,a=t.data,s=sr(a);s.name="ReactiveDom",s.value=a;var i=lt(function(){for(var l=n,m=n.__v;m=m.__;)if(m.__c){m.__c.__$f|=4;break}var c=Vn(function(){var p=s.value.value;return p===0?0:p===!0?"":p||""}),f=Vn(function(){return!Array.isArray(c.value)&&!Da(c.value)}),d=Kt(function(){if(this.N=Eo,f.value){var p=c.value;l.__v&&l.__v.__e&&l.__v.__e.nodeType===3&&(l.__v.__e.data=p)}}),u=n.__$u.d;return n.__$u.d=function(){d(),u.call(this)},[f,c]},[]),o=i[0],r=i[1];return o.value?r.peek():r.value}To.displayName="ReactiveTextNode";Object.defineProperties(dt.prototype,{constructor:{configurable:!0,value:Ra(z,null).constructor},type:{configurable:!0,value:To},props:{configurable:!0,get:function(){var t=this;return{data:{get value(){return t.value}}}}},__b:{configurable:!0,value:1}});Wt("__b",function(t,n){if(wn(),Wn=void 0,typeof n.type=="string"){var a,s=n.props;for(var i in s)if(i!=="children"){var o=s[i];o instanceof dt&&(a||(n.__np=a={}),a[i]=o,s[i]=o.peek())}}t(n)});Wt("__r",function(t,n){if(t(n),n.type!==z){wn();var a,s=n.__c;s&&(s.__$f&=-2,(a=s.__$u)===void 0&&(s.__$u=a=(function(i,o){var r;return Kt(function(){r=this},{name:o}),r.c=i,r})((function(i){return function(){var o;nr&&((o=this.y)==null||o.call(this)),i.__$f|=1,i.setState({})}})(s),typeof n.type=="function"?n.type.displayName||n.type.name:""))),Wn=s,wn(a)}});Wt("__e",function(t,n,a,s){wn(),Wn=void 0,t(n,a,s)});Wt("diffed",function(t,n){wn(),Wn=void 0;var a;if(typeof n.type=="string"&&(a=n.__e)){var s=n.__np,i=n.props,o=a.U;if(o)for(var r in o){var l=o[r];l===void 0||s&&r in s||(l.d(),o[r]=void 0)}if(s){o||(o={},a.U=o);for(var m in s){var c=o[m],f=s[m];c===void 0?(c=ar(a,m,f,i),o[m]=c):c.o(f,i)}}}t(n)});function ar(t,n,a,s){var i=n in t&&t.ownerSVGElement===void 0,o=ut(a);return{o:function(r,l){o.value=r,s=l},d:Kt(function(){this.N=Eo;var r=o.value.value;s[n]!==r&&(s[n]=r,i?t[n]=r:r!=null&&(r!==!1||n[4]==="-")?t.setAttribute(n,r):t.removeAttribute(n))})}}Wt("unmount",function(t,n){if(typeof n.type=="string"){var a=n.__e;if(a){var s=a.U;if(s){a.U=void 0;for(var i in s){var o=s[i];o&&o.d()}}}var r=n.__np;if(r){var l=n.props;for(var m in r)l[m]=r[m]}n.__np=void 0}else{var c=n.__c;if(c){c.__$f|=8;var f=c.__$u;f&&(c.__$u=void 0,f.d());var d=c.__$m;if(d){c.__$m=void 0;for(var u;u=d.pop();)u[Symbol.dispose]&&u[Symbol.dispose]()}}}t(n)});Wt("__k",function(t){return Ht(t)});Wt("__h",function(t,n,a,s){s<3&&(n.__$f|=2),t(n,a,s)});nn.prototype.shouldComponentUpdate=function(t,n){if(this.__R)return!0;var a=this.__$u,s=a&&a.s!==void 0;for(var i in n)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var o=2&this.__$f;if(!(s||o||4&this.__$f)||1&this.__$f)return!0}else if(!(s||4&this.__$f)||3&this.__$f)return!0;for(var r in t)if(r!=="__source"&&t[r]!==this.props[r])return!0;for(var l in this.props)if(!(l in t))return!0;return!1};function sr(t,n){return lt(function(){return ut(t,n)},[])}var or=function(t){queueMicrotask(function(){queueMicrotask(t)})};function ir(){Ha(function(){for(var t;t=Mo.shift();)$o.call(t)})}function Eo(){Mo.push(this)===1&&(Ae.requestAnimationFrame||or)(ir)}var lr=0;function e(t,n,a,s,i,o){n||(n={});var r,l,m=n;if("ref"in m)for(l in m={},n)l=="ref"?r=n[l]:m[l]=n[l];var c={type:t,props:m,key:a,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--lr,__i:-1,__u:0,__source:i,__self:o};if(typeof t=="function"&&(r=t.defaultProps))for(l in r)m[l]===void 0&&(m[l]=r[l]);return Ae.vnode&&Ae.vnode(c),c}var Ao={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',moon:'<path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',library:'<path d="M6 3h12a2 2 0 0 1 2 2v16H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/><path d="M6 3v15h14M10 3v8l3-2 3 2V3"/>',archive:'<path d="M3 7h18v14H3zM2 3h20v4H2zM9 11h6"/>',folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11H3z"/>',book:'<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v16h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4zM12 5v16"/>',note:'<path d="M5 3h10l4 4v14H5zM15 3v5h4M8 12h8M8 16h6"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 6a8 8 0 0 1 14 6M4 12a8 8 0 0 0 14 6"/>',spark:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>',sparkle:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>',sparkles:'<path d="m10 4 1.8 4.9L17 11l-5.2 2.1L10 18l-1.8-4.9L3 11l5.2-2.1z"/><path d="M18 3v4M16 5h4M18 16v4M16 18h4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',ticket:'<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M15 7v10" stroke-dasharray="1.5 2"/>',trash:'<path d="M4 7h16M10 3h4M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',wand:'<path d="m4 20 11-11M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM19 11l.6 1.4L21 13l-1.4.6L19 15l-.6-1.4L17 13l1.4-.6z"/>',undo:'<path d="M9 8H4V3"/><path d="M4.5 8A8 8 0 1 1 6 16.5"/>',repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="1"/>',next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="m5 15 7-7 7 7"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',pin:'<path d="M9 3h6l-1 6 4 3v2H6v-2l4-3zM12 14v7"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',download:'<path d="M12 4v12M7 11l5 5 5-5M4 16v4h16v-4"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',toc:'<path d="M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11"/>',scan:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16"/>',more:'<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',moreH:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V4H4v12h4"/>',disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5"/>'};function j({name:t,size:n}){return e("svg",{class:"icon",viewBox:"0 0 24 24",width:n,height:n,fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:Ao[t]??Ao.note}})}var sn=ut([]),rr=1;function Ka(t){sn.value=sn.value.filter(n=>n.id!==t)}function ae(t,n="info",a){let s=rr++;sn.value=[...sn.value.slice(-3),{id:s,text:t,kind:n,action:a}],setTimeout(()=>Ka(s),n==="error"?7e3:a?6e3:3200)}function kt(t){ae(t instanceof Error?t.message:String(t),"error")}var Un=/^\d{4}-\d{2}-\d{2}$/,Do=t=>Date.parse(`${t}T00:00:00Z`);function cr(t,n){return Un.test(n)?t.map(a=>{if(!Un.test(a.date))return a;let s=Math.round((Do(a.date)-Do(n))/864e5),i=a.state==="shelved"&&s<0?"shelved":s<0?"overdue":s===0?"today":"ahead";return{...a,days:s,state:i}}):t}function Lo(t,n){if(!Un.test(n))return t;let a=typeof t.storyDate=="string"&&Un.test(t.storyDate)?t.storyDate:null,s=a&&a>n?a:n;return{...t,storyDate:s,...t.deadlines?{deadlines:cr(t.deadlines,s)}:{},...t.dates?{dates:{...t.dates,today:s}}:{}}}var Wa=["\uC77C","\uC6D4","\uD654","\uC218","\uBAA9","\uAE08","\uD1A0"],Io="(?:\\s*\\(\\s*[\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0]\\s*\\)|\\s*[\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0]\uC694\uC77C)?",dr=new RegExp(`^\\s*(\\d{4}|\\d{2})[-./](\\d{1,2})[-./](\\d{1,2})${Io}`),mr=new RegExp(`^\\s*(\\d{1,4})\\s*\uB144\\s*(\\d{1,2})\\s*\uC6D4\\s*(\\d{1,2})\\s*\uC77C(?!\\s*[\uCC28\uC9F8])${Io}`);function Ua(t,n,a){if(!Number.isInteger(t)||t<1||t>9999)return null;let s=new Date(Date.UTC(2e3,0,1));return s.setUTCFullYear(t,n-1,a),s.getUTCFullYear()===t&&s.getUTCMonth()===n-1&&s.getUTCDate()===a?s:null}var Ut=t=>String(t).padStart(2,"0");function pr(t,n,a,s){return t>=2e3&&t<=2099?`${Ut(t%100)}-${Ut(n)}-${Ut(a)} (${Wa[s]})`:`${t}\uB144 ${n}\uC6D4 ${a}\uC77C (${Wa[s]})`}function Ja(t){let n=String(t??""),a=n.match(dr)??n.match(mr);if(!a)return null;let s=a[1].length===2?2e3+Number(a[1]):Number(a[1]),i=Number(a[2]),o=Number(a[3]),r=Ua(s,i,o);return r?{y:s,m:i,d:o,iso:`${String(s).padStart(4,"0")}-${Ut(i)}-${Ut(o)}`,label:pr(s,i,o,r.getUTCDay()),raw:a[0].trim()}:null}var ur={\uC77C:0,\uC6D4:1,\uD654:2,\uC218:3,\uBAA9:4,\uAE08:5,\uD1A0:6},fr=/^\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일(?!\s*[차째])(?:\s*\(\s*([일월화수목금토])\s*\)|\s*([일월화수목금토])요일|\s+([일월화수목금토])(?=$|[\s,·~)]))?/;function gr(t){let n=String(t??"");if(Ja(n))return null;let a=n.match(fr);if(!a)return null;let s=Number(a[1]),i=Number(a[2]);if(s<1||s>12||i<1||i>31)return null;let o=a[3]??a[4]??a[5];return{m:s,d:i,week:o?ur[o]:null,raw:a[0].trim()}}function Ro(t,n=null,a=new Date().getUTCFullYear()){let s=t.map(c=>Ja(c)),i=t.map((c,f)=>s[f]?null:gr(c));if(!i.some(Boolean))return s;let o=Ja(n),r=(c,f,d)=>Ua(c,f,d)?.getUTCDay()??-1,l=t.map(()=>null),m=null;for(let c=0;c<t.length;){if(s[c]&&(m=s[c]),!i[c]){c++;continue}let f=[],d=c;for(;d<t.length&&!s[d];d++)i[d]&&f.push(d);let u=[],p=0;f.forEach((E,_)=>{_>0&&i[E].m<i[f[_-1]].m-5&&p++,u.push(p)});let g=i[f[0]],h=i[f.at(-1)],k=d<t.length?s[d]:o,x;if(m)x=m.y+(g.m<m.m-5?1:0);else if(k)x=k.y-(h.m>k.m+5?1:0)-p;else{let E=f.flatMap((v,y)=>i[v].week!==null?[{...i[v],shift:u[y]}]:[]);x=a;let _=-1;if(E.length)for(let v=0;v<=30;v++)for(let y of v?[a-v,a+v]:[a]){let I=E.filter(M=>r(y+M.shift,M.m,M.d)===M.week).length;I>_&&(_=I,x=y)}}f.forEach((E,_)=>l[E]=x+u[_]),c=d}return t.map((c,f)=>{if(s[f])return s[f];let d=i[f],u=l[f];if(!d||u===null||u===void 0)return null;let p=Ua(u,d.m,d.d);return p?{y:u,m:d.m,d:d.d,iso:`${String(u).padStart(4,"0")}-${Ut(d.m)}-${Ut(d.d)}`,label:`${d.m}\uC6D4 ${d.d}\uC77C (${Wa[p.getUTCDay()]})`,raw:d.raw,yearless:!0}:null})}var br=[[/새벽|동틀/,"dawn"],[/늦은 밤|한밤|심야|자정|밤/,"night"],[/저녁|노을|해 질|해질/,"evening"],[/점심|정오|한낮|낮|오후/,"afternoon"],[/아침|오전/,"morning"]];function Fo(t){let n=String(t??""),a=n.match(/(\d{1,2}):\d{2}/);if(a)return Number(a[1]);let s=null;for(let[i,o]of br){let r=n.search(i);r>=0&&(!s||r<s.at)&&(s={at:r,key:o})}return s?.key??"unknown"}function hr(t){return new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(t))}function No(){return hr(Date.now())}var Jt=class extends Error{constructor(a,s){super(a);Ws(this,"status");this.status=s}},Po={"x-marinara-csrf":"1"},vr=/\/lite\/|\/lite-|\/settings\/lite-/,Ya="\uC774 \uAE30\uB2A5\uC740 \uC11C\uBC84\uC5D0 \uB77C\uC774\uD2B8\uD310 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC788\uC5B4\uC57C \uC368\uC694. \uD55C\uB208\uC5D0 \uD0ED\uC758 \uC548\uB0B4\uB300\uB85C \uC11C\uBC84 \uBAA8\uB4C8\uC744 \uB9DE\uCDB0 \uC8FC\uC138\uC694.";function Ga(t,n,a,s){let i=n?.error,o=t===404&&(!i||i==="Not Found"||/route .* not found/i.test(String(n?.message??"")));return o&&vr.test(s)?Ya:typeof i=="string"&&i&&!o?i:t===404?"\uC11C\uBC84\uC5D0 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC5C6\uAC70\uB098 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC11C\uBC84\uC5D0 \uAE30\uC5B5 \uBAA8\uB4C8\uC744 \uC124\uCE58\uD588\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.":t===401?"\uB9C8\uB9AC\uB098\uB77C \uB85C\uADF8\uC778\uC774 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uACE0\uCCD0 \uB2E4\uC2DC \uB85C\uADF8\uC778\uD55C \uB4A4 \uAE30\uC5B5 \uC11C\uC7AC\uB97C \uC5F4\uC5B4 \uC8FC\uC138\uC694.":t===413?"\uBCF4\uB0B8 \uD30C\uC77C\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.":a.slice(0,200)||`\uC11C\uBC84 \uC624\uB958 (${t})`}async function on(t,n,a,s){let i={method:t,credentials:"same-origin",cache:"no-store",headers:{...Po}};s?(i.headers["content-type"]=s.type,i.body=s.body):t!=="GET"&&t!=="HEAD"&&(i.headers["content-type"]="application/json",i.body=JSON.stringify(a??{}));let o;try{o=await fetch(`/api${n}`,i)}catch{throw new Jt("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB9C8\uB9AC\uB098\uB77C\uAC00 \uB2E4\uC2DC \uCF1C\uC9C0\uB294 \uC911\uC774\uB77C\uBA74 \uC7A0\uC2DC \uB4A4\uC5D0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",0)}let r=await o.text(),l=null;try{l=r?JSON.parse(r):null}catch{l=null}if(!o.ok)throw new Jt(Ga(o.status,l,r,n),o.status);if(l===null&&/^\s*</.test(r))throw new Jt(Ga(404,null,"",n),404);return l}var _t={get:t=>on("GET",t),post:(t,n={})=>on("POST",t,n),patch:(t,n)=>on("PATCH",t,n),put:(t,n)=>on("PUT",t,n),del:t=>on("DELETE",t),sendFile:(t,n,a="application/x-memory-vectors")=>on("POST",t,void 0,{body:n,type:a})};function yr(t,n){if(!t)return n;let a=/filename\*=UTF-8''([^;]+)/i.exec(t);if(a)try{return decodeURIComponent(a[1].trim())}catch{}let s=/filename="?([^";]+)"?/i.exec(t);return s?s[1].trim():n}function kr(t,n){let a=URL.createObjectURL(t),s=document.createElement("a");s.href=a,s.download=n,s.rel="noopener",(document.body||document.documentElement).append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(a),6e4)}async function Oo(t,n="download.json"){let a;try{a=await fetch(`/api${t}`,{credentials:"same-origin",cache:"no-store",headers:{...Po}})}catch{throw new Jt("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",0)}if(!a.ok){let s=await a.text().catch(()=>""),i=null;try{i=s?JSON.parse(s):null}catch{i=null}throw new Jt(Ga(a.status,i,s,t),a.status)}kr(await a.blob(),yr(a.headers.get("content-disposition"),n))}var Jn="/memory-module",$={get:t=>_t.get(`${Jn}${t}`),post:(t,n={})=>_t.post(`${Jn}${t}`,n),patch:(t,n)=>_t.patch(`${Jn}${t}`,n),del:t=>_t.del(`${Jn}${t}`)},N=(t,n="")=>`/chats/${encodeURIComponent(t)}${n}`,ie=(t,n="")=>`/lite/chats/${encodeURIComponent(t)}${n}`,ke=encodeURIComponent;async function rn(){let t=a=>(Array.isArray(a)?a:[]).filter(s=>!!s&&typeof s.id=="string").map(s=>({id:s.id,name:String(s.name??s.id),...s.model?{model:String(s.model)}:{}}));try{let a=await _t.get("/connections"),s=Array.isArray(a)?a:a?.connections;if(Array.isArray(s))return t(s)}catch{}let n=await $.get("/lite/connections");return t(n?.list)}var Lt=[{key:"body",label:"\uAC89\uBAA8\uC2B5\xB7\uBAB8",to:"\uC73C\uB85C"},{key:"mind",label:"\uC131\uACA9\xB7\uC18D\uB9C8\uC74C",to:"\uC73C\uB85C"},{key:"habit",label:"\uBC84\uB987\xB7\uB9D0\uD22C",to:"\uB85C"},{key:"taste",label:"\uC88B\uC544\uD568\xB7\uC2EB\uC5B4\uD568",to:"\uC73C\uB85C"},{key:"past",label:"\uACFC\uAC70",to:"\uB85C"},{key:"bond",label:"\uAD00\uACC4\xB7\uC57D\uC18D",to:"\uC73C\uB85C"},{key:"life",label:"\uC0DD\uD65C\xB7\uBB3C\uAC74",to:"\uC73C\uB85C"}],Gt="\uC544\uC9C1 \uC548 \uB098\uB208 \uAC83",St={emotion:"\uAC10\uC815",state:"\uC0C1\uD0DC",promise:"\uC57D\uC18D",secret:"\uBE44\uBC00",pending:"\uBBF8\uD574\uACB0"},Xa=["promise","emotion","state","secret","pending"],jo={full:"\uC628\uC804\uD788 \uAE30\uC5B5",partial:"\uD750\uB9BF\uD558\uAC8C\uB9CC \uAE30\uC5B5",none:"\uAE30\uC5B5 \uBABB \uD568"},zo={critical:"\uACB0\uC815\uC801",major:"\uC911\uC694",minor:"\uC791\uC74C"};var Gn={meal:"\uC2DD\uC0AC",wash:"\uC53B\uAE30",groom:"\uAFB8\uBC08",sleep:"\uC7A0\uB4E6",wake:"\uAE78",medicine:"\uC57D"},cn=50,Ke=t=>t?.job?.state==="running"||t?.sceneJob?.state==="running"||t?.notebookJob?.state==="running",Yn=(t="")=>Math.round(t.length/1.5),Qa=t=>t>=1e4?`${Math.round(t/1e3)}k`:t>=1e3?`${(t/1e3).toFixed(1)}k`:String(t||0);function qo(t){let n=[t.thoughts?`\uC0DD\uAC01 ${Qa(t.thoughts)} \uD3EC\uD568`:"",t.estimated?"\uC77C\uBD80 \uC5B4\uB9BC":""].filter(Boolean);return`\uC785\uB825 ${Qa(t.input)}, \uCD9C\uB825 ${Qa(t.output)} \uD1A0\uD070${n.length?` (${n.join(", ")})`:""}`}var xr={setting:"\uC124\uC815\uB300\uB85C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694",small:"\uC9C0\uB09C \uC7A5\uBA74\uC774 \uB9CE\uC9C0 \uC54A\uC544\uC11C \uBAA9\uCC28\uB97C \uD1B5\uC9F8\uB85C \uC77D\uC5C8\uC5B4\uC694","no-meaning":"\uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC11C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694","thin-index":"\uB73B\uC73C\uB85C \uCC3E\uAE30 \uC0C9\uC778\uC774 \uB35C \uCC28\uC11C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694"};function Za(t,n=!1){if(!t)return"";let a=i=>(i??0).toLocaleString("ko-KR"),s=t.prompt?` (\uC77D\uC740 \uAE00 ${a(t.prompt)}\uC790)`:"";return t.kind==="short"?`${n?"\uADF8":`\uC9C0\uB09C \uC7A5\uBA74 ${a(t.all)}\uAC1C`} \uAC00\uC6B4\uB370 \uAC00\uAE4C\uC6B4 ${a(t.shown)}\uAC1C\uC640 \uCC55\uD130 \uC81C\uBAA9\uB9CC \uC77D\uC5C8\uC5B4\uC694${s}.`:`${xr[t.why??""]??"\uAC00\uAE4C\uC6B4 \uD6C4\uBCF4\uB97C \uCD94\uB9AC\uC9C0 \uBABB\uD574\uC11C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694"}${s}.`}function Yt(t,n){let a=n?.personas??t?.personas??[];return(t?.cast??n?.cast??[]).filter(s=>!a.includes(s)).length>=2}var Et=t=>(t??[]).join(", "),es=t=>t.split(`
`).map(n=>n.trim()).filter(Boolean);function It(t){return{who:t.by?`${t.by}${t.to?` \u2192 ${t.to}${t.toGuess?"(\uCD94\uC815)":""}`:""}`:t.kind==="narration"?"\uC11C\uC220":"\uB204\uAD70\uC9C0 \uBAA8\uB984",text:t.translation?`${t.text} (${t.translation})`:t.text}}function ln(t,n){return!t||typeof n!="number"?null:t.scenes.find(a=>n>=a.start&&n<=a.end)??null}function ts(t,n){let a=i=>typeof i=="number"&&t.start<=i&&i<=t.end,s=[];for(let i of n){let o=a(i.openedAt?.number)?"\uC2DC\uC791":(i.closed?.evidence??[]).some(r=>a(r.number))?"\uB05D\uB0A8":[...i.evidence??[],...i.clues??[]].some(r=>a(r.number))||a(i.latest?.number)?"\uBC14\uB01C":"";o&&s.push({t:i,how:o})}return s}function Qn(t){let n=[...t.evidence??[],...t.clues??[]].map(a=>a.number).filter(a=>typeof a=="number");return typeof t.latest?.number=="number"&&!(t.latest.by==="check"||t.latest.scene)&&n.push(t.latest.number),n.length?Math.max(...n):t.openedAt?.number??0}function Xn(t,n){let a=t?.scenes?.coveredThrough??0;for(let s of n)for(let i of[...s.evidence??[],...s.clues??[]])(i.number??0)>a&&(a=i.number);return a}function Zn(t){return t.state==="shelved"?`${-t.days}\uC77C \uC9C0\uB0A8, \uBCF4\uAD00 \uC911`:t.state==="overdue"?`${-t.days}\uC77C \uC9C0\uB0A8`:t.state==="today"?"\uC624\uB298":t.state==="ahead"?`D-${t.days}`:"\uC791\uC911 \uB0A0\uC9DC \uBAA8\uB984"}function ea(t,n){let a=URL.createObjectURL(new Blob([n],{type:"application/json"})),s=document.createElement("a");s.href=a,s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e4)}function ta(t,n){let a=Ro(t.map(s=>s.time),n??null);return new Map(t.map((s,i)=>[s.id,a[i]??null]))}var Rt=t=>String(t??"").toLowerCase().replace(/[\s"'“”‘’「」『』.,!?·~\-_()]/g,"");function ns(t){let n=new Map,a=new Map;(t?.scenes??[]).forEach((s,i)=>a.set(s.id,i));for(let s of t?.scenes??[])if(!s.ooc)for(let i of s.lines??[]){let o=Rt(i.name);if(!o)continue;let r=n.get(o)??{name:i.name,scenes:[],now:null,nowScene:null};r.scenes.push(s.id),i.now&&(r.now=i.now,r.nowScene=s.id),n.set(o,r)}return[...n.values()].sort((s,i)=>(a.get(i.scenes.at(-1)??"")??-1)-(a.get(s.scenes.at(-1)??"")??-1))}function Bo(t,n,a){let s=o=>typeof o=="number"&&t.start<=o&&o<=t.end,i=[];for(let o of n)o.plan||o.mergedInto||!s(o.openedAt?.number??o.evidence?.[0]?.number)||(o.status!=="open"&&o.closed?.how&&!/에 합침/.test(o.closed.how)?i.push({t:o,text:o.closed.how,now:!1,end:ln(a,o.closed.at?.number??o.closed.evidence?.[0]?.number)}):o.status==="open"&&o.latest?.text&&(o.latest.number??0)>t.end&&i.push({t:o,text:o.latest.text,now:!0,end:ln(a,o.latest.number)}));return i.slice(0,3)}var Ho=8,Cn=[{key:"dawn",label:"\uC0C8\uBCBD",from:0,to:5},{key:"morning",label:"\uC624\uC804",from:6,to:11},{key:"afternoon",label:"\uC624\uD6C4",from:12,to:17},{key:"evening",label:"\uC800\uB141",from:18,to:20},{key:"night",label:"\uBC24",from:21,to:23},{key:"unknown",label:"\uC2DC\uAC01 \uBAA8\uB984",from:-1,to:-1}];function Vo(t){let n=Fo(t.time);return typeof n=="string"?n:(Cn.find(a=>n>=a.from&&n<=a.to)??Cn[Cn.length-1]).key}var Ft="\uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uBA3C\uC800 \uBC31\uC5C5 \uD0ED\uC5D0\uC11C '\uC9C0\uAE08 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.";var ss=ro(null),J=()=>yo(ss);function Pe(){let{ko:t}=J();return n=>t(n)||n||""}function We({text:t}){let{ko:n}=J(),a=n(t);return a&&a!==t?e("span",{class:"field-hint mem-ko",children:a}):null}function X({children:t,tone:n}){return e("span",{class:`mem-tag${n?` ${n}`:""}`,children:t})}function Xe({label:t,onClick:n}){return e("button",{class:"mem-more","aria-label":t,onClick:n,children:e(j,{name:"more"})})}function ee(t){let n=e(z,{children:[e("b",{children:t.title}),t.count!==void 0&&e("span",{class:"mem-count",children:t.count})]});return t.open===void 0?e("section",{class:"mem-panel",children:[e("div",{class:"mem-panel-h",children:[n,t.tools]}),t.hint&&e("p",{class:"field-hint",children:t.hint}),t.children]}):e("details",{class:"mem-panel mem-fold",open:t.open,children:[e("summary",{class:"mem-panel-h",children:[n,t.tools,e(j,{name:"down"})]}),t.hint&&e("p",{class:"field-hint",children:t.hint}),t.children]})}var Ko=new Map;function na(t){let[,n]=w(0),a=Ko.get(t.id)??t.open??!1;return e("details",{class:`mem-panel mem-fold mem-foldbox${t.class?` ${t.class}`:""}`,...t.attrs??{},open:a,onToggle:s=>{let i=s.currentTarget.open;i!==a&&(Ko.set(t.id,i),n(o=>o+1))},children:[e("summary",{class:"mem-panel-h",children:[t.title,t.count!==void 0&&t.count!==null&&e("span",{class:"mem-count",title:t.countLabel,"aria-label":t.countLabel,children:t.count}),e(j,{name:"down"})]}),a&&t.children]})}function $t({id:t}){let{info:n,act:a,chatId:s}=J(),i=n?.recallPrefs?.pinned.includes(t)??!1,o=n?.recallPrefs?.excluded.includes(t)??!1,r=l=>{a(()=>$.post(N(s,"/recall-prefs"),{id:t,action:l}),l==="pin"?i?"\uC911\uC694 \uD45C\uC2DC\uB97C \uD480\uC5C8\uC5B4\uC694.":"\uC911\uC694\uB85C \uD45C\uC2DC\uD588\uC5B4\uC694. \uAE30\uC5B5 \uCE78\uC5D0 \uBA3C\uC800 \uB4E4\uC5B4\uAC00\uC694.":o?"\uB2E4\uC2DC \uAE30\uC5B5 \uCE78\uC5D0 \uB123\uC5B4\uC694.":"\uAE30\uC5B5 \uCE78\uC5D0\uC11C \uBE90\uC5B4\uC694. \uAE30\uB85D\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.",["info"])};return e("span",{class:"mem-marks",children:[e("button",{class:`chip${i?" on":""}`,"aria-pressed":i,onClick:()=>r("pin"),title:"\uC815\uD574\uC9C4 \uD06C\uAE30 \uC548\uC5D0\uC11C \uAE30\uC5B5 \uCE78\uC5D0 \uBA3C\uC800 \uB123\uC5B4\uC694",children:[e(j,{name:"pin"}),"\uC911\uC694"]}),e("button",{class:`chip${o?" on":""}`,"aria-pressed":o,onClick:()=>r("exclude"),title:"\uC790\uB3D9\uC73C\uB85C\uB294 \uAE30\uC5B5 \uCE78\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694 (\uAE30\uB85D\uC740 \uB0A8\uC544\uC694)",children:"\uBE7C\uAE30"})]})}function He({scene:t,label:n}){let{openScene:a}=J(),s=Pe();return t?e("button",{class:"mem-link",onClick:()=>a(t.id),children:[e("span",{class:"mem-link-id",children:t.id}),e("span",{class:"mem-link-title",children:s(t.title)}),n&&e("small",{children:n})]}):null}function Ze({title:t,children:n}){return e("div",{class:"mem-empty",children:[e("b",{children:t}),n&&e("span",{class:"field-hint",children:n})]})}function Qt({label:t,list:n,tone:a}){return n?.length?e("span",{class:"mem-people",children:[e("small",{children:t}),n.map(s=>e(X,{tone:a,children:s},s))]}):null}function U(t){return e("label",{class:"field",children:[e("span",{class:"field-label",children:t.label}),t.long?e("textarea",{class:"textarea mem-area",rows:t.rows??3,value:t.value,placeholder:t.placeholder,maxLength:t.maxLength,onInput:n=>t.onValue(n.target.value)}):e("input",{class:"input",value:t.value,placeholder:t.placeholder,maxLength:t.maxLength,onInput:n=>t.onValue(n.target.value)}),t.hint&&e("span",{class:"field-hint",children:t.hint})]})}function me(t){return e("label",{class:"field",children:[e("span",{class:"field-label",children:t.label}),e("select",{class:"select",value:t.value,onChange:n=>t.onChange(n.target.value),children:t.options.map(([n,a])=>e("option",{value:n,children:a},n))}),t.hint&&e("span",{class:"field-hint",children:t.hint})]})}function dn({src:t,fixes:n,onFixes:a}){let{ko:s}=J(),i=String(t??"").trim(),o=s(t);return!o||!i?null:e("label",{class:"field mem-kofix",children:[e("span",{class:"field-label",children:"\uD55C\uAD6D\uC5B4"}),e("textarea",{class:"textarea mem-area",rows:2,value:n[i]??o,onInput:r=>a({...n,[i]:r.target.value})}),e("span",{class:"field-hint",children:"\uACE0\uCE58\uBA74 \uC800\uC7A5\uD560 \uB54C \uC6D0\uB798 \uC5B8\uC5B4(\uC601\uC5B4 \xB7 \uC911\uAD6D\uC5B4) \uAE30\uC5B5\uB3C4 \uAC19\uC774 \uACE0\uCCD0\uC838\uC694."})]})}function as(t,n,a){if(!(n==="quotes"||n==="loose")){if(typeof t=="string")a(t.trim());else if(Array.isArray(t))for(let s of t)as(s,null,a);else if(t&&typeof t=="object")for(let[s,i]of Object.entries(t))as(i,s,a)}}async function aa(t,n,a,s){let i=new Set;as(s,null,c=>i.add(c));let o=Object.entries(a).map(([c,f])=>({en:c,ko:f.trim()})).filter(c=>c.ko&&i.has(c.en)&&c.ko!==(n(c.en)??"").trim());if(!o.length)return s;let r=await $.post(N(t,"/translations/back"),{items:o}),l=new Map;(r.items??[]).forEach((c,f)=>{o[f]&&c?.en&&l.set(o[f].en,c.en)});let m=(c,f)=>f==="quotes"||f==="loose"?c:typeof c=="string"?l.get(c.trim())??c:Array.isArray(c)?c.map(d=>m(d,null)):c&&typeof c=="object"?Object.fromEntries(Object.entries(c).map(([d,u])=>[d,m(u,d)])):c;return m(s,null)}function sa({ids:t,label:n}){let{store:a}=J(),s=t.filter(i=>!!i);return s.length?e("span",{class:"mem-links",children:s.map(i=>e(He,{scene:a?.scenes.find(o=>o.id===i)??{id:i,title:""},label:n},i))}):null}var oa=[];function Wo(t){return oa.push(t),()=>{let n=oa.lastIndexOf(t);n>=0&&oa.splice(n,1)}}function os(t){let n=oa.at(-1);return n?(n(t),!0):!1}var ia=[];function Me(t){let n=Ie(Symbol("sheet")).current,a=Ie(!1),s=Ie(!1),i=Ie(t);i.current=t;let o=()=>{let l=i.current;if(!(l.dirty==="auto"?a.current:l.dirty===!0))return l.onClose();s.current||(s.current=!0,te("\uC800\uC7A5\uD558\uC9C0 \uC54A\uACE0 \uB2EB\uC744\uAE4C\uC694?",{body:"\uACE0\uCE5C \uB0B4\uC6A9\uC774 \uC0AC\uB77C\uC838\uC694.",ok:"\uB2EB\uAE30",danger:!0}).then(c=>{s.current=!1,c&&i.current.onClose()}))};za(()=>{ia.push(n);let l=Wo(()=>{ia.at(-1)===n&&o()});return()=>{l();let m=ia.lastIndexOf(n);m>=0&&ia.splice(m,1)}},[]);let r=()=>{a.current=!0};return e("div",{class:`sheet-backdrop${t.layer?` ${t.layer}`:""}`,onClick:l=>{l.target===l.currentTarget&&o()},children:e("div",{class:`sheet${t.full?" full":""}${t.cover?" is-cover":""}`,role:"dialog","aria-modal":"true",children:[e("div",{class:"sheet-head",children:[e("div",{class:"sheet-title",children:t.title}),t.actions,!t.lock&&e("button",{class:"icon-btn","aria-label":"\uB2EB\uAE30",onClick:o,children:e(j,{name:"close"})})]}),e("div",{class:"sheet-body",onInput:t.dirty==="auto"?r:void 0,onChange:t.dirty==="auto"?r:void 0,children:t.children}),t.footer&&e("div",{class:"sheet-foot",children:t.footer})]})})}var is=ut(null);function te(t,n={}){return new Promise(a=>{is.value={title:t,body:n.body,ok:n.ok??"\uD655\uC778",danger:n.danger,resolve:a}})}function Uo(){let t=is.value;if(!t)return null;let n=a=>{is.value=null,t.resolve(a)};return e(Me,{title:t.title,onClose:()=>n(!1),layer:"is-confirm",children:[t.body&&e("p",{style:{color:"var(--ink-2)",lineHeight:1.6,marginBottom:"16px"},children:t.body}),e("div",{class:"btn-row",style:{justifyContent:"flex-end"},children:[e("button",{class:"btn ghost",onClick:()=>n(!1),children:"\uCDE8\uC18C"}),e("button",{class:`btn ${t.danger?"danger":"primary"}`,onClick:()=>n(!0),children:t.ok})]})]})}function Jo(){return e("div",{class:"toast-wrap","aria-live":"polite",children:sn.value.map(t=>e("div",{class:`toast${t.kind==="error"?" error":""}${t.action?" has-action":""}`,role:t.kind==="error"?"alert":"status",children:[e("span",{children:t.text}),t.action&&e("button",{class:"toast-act",onClick:()=>{Ka(t.id),t.action.run()},children:t.action.label})]},t.id))})}function mt(t){return e("div",{class:"toggle-row",children:[e("div",{class:"toggle-text",children:[e("div",{children:t.label}),t.hint&&e("div",{class:"toggle-hint",children:t.hint})]}),e("button",{class:"switch",role:"switch","aria-checked":t.checked,"aria-label":typeof t.label=="string"?t.label:void 0,onClick:()=>t.onChange(!t.checked)})]})}function ra(t){return e("div",{class:"segmented",role:"group","aria-label":t.label,children:t.options.map(([n,a])=>e("button",{type:"button","aria-pressed":t.value===n,onClick:()=>t.onChange(n),children:a},n))})}function ca(t){return wr(t,!1).then(n=>n[0]??null)}var la=null;function wr(t,n=!0){return new Promise(a=>{la?.remove();let s=document.createElement("input");s.type="file",s.accept=t,s.multiple=n,s.tabIndex=-1,s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-1000px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;",(document.body||document.documentElement).appendChild(s),la=s;let i=!1,o=l=>{i||(i=!0,s.remove(),la===s&&(la=null),a(l))},r=()=>o(Array.from(s.files??[]));s.addEventListener("change",r),s.addEventListener("input",r),s.addEventListener("cancel",()=>o([])),s.click()})}function da({label:t,checked:n,onChange:a}){return e("button",{class:`ck-box${n?" on":""}`,role:"checkbox","aria-checked":n,"aria-label":t,onClick:()=>a(!n),children:n&&e("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",children:e("path",{d:"m5 12.5 4.5 4.5L19 7.5"})})})}function ma({label:t,sub:n,checked:a,onChange:s}){return e("div",{class:"ck-line",children:[e(da,{label:t,checked:a,onChange:s}),e("span",{children:[t,n&&e("small",{children:n})]})]})}var _n=!1;function ls(t){_n=t}var rs=()=>_n,Cr={\uB97C:"\uC744",\uAC00:"\uC774",\uB294:"\uC740",\uC640:"\uACFC",\uB85C:"\uC73C\uB85C",\uB77C:"\uC774\uB77C",\uC608\uC694:"\uC774\uC5D0\uC694",\uC600:"\uC774\uC5C8",\uBA74:"\uC774\uBA74",\uC57C:"\uC774\uC57C",\uB791:"\uC774\uB791"},Go=t=>(n,a)=>`${t}${a?Cr[a]??a:""}`,_r=[[/챕터(예요|였|를|가|는|와|로|라|면|야|랑)?/g,Go("\uB300\uBAA9")],[/역할극 답장을 쓸 때/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C"],[/답장을 쓰는 모델/g,"\uCC55\uD130\uB97C \uC4F0\uB294 \uBAA8\uB378"],[/답장 모델/g,"\uC4F0\uB294 \uBAA8\uB378"],[/답장을 (쓸|만들) 때/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C"],[/답장할 때/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C"],[/답장마다/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C\uB9C8\uB2E4"],[/다음 답장부터/g,"\uB2E4\uC74C\uC5D0 \uCC55\uD130\uB97C \uC4F8 \uB54C\uBD80\uD130"],[/이번 답장에/g,"\uC774\uBC88\uC5D0 \uC4F8 \uB54C"],[/답장은 만들지 않고/g,"\uCC55\uD130\uB294 \uC4F0\uC9C0 \uC54A\uACE0"],[/답장 자체는/g,"\uCC55\uD130 \uC4F0\uAE30 \uC790\uCCB4\uB294"],[/답장의 생각/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C\uC758 \uC0DD\uAC01"],[/답장 기억/g,"\uC4F0\uAE30 \uC694\uCCAD\uC758 \uAE30\uC5B5"],[/답장에는/g,"\uC4F0\uAE30 \uC694\uCCAD\uC5D0\uB294"],[/답장에/g,"\uC4F0\uAE30 \uC694\uCCAD\uC5D0"],[/답장 뒤/g,"\uCC55\uD130\uB97C \uC4F4 \uB4A4"],[/답장 안의/g,"\uBCF8\uBB38 \uC548\uC758"],[/답장/g,"\uCC55\uD130 \uC4F0\uAE30"],[/보낼 메시지/g,"\uC791\uAC00 \uBA54\uBAA8"],[/채팅 메시지/g,"\uC18C\uC124\uC758 \uCC55\uD130"],[/내 메시지(를|가|는|와)?/g,Go("\uB0B4 \uAE00")],[/메시지/g,"\uCC55\uD130"],[/ 기억을 꺼 둔 방에도 들어가요\./g,""],[/ 이 방의 워치를 켜면 워치의 날짜 · 시각 · 날씨도 읽어요\./g,""],[/채팅 전체를 가져온 방/g,"\uCC55\uD130\uAC00 \uBAA8\uB450 \uC788\uB294 \uC18C\uC124"],[/채팅 ?방의/g,"\uC18C\uC124\uC758"],[/채팅 ?방/g,"\uC18C\uC124"],[/지금은 방에 없어요/g,"\uC9C0\uAE08\uC740 \uC18C\uC124\uC5D0 \uC5C6\uC5B4\uC694"],[/지운 방이에요/g,"\uC9C0\uC6B4 \uC18C\uC124\uC774\uC5D0\uC694"],[/이 방으로/g,"\uC774 \uC18C\uC124\uB85C"],[/이 방(?=은|을|이|의|에|도|만|과|마|$|[^가-힣])/g,"\uC774 \uC18C\uC124"],[/채팅 글/g,"\uC18C\uC124\uC758 \uAE00"],[/채팅으로/g,"\uAE00\uB85C"],[/채팅/g,"\uAE00"]];function cs(t,n){return _n?t===n?`\uCC55\uD130 ${t}`:`\uCC55\uD130 ${t}~${n}`:`\uBA54\uC2DC\uC9C0 ${t}~${n}`}function Yo(t){let n=t;for(let[a,s]of _r)n=n.replace(a,s);return n}function b(t,...n){if(typeof t=="string")return _n?Yo(t):t;let a="";for(let s=0;s<t.length;s++)a+=_n?Yo(t[s]):t[s],s<n.length&&(a+=String(n[s]));return a}var Oe=t=>t.toLocaleString("ko-KR");function Qo(t){return[t.head?`\uC55E\uCABD ${Oe(t.head)}\uAC1C`:"",t.middle?`\uAC00\uC6B4\uB370 ${Oe(t.middle)}\uAC1C`:"",t.tail?`\uB4A4\uCABD ${Oe(t.tail)}\uAC1C`:""].filter(Boolean).join(", ")}function ds(t){return t?.gapScenes?b` 그 가운데 장면 ${Oe(t.gapScenes)}개는 이 방에 없는 메시지(빈 자리)를 읽은 것이라 다시 만들 수 없어요.`:""}var Xo=t=>t.scenes??t.ledger;function Sr(t,n=!1,a=!1){let s=[],i=[],o=Xo(t);if(!o)return{fix:s,off:i};t.mixed&&i.push(n?b("\uC774 \uBC31\uC5C5\uC740 \uC7A5\uBA74\uC5D0 \uC801\uD78C \uBA54\uC2DC\uC9C0\uC640 '\uC77D\uC740 \uBA54\uC2DC\uC9C0 \uBAA9\uB85D'\uC774 \uC11C\uB85C \uB2EC\uB77C\uC694. \uC608\uC804 \uD310(0.7.9)\uC758 '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB978 \uB4A4\uC5D0 \uBC1B\uC740 \uBC31\uC5C5\uC774\uC5D0\uC694. \uADF8 \uC804\uC5D0 \uBC1B\uC544 \uB454 \uBC31\uC5C5\uC744 \uB123\uC5B4 \uC8FC\uC138\uC694."):b("\uC7A5\uBA74\uC5D0 \uC801\uD78C \uBA54\uC2DC\uC9C0\uC640 '\uC77D\uC740 \uBA54\uC2DC\uC9C0 \uBAA9\uB85D'\uC774 \uC11C\uB85C \uB2EC\uB77C\uC694. \uC608\uC804 \uD310(0.7.9)\uC758 '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uAC00 \uB0A8\uAE34 \uD754\uC801\uC774\uC5D0\uC694. \uBC1B\uC544 \uB454 \uBC31\uC5C5\uC744 \uB2E4\uC2DC \uB123\uC73C\uBA74 \uB098\uC544\uC694.")),o.trusted||i.push(b("\uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB2E4\uB978 \uC774\uC57C\uAE30\uC758 \uAE30\uC5B5 \uAC19\uC544\uC694. \uAE00\uC774 \uAC19\uC740 \uBA54\uC2DC\uC9C0\uB97C \uAC70\uC758 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.")),o.hidden&&s.push(b`기억이 읽은 메시지 가운데 ${Oe(o.hidden)}개가 이 방에서는 숨겨져 있어요${o.hiddenAt?` (${Oe(o.hiddenAt)}\uBC88\uBD80\uD130)`:""}. 숨긴 채로 두고 기억 서재만 읽게 표시하면 맞아요. AI 에게는 그대로 보내지 않아요.`),o.byText&&s.push(b`메시지 ${Oe(o.byText)}개는 이 방에서 이름표(id)가 새로 붙었어요. 글이 같아서 찾았고, 기억에 적힌 이름표를 이 방의 것으로 바꿔 적으면 맞아요.`),o.unkeep&&s.push(b`기억이 읽지 않은 숨긴 메시지 ${Oe(o.unkeep)}개에 기억용 표시가 붙어 있어요. 표시를 떼면 맞아요.`),o.changed&&s.push(b`메시지 ${Oe(o.changed)}개는 기억이 읽은 뒤에 글이 달라졌어요${o.changedAt?` (${Oe(o.changedAt)}\uBC88\uBD80\uD130)`:""}.`);let r=o.missing-o.missingTail-o.missingHead;return o.missingHead&&i.push(b`기억은 이 방에 없는 앞쪽 메시지 ${Oe(o.missingHead)}개부터 읽었어요. 이 방에는 채팅의 뒷부분만 들어 있어요.`),o.missingTail&&i.push(b`기억은 이 방에 없는 뒤쪽 메시지 ${Oe(o.missingTail)}개까지 읽었어요. 이 방의 채팅은 ${Oe(t.chat.last)}번에서 끝나요. 채팅이 덜 들어왔거나 뒤쪽을 지운 방이에요.`),r>0&&i.push(b`기억이 읽은 메시지 ${Oe(r)}개가 이 방에 없어요${o.missingAt?` (${Oe(o.missingAt)}\uBC88 \uADFC\uCC98\uBD80\uD130)`:""}. 지운 메시지예요.`),o.extra&&i.push(b`기억이 읽지 않은 메시지 ${Oe(o.extra)}개가 사이에 보여요${o.extraAt?` (${Oe(o.extraAt)}\uBC88\uBD80\uD130)`:""}. 그 메시지를 숨기면 맞아요.`),t.numbers.off&&!r&&!a&&i.push(b`장면 ${Oe(t.numbers.off)}개는 적힌 메시지 번호가 지금과 달라요. 원문 보기가 옆 메시지를 가리킬 수 있어요.`),{fix:s,off:i}}function $r(t){let n=Xo(t),a=t.chat.gaps??0,s=a?b`이 방의 채팅은 빈 자리 ${Oe(a)}개를 넣어 세면 ${Oe(t.chat.last)}번까지 있`:b`이 방의 채팅은 ${Oe(t.chat.last)}번까지 있`,i=t.chat.hidden?b`${s}고 숨긴 메시지는 ${Oe(t.chat.hidden)}개예요.`:`${s}\uC5B4\uC694.`;if(!n)return i;let o=t.scenes?Math.min(a,n.found):0;return o?b`${i} 기억은 메시지 ${Oe(n.total)}개를 읽었고, 그 가운데 ${Oe(n.found-o)}개를 이 방에서 찾았어요. ${Oe(o)}개는 빈 자리예요.`:b`${i} 기억은 메시지 ${Oe(n.total)}개를 읽었고, 그 가운데 ${Oe(n.found)}개를 이 방에서 찾았어요.`}function Sn({compare:t,lead:n,backup:a=!1,children:s}){let i=t.report;if(!i||i.state==="none")return null;let{fix:o,off:r}=Sr(i,a,!!t.fill),l=i.state==="same";return e("div",{class:`mem-note${l?"":" warn"} mem-align`,"data-state":i.state,children:[n&&e("span",{children:n}),e("span",{class:"mem-align-sizes",children:$r(i)}),(o.length>0||r.length>0)&&e("ul",{class:"mem-align-list",children:[r.map(m=>e("li",{class:"is-off",children:m},m)),o.map(m=>e("li",{children:m},m))]}),s]})}var st=t=>t.toLocaleString("ko-KR");function Mr(t){let n=[],a=[`\uC7A5\uBA74 ${st(t.scenes)}\uAC1C`,`\uC54C\uAC8C \uB41C \uC0AC\uC2E4 ${st(t.facts)}\uAC1C`,t.chapters?b`챕터 ${st(t.chapters)}개`:"",t.arcs?`\uD070 \uD750\uB984 ${st(t.arcs)}\uAC1C`:""].filter(Boolean);n.push(a.join(" \xB7 ")),t.threads.all&&n.push(`\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C ${st(t.threads.open)}\uAC1C${t.threads.all>t.threads.open?` (\uB05D\uB09C \uC77C\uAE4C\uC9C0 ${st(t.threads.all)}\uAC1C)`:""}`);let s=t.edited,i=s.scenes+s.facts+s.chapters+s.arcs+s.threads;if(i){let r=[s.scenes?`\uC7A5\uBA74 ${st(s.scenes)}`:"",s.facts?`\uC0AC\uC2E4 ${st(s.facts)}`:"",s.chapters?b`챕터 ${st(s.chapters)}`:"",s.arcs?`\uD070 \uD750\uB984 ${st(s.arcs)}`:"",s.threads?`\uC7A5\uBD80 ${st(s.threads)}`:""].filter(Boolean);n.push(`\uADF8 \uAC00\uC6B4\uB370 \uC9C1\uC811 \uACE0\uCE5C \uAC83 ${st(i)}\uAC1C (${r.join(" \xB7 ")})`)}let o=[t.marks.excluded?`\uD68C\uC0C1\uC5D0\uC11C \uBE80 \uD45C\uC2DC ${st(t.marks.excluded)}\uAC1C`:"",t.marks.pinned?`\uC911\uC694 \uD45C\uC2DC ${st(t.marks.pinned)}\uAC1C`:""].filter(Boolean);return o.length&&n.push(o.join(" \xB7 ")),t.conflicts&&n.push(`\uAE30\uB85D \uCDA9\uB3CC ${st(t.conflicts)}\uAC1C\uC640 \uACE0\uB978 \uB2F5`),t.attributionRuns&&n.push(`\uB300\uC0AC \uD655\uC778 \uAE30\uB85D ${st(t.attributionRuns)}\uBC88`),n}function pa({onClose:t}){let{chatId:n,act:a,jump:s,info:i}=J(),[o,r]=w(null),[l,m]=w(null),[c,f]=w(!1),[d,u]=w(!1);Q(()=>{let k=!0;return $.get(ie(n,"/reset")).then(x=>k&&r(x),x=>k&&m(x instanceof Error?x.message:String(x))),()=>{k=!1}},[n]);let p=!!o?.busy||Ke(i),g=!o||p||!o.connection||c,h=async()=>{if(!o)return;let k=o.empty?"\uAE30\uC5B5\uC774 \uC544\uC9C1 \uC5C6\uC5B4\uC11C \uC9C0\uC6B8 \uAC83\uC740 \uC5C6\uC5B4\uC694.":`\uC7A5\uBA74 ${st(o.scenes)}\uAC1C \xB7 \uC54C\uAC8C \uB41C \uC0AC\uC2E4 ${st(o.facts)}\uAC1C\uB97C \uC9C0\uC6CC\uC694. ${d?"\uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACA8\uC694.":"\uC0AC\uBCF8\uC744 \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uCDE8\uC18C\uD558\uACE0 '\uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uCF1C \uC8FC\uC138\uC694."}`;if(!await te("\uAE30\uC5B5\uC744 \uC9C0\uC6B0\uACE0 \uCC98\uC74C\uBD80\uD130 \uC815\uB9AC\uD560\uAE4C\uC694?",{body:k,ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;f(!0);let x=await a(()=>$.post(N(n,"/start"),{fresh:!0,copy:d&&!o.empty}),"\uAE30\uC5B5\uC744 \uBE44\uC6B0\uACE0 \uCC98\uC74C\uBD80\uD130 \uC815\uB9AC\uB97C \uC2DC\uC791\uD588\uC5B4\uC694.",["info","store","threads","conflicts","world","names"]);f(!1),x&&(t(),s({tab:"home"}))};return e(Me,{title:"\uAE30\uC5B5 \uCD08\uAE30\uD654",onClose:t,footer:e("div",{class:"mem-foot",children:[e("span",{class:"mem-foot-text field-hint",children:c?"\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uD655\uC778\uD558\uB294 \uC911\u2026":""}),e("button",{class:"btn danger",disabled:g,onClick:()=>{h()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uACE0 \uCC98\uC74C\uBD80\uD130 \uC815\uB9AC"]})]}),children:e("div",{class:"mem-reset",children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uBA54\uC2DC\uC9C0 1\uBC88\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC694.")}),l?e("p",{class:"mem-note warn",children:l}):o?e(z,{children:[p&&e("p",{class:"mem-note warn",children:"\uC9C0\uAE08 \uC815\uB9AC \uC911\uC774\uC5D0\uC694. \uD55C\uB208\uC5D0\uC11C \uBA48\uCD98 \uB4A4\uC5D0 \uB20C\uB7EC \uC8FC\uC138\uC694."}),!o.connection&&e("p",{class:"mem-note warn",children:"\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC815\uD574 \uC8FC\uC138\uC694 (\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5)."}),e("span",{class:"field-label",children:"\uC9C0\uC6CC\uC9C0\uB294 \uAC83"}),o.empty?e("p",{class:"field-hint",children:"\uC544\uC9C1 \uC313\uC778 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694."}):e("ul",{class:"mem-list",children:Mr(o).map(k=>e("li",{children:k},k))}),e("span",{class:"field-label",children:"\uADF8\uB300\uB85C \uB450\uB294 \uAC83"}),e("p",{class:"field-hint",children:[b("\uCC44\uD305 \uBA54\uC2DC\uC9C0, \uC774 \uBC29 \uC124\uC815, \uC774\uB984 \uC815\uB9AC"),o.selected?`, \uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5 ${st(o.selected)}\uAC1C`:"",o.props?`, \uC18C\uD488 ${st(o.props)}\uAC1C`:"",b("\uB294 \uADF8\uB300\uB85C\uC608\uC694. \uC228\uAE34 \uBA54\uC2DC\uC9C0 \uAC00\uC6B4\uB370 \uAE30\uC5B5\uC774 \uC77D\uB358 \uAC83\uB3C4 \uACC4\uC18D \uC77D\uC5B4\uC694.")]}),e("span",{class:"field-label",children:"\uB418\uB3CC\uB9AC\uAE30"}),!o.empty&&e(mt,{label:"\uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30",hint:"\uCF1C\uBA74 \uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uAE30\uACE0 \uC9C0\uC6CC\uC694. \uBC31\uC5C5 \uD0ED\uC758 \uC0AC\uBCF8\uC5D0\uC11C '\uAE30\uC5B5 \uCD08\uAE30\uD654 \uC9C1\uC804'\uC744 \uACE0\uB974\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694. \uB044\uBA74 \uC9C0\uC6B4 \uAE30\uC5B5\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",checked:d,onChange:u}),e("p",{class:"field-hint",children:["\uC0AC\uBCF8\uC740 \uC800\uC808\uB85C \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC694. \uB0A8\uAE34 \uC0AC\uBCF8\uB3C4 \uCD5C\uADFC \uAC83\uBD80\uD130 \uC5F4 \uAC1C\uCBE4\uB9CC \uB0A8\uC73C\uB2C8, \uC624\uB798 \uAC04\uC9C1\uD558\uB824\uBA74"," ",e("button",{class:"mem-inline",onClick:()=>{t(),s({tab:"backup"})},children:"\uBC31\uC5C5 \uD30C\uC77C"}),"\uB85C \uBC1B\uC544 \uB450\uC138\uC694."]}),e("span",{class:"field-label",children:"\uB2E4\uC2DC \uC815\uB9AC"}),e("p",{class:"field-hint",children:[o.messages!=null?b`메시지 ${st(o.messages)}개를`:b("\uBA54\uC2DC\uC9C0\uB97C"),b(" \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC77D\uC5B4\uC694. \uCC98\uC74C \uC815\uB9AC\uD560 \uB54C\uCC98\uB7FC \uC624\uB798 \uAC78\uB9AC\uACE0 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uB9CE\uC774 \uBD88\uB7EC\uC694. \uADF8\uB3D9\uC548 \uB2F5\uC7A5\uC5D0\uB294 \uB2E4\uC2DC \uC815\uB9AC\uB41C \uB9CC\uD07C\uB9CC \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC00\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC744 \uBC14\uAFC0 \uAC70\uBA74 \uBA3C\uC800 \uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5 \u203A '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uC744 \uBC14\uAFD4 \uC8FC\uC138\uC694. \uB204\uB974\uBA74 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uB2F5\uD558\uB294\uC9C0 \uBA3C\uC800 \uD655\uC778\uD558\uACE0, \uB2F5\uD558\uC9C0 \uC54A\uC73C\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694.")]})]}):e("div",{class:"loading",children:"\uC138\uB294 \uC911\u2026"})]})})}function ms(t){let[n,a]=w(t.item.title),[s,i]=w(t.item.summary);return e(Me,{title:"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5",onClose:t.onClose,dirty:n!==t.item.title||s!==t.item.summary,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:t.onRemove,children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!n.trim()||!s.trim(),onClick:()=>t.onSave(n,s),children:"\uC800\uC7A5"})]}),children:[t.note&&e("p",{class:"mem-note",children:t.note}),e(U,{label:"\uC81C\uBAA9",value:n,onValue:a,maxLength:100}),e(U,{label:"\uB0B4\uC6A9",value:s,onValue:i,long:!0,rows:5,maxLength:4e3}),t.item.parts.map((o,r)=>e("blockquote",{class:"mem-quote-text",children:o.text},r))]})}function Zo({chatId:t,parts:n,onClose:a}){let[s,i]=w(null),[o,r]=w(null),l=Ie(!0);if(Q(()=>{let c=f=>$.post(N(t,"/selected-memory"),{parts:n.map(d=>({sourceId:d.id,text:f?d.plain:d.text}))});return(async()=>{try{let f;try{f=await c(!1)}catch(d){if(!(d instanceof Error&&d.message.includes("\uC6D0\uBB38\uACFC \uC77C\uCE58\uD558\uC9C0"))||!n.some(p=>p.plain&&p.plain!==p.text))throw d;f=await c(!0)}l.current?i(f):ae(f.duplicate?"\uC774\uBBF8 \uC815\uB9AC\uD55C \uAE00\uC774\uC5D0\uC694.":"\uACE0\uB978 \uAE00\uC744 \uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC\uD588\uC5B4\uC694. \uAE30\uC5B5 \uC11C\uC7AC \u203A \uD55C\uB208\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694.")}catch(f){l.current?r(f instanceof Error?f.message:String(f)):kt(f)}})(),()=>{l.current=!1}},[]),!s)return e(Me,{title:"\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC",onClose:a,children:[o?e("p",{class:"mem-note warn",children:["\uC815\uB9AC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. ",o]}):e("p",{class:"mem-note",children:[e("span",{children:"\uACE0\uB978 \uAE00\uC744 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694\u2026 (\uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694)"}),e("span",{children:"\uB2EB\uC544\uB3C4 \uC815\uB9AC\uB294 \uB05D\uAE4C\uC9C0 \uD558\uACE0 \uC54C\uB824 \uB4DC\uB824\uC694."})]}),n.map((c,f)=>e("blockquote",{class:"mem-quote-text",children:c.text},f))]});let{memory:m}=s;return e(ms,{item:m,note:s.duplicate?"\uC774\uBBF8 \uC815\uB9AC\uD55C \uAE00\uC774\uB77C \uB0A8\uACA8 \uB454 \uAC83\uC744 \uBCF4\uC5EC \uB4DC\uB824\uC694.":"\uC815\uB9AC\uD588\uC5B4\uC694. \uACE0\uCE60 \uB370\uAC00 \uC788\uC73C\uBA74 \uACE0\uCCD0\uC11C \uC800\uC7A5\uD574\uC694. \uAD00\uB828\uB41C \uC774\uC57C\uAE30\uAC00 \uB098\uC624\uBA74 \uC6D0\uBB38\uACFC \uD568\uAED8 \uB2F5\uC7A5\uC5D0 \uCC38\uACE0\uD574\uC694.",onClose:a,onSave:async(c,f)=>{try{await $.post(ie(t,`/selected-memory/${ke(m.id)}`),{title:c,summary:f}),ae("\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5\uC744 \uACE0\uCCE4\uC5B4\uC694."),a()}catch(d){kt(d)}},onRemove:async()=>{if(await te("\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0}))try{await $.del(N(t,`/selected-memory/${ke(m.id)}`)),ae("\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6E0\uC5B4\uC694."),a()}catch(c){kt(c)}}})}var ei=96*1024*1024,ft=t=>t.toLocaleString("ko-KR"),ua=t=>t>=1024*1024?`${(t/1024/1024).toFixed(t>=10*1024*1024?0:1)}MB`:`${Math.max(1,Math.round(t/1024))}KB`;function Tr(t){let n=[t.had?`\uC774\uBBF8 \uC788\uB358 \uAC83 ${ft(t.had)}\uAC1C`:"",t.apart?`\uC9C0\uAE08 \uC7A5\uBA74\uACFC \uB9DE\uC9C0 \uC54A\uB294 \uAC83 ${ft(t.apart)}\uAC1C`:"",t.wrong?`\uC22B\uC790\uC758 \uC218\uAC00 \uB2EC\uB77C \uBABB \uB123\uB294 \uAC83 ${ft(t.wrong)}\uAC1C`:""].filter(Boolean),a=b`이 방의 조각 ${ft(t.total)}개 중 ${ft(t.after)}개에 임베딩이 있어요.${t.after<t.total?" \uB0A8\uC740 \uAC83\uC740 '\uC784\uBCA0\uB529\uD558\uAE30'\uB85C \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694.":""}`;return t.added?`\uD30C\uC77C\uC758 \uC784\uBCA0\uB529 ${ft(t.pieces)}\uAC1C \uC911 ${ft(t.added)}\uAC1C\uB97C \uB123\uC5C8\uC5B4\uC694.${n.length?` ${n.join(", ")}\uB294 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694.`:""} ${a}`:t.had&&!t.apart&&!t.wrong?b`파일의 임베딩은 이 방에 이미 다 있어요. 바뀐 것은 없어요. ${a}`:t.apart&&!t.had?b("\uC774 \uBC29\uC758 \uC9C0\uAE08 \uC7A5\uBA74\uACFC \uB9DE\uB294 \uC784\uBCA0\uB529\uC774 \uC5C6\uC5B4\uC11C \uC544\uBB34\uAC83\uB3C4 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694. \uB2E4\uB978 \uBC29\uC758 \uC784\uBCA0\uB529\uC774\uAC70\uB098, \uAE30\uC5B5\uC744 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC11C \uC7A5\uBA74\uC758 \uAE00\uC774 \uB2EC\uB77C\uC9C4 \uAC70\uC608\uC694. \uAE30\uC5B5 \uBC31\uC5C5\uC744 \uBA3C\uC800 \uB123\uC740 \uB4A4\uC5D0 \uC62C\uB824 \uC8FC\uC138\uC694."):`\uC0C8\uB85C \uB123\uC744 \uAC83\uC774 \uC5C6\uC5B4\uC694 (${n.join(", ")}). \uBC14\uB010 \uAC83\uC740 \uC5C6\uC5B4\uC694. ${a}`}function ps({bare:t=!1}){let{info:n,chatId:a,reload:s}=J(),[i,o]=w(null),[r,l]=w(!1),[m,c]=w(!1),[f,d]=w(!1),[u,p]=w(null),g=Ke(n),h=()=>$.get(ie(a,"/vectors")).then(M=>(o(M),l(!1))).catch(()=>l(!0));Q(()=>{h()},[a,n?.vectors?.indexed,n?.vectors?.total,g]),Q(()=>p(null),[a]);let k=i?.file??null,x=async()=>{d(!0),ae("\uC784\uBCA0\uB529 \uBC31\uC5C5\uC744 \uBC1B\uB294 \uC911\uC774\uC5D0\uC694. \uD30C\uC77C\uC774 \uD06C\uBA74 \uC870\uAE08 \uAC78\uB824\uC694.");try{await Oo(`/memory-module${ie(a,"/vectors/download")}`,"\uC784\uBCA0\uB529\uBC31\uC5C5.json")}catch(M){ae(M instanceof Error?M.message:String(M),"error")}finally{d(!1)}},E=async()=>{let M=await ca("");if(M){if(M.size>ei){ae(`\uC784\uBCA0\uB529 \uBC31\uC5C5\uC774 \uB108\uBB34 \uCEE4\uC694 (${ua(ei)}\uAE4C\uC9C0).`,"error");return}c(!0),p(null);try{let S=await _t.sendFile(`/memory-module${ie(a,"/vectors/upload")}`,M);p(S),ae(S.added?`\uC784\uBCA0\uB529 ${ft(S.added)}\uAC1C\uB97C \uB123\uC5C8\uC5B4\uC694.`:"\uC0C8\uB85C \uB123\uC740 \uC784\uBCA0\uB529\uC740 \uC5C6\uC5B4\uC694."),await Promise.all([h(),s(["info"])])}catch(S){ae(S instanceof Error?S.message:String(S),"error")}finally{c(!1)}}},_=r?"\uC784\uBCA0\uB529\uC774 \uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.":i?k?b`이 방의 임베딩: 조각 ${ft(k.pieces)}개, ${ua(k.bytes)} (${k.model})`:b("\uC774 \uBC29\uC5D0\uB294 \uC544\uC9C1 \uC784\uBCA0\uB529\uC774 \uC5C6\uC5B4\uC694."):"\uC138\uB294 \uC911\u2026",v=i?i.on?k&&i.model&&k.model.toLowerCase()!==i.model.toLowerCase()?`\uC9C0\uAE08 \uC784\uBCA0\uB529 \uBAA8\uB378(${i.model})\uACFC \uB2EC\uB77C\uC11C \uC774 \uC784\uBCA0\uB529\uC740 \uCC3E\uAE30\uC5D0 \uC4F0\uC774\uC9C0 \uC54A\uC544\uC694. \uC9C0\uAE08 \uBAA8\uB378\uC758 \uC784\uBCA0\uB529\uC740 \uC0C8\uB85C \uB9CC\uB4E4\uC5B4\uC57C \uD574\uC694('\uC784\uBCA0\uB529\uD558\uAE30').`:"":"\uB73B\uC73C\uB85C \uCC3E\uAE30\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC62C\uB9B4 \uC218 \uC788\uC5B4\uC694.":"",y=e(z,{children:[e("span",{class:"field-hint",children:_}),v&&e("span",{class:"field-hint",children:v}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",disabled:!k||f,onClick:()=>{x()},children:[e(j,{name:"download"}),f?"\uBC1B\uB294 \uC911\u2026":"\uC784\uBCA0\uB529 \uB0B4\uB824\uBC1B\uAE30"]}),e("button",{class:"btn small",disabled:g||m||!i?.on||!i.can,onClick:()=>{E()},children:[e(j,{name:"upload"}),m?"\uC62C\uB9AC\uB294 \uC911\u2026":"\uC784\uBCA0\uB529 \uC62C\uB9AC\uAE30"]})]}),g&&e("span",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uC62C\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uC9C0\uAE08 \uB0B4\uB824\uBC1B\uC73C\uBA74 \uC9C0\uAE08\uAE4C\uC9C0 \uB9CC\uB4E0 \uC784\uBCA0\uB529\uB9CC \uB4E4\uC5B4 \uC788\uC5B4\uC694."}),u&&e("p",{class:"mem-note",children:Tr(u)})]}),I="\uB73B\uC73C\uB85C \uCC3E\uAE30 \uC0C9\uC778(\uC784\uBCA0\uB529)\uB9CC \uB530\uB85C \uC8FC\uACE0\uBC1B\uC544\uC694. \uC0C9\uC778\uC740 \uCEE4\uC11C \uAE30\uC5B5 \uBC31\uC5C5\uC5D0\uB294 8MB\uAE4C\uC9C0\uB9CC \uB4E4\uC5B4\uAC00\uC694. \uAE30\uC5B5 \uBC31\uC5C5\uC744 \uBA3C\uC800 \uB123\uACE0 \uADF8\uB2E4\uC74C\uC5D0 \uC774 \uD30C\uC77C\uC744 \uC62C\uB9AC\uBA74, \uC9C0\uAE08 \uC7A5\uBA74\uACFC \uB9DE\uB294 \uAC83\uB9CC \uB123\uC5B4\uC11C \uC784\uBCA0\uB529\uC744 \uB2E4\uC2DC \uB9CC\uB4E4\uC9C0 \uC54A\uC544\uB3C4 \uB3FC\uC694. \uC9C0\uAE08 \uC788\uB294 \uC784\uBCA0\uB529\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694.";return t?e("div",{class:"mem-vectors",children:[e("b",{children:b("\uC774 \uBC29\uC758 \uC784\uBCA0\uB529 \uBC31\uC5C5")}),e("span",{class:"field-hint",children:I}),y]}):e(ee,{title:"\uC784\uBCA0\uB529 \uBC31\uC5C5",hint:I,children:y})}function us(){let{info:t,chatId:n,reload:a}=J(),[s,i]=w(null),[o,r]=w(!1),[l,m]=w(!1),c=Ke(t),f=x=>ae(x instanceof Error?x.message:String(x),"error"),d=()=>$.get(ie(n,"/embed")).then(x=>(i(x),r(!1))).catch(()=>r(!0));Q(()=>{d()},[n,c,t?.vectors?.indexed,t?.vectors?.total,t?.scenes?.count]);let u=s?.job?.state??null;Q(()=>{if(u!=="running")return;let x=setInterval(()=>{d()},2e3);return()=>clearInterval(x)},[u,n]);let p=Ie(null);return Q(()=>{if(p.current==="running"&&u&&u!=="running"){let x=s.job;u==="done"?ae(`\uC784\uBCA0\uB529\uC744 \uB2E4 \uB9CC\uB4E4\uC5C8\uC5B4\uC694 (\uC870\uAC01 ${ft(x.done)}\uAC1C).`):u==="stopped"?ae("\uC784\uBCA0\uB529\uC744 \uBA48\uCDC4\uC5B4\uC694. \uB9CC\uB4E0 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC5B4\uC694."):ae(`\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694. ${x.error??""}`,"error"),a(["info"])}p.current=u},[u]),Q(()=>{p.current=null},[n]),{view:s,failed:o,doing:l,tidying:c,start:async()=>{m(!0);try{let x=await $.post(ie(n,"/embed"));i(x),!x.started&&x.job?.state!=="running"&&ae("\uC784\uBCA0\uB529\uC740 \uC774\uBBF8 \uB2E4 \uB9CC\uB4E4\uC5B4\uC838 \uC788\uC5B4\uC694.")}catch(x){f(x)}finally{m(!1)}},stop:()=>$.post(ie(n,"/embed/stop")).then(i).catch(f),setManual:async x=>{try{await $.post("/settings/lite-embed-manual",{manual:x}),ae(x?"\uC784\uBCA0\uB529\uC740 \uC774\uC81C '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uC5B4\uC694.":"\uC784\uBCA0\uB529\uC744 \uB2E4\uC2DC \uC800\uC808\uB85C \uB9CC\uB4E4\uC5B4\uC694."),await d()}catch(E){f(E)}}}}function fs(t,n=!1){let a=t.total??0,s=t.left??0,i=t.job;if(i?.state==="running")return`\uC784\uBCA0\uB529\uD558\uB294 \uC911\uC774\uC5D0\uC694: \uC870\uAC01 ${ft(a)}\uAC1C \uC911 ${ft(a-s)}\uAC1C\uAC00 \uC788\uC5B4\uC694 (\uC774\uBC88\uC5D0 ${ft(i.done)}\uAC1C \uB9CC\uB4E6).${t.tidying?" \uC9C0\uAE08 \uB3C4\uB294 \uC815\uB9AC\uAC00 \uB05D\uB098\uBA74 \uC774\uC5B4\uC11C \uD574\uC694.":""}`;let o=n?"":"\uC784\uBCA0\uB529: ";return a?s?`${o}\uC870\uAC01 ${ft(a)}\uAC1C \uC911 ${ft(a-s)}\uAC1C\uAC00 \uC788\uC5B4\uC694. ${t.manual?"\uB098\uBA38\uC9C0\uB294 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB974\uBA74 \uB9CC\uB4E4\uC5B4\uC694.":"\uB098\uBA38\uC9C0\uB294 \uB2E4\uC74C \uC815\uB9AC \uB54C \uC800\uC808\uB85C \uB9CC\uB4E4\uACE0, \uC9C0\uAE08 \uB9CC\uB4E4\uB824\uBA74 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB20C\uB7EC\uC694."}`:`${o}\uC870\uAC01 ${ft(a)}\uAC1C\uAC00 \uBAA8\uB450 \uC788\uC5B4\uC694.`:`${o}\uC544\uC9C1 \uC784\uBCA0\uB529\uD560 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.`}function ti({full:t=!1}){let{view:n,failed:a,doing:s,tidying:i,start:o,stop:r,setManual:l}=us();if(!n)return t?e("span",{class:"field-hint",children:a?"\uC784\uBCA0\uB529\uC774 \uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.":"\uC138\uB294 \uC911\u2026"}):null;let m=t?e(mt,{label:"\uC784\uBCA0\uB529\uC740 \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uAE30",hint:"\uAEBC \uB450\uBA74(\uCC98\uC74C \uBAA8\uC2B5) \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uAC70\uB098 \uACE0\uCE60 \uB54C\uB9C8\uB2E4 \uC800\uC808\uB85C \uB9CC\uB4E4\uC5B4\uC694. \uCF1C\uBA74 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uC5B4\uC694. \uC11C\uC7AC\uB97C \uB2E4 \uACE0\uCE5C \uB4A4\uC5D0 \uD55C \uBC88\uC5D0 \uB9CC\uB4E4\uACE0 \uC2F6\uC744 \uB54C \uCF1C\uC694. \uC784\uBCA0\uB529\uC774 \uC5C6\uB294 \uC870\uAC01\uC740 \uB73B\uC73C\uB85C \uCC3E\uAE30\uC5D0\uC11C \uBE60\uC9C0\uACE0 \uB0B1\uB9D0\uB85C\uB9CC \uCC3E\uC544\uC694. \uBAA8\uB4E0 \uBC29\uC5D0 \uAC19\uC774 \uC801\uC6A9\uB3FC\uC694.",checked:n.manual,onChange:p=>{l(p)}}):null;if(!n.on||!n.model)return m;let c=n.left??0,f=n.job,d=f?.state==="running",u=fs(n);return e("div",{class:"mem-embed",children:[e("span",{class:"field-hint",children:u}),f?.state==="failed"&&f.error&&e("p",{class:"mem-note warn",children:["\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694. ",f.error]}),t&&!d&&i&&c>0&&!n.manual&&e("span",{class:"field-hint",children:"\uC9C0\uAE08 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uC784\uBCA0\uB529\uC740 \uC774 \uC815\uB9AC\uC758 \uB9E8 \uB05D\uC5D0 \uB9CC\uB4E4\uC5B4\uC11C, \uC815\uB9AC\uAC00 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0\uB294 \uC22B\uC790\uAC00 \uADF8\uB300\uB85C\uC608\uC694."}),e("div",{class:"btn-row",children:d?e("button",{class:"btn small",onClick:()=>{r()},children:[e(j,{name:"stop"}),"\uC784\uBCA0\uB529 \uBA48\uCD94\uAE30"]}):e("button",{class:"btn small",disabled:s||i||!c,onClick:()=>{o()},children:[e(j,{name:"scan"}),"\uC784\uBCA0\uB529\uD558\uAE30"]})}),!d&&i&&c>0&&e("span",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uB204\uB97C \uC218 \uC5C6\uC5B4\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB20C\uB7EC \uC8FC\uC138\uC694."}),m]})}var Ue=t=>t.toLocaleString("ko-KR"),Er={idle:"\uC26C\uB294 \uC911\uC774\uC5D0\uC694",running:"\uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694",done:"\uC815\uB9AC\uB97C \uB9C8\uCCE4\uC5B4\uC694",error:"\uC624\uB958\uB85C \uBA48\uCDC4\uC5B4\uC694"};function ni(t,n,a){let s=t.state??"idle";if(a&&s==="error")return"\uBA48\uCDB0 \uC788\uC5B4\uC694";let o=[(s==="running"||s==="error")&&t.stage?b(t.stage):"",n&&s==="running"&&t.total?`${t.done??0}/${t.total}`:""].filter(Boolean).join(" ");return`${Er[s]??s}${o?`: ${o}`:""}`}var Ar={ok:" ok",warn:"",bad:" bad",wait:" wait"};function Dr({line:t,open:n,primary:a,onToggle:s}){let i=!!t.detail&&!t.forced,o=!!t.detail&&(t.forced||n),r=e("span",{class:"mem-st-title",children:[t.title,i&&e(j,{name:n?"up":"down"})]}),l=e("span",{class:"mem-st-state",children:t.state});return e("div",{class:"mem-st-item","data-row":t.id,"data-tone":t.tone,children:[e("div",{class:`mem-st-row${t.body?" is-top":""}`,children:[e("span",{class:`mem-sev${Ar[t.tone]}`,"aria-hidden":"true"}),e("div",{class:"mem-st-main",children:t.body?e(z,{children:[i?e("button",{class:"mem-st-tap","aria-expanded":n,onClick:s,children:r}):r,t.body]}):i?e("button",{class:"mem-st-tap","aria-expanded":n,onClick:s,children:[r,l]}):e(z,{children:[r,l]})}),t.action&&e("button",{class:`btn${a?" primary":""}`,disabled:t.action.disabled,onClick:t.action.run,children:t.action.label})]}),o&&e("div",{class:`mem-st-detail${t.wide?" wide":""}`,children:t.detail})]})}function si({status:t,world:n,conflicts:a,dupes:s,onBackup:i}){let{info:o,threads:r,act:l,chatId:m,jump:c,actions:f,clock:d,convo:u,trim:p,story:g}=J(),h=Pe(),[k,x]=w(null),[E,_]=w(!1),[v,y]=w(0),[I,M]=w(!1),[S,F]=w(null),[K,C]=w(null);Q(()=>{let T=!0;return rn().then(fe=>T&&C(fe)).catch(()=>{}),()=>{T=!1}},[]);let H=us(),de=o?Ke(o):!0,_e=`${m}|${o?.liteHold?.at??""}|${o?.summary?.needsRebuild?1:0}|${o?.scenes?.count??0}|${o?.scenes?.coveredThrough??0}|${de?1:0}|${v}`;if(Q(()=>{if(de)return;let T=!0;return $.get(N(m,"/lite/compare")).then(fe=>{T&&(x(fe),_(!1))}).catch(()=>{T&&(x(null),_(!0))}),()=>{T=!1}},[_e]),!o)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let se=Ke(o),ne=o.job??{},q=o.sceneJob??{},Z=o.summary?.lastTidy,P=r??[],re=Xn(o,P),V=P.filter(T=>T.status==="open"&&!T.plan),Ce=V.filter(T=>re-Qn(T)>=cn),R=(o.deadlines??[]).filter(T=>T.state==="overdue"),oe=P.filter(T=>T.status==="open"&&T.plan),ve=Date.now()-864e5,B=P.filter(T=>T.status!=="open"&&T.updatedAt&&Date.parse(T.updatedAt)>ve&&!/직접/.test(T.closed?.how??"")).slice(0,5),W=o.health,he=o.liteHold??null,O=k?.report??null,G=async()=>{if(!await te("\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC08\uAE4C\uC694?",{body:b("\uC7A5\uBA74 \xB7 \uC54C\uAC8C \uB41C \uC0AC\uC2E4 \xB7 \uC7A5\uBD80 \xB7 \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC740 \uD558\uB098\uB3C4 \uBC84\uB9AC\uC9C0 \uC54A\uC544\uC694. \uC228\uAE34 \uBA54\uC2DC\uC9C0\uC5D0\uB294 \uAE30\uC5B5 \uC11C\uC7AC\uB9CC \uC77D\uB294 \uD45C\uC2DC\uB97C \uBD99\uC774\uACE0(AI \uC5D0\uAC8C\uB294 \uADF8\uB300\uB85C \uBCF4\uB0B4\uC9C0 \uC54A\uC544\uC694), \uAE00\uC774 \uB2EC\uB77C\uC9C4 \uC61B \uBA54\uC2DC\uC9C0\uB294 \uB2E4\uC2DC \uC77D\uC9C0 \uC54A\uACE0 \uC9C0\uAE08 \uAE00\uC744 \uC77D\uC740 \uAC83\uC73C\uB85C \uC801\uC5B4 \uB46C\uC694."),ok:"\uC774\uC5B4 \uAC00\uAE30"}))return;let fe=null,Ee=await l(async()=>{fe=await $.post(N(m,"/lite/ledger-accept"))});y(nt=>nt+1),Ee&&ae(fe?.matched===!1?"\uB9DE\uCD9C \uC218 \uC788\uB294 \uB9CC\uD07C \uB9DE\uCDC4\uC5B4\uC694. \uC5B4\uAE0B\uB09C \uACF3\uC774 \uB0A8\uC544 \uC788\uACE0, \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694.":b("\uAE30\uC5B5\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uC5D0 \uB9DE\uCDC4\uC5B4\uC694. \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uC694."))},ue=k?.reread??null,Je=async()=>{!ue||!await te("\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uC744\uAE4C\uC694?",{body:b`장면 ${ue.scenes}개와 알게 된 사실 ${ue.facts}개${ue.edits?`(\uC9C1\uC811 \uACE0\uCE5C \uAC83 ${ue.edits}\uAC1C \uD3EC\uD568)`:""}${ue.chapters?b`, 챕터 ${ue.chapters}개`:""}가 사라지고, 이 방에 남아 있는 메시지는 정리 모델로 새로 읽어요.${ds(ue)} ${Ft}`,ok:"\uB2E4\uC2DC \uC77D\uAE30",danger:!0})||(await l(()=>$.post(N(m,"/lite/scene-reread")),"\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694."),y(fe=>fe+1))},we=k?.redo??null,Ve=we?`${we.scenes.slice(0,6).join(" \xB7 ")}${we.count>6?` \uC678 ${we.count-6}\uAC1C`:""}`:"",et=we?we.count-we.ooc:0,Ge=async()=>{!we||!await te("\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uC744\uAE4C\uC694?",{body:b`글이 달라진 메시지가 든 장면 ${we.count}개(${Ve})만 지금 글로 다시 읽어요. 그 장면의 요약 · 사건 · 대사 · 알게 된 사실을 새로 적고, 다른 장면 · 사실 · 장부(끝나지 않은 일 · 약속 · 최근 생활)는 그대로예요.${et?b` 기억 모델을 ${et}번 불러요(안 되면 한 번 더).`:""}${we.edits?` \uADF8 \uC7A5\uBA74\uC5D0\uC11C \uC9C1\uC811 \uACE0\uCE5C \uAC83 ${we.edits}\uAC1C(\uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uB300\uC0AC\uC758 \uD654\uC790)\uB294 \uC0C8\uB85C \uC801\uD600\uC694(\uAC19\uC740 \uB300\uC0AC\uC758 \uD654\uC790\uB294 \uB0A8\uACA8\uC694).`:""} 그 장면이 든 챕터는 다음 정리 때 다시 요약해요. ${Ft}`,ok:"\uB2E4\uC2DC \uC77D\uAE30"})||(await l(()=>$.post(N(m,"/lite/scene-redo")),"\uBC14\uB010 \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uC77D\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uC11C\uC7AC \uC0C1\uD0DC\uC758 \uC7A5\uBA74 \uC815\uB9AC \uC904\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694."),y(fe=>fe+1))},ge=k?.fill??null,ot=async()=>{if(!ge||!await te("\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC08\uAE4C\uC694?",{body:b`기억은 읽었지만 이 방에는 없는 메시지 ${ge.count.toLocaleString("ko-KR")}개(${Qo(ge)})의 자리를 빈 자리로 둬요. 장면 · 알게 된 사실 · 장부 · 직접 고친 것은 하나도 버리지 않고, 정리 모델도 다시 쓰지 않아요. 채팅방의 메시지는 바뀌지 않아요.${ge.tail?b(" \uB4A4\uCABD\uC774 \uBE48 \uBC29\uC5D0\uC11C\uB294 \uB9C8\uC9C0\uB9C9 \uBA54\uC2DC\uC9C0\uB97C \uACE0\uCE58\uAC70\uB098 \uB2E4\uC2DC \uBC1B\uC73C\uBA74 \uC815\uB9AC\uAC00 \uBA48\uCD94\uACE0 \uC5B4\uB5BB\uAC8C \uD560\uC9C0 \uBB3C\uC5B4\uBD10\uC694."):""} ${Ft}`,ok:"\uBE48 \uC790\uB9AC\uB85C \uB450\uAE30"}))return;let fe=null,Ee=await l(async()=>{fe=await $.post(N(m,"/lite/fill"))});y(gt=>gt+1);let nt=fe;Ee&&ae(nt?.matched===!1?"\uBE48 \uC790\uB9AC\uB97C \uB480\uC9C0\uB9CC \uC5B4\uAE0B\uB09C \uACF3\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694.":b`빈 자리 ${(nt?.filled??ge.count).toLocaleString("ko-KR")}개를 두고 기억을 이 방의 채팅에 맞췄어요. 이어서 정리해요.`)},ct=!!(o.summary?.needsRebuild||he),pt=O?.state==="fixable"||O?.state==="broken",Ye=O?O.scenes??O.ledger:null,ze=!!(Ye&&Ye.missingTail+Ye.missingHead>0&&Ye.missing===Ye.missingTail+Ye.missingHead&&!Ye.extra),A=O?he?Ye&&Ye.missing>0&&!Ye.changed&&!Ye.extra?b("\uAE30\uC5B5\uC774 \uC77D\uC740 \uBA54\uC2DC\uC9C0 \uAC00\uC6B4\uB370 \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uAC83\uC774 \uC788\uC5B4\uC11C \uC7A5\uBA74 \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694."):b("\uC608\uC804 \uBA54\uC2DC\uC9C0\uAC00 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC77D\uC740 \uAC83\uACFC \uB2EC\uB77C\uC11C \uC7A5\uBA74 \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694."):o.summary?.needsRebuild?b("\uC608\uC804 \uBA54\uC2DC\uC9C0\uAC00 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC77D\uC740 \uAC83\uACFC \uB2EC\uB77C\uC11C \uC7A5\uBD80(\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C \xB7 \uC57D\uC18D \xB7 \uCD5C\uADFC \uC0DD\uD65C)\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uC801\uC5B4 \uB454 \uAC83\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694."):O.state==="broken"?b("\uAE30\uC5B5\uACFC \uC774 \uBC29\uC758 \uCC44\uD305\uC774 \uC5B4\uAE0B\uB098 \uC788\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694."):b("\uAE30\uC5B5\uACFC \uC774 \uBC29\uC758 \uCC44\uD305\uC774 \uC870\uAE08 \uB2EC\uB77C\uC694."):"",le=O?O.state==="same"?b("\uC9C0\uAE08\uC740 \uAE30\uC5B5\uACFC \uCC44\uD305\uC774 \uB2E4\uC2DC \uB9DE\uC544\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uBA48\uCDA4\uC774 \uD480\uB824\uC694."):O.state==="fixable"?O.quiet?b("\uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uB9DE\uCD9C \uC218 \uC788\uC5B4\uC694. \uB2E4\uC74C\uC5D0 \uC815\uB9AC\uD558\uAC70\uB098 \uB2F5\uC7A5\uD560 \uB54C \uC800\uC808\uB85C \uB9DE\uCDB0\uC9C0\uACE0, \uC9C0\uAE08 \uB9DE\uCD94\uB824\uBA74 \uC544\uB798 \uB2E8\uCD94\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."):we?"\uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uB9DE\uCD9C \uC218 \uC788\uC5B4\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB294 \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uB2E4\uC2DC \uC77D\uC9C0 \uC54A\uACE0 \uAE30\uC5B5\uC744 \uADF8\uB300\uB85C \uB46C\uC694. \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uAE30\uC5B5\uC5D0 \uB123\uC73C\uB824\uBA74 '\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uAE30'(\uADF8 \uC7A5\uBA74\uB9CC)\uB098 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'(\uADF8 \uC7A5\uBA74\uBD80\uD130 \uB05D\uAE4C\uC9C0)\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.":"\uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uB9DE\uCD9C \uC218 \uC788\uC5B4\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB294 \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uB2E4\uC2DC \uC77D\uC9C0 \uC54A\uACE0 \uAE30\uC5B5\uC744 \uADF8\uB300\uB85C \uB46C\uC694. \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uAE30\uC5B5\uC5D0 \uB123\uC73C\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.":O.mixed?b("\uBC1B\uC544 \uB454 \uBC31\uC5C5\uC774 \uC788\uC73C\uBA74 \uBC31\uC5C5 \uD0ED\uC5D0\uC11C \uB2E4\uC2DC \uB123\uC5B4 \uC8FC\uC138\uC694. \uB123\uC744 \uB54C \uC774 \uBC29\uC758 \uCC44\uD305\uC5D0 \uB9DE\uCDB0\uC838\uC694."):ge?ze?b("'\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC790\uB9AC\uB97C \uBE44\uC6CC \uB450\uACE0, \uADF8 \uC7A5\uBA74\uACFC \uC0AC\uC2E4\uC744 \uADF8\uB300\uB85C \uAC00\uC9C4 \uCC44 \uC774\uC5B4 \uAC00\uC694. \uCC44\uD305 \uC804\uCCB4\uB97C \uAC00\uC838\uC628 \uBC29\uC774 \uC788\uB2E4\uBA74 \uAC70\uAE30\uC5D0 \uBC31\uC5C5\uC744 \uB123\uC5B4\uB3C4 \uB3FC\uC694(\uC6D0\uBB38\uAE4C\uC9C0 \uAC19\uC774 \uC788\uC5B4\uC694)."):b("'\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC790\uB9AC\uB97C \uBE44\uC6CC \uB450\uACE0, \uADF8 \uC7A5\uBA74\uACFC \uC0AC\uC2E4\uC744 \uADF8\uB300\uB85C \uAC00\uC9C4 \uCC44 \uC774\uC5B4 \uAC00\uC694. \uC9C0\uC6B4 \uBA54\uC2DC\uC9C0\uB97C \uAE30\uC5B5\uC5D0\uC11C\uB3C4 \uC9C0\uC6B0\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694."):ze?b("\uCC44\uD305 \uC804\uCCB4\uB97C \uAC00\uC838\uC628 \uBC29\uC5D0 \uBC31\uC5C5\uC744 \uB123\uC73C\uBA74 \uBAA8\uB450 \uB9DE\uC544\uC694. \uC774 \uBC29\uC5D0\uC11C \uADF8\uB300\uB85C \uC774\uC5B4 \uAC00\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694. \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC7A5\uBA74\uC740 \uC0AC\uB77C\uC838\uC694."):b("\uC774 \uBC29\uC5D0\uC11C \uADF8\uB300\uB85C \uC774\uC5B4 \uAC00\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694. \uC5B4\uAE0B\uB09C \uACF3 \uB4A4\uC758 \uC7A5\uBA74\uC744 \uC0C8\uB85C \uB9CC\uB4E4\uC5B4\uC694. \uBA54\uC2DC\uC9C0\uB97C \uC228\uACA8\uC11C \uB9DE\uCD9C \uC218 \uC788\uB294 \uACF3\uC740 \uC228\uAE30\uBA74 \uC800\uC808\uB85C \uD480\uB824\uC694."):"",Qe=async()=>{await te(b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uC744\uAE4C\uC694?"),{body:b("\uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC7A5\uBD80\uB294 \uADF8\uB300\uB85C \uB450\uACE0 \uCC55\uD130\uC640 \uD070 \uD750\uB984\uB9CC \uC0C8\uB85C \uBB36\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uCC55\uD130 \xB7 \uD070 \uD750\uB984\uC740 \uBC14\uB00C\uC5B4\uC694."),ok:"\uB2E4\uC2DC \uBB36\uAE30"})&&await l(()=>$.post(N(m,"/chapters/rebuild")),b("\uCC55\uD130\uB97C \uB2E4\uC2DC \uBB36\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694."))},ye=T=>()=>c(T),D=[];o.enabled||D.push({id:"on",title:"\uAE30\uC5B5 \uC4F0\uAE30",tone:"bad",state:b("\uC774 \uBC29\uC740 \uC544\uC9C1 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694"),action:{label:"\uCF1C\uAE30",disabled:se,run:()=>{l(()=>$.post(N(m,"/enable")),b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uCF30\uC5B4\uC694. \uCC98\uC74C \uCF30\uB2E4\uBA74 '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."),["info"])}},detail:e("span",{class:"field-hint",children:b("\uCF1C\uBA74 \uB2F5\uC7A5\uB9C8\uB2E4 \uC7A5\uBA74\uACFC \uC7A5\uBD80\uB97C \uC800\uC808\uB85C \uC815\uB9AC\uD574\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uB044\uB354\uB77C\uB3C4 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.")})});let Y=String(t?.settings?.connection??""),pe=o.liteConnection?.room&&o.liteConnection.room!=="follow"?o.liteConnection.room:"",Se=Y?pe||Y:"",Te=Se?K?.find(T=>T.id===Se)??null:null,Re=!!t&&(!Se||K!==null&&!Te),De=!!Se&&!!pe;Re&&D.push({id:"model",title:"\uC815\uB9AC \uBAA8\uB378",tone:"bad",state:Se?De?b("\uC774 \uBC29\uC774 \uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC5C6\uC5B4\uC84C\uC5B4\uC694. \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694"):"\uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC5C6\uC5B4\uC84C\uC5B4\uC694. \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694":"\uAE30\uC5B5\uC744 \uC815\uB9AC\uD560 \uC5F0\uACB0\uC744 \uACE8\uB77C \uC8FC\uC138\uC694",action:{label:"\uACE0\uB974\uAE30",run:ye({tab:"settings"})},detail:e("span",{class:"field-hint",children:De?b("\uC124\uC815 \u203A \uC774 \uBC29\uC758 '\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0'\uC5D0\uC11C \uB2E4\uC2DC \uACE0\uB974\uAC70\uB098 '\uAE30\uBCF8\uAC12 \uB530\uB984'\uC73C\uB85C \uB3CC\uB824\uC694."):"\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5\uC758 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uC5D0\uC11C \uACE8\uB77C\uC694. \uC7A5\uBA74 \uC815\uB9AC \xB7 \uB300\uC0AC \uD655\uC778 \xB7 \uD68C\uC0C1\uC774 \uADF8 \uC5F0\uACB0\uC758 \uBAA8\uB378\uC744 \uC368\uC694."})});let je=q.state==="running"?q:ne,tt=!!(ne.error&&!o.summary?.needsRebuild||q.error&&!he),xt=(o.organizeFails?.length??0)>0,ce=ct||pt,it=o.scenes?.coveredThrough??0,Zt=()=>{l(()=>$.post(N(m,"/start"),{fresh:!1}),"\uC815\uB9AC\uB97C \uC2DC\uC791\uD588\uC5B4\uC694.")},gn=ce?k&&O?e(Sn,{compare:k,lead:A,children:[e("span",{children:le}),we&&e("span",{class:"mem-align-redo",children:["\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uC73C\uBA74 \uC7A5\uBA74 ",we.count,"\uAC1C(",Ve,")\uB9CC \uC0C8\uB85C \uC801\uC5B4\uC694. \uB2E4\uB978 \uC7A5\uBA74\uACFC \uC0AC\uC2E4\uC740 \uADF8\uB300\uB85C\uC608\uC694."]}),ue&&ue.scenes>0&&e("span",{class:"mem-align-loss",children:["\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uC73C\uBA74 \uC7A5\uBA74 ",ue.scenes,"\uAC1C\uC640 \uC54C\uAC8C \uB41C \uC0AC\uC2E4 ",ue.facts,"\uAC1C",ue.edits?`(\uC9C1\uC811 \uACE0\uCE5C \uAC83 ${ue.edits}\uAC1C \uD3EC\uD568)`:"","\uAC00 \uC0AC\uB77C\uC9C0\uACE0 \uC0C8\uB85C \uB9CC\uB4E4\uC5B4\uC838\uC694.",ds(ue)]}),ct&&O.state!=="same"&&!ze&&e("span",{children:b("\uBA48\uCDB0 \uC788\uB294 \uB3D9\uC548\uC5D0\uB3C4 \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uAE30\uC5B5\uC774 \uADF8\uB300\uB85C \uB4E4\uC5B4\uAC00\uC694.")}),e("div",{class:"btn-row",children:[(k.canAccept||ct&&O.state==="same")&&e("button",{class:"btn small primary",disabled:se,onClick:()=>{G()},children:"\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30"}),we&&k.canAccept&&e("button",{class:"btn small",disabled:se,onClick:()=>{Ge()},children:"\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uAE30"}),ge&&!k.canAccept&&e("button",{class:"btn small primary",disabled:se,onClick:()=>{ot()},children:"\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30"}),ue&&ue.scenes>0&&e("button",{class:"btn small",disabled:se,onClick:()=>{Je()},children:"\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30"}),(O.mixed>0||ze&&!ge)&&e("button",{class:"btn small ghost",onClick:i,children:"\uBC31\uC5C5 \uD0ED\uC73C\uB85C"})]})]}):e("div",{class:"mem-note warn",children:[e("span",{children:b("\uC608\uC804 \uBA54\uC2DC\uC9C0\uAC00 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC77D\uC740 \uAC83\uACFC \uB2EC\uB77C\uC11C \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694.")}),se?e("span",{children:"\uC815\uB9AC\uAC00 \uB05D\uB098\uBA74 \uC5B4\uB514\uAC00 \uC5B4\uAE0B\uB0AC\uB294\uC9C0 \uBCF4\uC5EC \uC904\uAC8C\uC694."}):E?e(z,{children:[e("span",{children:"\uC5B4\uB514\uAC00 \uC5B4\uAE0B\uB0AC\uB294\uC9C0 \uC0B4\uD3B4\uBCF4\uC9C0 \uBABB\uD588\uC5B4\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB294 \uBC84\uB9AC\uC9C0 \uC54A\uACE0 \uB9DE\uCD9C \uC218 \uC788\uB294 \uAC83\uB9CC \uB9DE\uCDB0\uC694."}),e("div",{class:"btn-row",children:e("button",{class:"btn small primary",disabled:se,onClick:()=>{G()},children:"\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30"})})]}):e("span",{children:"\uC5B4\uB514\uAC00 \uC5B4\uAE0B\uB0AC\uB294\uC9C0 \uC0B4\uD3B4\uBCF4\uB294 \uC911\uC774\uC5D0\uC694\u2026"})]}):null,en=ni(ne,!0,!!o.summary?.needsRebuild),jt=ni(q,!1,!!he),tn=en===jt?`\uC7A5\uBD80\uC640 \uC7A5\uBA74 \uBAA8\uB450 ${en}.`:`\uC7A5\uBD80\uB294 ${en}. \uC7A5\uBA74\uC740 ${jt}.`,En=e(z,{children:[e("span",{class:"field-hint",children:[tn,ne.state!=="running"&&ne.liteWait?b` 새 메시지 ${ne.liteWait.messages}개는 더 쌓이면 같이 읽어요.`:""]}),Z&&e("span",{class:"field-hint",children:["\uB9C8\uC9C0\uB9C9 \uC7A5\uBD80 \uC810\uAC80\uC5D0\uC11C \uB2EB\uC74C ",Z.closed,Z.feelingsResolved!=null?` (\uD480\uB9B0 \uAC10\uC815 ${Z.feelingsResolved})`:"",", \uD569\uCE68 ",Z.merged,Z.updated?`, \uC9C0\uAE08 \uC0C1\uD669 \uACE0\uCE68 ${Z.updated}`:"",Z.oldWaiting?`, \uC624\uB798 \uADF8\uB300\uB85C\uB77C \uBBF8\uB8EC \uD655\uC778 ${Z.oldWaiting}`:""]}),ne.error&&!o.summary?.needsRebuild&&e("p",{class:"mem-note warn",children:b(ne.error)}),q.error&&!he&&e("p",{class:"mem-note warn",children:b(q.error)}),(o.organizeFails??[]).map(T=>e("p",{class:"mem-note warn",children:[b(T.what),"\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694",T.target||T.count>1?` (${[T.target,T.count>1?`\uC787\uB2EC\uC544 ${T.count}\uBC88`:""].filter(Boolean).join(", ")})`:"",": ",T.error?`${T.error}${/[.!?。]$/.test(T.error)?"":"."}`:"\uAE4C\uB2ED\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694."," ",T.what==="\uB300\uC0AC \uD655\uC778"?"\uD654\uC790\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD55C \uB300\uC0AC\uB294 \uADF8\uB300\uB85C \uC788\uACE0, \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uBB3C\uC5B4\uC694.":T.what==="\uBC14\uB010 \uC7A5\uBA74 \uB2E4\uC2DC \uC77D\uAE30"?"\uADF8 \uC7A5\uBA74\uC740 \uC608\uC804\uC5D0 \uC815\uB9AC\uD55C \uADF8\uB300\uB85C\uC608\uC694. \uC704\uC5D0\uC11C \uB2E4\uC2DC \uB204\uB974\uAC70\uB098 \uB2E4\uB978 \uAE38\uC744 \uACE8\uB77C \uC8FC\uC138\uC694.":"\uC7A5\uBA74\uC740 \uADF8\uB300\uB85C \uC788\uACE0, \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uD574 \uBD10\uC694.",T.count>1?" \uAC19\uC740 \uACF3\uC5D0\uC11C \uACC4\uC18D \uC548 \uB418\uBA74 \uC124\uC815\uC758 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.":""]},T.what)),e("div",{class:"btn-row",children:[e("button",{class:"btn small",disabled:se,onClick:()=>{l(()=>$.post(N(m,"/tidy")),"\uC7A5\uBD80 \uC810\uAC80\uC744 \uC2DC\uC791\uD588\uC5B4\uC694.")},children:"\uC7A5\uBD80 \uC810\uAC80"}),(o.scenes?.chapters??0)>0&&e("button",{class:"btn small",disabled:se,onClick:()=>{Qe()},children:b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uAE30")}),e("button",{class:"btn small danger",disabled:se,onClick:()=>M(!0),children:"\uAE30\uC5B5 \uCD08\uAE30\uD654"})]}),e("span",{class:"field-hint",children:b("'\uC774\uC5B4\uC11C \uC815\uB9AC'\uB294 \uBC00\uB9B0 \uC815\uB9AC(\uBAA8\uC544 \uB454 \uC0C8 \uBA54\uC2DC\uC9C0\uB3C4)\uB97C \uBC14\uB85C \uD574\uC694.")}),e("span",{class:"field-hint",children:"'\uC7A5\uBD80 \uC810\uAC80'\uC740 \uB05D\uB09C \uC77C\uC744 \uB2EB\uACE0 \uACB9\uCE5C \uC77C\uC744 \uD569\uCCD0\uC694. \uC624\uB798 \uADF8\uB300\uB85C\uC778 \uC77C\uC740 \uC544\uB798 '\uC190\uBCFC \uAE30\uB85D'\uC758 '\uC624\uB798\uB41C \uC77C'\uC5D0\uC11C \uC9C1\uC811 \uBCF4\uACE0 \uB2EB\uC544\uC694."}),e("span",{class:"field-hint",children:b("'\uAE30\uC5B5 \uCD08\uAE30\uD654'\uB294 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uBA54\uC2DC\uC9C0 1\uBC88\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC694. \uB204\uB974\uBA74 \uBB34\uC5C7\uC774 \uC9C0\uC6CC\uC9C0\uB294\uC9C0 \uBA3C\uC800 \uBCF4\uC5EC \uC8FC\uACE0, \uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8\uC744 \uB0A8\uAE38\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694.")})]}),_a=it?b`메시지 ${Ue(it)}번까지 정리했어요`:"\uC544\uC9C1 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694",Fe={id:"scenes",title:"\uC7A5\uBA74 \uC815\uB9AC",tone:"ok",detail:En};if(se?(Fe.state=e(z,{children:["\uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694",je.stage?`: ${b(je.stage)}`:"",je.total?` ${je.done??0}/${je.total}`:""]}),Fe.action={label:"\uBA48\uCD94\uAE30",run:()=>{l(()=>$.post(N(m,"/stop")),"\uBA48\uCD94\uB294 \uC911\uC774\uC5D0\uC694.")}}):ce?(Fe.tone=ct?"bad":"warn",Fe.state=ct?b("\uBA48\uCDC4\uC5B4\uC694. \uAE30\uC5B5\uACFC \uCC44\uD305\uC774 \uC5B4\uAE0B\uB098 \uC788\uC5B4\uC694"):b("\uAE30\uC5B5\uACFC \uCC44\uD305\uC774 \uC870\uAE08 \uB2EC\uB77C\uC694"),Fe.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Zt,plain:!0,disabled:!o.enabled||Re}):!o.enabled||Re?(Fe.tone="wait",Fe.state=!o.enabled&&Re?"\uC704 \uB450 \uAC00\uC9C0\uB97C \uC815\uD558\uBA74 \uC2DC\uC791\uD574\uC694":o.enabled?"\uC815\uB9AC \uBAA8\uB378\uC744 \uACE0\uB974\uBA74 \uC2DC\uC791\uD574\uC694":it?b`메시지 ${Ue(it)}번까지 정리했어요. 지금은 꺼져 있어요`:"\uAE30\uC5B5 \uC4F0\uAE30\uB97C \uCF1C\uBA74 \uC2DC\uC791\uD574\uC694",Fe.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Zt,disabled:!0}):tt||xt?(Fe.tone=tt?"bad":"warn",Fe.state=tt?"\uC815\uB9AC\uAC00 \uC624\uB958\uB85C \uBA48\uCDC4\uC5B4\uC694":"\uC815\uB9AC\uD558\uB2E4 \uC548 \uB41C \uC77C\uC774 \uC788\uC5B4\uC694",Fe.forced=!0,Fe.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Zt}):(Fe.tone=it?"ok":"wait",Fe.state=_a,Fe.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Zt}),ce&&(Fe.forced=!0,Fe.wide=!0,Fe.holds=!se,Fe.detail=e(z,{children:[gn,e("div",{class:"mem-st-inner",children:En})]})),D.push(Fe),!u){let T=o.speakerGaps??null,fe=ye({tab:"quotes"}),Ee=(o.attributionRuns??0)>0||(q.attributionDiagnostics?.length??0)>0?e(Rr,{}):null,nt=e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:fe,children:"\uB300\uC0AC \uAC80\uC218 \uC5F4\uAE30"})});if(!T)D.push({id:"speakers",title:"\uB300\uC0AC\uC758 \uD654\uC790",tone:"wait",state:b("\uC7A5\uBA74\uC744 \uC815\uB9AC\uD558\uBA74 \uBCF4\uC5EC\uC694"),detail:Ee??void 0});else if(!T.pair)D.push({id:"speakers",title:"\uB300\uC0AC\uC758 \uD654\uC790",tone:"wait",state:"\uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uD6D1\uC5B4\uBCFC \uC218 \uC788\uC5B4\uC694",action:{label:"\uB300\uC0AC \uAC80\uC218",run:fe},detail:e(z,{children:[e("span",{class:"field-hint",children:b("\uC774 \uBC29\uC758 \uB300\uC0AC\uB9CC \uBAA8\uC544 \uB204\uAC00 \uD55C \uB9D0\uB85C \uC801\uD600 \uC788\uB294\uC9C0 \uBCF4\uACE0, \uD2C0\uB9B0 \uC904\uC744 \uB20C\uB7EC \uACE0\uCCD0\uC694. \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC5D0 \uC788\uC5B4\uC694.")}),Ee]})});else{let gt=T.open+T.asked,wt=T.missed??0,vt=o.attributionCheck?.mode??"rules",Ct=vt!=="rules"&&vt!=="off",yt=`\uAE30\uC5B5 \uBAA8\uB378\uC744 ${Ue(Math.ceil(T.open/16))}\uBC88\uCBE4 \uBD88\uB7EC\uC694(\uB2F5\uC774 \uBAA8\uC790\uB780 \uC904\uC740 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uC11C, \uB9CE\uC73C\uBA74 \uADF8 \uB450 \uBC30)`,zl=async()=>{await te("\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C AI\uB85C \uCC44\uC6B8\uAE4C\uC694?",{body:`\uC544\uC9C1 \uBB3B\uC9C0 \uC54A\uC740 ${Ue(T.open)}\uC904\uC744 \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uAC00\uB824 \uB2EC\uB77C\uACE0 ${yt}. ${Ft}`,ok:"\uCC44\uC6B0\uAE30"})&&await l(()=>$.post(ie(m,"/speakers/recheck"),{}),"\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694.",["info"])};D.push({id:"speakers",title:"\uB300\uC0AC\uC758 \uD654\uC790",tone:gt?"warn":"ok",state:T.open?`\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uAC00 ${Ue(gt)}\uC904 \uC788\uC5B4\uC694`:T.asked?`AI\uAC00 \uAC00\uB9AC\uC9C0 \uBABB\uD55C \uB300\uC0AC\uAC00 ${Ue(T.asked)}\uC904 \uC788\uC5B4\uC694`:"\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694",action:T.open&&Ct?{label:"AI\uB85C \uCC44\uC6B0\uAE30",disabled:se,run:()=>{zl()}}:gt?{label:"\uB300\uC0AC \uAC80\uC218",run:fe}:null,detail:e(z,{children:[T.open>0&&!Ct&&e(z,{children:[e("span",{class:"field-hint",children:b(`\uC774 \uBC29\uC740 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC774 ${vt==="off"?"'\uB044\uAE30'\uB77C":"'\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C'\uB77C\uC11C"} \uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC544\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uB9D0\uD55C \uC0AC\uB78C \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uACE0, \uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uC9C1\uC811 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.`)}),vt==="rules"&&e("span",{class:"field-hint",children:"\uB450 \uC0AC\uB78C\uC774 \uC8FC\uACE0\uBC1B\uB294 \uB300\uC0AC\uB294 \uADDC\uCE59\uC774 \uCC44\uC6CC\uC694(\uC774\uB984\uC774\uB098 \uD638\uCE6D\uC73C\uB85C \uBD80\uB978 \uC904 \xB7 \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uC774 \uB098\uC628 \uC904 \xB7 \uB300\uC0AC\uB9CC \uC774\uC5B4\uC9C0\uB294 \uBB38\uB2E8). \uB0A8\uC740 \uC904\uC740 \uC55E\uB4A4\uAC00 \uB9DE\uC9C0 \uC54A\uAC70\uB098, \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uB358 \uC790\uB9AC\uC608\uC694."}),vt==="rules"&&e("span",{class:"field-hint",children:b(`\uB300\uC0AC \uAC80\uC218\uC758 'AI\uB85C \uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)'\uB97C \uB204\uB974\uBA74 \uC774\uBC88 \uD55C \uBC88\uB9CC \uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3C\uC5B4\uC694(${Ue(Math.ceil(T.open/16))}\uBC88\uCBE4).`)}),e("span",{class:"field-hint",children:b("\uB298 AI\uB85C \uCC44\uC6B0\uB824\uBA74 \uC124\uC815 \u203A \uC774 \uBC29\uC758 '\uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD'\uC744 'AI\uC5D0\uAC8C \uBB3B\uAE30'\uB85C \uBC14\uAFD4 \uC8FC\uC138\uC694. \uADF8 \uB4A4\uB85C\uB294 \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C\uB9C8\uB2E4 \uADDC\uCE59\uC73C\uB85C \uBABB \uAC00\uB9B0 \uB300\uC0AC\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3C\uC5B4\uC694.")}),e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:ye({tab:"settings"}),children:"\uC124\uC815 \uC5F4\uAE30"})})]}),T.open>0&&Ct&&e("span",{class:"field-hint",children:[T.asked>0?`\uC774 \uAC00\uC6B4\uB370 ${Ue(T.open)}\uC904\uC740 \uC544\uC9C1 \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC558\uC5B4\uC694.`:"\uC544\uC9C1 \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC740 \uB300\uC0AC\uC608\uC694."," 'AI\uB85C \uCC44\uC6B0\uAE30'\uB97C \uB204\uB974\uBA74 \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uAC00\uB824 \uB2EC\uB77C\uACE0 ",yt,". ",Ft]}),wt>0&&e("span",{class:"field-hint",children:["\uC774 \uAC00\uC6B4\uB370 ",Ue(wt),"\uC904\uC740 \uC9C0\uB09C\uBC88\uC5D0 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC4F8 \uC218 \uC788\uB294 \uB2F5\uC744 \uC8FC\uC9C0 \uC54A\uC558\uC5B4\uC694(\uC5F0\uACB0\uC774 \uB04A\uACBC\uAC70\uB098, \uB2F5\uC774 \uC798\uB838\uAC70\uB098, \uBAA8\uB378\uC774 \uADF8 \uB300\uBAA9\uC5D0 \uB2F5\uD558\uC9C0 \uC54A\uC558\uC744 \uC218 \uC788\uC5B4\uC694). \uB2E4\uC2DC \uB204\uB974\uBA74 \uD55C \uBC88 \uB354 \uBB3B\uACE0, \uADF8\uB798\uB3C4 \uADF8\uB300\uB85C\uBA74 \uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F0\uB294 \uBAA8\uB378\uC744 \uBC14\uAFD4\uC11C \uB20C\uB7EC \uBCF4\uC138\uC694."]}),T.asked>0&&e("span",{class:"field-hint",children:["\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3C\uC5C8\uC9C0\uB9CC \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uAC00\uB9AC\uC9C0 \uBABB\uD55C \uB300\uC0AC\uAC00 ",Ue(T.asked),b("\uC904 \uC788\uC5B4\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uB9D0\uD55C \uC0AC\uB78C \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uACE0, \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uBAA8\uC544 \uBCF4\uACE0 \uC9C1\uC811 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.")]}),e("span",{class:"field-hint",children:"\uCC44\uC6CC\uC9C4 \uD654\uC790\uAC00 \uB9DE\uB294\uC9C0\uB294 \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uB300\uC0AC\uB9CC \uBAA8\uC544 \uD6D1\uC5B4\uBCFC \uC218 \uC788\uC5B4\uC694."}),(Ct?T.open>0||!T.asked:!gt)&&nt,Ee]})})}}{let T=H.view,fe=e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:ye({tab:"settings"}),children:"\uC784\uBCA0\uB529 \uC124\uC815 \uC5F4\uAE30"})});if(!T)D.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:"wait",state:H.failed?"\uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694":"\uC138\uB294 \uC911\u2026"});else if(!T.on)D.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:"wait",state:"\uB73B\uC73C\uB85C \uCC3E\uAE30\uB97C \uAEBC \uB480\uC5B4\uC694",action:{label:"\uC124\uC815",run:ye({tab:"settings"})},detail:e("span",{class:"field-hint",children:"\uB9D0\uC744 \uBC14\uAFD4 \uBB3C\uC5B4\uB3C4 \uBE44\uC2B7\uD55C \uC9C0\uB09C \uC7A5\uBA74\uC744 \uCC3E\uB294 \uAE30\uB2A5\uC774\uC5D0\uC694. \uAEBC \uB450\uBA74 \uB0B1\uB9D0\uB85C\uB9CC \uCC3E\uC544\uC694. \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C \uCF1C\uC694."})});else if(!T.model)D.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:"warn",state:"\uBAA8\uB378\uC774 \uC5C6\uC5B4\uC694. \uC5C6\uC5B4\uB3C4 \uAE30\uC5B5\uC740 \uB3CC\uC544\uC694",action:{label:"\uC124\uC815",run:ye({tab:"settings"}),plain:!0},detail:e("span",{class:"field-hint",children:[t?.embedding?.error||"\uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0 \uD654\uBA74\uC758 \uACC4\uC815\uC5D0 \uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uB123\uAC70\uB098 \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C \uC9C1\uC811 \uC801\uC5B4 \uC8FC\uC138\uC694."," \uC784\uBCA0\uB529\uC774 \uC5C6\uC73C\uBA74 \uC9C0\uB09C \uC7A5\uBA74\uC744 \uB0B1\uB9D0\uB85C\uB9CC \uCC3E\uC544\uC694."]})});else{let Ee=T.total??0,nt=T.left??0,gt=T.job,wt=gt?.state==="running",vt=gt?.state==="failed",Ct=o.vectors?.error??null,yt={label:"\uC784\uBCA0\uB529\uD558\uAE30",disabled:H.doing||H.tidying||!nt,run:()=>{H.start()}};D.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:wt?"ok":vt?"bad":Ee?nt&&(T.manual||Ct)?"warn":"ok":"wait",state:wt?`${Ue(Ee-nt)}/${Ue(Ee)}\uAC1C \uB9CC\uB4DC\uB294 \uC911\uC774\uC5D0\uC694`:vt?"\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694":Ee?nt?T.manual?nt===Ee?`\uC870\uAC01 ${Ue(Ee)}\uAC1C\uB97C \uC544\uC9C1 \uB9CC\uB4E4\uC9C0 \uC54A\uC558\uC5B4\uC694`:`${Ue(Ee)}\uAC1C \uC911 ${Ue(nt)}\uAC1C\uAC00 \uC5C6\uC5B4\uC694`:`${Ue(nt)}\uAC1C\uB294 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB9CC\uB4E4\uC5B4\uC694`:`\uC870\uAC01 ${Ue(Ee)}\uAC1C\uAC00 \uBAA8\uB450 \uC788\uC5B4\uC694`:b("\uC544\uC9C1 \uC784\uBCA0\uB529\uD560 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694"),action:wt?{label:"\uC784\uBCA0\uB529 \uBA48\uCD94\uAE30",run:()=>{H.stop()}}:nt?yt:null,forced:vt,detail:e(z,{children:[e("span",{class:"field-hint",children:fs(T,!0)}),vt&&gt?.error&&e("p",{class:"mem-note warn",children:["\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694. ",gt.error]}),Ct&&!vt&&e("p",{class:"mem-note warn",children:["\uCD5C\uADFC \uC0C9\uC778 \uC2E4\uD328: ",Ct]}),!wt&&H.tidying&&nt>0&&e("span",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uB204\uB97C \uC218 \uC5C6\uC5B4\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB20C\uB7EC \uC8FC\uC138\uC694."}),e("span",{class:"field-hint",children:T.manual?"\uC9C0\uAE08\uC740 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uC5B4\uC694. \uC800\uC808\uB85C \uB9CC\uB4E4\uAC8C \uD558\uB824\uBA74 \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C '\uC784\uBCA0\uB529\uC740 \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uAE30'\uB97C \uAEBC\uC694.":"\uC11C\uC7AC\uB97C \uACE0\uCE5C \uB4A4\uC5D0 \uD55C \uBC88\uC5D0 \uB9CC\uB4E4\uB824\uBA74 \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C '\uC784\uBCA0\uB529\uC740 \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uAE30'\uB97C \uCF1C\uC694."}),fe]})})}}{let T=[],fe=a?.open??0;fe>0&&T.push({key:"conflicts",label:`\uCDA9\uB3CC ${Ue(fe)}`,to:{tab:"facts"},why:"\uCDA9\uB3CC: \uAC19\uC740 \uC0AC\uB78C \xB7 \uB300\uC0C1\uC758 \uAE30\uB85D \uAC00\uC6B4\uB370 \uC11C\uB85C \uC5B4\uAE0B\uB098 \uBCF4\uC774\uB294 \uAC83\uC774\uC5D0\uC694. \uC0AC\uC2E4 \u203A \uC778\uBB3C\uC758 '\uC11C\uB85C \uB2E4\uB978 \uAE30\uB85D'\uC5D0\uC11C \uC5B4\uB290 \uCABD\uC744 \uB0A8\uAE38\uC9C0 \uB2F5\uD574\uC694."}),Ce.length>0&&T.push({key:"old",label:`\uC624\uB798\uB41C \uC77C ${Ue(Ce.length)}`,to:{tab:"ledger"},why:b`오래된 일: 메시지가 ${cn}개 넘게 쌓이도록 말이 없는 끝나지 않은 일이에요. 끝났는지 보고 골라서 닫아요.`}),R.length>0&&T.push({key:"overdue",label:`\uC9C0\uB09C \uAE30\uD55C ${Ue(R.length)}`,to:{tab:"promises"},why:`\uC9C0\uB09C \uAE30\uD55C: ${R.slice(0,2).map(Ee=>h(Ee.title)).join(", ")}${R.length>2?` \uC678 ${R.length-2}\uAC1C`:""}`}),s>0&&T.push({key:"names",label:`\uACB9\uCE5C \uC774\uB984 ${Ue(s)}`,to:{tab:"names"},why:"\uACB9\uCE5C \uC774\uB984: \uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB530\uB85C \uC800\uC7A5\uB418\uC5C8\uC744 \uC218 \uC788\uC5B4\uC694. \uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC\uC5D0\uC11C \uD55C \uC0AC\uB78C\uC73C\uB85C \uBAA8\uC544\uC694."}),oe.length>0&&T.push({key:"plans",label:`\uC791\uAC00 \uACC4\uD68D ${Ue(oe.length)}`,to:{tab:"ledger"},soft:!0,why:`\uC791\uAC00 \uACC4\uD68D: ${p?b("\uC4F0\uC9C0 \uC54A\uAE30\uB85C \uD574\uC11C \uB2F5\uC7A5\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694. \uD544\uC694 \uC5C6\uC73C\uBA74 \uB2EB\uAC70\uB098 \uC9C0\uC6CC \uC8FC\uC138\uC694."):b("\uC774\uC57C\uAE30\uC5D0\uC11C \uC774\uBBF8 \uB4DC\uB7EC\uB09C \uACC4\uD68D\uC774 \uC788\uC73C\uBA74 \uB2EB\uC544 \uC8FC\uC138\uC694(\uB2F5\uC7A5\uC5D0 '\uC778\uBB3C\uB4E4\uC740 \uBAA8\uB984'\uC73C\uB85C \uACC4\uC18D \uB4E4\uC5B4\uAC00\uC694).")}`}),D.push({id:"records",title:"\uC190\uBCFC \uAE30\uB85D",tone:T.some(Ee=>!Ee.soft)?"warn":"ok",state:T.length?void 0:"\uC9C0\uAE08\uC740 \uC5C6\uC5B4\uC694",body:T.length?e("div",{class:"mem-st-chips",children:T.map(Ee=>e("button",{class:"mem-st-chip","data-chip":Ee.key,onClick:ye(Ee.to),children:Ee.label},Ee.key))}):void 0,detail:T.length?e(z,{children:T.map(Ee=>e("span",{class:"field-hint",children:Ee.why},Ee.key))}):void 0})}let Ne=D.filter(T=>T.tone==="bad"||T.tone==="warn"),Sa=!!(H.view?.on&&!H.view.model),$a=Ne.length>0&&Ne.every(T=>T.id==="on"||T.id==="model"||T.id==="embed"&&Sa),bn=!it&&!(o.scenes?.count??0),zt=T=>!!(T.action&&!T.action.disabled&&!T.action.plain),hn=Ne.findIndex(T=>T.holds),L=(hn<0?Ne:Ne.slice(0,hn)).find(zt)?.id??(hn<0&&bn&&!se&&zt(Fe)?"scenes":null),$e=Te?Te.model?`${Te.name} (${Te.model})`:Te.name:"";return e(z,{children:[(W?.broken??[]).map(T=>e("p",{class:"mem-note",role:"alert",children:e("span",{children:["\uAE30\uC5B5 \uD30C\uC77C ",T.file,"\uC744(\uB97C) ",T.reason==="version"?`\uC774 \uD310\uC758 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uBAA8\uB974\uB294 \uD615\uC2DD\uC774\uB77C(${T.error})`:"\uC77D\uC9C0 \uBABB\uD574\uC11C"," \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uB3C4\uB85D \uC774 \uD30C\uC77C\uC758 \uC800\uC7A5\uACFC \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694.",T.backup?` \uC6D0\uB798 \uD30C\uC77C \uC0AC\uBCF8: ${T.backup}`:""]})},T.file)),(W?.failed?.length??0)>0&&e("p",{class:"mem-note",children:["\uAE30\uC5B5 \uC11C\uC7AC\uC758 \uC77C\uBD80 \uAE30\uB2A5(",W.failed.join(", "),")\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694. \uB9C8\uB9AC\uB098\uB77C\uB294 \uADF8\uB300\uB85C \uB3CC\uC544\uC694."]}),g&&e("p",{class:"field-hint mem-lead",children:"\uC18C\uC124\uC758 \uAE30\uC5B5 \uC11C\uC7AC\uC608\uC694. \uCC55\uD130 \uD558\uB098\uB97C \uAE00 \uD55C \uD3B8\uC73C\uB85C \uC77D\uC5B4 \uC7A5\uBA74\uC73C\uB85C \uC815\uB9AC\uD574\uC694. \uC804\uBB38\uC73C\uB85C \uBCF4\uB0B4\uB294 \uB9C8\uC9C0\uB9C9 \uCC55\uD130\uB4E4(\uC774\uC57C\uAE30 \uC124\uC815\uC758 '\uC804\uBB38 \uC720\uC9C0')\uC740 \uC544\uC9C1 \uC77D\uC9C0 \uC54A\uACE0, \uADF8 \uC55E \uCC55\uD130\uBD80\uD130 \uAE30\uC5B5\uC774 \uB9E1\uC544\uC694. \uB2E4\uC74C \uCC55\uD130\uB97C \uC4F8 \uB54C '\uC9C0\uB09C \uCC55\uD130 \uC694\uC57D' \uC790\uB9AC\uC5D0 \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC00\uACE0, \uAE30\uC5B5\uC774 \uC77D\uC740 \uCC55\uD130\uC758 \uC694\uC57D\uC740 \uBCF4\uB0B4\uC9C0 \uC54A\uC544\uC694."}),e("section",{class:"mem-panel mem-st","aria-label":"\uC11C\uC7AC \uC0C1\uD0DC",children:[e("div",{class:"mem-panel-h",children:[e("b",{children:"\uC11C\uC7AC \uC0C1\uD0DC"}),e(X,{tone:Ne.length?"warn":se?"ink":bn?void 0:"ok",children:Ne.length?`${$a?"\uC815\uD560 \uAC83":"\uC190\uBCFC \uAC83"} ${Ne.length}`:se?"\uC815\uB9AC\uD558\uB294 \uC911":bn?"\uC544\uC9C1 \uC815\uB9AC \uC804":"\uBAA8\uB450 \uC88B\uC544\uC694"})]}),D.map(T=>e(Dr,{line:T,open:S===T.id,primary:L===T.id,onToggle:()=>F(S===T.id?null:T.id)},T.id)),$e&&!Re&&e("div",{class:"mem-st-foot",children:[e("span",{children:["\uC815\uB9AC \uBAA8\uB378: ",$e,pe?e("span",{class:"mem-nowrap",children:[" ",b("(\uC774 \uBC29\uB9CC)")]}):null]}),e("button",{class:"mem-inline",onClick:ye({tab:"settings"}),children:"\uC124\uC815 \u203A"})]})]}),I&&e(pa,{onClose:()=>M(!1)}),(k?.report?.chat.gaps??0)>0&&!(ct||pt)&&e("p",{class:"field-hint mem-gaps",children:[b("\uC774 \uBC29\uC5D0\uB294 \uBE48 \uC790\uB9AC\uAC00 "),k.report.chat.gaps.toLocaleString("ko-KR"),b("\uAC1C \uC788\uC5B4\uC694. \uAE30\uC5B5\uC740 \uC77D\uC5C8\uC9C0\uB9CC \uC774 \uBC29\uC5D0\uB294 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC790\uB9AC\uC608\uC694. \uAE30\uC5B5 \uC11C\uC7AC\uC758 \uBA54\uC2DC\uC9C0 \uBC88\uD638\uB294 \uBE48 \uC790\uB9AC\uAE4C\uC9C0 \uC138\uC694.")]}),e("div",{class:"mem-stats",children:[e("button",{class:"mem-stat",onClick:()=>c({tab:"scenes"}),children:[e("b",{children:o.scenes?.count??0}),e("span",{children:"\uC7A5\uBA74"}),e("small",{children:o.scenes?.coveredThrough?g?b`메시지 ${o.scenes.coveredThrough}번까지`:`${Ue(o.scenes.coveredThrough)}\uBC88\uAE4C\uC9C0`:"\uC544\uC9C1 \uC815\uB9AC \uC804"})]}),(o.scenes?.chapters??0)>0&&e("button",{class:"mem-stat",onClick:()=>c({tab:"scenes"}),children:[e("b",{children:o.scenes.chapters}),e("span",{children:b("\uCC55\uD130")})]}),e("button",{class:"mem-stat",onClick:()=>c({tab:"facts"}),children:[e("b",{children:o.scenes?.facts??0}),e("span",{children:"\uC54C\uAC8C \uB41C \uAC83"})]}),e("button",{class:"mem-stat",onClick:()=>c({tab:"ledger"}),children:[e("b",{children:o.threadStats?.open??V.length}),e("span",{children:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C"})]}),e("button",{class:"mem-stat",onClick:()=>c({tab:"inject"}),children:[e("b",{children:Yn(o.rendered).toLocaleString()}),e("span",{children:"\uB123\uB294 \uAE30\uC5B5"}),e("small",{children:"\uB300\uB7B5 \uD1A0\uD070"})]})]}),(o.selectedCount??0)>0&&e(Lr,{}),(n?.trackers?.items?.length??0)>0&&e(ee,{title:"\uC138\uACE0 \uC788\uB294 \uAC83",hint:`\uACE0\uCE58\uAE30\uC640 \uB354\uD558\uAE30\uB294 \uC0AC\uC2E4 \u203A ${u?"\uBB3C\uAC74\xB7\uD2B8\uB798\uCEE4":"\uC0C1\uD0DC\xB7\uC7A5\uC18C\xB7\uBB3C\uAC74"}\uC5D0\uC11C \uD574\uC694.`,children:e("div",{class:"mem-tiles",children:n.trackers.items.map(T=>e("div",{class:"mem-tile",children:[e("small",{children:h(T.label)}),e("b",{children:T.status?.text??""}),T.inject&&T.inject!=="off"&&e("small",{children:b("\uB2F5\uC7A5\uC5D0 \uB123\uC74C")})]},T.id))})}),(f.length>0||B.length>0)&&e(ee,{title:"\uCD5C\uADFC \uBC14\uB010 \uAC83",children:[f.map((T,fe)=>e("div",{class:"mem-recent",children:[e("small",{children:`${String(T.at.getHours()).padStart(2,"0")}:${String(T.at.getMinutes()).padStart(2,"0")}`}),e("span",{children:T.text}),T.undo&&e("button",{class:"btn small ghost",onClick:()=>{l(async()=>{await T.undo(),T.undo=null,T.text+=" (\uB418\uB3CC\uB9BC)"},"\uB418\uB3CC\uB838\uC5B4\uC694.",["threads","info"])},children:"\uB418\uB3CC\uB9AC\uAE30"})]},fe)),B.map(T=>e("div",{class:"mem-recent",children:[e("small",{children:"\uC800\uC808\uB85C"}),e("span",{children:[T.id," ",h(T.title)," \uB2EB\uD798: ",h(T.closed?.how??"")]}),e("button",{class:"btn small ghost",onClick:()=>{l(()=>$.post(N(m,`/threads/${ke(T.id)}/reopen`)),`${T.id} \uD56D\uBAA9\uC744 \uB2E4\uC2DC \uC5F4\uC5C8\uC5B4\uC694.`,["threads","info"])},children:"\uB2E4\uC2DC \uC5F4\uAE30"})]},T.id))]}),(o.deadlines?.length??0)>0&&e(ee,{title:"\uAE30\uD55C",tools:o.storyDate?e(X,{children:[d==="real"?"\uC624\uB298":"\uC791\uC911 \uC624\uB298"," ",o.storyDate]}):void 0,hint:b("\uAE30\uD55C\uC774 \uAC00\uAE4C\uC6B4 \uAC83\uBD80\uD130 \uB2F5\uC7A5\uB9C8\uB2E4 \uB4E4\uC5B4\uAC00\uC694. \uAE30\uD55C\uC774 \uC9C0\uB098\uACE0 \uBA54\uC2DC\uC9C0 50\uAC1C \uB3D9\uC548 \uB9D0\uC774 \uC5C6\uC73C\uBA74 '\uBCF4\uAD00 \uC911'\uC774 \uB418\uC5B4 \uAD00\uB828 \uC774\uC57C\uAE30\uAC00 \uB098\uC62C \uB54C\uB9CC \uB4E4\uC5B4\uAC00\uC694."),children:o.deadlines.map(T=>e("div",{class:"mem-prow",children:[e("span",{class:T.state==="ahead"||T.state==="unknown"?"mem-tag":"mem-badge",children:Zn(T)}),e("span",{class:"mem-prow-text",children:[e("b",{children:h(T.title)}),e("small",{class:"field-hint",children:[" ",T.id,", ",T.date,T.time?` ${T.time}`:"",T.who?`, ${T.who}`:""]})]}),e(Xe,{label:`${T.id} \uC57D\uC18D \uBCF4\uAE30`,onClick:()=>c({tab:"promises",thread:T.id})})]},T.id))})]})}function Lr(){let{info:t,act:n,chatId:a}=J(),[s,i]=w(null),[o,r]=w(null),l=()=>{$.get(N(a,"/selected-memories")).then(m=>i(m.items)).catch(()=>i([]))};return Q(l,[a,JSON.stringify(t?.selectedStamp??null)]),e(ee,{title:"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5",count:t?.selectedCount,hint:b("\uCC44\uD305 \uAE00\uC744 \uAE38\uAC8C \uB20C\uB7EC \uACE0\uB978 \uB4A4 '\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC'\uD55C \uAC70\uC608\uC694. \uAD00\uB828\uB41C \uC774\uC57C\uAE30\uAC00 \uB098\uC624\uBA74 \uC6D0\uBB38\uACFC \uD568\uAED8 \uCC38\uACE0\uD574\uC694."),children:[!s&&e("span",{class:"field-hint",children:"\uD3BC\uCE58\uB294 \uC911\u2026"}),s?.map(m=>e("div",{class:"mem-thread",children:[e("div",{class:"mem-card-main",children:[e("b",{class:"mem-title",children:[m.title,m.stale?" (\uC6D0\uBB38 \uBC14\uB01C)":""]}),e("span",{class:"mem-sum",children:m.summary})]}),e(Xe,{label:`${m.title} \uACE0\uCE58\uAE30`,onClick:()=>r(m)})]},m.id)),o&&e(ms,{item:o,onClose:()=>r(null),onSave:async(m,c)=>{await n(()=>$.post(ie(a,`/selected-memory/${ke(o.id)}`),{title:m,summary:c}),"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5\uC744 \uACE0\uCCE4\uC5B4\uC694.",["info"])&&(r(null),l())},onRemove:async()=>{await te("\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await n(()=>$.del(N(a,`/selected-memory/${ke(o.id)}`)),"\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["info"])&&(r(null),l())}})]})}var Ir={agree:"\uB450 \uD310\uB2E8 \uC77C\uCE58","one-proven":"\uD55C \uD310\uB2E8\uB9CC \uADFC\uAC70 \uD655\uC778","single-answer":"\uD55C \uD310\uB2E8\uB9CC \uBC1B\uC74C",disagree:"\uB450 \uD310\uB2E8\uC774 \uB2E4\uB984",reask:"\uB2E4\uC2DC \uBB3C\uC5B4 \uD655\uC778","no-proven-speaker":"\uADFC\uAC70 \uC788\uB294 \uD654\uC790 \uC5C6\uC74C",vocative:"\uB300\uC0AC \uC548\uC5D0\uC11C \uBD88\uB9B0 \uC0AC\uB78C\uC744 \uD654\uC790\uB85C \uB2F5\uD568",kept:"\uAE30\uC874 \uAC12 \uC720\uC9C0","kept-disagree":"\uD310\uB2E8\uC774 \uB2EC\uB77C \uAE30\uC874 \uAC12 \uC720\uC9C0","cleared-vocative":"\uBD88\uB9B0 \uC0AC\uB78C\uC774 \uD654\uC790\uB85C \uC800\uC7A5\uB418\uC5B4 \uC9C0\uC6C0","cleared-narration":"\uC606 \uC11C\uC220\uACFC \uB9DE\uC9C0 \uC54A\uC544 \uC9C0\uC6C0",narration:"\uC606 \uC11C\uC220\uC774 \uAC00\uB9AC\uD0A8 \uD654\uC790",sender:"\uBA54\uC2DC\uC9C0 \uC791\uC131\uC790",manual:"\uC9C1\uC811 \uACE0\uCE5C \uB300\uC0AC\uB77C \uAC74\uB108\uB700","changed-during-check":"\uD655\uC778 \uC911 \uBC14\uB00C\uC5B4 \uAC74\uB108\uB700",malformed:"\uC751\uB2F5 \uD615\uC2DD \uC624\uB958",unanswered:"\uC751\uB2F5 \uC5C6\uC74C","message-missing":"\uC6D0\uBB38 \uBA54\uC2DC\uC9C0 \uC5C6\uC74C","message-changed":"\uC6D0\uBB38 \uBA54\uC2DC\uC9C0\uAC00 \uBC14\uB01C","pointer-mismatch":"\uC6D0\uBB38 \uC704\uCE58\uAC00 \uB9DE\uC9C0 \uC54A\uC74C","vocative-speaker":"\uBD88\uB9B0 \uC0AC\uB78C\uC774 \uD654\uC790","narration-speaker":"\uC606 \uC11C\uC220\uACFC \uB2E4\uB978 \uD654\uC790","narration-fill":"\uC606 \uC11C\uC220\uB85C \uD654\uC790 \uCC44\uC6C0","story-pronoun":"\uB9D0\uAF2C\uB9AC\uC758 he \xB7 she\uB85C \uD654\uC790 \uCC44\uC6C0","story-paragraph":"\uAC19\uC740 \uBB38\uB2E8\uC758 \uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6C0","relay-listener":"\uC804\uD574 \uB2EC\uB77C\uB294 \uC81C3\uC790\uB97C \uC0C1\uB300\uC5D0\uC11C \uBE8C","self-listener":"\uD654\uC790\uAC00 \uC0C1\uB300\uC5D0 \uD3EC\uD568","vocative-listener":"\uBD88\uB9B0 \uC0AC\uB78C\uC744 \uC0C1\uB300\uB85C",reply:"\uC55E \uB300\uC0AC\uC5D0 \uB300\uD55C \uB300\uB2F5","narration-conflict":"\uC606 \uC11C\uC220\uACFC \uB2E4\uB978 \uD654\uC790","role-name":"\uC606 \uC11C\uC220\uC758 \uC5ED\uD560\uC744 \uC7A5\uBA74\uC5D0\uC11C \uC774\uB984\uC73C\uB85C \uD655\uC778","evidence-missing":"\uADFC\uAC70\uAC00 \uC6D0\uBB38\uC5D0 \uC5C6\uC74C","evidence-in-quote":"\uADFC\uAC70\uAC00 \uB300\uC0AC \uC548\uC5D0\uB9CC \uC788\uC74C","evidence-unanchored":"\uADFC\uAC70\uC5D0 \uD654\uC790 \uC774\uB984\uC774\uB098 \uC5ED\uD560\uC774 \uC5C6\uC74C","role-unresolved":"\uC5ED\uD560\uC758 \uC774\uB984\uC744 \uC6D0\uBB38\uC5D0\uC11C \uBABB \uCC3E\uC74C","unknown-name":"\uBAA8\uB974\uB294 \uC774\uB984",label:"\uD654\uC790 \uD45C\uAE30",evidence:"\uC11C\uC220 \uADFC\uAC70","pair-context":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uBB38\uB9E5\uC73C\uB85C \uAC00\uB9B0 \uD654\uC790",blank:"\uBE44\uC6C0",applied:"\uC800\uC7A5",unchanged:"\uADF8\uB300\uB85C",skipped:"\uAC74\uB108\uB700","single-clean":"\uD55C \uBC88 \uD655\uC778 (\uBB38\uC81C \uC5C6\uC74C)","swapped-reversed":"\uD654\uC790\uC640 \uC0C1\uB300\uAC00 \uB4A4\uBC14\uB00C\uC5B4 \uBC14\uB85C\uC7A1\uC74C","cleared-reversed":"\uB450 \uD310\uB2E8 \uBAA8\uB450 \uC800\uC7A5\uB41C \uD654\uC790\uB97C \uC0C1\uB300\uB85C \uBD10\uC11C \uC9C0\uC6C0","cleared-label":"\uD654\uC790 \uD45C\uAE30\uAC00 \uC11C\uC220\uACFC \uB9DE\uC9C0 \uC54A\uC544 \uC9C0\uC6C0","label-contradicted":"\uD654\uC790 \uD45C\uAE30\uAC00 \uC606 \uC11C\uC220\uACFC \uB9DE\uC9C0 \uC54A\uC74C","kept-listener":"\uB450 \uD310\uB2E8\uC774 \uAC19\uC740 \uAE30\uC874 \uC0C1\uB300 \uC720\uC9C0","agreed-listener":"\uB450 \uD310\uB2E8\uC774 \uAC19\uC740 \uC0C1\uB300 \uCD94\uAC00","reversed-listener":"\uC800\uC7A5\uB410\uB358 \uD654\uC790\uB97C \uC0C1\uB300\uB85C","title-listener":"\uD638\uCE6D\uC73C\uB85C \uBD88\uB9B0 \uC0AC\uB78C\uC744 \uC0C1\uB300\uB85C","address-book":"\uD638\uCE6D \uC0AC\uC804\uC758 \uBD80\uB974\uB294 \uB9D0\uB85C \uBD88\uB9B0 \uC0AC\uB78C\uC744 \uC0C1\uB300\uB85C",settled:"\uADDC\uCE59\uC73C\uB85C \uD655\uC815","settled-label":"\uADDC\uCE59\uC73C\uB85C \uD655\uC815 (\uD654\uC790 \uD45C\uAE30)","settled-narration":"\uADDC\uCE59\uC73C\uB85C \uD655\uC815 (\uC606 \uC11C\uC220)","settled-sender":"\uADDC\uCE59\uC73C\uB85C \uD655\uC815 (\uBA54\uC2DC\uC9C0 \uC791\uC131\uC790)","differs-from-stored":"\uC800\uC7A5 \uAC12\uACFC \uB2E4\uB978 \uD310\uB2E8","listener-differs":"\uC0C1\uB300\uAC00 \uC800\uC7A5 \uAC12\uACFC \uB2E4\uB984","listener-rejected":"\uC0C1\uB300 \uADFC\uAC70 \uBD80\uC871",role:"\uC5ED\uD560\uB85C\uB9CC \uB098\uC628 \uD654\uC790","listener-evidence":"\uC0C1\uB300 \uADFC\uAC70\uAC00 \uC6D0\uBB38\uC5D0 \uC5C6\uC74C","listener-relay":"\uC804\uD574 \uB2EC\uB77C\uB294 \uC81C3\uC790","listener-unknown-name":"\uBAA8\uB974\uB294 \uC0C1\uB300 \uC774\uB984","kept-agreed":"\uB450 \uD310\uB2E8\uACFC \uBD80\uB978 \uC0C1\uB300\uAC00 \uB9DE\uC544 \uAE30\uC874 \uAC12 \uC720\uC9C0","empty-speaker":"\uC800\uC7A5\uB41C \uD654\uC790\uAC00 \uC5C6\uC74C",relocated:"\uC6D0\uBB38 \uC704\uCE58\uB97C \uACE0\uCE68","pointer-updated":"\uAC19\uC740 \uBA54\uC2DC\uC9C0\uC5D0\uC11C \uB300\uC0AC\uB97C \uCC3E\uC544 \uC704\uCE58\uB97C \uACE0\uCE68","turn-vocative":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uC774\uB984\uC744 \uBD80\uB974\uC9C0 \uC54A\uC740 \uCABD\uC774 \uD654\uC790","turn-flow":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uC8FC\uACE0\uBC1B\uB294 \uD750\uB984\uC73C\uB85C \uD654\uC790 \uCC44\uC6C0","turn-cleared":"\uC8FC\uACE0\uBC1B\uB294 \uD750\uB984\uC774 \uBC14\uB00C\uC5B4 \uB3C4\uB85C \uBE44\uC6C0","turn-named":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uB300\uC0AC\uC5D0 \uC774\uB984\uC774 \uB098\uC624\uC9C0 \uC54A\uC740 \uCABD\uC774 \uD654\uC790"},Nt=t=>String(t??"").split(",").filter(Boolean).map(n=>b(Ir[n]??n)).join(", "),ai={off:"\uB044\uAE30",rules:"\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C",default:"AI\uC5D0\uAC8C \uBB3B\uAE30",thorough:"\uAF3C\uAF3C\uD788",once:"AI\uB85C \uD55C \uBC88 \uCC44\uC6C0"};function Rr(){let{info:t,chatId:n}=J(),[a,s]=w(null),[i,o]=w(!1),[r,l]=w("");Q(()=>{i&&$.get(N(n,"/attribution-log")).then(p=>s(p.runs)).catch(()=>s([]))},[i,n,JSON.stringify(t?.attributionStamp??null)]);let m=p=>p?`${p.by||"\uBBF8\uD655\uC815"} \u2192 ${Array.isArray(p.to)?p.to.join(", ")||"\uBBF8\uD655\uC815":p.to||"\uBBF8\uD655\uC815"}`:"\uC751\uB2F5 \uC5C6\uC74C",c=p=>p?.byReason?` (${Nt(p.byReason)})`:"",f=p=>{let g=r.trim().replace(/^#/,"");return!!g&&!(p===g||p.startsWith(g.includes(".")?g:`${g}.`))},d=(p,g)=>{let h=`${p.number}.${p.sentence}`;if(f(h))return null;let k=[];return p.role&&k.push(`\uC5ED\uD560: ${p.role}${p.roleName?` \u2192 ${p.roleName}`:" (\uC7A5\uBA74\uC5D0\uC11C \uC774\uB984\uC744 \uBABB \uCC3E\uC74C)"}`),p.first!==void 0&&p.source!=="rule"&&k.push(`\uCCAB \uD310\uB2E8: ${m(p.first)}${c(p.first)}`,p.asked===1?"\uB450 \uBC88\uC9F8 \uD310\uB2E8: \uBB3B\uC9C0 \uC54A\uC74C (\uCCAB \uD310\uB2E8\uC5D0 \uBB38\uC81C \uC5C6\uC74C)":`\uB450 \uBC88\uC9F8 \uD310\uB2E8: ${m(p.second)}${c(p.second)}`),p.reask&&k.push(`\uB2E4\uC2DC \uBB3C\uC74C: ${m(p.reask)}${c(p.reask)}`),p.violations?.length&&k.push(`\uAC80\uD1A0 \uC774\uC720: ${Nt(p.violations.join(","))}`),p.asked===2&&p.flags?.length&&k.push(`\uB2E4\uC2DC \uBB3C\uC740 \uC774\uC720: ${Nt(p.flags.join(","))}`),p.fired?.length&&k.push(`\uC801\uC6A9\uD55C \uADDC\uCE59: ${Nt(p.fired.join(","))}`),p.rejected?.length&&k.push(`\uBC1B\uC544\uB4E4\uC774\uC9C0 \uC54A\uC740 \uC774\uC720: ${Nt(p.rejected.join(","))}`),p.before&&k.push(`\uC800\uC7A5 \uC804: ${m(p.before)}`),p.after&&k.push(`\uC800\uC7A5 \uD6C4: ${m(p.after)}`),k.push(`\uACB0\uACFC: ${Nt(p.decision)}${p.rule?`, ${Nt(p.rule)}`:p.agreed?.reason?`, ${Nt(p.agreed.reason)}`:""}`),e("p",{class:"mem-attr",children:[e("b",{children:[p.scene?`${p.scene} `:"","#",h]}),p.source==="rule"?" (\uADDC\uCE59)":"",p.from?` (\uC804\uC5D0\uB294 #${p.from.number}.${p.from.sentence})`:"",k.map((x,E)=>e("span",{children:[e("br",{}),x]},E))]},g)},u=t?.sceneJob?.state==="running"?t.sceneJob.attributionDiagnostics??[]:[];return e("details",{class:"mem-fold-inner",open:i,onToggle:p=>o(p.target.open),children:[e("summary",{children:["\uB300\uC0AC \uD655\uC778 \uAE30\uB85D (",t?.attributionRuns??0,"\uD68C",u.length?", \uC9C4\uD589 \uC911":"","), \uD655\uC778 \uBC29\uC2DD: ",ai[t?.attributionCheck?.mode??"rules"]??t?.attributionCheck?.mode]}),e("p",{class:"field-hint",children:"\uD654\uC790 \xB7 \uC0C1\uB300 \uD310\uB2E8\uACFC \uC800\uC7A5 \uACB0\uACFC\uC608\uC694. \uBC29\uB9C8\uB2E4 \uCD5C\uADFC 5\uD68C\uAE4C\uC9C0 \uB0A8\uC544\uC694. \uBC14\uB00C\uC5C8\uAC70\uB098 \uB2E4\uC2DC \uBB3C\uC5C8\uAC70\uB098 \uBC1B\uC544\uB4E4\uC774\uC9C0 \uC54A\uC740 \uB300\uC0AC\uB294 \uBAA8\uB450 \uB0A8\uACE0, \uADF8\uB300\uB85C\uC778 \uB300\uC0AC\uB294 \uC7A5\uBA74\uBCC4 \uAC1C\uC218\uB85C\uB9CC \uBCF4\uC5EC\uC694. \uB300\uC0AC \uC6D0\uBB38\uC740 \uC801\uC9C0 \uC54A\uC544\uC694."}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB300\uC0AC \uBC88\uD638\uB85C \uCC3E\uAE30"}),e("input",{class:"input",value:r,placeholder:"\uC608: #1.24",onInput:p=>l(p.target.value)})]}),u.length>0&&e("details",{open:!0,children:[e("summary",{children:["\uC9C4\uD589 \uC911 (",u.length,")"]}),[...u].sort((p,g)=>p.number-g.number||p.sentence-g.sentence).map(d)]}),!a&&i&&e("span",{class:"field-hint",children:"\uD3BC\uCE58\uB294 \uC911\u2026"}),a?.map((p,g)=>e("details",{open:g===0&&!u.length,children:[e("summary",{children:[String(p.at??"").replace("T"," ").slice(0,16)," ",p.reason??"",p.mode?`, ${ai[p.mode]??p.mode}`:"",", ",p.entries.length,"\uC904, \uBC14\uB01C ",p.entries.filter(h=>h.decision==="applied").length,p.counts?`, \uD655\uC778 ${p.counts.reviewed??0}, \uB450 \uBC88 \uBB3C\uC74C ${p.counts.second??0}, \uAC74\uB108\uB700 ${(p.counts.skipped??0)+(p.counts.settled??0)}, \uBAA8\uB378 \uD638\uCD9C ${p.counts.calls??0}`:"",p.dropped?`, ${p.dropped}\uC904\uC740 \uAE30\uB85D \uD55C\uB3C4\uB85C \uC0DD\uB7B5`:""]}),(p.notes??[]).map((h,k)=>e("p",{class:"field-hint",children:h},k)),(p.summary??[]).filter(h=>h.unchanged||h.settled||h.skipped||h.changed||h.moved).map((h,k)=>e("p",{class:"field-hint",children:[h.scene??"?",":"," ",[[h.changed,"\uBC14\uB01C"],[h.listed,"\uBAA9\uB85D"],[h.unchanged,"\uADF8\uB300\uB85C"],[h.settled,"\uADDC\uCE59 \uD655\uC815"],[h.skipped,"\uBCC0\uD654 \uC5C6\uC5B4 \uAC74\uB108\uB700"],[h.moved,"\uC704\uCE58 \uACE0\uCE68"]].filter(([x])=>x).map(([x,E])=>`${E} ${x}`).join(", ")]},`s${k}`)),p.entries.map(d)]},g))]})}var oi=40;function ii({focus:t}){let{store:n,info:a,threads:s,act:i,chatId:o}=J(),r=Pe(),[l,m]=w(null),[c,f]=w(oi),[d,u]=w(null),[p,g]=w(null),[h,k]=w(!1),x=n?.chapters??[],E=n?.arcs??[],_=V=>x.find(Ce=>Ce.scenes.includes(V))??null;if(Q(()=>{!t||!n||(t.scene?(m(_(t.scene)?.id??""),g({kind:"scene",id:t.scene})):t.chapter?(m(t.chapter),g({kind:"chapter",id:t.chapter})):t.arc&&g({kind:"arc",id:t.arc}))},[t,n===null]),!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});if(!n.scenes.length)return e(Ze,{title:"\uC544\uC9C1 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.",children:b("AI \uC5D0\uAC8C \uBCF4\uB0B4\uB294 \uAE30\uB85D \uBC16\uC73C\uB85C \uBC00\uB824\uB09C \uBA54\uC2DC\uC9C0\uAC00 \uC0DD\uAE30\uBA74 \uC7A5\uBA74\uC73C\uB85C \uC815\uB9AC\uD574\uC694. '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB85C \uBC14\uB85C \uC815\uB9AC\uD560 \uC218\uB3C4 \uC788\uC5B4\uC694.")});let v=l??(x.length,""),y=x.find(V=>V.id===v)??null,M=[...y?n.scenes.filter(V=>y.scenes.includes(V.id)):n.scenes.filter(V=>!_(V.id))].reverse(),S=a?.scenes?.firstInside??null,F=new Map(n.scenes.map((V,Ce)=>[V.id,Ce+1])),K=p?.kind==="scene"?n.scenes.find(V=>V.id===p.id):null,C=p?.kind==="chapter"?x.find(V=>V.id===p.id):null,H=p?.kind==="arc"?E.find(V=>V.id===p.id):null,de=a?.sceneJob?.state==="running",_e=y?x.indexOf(y):x.length,se=_e>0?x[_e-1]??null:null,ne=n.scenes.filter(V=>!_(V.id)).length,q=y?x[_e+1]?.id??(ne>0?"":null):null,P=y?(V=>E.find(Ce=>Ce.chapters.includes(V))??null)(y.id):null,re=async()=>{await te(b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uC744\uAE4C\uC694?"),{body:b("\uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC7A5\uBD80\uB294 \uADF8\uB300\uB85C \uB450\uACE0 \uCC55\uD130\uC640 \uD070 \uD750\uB984\uB9CC \uC0C8\uB85C \uBB36\uC5B4\uC694. \uCC55\uD130 \xB7 \uD070 \uD750\uB984\uC744 \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC740 \uC0AC\uB77C\uC9C0\uACE0, \uC815\uB9AC \uBAA8\uB378\uC744 \uC368\uC694."),ok:"\uB2E4\uC2DC \uBB36\uAE30"})&&(m(""),await i(()=>$.post(N(o,"/chapters/rebuild")),b("\uCC55\uD130\uB97C \uB2E4\uC2DC \uBB36\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694.")))};return e(z,{children:[e("p",{class:"field-hint mem-lead",children:["\u22EE \uB97C \uB204\uB974\uBA74 \uC7A5\uBA74\uC744 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694. '\uC6D0\uBB38\uC73C\uB85C \uBCF4\uB294 \uC911' \uC7A5\uBA74\uC740 AI \uAC00 \uC544\uC9C1 \uC6D0\uBB38\uC73C\uB85C \uC77D\uACE0 \uC788\uC5B4\uC11C \uAE30\uC5B5 \uCE78\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694.",x.length?b(" \uC624\uB798\uB41C \uC7A5\uBA74\uC740 \uCC55\uD130\uB85C \uBB36\uC5EC \uCC55\uD130 \uC694\uC57D\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC694."):""]}),x.length>0&&e("div",{class:"mem-chbar",role:"group","aria-label":b("\uCC55\uD130 \uACE0\uB974\uAE30"),children:[e("div",{class:"mem-chbar-row",children:[e("button",{class:"mem-chbar-step","aria-label":b("\uC55E \uCC55\uD130"),disabled:!se,onClick:()=>se&&m(se.id),children:e(j,{name:"back"})}),e("button",{class:"mem-chbar-now","aria-label":b("\uCC55\uD130 \uBAA9\uCC28 \uC5F4\uAE30"),onClick:()=>k(!0),children:y?e(z,{children:[e("span",{class:"mem-chbar-title",children:[e("b",{children:y.id})," ",r(y.title)]}),e("span",{class:"mem-chbar-meta",children:[P?`${P.id} ${r(P.title)}`:b("\uD070 \uD750\uB984 \uC804")," \xB7 ",_e+1,"/",x.length]})]}):e(z,{children:[e("span",{class:"mem-chbar-title",children:e("b",{children:b("\uCD5C\uADFC \uC7A5\uBA74")})}),e("span",{class:"mem-chbar-meta",children:b(`\uCC55\uD130\uB85C \uBB36\uAE30 \uC804 \xB7 \uC7A5\uBA74 ${ne}\uAC1C`)})]})}),e("button",{class:"mem-chbar-step","aria-label":b("\uB2E4\uC74C \uCC55\uD130"),disabled:q===null,onClick:()=>q!==null&&m(q),children:e(j,{name:"next"})})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>k(!0),children:[e(j,{name:"toc"}),b("\uBAA9\uCC28")]}),e("button",{class:"btn small",disabled:!y,onClick:()=>m(""),children:b("\uCD5C\uADFC \uC7A5\uBA74\uC73C\uB85C")})]})]}),y&&e("div",{class:"mem-card mem-chapter",children:[e("span",{class:"mem-date scene","aria-hidden":"true",children:[e("b",{children:y.id}),e("span",{children:b("\uCC55\uD130")})]}),e("button",{class:"mem-card-main","aria-expanded":d===y.id,onClick:()=>u(d===y.id?null:y.id),children:[e("b",{class:"mem-title",children:r(y.title)}),e("span",{class:"mem-meta",children:[e("span",{children:[y.scenes[0],"~",y.scenes.at(-1)]}),y.time&&e("span",{children:y.time}),y.edited&&e("span",{children:"\uACE0\uCE68"}),y.stale&&e("span",{children:"\uB2E4\uC2DC \uC694\uC57D \uB300\uAE30"})]}),e("span",{class:`mem-sum${d===y.id?" open":""}`,children:r(y.summary)})]}),e(Xe,{label:b`${y.id} 챕터 고치기`,onClick:()=>g({kind:"chapter",id:y.id})})]}),e("div",{class:"mem-rows",children:[M.length===0&&e("p",{class:"field-hint",children:"\uC774 \uBB36\uC74C\uC5D0\uB294 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}),M.slice(0,c).map(V=>{let Ce=S==null||V.start<S,R=s?ts(V,s).length:0,oe=n.facts.filter(B=>B.sceneId===V.id).length,ve=d===V.id;return e("div",{class:`mem-card${Ce?"":" is-live"}`,children:[e("span",{class:"mem-date scene","aria-hidden":"true",children:[e("b",{children:F.get(V.id)}),e("span",{children:V.id})]}),e("button",{class:"mem-card-main","aria-expanded":ve,onClick:()=>u(ve?null:V.id),children:[e("b",{class:"mem-title",children:r(V.title)||"\uC774\uB984 \uC5C6\uB294 \uC7A5\uBA74"}),e("span",{class:"mem-meta",children:[e("span",{children:cs(V.start,V.end)}),V.time&&e("span",{children:V.time}),V.place&&e("span",{children:V.place}),V.weather&&e("span",{children:V.weather}),V.edited&&e("span",{children:"\uACE0\uCE68"})]}),e("span",{class:`mem-sum${ve?" open":""}`,children:r(V.summary)}),e("span",{class:"mem-tags",children:[!Ce&&e(X,{tone:"ink",children:"\uC6D0\uBB38\uC73C\uB85C \uBCF4\uB294 \uC911"}),V.events.length>0&&e(X,{children:["\uC0AC\uAC74 ",V.events.length]}),V.recollections.length>0&&e(X,{children:["\uD68C\uC0C1 ",V.recollections.length]}),R>0&&e(X,{children:["\uC774\uC5B4\uC9C4 \uC77C ",R]}),oe>0&&e(X,{children:["\uC54C\uAC8C \uB41C \uAC83 ",oe]}),a?.recallPrefs?.pinned.includes(V.id)&&e(X,{tone:"ok",children:"\uC911\uC694"}),a?.recallPrefs?.excluded.includes(V.id)&&e(X,{tone:"warn",children:"\uBE8C"})]})]}),e(Xe,{label:`${V.id} \uC7A5\uBA74 \uACE0\uCE58\uAE30`,onClick:()=>g({kind:"scene",id:V.id})})]},V.id)}),M.length>c&&e("button",{class:"btn small",onClick:()=>f(V=>V+oi),children:["\uC7A5\uBA74 ",M.length-c,"\uAC1C \uB354 \uBCF4\uAE30"]})]}),h&&e(Fr,{chapters:x,arcs:E,current:v,recentCount:ne,recentFirst:n.scenes.find(V=>!_(V.id))?.id??null,running:de,onPick:V=>{m(V),k(!1)},onArc:V=>{k(!1),g({kind:"arc",id:V})},onRebuild:()=>{k(!1),re()},onClose:()=>k(!1)}),K&&e(ri,{scene:K,onClose:()=>g(null)},K.id),C&&e(Pr,{chapter:C,onClose:()=>g(null)},C.id),H&&e(Or,{arc:H,onClose:()=>g(null)},H.id)]})}function Fr(t){let n=Pe(),[a,s]=w(""),i=Ie(null);Q(()=>{i.current?.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})},[]);let o=f=>f.replace(/\s+/g,"").toLowerCase(),r=o(a),l=f=>!r||o(`${f.id} ${n(f.title)} ${f.title}`).includes(r),m=new Set(t.arcs.flatMap(f=>f.chapters)),c=[...t.arcs.map(f=>({id:f.id,arc:f,label:`${f.id} ${n(f.title)}`,items:t.chapters.filter(d=>f.chapters.includes(d.id))})),{id:"-",arc:null,label:t.arcs.length?b("\uC544\uC9C1 \uD070 \uD750\uB984\uC5D0 \uC548 \uBB36\uC778 \uCC55\uD130"):b("\uCC55\uD130"),items:t.chapters.filter(f=>!m.has(f.id))}].map(f=>({...f,items:f.items.filter(l)})).filter(f=>f.items.length>0);return e(Me,{title:b("\uCC55\uD130 \uBAA9\uCC28"),onClose:t.onClose,actions:e("button",{class:"btn small",disabled:t.current==="",onClick:()=>t.onPick(""),children:b("\uCD5C\uADFC \uC7A5\uBA74\uC73C\uB85C")}),footer:e("button",{class:"btn small",disabled:t.running,onClick:t.onRebuild,children:[e(j,{name:"repeat"}),b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uAE30")]}),children:[t.arcs.length>0&&e("p",{class:"field-hint",children:b("\uD070 \uD750\uB984\uC740 \uC624\uB798\uB41C \uCC55\uD130 \uC5EC\uB7EC \uAC1C\uB97C \uD55C \uBC88 \uB354 \uBB36\uC740 \uAC70\uC608\uC694. \uAE30\uC5B5 \uCE78\uC758 '\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984' \uB9E8 \uC55E\uC5D0 \uB298 \uB4E4\uC5B4\uAC00\uC694. \uBB36\uC74C \uC774\uB984 \uC606 \u22EE \uB85C \uACE0\uCCD0\uC694.")}),e("label",{class:"field",children:[e("span",{class:"field-label",children:b("\uCC55\uD130 \uCC3E\uAE30")}),e("input",{class:"input",value:a,placeholder:"\uBC88\uD638\uB098 \uC81C\uBAA9",onInput:f=>s(f.target.value)})]}),e("div",{class:"mem-toc",ref:i,children:[c.map(f=>e("section",{class:"mem-toc-group","aria-label":f.label,children:[e("div",{class:"mem-toc-head",children:[e("span",{class:"field-label",children:f.label}),f.arc&&e(Xe,{label:b`${f.arc.id} 큰 흐름 고치기`,onClick:()=>t.onArc(f.arc.id)})]}),f.items.map(d=>e("button",{class:"mem-toc-row","aria-current":d.id===t.current?"true":void 0,onClick:()=>t.onPick(d.id),children:[e("b",{class:"mem-toc-id",children:d.id}),e("span",{class:"mem-toc-title",children:n(d.title)}),e("span",{class:"mem-count","aria-label":`\uC7A5\uBA74 ${d.scenes.length}\uAC1C`,children:d.scenes.length})]},d.id))]},f.id)),!r&&e("button",{class:"mem-toc-row","aria-current":t.current===""?"true":void 0,onClick:()=>t.onPick(""),children:[e("b",{class:"mem-toc-id",children:t.recentFirst?`${t.recentFirst}~`:"\u2014"}),e("span",{class:"mem-toc-title",children:b("\uCD5C\uADFC \uC7A5\uBA74 (\uCC55\uD130\uB85C \uBB36\uAE30 \uC804)")}),e("span",{class:"mem-count","aria-label":`\uC7A5\uBA74 ${t.recentCount}\uAC1C`,children:t.recentCount})]}),r&&!c.length&&e("p",{class:"field-hint",children:b("\uCC3E\uB294 \uCC55\uD130\uAC00 \uC5C6\uC5B4\uC694.")})]})]})}function li({id:t,onClose:n}){let{store:a}=J(),s=a?.scenes.find(i=>i.id===t)??null;return Q(()=>{!a||s||(ae("\uADF8 \uC7A5\uBA74\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC9C0\uC6CC\uC84C\uAC70\uB098 \uB2E4\uC2DC \uC815\uB9AC\uB410\uC744 \uC218 \uC788\uC5B4\uC694.","error"),n())},[a,s]),s?e(ri,{scene:s,onClose:n},s.id):null}function Nr(t){return{title:t.title??"",time:t.time??"",place:t.place??"",weather:t.weather??"",summary:t.summary??"",present:Et(t.present),events:t.events.map(n=>({...n,quotes:n.quotes.map(a=>({...a,byText:a.by??"",toText:a.to??""}))})),recs:t.recollections.map(n=>({...n})),looseDrop:new Set,later:(t.later??[]).map((n,a)=>({i:a,what:n.what,when:n.when??"",by:n.by??null,drop:!1}))}}function ri({scene:t,onClose:n}){let{act:a,chatId:s,info:i,store:o,threads:r,jump:l}=J(),m=Pe(),[c,f]=w(()=>Nr(t)),[d,u]=w(!1),p=S=>f(F=>({...F,...S})),g=(S,F)=>p({events:c.events.map((K,C)=>C===S?{...K,...F}:K)}),h=(S,F,K)=>g(S,{quotes:c.events[S].quotes.map((C,H)=>H===F?{...C,...K}:C)}),k=(S,F)=>p({recs:c.recs.map((K,C)=>C===S?{...K,...F}:K)}),x=i?.personas??[],E=Yt(i,o),_=r?ts(t,r):[],v=o?.facts.filter(S=>S.sceneId===t.id)??[],y=c.later.some(S=>S.drop||S.what!==t.later?.[S.i]?.what||(S.when||null)!==(t.later?.[S.i]?.when??null)),I=async()=>{let S={title:c.title,time:c.time,place:c.place,weather:c.weather,summary:c.summary,...E?{present:c.present}:{},events:c.events.filter(C=>!C.drop).map(({drop:C,isNew:H,...de})=>({...de,quotes:de.quotes.filter(_e=>!_e.drop).map(({drop:_e,byText:se,toText:ne,...q})=>{let Z=se.trim()||null,P=ne.trim()||null;if(P!==(q.to??null)){let{toGuess:re,...V}=q;return{...V,by:Z,to:P}}return{...q,by:Z,to:P}})})),recollections:c.recs.filter(C=>!C.drop).map(({drop:C,isNew:H,...de})=>de)},F=c.looseDrop.size||y?{looseDrop:[...c.looseDrop],...y?{later:c.later.filter(C=>!C.drop).map(C=>({i:C.i,what:C.what,when:C.when}))}:{}}:null;await a(async()=>{await $.patch(N(s,`/scenes/${ke(t.id)}`),S),F&&await $.post(ie(s,`/scenes/${ke(t.id)}/extra`),F)},"\uC7A5\uBA74\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["store","info","threads"])&&n()},M=async()=>{await te(`${t.id} \uC7A5\uBA74\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:b("\uC774 \uC7A5\uBA74\uC758 \uBA54\uC2DC\uC9C0\uB294 \uC55E \uC7A5\uBA74(\uCCAB \uC7A5\uBA74\uC774\uBA74 \uB4A4 \uC7A5\uBA74)\uC774 \uB118\uACA8\uBC1B\uACE0, \uC774 \uC7A5\uBA74\uC758 \uC0AC\uAC74 \xB7 \uB300\uC0AC \xB7 \uD68C\uC0C1\uACFC \uC5EC\uAE30\uC11C \uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC740 \uC0AC\uB77C\uC838\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694."),ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await a(()=>$.del(ie(s,`/scenes/${ke(t.id)}`)),`${t.id} \uC7A5\uBA74\uC744 \uC9C0\uC6E0\uC5B4\uC694.`,["store","info","threads"])&&n()};return e(Me,{title:e(z,{children:[t.id,e("span",{class:"mem-sub",children:cs(t.start,t.end)})]}),onClose:n,full:!0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{M()},children:[e(j,{name:"trash"}),"\uC7A5\uBA74 \uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",onClick:()=>{I()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:[t.edited&&e(X,{tone:"ok",children:"\uC9C1\uC811 \uACE0\uCE68"}),e($t,{id:t.id})]}),e(jr,{scene:t}),e(U,{label:"\uC81C\uBAA9",value:c.title,onValue:S=>p({title:S})}),e(We,{text:t.title}),e("div",{class:"mem-grid",children:[e(U,{label:"\uC791\uC911 \uC2DC\uAC04",value:c.time,onValue:S=>p({time:S})}),e(U,{label:"\uC7A5\uC18C",value:c.place,onValue:S=>p({place:S})}),e(U,{label:"\uB0A0\uC528",value:c.weather,onValue:S=>p({weather:S}),placeholder:"\uC608: \uBE44, \uCCAB\uB208 (\uBAA8\uB974\uBA74 \uBE44\uC6CC\uC694)"})]}),e(U,{label:"\uC694\uC57D",value:c.summary,onValue:S=>p({summary:S}),long:!0,rows:4}),e(We,{text:t.summary}),E&&e(U,{label:"\uADF8 \uC790\uB9AC\uC5D0 \uC788\uB358 \uC0AC\uB78C",value:c.present,onValue:S=>p({present:S}),placeholder:"\uC27C\uD45C\uB85C \uB098\uB220\uC694",hint:e(z,{children:["\uC5C6\uB358 \uC0AC\uB78C\uC740 \uC774 \uC7A5\uBA74 \uC77C\uC744 \uBAA8\uB974\uB294 \uAC83\uC73C\uB85C \uAE30\uC5B5\uD574\uC694.",(t.heardLater??[]).length>0&&` \uB098\uC911\uC5D0 \uB4E4\uC740 \uC0AC\uB78C: ${t.heardLater.map(S=>S.from?`${S.who}(${S.from}\uC5D0\uAC8C)`:S.who).join(", ")}.`]})}),(t.extras??[]).length>0&&e("p",{class:"field-hint",children:["\uC8FC\uBCC0 \uC778\uBB3C: ",t.extras.join(", ")]}),c.later.length>0&&e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uB098\uC911\uC5D0 \uBC1D\uD600\uC9C4 \uAC83"}),c.later.map((S,F)=>e("div",{class:`mem-sub-card${S.drop?" is-dropped":""}`,children:[e(U,{label:"\uBC1D\uD600\uC9C4 \uAC83",value:S.what,onValue:K=>p({later:c.later.map((C,H)=>H===F?{...C,what:K}:C)}),long:!0,rows:2}),e(U,{label:"\uC5B8\uC81C",value:S.when,onValue:K=>p({later:c.later.map((C,H)=>H===F?{...C,when:K}:C)})}),S.by&&e("p",{class:"field-hint",children:["\uBC1D\uD78C \uC0AC\uB78C: ",S.by]}),e("button",{class:"btn small ghost",onClick:()=>p({later:c.later.map((K,C)=>C===F?{...K,drop:!K.drop}:K)}),children:S.drop?"\uB418\uC0B4\uB9AC\uAE30":"\uBE7C\uAE30"})]},S.i))]}),(_.length>0||v.length>0)&&e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uC774 \uC7A5\uBA74\uACFC \uC774\uC5B4\uC9C4 \uAE30\uB85D"}),e("div",{class:"mem-links",children:[_.map(({t:S,how:F})=>e("button",{class:"mem-link",onClick:()=>l({tab:S.kind==="promise"?"promises":"ledger",thread:S.id}),children:[e("span",{class:"mem-link-id",children:S.plan?"\uC791\uAC00 \uACC4\uD68D":St[S.kind]}),e("span",{class:"mem-link-title",children:m(S.title)}),e("small",{children:["\uC774 \uC7A5\uBA74\uC5D0\uC11C ",F,S.status!=="open"&&F!=="\uB05D\uB0A8"?", \uC9C0\uAE08\uC740 \uB2EB\uD798":""]})]},S.id)),v.map(S=>e("button",{class:"mem-link",onClick:()=>l({tab:"facts",fact:S.id}),children:[e("span",{class:"mem-link-id",children:"\uC0AC\uC2E4"}),e("span",{class:"mem-link-title",children:[S.about?`${S.about}: `:"",m(S.text)]}),e("small",{children:S.id})]},S.id))]})]}),e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:()=>u(!0),children:[e(j,{name:"plus"}),"\uC774 \uC7A5\uBA74\uC5D0 \uC0AC\uC2E4 \uB354\uD558\uAE30"]})}),e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uC0AC\uAC74"}),c.events.length===0&&e("p",{class:"field-hint",children:"\uC0AC\uAC74\uC774 \uC5C6\uC5B4\uC694."}),c.events.map((S,F)=>e("div",{class:`mem-sub-card${S.drop?" is-dropped":""}`,children:[e(U,{label:"\uC0AC\uAC74 (\uB204\uAC00 \uB204\uAD6C\uC5D0\uAC8C \uBB34\uC5C7\uC744 \uC5B4\uB5BB\uAC8C)",value:S.text,onValue:K=>g(F,{text:K}),long:!0,rows:2}),!S.isNew&&e(We,{text:t.events[F]?.text}),e("div",{class:"mem-grid",children:[e(U,{label:"\uC791\uC911 \uC2DC\uAC01",value:S.time??"",onValue:K=>g(F,{time:K}),placeholder:"\uC608: 02:22"}),e(me,{label:"\uC911\uC694\uB3C4",value:S.importance??"major",options:Object.entries(zo),onChange:K=>g(F,{importance:K})})]}),e(U,{label:"\uACC4\uAE30 (\uC6D0\uBB38\uC5D0 \uC788\uC744 \uB54C\uB9CC)",value:S.why??"",onValue:K=>g(F,{why:K})}),[...S.quotes.entries()].sort(([,K],[,C])=>(K.number??0)-(C.number??0)||(K.sentence??0)-(C.sentence??0)).map(([K,C])=>{let H=It(C);return e("div",{class:`mem-quote${C.drop?" is-dropped":""}`,children:[e("small",{children:[H.who," #",C.number,".",C.sentence]}),e("blockquote",{children:H.text}),!C.translation&&e(We,{text:C.text}),e("div",{class:"mem-grid",children:[e(U,{label:"\uB9D0\uD55C \uC0AC\uB78C",value:C.byText,onValue:de=>h(F,K,{byText:de}),placeholder:"\uBAA8\uB974\uBA74 \uBE44\uC6CC\uC694"}),e(U,{label:C.toGuess?"\uB4E4\uC740 \uC0AC\uB78C (\uCD94\uC815, \uACE0\uCE58\uBA74 \uD655\uC815)":"\uB4E4\uC740 \uC0AC\uB78C",value:C.toText,onValue:de=>h(F,K,{toText:de}),placeholder:"\uBAA8\uB974\uBA74 \uBE44\uC6CC\uC694"})]}),e("button",{class:"btn small ghost",onClick:()=>h(F,K,{drop:!C.drop}),children:C.drop?"\uB300\uC0AC \uB418\uC0B4\uB9AC\uAE30":"\uB300\uC0AC \uBE7C\uAE30"})]},K)}),e("button",{class:"btn small ghost",onClick:()=>g(F,{drop:!S.drop}),children:S.drop?"\uB418\uC0B4\uB9AC\uAE30":S.isNew?"\uC774 \uC0AC\uAC74 \uC9C0\uC6B0\uAE30":"\uC774 \uC0AC\uAC74 \uBE7C\uAE30"})]},F)),e("button",{class:"btn small",onClick:()=>p({events:[...c.events,{text:"",time:"",why:"",importance:"major",quotes:[],isNew:!0}]}),children:[e(j,{name:"plus"}),"\uC0AC\uAC74 \uB354\uD558\uAE30"]})]}),(t.loose??[]).length>0&&e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uC5F0\uACB0 \uBBF8\uD655\uC815 \uB300\uC0AC"}),e("p",{class:"field-hint",children:"\uC774 \uC7A5\uBA74\uC758 \uB300\uC0AC\uC9C0\uB9CC \uC5B4\uB290 \uC0AC\uAC74\uC5D0 \uBD99\uC744\uC9C0 \uD655\uC2E4\uD558\uC9C0 \uC54A\uC544 \uB530\uB85C \uB450\uC5C8\uC5B4\uC694. \uC0AC\uAC74\uC744 \uACE0\uCCD0 \uC800\uC7A5\uD558\uBA74 \uB2E4\uC2DC \uB9DE\uCDB0 \uBD10\uC694."}),[...t.loose??[]].sort((S,F)=>(S.number??0)-(F.number??0)||(S.sentence??0)-(F.sentence??0)).map(S=>{let F=`${S.number}.${S.sentence}`,K=c.looseDrop.has(F),C=It(S);return e("div",{class:`mem-quote${K?" is-dropped":""}`,children:[e("small",{children:[C.who," #",F]}),e("blockquote",{children:C.text}),!S.translation&&e(We,{text:S.text}),e("button",{class:"btn small ghost",onClick:()=>{let H=new Set(c.looseDrop);K?H.delete(F):H.add(F),p({looseDrop:H})},children:K?"\uB300\uC0AC \uB418\uC0B4\uB9AC\uAE30":"\uB300\uC0AC \uBE7C\uAE30"})]},F)})]}),e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uD68C\uC0C1"}),c.recs.length===0&&e("p",{class:"field-hint",children:"\uD68C\uC0C1\uC774 \uC5C6\uC5B4\uC694."}),c.recs.map((S,F)=>{let K=x.includes(S.who);return e("div",{class:`mem-sub-card${S.drop?" is-dropped":""}`,children:[e("div",{class:"mem-grid",children:[e(U,{label:"\uC778\uBB3C",value:S.who,onValue:C=>k(F,{who:C})}),e(me,{label:"\uAE30\uC5B5 \uC815\uB3C4",value:S.remembers,options:Object.entries(jo),onChange:C=>k(F,{remembers:C})})]}),e(U,{label:"\uC774\uC720 (\uC7A0, \uC5F4, \uC220 \uAC19\uC740 \uAC83)",value:S.why??"",onValue:C=>k(F,{why:C})}),K?e("p",{class:"field-hint",children:"\uB0B4 \uCE90\uB9AD\uD130\uB294 \uC18D\uB9C8\uC74C\uC744 \uC801\uC9C0 \uC54A\uC544\uC694. \uD55C \uB9D0\uACFC \uD589\uB3D9\uC740 \uC0AC\uAC74\uC5D0 \uC788\uC5B4\uC694."}):e(z,{children:[e(U,{label:"\uADF8\uB54C (\uADF8 \uC778\uBB3C\uC774 \uC2E4\uC81C\uB85C \uD55C \uB9D0 \xB7 \uD589\uB3D9 \xB7 \uB290\uB08C)",value:S.text??"",onValue:C=>k(F,{text:C}),long:!0,rows:2}),!S.isNew&&e(We,{text:t.recollections[F]?.text})]}),S.remembers==="partial"&&e(U,{label:"\uB0A8\uC740 \uAE30\uC5B5 (\uD750\uB9BF\uD558\uAC8C\uB9CC \uAE30\uC5B5\uD560 \uB54C)",value:S.kept??"",onValue:C=>k(F,{kept:C})}),e("button",{class:"btn small ghost",onClick:()=>k(F,{drop:!S.drop}),children:S.drop?"\uB418\uC0B4\uB9AC\uAE30":S.isNew?"\uC774 \uD68C\uC0C1 \uC9C0\uC6B0\uAE30":"\uC774 \uD68C\uC0C1 \uBE7C\uAE30"})]},F)}),e("button",{class:"btn small",onClick:()=>p({recs:[...c.recs,{who:"",remembers:"full",why:"",text:"",kept:"",isNew:!0}]}),children:[e(j,{name:"plus"}),"\uD68C\uC0C1 \uB354\uD558\uAE30"]})]}),e("p",{class:"field-hint",children:b("\uC800\uC7A5\uD558\uBA74 '\uC9C1\uC811 \uACE0\uCE68'\uC73C\uB85C \uB0A8\uC544 \uB2E4\uC2DC \uC815\uB9AC\uD574\uB3C4 \uADF8\uB300\uB85C\uC608\uC694. \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD558\uAC70\uB098 \uADF8 \uC7A5\uBA74\uC758 \uBA54\uC2DC\uC9C0\uAC00 \uBC14\uB00C\uBA74 \uC0AC\uB77C\uC838\uC694.")}),d&&e(gs,{sceneId:t.id,onClose:()=>u(!1)})]})}function gs({sceneId:t,onClose:n}){let{act:a,chatId:s,store:i,info:o}=J(),[r,l]=w(null),m=Yt(o,i),c=[...new Set([...o?.personas??[],...o?.cast??[]])],[f,d]=w(t??i?.scenes.at(-1)?.id??""),[u,p]=w(""),[g,h]=w(""),[k,x]=w(""),[E,_]=w(""),[v,y]=w(""),I=async()=>{if(!g.trim())return;await a(async()=>{let S=await $.post(N(s,"/facts"),{sceneId:f,about:u,text:g,...m?{knownBy:k,unaware:E,guess:v}:{}});r&&S?.id&&await $.post(ie(s,"/fact-topics/move"),{ids:[S.id],topic:r}).catch(()=>{})},"\uC0AC\uC2E4\uC744 \uB354\uD588\uC5B4\uC694.",["store","info"])&&n()};return e(Me,{title:"\uC0AC\uC2E4 \uB354\uD558\uAE30",onClose:n,children:[!t&&e(me,{label:"\uC54C\uAC8C \uB41C \uC7A5\uBA74",value:f,options:(i?.scenes??[]).map(M=>[M.id,`${M.id} ${M.title}`]).reverse(),onChange:d}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB204\uAD6C\uC5D0 \uB300\uD55C \uAC83"}),e("input",{class:"input",list:"mem-people",value:u,onInput:M=>p(M.target.value),placeholder:"\uBE44\uC6CC\uB3C4 \uB3FC\uC694"}),e("datalist",{id:"mem-people",children:c.map(M=>e("option",{value:M},M))})]}),e(U,{label:"\uC0AC\uC2E4",value:g,onValue:h,long:!0,rows:3,maxLength:1e3,hint:"\uC55E\uC73C\uB85C\uB3C4 \uACC4\uC18D \uB9DE\uB294 \uC124\uC815 \xB7 \uC131\uACA9 \xB7 \uACFC\uAC70 \xB7 \uAD00\uACC4\uB97C \uC801\uC5B4\uC694."}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC8FC\uC81C"}),e("div",{class:"chips mem-ft-chips",role:"group","aria-label":"\uC8FC\uC81C \uACE0\uB974\uAE30",children:Lt.map(M=>e("button",{type:"button",class:"chip","aria-pressed":r===M.key,onClick:()=>l(r===M.key?null:M.key),children:M.label},M.key))}),e("span",{class:"field-hint",children:["\uACE0\uB974\uC9C0 \uC54A\uC73C\uBA74 '",Gt,"'\uC5D0 \uB4E4\uC5B4\uAC00\uC694."]})]}),m&&e(z,{children:[e(U,{label:"\uC544\uB294 \uC0AC\uB78C",value:k,onValue:x,placeholder:"\uC27C\uD45C\uB85C \uB098\uB220\uC694"}),e(U,{label:"\uC544\uC9C1 \uBAA8\uB974\uB294 \uC778\uBB3C",value:E,onValue:_,placeholder:"\uBAA8\uB450 \uC54C\uBA74 \uBE44\uC6CC\uC694"}),e(U,{label:"\uC9D0\uC791\uB9CC \uD558\uB294 \uC778\uBB3C",value:v,onValue:y,placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}),e("button",{class:"btn primary block",disabled:!g.trim()||!f,onClick:()=>{I()},children:"\uB354\uD558\uAE30"})]})}function ci(t){let{item:n}=t,[a,s]=w(n.title),[i,o]=w(n.summary),[r,l]=w((n.turns??[]).join(`
`)),[m,c]=w((n.keep??[]).join(`
`));return e(Me,{title:e(z,{children:[t.title,e("span",{class:"mem-sub",children:t.sub})]}),onClose:t.onClose,full:!0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{t.onRemove().then(f=>f&&t.onClose())},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",onClick:()=>{t.onSave({title:a,summary:i,turns:es(r),keep:es(m)}).then(f=>f&&t.onClose())},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:[n.edited&&e(X,{tone:"ok",children:"\uC9C1\uC811 \uACE0\uCE68"}),"stale"in n&&n.stale&&e(X,{tone:"warn",children:"\uB2E4\uC2DC \uC694\uC57D \uB300\uAE30"}),t.marks&&e($t,{id:n.id})]}),e(U,{label:"\uC81C\uBAA9",value:a,onValue:s}),e(We,{text:n.title}),e(U,{label:t.summaryLabel,value:i,onValue:o,long:!0,rows:5}),e(We,{text:n.summary}),e(U,{label:t.turnsLabel,value:r,onValue:l,long:!0,rows:3,hint:"\uD55C \uC904\uC5D0 \uD558\uB098\uC529 \uC801\uC5B4\uC694."}),e(U,{label:t.keepLabel,value:m,onValue:c,long:!0,rows:3,hint:"\uD55C \uC904\uC5D0 \uD558\uB098\uC529 \uC801\uC5B4\uC694."})]})}function Pr({chapter:t,onClose:n}){let{act:a,chatId:s}=J();return e(ci,{title:b`${t.id} 챕터`,sub:`${t.scenes[0]}~${t.scenes.at(-1)}${t.time?`, ${t.time}`:""}`,item:t,summaryLabel:b("\uCC55\uD130 \uC694\uC57D (\uAE30\uC5B5 \uCE78\uC758 '\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984'\uC5D0 \uB4E4\uC5B4\uAC00\uC694)"),turnsLabel:"\uC804\uD658\uC810",keepLabel:"\uAF2D \uAE30\uC5B5\uD560 \uC138\uBD80 \uC0AC\uD56D (\uB0A0\uC9DC \xB7 \uAE30\uD55C \xB7 \uC870\uAC74 \uAC19\uC740 \uAC83)",marks:!0,onClose:n,onSave:i=>a(()=>$.patch(N(s,`/chapters/${ke(t.id)}`),i),b("\uCC55\uD130\uB97C \uC800\uC7A5\uD588\uC5B4\uC694."),["store","info"]),onRemove:async()=>await te(b`${t.id} 챕터를 지울까요?`,{body:b("\uC7A5\uBA74\uC740 \uADF8\uB300\uB85C \uB0A8\uACE0, \uAE30\uC5B5 \uCE78\uC5D0\uB294 \uADF8 \uC7A5\uBA74\uB4E4\uC774 \uD558\uB098\uC529 \uB4E4\uC5B4\uAC00\uC694. \uC774 \uCC55\uD130\uB97C \uBB36\uC740 \uD070 \uD750\uB984\uB3C4 \uC5C6\uC5B4\uC838\uC694."),ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&a(()=>$.del(ie(s,`/chapters/${ke(t.id)}`)),b`${t.id} 챕터를 지웠어요.`,["store","info"])})}function Or({arc:t,onClose:n}){let{act:a,chatId:s}=J();return e(ci,{title:`${t.id} \uD070 \uD750\uB984`,sub:`${t.chapters[0]}~${t.chapters.at(-1)}${t.time?`, ${t.time}`:""}`,item:t,summaryLabel:"\uC694\uC57D",turnsLabel:"\uADF8 \uC2DC\uAE30\uB97C \uBC14\uAFBC \uC77C",keepLabel:"\uC9C0\uAE08\uAE4C\uC9C0 \uC601\uD5A5\uC744 \uC8FC\uB294 \uC138\uBD80 \uC0AC\uD56D",marks:!1,onClose:n,onSave:i=>a(()=>$.patch(N(s,`/arcs/${ke(t.id)}`),i),"\uD070 \uD750\uB984\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["store","info"]),onRemove:async()=>await te(`${t.id} \uD070 \uD750\uB984\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:b("\uCC55\uD130\uB294 \uADF8\uB300\uB85C \uB0A8\uC544\uC694."),ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&a(()=>$.del(ie(s,`/arcs/${ke(t.id)}`)),`${t.id} \uD070 \uD750\uB984\uC744 \uC9C0\uC6E0\uC5B4\uC694.`,["store","info"])})}function jr({scene:t}){let{info:n,act:a,chatId:s}=J(),i=n?.trackerPick,[o,r]=w(!1),[l,m]=w({trackerId:"",label:"",p1:"",p2:""});if(!i)return null;let c=i.sceneDates?.[t.id];if(!c)return e("span",{class:"field-hint",children:"\uC774 \uC7A5\uBA74\uC5D0\uB294 \uC791\uC911 \uB0A0\uC9DC\uAC00 \uC5C6\uC5B4\uC11C \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4\uC758 \uC2DC\uC791\uC77C\uB85C \uC4F8 \uC218 \uC5C6\uC5B4\uC694."});let f=async()=>{let d=[l.p1,l.p2].map(p=>p.trim()).filter(Boolean);await a(()=>$.post(N(s,"/trackers"),{action:"fromScene",sceneId:t.id,id:l.trackerId,label:l.label,scope:d.length===0?"room":d.length===1?"person":"pair",people:d}),"\uC774 \uC7A5\uBA74\uC758 \uB0A0\uC9DC\uB97C \uC2DC\uC791\uC77C\uB85C \uC801\uC5C8\uC5B4\uC694.",["info","world"])&&(r(!1),m({trackerId:"",label:"",p1:"",p2:""}))};return e("div",{class:"mem-scenepick",children:[e("button",{class:"btn small","aria-expanded":o,onClick:()=>r(!o),children:[e(j,{name:"calendar-note"}),"\uC774 \uC7A5\uBA74\uBD80\uD130 \uC138\uAE30"]}),o&&e("div",{class:"mem-sub-card mem-scenepick-box",children:[e("span",{children:[e("b",{children:c}),"\uBD80\uD130 \uC138\uC694."]}),e(me,{label:"\uD2B8\uB798\uCEE4",value:l.trackerId,options:[["","'\uBA70\uCE60\uC9F8' \uD2B8\uB798\uCEE4 \uC0C8\uB85C \uB9CC\uB4E4\uAE30"],...(i.items??[]).map(d=>[d.id,`${[...d.people??[],d.label].join(" ")} (${d.type==="cycle"?"\uC8FC\uAE30: \uC2DC\uC791\uC77C\uB85C \uC801\uAE30":"\uC2DC\uC791\uC77C \uBC14\uAFB8\uAE30"})`])],onChange:d=>m({...l,trackerId:d})}),!l.trackerId&&e(z,{children:[e(U,{label:"\uC774\uB984",value:l.label,onValue:d=>m({...l,label:d}),placeholder:"\uC608: \uB9CC\uB09C \uC9C0"}),e("div",{class:"mem-grid",children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uCCAB\uC9F8 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-scene-people",value:l.p1,placeholder:"\uBE44\uC6B0\uBA74 \uBC29 \uC804\uCCB4",onInput:d=>m({...l,p1:d.target.value})})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB458\uC9F8 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-scene-people",value:l.p2,placeholder:"\uB458\uC774\uBA74 \uAC19\uC774 \uC801\uAE30",onInput:d=>m({...l,p2:d.target.value})})]})]}),e("datalist",{id:"mem-scene-people",children:(i.people??[]).map(d=>e("option",{value:d},d))})]}),e("div",{class:"btn-row",children:e("button",{class:"btn small primary",disabled:!l.trackerId&&!l.label.trim(),onClick:()=>{f()},children:"\uC801\uC6A9"})})]})]})}var zr="\uB0A0\uC9DC \uBAA8\uB984",qr=["\uC77C","\uC6D4","\uD654","\uC218","\uBAA9","\uAE08","\uD1A0"];function di(){let{store:t,threads:n,chatId:a,info:s,act:i,busy:o,clock:r}=J(),l=Pe(),[m,c]=w({run:null,month:null,part:null}),[f,d]=w(null);Q(()=>{c({run:null,month:null,part:null}),d(null)},[a]);let u=lt(()=>(t?.scenes??[]).filter(R=>!R.ooc),[t]),p=s?.storyDate??null,g=lt(()=>ta(u,p),[u,p]),h=lt(()=>{let R=[];for(let oe of u){let ve=g.get(oe.id)??null,B=ve?.label??zr,W=ve?.iso??null;(!R.length||R.at(-1).day!==B)&&R.push({key:oe.id,day:B,list:[],iso:W,ymd:ve?{y:ve.y,m:ve.m,d:ve.d}:null,yearless:!!ve?.yearless}),R.at(-1).list.push(oe)}return R},[u,g]),k=lt(()=>ns(t),[t]);if(!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});if(!u.length)return e(Ze,{title:"\uC544\uC9C1 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.",children:"\uC7A5\uBA74\uC774 \uC815\uB9AC\uB418\uBA74 \uC791\uC911 \uB0A0\uC9DC\uBCC4\uB85C \uC774\uC5B4\uC11C \uBCF4\uC5EC \uC918\uC694."});let x=new Map;for(let R of t.chapters??[])for(let oe of R.scenes??[])x.set(oe,R);let E=m.run?h.findIndex(R=>R.list.some(oe=>oe.id===m.run)):-1,_=E>=0?E:h.length-1,v=h[_],y=Cn.map(R=>({...R,list:v.list.filter(oe=>Vo(oe)===R.key)})).filter(R=>R.list.length),I=v.list.length>Ho&&y.length>1,M=I?y.find(R=>R.key===m.part)??null:null,S=M?M.list:v.list,F=R=>{c({run:R,month:null,part:null}),d(null),document.querySelector(".sheet:has(.mem-tabs) .sheet-body")?.scrollTo({top:0})},K=Ke(s),C=r!=="real",H=v.iso?h.filter(R=>R.iso===v.iso):[],de=f?Math.max(0,v.list.findIndex(R=>R.id===f.from)):0,_e=f?Math.max(de,v.list.findIndex(R=>R.id===f.to)):v.list.length-1,se=v.list[de],ne=v.list[_e],q=s?.dates,Z=(q?.fixes??[]).filter(R=>R.number>=se.start&&R.number<=ne.end).length+(q?.pins??[]).filter(R=>R.to>=se.start&&R.from<=ne.end).length,P=()=>{if(f)return d(null);let R=v.iso,oe=R?null:(_>0?h[_-1].iso:null)??(_<h.length-1?h[_+1].iso:null)??null;d({date:R??oe??"",from:v.list[0].id,to:v.list.at(-1).id,near:!R&&!!oe,guess:v.yearless})},re=R=>{let oe=g.get(R.id)?.raw,ve=(oe?String(R.time??"").replace(oe,""):String(R.time??"")).replace(/\s+/g," ").trim();return`${R.id}${ve?` \xB7 ${ve.length>22?`${ve.slice(0,22)}\u2026`:ve}`:""}`},V=R=>{i(async()=>{let oe=await $.post(ie(a,"/dates/pin"),{from:se.id,to:ne.id,date:R});ae(R?b`장면 ${(oe.redated+oe.stamped).toLocaleString()}개의 날짜를 맞췄어요 (메시지 ${oe.messages.toLocaleString()}개에 날짜를 정했어요).`:oe.messages?`\uC815\uD574 \uB454 \uB0A0\uC9DC\uB97C \uAC70\uB480\uC5B4\uC694 (\uC7A5\uBA74 ${oe.redated.toLocaleString()}\uAC1C\uAC00 \uD2B8\uB798\uCEE4 \xB7 \uBCF8\uBB38\uC758 \uB0A0\uC9DC\uB85C \uB3CC\uC544\uAC14\uC5B4\uC694).`:"\uC774 \uBC94\uC704\uC5D0\uB294 \uC815\uD574 \uB454 \uB0A0\uC9DC\uAC00 \uC5C6\uC5B4\uC694."),c({run:se.id,month:null,part:null}),d(null)},void 0,["info","store"])},Ce=_>0?x.get(h[_-1].list.at(-1).id)??null:null;return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC791\uC911 \uB0A0\uC9DC\uBCC4\uB85C \uC7A5\uBA74\uC744 \uC774\uC5B4 \uBCF4\uC5EC \uC918\uC694. \uC7A5\uBA74\uC5D0\uC11C \uC2DC\uC791\uB41C \uC77C\uC774 \uADF8 \uB4A4 \uC5B4\uB5BB\uAC8C \uB410\uB294\uC9C0\uC640 \uADF8 \uC7A5\uBA74\uC758 \uC904\uAE30\uB3C4 \uAC19\uC774 \uBCF4\uC5EC\uC694. \uC7A5\uBA74 \uBC88\uD638\uB97C \uB204\uB974\uBA74 \uC7A5\uBA74\xB7\uCC55\uD130\uC5D0\uC11C \uC5F4\uB824\uC694.")}),e(Hr,{days:h,shownDay:v,month:m.month,onDay:F,onMonth:R=>c({...m,month:R})}),I&&e("div",{class:"mem-chips",role:"group","aria-label":"\uD558\uB8E8\uC758 \uB54C",children:[e("button",{class:"chip","aria-pressed":!M,onClick:()=>c({...m,part:null}),children:["\uD558\uB8E8 \uC804\uCCB4 ",e("small",{children:v.list.length})]}),y.map(R=>e("button",{class:"chip","aria-pressed":M?.key===R.key,onClick:()=>c({...m,part:R.key}),children:[R.label," ",e("small",{children:R.list.length})]},R.key))]}),e("section",{class:"mem-day","aria-label":v.day,children:[e("div",{class:"mem-day-stamp",children:[e("b",{children:v.day}),e("span",{class:"mem-count",children:["\uC7A5\uBA74 ",S.length]}),M&&e(X,{children:M.label}),C&&e("button",{class:"btn small ghost","aria-expanded":f!==null,onClick:P,children:[e(j,{name:"edit"}),"\uB0A0\uC9DC \uACE0\uCE58\uAE30"]})]}),H.length>1&&e("div",{class:"mem-chips",role:"group","aria-label":"\uC774 \uB0A0\uC9DC\uC758 \uBB36\uC74C",children:H.map(R=>e("button",{class:"chip","aria-pressed":R===v,onClick:()=>F(R.key),children:[R.list[0].id,R.list.length>1?`~${R.list.at(-1).id}`:""," ",e("small",{children:R.list.length})]},R.key))}),f!==null&&e("div",{class:"mem-note mem-day-fix",children:[e("span",{children:["\uC7A5\uBA74 ",(_e-de+1).toLocaleString(),"\uAC1C(",se.id,ne.id!==se.id?`~${ne.id}`:"",b(", \uBA54\uC2DC\uC9C0 "),se.start,"~",ne.end,")\uB97C \uD55C \uB0A0\uC9DC\uB85C \uB9DE\uCDB0\uC694. \uD2B8\uB798\uCEE4\uB098 \uBCF8\uBB38\uC5D0 \uC801\uD78C \uB0A0\uC9DC\uBCF4\uB2E4 \uC5EC\uAE30\uC11C \uC815\uD55C \uB0A0\uC9DC\uAC00 \uBA3C\uC800\uC608\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC740 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694."]}),v.list.length>1&&e("div",{class:"mem-grid",children:[e(me,{label:"\uC774 \uC7A5\uBA74\uBD80\uD130",value:se.id,options:v.list.map(R=>[R.id,re(R)]),onChange:R=>d({...f,from:R,to:v.list.findIndex(oe=>oe.id===R)>_e?R:f.to})}),e(me,{label:"\uC774 \uC7A5\uBA74\uAE4C\uC9C0",value:ne.id,options:v.list.slice(de).map(R=>[R.id,re(R)]),onChange:R=>d({...f,to:R})})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB9DE\uCD9C \uB0A0\uC9DC"}),e("input",{class:"input",type:"date",value:f.date,onInput:R=>d({...f,date:R.target.value,near:!1,guess:!1})}),f.near&&e("span",{class:"field-hint",children:"\uB0A0\uC9DC\uAC00 \uC5C6\uB294 \uBB36\uC74C\uC774\uB77C \uAC00\uAE4C\uC6B4 \uBB36\uC74C\uC758 \uB0A0\uC9DC\uB97C \uB123\uC5B4 \uB480\uC5B4\uC694. \uB9DE\uB294 \uB0A0\uC9DC\uB85C \uBC14\uAFD4 \uC8FC\uC138\uC694."}),f.guess&&e("span",{class:"field-hint",children:"\uC5F0\uB3C4\uAC00 \uC801\uD600 \uC788\uC9C0 \uC54A\uC544 \uC694\uC77C\uC5D0 \uB9DE\uB294 \uD574\uB97C \uB123\uC5B4 \uB480\uC5B4\uC694. \uB9DE\uB294 \uD574\uB85C \uBC14\uAFD4 \uC8FC\uC138\uC694."})]}),K&&e("span",{children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}),e("div",{class:"btn-row",children:[e("button",{class:"btn small primary",disabled:o||K||!/^\d{4}-\d{2}-\d{2}$/.test(f.date),onClick:()=>V(f.date),children:"\uC774 \uB0A0\uC9DC\uB85C"}),Z>0&&e("button",{class:"btn small",disabled:o||K,onClick:()=>V(null),children:"\uC815\uD574 \uB454 \uB0A0\uC9DC \uAC70\uB450\uAE30"}),e("button",{class:"btn small ghost",onClick:()=>d(null),children:"\uB2EB\uAE30"})]})]}),e("div",{class:"mem-list",children:S.map(R=>{let oe=x.get(R.id)??null,ve=oe&&oe!==Ce?oe:null;Ce=oe??Ce;let B=String(R.time??"").replace(g.get(R.id)?.raw??"","").trim(),W=R.events.some(G=>G.importance==="critical"),he=Bo(R,n??[],t),O=k.filter(G=>G.scenes.includes(R.id));return e("div",{class:"mem-tl",children:[ve&&e("div",{class:"mem-tl-chapter",children:[e(X,{children:ve.id}),e("span",{children:l(ve.title)})]}),e("div",{class:"mem-card mem-tl-scene",children:[e("div",{class:"mem-tl-head",children:[e(He,{scene:R}),e("span",{class:"mem-meta",children:[B&&e("span",{children:B}),R.place&&e("span",{children:l(R.place)}),W&&e(X,{tone:"ink",children:"\uACB0\uC815\uC801"})]})]}),(R.elsewhere?.length??0)>0&&e("span",{class:"field-hint",children:["\uB530\uB85C \uC788\uB358 \uC0AC\uB78C: ",R.elsewhere.map(G=>l(G)).join(", ")]}),e("p",{class:"mem-tl-sum",children:l(R.summary)}),he.map(G=>e("p",{class:"mem-tl-after",children:[e(X,{tone:G.now?"ok":void 0,children:G.now?"\uC9C0\uAE08":"\uADF8 \uB4A4"}),e("span",{class:"mem-tl-text",children:[e("b",{children:l(G.t.title)})," ",l(G.text)]}),G.end&&G.end.id!==R.id&&e(He,{scene:G.end})]},G.t.id)),O.length>0&&e("span",{class:"mem-tags",children:O.map(G=>e(Br,{line:G},G.name))})]})]},R.id)})})]}),e("div",{class:"btn-row mem-tl-steps",children:[_>0&&e("button",{class:"btn small",onClick:()=>F(h[_-1].key),children:[e(j,{name:"back"}),h[_-1].day]}),_<h.length-1&&e("button",{class:"btn small",onClick:()=>F(h[_+1].key),children:[h[_+1].day,e(j,{name:"next"})]})]})]})}function Br({line:t}){let{jump:n}=J(),a=Pe();return e("button",{class:"chip mem-line-chip",onClick:()=>n({tab:"lines",line:t.name}),children:[e("small",{children:"\uC904\uAE30"})," ",a(t.name)]})}function Hr({days:t,shownDay:n,month:a,onDay:s,onMonth:i}){let o=t.flatMap(v=>v.ymd?[{d:v,ymd:v.ymd}]:[]),r=t.filter(v=>!v.ymd),l=r.length>0?e("div",{class:"mem-chips",children:r.map(v=>e("button",{class:"chip","aria-pressed":v===n,onClick:()=>s(v.key),children:[v.day," ",e("small",{children:v.list.length})]},v.key))}):null;if(!o.length)return l;let m=[...new Set(o.map(v=>`${v.ymd.y}-${v.ymd.m}`))],c=n.ymd,f=a&&m.includes(a)?a:c?`${c.y}-${c.m}`:m.at(-1),[d,u]=f.split("-").map(Number),p=m.indexOf(f),g=o.filter(v=>v.ymd.y===d&&v.ymd.m===u),h=new Map(g.map(v=>[v.ymd.d,v.d])),k=g.every(v=>v.d.yearless),x=(v,y)=>{let I=new Date(2e3,0,1);return I.setFullYear(d,v,y),I},E=x(u-1,1).getDay(),_=x(u,0).getDate();return e("div",{class:"mem-cal",children:[e("div",{class:"mem-cal-head",children:[e("button",{class:"btn icon small","aria-label":"\uC55E \uB2EC",disabled:p<=0,onClick:()=>m[p-1]&&i(m[p-1]),children:e(j,{name:"back"})}),k?e("b",{children:[u,"\uC6D4 ",e("small",{class:"mem-cal-yearless",children:"\uC5F0\uB3C4 \uC5C6\uC74C"})]}):e("b",{children:[d,"\uB144 ",u,"\uC6D4"]}),e("button",{class:"btn icon small","aria-label":"\uB2E4\uC74C \uB2EC",disabled:p>=m.length-1,onClick:()=>m[p+1]&&i(m[p+1]),children:e(j,{name:"next"})})]}),e("div",{class:"mem-cal-grid",children:[qr.map(v=>e("span",{class:"mem-cal-week",children:v},v)),Array.from({length:E},(v,y)=>e("span",{},`b${y}`)),Array.from({length:_},(v,y)=>{let I=y+1,M=h.get(I);return M?e("button",{class:"mem-cal-day","aria-pressed":M===n,"aria-label":`${M.day}, \uC7A5\uBA74 ${M.list.length}\uAC1C`,onClick:()=>s(M.key),children:[I,e("small",{children:M.list.length})]},I):e("span",{class:"mem-cal-off",children:I},I)})]}),l]})}function mi({focus:t}){let{store:n,info:a,act:s,chatId:i}=J(),o=Pe(),[r,l]=w(null),m=lt(()=>ns(n),[n]);if(Q(()=>{if(!t)return;let h=Rt(t);requestAnimationFrame(()=>document.querySelector(`[data-line="${CSS.escape(h)}"]`)?.scrollIntoView({block:"center"}))},[t,m.length]),!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let f=n.scenes.filter(h=>!h.ooc).filter(h=>!(h.lines??[]).length&&!(n.lineFillTried??[]).includes(h.id)).length,d=n.scenes.some(h=>h.linesFilled),u=a?.sceneJob?.state==="running",p=r?m.find(h=>Rt(h.name)===r)??null:null,g=h=>{s(async()=>{let k=await $.post(N(i,"/lines/fill"),h?{redo:!0}:{});if(!h&&!k.started)throw new Error("\uCC44\uC6B8 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.")},h?"\uCC44\uC6B4 \uC904\uAE30\uB97C \uC9C0\uC6B0\uACE0 \uB2E4\uC2DC \uB9CC\uB4DC\uB294 \uC911\uC774\uC5D0\uC694. \uC870\uAE08 \uB4A4\uC5D0 \uBCF4\uC5EC\uC694.":"\uC904\uAE30\uB97C \uCC44\uC6B0\uB294 \uC911\uC774\uC5D0\uC694. \uC870\uAE08 \uB4A4\uC5D0 \uBCF4\uC5EC\uC694.",["info","store"])};return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uB5A8\uC5B4\uC9C4 \uC7A5\uBA74\uC774\uB77C\uB3C4 \uAC19\uC740 \uC77C\uC744 \uB530\uB77C\uAC00\uBA74 \uD55C \uC904\uAE30\uB85C \uBB36\uACE0, \uC904\uAE30\uB9C8\uB2E4 \uC9C0\uAE08 \uC5B4\uB514\uAE4C\uC9C0 \uC654\uB294\uC9C0 \uD55C \uC904\uC744 \uB46C\uC694. \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC774 \uC801\uC5B4\uC11C \uBAA8\uB378 \uD638\uCD9C\uC774 \uB530\uB85C \uB298\uC9C0 \uC54A\uC544\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC694\uC998 \uC904\uAE30\uC640 \uB5A0\uC624\uB978 \uC7A5\uBA74\uC758 \uC904\uAE30\uAC00 \uB4E4\uC5B4\uAC00\uC694. \u22EE \uB97C \uB204\uB974\uBA74 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694.")}),f>=3?e("div",{class:"mem-note",children:[e("span",{children:["\uC904\uAE30\uAC00 \uC5C6\uB294 \uC7A5\uBA74\uC774 ",f,"\uAC1C \uC788\uC5B4\uC694(\uC904\uAE30 \uAE30\uB2A5\uC774 \uC0DD\uAE30\uAE30 \uC804\uC5D0 \uC815\uB9AC\uD55C \uC7A5\uBA74). \uC7A5\uBA74 \uC694\uC57D\uB9CC \uC77D\uC5B4\uC11C \uCC44\uC6CC\uC694. \uC6D0\uBB38\uC740 \uC77D\uC9C0 \uC54A\uACE0, \uBAA8\uB378 \uD638\uCD9C\uC740 ",Math.ceil(f/30),"\uBC88\uCBE4\uC774\uC5D0\uC694. \uB2E4\uC74C \uC7A5\uBA74 \uC815\uB9AC \uB54C\uB3C4 \uC800\uC808\uB85C \uCC44\uC6CC\uC694."]}),e("button",{class:"btn small primary",disabled:u,onClick:()=>g(!1),children:"\uC9C0\uAE08 \uCC44\uC6B0\uAE30"})]}):d?e("div",{class:"mem-note",children:[e("span",{children:"\uC55E \uC7A5\uBA74\uC758 \uC904\uAE30\uB294 \uC7A5\uBA74 \uC694\uC57D\uB9CC \uC77D\uC5B4 \uCC44\uC6B4 \uAC83\uC774\uC5D0\uC694. \uC774\uC0C1\uD558\uBA74 \uB2E4\uC2DC \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694(\uC190\uC73C\uB85C \uACE0\uCE5C \uC904\uAE30\uB294 \uADF8\uB300\uB85C \uB46C\uC694)."}),e("button",{class:"btn small",disabled:u,onClick:async()=>{await te("\uCC44\uC6B4 \uC904\uAE30\uB97C \uB2E4\uC2DC \uB9CC\uB4E4\uAE4C\uC694?",{body:"\uC7A5\uBA74 \uC694\uC57D\uB9CC \uC77D\uC5B4 \uCC44\uC6B4 \uC904\uAE30\uB97C \uC9C0\uC6B0\uACE0 \uC0C8\uB85C \uCC44\uC6CC\uC694. \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uC801\uD78C \uC904\uAE30\uC640 \uC190\uC73C\uB85C \uACE0\uCE5C \uC904\uAE30\uB294 \uADF8\uB300\uB85C\uC608\uC694. \uC815\uB9AC \uBAA8\uB378\uC744 \uC368\uC694.",ok:"\uB2E4\uC2DC \uB9CC\uB4E4\uAE30"})&&g(!0)},children:"\uCC44\uC6B4 \uC904\uAE30 \uB2E4\uC2DC \uB9CC\uB4E4\uAE30"})]}):null,m.length?e("div",{class:"mem-list",children:m.map(h=>e("div",{class:"mem-card mem-line","data-line":Rt(h.name),children:[e("div",{class:"mem-card-main mem-line-main",children:[e("b",{class:"mem-title",children:o(h.name)}),e("span",{class:"mem-meta",children:e("span",{children:["\uC7A5\uBA74 ",h.scenes.length,"\uAC1C"]})}),e(pi,{ids:h.scenes}),h.now?e("p",{class:"mem-tl-after",children:[e(X,{tone:"ok",children:"\uC9C0\uAE08"}),e("span",{class:"mem-tl-text",children:o(h.now)}),h.nowScene&&e("small",{class:"field-hint",children:[h.nowScene," \uAE30\uC900"]})]}):e("span",{class:"field-hint",children:"\uC9C0\uAE08 \uC0C1\uD0DC\uAC00 \uC544\uC9C1 \uC5C6\uC5B4\uC694."})]}),e(Xe,{label:`${h.name} \uC904\uAE30 \uACE0\uCE58\uAE30`,onClick:()=>l(Rt(h.name))})]},Rt(h.name)))}):e(Ze,{title:"\uC544\uC9C1 \uC904\uAE30\uAC00 \uC5C6\uC5B4\uC694.",children:"\uC0C8\uB85C \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uC5D0 \uC904\uAE30\uAC00 \uBD99\uC5B4\uC694. \uC774\uBBF8 \uC815\uB9AC\uB41C \uC7A5\uBA74\uC740 \uC704\uC758 '\uC9C0\uAE08 \uCC44\uC6B0\uAE30'\uAC00 \uB728\uBA74 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694."}),p&&e(Vr,{line:p,onClose:()=>l(null)},Rt(p.name))]})}var bs=6;function pi({ids:t}){let[n,a]=w(!1);return t.length<=bs||n?e(sa,{ids:t}):e(z,{children:[e("button",{class:"btn small mem-line-more",onClick:()=>a(!0),children:["\uC55E\uC758 \uC7A5\uBA74 ",t.length-bs,"\uAC1C \uB354 \uBCF4\uAE30"]}),e(sa,{ids:t.slice(-bs)})]})}function Vr({line:t,onClose:n}){let{act:a,chatId:s,ko:i,info:o}=J(),[r,l]=w(t.name),[m,c]=w(t.now??""),[f,d]=w({}),u=o?.sceneJob?.state==="running",p=r!==t.name||m!==(t.now??"")||Object.keys(f).length>0,g=async()=>{await a(async()=>$.post(N(s,"/lines/edit"),{...await aa(s,i,f,{name:r,now:m}),from:t.name}),"\uC904\uAE30\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.",["store"])&&n()},h=async()=>{if(!await te(`'${t.name}' \uC904\uAE30\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:`\uC774 \uC904\uAE30\uAC00 \uBD99\uC740 \uC7A5\uBA74 ${t.scenes.length}\uAC1C\uC5D0\uC11C \uC904\uAE30 \uD45C\uC2DC\uB9CC \uC9C0\uC6CC\uC694. \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.`,ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;await a(()=>$.post(ie(s,"/lines/delete"),{name:t.name}),"\uC904\uAE30\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["store"])&&n()};return e(Me,{title:"\uC904\uAE30 \uACE0\uCE58\uAE30",onClose:n,dirty:p,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",disabled:u,onClick:()=>{h()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!r.trim()||u,onClick:()=>{g()},children:"\uC800\uC7A5"})]}),children:[u&&e("p",{class:"mem-note",children:"\uC9C0\uAE08 \uC7A5\uBA74\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uB05D\uB09C \uB4A4\uC5D0 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694."}),e(U,{label:"\uC904\uAE30 \uC774\uB984",value:r,onValue:l,maxLength:30,hint:`\uC774 \uC904\uAE30\uAC00 \uBD99\uC740 \uC7A5\uBA74 ${t.scenes.length}\uAC1C\uAC00 \uBAA8\uB450 \uBC14\uB00C\uC5B4\uC694.`}),e(dn,{src:t.name,fixes:f,onFixes:d}),e(U,{label:"\uC9C0\uAE08 \uC5B4\uB514\uAE4C\uC9C0 \uC654\uB294\uC9C0",value:m,onValue:c,long:!0,rows:3,maxLength:300}),e(dn,{src:t.now,fixes:f,onFixes:d}),e("span",{class:"field-label",children:"\uC774 \uC904\uAE30\uC758 \uC7A5\uBA74"}),e(pi,{ids:t.scenes})]})}var Kr={"\uC744/\uB97C":["\uC744","\uB97C"],"\uC774/\uAC00":["\uC774","\uAC00"],"\uC740/\uB294":["\uC740","\uB294"],"\uACFC/\uC640":["\uACFC","\uC640"],"\uC544/\uC57C":["\uC544","\uC57C"]};function mn(t,n){let[a,s]=Kr[n],i=t.trim().at(-1);if(!i)return t;let o=i.charCodeAt(0);return o<44032||o>55203?`${t}${a}(${s})`:`${t}${(o-44032)%28?a:s}`}function At(t,n){return`'${t}'${mn(t,n).slice(t.length)}`}var Wr=["quoteBy","quoteTo","events","facts","threads","routine","chapters"],Ur={merge:"\uC911\uBCF5 \uD569\uCE58\uAE30","alias-text":"\uAE00 \uC18D \uD45C\uAE30 \uBC14\uAFB8\uAE30"},ui=t=>{let n=new Date(t);return Number.isNaN(n.getTime())?t:n.toLocaleDateString("ko-KR",{month:"long",day:"numeric"})},hs=["info","store","threads","names"];function fi({names:t}){let{act:n,chatId:a}=J(),[s,i]=w({source:"",target:"",display:"",text:!1}),[o,r]=w(null),[l,m]=w({});if(Q(()=>{i({source:"",target:"",display:"",text:!1}),r(null),m({})},[a]),!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let c=t.used??[],f=t.known??[],d=[...new Set([...f,...c.map(v=>v.name)])],u=v=>{let y=t.people?.[v],I=v.split(/\s+/).filter(M=>M.length>=2);return[...new Set([v,...I.length>1?I:[],...y?.aliases??[]].filter(Boolean))]},p=v=>v.split(/\s+/).filter(Boolean)[0]||v,g=(v,y)=>$.post(N(a,v),y??{}),h=v=>{n(async()=>{r(await v()),requestAnimationFrame(()=>document.querySelector(".mem-preview")?.scrollIntoView({block:"start"}))},void 0,[])},k=v=>h(async()=>({kind:"rename",form:v,data:await g("/names/preview",v)})),x=async()=>{if(!o)return;let v=o,y=v.kind==="merge"?"\uC911\uBCF5 \uC774\uB984\uC744 \uD569\uCE60\uAE4C\uC694?":v.kind==="alias"?`\uAE00 \uC18D ${At(v.form.alias,"\uC744/\uB97C")} '${v.form.display}'(\uC73C)\uB85C \uBC14\uAFC0\uAE4C\uC694?`:`${At(v.form.source,"\uC744/\uB97C")} '${v.form.target}'(\uC73C)\uB85C \uBC14\uAFC0\uAE4C\uC694?`;if(!await te(y,{body:`\uAE30\uC5B5 ${(v.data.total??0).toLocaleString("ko-KR")}\uACF3\uC774 \uBC14\uB00C\uC5B4\uC694. \uC6D0\uBB38 \uB300\uC0AC\uC758 \uAE00\uC790\uB294 \uBC14\uAFB8\uC9C0 \uC54A\uACE0, \uC801\uC6A9\uD55C \uB4A4 \uC544\uB798 '\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30 \uB418\uB3CC\uB9AC\uAE30'\uB85C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694.`,ok:v.kind==="merge"?"\uD569\uCE58\uAE30":"\uC801\uC6A9"}))return;await n(()=>v.kind==="merge"?g("/names/merge",{token:v.data.token,confirm:!0}):v.kind==="alias"?g("/names/alias-text-apply",{...v.form,token:v.data.token,confirm:!0}):g("/names/apply",{...v.form,token:v.data.token,confirm:!0}),v.kind==="merge"?"\uC911\uBCF5 \uC774\uB984\uC744 \uD569\uCCE4\uC5B4\uC694.":v.kind==="alias"?"\uAE00 \uC18D \uD45C\uAE30\uB97C \uBC14\uAFE8\uC5B4\uC694.":"\uC774\uB984\uC744 \uBC14\uAFE8\uC5B4\uC694.",hs)&&r(null)},E=Object.entries(t.people??{}).filter(([,v])=>v.aliases?.length||v.display),_=(t.history??[]).at(-1);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:"\uAC19\uC740 \uC0AC\uB78C\uC774 \uC5EC\uB7EC \uC774\uB984(\uD55C\uAD6D\uC5B4\uC640 \uC601\uC5B4 \uD45C\uAE30, \uC560\uCE6D, \uC624\uD0C0)\uC73C\uB85C \uB530\uB85C \uC800\uC7A5\uB41C \uAC83\uC744 \uD55C \uC0AC\uB78C\uC73C\uB85C \uBAA8\uC544\uC694. \uCE90\uB9AD\uD130 \uCE74\uB4DC\uC640 \uB0B4 \uCE90\uB9AD\uD130(\uD398\uB974\uC18C\uB098)\uC758 \uC774\uB984\uC740 \uC800\uC808\uB85C \uAE30\uC900 \uC774\uB984\uC774 \uB3FC\uC694."}),t.busy&&e("p",{class:"mem-note",role:"status",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uBBF8\uB9AC \uBCF4\uAE30\uB294 \uB418\uC9C0\uB9CC \uC801\uC6A9\uC740 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}),o&&e(Jr,{preview:o,busy:!!t.busy,onApply:()=>{x()},onClose:()=>r(null)}),e(Gr,{names:t,known:f}),e(ee,{title:"\uC774\uB984 \uBC14\uAFB8\uAE30\uC640 \uD569\uCE58\uAE30",hint:"\uCC98\uC74C\uC5D0 \uB2E4\uB978 \uC774\uB984(\uC560\uCE6D, \uC624\uD0C0, \uC601\uC5B4 \uD45C\uAE30)\uC73C\uB85C \uC800\uC7A5\uB41C \uC0AC\uB78C\uC744 \uD55C \uC774\uB984\uC73C\uB85C \uBC14\uAFD4\uC694. \uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uC740 \uC774\uB984\uC774 \uC815\uD655\uD788 \uAC19\uC744 \uB54C\uB9CC, \uAE00 \uC18D\uC5D0\uC11C\uB294 \uC774\uB984 \uB2E8\uC704\uB85C\uB9CC \uBC14\uAFB8\uACE0 \uC870\uC0AC(\uC774/\uAC00, \uC740/\uB294 \u2026)\uB97C \uC0C8 \uC774\uB984\uC5D0 \uB9DE\uCDB0\uC694. \uBC14\uAFBC \uC774\uB984\uC740 \uBCC4\uCE6D\uC73C\uB85C \uB0A8\uC544 \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uAC19\uC740 \uC0AC\uB78C\uC73C\uB85C \uBD10\uC694.",children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uC9C0\uAE08 \uAE30\uC5B5\uC5D0 \uC4F0\uC778 \uC774\uB984"}),e("select",{class:"select",value:s.source,onChange:v=>i({...s,source:v.target.value}),children:[e("option",{value:"",children:"\uACE0\uB974\uAE30"}),c.map(v=>e("option",{value:v.name,children:[v.name," (",v.count,"\uACF3)"]},v.name))]})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBC14\uAFC0 \uC774\uB984 (\uAE30\uC900 \uC774\uB984)"}),e("input",{class:"input",list:"mem-name-known",value:s.target,placeholder:"\uC608: \uCE74\uB4DC\uC5D0 \uC801\uD78C \uC804\uCCB4 \uC774\uB984",onInput:v=>i({...s,target:v.target.value})}),e("datalist",{id:"mem-name-known",children:d.map(v=>e("option",{value:v},v))})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uAE00 \uC18D\uC5D0 \uC4F8 \uC774\uB984"}),e("input",{class:"input",list:"mem-name-forms",value:s.display,placeholder:"\uBE44\uC6CC \uB450\uBA74 \uAE30\uC900 \uC774\uB984",onInput:v=>i({...s,display:v.target.value})}),e("datalist",{id:"mem-name-forms",children:u(s.target).map(v=>e("option",{value:v},v))}),e("span",{class:"field-hint",children:"\uC804\uCCB4 \uC774\uB984\uC774 \uBB38\uC7A5\uC5D0\uC11C \uC5B4\uC0C9\uD558\uBA74 \uC9E7\uC740 \uC774\uB984(\uC774\uB984\uB9CC, \uC131\uB9CC)\uC744 \uACE0\uB974\uC138\uC694. \uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uC5D0\uB294 \uAE30\uC900 \uC774\uB984\uC774 \uB4E4\uC5B4\uAC00\uC694."})]}),e("label",{class:"mem-checkrow",children:[e("input",{type:"checkbox",checked:s.text,onChange:v=>i({...s,text:v.target.checked})}),e("span",{children:b("\uAE00 \uC18D \uC774\uB984\uB3C4 \uBC14\uAFB8\uAE30 (\uC694\uC57D, \uC0AC\uAC74, \uC0AC\uC2E4, \uD560 \uC77C, \uC0DD\uD65C \uAE30\uB85D, \uCC55\uD130)")})]}),e("div",{class:"btn-row",children:e("button",{class:"btn primary small",disabled:!s.source||!s.target.trim(),onClick:()=>k({...s,target:s.target.trim(),display:s.display.trim()}),children:"\uBBF8\uB9AC \uBCF4\uAE30"})})]}),e(ee,{title:"\uC800\uC808\uB85C \uD569\uCE5C \uC774\uB984",count:`${t.autoMerged?.length??0}\uAC74`,open:(t.autoMerged?.length??0)>0,hint:"\uBC88\uC5ED \uB2E8\uC5B4\uC7A5\uC5D0 \uC9DD\uC9C0\uC5B4 \uB454 \uC774\uB984(\uC608: Daniel = \uB2E4\uB2C8\uC5D8)\uC774 \uAE30\uC5B5\uC5D0 \uB530\uB85C \uC800\uC7A5\uB3FC \uC788\uC73C\uBA74 \uD55C \uC0AC\uB78C\uC73C\uB85C \uC800\uC808\uB85C \uD569\uCCD0\uC694. \uB0A8\uAE30\uB294 \uC774\uB984\uC740 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC5B8\uC5B4\uB97C \uB530\uB77C\uC694. \uB418\uB3CC\uB9AC\uBA74 \uADF8 \uD569\uCE68\uC73C\uB85C \uBC14\uB010 \uACF3\uC774 \uC6D0\uB798\uB300\uB85C \uB3CC\uC544\uAC00\uACE0(\uADF8 \uB4A4\uC5D0 \uB2E4\uC2DC \uACE0\uCE5C \uACF3\uC740 \uADF8\uB300\uB85C), \uADF8 \uC9DD\uC740 \uB2E4\uC2DC \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694.",children:(t.autoMerged??[]).length?e("div",{class:"mem-rows",children:t.autoMerged.map(v=>e("div",{class:"mem-nrow",children:[e("span",{children:[e("small",{class:"field-hint",children:ui(v.at)})," ",e("b",{children:v.source})," \u2192 ",e("b",{children:v.target})," (",v.changes,"\uACF3)",v.why?e("small",{class:"field-hint mem-nrow-why",children:["\uB2E8\uC5B4\uC7A5: ",v.why]}):null]}),e("button",{class:"btn small",onClick:async()=>{await te(`'${v.source}' \u2192 '${v.target}' \uD569\uCE68\uC744 \uB418\uB3CC\uB9B4\uAE4C\uC694?`,{body:"\uADF8 \uD569\uCE68\uC73C\uB85C \uBC14\uB010 \uACF3\uC774 \uC6D0\uB798\uB300\uB85C \uB3CC\uC544\uAC00\uC694. \uC774 \uC9DD\uC740 \uB2E4\uC2DC \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694.",ok:"\uB418\uB3CC\uB9AC\uAE30"})&&await n(()=>g("/names/auto-undo",{id:v.id}),"\uC800\uC808\uB85C \uD569\uCE5C \uAC83\uC744 \uB418\uB3CC\uB838\uC5B4\uC694.",hs)},children:"\uB418\uB3CC\uB9AC\uAE30"})]},v.id))}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})}),e(ee,{title:"\uAC19\uC740 \uC0AC\uB78C\uC77C \uC218 \uC788\uC74C",count:`${t.suggestions?.length??0}\uAC74`,open:(t.suggestions?.length??0)>0,hint:"\uCCA0\uC790\uB098 \uC18C\uB9AC\uAC00 \uBE44\uC2B7\uD560 \uBFD0 \uD655\uC2E4\uD558\uC9C0 \uC54A\uC544\uC11C \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694. \uAC19\uC740 \uC0AC\uB78C\uC774\uBA74 \uBBF8\uB9AC \uBCF4\uAE30 \uB4A4 \uD569\uCE58\uACE0, \uB2E4\uB978 \uC0AC\uB78C\uC774\uBA74 '\uB2E4\uB978 \uC0AC\uB78C'\uC744 \uB20C\uB7EC \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uAC8C \uD558\uC138\uC694.",children:(t.suggestions??[]).length?e("div",{class:"mem-rows",children:t.suggestions.map(v=>e("div",{class:"mem-nrow",children:[e("span",{children:[e("b",{children:v.source})," (",v.sourceCount,"\uACF3) \u2192 ",e("b",{children:v.target})," (",v.targetCount,"\uACF3) ",e("small",{class:"field-hint",children:v.label})]}),e("span",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>{let y={source:v.source,target:v.target,display:"",text:!1};i(y),k(y)},children:"\uAC19\uC740 \uC0AC\uB78C\uC774\uC5D0\uC694 (\uBBF8\uB9AC \uBCF4\uAE30)"}),e("button",{class:"btn small",onClick:()=>{n(()=>g("/names/dismiss",{source:v.source,target:v.target}),"\uB2E4\uB978 \uC0AC\uB78C\uC73C\uB85C \uC801\uC5B4 \uB480\uC5B4\uC694. \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uC544\uC694.",["names"])},children:"\uB2E4\uB978 \uC0AC\uB78C"})]})]},`${v.source}\u2192${v.target}`))}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})}),e(ee,{title:"\uC774\uBBF8 \uC800\uC7A5\uB41C \uC911\uBCF5",count:`${t.duplicates?.length??0}\uBA85`,open:(t.duplicates?.length??0)>0,hint:"\uBCC4\uCE6D\uC774\uB098 \uC774\uB984\uB9CC \uBD80\uB978 \uD615\uD0DC(\uC870\uC0AC\uAC00 \uBD99\uC740 \uAC83\uAE4C\uC9C0)\uCC98\uB7FC \uADDC\uCE59\uC73C\uB85C \uAC19\uC740 \uC0AC\uB78C\uC778 \uC774\uB984\uC774 \uB530\uB85C \uC800\uC7A5\uB41C \uACBD\uC6B0\uC608\uC694. \uD569\uCE58\uBA74 \uAE30\uB85D\uC740 \uD558\uB098\uB3C4 \uBC84\uB9AC\uC9C0 \uC54A\uACE0 \uC774\uC57C\uAE30 \uCC28\uB840\uB300\uB85C \uBAA8\uC544\uC694(\uAC19\uC740 \uAE30\uB85D\uC774 \uB450 \uBC88 \uC800\uC7A5\uB41C \uAC83\uB9CC \uD558\uB098\uB85C).",children:(t.duplicates??[]).length?e(z,{children:[e("ul",{class:"mem-list mem-nlist",children:t.duplicates.map(v=>e("li",{children:[e("b",{children:v.target})," \u2190 ",v.variants.map(y=>`${y.name} (${y.count}\uACF3)`).join(", ")]},v.target))}),e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:()=>h(async()=>({kind:"merge",form:null,data:await g("/names/merge-preview")})),children:"\uC911\uBCF5 \uD569\uCE58\uAE30 \uBBF8\uB9AC \uBCF4\uAE30"})})]}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})}),e(ee,{title:"\uBCC4\uCE6D \uD45C",count:E.length,open:!1,children:E.length?e("div",{class:"mem-rows",children:E.map(([v,y])=>e("div",{class:"mem-sub-card mem-alias",children:[e("b",{children:v}),y.display&&e("span",{class:"field-hint",children:["\uAE00\uC5D0\uB294 ",y.display]}),(y.aliases??[]).map(I=>{let M=l[I]??p(v);return e("div",{class:"mem-alias-row",children:[e(X,{children:I}),e("input",{class:"input",value:M,"aria-label":`${I} \uB300\uC2E0 \uAE00\uC5D0 \uC4F8 \uD45C\uAE30`,onInput:S=>m({...l,[I]:S.target.value})}),e("button",{class:"btn small",disabled:!M.trim(),onClick:()=>h(async()=>({kind:"alias",form:{alias:I,display:M.trim()},data:await g("/names/alias-text-preview",{alias:I,display:M.trim()})})),children:"\uAE00 \uC18D \uD45C\uAE30 \uBC14\uAFB8\uAE30"})]},I)})]},v))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uBCC4\uCE6D\uC774 \uC5C6\uC5B4\uC694."})}),e(ee,{title:"\uCD5C\uADFC \uC774\uB984 \uBC14\uAFB8\uAE30",count:(t.history??[]).length,open:!1,children:[(t.history??[]).length?e("ul",{class:"mem-list mem-nlist",children:[...t.history].reverse().map((v,y)=>e("li",{children:[e("small",{class:"field-hint",children:ui(v.at)})," ",Ur[v.kind]??"\uC774\uB984 \uBC14\uAFB8\uAE30",": ",v.source," \u2192 ",v.target," (",v.changes,"\uACF3)"]},y))}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."}),_&&e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:async()=>{await te("\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30\uB97C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:`'${_.source}' \u2192 '${_.target}'\uB85C \uBC14\uAFBC ${_.changes}\uACF3\uC774 \uC6D0\uB798\uB300\uB85C \uB3CC\uC544\uAC00\uC694.`,ok:"\uB418\uB3CC\uB9AC\uAE30"})&&await n(()=>g("/names/undo"),"\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30\uB97C \uB418\uB3CC\uB838\uC5B4\uC694.",hs)},children:[e(j,{name:"undo"}),"\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30 \uB418\uB3CC\uB9AC\uAE30"]})})]})]})}function Jr({preview:t,busy:n,onApply:a,onClose:s}){let i=t.data;return e("section",{class:"mem-panel mem-preview",children:[e("div",{class:"mem-panel-h",children:[e("b",{children:"\uBBF8\uB9AC \uBCF4\uAE30"}),e("span",{class:"mem-count",children:["\uBAA8\uB450 ",(i.total??0).toLocaleString("ko-KR"),"\uACF3"]})]}),t.kind==="alias"?e(z,{children:[e("p",{class:"mem-preview-what",children:["\uAE00 \uC18D ",e("b",{children:i.source??t.form.alias})," \u2192 ",e("b",{children:i.display??t.form.display}),b(" (\uC694\uC57D, \uC0AC\uAC74, \uC0AC\uC2E4, \uCC55\uD130, \uD560 \uC77C, \uC0DD\uD65C \uAE30\uB85D\uC758 \uAE00\uB9CC)")]}),e("span",{class:"field-hint",children:"\uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uACFC \uC6D0\uBB38 \uB300\uC0AC(\uBC88\uC5ED\uAE4C\uC9C0), \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694. \uC774\uB984 \uD45C\uB294 \uADF8\uB300\uB85C\uC608\uC694."})]}):t.kind==="merge"?e(z,{children:[e("p",{class:"mem-preview-what",children:(i.items??[]).map((o,r)=>e("span",{children:[r>0&&", ",e("b",{children:o.source})," \u2192 ",e("b",{children:o.target})]},r))}),e("span",{class:"field-hint",children:"\uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3(\uB9D0\uD55C \uC0AC\uB78C, \uB4E4\uC740 \uC0AC\uB78C, \uC778\uBB3C, \uB204\uAD6C)\uB9CC \uD569\uCCD0\uC694. \uAE00 \uC18D \uD45C\uD604\uC740 \uADF8\uB300\uB85C \uB46C\uC694."})]}):e("p",{class:"mem-preview-what",children:[e("b",{children:i.source??t.form.source})," \u2192 ",e("b",{children:i.target??t.form.target}),i.text?e(z,{children:[". \uAE00 \uC18D\uC5D0\uB294 ",e("b",{children:i.display}),"(\uC73C)\uB85C \uC368\uC694."]}):". \uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uB9CC \uBC14\uAFD4\uC694."]}),e("table",{class:"mem-table",children:e("tbody",{children:Wr.map(o=>e("tr",{children:[e("th",{children:i.areas?.[o]??o}),e("td",{children:[i.counts?.[o]??0,"\uACF3"]})]},o))})}),(i.samples??[]).length>0&&e(z,{children:[e("span",{class:"field-label",children:"\uBC14\uB00C\uB294 \uC608"}),e("div",{class:"mem-rows",children:i.samples.map((o,r)=>e("div",{class:"mem-sub-card mem-sample",children:[e("small",{class:"field-hint",children:[o.areaName," ",o.label]}),e("s",{children:o.before}),e("span",{children:o.after})]},r))})]}),e("span",{class:"field-hint",children:"\uBC14\uB010 \uAE30\uB85D\uC740 \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC73C\uB85C \uD45C\uC2DC\uB418\uC5B4 \uC800\uC808\uB85C \uD558\uB294 \uC815\uB9AC\uC640 \uB300\uC0AC \uD655\uC778\uC774 \uB418\uB3CC\uB9AC\uC9C0 \uC54A\uC544\uC694. \uC6D0\uBB38 \uB300\uC0AC\uC758 \uAE00\uC790\uB294 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694."}),n&&e("p",{class:"mem-note warn",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uB77C \uC801\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4 \uB2E4\uC2DC \uBBF8\uB9AC \uBCF4\uAE30\uB97C \uD574 \uC8FC\uC138\uC694.")}),e("div",{class:"btn-row",children:[i.total?e("button",{class:"btn primary small",disabled:n,onClick:a,children:t.kind==="merge"?"\uD569\uCE58\uAE30":"\uC801\uC6A9"}):e("span",{class:"field-hint",children:"\uBC14\uB00C\uB294 \uACF3\uC774 \uC5C6\uC5B4\uC694."}),e("button",{class:"btn small",onClick:s,children:"\uB2EB\uAE30"})]})]})}function Gr({names:t,known:n}){let{act:a,chatId:s}=J(),i=t.address,[o,r]=w({from:"",to:"",term:"",note:""}),[l,m]=w(null),[c,f]=w({});if(!i||!i.addressBook&&!i.learnFromEdits)return null;let d=i.entries??[],u=x=>d.find(E=>E.id===x.pairWith)??null,p=d.filter(x=>!(x.pairOf&&d.some(E=>E.id===x.pairOf))),g=(x,E)=>a(()=>$.post(N(s,"/address"),x),E,["names"]),h=l?d.find(x=>x.id===l)??null:null,k=i.suggestions??[];return e(z,{children:[i.addressBook&&e(ee,{title:"\uBD80\uB974\uB294 \uB9D0 \uC0AC\uC804",count:`${p.length}\uAC1C`,hint:"\uB204\uAC00 \uB204\uAD6C\uB97C \uC5B4\uB5BB\uAC8C \uBD80\uB974\uB294\uC9C0\uC608\uC694. \uC800\uC7A5\uB41C \uB300\uC0AC\uC5D0\uC11C \uAC19\uC740 \uBD80\uB974\uB294 \uB9D0\uC744 \uB450 \uBC88 \uB118\uAC8C \uC4F4 \uAC83\uB9CC \uC800\uC808\uB85C \uC62C\uB77C\uC624\uACE0(\uBAA8\uB378\uC744 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694), \uC9C1\uC811 \uB354\uD55C \uAC83\uC740 \uD69F\uC218\uC640 \uC0C1\uAD00\uC5C6\uC774 \uB0A8\uC544\uC694. '\uB300\uC0AC \uD655\uC778\uC5D0 \uC4F0\uAE30'\uB97C \uCF1C \uB454 \uB9D0\uC740 \uB300\uC0AC\uB97C \uB9D0\uD55C \uC0AC\uB78C\uACFC \uB4E4\uC740 \uC0AC\uB78C\uC744 \uD655\uC778\uD560 \uB54C \uC4F0\uC5EC\uC694(\uADF8 \uB9D0\uB85C \uBD88\uB9B0 \uC0AC\uB78C\uC740 \uB4E3\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694).",children:[p.length?e("div",{class:"mem-rows",children:p.map(x=>{let E=u(x),_=c[x.id]??(x.useForCheck!==!1||!!(E&&E.useForCheck!==!1));return e("div",{class:"mem-sub-card mem-addr","data-aid":x.id,children:[e("div",{class:"mem-addr-main",children:[e("span",{children:[e("b",{children:x.from})," \u2192 ",e("b",{children:x.to})]}),e("span",{class:"mem-addr-term",children:["\u201C",E?`${x.term}(${E.term})`:x.term,"\u201D ",e("small",{class:"field-hint",children:[Number(E?x.pairCount??x.count:x.count)||0,"\uBC88"]})]}),e("span",{class:"mem-tags",children:[e(X,{children:x.source==="user"?"\uC9C1\uC811 \uB354\uD568":x.source==="auto-learned"?"\uC800\uC808\uB85C \uC801\uC6A9":"\uC800\uC808\uB85C"}),typeof x.note=="string"&&x.note&&e("span",{class:"field-hint",children:x.note})]}),e("label",{class:"mem-checkrow",children:[e("input",{type:"checkbox",checked:_,onChange:async v=>{let y=v.target.checked;f(I=>({...I,[x.id]:y})),await g({action:"toggle",id:x.id,on:y},y?"\uB300\uC0AC \uD655\uC778\uC5D0 \uC368\uC694.":"\uB300\uC0AC \uD655\uC778\uC5D0 \uC4F0\uC9C0 \uC54A\uC544\uC694."),f(I=>Object.fromEntries(Object.entries(I).filter(([M])=>M!==x.id)))}}),e("span",{children:"\uB300\uC0AC \uD655\uC778\uC5D0 \uC4F0\uAE30"})]})]}),e(Xe,{label:`${x.from}\uC758 \uBD80\uB974\uB294 \uB9D0 \uACE0\uCE58\uAE30`,onClick:()=>m(x.id)})]},x.id)})}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694."}),(i.blocked??[]).length>0&&e("details",{class:"mem-fold-inner",children:[e("summary",{children:["\uC9C0\uC6B4 \uBD80\uB974\uB294 \uB9D0 ",i.blocked.length,"\uAC1C (\uB2E4\uC2DC \uC800\uC808\uB85C \uB9CC\uB4E4\uC9C0 \uC54A\uC544\uC694)"]}),e("span",{class:"field-hint",children:"\uC9C0\uC6B4 \uB9D0\uC740 \uC800\uC7A5\uB41C \uB300\uC0AC\uC5D0 \uB2E4\uC2DC \uB098\uC640\uB3C4 \uC800\uC808\uB85C \uC62C\uB9AC\uC9C0 \uC54A\uC544\uC694. \uB418\uC0B4\uB9AC\uBA74 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB300\uC0AC\uC5D0 \uC788\uC73C\uBA74 \uB2E4\uC2DC \uC62C\uB77C\uC640\uC694."}),e("div",{class:"mem-rows",children:i.blocked.map(x=>e("div",{class:"mem-nrow",children:[e("span",{children:[e("b",{children:x.from})," \u2192 ",e("b",{children:x.to}),": ",x.term]}),e("button",{class:"btn small",onClick:()=>{g({action:"unblock",key:x.key},"\uB418\uC0B4\uB838\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC \uB54C \uB300\uC0AC\uC5D0 \uC788\uC73C\uBA74 \uB2E4\uC2DC \uC62C\uB77C\uC640\uC694.")},children:"\uB418\uC0B4\uB9AC\uAE30"})]},x.key))})]}),e("span",{class:"field-label",children:"\uBD80\uB974\uB294 \uB9D0 \uC9C1\uC811 \uB354\uD558\uAE30"}),e("form",{class:"mem-addr-form",onSubmit:async x=>{x.preventDefault(),await g({action:"add",entry:{...o}},"\uBD80\uB974\uB294 \uB9D0\uC744 \uB354\uD588\uC5B4\uC694.")&&r({from:"",to:"",term:"",note:""})},children:[e("input",{class:"input",list:"mem-addr-people",value:o.from,placeholder:"\uBD80\uB974\uB294 \uC0AC\uB78C","aria-label":"\uBD80\uB974\uB294 \uC0AC\uB78C",onInput:x=>r({...o,from:x.target.value})}),e("input",{class:"input",list:"mem-addr-people",value:o.to,placeholder:"\uBD88\uB9AC\uB294 \uC0AC\uB78C","aria-label":"\uBD88\uB9AC\uB294 \uC0AC\uB78C",onInput:x=>r({...o,to:x.target.value})}),e("input",{class:"input",value:o.term,placeholder:"\uBD80\uB974\uB294 \uB9D0 (\uC608: \uC0AC\uC11C\uB2D8)","aria-label":"\uBD80\uB974\uB294 \uB9D0",onInput:x=>r({...o,term:x.target.value})}),e("input",{class:"input",value:o.note,placeholder:"\uBA54\uBAA8 (\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694)","aria-label":"\uBA54\uBAA8",onInput:x=>r({...o,note:x.target.value})}),e("datalist",{id:"mem-addr-people",children:n.map(x=>e("option",{value:x},x))}),e("button",{class:"btn primary small",type:"submit",disabled:!o.from.trim()||!o.to.trim()||!o.term.trim(),children:[e(j,{name:"plus"}),"\uB354\uD558\uAE30"]})]})]}),i.learnFromEdits&&e(ee,{title:"\uC9C1\uC811 \uACE0\uCE5C \uAC83\uC5D0\uC11C \uBC30\uC6B4 \uC81C\uC548",count:`${k.length}\uAC74`,open:k.length>0||(i.applied??[]).length>0,hint:"\uC7A5\uBA74\uC744 \uACE0\uCE60 \uB54C \uB300\uC0AC\uB97C \uB9D0\uD55C \uC0AC\uB78C\uC774\uB098 \uB4E4\uC740 \uC0AC\uB78C\uC744 \uC9C1\uC811 \uACE0\uCE58\uBA74 \uB9CC\uB4E4\uC5B4\uC838\uC694. \uC124\uC815\uC758 \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C '\uC81C\uC548 \uC790\uB3D9 \uC801\uC6A9'\uC744 \uCF30\uC73C\uBA74 \uBC14\uB85C \uC801\uC6A9\uD558\uACE0 \uC5EC\uAE30\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC788\uACE0, \uAED0\uC73C\uBA74 \uB204\uB974\uAE30 \uC804\uAE4C\uC9C0 \uC544\uBB34\uAC83\uB3C4 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694. \uB118\uC5B4\uAC00\uAC70\uB098 \uB418\uB3CC\uB9B0 \uC81C\uC548\uC740 \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uC544\uC694.",children:[(i.applied??[]).map(x=>e("div",{class:"mem-nrow","data-applied":x.id,children:[e("span",{children:["\uC800\uC808\uB85C \uC801\uC6A9\uD568: ",x.text," ",e("small",{class:"field-hint",children:x.kind==="alias"?"\uB2E4\uB978 \uC774\uB984":"\uBD80\uB974\uB294 \uB9D0"})]}),e("button",{class:"btn small",onClick:()=>{a(()=>$.post(N(s,`/address/applied/${encodeURIComponent(x.id)}/undo`)),"\uC800\uC808\uB85C \uC801\uC6A9\uD55C \uAC83\uC744 \uB418\uB3CC\uB838\uC5B4\uC694.",["names","store"])},children:"\uB418\uB3CC\uB9AC\uAE30"})]},x.id)),k.length?k.map(x=>e("div",{class:"mem-nrow","data-sid":x.id,children:[e("span",{children:x.kind==="alias"?`${At(x.source??"","\uC740/\uB294")} ${x.target}\uC758 \uB2E4\uB978 \uC774\uB984\uC77C\uAE4C\uC694? (${x.count}\uACF3\uC5D0\uC11C \uC4F0\uC784)`:`${At(x.term??"","\uC740/\uB294")} ${mn(x.to??"","\uC744/\uB97C")} \uBD80\uB974\uB294 \uB9D0\uC77C\uAE4C\uC694? (${mn(x.from??"","\uC774/\uAC00")} \uD55C \uB9D0)`}),e("span",{class:"btn-row",children:[e("button",{class:"btn small primary",onClick:()=>{a(()=>$.post(N(s,`/address/suggestion/${encodeURIComponent(x.id)}`),{action:"accept"}),"\uC81C\uC548\uC744 \uBC1B\uC544\uB4E4\uC600\uC5B4\uC694.",["names","store"])},children:x.kind==="alias"?"\uAC19\uC740 \uC0AC\uB78C\uC73C\uB85C \uB354\uD558\uAE30":"\uB354\uD558\uAE30"}),e("button",{class:"btn small",onClick:()=>{a(()=>$.post(N(s,`/address/suggestion/${encodeURIComponent(x.id)}`),{action:"ignore"}),"\uC774 \uC81C\uC548\uC740 \uB118\uC5B4\uAC14\uC5B4\uC694.",["names"])},children:"\uB118\uC5B4\uAC00\uAE30"})]})]},x.id)):e("span",{class:"field-hint",children:"\uC81C\uC548\uC774 \uC5C6\uC5B4\uC694."})]}),h&&e(Yr,{entry:h,paired:!!u(h),known:n,onClose:()=>m(null)},h.id)]})}function Yr({entry:t,paired:n,known:a,onClose:s}){let{act:i,chatId:o}=J(),[r,l]=w({from:t.from,to:t.to,term:t.term,note:typeof t.note=="string"?t.note:""}),m=r.from!==t.from||r.to!==t.to||r.term!==t.term||r.note!==(typeof t.note=="string"?t.note:""),c=(d,u)=>i(()=>$.post(N(o,"/address"),{id:t.id,...d}),u,["names"]),f=async()=>{await te(n?"\uC6D0\uC5B4\uC640 \uBC88\uC5ED\uC744 \uB458 \uB2E4 \uC9C0\uC6B8\uAE4C\uC694?":"\uC774 \uBD80\uB974\uB294 \uB9D0\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{body:"\uC9C0\uC6B4 \uB9D0\uC740 \uC800\uC7A5\uB41C \uB300\uC0AC\uC5D0 \uB2E4\uC2DC \uB098\uC640\uB3C4 \uC800\uC808\uB85C \uC62C\uB9AC\uC9C0 \uC54A\uC544\uC694(\uC544\uB798 '\uC9C0\uC6B4 \uBD80\uB974\uB294 \uB9D0'\uC5D0\uC11C \uB418\uC0B4\uB9B4 \uC218 \uC788\uC5B4\uC694).",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await c({action:"delete"},"\uBD80\uB974\uB294 \uB9D0\uC744 \uC9C0\uC6E0\uC5B4\uC694.")&&s()};return e(Me,{title:"\uBD80\uB974\uB294 \uB9D0 \uACE0\uCE58\uAE30",onClose:s,dirty:m,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{f()},children:[e(j,{name:"trash"}),n?"\uB458 \uB2E4 \uC9C0\uC6B0\uAE30":"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!r.from.trim()||!r.to.trim()||!r.term.trim(),onClick:async()=>await c({action:"edit",entry:{id:t.id,...r}},"\uBD80\uB974\uB294 \uB9D0\uC744 \uACE0\uCCE4\uC5B4\uC694.")&&s(),children:"\uC800\uC7A5"})]}),children:[e("span",{class:"field-hint",children:"\uC800\uC808\uB85C \uC62C\uB77C\uC628 \uD56D\uBAA9\uC740 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB300\uC0AC\uC5D0 \uB9DE\uAC8C \uB2E4\uC2DC \uC138\uACE0, \uACE0\uCE58\uBA74 \uC9C1\uC811 \uB354\uD55C \uAC83\uC774 \uB3FC\uC694."}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBD80\uB974\uB294 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-addr-people-edit",value:r.from,onInput:d=>l({...r,from:d.target.value})})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBD88\uB9AC\uB294 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-addr-people-edit",value:r.to,onInput:d=>l({...r,to:d.target.value})})]}),e("datalist",{id:"mem-addr-people-edit",children:a.map(d=>e("option",{value:d},d))}),e(U,{label:"\uBD80\uB974\uB294 \uB9D0",value:r.term,onValue:d=>l({...r,term:d})}),e(U,{label:"\uBA54\uBAA8",value:r.note,onValue:d=>l({...r,note:d}),placeholder:"\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694"}),n&&e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:async()=>await c({action:"split"},"\uC6D0\uC5B4\uC640 \uBC88\uC5ED\uC744 \uB530\uB85C \uBCF4\uC774\uAC8C \uD588\uC5B4\uC694.")&&s(),children:"\uC6D0\uC5B4\uC640 \uBC88\uC5ED \uB530\uB85C \uBCF4\uAE30"})})]})}function gi(t,n,a){let s=new Set([...t?.cast??n?.cast??[],...t?.personas??n?.personas??[]]);for(let i of a?.cards??[])s.add(i.name);for(let i of t?.facts??[])i.about&&s.add(i.about);return[...s].filter(Boolean)}var bi=[["scene","\uC7A5\uBA74"],["quote","\uB300\uC0AC"],["chapter","\uCC55\uD130"],["arc","\uD070 \uD750\uB984"],["fact","\uC0AC\uC2E4"],["thread","\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uACFC \uB2EB\uD78C \uAE30\uB85D"]],Qr=new Set(["title","summary","text","why","time","place","weather","what","kept","detail","cause","need","about","who","toward","by","to","how","turns","keep","present"]),Xr=new Set(["events","quotes","loose","recollections","later","learned","latest","closed","evidence","clues"]),vs=200;function hi({world:t}){let{store:n,threads:a,info:s,ko:i,jump:o}=J(),r=Pe(),[l,m]=w(""),[c,f]=w(""),[d,u]=w("all"),[p,g]=w("all"),h=lt(()=>gi(n,s,t),[n,s,t]),k=y=>{let I=i(y);return I?`${y} ${I}`:y},x=y=>{if(y==null)return"";if(Array.isArray(y))return y.map(x).filter(Boolean).join(" ");if(typeof y!="object")return k(String(y));let I=[];for(let[M,S]of Object.entries(y))S!=null&&(Qr.has(M)?I.push(Array.isArray(S)?S.filter(F=>typeof F=="string").map(k).join(" "):typeof S=="string"?k(S):""):Xr.has(M)&&I.push(x(S)));return I.filter(Boolean).join(" ").replace(/\s+/g," ")},E=lt(()=>{let y=c.toLocaleLowerCase();if(!y||!n)return[];let I=[["\uC7A5\uBA74","scene",n.scenes],["\uB300\uC0AC","quote",Zr(n,i)],[b("\uCC55\uD130"),"chapter",n.chapters??[]],["\uD070 \uD750\uB984","arc",n.arcs??[]],["\uC0AC\uC2E4","fact",n.facts],["\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C","thread",a??[]]],M=[];for(let[S,F,K]of I)if(!(d!=="all"&&d!==F))for(let C of K){let H=F==="quote"?String(C.text??""):x(C);if(p!=="all"&&![C.who,C.toward,C.about,...C.present??[],...C.people??[]].filter(Boolean).map(String).some(ne=>ne.includes(p))&&!H.includes(p))continue;let de=H.toLocaleLowerCase().indexOf(y);if(de<0)continue;let _e=Math.max(0,de-45);M.push({label:S,kind:F,record:C,excerpt:`${_e?"\u2026":""}${H.slice(_e,de+y.length+110)}${H.length>de+y.length+110?"\u2026":""}`})}return M},[c,d,p,n,a,i]);if(!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let _=(y,I)=>{o(y==="scene"||y==="quote"?{tab:"scenes",scene:I.id}:y==="chapter"?{tab:"scenes",chapter:I.id}:y==="arc"?{tab:"scenes",arc:I.id}:y==="fact"?{tab:"facts",fact:I.id}:{tab:I.kind==="promise"?"promises":"ledger",thread:I.id})},v=(y,I)=>y==="thread"?I.status==="open"?St[I.kind]??"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C":"\uB2EB\uD78C \uAE30\uB85D":b(bi.find(([M])=>M===y)[1]);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uC7A5\uBA74, \uB300\uC0AC, \uCC55\uD130, \uD070 \uD750\uB984, \uC0AC\uC2E4, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uACFC \uB2EB\uD78C \uAE30\uB85D\uC5D0\uC11C \uC801\uC740 \uAE00\uC790\uB97C \uCC3E\uC544\uC694. \uC601\uC5B4\uB098 \uC911\uAD6D\uC5B4 \uAE30\uC5B5\uC740 \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC73C\uB85C\uB3C4 \uCC3E\uC544\uC694(\uBC88\uC5ED\uC774 \uC544\uC9C1 \uC5C6\uC73C\uBA74 \uC6D0\uBB38\uC73C\uB85C\uB9CC). \uACB0\uACFC\uB97C \uB204\uB974\uBA74 \uADF8 \uAE30\uB85D\uC73C\uB85C \uAC00\uC694.")}),e("form",{class:"mem-search",onSubmit:y=>{y.preventDefault(),f(l.trim())},children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uCC3E\uC744 \uB9D0"}),e("input",{class:"input",type:"search",value:l,placeholder:"\uC774\uB984, \uB300\uC0AC, \uC7A5\uC18C \uAC19\uC740 \uAC83",autocomplete:"off",enterkeyhint:"search",onInput:y=>m(y.target.value)})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn primary",type:"submit",disabled:!l.trim(),children:[e(j,{name:"search"}),"\uCC3E\uAE30"]}),e("button",{class:"btn",type:"button",disabled:!l&&!c,onClick:()=>{m(""),f("")},children:"\uC9C0\uC6B0\uAE30"})]}),e("div",{class:"mem-search-filters",children:[e(me,{label:"\uC885\uB958",value:d,options:[["all","\uBAA8\uB4E0 \uC885\uB958"],...bi.map(([y,I])=>[y,b(I)])],onChange:u}),e(me,{label:"\uC778\uBB3C",value:p,options:[["all","\uBAA8\uB4E0 \uC778\uBB3C"],...h.map(y=>[y,r(y)])],onChange:g})]})]}),e("p",{class:"field-hint",role:"status",children:c?`'${c}'${E.length?` \uCC3E\uC740 \uAC83 ${E.length.toLocaleString("ko-KR")}\uAC1C${E.length>vs?` (\uC55E\uC758 ${vs}\uAC1C\uB9CC \uBCF4\uC5EC\uC694. \uC885\uB958\uB098 \uC778\uBB3C\uB85C \uC881\uD600 \uBCF4\uC138\uC694)`:""}`:""}`:"\uCC3E\uC744 \uB9D0\uC744 \uC801\uACE0 '\uCC3E\uAE30'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."}),c&&!E.length&&e(Ze,{title:"\uB9DE\uB294 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694.",children:"\uB744\uC5B4\uC4F0\uAE30\uB97C \uBC14\uAFB8\uAC70\uB098 \uB354 \uC9E7\uC740 \uB9D0\uB85C \uCC3E\uC544\uBCF4\uC138\uC694."}),E.length>0&&e("div",{class:"mem-list",children:E.slice(0,vs).map(({kind:y,record:I,excerpt:M},S)=>e("button",{class:"mem-card mem-hit",onClick:()=>_(y,I),children:[e("span",{class:"mem-hit-head",children:[e(X,{tone:y==="thread"&&I.status!=="open"?void 0:y==="thread"?"warn":void 0,children:v(y,I)}),e("b",{class:"mem-title",children:r(String(I.title||I.about||I.id))})]}),e("span",{class:"mem-hit-text",children:M})]},`${y}:${I.id}:${S}`))})]})}function Zr(t,n){let a=[];for(let s of t.scenes)for(let i of s.events??[])for(let o of i.quotes??[]){let r=It(o),l=o.translation?null:n(o.text);a.push({id:s.id,title:`${s.id} ${r.who}`,text:l?`${r.text} (${l})`:r.text,people:[o.by,o.to].filter(m=>!!m)})}return a}function pn(t){return e("span",{class:`selbox${t.on?" on":""}`,"aria-hidden":"true"})}var ga=t=>(t??[]).join(`
`),Pt=(t,n)=>n?{id:n,title:t?.sceneTitles?.[n]??""}:null;function xi({children:t}){let{jump:n}=J();return e("div",{class:"mem-note",role:"status",children:[e("span",{children:t}),e("button",{class:"btn small",onClick:()=>n({tab:"settings"}),children:"\uC124\uC815\uC758 \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C \uCF1C\uAE30"})]})}var ec={about:"\uB300\uD558\uB294 \uBC95",heart:"\uC18D\uB9C8\uC74C\uACFC \uB2E4\uC9D0"},vi={ko:"\uD55C\uAD6D\uC5B4",en:"\uC601\uC5B4",zh:"\uC911\uAD6D\uC5B4"};function wi({world:t}){let{info:n,act:a,chatId:s}=J(),i=Pe(),[o,r]=w(null);if(!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});if(!t.notebook)return e(xi,{children:b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC778\uBB3C\uC758 \uC218\uCCA9\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694.")});let l=Object.entries(t.notes??{}),m=l.flatMap(([,g])=>g),c=o?m.find(g=>g.id===o)??null:null,f=n?.notebookJob??{state:"idle"},d=["repeat","copied","noEvidence","notAllowed","tooMany"].reduce((g,h)=>g+(f.stats?.[h]??0),0),u=(g,h)=>{a(()=>$.post(N(s,"/notebook/rebuild"),g),h,["info"])},p=t.notebookLanguage||"write";return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC778\uBB3C\uB9C8\uB2E4 \uB9C8\uC74C\uC5D0 \uB2F4\uC544 \uB454 \uAC83\uC744 \uADF8 \uC778\uBB3C \uC2DC\uC810\uC758 \uC9E7\uC740 \uBA54\uBAA8\uB85C \uC801\uC5B4 \uB46C\uC694. \uB9D0\uD22C\uB294 \uD749\uB0B4 \uB0B4\uC9C0 \uC54A\uACE0, \uB2F5\uC7A5\uC744 \uC4F0\uB294 \uBAA8\uB378\uC774 \uCE90\uB9AD\uD130\uC758 \uB9D0\uD22C\uB85C \uD480\uC5B4\uB0B4\uC694. '\uB300\uD558\uB294 \uBC95'\uC740 \uADF8 \uC778\uBB3C\uC774 \uC0C1\uB300\uB97C \uC5B4\uB5BB\uAC8C \uBCF4\uACE0 \uC5B4\uB5BB\uAC8C \uB300\uD558\uAE30\uB85C \uD588\uB294\uC9C0, '\uC18D\uB9C8\uC74C\uACFC \uB2E4\uC9D0'\uC740 \uB9C8\uC74C\uC5D0 \uAC78\uB9AC\uB294 \uAC83\uACFC \uD558\uAE30\uB85C \uC815\uD55C \uAC83\uC774\uC5D0\uC694. \uC0C1\uB300\uAC00 \uC5B4\uB5A4 \uC0AC\uB78C\uC778\uC9C0 \uAC19\uC740 \uC0AC\uC2E4\uC740 \uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC774 \uB9E1\uC544\uC694. \u22EE \uB97C \uB204\uB974\uBA74 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694.")}),e(ee,{title:"\uC218\uCCA9 \uC5B8\uC5B4",open:!1,hint:b("\uBA54\uBAA8\uB294 \uB9D0\uD22C \uC5C6\uB294 \uBA54\uBAA8\uCCB4\uB77C \uC5B4\uB290 \uC5B8\uC5B4\uB85C \uC801\uC5B4\uB3C4 \uB3FC\uC694. \uAE30\uC5B5\uC744 \uC601\uC5B4\uB85C \uC815\uB9AC\uD558\uB294 \uBC29\uC740 \uC601\uC5B4\uB85C \uB450\uBA74 \uB2F5\uC7A5\uC5D0 \uB123\uC744 \uB54C \uBC88\uC5ED\uC774 \uD544\uC694 \uC5C6\uACE0, \uC5EC\uAE30\uC5D0\uB294 \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC774 \uAC19\uC774 \uBCF4\uC5EC\uC694."),children:e(me,{label:"\uC0C8 \uBA54\uBAA8\uB97C \uC801\uC744 \uC5B8\uC5B4",value:p,options:[["write",`\uAE30\uC5B5 \uC815\uB9AC \uC5B8\uC5B4\uB97C \uB530\uB77C\uAC00\uC694${vi[t.notebookWriteLanguage??""]?` (\uC9C0\uAE08\uC740 ${vi[t.notebookWriteLanguage]})`:""}`],["character","\uC778\uBB3C\uC774 \uB9D0\uD558\uB294 \uC5B8\uC5B4 (\uD55C\uAD6D\uC5B4\uB97C \uAC19\uC774 \uC801\uB294 \uC778\uBB3C\uC740 \uD55C\uAD6D\uC5B4)"],["ko","\uD55C\uAD6D\uC5B4"],["en","\uC601\uC5B4"],["zh","\uC911\uAD6D\uC5B4 (\uAC04\uCCB4)"]],onChange:g=>{a(()=>$.post(N(s,"/notebook/language"),{language:g}),"\uC218\uCCA9 \uC5B8\uC5B4\uB97C \uBC14\uAFE8\uC5B4\uC694. \uC0C8\uB85C \uC801\uB294 \uBA54\uBAA8\uBD80\uD130 \uADF8 \uC5B8\uC5B4\uB85C \uC801\uC5B4\uC694.",["world"])},hint:"\uBC14\uAFB8\uBA74 \uC0C8\uB85C \uC801\uB294 \uBA54\uBAA8\uBD80\uD130 \uADF8 \uC5B8\uC5B4\uB85C \uC801\uC5B4\uC694. \uC9C0\uAE08 \uBA54\uBAA8\uAE4C\uC9C0 \uBC14\uAFB8\uB824\uBA74 \uC544\uB798 '\uBAA8\uB4E0 \uC7A5\uBA74 \uB2E4\uC2DC \uBC1B\uAE30'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."})}),e(ee,{title:"\uC218\uCCA9\uB9CC \uB2E4\uC2DC \uBC1B\uAE30",open:f.state==="running"||f.state==="error",hint:b("\uC774\uBBF8 \uC815\uB9AC\uB41C \uC7A5\uBA74\uC758 \uC6D0\uBB38\uC744 \uB2E4\uC2DC \uC77D\uACE0 \uC778\uBB3C\uC758 \uC218\uCCA9\uB9CC \uC801\uC5B4\uC694. \uC7A5\uBA74 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC774\uACE0, \uBA87 \uC7A5\uBA74\uC529 \uBB36\uC5B4 \uB4A4\uC5D0\uC11C \uCC98\uB9AC\uD574\uC11C \uADF8\uB3D9\uC548 \uCC44\uD305\uC744 \uACC4\uC18D\uD560 \uC218 \uC788\uC5B4\uC694."),children:[f.state==="running"&&e("p",{class:"mem-note",role:"status",children:["\uC218\uCCA9\uC744 \uBC1B\uB294 \uC911\uC774\uC5D0\uC694",f.stage?`: ${f.stage}`:"",b(". \uCC44\uD305\uC740 \uADF8\uB300\uB85C \uACC4\uC18D\uD574\uB3C4 \uB3FC\uC694.")]}),f.state==="done"&&e("span",{class:"field-hint",children:["\uC9C0\uB09C\uBC88\uC5D0\uB294 \uC7A5\uBA74 ",f.done??0,"\uAC1C\uB97C \uC77D\uACE0 \uBA54\uBAA8 ",f.kept??0,"\uAC1C\uB97C \uC801\uC5C8\uC5B4\uC694",d?`(\uACB9\uCE58\uAC70\uB098 \uADFC\uAC70\uAC00 \uC5C6\uB294 ${d}\uAC1C\uB294 \uBE90\uC5B4\uC694)`:"",".",f.total===0?" \uB2E4\uC2DC \uBC1B\uC744 \uC7A5\uBA74\uC774 \uC5C6\uC5C8\uC5B4\uC694.":""]}),f.state==="stopped"&&e("span",{class:"field-hint",children:["\uBA48\uCDC4\uC5B4\uC694. \uC7A5\uBA74 ",f.done??0,"/",f.total??0,"\uAC1C\uAE4C\uC9C0 \uC77D\uACE0 \uBA54\uBAA8 ",f.kept??0,"\uAC1C\uB97C \uC801\uC5C8\uC5B4\uC694. \uB098\uBA38\uC9C0 \uC7A5\uBA74\uC758 \uBA54\uBAA8\uB294 \uADF8\uB300\uB85C\uC608\uC694."]}),f.state==="error"&&e("p",{class:"mem-note warn",role:"alert",children:["\uC218\uCCA9 \uBC1B\uAE30\uAC00 \uBA48\uCDC4\uC5B4\uC694. ",f.error??"",f.done?` (\uC7A5\uBA74 ${f.done}/${f.total??0}\uAC1C\uAE4C\uC9C0 \uC800\uC7A5\uD588\uC5B4\uC694)`:""]}),f.state==="running"?e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:()=>u({stop:!0},"\uC218\uCCA9 \uBC1B\uAE30\uB97C \uBA48\uCD94\uB294 \uC911\uC774\uC5D0\uC694."),children:[e(j,{name:"stop"}),"\uBA48\uCD94\uAE30"]})}):e(z,{children:[e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>u({all:!1},b("\uC218\uCCA9 \uBC1B\uAE30\uB97C \uC2DC\uC791\uD588\uC5B4\uC694. \uCC44\uD305\uC740 \uACC4\uC18D\uD574\uB3C4 \uB3FC\uC694.")),children:"\uBE48 \uC7A5\uBA74\uACFC \uC0C1\uD669 \uC5C6\uB294 \uBA54\uBAA8\uB9CC \uBC1B\uAE30"}),e("button",{class:"btn small",onClick:async()=>{await te("\uBAA8\uB4E0 \uC7A5\uBA74\uC758 \uC218\uCCA9\uC744 \uB2E4\uC2DC \uBC1B\uC744\uAE4C\uC694?",{body:"\uC9C0\uAE08 \uBA54\uBAA8\uB97C \uC7A5\uBA74\uC5D0\uC11C \uC0C8\uB85C \uC801\uC740 \uAC83\uC73C\uB85C \uBC14\uAFD4\uC694. \uC911\uC694 \uD45C\uC2DC, \uC9C1\uC811 \uACE0\uCE5C \uBA54\uBAA8, \uC9C0\uC6B4 \uBA54\uBAA8\uB294 \uADF8\uB300\uB85C \uC9C0\uCF1C\uC838\uC694. \uC815\uB9AC \uBAA8\uB378\uC744 \uC368\uC694.",ok:"\uB2E4\uC2DC \uBC1B\uAE30"})&&u({all:!0},b("\uC218\uCCA9 \uBC1B\uAE30\uB97C \uC2DC\uC791\uD588\uC5B4\uC694. \uCC44\uD305\uC740 \uACC4\uC18D\uD574\uB3C4 \uB3FC\uC694."))},children:"\uBAA8\uB4E0 \uC7A5\uBA74 \uB2E4\uC2DC \uBC1B\uAE30"})]}),e("span",{class:"field-hint",children:"'\uBE48 \uC7A5\uBA74\uACFC \uC0C1\uD669 \uC5C6\uB294 \uBA54\uBAA8\uB9CC \uBC1B\uAE30'\uB294 \uBA54\uBAA8\uAC00 \uC5C6\uB294 \uC7A5\uBA74\uACFC, \uC0C1\uD669 \uC904\uC774 \uC0DD\uAE30\uAE30 \uC804\uC5D0 \uC801\uD78C \uBA54\uBAA8\uAC00 \uC788\uB294 \uC7A5\uBA74\uB9CC \uC77D\uC5B4\uC694."})]})]}),e("p",{class:"field-hint",children:b("\uBA54\uBAA8\uB9C8\uB2E4 \uC0C1\uD669(\uADF8\uB54C \uBB34\uC2A8 \uC77C\uC774 \uC788\uC5C8\uB294\uC9C0)\uC774 \uAC19\uC774 \uC801\uD600 \uB2F5\uC7A5\uC5D0\uB3C4 \uAC19\uC774 \uB4E4\uC5B4\uAC00\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uB294 \uC778\uBB3C\uC758 \uAC83\uB9CC \uB4E4\uC5B4\uAC00\uC694. \uC778\uBB3C\uB9C8\uB2E4 \uD575\uC2EC \uC14B(\uC911\uC694 \uD45C\uC2DC \uBA3C\uC800, \uADF8\uB2E4\uC74C \uCD5C\uADFC \uAC83)\uC740 \uB298 \uB4E4\uC5B4\uAC00\uACE0, \uC9C0\uAE08 \uB300\uD654\uC640 \uB73B\uC774 \uAC00\uAE4C\uC6B4 \uAC83 \uC14B\uAE4C\uC9C0 \uB354 \uB4E4\uC5B4\uAC00\uC694(\uC784\uBCA0\uB529\uC774 \uC5C6\uC73C\uBA74 \uB0B1\uB9D0\uB85C \uCC3E\uC544\uC694). \uB2E4\uB978 \uC778\uBB3C\uC740 \uC774 \uC218\uCCA9\uC744 \uBAA8\uB974\uB294 \uAC83\uC73C\uB85C \uB2E4\uB904\uC694. \uB0B4 \uCE90\uB9AD\uD130(\uD398\uB974\uC18C\uB098)\uC758 \uC218\uCCA9\uC740 \uB9CC\uB4E4\uC9C0 \uC54A\uC544\uC694.")}),l.length?l.map(([g,h])=>e(ee,{title:`${i(g)}\uC758 \uC218\uCCA9`,count:h.some(k=>k.star)?`${h.length}\uAC1C, \uC911\uC694 ${h.filter(k=>k.star).length}`:h.length,open:l.length===1,children:e("div",{class:"mem-rows",children:h.map(k=>e("div",{class:"mem-sub-card mem-nbnote","data-note":k.id,children:[e("div",{class:"mem-nbnote-main",children:[e("span",{class:"mem-tags",children:[e(X,{tone:k.kind==="heart"?"ink":void 0,children:ec[k.kind??""]??k.kind}),k.star&&e(X,{tone:"ok",children:"\uC911\uC694"}),typeof k.about=="string"&&k.about&&e(X,{children:[i(k.about),"\uC5D0 \uB300\uD574"]}),k.edited&&e(X,{children:"\uC9C1\uC811 \uACE0\uCE68"})]}),k.when&&e("span",{class:"field-hint",children:i(k.when)}),e("span",{class:"mem-nbnote-text",children:k.text}),e(We,{text:k.text}),k.sceneId&&e(He,{scene:Pt(t,k.sceneId)})]}),e(Xe,{label:`${g}\uC758 \uBA54\uBAA8 \uACE0\uCE58\uAE30`,onClick:()=>r(k.id)})]},k.id))})},g)):e(Ze,{title:"\uC544\uC9C1 \uC218\uCCA9\uC774 \uC5C6\uC5B4\uC694.",children:"\uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694. \uC774\uBBF8 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC740 \uC704\uC758 '\uC218\uCCA9\uB9CC \uB2E4\uC2DC \uBC1B\uAE30'\uB85C \uBC1B\uC744 \uC218 \uC788\uC5B4\uC694."}),c&&e(tc,{note:c,onClose:()=>r(null)},c.id)]})}function tc({note:t,onClose:n}){let{act:a,chatId:s,ko:i}=J(),[o,r]=w(t.text),[l,m]=w(t.when??""),[c,f]=w({}),d=o!==t.text||l!==(t.when??"")||Object.keys(c).length>0,u=(h,k)=>a(()=>$.post(N(s,"/notebook"),{id:t.id,...h}),k,["world"]),p=async()=>{await a(async()=>$.post(N(s,"/notebook"),{action:"edit",id:t.id,...await aa(s,i,c,{text:o,when:l})}),"\uBA54\uBAA8\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.",["world"])&&n()},g=async()=>{await te("\uC774 \uBA54\uBAA8\uB97C \uC9C0\uC6B8\uAE4C\uC694?",{body:"\uC9C0\uC6B4 \uBA54\uBAA8\uB294 \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uB3C4 \uB2E4\uC2DC \uC801\uC9C0 \uC54A\uC544\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await u({action:"delete"},"\uBA54\uBAA8\uB97C \uC9C0\uC6E0\uC5B4\uC694.")&&n()};return e(Me,{title:e(z,{children:["\uBA54\uBAA8 \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.who})]}),onClose:n,dirty:d,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{g()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!o.trim(),onClick:()=>{p()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:e("button",{class:`chip${t.star?" on":""}`,"aria-pressed":!!t.star,onClick:()=>{u({action:t.star?"unstar":"star"},t.star?"\uC911\uC694 \uD45C\uC2DC\uB97C \uBE90\uC5B4\uC694.":"\uC911\uC694\uB85C \uD45C\uC2DC\uD588\uC5B4\uC694. \uC774 \uC778\uBB3C\uC774 \uC7A5\uBA74\uC5D0 \uC788\uC73C\uBA74 \uB298 \uBA3C\uC800 \uB4E4\uC5B4\uAC00\uC694.")},children:[e(j,{name:"pin"}),"\uC911\uC694"]})}),e(U,{label:"\uC0C1\uD669",value:l,onValue:m,placeholder:"\uADF8\uB54C \uBB34\uC2A8 \uC77C\uC774 \uC788\uC5C8\uB294\uC9C0",hint:"\uBE44\uC5B4 \uC788\uC73C\uBA74 '\uC218\uCCA9\uB9CC \uB2E4\uC2DC \uBC1B\uAE30'\uB85C \uCC44\uC6CC\uC838\uC694."}),e(dn,{src:t.when,fixes:c,onFixes:f}),e(U,{label:"\uBA54\uBAA8",value:o,onValue:r,long:!0,rows:4,hint:"\uACE0\uCE5C \uBA54\uBAA8\uB294 \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uB3C4 \uADF8\uB300\uB85C \uC9C0\uCF1C\uC838\uC694."}),e(dn,{src:t.text,fixes:c,onFixes:f})]})}function Ci({world:t}){let{convo:n,lean:a}=J(),[s,i]=w(null);if(!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let o=t.trackers??null,r=!t.characterState&&!t.places&&!t.keepsakes&&!o,l=t.cards??[],m=t.placeList??[],c=t.keepList??[],f=s?.kind==="state"?l.find(p=>p.name===s.name)??null:null,d=s?.kind==="place"?m.find(p=>p.id===s.id)??null:null,u=s?.kind==="keep"?c.find(p=>p.id===s.id)??null:null;return e(z,{children:[e("p",{class:"field-hint mem-lead",children:a?"\uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC740 \uBAA8\uB378 \uD638\uCD9C\uC5D0\uC11C \uAC19\uC774 \uC77D\uC5B4 \uB454 \uC7A5\uC18C\uC758 \uBAA8\uC2B5\uC774\uC5D0\uC694. \uCF20 \uB4A4\uC5D0 \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC9C0\uACE0, \uC6D0\uBB38\uC5D0 \uBCF4\uC778 \uAC83\uB9CC \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uC7A0\uACA8\uC11C \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694.":n?"\uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC740 \uBAA8\uB378 \uD638\uCD9C\uC5D0\uC11C \uAC19\uC774 \uC77D\uC5B4 \uB454 \uC18C\uC911\uD55C \uBB3C\uAC74\uACFC, \uB0A0\uC9DC\uB97C \uC138\uB294 \uD2B8\uB798\uCEE4\uC608\uC694. \uCF20 \uB4A4\uC5D0 \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC9C0\uACE0, \uC6D0\uBB38\uC5D0 \uBCF4\uC778 \uAC83\uB9CC \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uC7A0\uACA8\uC11C \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694. \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC\uC640 \uC7A5\uC18C \uAE30\uC5B5\uC740 \uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uC4F0\uC9C0 \uC54A\uC544\uC694.":"\uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC740 \uBAA8\uB378 \uD638\uCD9C\uC5D0\uC11C \uAC19\uC774 \uC77D\uC5B4 \uB454 \uC778\uBB3C\uC758 \uD604\uC7AC \uC0C1\uD0DC, \uC7A5\uC18C\uC758 \uBAA8\uC2B5, \uC18C\uC911\uD55C \uBB3C\uAC74\uC774\uC5D0\uC694. \uCF20 \uB4A4\uC5D0 \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC9C0\uACE0, \uC6D0\uBB38\uC5D0 \uBCF4\uC778 \uAC83\uB9CC \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uC7A0\uACA8\uC11C \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694."}),r&&e(xi,{children:a?b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC7A5\uC18C \uAE30\uC5B5\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694."):n?b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC18C\uC911\uD55C \uBB3C\uAC74, \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4\uAC00 \uBAA8\uB450 \uAEBC\uC838 \uC788\uC5B4\uC694."):b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC, \uC7A5\uC18C \uAE30\uC5B5, \uC18C\uC911\uD55C \uBB3C\uAC74, \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4\uAC00 \uBAA8\uB450 \uAEBC\uC838 \uC788\uC5B4\uC694.")}),t.characterState&&e(nc,{world:t,cards:l,onEdit:p=>i({kind:"state",name:p})}),t.places&&e(ic,{world:t,places:m,onEdit:p=>i({kind:"place",id:p})}),t.keepsakes&&e(rc,{world:t,keeps:c,onEdit:p=>i({kind:"keep",id:p})}),o&&e(dc,{world:t,trackers:o,onEdit:p=>i({kind:"tracker",id:p})}),f&&e(ac,{card:f,onClose:()=>i(null)},f.name),d&&e(lc,{place:d,others:m.filter(p=>p.id!==d.id),onClose:()=>i(null)},d.id),u&&e(cc,{keep:u,others:c.filter(p=>p.id!==u.id),onClose:()=>i(null)},u.id),s?.kind==="tracker"&&o&&e(fc,{item:s.id?o.items.find(p=>p.id===s.id)??null:null,people:o.people??[],onClose:()=>i(null)},s.id??"new")]})}function ys({label:t,placeholder:n,extra:a,onAdd:s}){let[i,o]=w(""),[r,l]=w("");return e("form",{class:"inline-add mem-add",onSubmit:async m=>{m.preventDefault(),i.trim()&&await s(i.trim(),r.trim())&&(o(""),l(""))},children:[e("input",{class:"input",value:i,placeholder:n,"aria-label":t,onInput:m=>o(m.target.value)}),a&&e("input",{class:"input",value:r,placeholder:a.placeholder,"aria-label":a.placeholder,onInput:m=>l(m.target.value)}),e("button",{class:"btn small primary",type:"submit",disabled:!i.trim(),children:[e(j,{name:"plus"}),"\uB354\uD558\uAE30"]})]})}function bt({label:t,value:n,locked:a}){let s=Pe(),i=(Array.isArray(n)?n:n?[n]:[]).filter(Boolean);return i.length?e("div",{children:[e("dt",{children:t}),e("dd",{children:[i.map(o=>s(o)).join(", "),a&&e("small",{class:"field-hint mem-locked",children:"\uC9C1\uC811 \uACE0\uCE68"})]})]}):null}var fa=[["location","\uC788\uB294 \uACF3","text"],["outfit","\uC637\uCC28\uB9BC","text"],["injuries","\uB2E4\uCE5C \uACF3","list"],["carrying","\uAC00\uC9C4 \uAC83","list"],["mood","\uAE30\uBD84","text"],["other","\uADF8 \uBC16","text"]];function nc({world:t,cards:n,onEdit:a}){let{act:s,chatId:i}=J(),o=Pe();return e(ee,{title:"\uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC",count:`${n.length}\uBA85`,hint:b("\uC7A5\uBA74\uC5D0\uC11C \uC0C1\uD0DC\uAC00 \uBC14\uB010 \uC778\uBB3C\uB9CC \uC774\uC5B4\uC11C \uAE30\uB85D\uD574\uC694(\uB098\uC740 \uACF3, \uB0B4\uB824\uB193\uC740 \uBB3C\uAC74\uC740 \uBE60\uC838\uC694). \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC758 \uC0C1\uD0DC\uB9CC \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."),children:[n.length?e("div",{class:"mem-rows",children:n.map(r=>e("div",{class:"mem-sub-card mem-wcard","data-card":r.name,children:[e("div",{class:"mem-wcard-main",children:[e("b",{class:"mem-title",children:o(r.name)}),e("dl",{class:"mem-rows mem-person-rows",children:fa.map(([l,m])=>e(bt,{label:m,value:r[l],locked:r.sources?.[l]==="user"},l))}),r.asOf?.scene?e(He,{scene:Pt(t,r.asOf.scene),label:"\uAE30\uC900 \uC7A5\uBA74"}):e("span",{class:"field-hint",children:"\uC800\uC808\uB85C \uC801\uD78C \uAC83\uC774 \uC5C6\uC5B4\uC694(\uC9C1\uC811 \uC801\uC740 \uCE74\uB4DC)."}),(r.asOf?.scene||(r.evidence??[]).length>0)&&e("span",{class:"field-hint",children:[r.asOf?.scene?b`${r.asOf.number??""}번 메시지까지`:"",(r.evidence??[]).length>0?` \uADFC\uAC70 ${r.evidence.map(l=>`#${l.number}.${l.sentence}`).join(" ")}`:""]})]}),e(Xe,{label:`${r.name} \uC0C1\uD0DC \uACE0\uCE58\uAE30`,onClick:()=>a(r.name)})]},r.name))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694."}),e("span",{class:"field-label",children:"\uC778\uBB3C \uCE74\uB4DC \uC9C1\uC811 \uB354\uD558\uAE30"}),e(ys,{label:"\uC778\uBB3C \uC774\uB984",placeholder:"\uC778\uBB3C \uC774\uB984",onAdd:r=>s(()=>$.post(N(i,"/state"),{action:"add",name:r}),"\uC778\uBB3C \uCE74\uB4DC\uB97C \uB354\uD588\uC5B4\uC694.",["world"])})]})}function ks({onUnlock:t}){return e("span",{class:"mem-unlock",children:[e("small",{class:"field-hint",children:"\uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC774\uC5D0\uC694."}),e("button",{class:"btn small",onClick:t,children:"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB9AC\uAE30"})]})}function ac({card:t,onClose:n}){let{act:a,chatId:s}=J(),i=Object.fromEntries(fa.map(([d,,u])=>[d,u==="list"?ga(t[d]):String(t[d]??"")])),[o,r]=w(i),l=fa.filter(([d])=>o[d]!==i[d]),m=d=>$.post(N(s,"/state"),{name:t.name,...d}),c=async()=>{await a(async()=>{for(let[u]of l)await m({action:"set",field:u,value:o[u]})},"\uACE0\uCE5C \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uC774 \uD56D\uBAA9\uC740 \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694.",["world"])&&n()},f=async()=>{await te(`${t.name} \uCE74\uB4DC\uC758 \uC9C1\uC811 \uACE0\uCE68\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC774 \uBAA8\uB450 \uD480\uB9AC\uACE0, \uC7A5\uBA74\uC5D0\uC11C \uC800\uC808\uB85C \uC801\uC740 \uAC83\uB9CC \uB0A8\uC544\uC694. \uC9C1\uC811 \uB354\uD55C \uCE74\uB4DC\uB294 \uC0AC\uB77C\uC838\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await a(()=>m({action:"reset"}),"\uCE74\uB4DC\uC758 \uC9C1\uC811 \uACE0\uCE68\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["world"])&&n()};return e(Me,{title:e(z,{children:["\uC0C1\uD0DC \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.name})]}),onClose:n,dirty:l.length>0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{f()},children:[e(j,{name:"trash"}),"\uC9C1\uC811 \uACE0\uCE68 \uBAA8\uB450 \uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!l.length,onClick:()=>{c()},children:"\uC800\uC7A5"})]}),children:fa.map(([d,u,p])=>e("div",{class:"mem-wfield",children:[e(U,{label:u,value:o[d]??"",onValue:g=>r({...o,[d]:g}),long:p==="list",rows:2,placeholder:p==="list"?"\uD55C \uC904\uC5D0 \uD558\uB098\uC529":"\uC5C6\uC74C"}),e(We,{text:p==="list"?null:t[d]}),t.sources?.[d]==="user"&&e(ks,{onUnlock:()=>{a(()=>m({action:"unlock",field:d}),"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]).then(g=>g&&n())}})]},d))})}var sc={spot:"\uADF8 \uC548\uC758 \uC790\uB9AC",same:"\uC774\uB984\uB9CC \uB2E4\uB978 \uAC19\uC740 \uACF3",pass:"\uC5EC\uB7EC \uACF3\uC744 \uC9C0\uB098\uAC04 \uC774\uB984 \xB7 \uD655\uC778\uD574 \uBD10\uC694",room:"\uC548\uC758 \uB2E4\uB978 \uBC29\uC77C \uC218\uB3C4 \xB7 \uD655\uC778\uD574 \uBD10\uC694",ai:"AI\uAC00 \uAC19\uC740 \uACF3\uC73C\uB85C \uBD04"},yi=new Map;function oc({count:t}){let{act:n,chatId:a,busy:s,log:i}=J(),[o,r]=w(()=>yi.get(a)??{found:null,keep:[],picked:[],merged:null}),l=_=>{yi.set(a,_),r(_)},{found:m,keep:c,picked:f,merged:d}=o,u=async _=>{if(_==="ai"&&!await te("AI\uB85C \uAC19\uC740 \uACF3\uC744 \uCC3E\uC744\uAE4C\uC694?",{body:`\uC774 \uBC29\uC758 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694 (\uC7A5\uC18C ${t}\uACF3). \uCC3E\uAE30\uB9CC \uD558\uACE0, \uD569\uCE58\uB294 \uAC83\uC740 \uACE0\uB978 \uB4A4\uC5D0 \uD574\uC694.`,ok:"\uCC3E\uAE30"}))return;let v={data:null},y=await n(async()=>{v.data=await $.post(ie(a,"/places/groups"),{by:_})},void 0,[]),I=v.data;!y||!I||l({found:I,keep:I.groups.map(M=>M.into),picked:I.groups.map(M=>M.members.filter(S=>S.id!==M.into&&!S.unsure).map(S=>S.id)),merged:null})},p=m?m.groups.map((_,v)=>({into:c[v],from:_.members.map(y=>y.id).filter(y=>y!==c[v]&&f[v]?.includes(y))})).filter(_=>_.from.length>0):[],g=p.reduce((_,v)=>_+v.from.length,0),h=(_,v)=>l({...o,picked:f.map((y,I)=>I!==_?y:y.includes(v)?y.filter(M=>M!==v):[...y,v])}),k=(_,v)=>l({...o,keep:c.map((y,I)=>I===_?v:y),picked:f.map((y,I)=>I!==_?y:[...y.filter(M=>M!==v),...c[_]&&c[_]!==v?[c[_]]:[]])}),x=async()=>{if(!g||!await te(`\uC7A5\uC18C ${g}\uACF3\uC744 ${p.length}\uACF3\uC5D0 \uD569\uCE60\uAE4C\uC694?`,{body:"\uD569\uCCD0\uC9C0\uB294 \uC7A5\uC18C\uC758 \uC774\uB984\uC740 \uB0A8\uB294 \uC7A5\uC18C\uC758 '\uB2E4\uB978 \uC774\uB984'\uC774 \uB418\uACE0, \uADF8 \uC774\uB984\uC73C\uB85C \uC801\uD78C \uC7A5\uBA74\uB3C4 \uB0A8\uB294 \uC7A5\uC18C\uB85C \uBAA8\uC5EC\uC694. \uB2E4\uB978 \uC774\uB984\uC5D0\uC11C \uC9C0\uC6B0\uBA74 \uB2E4\uC2DC \uB5A8\uC5B4\uC838\uC694.",ok:"\uD569\uCE58\uAE30"}))return;let _={data:null};if(!await n(async()=>{_.data=await $.post(ie(a,"/places/merge"),{groups:p})},"\uC7A5\uC18C\uB97C \uD569\uCCE4\uC5B4\uC694.",["world"]))return;let y=_.data?.merged??null;l({found:null,keep:[],picked:[],merged:y}),y&&i(`\uC7A5\uC18C ${y.from}\uACF3\uC744 ${y.to}\uACF3\uC73C\uB85C \uD569\uCE68`)},E=async()=>{let _=await n(()=>$.post(ie(a,"/places/undo")),"\uD569\uCE58\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]);l({...o,merged:null}),_&&d&&i(`\uC7A5\uC18C \uD569\uCE58\uAE30\uB97C \uB418\uB3CC\uB9BC (${d.to}\uACF3 \u2192 ${d.from}\uACF3)`)};return e("div",{class:"mem-same",children:[e("span",{class:"field-label",children:"\uAC19\uC740 \uACF3 \uCC3E\uAE30"}),e("span",{class:"field-hint",children:"\uC774\uB984\uC774 \uB2EC\uB77C \uC5EC\uB7EC \uC7A5\uC73C\uB85C \uB098\uB25C \uAC19\uC740 \uACF3\uC744 \uCC3E\uC544\uC694. \uCC3E\uAE30\uB9CC \uD558\uACE0, \uACE0\uB978 \uAC83\uB9CC \uD569\uCCD0\uC694."}),e("div",{class:"mem-fill-pair",children:[e("button",{class:"btn small",disabled:s||t<2,onClick:()=>{u("rules")},children:[e(j,{name:"wand"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"\uADDC\uCE59\uC73C\uB85C"}),e("span",{children:"\uAC19\uC740 \uACF3 \uCC3E\uAE30(\uBB34\uB8CC)"})]})]}),e("button",{class:"btn small",disabled:s||t<2,onClick:()=>{u("ai")},children:[e(j,{name:"sparkles"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"AI\uB85C"}),e("span",{children:"\uAC19\uC740 \uACF3 \uCC3E\uAE30(\uC720\uB8CC)"})]})]})]}),d&&e("div",{class:"mem-note mem-same-done",children:[e("span",{children:["\uC7A5\uC18C ",d.from,"\uACF3\uC744 ",d.to,"\uACF3\uC73C\uB85C \uD569\uCCE4\uC5B4\uC694. \uC0C8 \uC7A5\uBA74\uC744 \uC815\uB9AC\uD558\uAC70\uB098 \uC7A5\uC18C\uB97C \uACE0\uCE58\uAE30 \uC804\uAE4C\uC9C0\uB294 \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694."]}),e("button",{class:"btn small ghost",disabled:s,onClick:()=>{E()},children:"\uB418\uB3CC\uB9AC\uAE30"})]}),m&&e("div",{class:"mem-same-found",children:[e("div",{class:"mem-same-head",children:[e("b",{children:[m.by==="ai"?"AI\uAC00":"\uADDC\uCE59\uC73C\uB85C"," \uCC3E\uC740 \uBB36\uC74C ",m.groups.length,"\uAC1C"]}),e("button",{class:"btn small ghost",onClick:()=>l({...o,found:null,keep:[],picked:[]}),children:"\uB2EB\uAE30"})]}),!m.groups.length&&e("span",{class:"field-hint",children:m.by==="ai"?"\uAC19\uC740 \uACF3\uC73C\uB85C \uBCF4\uC774\uB294 \uC7A5\uC18C\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.":"\uAC19\uC740 \uACF3\uC73C\uB85C \uBCF4\uC774\uB294 \uC7A5\uC18C\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC774\uB984\uC774 \uB9CE\uC774 \uB2E4\uB974\uBA74 AI\uB85C \uCC3E\uC544\uBCFC \uC218 \uC788\uC5B4\uC694."}),m.groups.map((_,v)=>e("div",{class:"mem-sub-card mem-same-group","data-group":v,children:[e(me,{label:"\uB0A8\uAE38 \uC774\uB984",value:c[v]??_.into,options:_.members.map(y=>[y.id,`${y.name} (\uC7A5\uBA74 ${y.scenes}\uAC1C)`]),onChange:y=>k(v,y)}),_.members.filter(y=>y.id!==(c[v]??_.into)).map(y=>{let I=f[v]?.includes(y.id)??!1;return e("button",{class:"mem-same-row",role:"checkbox","aria-checked":I,"aria-label":`${y.name} \uD569\uCE58\uAE30`,onClick:()=>h(v,y.id),children:[e(pn,{on:I}),e("span",{class:"mem-same-name",children:[e("span",{children:y.name}),e("small",{children:["\uC7A5\uBA74 ",y.scenes,"\uAC1C",y.why?` \xB7 ${sc[y.why]}`:""]})]})]},y.id)})]},`${_.into}-${v}`)),m.groups.length>0&&e("div",{class:"mem-same-foot",children:[e("span",{class:"field-hint",children:g?`\uACE0\uB978 \uC7A5\uC18C ${g}\uACF3\uC744 ${p.length}\uACF3\uC5D0 \uD569\uCCD0\uC694.`:"\uD569\uCE60 \uC7A5\uC18C\uB97C \uACE8\uB77C \uC8FC\uC138\uC694."}),e("button",{class:"btn primary small",disabled:s||!g,onClick:()=>{x()},children:"\uACE0\uB978 \uBB36\uC74C \uD569\uCE58\uAE30"})]})]})]})}function ic({world:t,places:n,onEdit:a}){let{act:s,chatId:i}=J(),o=Pe();return e(ee,{title:"\uC7A5\uC18C",count:`${n.length}\uACF3`,hint:b("'\uC544\uB378\uC758 \uC9D1\uBB34\uC2E4'\uACFC '\uC9D1\uBB34\uC2E4'\uCC98\uB7FC \uAC19\uC740 \uACF3\uC758 \uB2E4\uB978 \uC774\uB984\uC740 \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694. '\uAC19\uC740 \uACF3 \uCC3E\uAE30'\uB85C \uBB36\uC74C\uC744 \uCC3E\uC544 \uACE8\uB77C\uC11C \uD569\uCE58\uAC70\uB098, \uD55C \uC7A5\uC18C\uC758 '\uB2E4\uB978 \uC774\uB984'\uC5D0 \uC801\uC5B4\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC758 \uC7A5\uC18C\uB9CC \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."),children:[e(oc,{count:n.length}),n.length?e("div",{class:"mem-rows",children:n.map(r=>e(na,{id:`${i}|place|${r.id}`,class:"mem-wfold",attrs:{"data-place":r.id},title:e("b",{class:"mem-title",children:o(r.name)}),count:(r.scenes??[]).length.toLocaleString("ko-KR"),countLabel:`\uC7A5\uBA74 ${(r.scenes??[]).length.toLocaleString("ko-KR")}\uAC1C`,children:e("div",{class:"mem-wcard mem-wfold-body",children:[e("div",{class:"mem-wcard-main",children:[e("dl",{class:"mem-rows mem-person-rows",children:[e(bt,{label:"\uBAA8\uC2B5",value:r.description,locked:r.sources?.description==="user"}),e(bt,{label:"\uBC30\uCE58",value:r.layout,locked:r.sources?.layout==="user"}),e(bt,{label:"\uD2B9\uC9D5",value:r.features,locked:r.sources?.features==="user"}),e(bt,{label:"\uB2E4\uB978 \uC774\uB984",value:r.aliases})]}),e("span",{class:"field-hint",children:(r.scenes??[]).length?`\uC7A5\uBA74 ${r.scenes.length}\uAC1C\uC5D0 \uB098\uC654\uC5B4\uC694.`:"\uC7A5\uBA74\uC5D0 \uC774\uC5B4\uC9C0\uC9C0 \uC54A\uC740 \uC7A5\uC18C\uC608\uC694."}),(r.scenes??[]).length>0&&e("span",{class:"mem-links",children:[e(He,{scene:Pt(t,r.firstSeen?.scene),label:"\uCC98\uC74C"}),r.lastSeen?.scene&&r.lastSeen.scene!==r.firstSeen?.scene&&e(He,{scene:Pt(t,r.lastSeen.scene),label:"\uB9C8\uC9C0\uB9C9"})]})]}),e(Xe,{label:`${r.name} \uC7A5\uC18C \uACE0\uCE58\uAE30`,onClick:()=>a(r.id)})]})},r.id))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694."}),e("span",{class:"field-label",children:"\uC7A5\uC18C \uC9C1\uC811 \uB354\uD558\uAE30"}),e(ys,{label:"\uC7A5\uC18C \uC774\uB984",placeholder:"\uC7A5\uC18C \uC774\uB984",onAdd:r=>s(()=>$.post(N(i,"/places"),{action:"add",name:r}),"\uC7A5\uC18C\uB97C \uB354\uD588\uC5B4\uC694.",["world"])})]})}function _i({what:t,others:n,onMerge:a}){let[s,i]=w("");return n.length?e("div",{class:"mem-merge",children:[e(me,{label:`\uB2E4\uB978 ${t}\uC5D0 \uD569\uCE58\uAE30`,value:s,options:[["","\uACE0\uB974\uAE30"],...n.map(o=>[o.id,o.name])],onChange:i,hint:"\uD569\uCE5C \uCABD \uC774\uB984\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB0A8\uC544\uC694."}),e("button",{class:"btn small",disabled:!s,onClick:()=>a(s),children:"\uD569\uCE58\uAE30"})]}):null}function lc({place:t,others:n,onClose:a}){let{act:s,chatId:i}=J(),o={description:t.description??"",layout:t.layout??"",features:ga(t.features),aliases:ga(t.aliases)},[r,l]=w(o),m=Object.keys(o).filter(g=>r[g]!==o[g]),c=g=>$.post(N(i,"/places"),{id:t.id,...g}),f=async()=>{await s(async()=>{for(let h of m)await c(h==="aliases"?{action:"aliases",value:r.aliases}:{action:"set",field:h,value:r[h]})},"\uACE0\uCE5C \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["world"])&&a()},d=async()=>{await te(`'${t.name}' \uC7A5\uC18C\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC774 \uC7A5\uC18C\uC758 \uAE30\uB85D\uC744 \uC9C0\uC6CC\uC694. \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>c({action:"delete"}),"\uC7A5\uC18C\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["world"])&&a()},u=async g=>{let h=n.find(k=>k.id===g);await te(`${At(t.name,"\uC744/\uB97C")} '${h?.name??""}'\uC5D0 \uD569\uCE60\uAE4C\uC694?`,{body:"\uB450 \uC7A5\uC18C\uC758 \uAE30\uB85D\uC744 \uD558\uB098\uB85C \uBAA8\uC73C\uACE0, \uD569\uCE5C \uCABD \uC774\uB984\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB0A8\uC544\uC694.",ok:"\uD569\uCE58\uAE30"})&&await s(()=>c({action:"merge",into:g}),"\uB450 \uC7A5\uC18C\uB97C \uD558\uB098\uB85C \uD569\uCCE4\uC5B4\uC694.",["world"])&&a()},p=(g,h,k,x)=>e("div",{class:"mem-wfield",children:[e(U,{label:h,value:r[g]??"",onValue:E=>l({...r,[g]:E}),long:k,rows:3,placeholder:x}),e(We,{text:g==="features"?null:t[g]}),t.sources?.[g]==="user"&&e(ks,{onUnlock:()=>{s(()=>c({action:"unlock",field:g}),"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]).then(E=>E&&a())}})]});return e(Me,{title:e(z,{children:["\uC7A5\uC18C \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.name})]}),onClose:a,dirty:m.length>0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{d()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!m.length,onClick:()=>{f()},children:"\uC800\uC7A5"})]}),children:[p("description","\uBAA8\uC2B5",!1,"\uD55C \uAD6C\uC808"),p("layout","\uBC30\uCE58",!1,"\uD55C \uAD6C\uC808"),p("features","\uD2B9\uC9D5",!0,"\uD55C \uC904\uC5D0 \uD558\uB098\uC529 (\uC800\uC808\uB85C\uB294 \uCD5C\uADFC 12\uAC1C\uAE4C\uC9C0)"),e(U,{label:"\uB2E4\uB978 \uC774\uB984",value:r.aliases??"",onValue:g=>l({...r,aliases:g}),long:!0,rows:2,placeholder:"\uAC19\uC740 \uACF3\uC758 \uB2E4\uB978 \uC774\uB984\uC744 \uD55C \uC904\uC5D0 \uD558\uB098\uC529"}),e(_i,{what:"\uC7A5\uC18C",others:n,onMerge:g=>{u(g)}})]})}var Si=[["kept","\uAC04\uC9C1\uD568"],["given","\uB0A8\uC5D0\uAC8C \uC90C"],["lost","\uC783\uC5B4\uBC84\uB9BC"],["broken","\uB9DD\uAC00\uC9D0"],["unknown","\uBAA8\uB984"]];function rc({world:t,keeps:n,onEdit:a}){let{act:s,chatId:i,convo:o}=J(),r=Pe();return e(ee,{title:"\uC18C\uC911\uD55C \uBB3C\uAC74",count:`${n.length}\uAC1C`,hint:o?b("\uC120\uBB3C, \uAE30\uB150\uD488\uCC98\uB7FC \uB450 \uC0AC\uB78C\uC5D0\uAC8C \uB73B\uC774 \uC788\uB294 \uBB3C\uAC74\uC774\uC5D0\uC694. \uAC19\uC740 \uBB3C\uAC74\uC758 \uB2E4\uB978 \uC774\uB984\uC740 \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC73C\uB2C8 '\uB2E4\uB978 \uC774\uB984'\uC774\uB098 '\uD569\uCE58\uAE30'\uB97C \uC4F0\uC138\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."):b("\uC120\uBB3C, \uAE30\uB150\uD488, \uC720\uD488\uCC98\uB7FC \uC774\uC57C\uAE30\uC5D0\uC11C \uB73B\uC774 \uC788\uB294 \uBB3C\uAC74\uC774\uC5D0\uC694. \uD3C9\uBC94\uD55C \uC18C\uD488\uC774\uB098 \uC9C0\uAE08 \uB4E4\uACE0 \uC788\uB294 \uBB3C\uAC74\uC740 \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC\uC758 '\uAC00\uC9C4 \uAC83'\uC5D0 \uC788\uC5B4\uC694. \uAC19\uC740 \uBB3C\uAC74\uC758 \uB2E4\uB978 \uC774\uB984\uC740 \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC73C\uB2C8 '\uB2E4\uB978 \uC774\uB984'\uC774\uB098 '\uD569\uCE58\uAE30'\uB97C \uC4F0\uC138\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC758 \uBB3C\uAC74\uB9CC \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."),children:[n.length?e("div",{class:"mem-rows",children:n.map(l=>e("div",{class:"mem-sub-card mem-wcard","data-keep":l.id,children:[e("div",{class:"mem-wcard-main",children:[e("b",{class:"mem-title",children:r(l.name)}),e("dl",{class:"mem-rows mem-person-rows",children:[e(bt,{label:"\uAC00\uC9C4 \uC0AC\uB78C",value:l.owner,locked:l.sources?.owner==="user"}),e(bt,{label:"\uC900 \uC0AC\uB78C\uC774\uB098 \uC720\uB798",value:l.from,locked:l.sources?.from==="user"}),e(bt,{label:"\uB2F4\uAE34 \uB73B",value:l.meaning,locked:l.sources?.meaning==="user"}),e(bt,{label:"\uC0C1\uD0DC",value:Si.find(([m])=>m===(l.status||"unknown"))?.[1],locked:l.sources?.status==="user"}),e(bt,{label:"\uB2E4\uB978 \uC774\uB984",value:l.aliases})]}),l.gotAt?.scene?e(He,{scene:Pt(t,l.gotAt.scene),label:"\uCC98\uC74C"}):e("span",{class:"field-hint",children:"\uC7A5\uBA74\uC5D0 \uC774\uC5B4\uC9C0\uC9C0 \uC54A\uC740 \uBB3C\uAC74\uC774\uC5D0\uC694."}),l.gotAt?.scene&&l.gotAt.date&&e("span",{class:"field-hint",children:["\uCC98\uC74C \uC5BB\uC740 \uB0A0 ",l.gotAt.date]}),(l.history??[]).length>0&&e("ul",{class:"mem-list mem-keep-history",children:l.history.map((m,c)=>e("li",{children:[e("span",{children:r(m.event)}),m.scene&&e(He,{scene:Pt(t,m.scene)})]},c))})]}),e(Xe,{label:`${l.name} \uBB3C\uAC74 \uACE0\uCE58\uAE30`,onClick:()=>a(l.id)})]},l.id))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694."}),e("span",{class:"field-label",children:"\uBB3C\uAC74 \uC9C1\uC811 \uB354\uD558\uAE30"}),e(ys,{label:"\uBB3C\uAC74 \uC774\uB984",placeholder:"\uBB3C\uAC74 \uC774\uB984",extra:{placeholder:"\uAC00\uC9C4 \uC0AC\uB78C (\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694)"},onAdd:(l,m)=>s(()=>$.post(N(i,"/keepsakes"),{action:"add",name:l,...m?{owner:m}:{}}),"\uBB3C\uAC74\uC744 \uB354\uD588\uC5B4\uC694.",["world"])})]})}function cc({keep:t,others:n,onClose:a}){let{act:s,chatId:i}=J(),o={owner:t.owner??"",from:t.from??"",meaning:t.meaning??"",status:t.status||"unknown",aliases:ga(t.aliases)},[r,l]=w(o),m=Object.keys(o).filter(g=>r[g]!==o[g]),c=g=>$.post(N(i,"/keepsakes"),{id:t.id,...g}),f=async()=>{await s(async()=>{for(let h of m)await c(h==="aliases"?{action:"aliases",value:r.aliases}:{action:"set",field:h,value:r[h]})},"\uACE0\uCE5C \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["world"])&&a()},d=async()=>{await te(`'${t.name}' \uBB3C\uAC74\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC774 \uBB3C\uAC74\uC758 \uAE30\uB85D\uC744 \uC9C0\uC6CC\uC694. \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>c({action:"delete"}),"\uBB3C\uAC74\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["world"])&&a()},u=async g=>{let h=n.find(k=>k.id===g);await te(`${At(t.name,"\uC744/\uB97C")} '${h?.name??""}'\uC5D0 \uD569\uCE60\uAE4C\uC694?`,{body:"\uB450 \uBB3C\uAC74\uC758 \uAE30\uB85D\uC744 \uD558\uB098\uB85C \uBAA8\uC73C\uACE0, \uD569\uCE5C \uCABD \uC774\uB984\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB0A8\uC544\uC694.",ok:"\uD569\uCE58\uAE30"})&&await s(()=>c({action:"merge",into:g}),"\uB450 \uBB3C\uAC74\uC744 \uD558\uB098\uB85C \uD569\uCCE4\uC5B4\uC694.",["world"])&&a()},p=g=>t.sources?.[g]==="user"?e(ks,{onUnlock:()=>{s(()=>c({action:"unlock",field:g}),"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]).then(h=>h&&a())}}):null;return e(Me,{title:e(z,{children:["\uBB3C\uAC74 \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.name})]}),onClose:a,dirty:m.length>0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{d()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!m.length,onClick:()=>{f()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-wfield",children:[e(U,{label:"\uAC00\uC9C4 \uC0AC\uB78C",value:r.owner??"",onValue:g=>l({...r,owner:g}),placeholder:"\uC9C0\uAE08 \uAC00\uC9C4 \uC0AC\uB78C"}),p("owner")]}),e("div",{class:"mem-wfield",children:[e(U,{label:"\uC900 \uC0AC\uB78C\uC774\uB098 \uC720\uB798",value:r.from??"",onValue:g=>l({...r,from:g}),placeholder:"\uC900 \uC0AC\uB78C\uC774\uB098 \uC720\uB798"}),e(We,{text:t.from}),p("from")]}),e("div",{class:"mem-wfield",children:[e(U,{label:"\uB2F4\uAE34 \uB73B",value:r.meaning??"",onValue:g=>l({...r,meaning:g}),placeholder:"\uD55C \uAD6C\uC808"}),e(We,{text:t.meaning}),p("meaning")]}),e("div",{class:"mem-wfield",children:[e(me,{label:"\uC0C1\uD0DC",value:r.status??"unknown",options:Si,onChange:g=>l({...r,status:g})}),p("status")]}),e(U,{label:"\uB2E4\uB978 \uC774\uB984",value:r.aliases??"",onValue:g=>l({...r,aliases:g}),long:!0,rows:2,placeholder:"\uAC19\uC740 \uBB3C\uAC74\uC758 \uB2E4\uB978 \uC774\uB984\uC744 \uD55C \uC904\uC5D0 \uD558\uB098\uC529"}),e(_i,{what:"\uBB3C\uAC74",others:n,onMerge:g=>{u(g)}})]})}var $i={count:"\uBA70\uCE60\uC9F8 (\uC2DC\uC791\uC77C\uBD80\uD130 \uC138\uC694)",until:"D-day (\uBAA9\uD45C\uC77C\uAE4C\uC9C0 \uC138\uC694)",cycle:"\uC8FC\uAE30 (\uB418\uD480\uC774\uB418\uB294 \uC77C)"},Mi={present:"\uAD00\uB828\uB41C \uC0AC\uB78C\uC774 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uC744 \uB54C",always:"\uB298",never:"\uB123\uC9C0 \uC54A\uC74C"},Ti={story:"\uC774\uC57C\uAE30 \uC18D \uB0A0\uC9DC",real:"\uC2E4\uC81C \uC624\uB298 \uB0A0\uC9DC"};function dc({world:t,trackers:n,onEdit:a}){let{act:s,chatId:i,convo:o}=J(),r=Pe(),[l,m]=w({}),c=(d,u)=>s(()=>$.post(N(i,"/trackers"),d),u,["world","info"]),f=async d=>{await te(`'${d.label}' \uD2B8\uB798\uCEE4\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC801\uC5B4 \uB454 \uC2DC\uC791\uC77C\uB3C4 \uAC19\uC774 \uC9C0\uC6CC\uC838\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await c({action:"delete",id:d.id},"\uD2B8\uB798\uCEE4\uB97C \uC9C0\uC6E0\uC5B4\uC694.")};return e(ee,{title:"\uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4",count:`${n.items.length}\uAC1C`,hint:o?b`직접 만든 날짜 기록이에요(모델 호출 없음). 문자 방이라 메시지를 주고받은 실제 날짜로 세요(오늘 ${n.storyDate??n.realDate??""}). 답장에는 한 줄(200자 안쪽)만 들어가요. 셀 만한 날짜가 대화에 나오면, 설정의 추가 기능에서 '제안 자동 적용'을 켰을 때는 바로 적고 아래에서 되돌릴 수 있고, 껐을 때는 제안만 해요.`:b`직접 만든 날짜 기록이에요(모델 호출 없음). 오늘은 ${n.storyDate?`\uC774\uC57C\uAE30 \uC18D ${n.storyDate}`:"\uC774\uC57C\uAE30 \uB0A0\uC9DC\uB97C \uC544\uC9C1 \uBAB0\uB77C\uC694"}, 실제로는 ${n.realDate??""}예요. 답장에는 한 줄(200자 안쪽)만 들어가요. 주기의 시작이 이야기에 나오면, 설정의 추가 기능에서 '제안 자동 적용'을 켰을 때는 바로 적고 아래에서 되돌릴 수 있고, 껐을 때는 제안만 해요.`,children:[(n.applied??[]).length>0&&e("div",{class:"mem-note",role:"status",children:[e("b",{children:"\uC800\uC808\uB85C \uC801\uC6A9\uD55C \uAC83"}),n.applied.map(d=>e("div",{class:"mem-tk-row",children:[e("span",{children:d.text}),d.sceneId&&e(He,{scene:Pt(t,d.sceneId),label:"\uC5D0\uC11C \uBC1B\uC74C"}),e("button",{class:"btn small",onClick:async()=>{await te("\uC774 \uC801\uC6A9\uC744 \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:"\uADF8 \uB4A4\uB85C \uACE0\uCE58\uAC70\uB098 \uB354\uD55C \uC2DC\uC791\uC77C\uB3C4 \uAC19\uC774 \uC0AC\uB77C\uC838\uC694.",ok:"\uB418\uB3CC\uB9AC\uAE30"})&&await c({action:"undoApplied",aid:d.id},"\uC800\uC808\uB85C \uC801\uC6A9\uD55C \uAC83\uC744 \uB418\uB3CC\uB838\uC5B4\uC694.")},children:"\uB418\uB3CC\uB9AC\uAE30"})]},d.id))]}),(n.suggestions??[]).length>0&&e("div",{class:"mem-note",role:"status",children:[e("b",{children:"\uC774\uC57C\uAE30\uC5D0\uC11C \uCC3E\uC740 \uC2DC\uC791\uC77C"}),n.suggestions.map(d=>e("div",{class:"mem-tk-row",children:[e("span",{children:d.text}),d.sceneId&&e(He,{scene:Pt(t,d.sceneId),label:"\uC5D0\uC11C \uCC3E\uC74C"}),e("span",{class:"btn-row",children:[e("button",{class:"btn small primary",onClick:()=>{c({action:"accept",sid:d.id},"\uC2DC\uC791\uC77C\uB85C \uC801\uC5C8\uC5B4\uC694.")},children:"\uC801\uAE30"}),e("button",{class:"btn small",onClick:()=>{c({action:"ignore",sid:d.id},"\uC774 \uC81C\uC548\uC740 \uB118\uC5B4\uAC14\uC5B4\uC694.")},children:"\uB118\uC5B4\uAC00\uAE30"})]})]},d.id))]}),n.items.length?e("div",{class:"mem-rows",children:n.items.map(d=>e("div",{class:"mem-sub-card mem-wcard","data-tracker":d.id,children:e("div",{class:"mem-wcard-main",children:[e("span",{class:"mem-tk-head",children:[e("b",{class:"mem-title",children:r(d.label)}),e(X,{tone:d.status?.ok?"ok":void 0,children:d.status?.text??""})]}),e("dl",{class:"mem-rows mem-person-rows",children:[e(bt,{label:"\uC885\uB958",value:$i[d.type]}),e(bt,{label:"\uB300\uC0C1",value:d.scope==="room"?"\uBC29 \uC804\uCCB4":(d.people??[]).join(", ")}),e(bt,{label:"\uB0A0\uC9DC \uAE30\uC900",value:Ti[d.clock]}),e(bt,{label:b("\uB2F5\uC7A5\uC5D0 \uB123\uAE30"),value:Mi[d.inject]}),e(bt,{label:"\uAE30\uC900\uC77C",value:d.status?.today})]}),d.type==="cycle"&&e("div",{class:"mem-tk-starts",children:[e("span",{class:"field-label",children:"\uC2DC\uC791\uC77C"}),(d.cycle?.starts??[]).length?d.cycle.starts.map(u=>e(mc,{tracker:d,date:u},u)):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC801\uD78C \uAC83\uC774 \uC5C6\uC5B4\uC694."}),e("form",{class:"inline-add mem-add",onSubmit:async u=>{u.preventDefault();let p=(l[d.id]??"").trim();p&&await c({action:"addStart",id:d.id,date:p},"\uC2DC\uC791\uC77C\uC744 \uB354\uD588\uC5B4\uC694.")&&m({...l,[d.id]:""})},children:[e("input",{class:"input",value:l[d.id]??"",placeholder:"\uC2DC\uC791\uC77C \uC9C1\uC811 \uB354\uD558\uAE30 (\uC608: 24-07-16)","aria-label":`${d.label} \uC2DC\uC791\uC77C \uB354\uD558\uAE30`,onInput:u=>m({...l,[d.id]:u.target.value})}),e("button",{class:"btn small",type:"submit",disabled:!(l[d.id]??"").trim(),children:"\uC2DC\uC791\uC77C \uB354\uD558\uAE30"}),e("button",{class:"btn small primary",type:"button",onClick:()=>{c({action:"start",id:d.id},"\uC624\uB298\uC744 \uC2DC\uC791\uC77C\uB85C \uC801\uC5C8\uC5B4\uC694.")},children:"\uC624\uB298 \uC2DC\uC791"})]})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>a(d.id),children:[e(j,{name:"edit"}),"\uACE0\uCE58\uAE30"]}),e("button",{class:"btn small danger",onClick:()=>{f(d)},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]})]})]})},d.id))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694."}),e("div",{class:"btn-row",children:e("button",{class:"btn small primary",onClick:()=>a(null),children:[e(j,{name:"plus"}),"\uD2B8\uB798\uCEE4 \uB354\uD558\uAE30"]})})]})}function mc({tracker:t,date:n}){let{act:a,chatId:s}=J(),[i,o]=w(n),r=(l,m)=>a(()=>$.post(N(s,"/trackers"),{id:t.id,...l}),m,["world","info"]);return e("form",{class:"inline-add mem-add",onSubmit:l=>{l.preventDefault(),i.trim()&&i.trim()!==n&&r({action:"editStart",from:n,to:i.trim()},"\uC2DC\uC791\uC77C\uC744 \uACE0\uCCE4\uC5B4\uC694.")},children:[e("input",{class:"input",value:i,"aria-label":`${t.label} \uC2DC\uC791\uC77C ${n}`,onInput:l=>o(l.target.value)}),e("button",{class:"btn small",type:"submit",disabled:!i.trim()||i.trim()===n,children:"\uACE0\uCE58\uAE30"}),e("button",{class:"btn small danger",type:"button",onClick:async()=>{await te(`${n} \uC2DC\uC791\uC77C\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await r({action:"removeStart",date:n},"\uC2DC\uC791\uC77C\uC744 \uC9C0\uC6E0\uC5B4\uC694.")},children:"\uC9C0\uC6B0\uAE30"})]})}var pc=()=>({type:"count",label:"",scope:"room",p1:"",p2:"",clock:"story",inject:"present",start:"",firstDay:"1",target:"",every:"28",unit:"day",length:"5",predict:"fixed",starts:""}),uc=t=>({type:t.type,label:t.label,scope:t.scope,p1:t.people?.[0]??"",p2:t.people?.[1]??"",clock:t.clock,inject:t.inject,start:t.count?.start??"",firstDay:String(t.count?.firstDay??1),target:t.until?.target??"",every:String(t.cycle?.every??28),unit:t.cycle?.unit??"day",length:String(t.cycle?.length??5),predict:t.cycle?.predict??"fixed",starts:(t.cycle?.starts??[]).join(", ")});function ki(t){let n=[t.p1,t.p2].map(s=>s.trim()).filter(Boolean),a={type:t.type,label:t.label,scope:t.scope,people:t.scope==="room"?[]:t.scope==="person"?n.slice(0,1):n.slice(0,2),clock:t.clock,inject:t.inject};return t.type==="count"?a.count={start:t.start,firstDay:Number(t.firstDay)===0?0:1}:t.type==="until"?a.until={target:t.target}:a.cycle={every:Number(t.every),unit:t.unit,length:Number(t.length),predict:t.predict,starts:t.starts.split(/[,\s]+/).filter(Boolean)},a}function fc({item:t,people:n,onClose:a}){let{act:s,chatId:i}=J(),[o,r]=w(t?uc(t):pc()),[l,m]=w(!1),c=u=>{r({...o,...u}),m(!0)},f=async()=>{await s(()=>$.post(N(i,"/trackers"),t?{action:"edit",id:t.id,item:ki(o)}:{action:"add",item:ki(o)}),t?"\uD2B8\uB798\uCEE4\uB97C \uACE0\uCCE4\uC5B4\uC694.":"\uD2B8\uB798\uCEE4\uB97C \uB354\uD588\uC5B4\uC694.",["world","info"])&&a()},d=(u,p)=>e("label",{class:"field",children:[e("span",{class:"field-label",children:p}),e("input",{class:"input",list:"mem-tk-people",value:o[u],placeholder:"\uC774\uB984",onInput:g=>c({[u]:g.target.value})})]});return e(Me,{title:t?"\uD2B8\uB798\uCEE4 \uACE0\uCE58\uAE30":"\uD2B8\uB798\uCEE4 \uB354\uD558\uAE30",onClose:a,dirty:l,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn",onClick:a,children:"\uB2EB\uAE30"}),e("button",{class:"btn primary",disabled:!o.label.trim(),onClick:()=>{f()},children:t?"\uC800\uC7A5":"\uB354\uD558\uAE30"})]}),children:[!t&&e(me,{label:"\uC885\uB958",value:o.type,options:Object.entries($i),onChange:u=>c({type:u})}),e(U,{label:"\uC774\uB984",value:o.label,onValue:u=>c({label:u}),placeholder:o.type==="cycle"?"\uC608: \uC815\uAE30 \uAC80\uC9C4":o.type==="until"?"\uC608: \uC2DC\uD5D8":"\uC608: \uB9CC\uB09C \uC9C0"}),e(me,{label:"\uB300\uC0C1",value:o.scope,options:[["room","\uBC29 \uC804\uCCB4"],["person","\uD55C \uC0AC\uB78C"],["pair","\uB450 \uC0AC\uB78C"]],onChange:u=>c({scope:u})}),o.scope==="person"&&d("p1","\uC0AC\uB78C"),o.scope==="pair"&&e("div",{class:"mem-grid",children:[d("p1","\uCCAB\uC9F8 \uC0AC\uB78C"),d("p2","\uB458\uC9F8 \uC0AC\uB78C")]}),e("datalist",{id:"mem-tk-people",children:n.map(u=>e("option",{value:u},u))}),o.type==="count"&&e(z,{children:[e(U,{label:"\uC2DC\uC791\uC77C",value:o.start,onValue:u=>c({start:u}),placeholder:"\uC608: 24-07-16"}),e(me,{label:"\uC138\uB294 \uBC95",value:o.firstDay,options:[["1","\uC2DC\uC791\uD55C \uB0A0\uC744 1\uC77C\uC9F8\uB85C"],["0","\uC2DC\uC791\uD55C \uB0A0\uC744 0\uC77C\uC9F8\uB85C"]],onChange:u=>c({firstDay:u})})]}),o.type==="until"&&e(U,{label:"\uBAA9\uD45C\uC77C",value:o.target,onValue:u=>c({target:u}),placeholder:"\uC608: 24-08-01"}),o.type==="cycle"&&e(z,{children:[e("div",{class:"mem-grid",children:[e(U,{label:"\uC8FC\uAE30",value:o.every,onValue:u=>c({every:u}),placeholder:"\uC608: 28"}),e(me,{label:"\uB2E8\uC704",value:o.unit,options:[["day","\uC77C\uB9C8\uB2E4"],["month","\uAC1C\uC6D4\uB9C8\uB2E4"]],onChange:u=>c({unit:u})})]}),e(U,{label:"\uAE30\uAC04(\uC77C)",value:o.length,onValue:u=>c({length:u}),placeholder:"\uC608: 5"}),e(me,{label:"\uB2E4\uC74C \uB0A0\uC9DC",value:o.predict,options:[["fixed","\uB298 \uAC19\uC740 \uC8FC\uAE30\uB85C"],["average","\uC9C0\uB09C \uAC04\uACA9\uC758 \uD3C9\uADE0\uC73C\uB85C"]],onChange:u=>c({predict:u})}),e(U,{label:"\uC9C0\uB09C \uC2DC\uC791\uC77C",value:o.starts,onValue:u=>c({starts:u}),placeholder:"\uC27C\uD45C\uB85C \uB098\uB220 \uC801\uAE30 (\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694)"})]}),e(me,{label:"\uB0A0\uC9DC \uAE30\uC900",value:o.clock,options:Object.entries(Ti),onChange:u=>c({clock:u})}),e(me,{label:b("\uB2F5\uC7A5\uC5D0 \uB123\uAE30"),value:o.inject,options:Object.entries(Mi),onChange:u=>c({inject:u})})]})}var gc={chapters:"\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984",overview:"\uC9C0\uB09C \uC7A5\uBA74\uB4E4 (\uD55C \uC904 \uC694\uC57D)",recalled:"\uC9C0\uAE08 \uB5A0\uC624\uB974\uB294 \uC9C0\uB09C \uC7A5\uBA74",near:"\uB73B\uC774 \uAC00\uAE4C\uC6B4 \uC9C0\uB09C \uC0AC\uAC74",raw:"\uC6D0\uBB38\uC5D0\uC11C \uB5A0\uC624\uB978 \uB300\uBAA9",facts:"\uC54C\uAC8C \uB41C \uC0AC\uC2E4",threads:"\uC544\uC9C1 \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",selected:"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5"};function Ei({status:t}){let{info:n,store:a,chatId:s,act:i,jump:o,openScene:r}=J(),l=Pe(),[m,c]=w(null),[f,d]=w(""),[u,p]=w(null),g=`${n?.recallPrefs?.pinned.join(",")}|${n?.recallPrefs?.excluded.join(",")}`;if(Q(()=>{let C=!0;return $.get(N(s,"/recall-report")).then(H=>C&&c({chatId:s,data:H,error:null})).catch(H=>C&&c({chatId:s,data:null,error:H instanceof Error?H.message:String(H)})),()=>{C=!1}},[s,g,n?.rendered]),Q(()=>{d(""),p(null)},[s]),!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let h=n.rendered??"",k=n.recall??{},x=(C,H)=>H||a?.scenes.find(de=>de.id===C)?.title||"",E=m?.chatId===s?m:null,_=u?.chatId===s?u.data:null,v=[],y={name:"\uC548\uB0B4\uBB38",size:0};for(let C of h.split(`
`)){let H=C.match(/^\[([^\]\n]{1,40})\]/);/^\[(Memory:|End of memory)/.test(C)?(v.push(y),y={name:"\uC548\uB0B4\uBB38",size:0}):H&&(v.push(y),y={name:H[1],size:0}),y.size+=C.length+1}v.push(y);let I=v.reduce((C,H)=>C+H.size,0)||1,M=[...v.reduce((C,H)=>C.set(H.name,(C.get(H.name)??0)+H.size),new Map)].filter(([,C])=>C>0).sort((C,H)=>H[1]-C[1]),S=C=>(E?.data?.sections??[]).some(H=>H.items.some(de=>de.id===C)),F=(E?.data?.marks??[]).filter(C=>C.state==="excluded"||!S(C.id)),K=(E?.data?.sections??[]).filter(C=>C.items.length);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:["\uC9C0\uAE08 \uC9C0\uCE68 \uD2C0\uC758 ","{{\uAE30\uC5B5}}",b(" \uC790\uB9AC\uC5D0 \uB4E4\uC5B4\uAC00\uB294 \uB0B4\uC6A9 \uADF8\uB300\uB85C\uC608\uC694. \uB5A0\uC62C\uB9B0 \uC7A5\uBA74\uC740 \uB2F5\uC7A5\uB9C8\uB2E4 \uBC14\uB00C\uC5B4\uC694. \uC9C0\uAE08\uC740 \uB300\uB7B5 "),Yn(h).toLocaleString("ko-KR")," \uD1A0\uD070\uC774\uC5D0\uC694."]}),h&&e(ee,{title:"\uC139\uC158\uB9C8\uB2E4 \uCC28\uC9C0\uD558\uB294 \uC591",children:e("div",{class:"mem-bars",children:M.map(([C,H])=>{let de=Math.round(H/I*100);return e("div",{class:"mem-bar-row",children:[e("span",{class:"mem-bar-name",children:C}),e("span",{class:"mem-bar","aria-hidden":"true",children:e("span",{style:{width:`${Math.max(1,de)}%`}})}),e("small",{children:[de,"%"]})]},C)})})}),t?.usage&&e(ee,{title:"\uAE30\uC5B5 \uBE44\uC6A9",hint:b("\uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC815\uB9AC, \uC810\uAC80, \uBC88\uC5ED\uC5D0 \uC4F4 \uBAA8\uB378 \uD638\uCD9C\uC774\uC5D0\uC694(\uB2F5\uC7A5 \uC790\uCCB4\uB294 \uBE7C\uACE0, \uBAA8\uB4E0 \uBC29 \uD569\uACC4). \uCD9C\uB825\uC740 \uC0DD\uAC01\uC5D0 \uC4F4 \uD1A0\uD070\uAE4C\uC9C0 \uC13C \uC218\uC608\uC694."),children:e("div",{class:"mem-rows",children:[["\uC624\uB298",t.usage.today],["\uCD5C\uADFC 7\uC77C",t.usage.week]].map(([C,H])=>e("div",{class:"mem-cost",children:[e("span",{children:C}),e("b",{children:["\uD638\uCD9C ",H.calls,"\uBC88"]}),e("small",{children:qo(H)})]},C))})}),e(ee,{title:b("\uC774\uBC88 \uB2F5\uC7A5\uC5D0 \uB5A0\uC624\uB978 \uC7A5\uBA74"),children:k.at?e(z,{children:[e("span",{class:"field-hint",children:[k.used==="model"?"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE8\uB790\uC5B4\uC694":"\uBE60\uB978 \uBC29\uC2DD\uC73C\uB85C \uACE8\uB790\uC5B4\uC694",", ",((k.ms??0)/1e3).toFixed(1),"\uCD08",k.used==="model"&&k.toc?`. ${Za(k.toc)}`:""]}),(k.picks??[]).length?e("div",{class:"mem-rows",children:k.picks.map(C=>e("button",{class:"mem-link",onClick:()=>r(C.id),children:[e("span",{class:"mem-link-id",children:C.id}),e("span",{class:"mem-link-title",children:l(x(C.id,C.title)||C.id)}),C.why&&e("small",{children:C.why})]},C.id))}):e("span",{class:"field-hint",children:"\uACE0\uB978 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}),(k.semantic??[]).length>0&&e(z,{children:[e("span",{class:"field-label",children:"\uB73B\uC774 \uAC00\uAE4C\uC6B4 \uC7A5\uBA74 (\uC784\uBCA0\uB529)"}),e("span",{class:"mem-links",children:k.semantic.map(C=>e(He,{scene:{id:C.id,title:x(C.id,C.title)||C.id},label:`${C.score}${C.strong?" \uB69C\uB837\uD568":""}`},C.id))}),e("span",{class:"field-hint",children:"\uC22B\uC790\uB294 \uBE44\uC2B7\uD55C \uC815\uB3C4\uC608\uC694. \uB2E4\uB978 \uC7A5\uBA74\uBCF4\uB2E4 \uB208\uC5D0 \uB744\uAC8C \uAC00\uAE4C\uC6B4 \uC7A5\uBA74(\uB69C\uB837\uD568)\uC740 \uBAA8\uB378\uC774 \uB193\uCCD0\uB3C4 \uAC19\uC774 \uB5A0\uC62C\uB824\uC694."})]}),(k.raw?.length??0)>0&&e("span",{class:"field-hint",children:["\uC6D0\uBB38\uC5D0\uC11C \uCC3E\uC740 \uB300\uBAA9: ",k.raw.map(C=>`${C.number}\uBC88`).join(", ")]}),k.error&&e("p",{class:"mem-note warn",children:k.error}),k.semanticError&&e("p",{class:"mem-note warn",children:["\uB73B \uCC3E\uAE30 \uC624\uB958: ",k.semanticError]})]}):e("span",{class:"field-hint",children:b("\uB2E4\uC74C \uB2F5\uC7A5\uBD80\uD130 \uBCF4\uC5EC\uC694.")})}),e(ee,{title:"\uD68C\uC0C1 \uC2DC\uD5D8",hint:b("\uBCF4\uB0BC \uBA54\uC2DC\uC9C0\uB97C \uC801\uC73C\uBA74, \uB2F5\uC7A5\uC740 \uB9CC\uB4E4\uC9C0 \uC54A\uACE0 \uC5B4\uB5A4 \uC9C0\uB09C \uC7A5\uBA74\uC774 \uB5A0\uC624\uB97C\uC9C0\uB9CC \uBCF4\uC5EC \uC918\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694."),children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:b("\uBCF4\uB0BC \uBA54\uC2DC\uC9C0")}),e("textarea",{class:"textarea mem-area",rows:3,value:f,placeholder:"\uC608: \uADF8\uB54C \uBC14\uB2E4\uC5D0\uC11C \uD588\uB358 \uC57D\uC18D \uAE30\uC5B5\uB098?",onInput:C=>d(C.target.value)})]}),e("div",{class:"btn-row",children:e("button",{class:"btn primary small",disabled:!f.trim(),onClick:()=>{i(async()=>{p({chatId:s,data:await $.post(N(s,"/recall-test"),{text:f})})},"\uD68C\uC0C1 \uC2DC\uD5D8\uC744 \uB9C8\uCCE4\uC5B4\uC694.",[])},children:[e(j,{name:"search"}),"\uC2DC\uD5D8\uD558\uAE30"]})}),_&&e("div",{class:"mem-test",children:[e("span",{class:"field-label",children:"\uB5A0\uC624\uB97C \uC7A5\uBA74"}),e("span",{class:"field-hint",children:"\uC7A5\uBA74\uC744 \uD1B5\uC9F8\uB85C, \uC124\uC815\uC758 \uD68C\uC0C1 \uC591\uB9CC\uD07C \uB123\uC5B4\uC694."}),_.picks.length?e("div",{class:"mem-rows",children:_.picks.map(C=>e("button",{class:"mem-link",onClick:()=>r(C.id),children:[e("span",{class:"mem-link-id",children:C.id}),e("span",{class:"mem-link-title",children:l(x(C.id,C.title)||C.id)}),C.why&&e("small",{children:C.why})]},C.id))}):e("span",{class:"field-hint",children:"\uB5A0\uC624\uB97C \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}),e("span",{class:"field-hint",children:[_.used==="model"?"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE8\uB790\uC5B4\uC694":"\uBE60\uB978 \uBC29\uC2DD\uC73C\uB85C \uACE8\uB790\uC5B4\uC694",". ",((_.ms??0)/1e3).toFixed(1),"\uCD08 \uAC78\uB838\uACE0, \uD68C\uC0C1 \uD6C4\uBCF4\uB294 ",_.candidates??0,"\uAC1C\uC600\uC5B4\uC694.",_.used==="model"&&_.liteToc?` ${Za(_.liteToc,!0)}`:"",_.alreadyShown?` ${_.alreadyShown}\uB294 \uC6D0\uBB38\uC774\uB098 \uC804\uCCB4 \uC7A5\uBA74\uC73C\uB85C \uC774\uBBF8 \uB4E4\uC5B4\uAC00 \uC788\uC5B4\uC11C \uD68C\uC0C1 \uB300\uC0C1\uC774 \uC544\uB2C8\uC5D0\uC694.`:""]}),_.error&&e("p",{class:"mem-note warn",children:_.error}),e("span",{class:"field-label",children:"\uB73B\uC774 \uAC00\uAE4C\uC6B4 \uC7A5\uBA74 (\uC784\uBCA0\uB529)"}),e("span",{class:"field-hint",children:"\uC704\uC5D0 \uC5C6\uB294 \uAC83\uC740 \uADF8 \uC0AC\uAC74\uB9CC \uB4E4\uC5B4\uAC00\uC694."}),_.vectors?_.semantic.length?e("div",{class:"mem-rows",children:_.semantic.map(C=>e("button",{class:"mem-link",onClick:()=>r(C.id),children:[e("span",{class:"mem-link-id",children:C.id}),e("span",{class:"mem-link-title",children:l(x(C.id,C.title)||C.id)}),e("small",{children:[C.score,C.strong?" \uB69C\uB837\uD568":"",C.event?` \uAC00\uAE4C\uC6B4 \uC0AC\uAC74: ${C.event}`:" \uC7A5\uBA74 \uAC1C\uC694"]})]},C.id))}):e("span",{class:"field-hint",children:["\uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694",_.semanticError?`: ${_.semanticError}`:"","."]}):e("span",{class:"field-hint",children:"\uAEBC\uC838 \uC788\uC5B4\uC694. \uC124\uC815\uC5D0\uC11C \uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uC815\uD558\uBA74 \uCF1C\uC838\uC694."}),e("span",{class:"field-label",children:"\uB4DC\uBB38 \uB0B1\uB9D0\uB85C \uCC3E\uC740 \uC7A5\uBA74"}),_.direct?e("button",{class:"mem-link",onClick:()=>r(_.direct.id),children:[e("span",{class:"mem-link-id",children:_.direct.id}),e("span",{class:"mem-link-title",children:l(x(_.direct.id,_.direct.title)||_.direct.id)}),e("small",{children:_.direct.hits.join(", ")})]}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."}),e("span",{class:"field-label",children:"\uC6D0\uBB38\uC5D0\uC11C \uCC3E\uC740 \uB300\uBAA9"}),_.raw.length?_.raw.map((C,H)=>e("div",{class:"mem-quote",children:[e("small",{children:["#",C.number]}),e("span",{class:"mem-quote-text",children:C.text})]},H)):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})]})]}),E?E.error?e(ee,{title:"\uC65C \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC14\uB098",children:e("p",{class:"mem-note warn",role:"alert",children:["\uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",E.error]})}):K.length||F.length?e(ee,{title:"\uC65C \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC14\uB098",hint:b("\uC544\uB798 \uC774\uC720\uB294 \uBCF4\uC5EC \uC8FC\uAE30\uB9CC \uD558\uACE0, \uB2F5\uC7A5\uC5D0 \uB123\uB294 \uAE30\uC5B5\uC758 \uAE00\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694. '\uC911\uC694'\uB294 \uC815\uD574\uC9C4 \uD06C\uAE30 \uC548\uC5D0\uC11C \uBA3C\uC800 \uB123\uACE0, '\uBE7C\uAE30'\uB294 \uC800\uC808\uB85C \uB123\uC9C0 \uC54A\uC544\uC694(\uAE30\uB85D\uC740 \uC9C0\uC6CC\uC9C0\uC9C0 \uC54A\uACE0 \uC11C\uC7AC\uC5D0 \uADF8\uB300\uB85C \uC788\uC5B4\uC694)."),children:[K.map(C=>e("div",{class:"mem-reasons",children:[e("span",{class:"field-label",children:[gc[C.section]??C.section," ",e("span",{class:"mem-count",children:C.items.length})]}),C.items.map((H,de)=>e("div",{class:"mem-reason",children:[e("span",{class:"mem-reason-main",children:[e("b",{children:l(H.title)}),H.id&&e("small",{class:"field-hint",children:H.id}),e("span",{class:"mem-tags",children:(H.reasons??[]).map((_e,se)=>e("span",{title:_e.why??"",children:e(X,{tone:_e.kind==="pinned"?"ok":void 0,children:_e.label})},se))})]}),H.id&&e($t,{id:H.id})]},H.id??de))]},C.section)),F.length>0&&e("div",{class:"mem-reasons",children:[e("span",{class:"field-label",children:["\uC911\uC694\uD558\uAC70\uB098 \uBE80 \uAC83 \uAC00\uC6B4\uB370 \uC9C0\uAE08 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uB294 \uAC83 ",e("span",{class:"mem-count",children:F.length})]}),F.map(C=>e("div",{class:"mem-reason",children:[e("span",{class:"mem-reason-main",children:[e("b",{children:l(C.title)}),e("small",{class:"field-hint",children:C.id}),e("span",{class:"mem-tags",children:e(X,{children:C.state==="pinned"?"\uC911\uC694":"\uBE8C"})})]}),e($t,{id:C.id})]},C.id))]})]}):null:e(ee,{title:"\uC65C \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC14\uB098",children:e("span",{class:"field-hint",children:"\uC77D\uB294 \uC911\u2026"})}),e("span",{class:"field-label",children:b("\uB2F5\uC7A5\uC5D0 \uB123\uB294 \uAE30\uC5B5")}),h?e("pre",{class:"mem-pre",children:h}):e(Ze,{title:n.enabled?"\uC544\uC9C1 \uB4E4\uC5B4\uAC00\uB294 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694.":b("\uC774 \uBC29\uC740 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694."),children:n.enabled?void 0:"\uADF8\uB798\uC11C {{\uAE30\uC5B5}} \uC790\uB9AC\uC5D0 \uC544\uBB34\uAC83\uB3C4 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694. \uC800\uC7A5\uB41C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC5B4\uC694."})]})}var xs="lite-curate-copy",Ai=["open","closed","facts","arcs","chapters","scenes"],Di={open:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",closed:"\uB05D\uB09C \uC77C",facts:"\uC54C\uAC8C \uB41C \uC0AC\uC2E4",arcs:"\uD070 \uD750\uB984",chapters:"\uCC55\uD130",scenes:"\uC7A5\uBA74 \xB7 \uC904\uAE30"},xe=t=>t.toLocaleString("ko-KR"),ws=t=>t instanceof Error?t.message:String(t),ba=20,bc={delete:"\uC9C0\uC6B0\uAE30",close:"\uB2EB\uAE30",exclude:"\uD68C\uC0C1\uC5D0\uC11C \uBE7C\uAE30"},hc=["'\uC61B \uC774\uB984'\uC774\uB77C\uACE0 \uC801\uD78C \uACF3\uC744 '\uC0C8 \uC774\uB984'\uC73C\uB85C \uBC14\uAFD4 \uC918.","'\uB0B1\uB9D0'\uC5D0 \uB300\uD55C \uB0B4\uC6A9\uC740 \uC9C0\uC6CC \uC918.","\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC5D0\uC11C '\uB0A8\uAE38 \uC77C 1'\uACFC '\uB0A8\uAE38 \uC77C 2'\uB97C \uC81C\uC678\uD558\uACE0 \uB098\uBA38\uC9C0\uB97C \uB2EB\uC544 \uC918."],Li=new Map,Ii=(t,n)=>`${t}:${n.number}.${n.sentence}`,vc=(t,n)=>!!t.op||t.lines.some(a=>a.after!==void 0&&(n||!a.off));function $n(t,n=!1){return[t.lines?`${n?"\uACE0\uCCD0 \uC4F4":"\uACE0\uCCD0 \uC4F0\uB294"} \uC904 ${xe(t.lines)}\uAC1C`:"",t.names?`${n?"\uBC14\uAFBC":"\uBC14\uAFB8\uB294"} \uC904\uAE30 \uC774\uB984 ${xe(t.names)}\uAC1C`:"",t.drops?`${n?"\uC9C0\uC6B4":"\uC9C0\uC6B0\uB294"} \uC904 ${xe(t.drops)}\uAC1C`:"",t.deletes?`${n?"\uC9C0\uC6B4":"\uC9C0\uC6B0\uB294"} \uC0AC\uC2E4 ${xe(t.deletes)}\uAC1C`:"",t.closes?`${n?"\uB2EB\uC740":"\uB2EB\uB294"} \uC77C ${xe(t.closes)}\uAC1C`:"",t.excludes?b`회상에서 ${n?"\uBE80":"\uBE7C\uB294"} 장면 · 챕터 ${xe(t.excludes)}개`:"",t.quotes?`${n?"\uBE80":"\uBE7C\uB294"} \uB300\uC0AC ${xe(t.quotes)}\uC904`:""].filter(Boolean).join(" \xB7 ")}function yc(t,n,{skip:a,quotes:s,loose:i,keep:o}){let r={pieces:0,lines:0,names:0,drops:0,deletes:0,closes:0,excludes:0,quotes:0};for(let l of t)if(!(a.has(l.id)||!vc(l,i))){if(r.pieces++,l.op==="delete"){r.deletes++;continue}l.op==="close"&&r.closes++,l.op==="exclude"&&r.excludes++;for(let m of l.lines)m.after===void 0||m.off&&!i||(m.after===null?r.drops++:l.kind==="line"?r.names++:r.lines++)}if(s)for(let l of n)a.has(l.scene)||(r.quotes+=l.drops.filter(m=>!o.has(Ii(l.scene,m))).length);return r}function kc(t){return t.kind==="scene"?{tab:"scenes",scene:t.id}:t.kind==="chapter"?{tab:"scenes",chapter:t.id}:t.kind==="arc"?{tab:"scenes",arc:t.id}:t.kind==="fact"?{tab:"facts",fact:t.id}:t.kind==="thread"?{tab:"ledger",thread:t.id}:null}function xc({item:t,on:n,loose:a,onToggle:s}){let{jump:i}=J(),[o,r]=w(!1),l=t.lines.filter(d=>d.after!==void 0),m=t.lines.filter(d=>d.after===void 0),c=o?m:m.slice(0,2),f=kc(t);return e("div",{class:`mem-sub-card mem-cur-item${n?"":" off"}`,"data-piece":t.id,children:[e("div",{class:"mem-cur-head",children:[e(da,{label:`${t.id} \uB123\uAE30`,checked:n,onChange:s}),e("span",{class:"mem-cur-title",children:[e("b",{children:t.kind==="line"?"\uC774\uC57C\uAE30 \uC904\uAE30 \uC774\uB984":t.title||t.id}),e("small",{class:"field-hint",children:[t.id," \xB7 ",t.head]})]}),t.op&&e(X,{tone:"warn",children:bc[t.op]})]}),l.map(d=>e("div",{class:`mem-cur-line${d.off&&!a?" held":""}`,children:[e("small",{class:"field-hint",children:[d.what,d.off&&e(X,{children:"\uCC3E\uC744 \uB9D0 \uC5C6\uC74C"})]}),e("s",{children:d.before}),d.after===null?e("span",{class:"mem-cur-gone",children:"\uC774 \uC904\uC744 \uC9C0\uC6CC\uC694"}):e("span",{children:d.after})]},d.key)),c.map(d=>e("div",{class:"mem-cur-line",children:[e("small",{class:"field-hint",children:d.what}),t.op==="delete"?e("s",{children:d.before}):e("span",{children:d.before})]},d.key)),(m.length>2||f)&&e("div",{class:"btn-row",children:[m.length>2&&e("button",{class:"mem-inline",onClick:()=>r(!o),children:o?"\uC811\uAE30":`\uB098\uBA38\uC9C0 ${xe(m.length-2)}\uC904 \uBCF4\uAE30`}),f&&e("button",{class:"mem-inline",onClick:()=>i(f),children:"\uAE30\uC5B5\uC5D0\uC11C \uC5F4\uAE30"})]})]})}function Ri(){let{chatId:t,info:n,threads:a,act:s,jump:i,busy:o}=J(),[r,l]=w(null),[m,c]=w(null),[f,d]=w(null),[u,p]=w(""),[g,h]=w(""),[k,x]=w(ba),[E,_]=w(0),v=Ie(t);v.current=t;let y=Ke(n),I=A=>{v.current===t&&(l(A),c(null))},[M,S]=w([]),[F,K]=w(()=>{try{return localStorage.getItem(xs)==="1"}catch{return!1}}),C=A=>{K(A);try{A?localStorage.setItem(xs,"1"):localStorage.removeItem(xs)}catch{}};Q(()=>{rn().then(S).catch(()=>S([]))},[]);let H=A=>A.model?`${A.name} (${A.model})`:A.name,de=r?.uses?.own&&M.some(A=>A.id===r.uses.own)?r.uses.own:"",_e=M.find(A=>A.id===r?.uses?.memory)??null,se=async A=>{try{await $.post("/settings/lite-curate-connection",{connection:A}),ae(A?"AI \uC815\uB9AC\uB294 \uC774\uC81C \uC774 \uC5F0\uACB0\uC744 \uC368\uC694.":"AI \uC815\uB9AC\uB294 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC744 \uADF8\uB300\uB85C \uC368\uC694."),await ne()}catch(le){ae(le instanceof Error?le.message:String(le))}},ne=(A=!0)=>$.get(ie(t,`/curate${A?"":"?full=0"}`)).then(I).catch(le=>v.current===t&&c(ws(le)));Q(()=>{l(null),x(ba),ne()},[t]);let q=r?.draft??null,Z=r?.job?.state==="running",P=async A=>{if(v.current===t){if(A.job?.state==="running"){l(A);return}await ne(),A.draft?.error?ae("\uBC1B\uC544 \uC624\uB2E4\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uAE4C\uB2ED\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.","error"):ae(A.draft?.state==="stopped"?"\uBC1B\uC544 \uC624\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC1B\uC740 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC5B4\uC694.":"\uACE0\uCE60 \uACF3\uC744 \uB2E4 \uBC1B\uC544 \uC654\uC5B4\uC694.")}};Q(()=>{if(!Z)return;let A=window.setTimeout(()=>{$.get(ie(t,"/curate?full=0")).then(P).catch(()=>_(le=>le+1))},1500);return()=>window.clearTimeout(A)},[r,Z,t,E]);let re=q?.plan?.find.join(", ")??"";Q(()=>h(re),[q?.id,re]),Q(()=>x(ba),[q?.id,q?.state]);let V=async(A,le,Qe={})=>{d(A);try{let ye=await $.post(ie(t,`/curate${le}`),Qe);return I(ye),ye}catch(ye){return ae(ws(ye),"error"),null}finally{d(null)}},Ce=async(A,le,Qe={})=>{d(A);try{await $.post(ie(t,`/curate${le}`),Qe),await P(await $.get(ie(t,"/curate?full=0")))}catch(ye){ae(ws(ye),"error"),ne()}finally{d(null)}},R=q?Li.get(q.id)??Li.set(q.id,{skip:new Set,quotes:!0,loose:!1,keep:new Set}).get(q.id):null,oe=A=>{R&&(A(R),_(le=>le+1))},ve=q?.proposal?.items??[],B=q?.proposal?.quotes??[],W=q?.proposal?.summary??null,he=R?yc(ve,B,R):null,O=!!f||o,G=async()=>{let A=u.trim();A&&await V("plan","/plan",{ask:A})},ue=async()=>{let A=q?.ask??"";q?.proposal&&!await te("\uC774 \uBD80\uD0C1\uC744 \uBC84\uB9B4\uAE4C\uC694?",{body:"\uBC1B\uC544 \uC628 \uACE0\uCE60 \uACF3\uB3C4 \uAC19\uC774 \uBC84\uB824\uC694. \uAE30\uC5B5\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694.",ok:"\uBC84\uB9AC\uAE30",danger:!0})||await V("clear","/clear")&&p(A)},Je=async()=>{if(!q||!R||!he)return;let A=$n(he);!A||!await te("\uACE0\uB978 \uAC83\uC744 \uAE30\uC5B5\uC5D0 \uB123\uC744\uAE4C\uC694?",{body:`${A}. ${F?"\uB123\uAE30 \uC804\uC5D0 \uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACA8\uC11C, \uB123\uC740 \uB4A4\uC5D0 \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694.":"\uC0AC\uBCF8\uC744 \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC11C \uB123\uC740 \uB4A4\uC5D0\uB294 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uCDE8\uC18C\uD558\uACE0 '\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uCF1C \uC8FC\uC138\uC694."}`,ok:"\uB123\uAE30"})||(d("apply"),await s(async()=>I(await $.post(ie(t,"/curate/apply"),{skip:[...R.skip],quotes:R.quotes,loose:R.loose,keep:[...R.keep],copy:F})),"\uAE30\uC5B5\uC5D0 \uB123\uC5C8\uC5B4\uC694.",["info","store","threads","conflicts","world"]),d(null),ne())},we=async()=>{let A=q?.applied?.snapshot;if(!q||!A||!await te("\uC815\uB9AC\uD558\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:b("\uB123\uAE30 \uC9C1\uC804\uC5D0 \uB0A8\uAE34 \uC0AC\uBCF8\uC73C\uB85C \uC774 \uBC29\uC758 \uAE30\uC5B5\uC774 \uD1B5\uC9F8\uB85C \uB3CC\uC544\uAC00\uC694. \uB123\uC740 \uB4A4\uC5D0 \uC0C8\uB85C \uC313\uC778 \uAE30\uC5B5\uC774 \uC788\uC73C\uBA74 \uADF8\uAC83\uB3C4 \uADF8\uB54C\uB85C \uB3CC\uC544\uAC00\uACE0, \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uC77D\uC5B4\uC694. \uC9C0\uAE08 \uBAA8\uC2B5\uC73C\uB85C\uB294 \uBC31\uC5C5 \uD0ED\uC758 '\uB123\uAE30 \uB418\uB3CC\uB9AC\uAE30'\uB85C \uD55C \uBC88 \uB3CC\uC544\uC62C \uC218 \uC788\uC5B4\uC694."),ok:"\uB418\uB3CC\uB9AC\uAE30",danger:!0}))return;d("undo");let Qe=await s(async()=>{await $.post(N(t,`/lite/snapshots/${ke(A)}/restore`)),I(await $.post(ie(t,"/curate/reopen")))},"\uC815\uB9AC\uD558\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694. \uACE0\uCE60 \uACF3\uC740 \uADF8\uB300\uB85C \uB0A8\uACA8 \uB480\uC5B4\uC694.",["info","store","threads","conflicts","world"]);d(null),Qe||ne()};if(!r)return m?e("p",{class:"mem-note warn",children:["AI \uC815\uB9AC\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. ",m]}):e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let Ve=Ai.reduce((A,le)=>A+(r.sizes[le]??0),0),et=r.connection?y||r.busy?b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4(\uB610\uB294 \uBA48\uCD98 \uB4A4)\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694."):"":"\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC815\uD574 \uC8FC\uC138\uC694 (\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5).";if(!q)return e(z,{children:[e(ee,{title:"AI\uC5D0\uAC8C \uAE30\uC5B5 \uC815\uB9AC \uBD80\uD0C1\uD558\uAE30",hint:b("\uC9C0\uC6B0\uAC70\uB098 \uACE0\uCE60 \uAC83\uC744 \uB9D0\uB85C \uC801\uC73C\uBA74, \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC774 \uBC29\uC758 \uAE30\uC5B5\uB9CC \uC77D\uACE0 \uACE0\uCE60 \uACF3\uC744 \uC801\uC5B4 \uC640\uC694. \uB123\uAE30 \uC804\uC5D0 \uBC14\uAFB8\uAE30 \uC804\uACFC \uD6C4\uB97C \uBCF4\uC5EC \uC8FC\uACE0, \uACE0\uB978 \uAC83\uB9CC \uB123\uC5B4\uC694."),children:Ve?e(z,{children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBD80\uD0C1"}),e("textarea",{class:"textarea mem-area",rows:4,value:u,maxLength:r.limit.askChars,placeholder:"\uBB34\uC5C7\uC744 \uC9C0\uC6B0\uAC70\uB098 \uACE0\uCE60\uC9C0 \uC801\uC5B4 \uC8FC\uC138\uC694. \uCC3E\uC744 \uB9D0\uC740 \uB530\uC634\uD45C\uB85C \uBB36\uC73C\uBA74 \uB354 \uC815\uD655\uD574\uC694.",onInput:A=>p(A.target.value)}),e("span",{class:"field-hint",children:[xe(u.length),"/",xe(r.limit.askChars),"\uC790"]})]}),e("span",{class:"field-label",children:"\uC774\uB807\uAC8C \uC801\uC744 \uC218 \uC788\uC5B4\uC694"}),e("div",{class:"mem-cur-examples",children:hc.map(A=>e("button",{class:"mem-cur-example",onClick:()=>p(A),children:A},A))}),r.uses&&e(me,{label:"AI \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0",value:de,options:[["",`\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0 \uADF8\uB300\uB85C${_e?` (${H(_e)})`:""}`],...M.map(A=>[A.id,H(A)])],onChange:A=>{se(A)},hint:r.uses.own&&!de?"\uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC9C0\uC6CC\uC838\uC11C \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC744 \uC368\uC694.":"\uBD80\uD0C1\uC744 \uC77D\uACE0(\uCC3E\uC544\uBCF4\uAE30) \uACE0\uCE60 \uACF3\uC744 \uC801\uC5B4 \uC624\uB294 \uC77C\uC5D0\uB9CC \uC368\uC694. \uB354 \uB611\uB611\uD55C \uBAA8\uB378\uC744 \uACE0\uB974\uBA74 \uACE0\uCE5C \uAE00\uC774 \uB098\uC544\uC9C0\uACE0, \uADF8\uB9CC\uD07C \uAC12\uC774 \uB4E4\uC5B4\uC694. \uC7A5\uBA74 \uC815\uB9AC \uAC19\uC740 \uB2E4\uB978 \uAE30\uC5B5 \uC77C\uC740 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0 \uADF8\uB300\uB85C\uC608\uC694."}),r.connection?et&&e("p",{class:"mem-note",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uCC3E\uC544\uBCF4\uAE30\uB294 \uD560 \uC218 \uC788\uACE0, \uACE0\uCE60 \uACF3 \uBC1B\uC544 \uC624\uAE30\uC640 \uB123\uAE30\uB294 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4(\uB610\uB294 \uBA48\uCD98 \uB4A4)\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}):e("p",{class:"mem-note warn",children:et}),e("div",{class:"btn-row",children:e("button",{class:"btn primary",disabled:O||!u.trim()||!r.connection,onClick:()=>{G()},children:[e(j,{name:"search"}),f==="plan"?"\uBD80\uD0C1\uC744 \uC77D\uB294 \uC911\u2026":"\uCC3E\uC544\uBCF4\uAE30"]})}),e("span",{class:"field-hint",children:"\uCC3E\uC544\uBCF4\uAE30\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC11C \uC5B4\uB514\uB97C \uC77D\uC744\uC9C0 \uC815\uD574\uC694. \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694."})]}):e("p",{class:"mem-note",children:b("\uC774 \uBC29\uC5D0\uB294 \uC544\uC9C1 \uC815\uB9AC\uD560 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694.")})}),e(ee,{title:"\uD560 \uC218 \uC788\uB294 \uAC83",open:!1,children:e("ul",{class:"mem-list",children:[e("li",{children:b("\uC7A5\uBA74 \xB7 \uCC55\uD130 \xB7 \uD070 \uD750\uB984\uC758 \uAE00(\uC81C\uBAA9, \uC694\uC57D, \uC0AC\uAC74, \uD68C\uC0C1\u2026)\uACFC \uC54C\uAC8C \uB41C \uC0AC\uC2E4, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC758 \uAE00\uC744 \uACE0\uCCD0 \uC4F0\uAC70\uB098 \uC904\uC744 \uC9C0\uC6CC\uC694.")}),e("li",{children:b("\uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC744 \uD1B5\uC9F8\uB85C \uC9C0\uC6B0\uACE0, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uB2EB\uACE0, \uC7A5\uBA74 \xB7 \uCC55\uD130\uB97C \uD68C\uC0C1\uC5D0\uC11C \uBE7C\uC694.")}),e("li",{children:"\uB300\uC0AC\uB294 \uC6D0\uBB38 \uADF8\uB300\uB85C\uB77C \uACE0\uCCD0 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uCC3E\uC744 \uB9D0\uC774 \uB4E0 \uB300\uC0AC\uB97C \uBE84\uC9C0\uB9CC \uACE0\uB97C \uC218 \uC788\uACE0(\uB300\uC0AC\uB9C8\uB2E4 \uB0A8\uAE38 \uC218 \uC788\uC5B4\uC694), \uC0AC\uAC74\uC744 \uC9C0\uC6CC\uB3C4 \uADF8 \uC0AC\uAC74\uC758 \uB2E4\uB978 \uB300\uC0AC\uB294 \uC7A5\uBA74\uC5D0 \uB0A8\uACA8\uC694."}),e("li",{children:"\uC0AC\uB78C \uC774\uB984 \uCE78(\uB4F1\uC7A5, \uB9D0\uD55C \uC0AC\uB78C)\uC740 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694. \uADF8\uAC74 \uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC\uC5D0\uC11C \uD574\uC694."}),e("li",{children:b("\uCC44\uD305 \uBA54\uC2DC\uC9C0\uB294 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC544\uC694.")})]})})]});let Ge=e("p",{class:"mem-note mem-cur-ask",children:[e("small",{class:"field-hint",children:"\uBD80\uD0C1"}),e("span",{children:q.ask})]});if(q.state==="planned"){let A=q.counts,le=(ye,D)=>{V("count","/count",{layers:{[ye]:D}})},Qe=g.trim()!==re;return e(z,{children:[e(ee,{title:"\uC77D\uC744 \uACF3",tools:e(X,{children:q.plan.by==="rule"?"\uADDC\uCE59\uC73C\uB85C \uC815\uD568":"AI\uAC00 \uC815\uD568"}),children:[Ge,q.plan.say&&e("span",{class:"field-hint",children:["\uC774\uB807\uAC8C \uC774\uD574\uD588\uC5B4\uC694: ",q.plan.say]}),q.plan.by==="rule"&&e("p",{class:"mem-note warn",children:"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uC77D\uC744 \uACF3\uC744 \uC815\uD558\uC9C0 \uBABB\uD574\uC11C \uADDC\uCE59\uC73C\uB85C \uC815\uD588\uC5B4\uC694 (\uB530\uC634\uD45C \uC548\uC758 \uB9D0\uC744 \uCC3E\uC744 \uB9D0\uB85C). \uC544\uB798\uC5D0\uC11C \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694."}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uCC3E\uC744 \uB9D0"}),e("div",{class:"mem-alias-row",children:[e("input",{class:"input",value:g,placeholder:"\uC27C\uD45C\uB85C \uB098\uB220 \uC801\uC5B4\uC694",onInput:ye=>h(ye.target.value)}),e("button",{class:"btn small",disabled:O||!Qe,onClick:()=>{V("count","/count",{find:g})},children:"\uB2E4\uC2DC \uC138\uAE30"})]}),e("span",{class:"field-hint",children:["\uC774 \uB9D0\uC774 \uB4E0 \uC870\uAC01\uB9CC \uACE8\uB77C \uC77D\uD600\uC694. \uB450 \uAE00\uC790\uBD80\uD130, ",xe(r.limit.maxTerms),"\uAC1C\uAE4C\uC9C0. \uBC14\uAFB8\uB294 \uBD80\uD0C1\uC774\uBA74 \uBC14\uB00C\uAE30 \uC804 \uB9D0\uB9CC \uC801\uC5B4\uC694."]})]}),e("span",{class:"field-label",children:"\uC5B4\uB514\uB97C \uC77D\uD790\uAE4C\uC694"}),e("div",{class:"mem-cur-layers",children:Ai.map(ye=>{let D=A?.layers[ye]??{total:r.sizes[ye]??0,hit:0,picked:0},Y=q.plan.layers[ye];return D.total?e("div",{class:"mem-cur-layer","data-layer":ye,children:[e("span",{children:[e("b",{children:b(Di[ye])}),e("small",{class:"field-hint",children:Y==="none"?`\uC77D\uC9C0 \uC54A\uC544\uC694 (\uC804\uCCB4 ${xe(D.total)}\uAC1C)`:Y==="all"?`\uC804\uCCB4 ${xe(D.total)}\uAC1C\uB97C \uC77D\uC5B4\uC694`:`\uCC3E\uC744 \uB9D0\uC774 \uB4E0 ${xe(D.hit)}\uAC1C\uB97C \uC77D\uC5B4\uC694 (\uC804\uCCB4 ${xe(D.total)}\uAC1C)`})]}),e(ra,{label:`${b(Di[ye])} \uC77D\uB294 \uBC29\uC2DD`,value:Y,options:[["find","\uCC3E\uC744 \uB9D0\uB9CC"],["all","\uC804\uBD80"],["none","\uC548 \uC77D\uC74C"]],onChange:pe=>pe!==Y&&!O&&le(ye,pe)})]},ye):null})}),!q.plan.find.length&&e("span",{class:"field-hint",children:"\uCC3E\uC744 \uB9D0\uC774 \uC5C6\uC73C\uBA74 '\uCC3E\uC744 \uB9D0\uB9CC'\uC740 \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694 ('\uC548 \uC77D\uC74C'\uC774 \uB3FC\uC694)."}),A&&e("p",{class:`mem-note${A.over?" warn":""}`,children:[A.pieces?e("span",{children:["\uC870\uAC01 ",xe(A.pieces),"\uAC1C(\uAE00 ",xe(A.chars),"\uC790)\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C ",e("b",{children:[xe(A.calls),"\uBC88"]}),"\uC5D0 \uB098\uB220 \uBCF4\uC5EC \uC918\uC694."]}):e("span",{children:"\uC77D\uD790 \uC870\uAC01\uC774 \uC5C6\uC5B4\uC694. \uCC3E\uC744 \uB9D0\uC774\uB098 \uC77D\uC744 \uACF3\uC744 \uBC14\uAFD4 \uC8FC\uC138\uC694."}),A.quotes.lines>0&&e("span",{children:["\uCC3E\uC744 \uB9D0\uC774 \uB4E0 \uB300\uC0AC\uB294 ",xe(A.quotes.lines),"\uC904(\uC7A5\uBA74 ",xe(A.quotes.scenes),"\uAC1C)\uC774\uC5D0\uC694. \uB300\uC0AC\uB294 \uC77D\uD788\uC9C0 \uC54A\uACE0, \uB123\uC744 \uB54C \uBE84\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694."]}),A.over&&e("span",{children:["\uD55C \uBC88\uC5D0 \uC77D\uD790 \uC218 \uC788\uB294 \uC591(",xe(r.limit.maxChars),"\uC790)\uC744 \uB118\uC5B4\uC694. \uCC3E\uC744 \uB9D0\uC744 \uC801\uAC70\uB098 \uC77D\uC744 \uACF3\uC744 \uC904\uC5EC \uC8FC\uC138\uC694."]})]}),et&&e("p",{class:"mem-note warn",children:et}),e("span",{class:"field-hint",children:"\uBC1B\uC544 \uC640\uB3C4 \uAE30\uC5B5\uC740 \uC544\uC9C1 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFB8\uAE30 \uC804\uACFC \uD6C4\uB97C \uBCF4\uACE0 \uB123\uC744 \uAC83\uC744 \uACE8\uB77C\uC694."})]}),e("div",{class:"mem-bulk mem-cur-bar",children:[e("span",{children:A?A.pieces?`\uC870\uAC01 ${xe(A.pieces)}\uAC1C \xB7 \uAE30\uC5B5 \uBAA8\uB378 \uD638\uCD9C ${xe(A.calls)}\uBC88`:A.quotes.lines?`\uC77D\uD790 \uC870\uAC01\uC740 \uC5C6\uACE0, \uBE84 \uC218 \uC788\uB294 \uB300\uC0AC ${xe(A.quotes.lines)}\uC904`:"\uC77D\uD790 \uC870\uAC01\uC774 \uC5C6\uC5B4\uC694":"\uC138\uB294 \uC911\u2026"}),e("button",{class:"btn small ghost",disabled:O,onClick:()=>{ue()},children:"\uBD80\uD0C1 \uB2E4\uC2DC \uC4F0\uAE30"}),e("button",{class:"btn primary small",disabled:O||!!et||!A||A.over||!A.pieces&&!A.quotes.lines,onClick:()=>{Ce("run","/run")},children:[e(j,{name:"wand"}),f==="run"?"\uC2DC\uC791\uD558\uB294 \uC911\u2026":"\uACE0\uCE60 \uACF3 \uBC1B\uC544 \uC624\uAE30"]})]})]})}if(Z){let A=r.job,le=A.total?Math.round(A.done/A.total*100):0;return e(z,{children:e(ee,{title:"\uACE0\uCE60 \uACF3\uC744 \uBC1B\uC544 \uC624\uB294 \uC911",children:[Ge,e("div",{class:"mem-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":A.total,"aria-valuenow":A.done,children:e("span",{style:{width:`${le}%`}})}),e("span",{class:"field-hint",children:["\uBB36\uC74C ",xe(A.done),"/",xe(A.total)," \xB7 \uAE30\uC5B5 \uBAA8\uB378 \uD638\uCD9C ",xe(A.calls),"\uBC88",W?` \xB7 \uC9C0\uAE08\uAE4C\uC9C0 \uACE0\uCE60 \uC870\uAC01 ${xe(W.pieces)}\uAC1C`:""]}),e("div",{class:"btn-row",children:e("button",{class:"btn",disabled:f==="stop",onClick:()=>{Ce("stop","/stop")},children:[e(j,{name:"stop"}),f==="stop"?"\uBA48\uCD94\uB294 \uC911\u2026":"\uBA48\uCD94\uAE30"]})}),e("span",{class:"field-hint",children:"\uB2E4\uB978 \uD0ED\uC744 \uBCF4\uAC70\uB098 \uC11C\uC7AC\uB97C \uB2EB\uC544\uB3C4 \uACC4\uC18D \uBC1B\uC544 \uC640\uC694. \uBA48\uCD94\uBA74 \uBC1B\uC740 \uB370\uAE4C\uC9C0 \uB0A8\uACE0, \uC774\uC5B4\uC11C \uBC1B\uC744 \uC218 \uC788\uC5B4\uC694."})]})})}if(q.state==="applied"&&q.applied){let A=q.applied,le=q.left,Qe=$n(A.counts,!0),ye=le&&(le.lines||le.quotes||le.evidence||le.names);return e(z,{children:e(ee,{title:"\uAE30\uC5B5\uC5D0 \uB123\uC5C8\uC5B4\uC694",children:[Ge,e("p",{class:"mem-note",children:[e("span",{children:Qe||"\uBC14\uB010 \uAC83\uC774 \uC5C6\uC5B4\uC694."}),A.skipped>0&&e("span",{children:["\uBC1B\uC544 \uC628 \uB4A4\uC5D0 \uAE00\uC774 \uB2EC\uB77C\uC9C4 ",xe(A.skipped),"\uACF3\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC558\uC5B4\uC694."]}),A.held>0&&e("span",{children:["\uCC3E\uC744 \uB9D0\uC774 \uC5C6\uB294 \uC904 ",xe(A.held),"\uAC1C\uB294 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694."]}),A.left>0&&e("span",{children:["\uACE0\uB974\uC9C0 \uC54A\uC740 \uC870\uAC01 ",xe(A.left),"\uAC1C\uB294 \uADF8\uB300\uB85C\uC608\uC694."]})]}),ye?e(z,{children:[e("span",{class:"field-label",children:"\uCC3E\uC744 \uB9D0\uC774 \uC544\uC9C1 \uB0A8\uC740 \uACF3"}),e("ul",{class:"mem-list",children:[le.lines>0&&e("li",{children:["\uACE0\uCE60 \uC218 \uC788\uB294 \uAE00 ",xe(le.lines),"\uC904 (",le.pieces.slice(0,12).join(", "),le.pieces.length>12?" \u2026":"","). \uACE0\uB974\uC9C0 \uC54A\uC558\uAC70\uB098 AI\uAC00 \uADF8\uB300\uB85C \uB454 \uACF3\uC774\uC5D0\uC694. \uAC19\uC740 \uBD80\uD0C1\uC744 \uD55C \uBC88 \uB354 \uD558\uBA74 \uB0A8\uC740 \uC870\uAC01\uB9CC \uC77D\uD600\uC694."]}),le.quotes>0&&e("li",{children:["\uB300\uC0AC ",xe(le.quotes),"\uC904. \uB300\uC0AC\uB294 \uC6D0\uBB38 \uADF8\uB300\uB85C\uB77C \uBE7C\uAE30\uB9CC \uD560 \uC218 \uC788\uC5B4\uC694."]}),le.evidence>0&&e("li",{children:["\uADFC\uAC70 \uBB38\uC7A5 ",xe(le.evidence),b("\uAC1C. \uD654\uBA74\uC5D0\uB9CC \uBCF4\uC774\uACE0 \uB2F5\uC7A5\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694.")]}),le.names>0&&e("li",{children:["\uC0AC\uB78C \uC774\uB984 \uCE78 ",xe(le.names),"\uACF3."," ",e("button",{class:"mem-inline",onClick:()=>i({tab:"names"}),children:"\uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC"}),"\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694."]})]})]}):q.plan.find.length>0&&e("span",{class:"field-hint",children:["\uCC3E\uC744 \uB9D0(",q.plan.find.join(", "),b(")\uC740 \uC774\uC81C \uB2F5\uC7A5\uC5D0 \uB4E4\uC5B4\uAC00\uB294 \uAE30\uC5B5\uC5D0 \uB0A8\uC544 \uC788\uC9C0 \uC54A\uC544\uC694.")]}),e("span",{class:"field-hint",children:b("\uCC44\uD305 \uBA54\uC2DC\uC9C0\uB294 \uADF8\uB300\uB85C\uC608\uC694. \uC9C0\uB09C \uBA54\uC2DC\uC9C0 \uC6D0\uBB38\uC774 \uD68C\uC0C1\uC73C\uB85C \uB4E4\uC5B4\uAC08 \uB54C\uB294 \uC608\uC804 \uB9D0\uC774 \uBCF4\uC77C \uC218 \uC788\uC5B4\uC694. \uAE30\uC5B5\uC744 \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD558\uBA74 \uC774\uBC88\uC5D0 \uACE0\uCE5C \uAC83\uC740 \uC0AC\uB77C\uC838\uC694.")}),e("div",{class:"btn-row",children:[e("button",{class:"btn primary",disabled:O,onClick:()=>{V("clear","/clear").then(D=>D&&p(""))},children:"\uC0C8 \uBD80\uD0C1 \uC4F0\uAE30"}),e("button",{class:"btn",disabled:O||!A.snapshot||y,onClick:()=>{we()},children:[e(j,{name:"undo"}),f==="undo"?"\uB418\uB3CC\uB9AC\uB294 \uC911\u2026":"\uB418\uB3CC\uB9AC\uAE30"]})]}),!A.snapshot&&e("span",{class:"field-hint",children:"\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8\uC744 \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC11C \uC5EC\uAE30\uC11C\uB294 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB2E4\uC74C\uC5D0 \uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uB123\uAE30 \uC804\uC5D0 '\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uCF1C \uC8FC\uC138\uC694."})]})})}let ge=q.state!=="ready",ot=!ve.length&&!B.length,ct=new Set(ve.filter(A=>A.op==="close"&&!R.skip.has(A.id)).map(A=>A.id)),pt=ct.size&&!ge&&a?a.filter(A=>A.status==="open"&&!A.plan&&!A.mergedInto&&!ct.has(A.id)):[],Ye=ve.slice(0,k),ze=ve.length>0&&ve.every(A=>!R.skip.has(A.id));return e(z,{children:[e(ee,{title:ge?"\uBC1B\uC740 \uB370\uAE4C\uC9C0\uC758 \uACE0\uCE60 \uACF3":"\uACE0\uCE60 \uACF3",count:W?`\uC870\uAC01 ${xe(W.pieces)}\uAC1C`:void 0,children:[Ge,ge&&e("p",{class:"mem-note warn",children:[e("span",{children:q.error?q.error:"\uBC1B\uC544 \uC624\uB2E4\uAC00 \uBA48\uCDC4\uC5B4\uC694."}),W&&W.read>0&&e("span",{children:["\uC870\uAC01 ",xe(W.read),"\uAC1C\uAE4C\uC9C0 \uC77D\uC5C8\uC5B4\uC694. \uC774\uC5B4\uC11C \uBC1B\uC73C\uBA74 \uC77D\uC740 \uC870\uAC01\uC740 \uB2E4\uC2DC \uC77D\uD788\uC9C0 \uC54A\uC544\uC694."]})]}),W&&(W.rejected>0||W.failed>0)&&e("span",{class:"field-hint",children:[W.rejected>0?`\uBC1B\uC744 \uC218 \uC5C6\uB294 \uACE0\uCE68 ${xe(W.rejected)}\uAC1C\uB294 \uBC84\uB838\uC5B4\uC694 (\uC5C6\uB294 \uC904, \uC9C0\uC6B8 \uC218 \uC5C6\uB294 \uC904, \uB108\uBB34 \uAE34 \uAE00 \uAC19\uC740 \uAC83). `:"",W.failed>0?`\uC870\uAC01 ${xe(W.failed)}\uAC1C\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC758 \uB2F5\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.`:""]}),ot?e("p",{class:"mem-note",children:ge?"\uC544\uC9C1 \uBC1B\uC740 \uACE0\uCE60 \uACF3\uC774 \uC5C6\uC5B4\uC694.":"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE0\uCE60 \uACF3\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uBD80\uD0C1\uC744 \uB354 \uB610\uB837\uD558\uAC8C \uC801\uAC70\uB098, \uCC3E\uC744 \uB9D0\uACFC \uC77D\uC744 \uACF3\uC744 \uBC14\uAFD4 \uBCF4\uC138\uC694."}):e(z,{children:[B.length>0&&W&&e("div",{class:"mem-cur-opt",children:[e(ma,{label:`\uCC3E\uC744 \uB9D0\uC774 \uB4E0 \uB300\uC0AC ${xe(W.quotes)}\uC904 \uBE7C\uAE30`,sub:"\uB300\uC0AC\uB294 \uC6D0\uBB38\uC774\uB77C \uACE0\uCCD0 \uC4F0\uC9C0 \uC54A\uACE0 \uBE7C\uAE30\uB9CC \uD574\uC694. \uCC3E\uC744 \uB9D0\uC774 \uB2E4\uB978 \uB0B1\uB9D0 \uC18D\uC5D0 \uB4E0 \uB300\uC0AC\uB3C4 \uC7A1\uD788\uB2C8, \uB0A8\uAE38 \uB300\uC0AC\uB294 \uCCB4\uD06C\uB97C \uD480\uC5B4 \uC8FC\uC138\uC694.",checked:R.quotes,onChange:A=>oe(le=>le.quotes=A)}),e("details",{class:`mem-cur-quotes${R.quotes?"":" held"}`,open:W.quotes<=12,children:[e("summary",{class:"mem-inline",children:"\uBE7C\uB294 \uB300\uC0AC \uBCF4\uAE30"}),B.map(A=>e("div",{class:`mem-cur-line${R.skip.has(A.scene)?" held":""}`,children:[e("small",{class:"field-hint",children:[A.scene," ",A.title]}),A.drops.map(le=>{let Qe=Ii(A.scene,le),ye=!R.keep.has(Qe);return e("span",{class:"mem-cur-quote",children:[e(da,{label:`${A.scene}\uC758 \uB300\uC0AC \uBE7C\uAE30: ${le.text.slice(0,30)}`,checked:ye,onChange:()=>oe(D=>ye?D.keep.add(Qe):D.keep.delete(Qe))}),ye?e("s",{children:le.text}):e("span",{children:le.text})]},Qe)})]},A.scene))]})]}),W&&W.off>0&&e("div",{class:"mem-cur-opt",children:e(ma,{label:`\uCC3E\uC744 \uB9D0\uC774 \uC5C6\uB294 \uC904 ${xe(W.off)}\uAC1C\uB3C4 \uB123\uAE30`,sub:"AI\uAC00 \uCC3E\uC744 \uB9D0\uC774 \uC5C6\uB294 \uC904\uB3C4 \uACE0\uCCD0 \uC654\uC5B4\uC694. '\uCC3E\uC744 \uB9D0 \uC5C6\uC74C' \uD45C\uC2DC\uAC00 \uBD99\uC740 \uC904\uC774\uC5D0\uC694. \uB044\uBA74 \uADF8 \uC904\uC740 \uB123\uC9C0 \uC54A\uC544\uC694.",checked:R.loose,onChange:A=>oe(le=>le.loose=A)})}),e("div",{class:"mem-cur-opt",children:e(ma,{label:"\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30",sub:"\uCF1C\uBA74 \uB123\uAE30 \uC9C1\uC804\uC758 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACA8\uC11C, \uB123\uC740 \uB4A4\uC5D0 '\uB418\uB3CC\uB9AC\uAE30'\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694. \uB044\uBA74 \uB123\uC740 \uAC83\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",checked:F,onChange:C})}),ct.size>0&&!ge&&a&&e("p",{class:"mem-note mem-cur-stay",children:pt.length?e("span",{children:["\uB2EB\uC9C0 \uC54A\uACE0 \uC5F4\uC5B4 \uB450\uB294 \uC77C ",xe(pt.length),"\uAC1C: ",pt.slice(0,8).map(A=>A.title).join(" \xB7 "),pt.length>8?` \u2026 \uC678 ${xe(pt.length-8)}\uAC1C`:""]}):e("span",{children:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uBAA8\uB450 \uB2EB\uC544\uC694. \uC5F4\uC5B4 \uB450\uB294 \uC77C\uC774 \uC5C6\uC5B4\uC694."})}),ve.length>0&&e("div",{class:"btn-row",children:[e("button",{class:"btn small ghost",onClick:()=>oe(A=>ze?ve.forEach(le=>A.skip.add(le.id)):A.skip.clear()),children:ze?"\uBAA8\uB450 \uBE7C\uAE30":"\uBAA8\uB450 \uACE0\uB974\uAE30"}),e("span",{class:"field-hint",children:"\uC870\uAC01\uB9C8\uB2E4 \uB123\uC744\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694."})]}),e("div",{class:"mem-rows",children:Ye.map(A=>e(xc,{item:A,on:!R.skip.has(A.id),loose:R.loose,onToggle:()=>oe(le=>le.skip.has(A.id)?le.skip.delete(A.id):le.skip.add(A.id))},A.id))}),ve.length>k&&e("button",{class:"btn small",onClick:()=>x(k+ba*2),children:["\uB354 \uBCF4\uAE30 (\uB0A8\uC740 ",xe(ve.length-k),"\uAC1C)"]})]}),(y||r.busy)&&e("p",{class:"mem-note warn",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uB123\uAE30\uC640 \uC774\uC5B4\uC11C \uBC1B\uAE30\uB294 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4(\uB610\uB294 \uBA48\uCD98 \uB4A4)\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}),ge&&!r.connection&&e("p",{class:"mem-note warn",children:"\uC774\uC5B4\uC11C \uBC1B\uC73C\uB824\uBA74 \uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC815\uD574 \uC8FC\uC138\uC694 (\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5)."})]}),e("div",{class:"mem-bulk mem-cur-bar",children:[e("span",{children:he&&$n(he)?$n(he):"\uB123\uC744 \uAC83\uC744 \uACE8\uB77C \uC8FC\uC138\uC694"}),e("button",{class:"btn small ghost",disabled:O,onClick:()=>{ue()},children:"\uBC84\uB9AC\uAE30"}),ge&&e("button",{class:"btn small",disabled:O||!!et,onClick:()=>{Ce("run","/run",{resume:!0})},children:"\uC774\uC5B4\uC11C \uBC1B\uAE30"}),e("button",{class:"btn primary small",disabled:O||y||r.busy||!he||!$n(he),onClick:()=>{Je()},children:[e(j,{name:"check"}),"\uB123\uAE30"]})]})]})}var wc=["all","blank","name","other","cross","manual","soft","turn"],Ni={none:"\uAE30\uC900 \uC5C6\uC74C",split:"\uC55E\uB4A4\uAC00 \uC5C7\uAC08\uB9BC",crowd:"\uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uC74C",stop:"\uBB38\uB2E8 \uC548\uC774 \uC5C7\uAC08\uB9BC",mixed:"\uC11C\uC220\uC774 \uC11E\uC778 \uBB38\uB2E8",mine:"\uB0B4 \uAE00",alone:"\uC774\uC5B4\uC9C0\uB294 \uB300\uC0AC \uC5C6\uC74C",paragraph:"\uBB38\uB2E8\uC744 \uBABB \uB098\uB214",stale:"\uC6D0\uBB38\uC5D0\uC11C \uBABB \uCC3E\uC74C",ruled:"\uC774\uB984\uD45C \xB7 \uC606 \uC11C\uC220"},Cc=t=>`${Ni[t.r]??t.r}${t.r==="crowd"&&t.n?.length?`(${t.n.join(", ")})`:""}`,_c=100,be=t=>t.toLocaleString("ko-KR"),Pi=t=>`lite-quote-review:${t}`,Cs=new Map;function Sc(t){try{let n=JSON.parse(localStorage.getItem(Pi(t))||"null");if(n&&typeof n=="object")return{filter:wc.includes(n.filter)?n.filter:"all",by:typeof n.by=="string"?n.by:null,from:typeof n.from=="number"&&Number.isFinite(n.from)&&n.from>=0?Math.floor(n.from):0}}catch{}return{filter:"all",by:null,from:0}}var _s={user:"\uB0B4 \uAE00",assistant:"\uB2F5\uC7A5",narrator:"\uD574\uC124"},Fi=t=>rs()?"\uCC55\uD130":_s[t];function Oi(){let{chatId:t,info:n,act:a,busy:s,staleStore:i}=J(),[o,r]=w(()=>Sc(t)),[l,m]=w(null),[c,f]=w(null),[d,u]=w(!1),[p,g]=w(()=>new Map(Cs.get(t)??[])),[h,k]=w(null),[x,E]=w(null),[_,v]=w({}),y=Ie(0),I=Ie(null),M=Ke(n),S=rs(),[F,K]=w(null),[C,H]=w(null),[de,_e]=w(!1),[se,ne]=w(null),[q,Z]=w(null),[P,re]=w(null),V=async(D,Y=!1)=>{let pe=++y.current;u(!0);try{let Se=`filter=${D.filter}${D.filter==="name"&&D.by?`&by=${ke(D.by)}`:""}&from=${D.from}&limit=${_c}`,Te=await $.get(ie(t,`/quotes?${Se}`));if(pe!==y.current)return;m(Te),f(null),Y&&I.current?.scrollIntoView({block:"start"})}catch(Se){pe===y.current&&f(Se instanceof Error?Se.message:String(Se))}finally{pe===y.current&&u(!1)}},Ce=Ie(!0);Q(()=>{V(o,!Ce.current),Ce.current=!1,k(null),E(null);try{localStorage.setItem(Pi(t),JSON.stringify(o))}catch{}},[t,o.filter,o.by,o.from]);let R=Ie(M);Q(()=>{R.current&&!M&&V(o),R.current=M},[M]),Q(()=>{p.size?Cs.set(t,p):Cs.delete(t)},[p,t]),Q(()=>{let D=!0;return $.get(ie(t,"/story-tags")).then(Y=>D&&K(Y)).catch(()=>D&&K(null)),()=>{D=!1}},[t,S,M]);let oe=D=>r(Y=>({...Y,...D})),ve=D=>D?l?.personas.includes(D)?"me":l?.cast.includes(D)?"cast":"other":"blank",B=(D,Y)=>{g(pe=>{let Se=pe.has(D.k)?pe.get(D.k).was:D.by,Te=new Map(pe);return Se===Y?Te.delete(D.k):Te.set(D.k,{by:Y,was:Se}),Te}),k(null),E(null)},W=async D=>{v(Y=>({...Y,[D.k]:"loading"}));try{let Y=await $.get(ie(t,`/quotes/around?k=${ke(D.k)}`));v(pe=>({...pe,[D.k]:Y}))}catch{v(Y=>({...Y,[D.k]:"failed"}))}},he=async()=>{if(!p.size)return;let D=[...p].map(([Te,Re])=>({k:Te,by:Re.by,was:Re.was})),Y=0,pe=0;if(!await a(async()=>{for(let Te=0;Te<D.length;Te+=400){let Re=await $.post(ie(t,"/quotes/speakers"),{set:D.slice(Te,Te+400)});Y+=Re.changed,pe+=Re.missed+Re.conflict}},void 0,["info"])){V(o);return}g(new Map),i(),ae(pe?`${be(Y)}\uC904\uC744 \uACE0\uCCE4\uC5B4\uC694. ${be(pe)}\uC904\uC740 \uADF8 \uC0AC\uC774\uC5D0 \uBC14\uB00C\uC5B4\uC11C \uADF8\uB300\uB85C \uB450\uC5C8\uC5B4\uC694.`:`${be(Y)}\uC904\uC744 \uACE0\uCCE4\uC5B4\uC694.`),await V(o)},O=async(D,Y,pe)=>{let Se=null;if(!await a(async()=>{Se=await $.post(ie(t,"/story-tags"),{...D===void 0?{}:{pov:D},...Y?{names:Y}:{},...pe===void 0?{}:{loose:pe}})},void 0,["info"])||!Se)return;let Re=Se;K(Re),H(Re.result??null),_e(!1),ne(null),Z(null),re(null),i(),await V(o)},G=()=>{a(()=>$.post(ie(t,"/speakers/recheck"),{}),"\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uB97C AI\uC5D0\uAC8C \uBB3B\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uB05D\uB098\uBA74 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uC694.",["info"])},ue=async D=>{let Y=`\uC544\uC9C1 \uBB3B\uC9C0 \uC54A\uC740 ${be(D)}\uC904\uB9CC \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uAC00\uB824 \uB2EC\uB77C\uACE0 \uAE30\uC5B5 \uBAA8\uB378\uC744 ${be(Math.ceil(D/16))}\uBC88\uCBE4 \uBD88\uB7EC\uC694(\uB2F5\uC774 \uBAA8\uC790\uB780 \uC904\uC740 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uC11C, \uB9CE\uC73C\uBA74 \uADF8 \uB450 \uBC30). \uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC740 '\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C' \uADF8\uB300\uB85C\uC608\uC694. ${Ft}`;await te("\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C AI\uB85C \uCC44\uC6B8\uAE4C\uC694?",{body:Y,ok:"\uCC44\uC6B0\uAE30"})&&await a(()=>$.post(ie(t,"/speakers/recheck"),{once:!0}),"\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uB97C AI\uC5D0\uAC8C \uBB3B\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uB05D\uB098\uBA74 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uC694.",["info"])},Je=async()=>{let D=null;if(!await a(async()=>{D=await $.post(ie(t,"/speakers/turns"),{})},void 0,["info"])||!D)return;let pe=D,Se=[pe.filled?`${be(pe.filled)}\uC904\uC744 \uCC44\uC6E0\uC5B4\uC694`:"",pe.changed?`${be(pe.changed)}\uC904\uC744 \uACE0\uCCE4\uC5B4\uC694`:"",pe.cleared?`${be(pe.cleared)}\uC904\uC740 \uB3C4\uB85C \uBE44\uC6E0\uC5B4\uC694`:""].filter(Boolean);ae(Se.length?`\uB0B4\uC7A5 \uC9C0\uCE68\uC73C\uB85C ${Se.join(" \xB7 ")}.`:"\uB0B4\uC7A5 \uC9C0\uCE68\uC73C\uB85C \uC0C8\uB85C \uCC44\uC6B8 \uC904\uC774 \uC5C6\uC5C8\uC5B4\uC694. \uB0A8\uC740 \uC904\uC740 \uC55E\uB4A4\uAC00 \uB9DE\uC9C0 \uC54A\uAC70\uB098, \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uB358 \uC790\uB9AC\uC608\uC694."),i(),await V(o)};if(!l)return c?e("p",{class:"mem-note warn",children:["\uB300\uC0AC\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",c,e("button",{class:"btn small",onClick:()=>{V(o)},children:"\uB2E4\uC2DC \uC77D\uAE30"})]}):e("div",{class:"loading",children:"\uB300\uC0AC\uB97C \uBAA8\uC73C\uB294 \uC911\u2026"});let we=n?.speakerGaps,Ve=l.counts,et=(D,Y=null)=>l.filter===D&&(D!=="name"||l.by===Y),Ge=(D,Y,pe,Se=null)=>Y>0||et(pe,Se)?e("button",{class:"chip","aria-pressed":et(pe,Se),onClick:()=>oe({filter:pe,by:Se,from:0}),children:[D," ",e("b",{children:be(Y)})]},`${pe}:${Se??""}`):null,ge=l.names.filter(D=>D.side!=="other"),ot=[...new Set([...l.cast,...l.personas,...l.names.map(D=>D.name)])].slice(0,10),ct=Math.max(1,Math.ceil(l.total/l.limit)),pt=Math.floor(l.from/l.limit),Ye=l.total>l.limit&&e("div",{class:"mem-q-pager",children:[e("button",{class:"btn small",disabled:d||l.from===0,onClick:()=>oe({from:Math.max(0,l.from-l.limit)}),children:[e(j,{name:"back"}),"\uC774\uC804"]}),e("select",{class:"select","aria-label":"\uCABD \uACE0\uB974\uAE30",value:String(pt),onChange:D=>oe({from:Number(D.target.value)*l.limit}),children:Array.from({length:ct},(D,Y)=>e("option",{value:String(Y),children:[be(Y*l.limit+1),"\u2013",be(Math.min(l.total,(Y+1)*l.limit))]},Y))}),e("button",{class:"btn small",disabled:d||l.from+l.items.length>=l.total,onClick:()=>oe({from:l.from+l.limit}),children:["\uB2E4\uC74C",e(j,{name:"next"})]})]}),ze=D=>{let Y=D.filled+D.changed,pe=`\uB0A8\uC740 \uBE48\uCE78\uC740 ${be(D.blank)}\uC904\uC774\uC5D0\uC694${D.held?` (\uC9C1\uC811 \uACE0\uCE5C \uC7A5\uBA74\uC758 ${be(D.held)}\uC904\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC558\uC5B4\uC694)`:""}.`,Se=D.renamed?`\uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uD45C\uAE30\uB85C \uC801\uD600 \uC788\uB358 ${be(D.renamed)}\uC904\uC740 \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDC4\uC5B4\uC694.`:"";if(!Y&&!D.emptied)return`${Se?`${Se} `:""}\uC0C8\uB85C \uCC44\uC6B8 \uC904\uC774 \uC5C6\uC5C8\uC5B4\uC694. ${pe}`;let Te=[D.by.i?`I said ${be(D.by.i)}\uC904`:"",D.by.name?`\uC774\uB984 \uB9D0\uAF2C\uB9AC ${be(D.by.name)}\uC904`:"",D.by.pronoun?`he\xB7she ${be(D.by.pronoun)}\uC904`:"",D.by.paragraph?`\uAC19\uC740 \uBB38\uB2E8 ${be(D.by.paragraph)}\uC904`:"",D.by.other?`\uADF8 \uBC16\uC758 \uADDC\uCE59 ${be(D.by.other)}\uC904`:""].filter(Boolean);return[Y?`${Te.join(" \xB7 ")}, \uBAA8\uB450 ${be(Y)}\uC904\uC758 \uD654\uC790\uB97C \uCC44\uC6E0\uC5B4\uC694${D.changed?` (${be(D.changed)}\uC904\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uC801\uD600 \uC788\uB358 \uAC83\uC744 \uBC14\uB85C\uC7A1\uC558\uC5B4\uC694)`:""}.`:"",D.emptied?`\uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6E0\uB358 ${be(D.emptied)}\uC904\uC740 \uBE44\uC6E0\uC5B4\uC694.`:"",Se,pe].filter(Boolean).join(" ")},A=s||M||l.busy||p.size>0,le=(()=>{if(!F||!(F.pov!==null||Object.keys(F.names??{}).length>0)&&(S?F.found===0:!((F.found??0)>0)))return null;let Y=F.guess,pe=F.pov===null||de,Se=Y?.name?Y.named.find(ce=>ce.name===Y.name):null,Te=(F.tagNames??[]).filter(ce=>!ce.to||ce.name===q),Re=(F.tagNames??[]).filter(ce=>ce.to&&ce.name!==q),De=F.linkable??[],je=(P??"").trim().slice(0,40),tt=F.held??null,xt=tt?[tt.why.stranger?`\uB458\uB808\uC5D0 \uC774\uB984 \uC5C6\uB294 \uC0AC\uB78C ${be(tt.why.stranger)}\uC904`:"",tt.why.name?`\uB458\uB808\uC5D0 \uB2E4\uB978 \uC774\uB984 ${be(tt.why.name)}\uC904`:"",tt.why.cand?`\uADF8 \uC790\uB9AC\uC5D0 \uC0AC\uB78C\uC774 \uC5EC\uB7FF ${be(tt.why.cand)}\uC904`:""].filter(Boolean).join(" \xB7 "):"";return e("div",{class:"mem-note mem-q-tags",role:"group","aria-label":"\uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30",children:[e("b",{children:"\uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30"}),pe?e(z,{children:[e("span",{children:b(`\uC601\uC5B4\uB85C \uC4F0\uC778 \uAE00\uC5D0\uC11C "\u2026," I said \xB7 "\u2026," \uC774\uB984 said \uCC98\uB7FC \uB9D0\uAF2C\uB9AC\uAC00 \uC801\uD78C \uB300\uC0AC\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uACE0 \uBC14\uB85C \uCC44\uC6CC\uC694. \uBA3C\uC800 \uC774 \uBC29\uC758 '\uB098'(I)\uAC00 \uB204\uAD6C\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694. \uAE00\uC5D0 \uC601\uC5B4 \uC774\uB984\uC73C\uB85C \uC801\uD600 \uC788\uC5B4\uB3C4 \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDB0 \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uC904\uC758 \uD654\uC790\uB294 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694(\uC774\uB984\uC758 \uD45C\uAE30\uB9CC \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDB0\uC694).`)}),Y?.name?e("span",{class:"field-hint",children:Y.from==="lines"?`\uC9D0\uC791: ${Y.name} (\uC774\uBBF8 \uC801\uD78C \uD654\uC790\uB97C \uBCF4\uBA74 I \uB9D0\uAF2C\uB9AC ${be(Y.lines??0)}\uC904\uC774 \uC774 \uC774\uB984\uC774\uC5D0\uC694)`:`\uC9D0\uC791: ${Y.name} (I \uB9D0\uAF2C\uB9AC ${be(Y.i)}\uAC1C \xB7 \uC774 \uC774\uB984\uC774 \uC8FC\uC5B4\uC778 \uB9D0\uAF2C\uB9AC ${be(Se?.n??0)}\uAC1C)`}):Y?.third?e("span",{class:"field-hint",children:"I \uB9D0\uAF2C\uB9AC\uAC00 \uAC70\uC758 \uC5C6\uC5B4\uC694. '\uB098'\uAC00 \uC5C6\uB294 3\uC778\uCE6D \uAE00\uC774\uBA74 ''\uB098' \uC5C6\uC74C'\uC744 \uACE8\uB77C\uC694."}):null,e("div",{class:"chips",role:"group","aria-label":b("\uC774 \uBC29\uC758 '\uB098' \uACE0\uB974\uAE30"),children:[F.people.map(ce=>e("button",{class:"chip","aria-pressed":F.pov===ce,disabled:A,onClick:()=>{O(ce)},children:[ce,Y?.name===ce?" \xB7 \uC9D0\uC791":""]},ce)),e("button",{class:"chip","aria-expanded":se!==null,disabled:A,onClick:()=>ne(se===null?"":null),children:"\uB2E4\uB978 \uC774\uB984\u2026"}),e("button",{class:"chip","aria-pressed":F.pov==="",disabled:A,onClick:()=>{O("")},children:"'\uB098' \uC5C6\uC74C (3\uC778\uCE6D)"})]}),se!==null&&e("div",{class:"mem-q-type",children:[e(U,{label:"'\uB098'\uC758 \uC774\uB984",value:se,onValue:ne,placeholder:"\uC774\uB984\uC744 \uC801\uC5B4\uC694",maxLength:40}),e("button",{class:"btn small primary",disabled:A||!se.trim(),onClick:()=>{O(se.trim().slice(0,40))},children:"\uC774 \uC774\uB984\uC73C\uB85C"})]}),F.pov!==null&&e("button",{class:"btn small ghost",onClick:()=>{_e(!1),ne(null)},children:"\uADF8\uB300\uB85C \uB450\uAE30"})]}):e(z,{children:[e("span",{children:[b("\uC774 \uBC29\uC758 '\uB098'(I)"),": ",e("b",{children:F.pov||"\uC5C6\uC74C (3\uC778\uCE6D)"})," \xB7 \uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6CC \uB454 \uB300\uC0AC ",be(F.counts.auto),"\uC904",F.counts.pronoun+F.counts.paragraph>0?` (he\xB7she ${be(F.counts.pronoun)}\uC904 \xB7 \uAC19\uC740 \uBB38\uB2E8 ${be(F.counts.paragraph)}\uC904\uC740 \uB35C \uD655\uC2E4\uD574\uC694)`:""]}),Te.map(ce=>e("div",{class:"mem-q-tags-ask",role:"group","aria-label":`${ce.name} \uACE0\uB974\uAE30`,children:[e("span",{children:[ce.where==="lines"?`\uB300\uC0AC ${be(ce.n)}\uC904\uC5D0 \uD654\uC790\uB098 \uC0C1\uB300\uB85C '${ce.name}' \uC774\uB984\uC774 \uC801\uD600 \uC788\uC5B4\uC694. \uC774 \uC774\uB984\uC740 \uB204\uAD6C\uC778\uAC00\uC694?`:`\uAE00\uC5D0 '${ce.name} said'\uCC98\uB7FC ${ce.name} \uB9D0\uAF2C\uB9AC\uAC00 ${be(ce.n)}\uBC88 \uB098\uC640\uC694. \uC774 \uC774\uB984\uC740 \uB204\uAD6C\uC778\uAC00\uC694?`,ce.suggest?` (\uC9D0\uC791: ${ce.suggest})`:""]}),e("div",{class:"chips",children:[[...F.people.filter(it=>it!==F.pov),...F.people.filter(it=>it===F.pov)].map(it=>e("button",{class:"chip","aria-pressed":ce.to===it,disabled:A,onClick:()=>{O(void 0,{[ce.name]:it})},children:[it,ce.suggest===it?" \xB7 \uC9D0\uC791":""]},it)),e("button",{class:"chip","aria-pressed":ce.to===ce.name,disabled:A,onClick:()=>{O(void 0,{[ce.name]:ce.name})},children:["\uCE74\uB4DC\uC5D0 \uC5C6\uB294 \uC0AC\uB78C (",ce.name," \uADF8\uB300\uB85C)"]}),ce.name===q&&e("button",{class:"chip",onClick:()=>Z(null),children:"\uADF8\uB300\uB85C \uB450\uAE30"})]})]},ce.name)),Re.length>0&&e("div",{class:"mem-q-tags-links",children:Re.map(ce=>e("span",{class:"mem-q-tags-linked",children:[e("span",{children:["\uAE00\uC758 ",ce.name," \u2192 ",e("b",{children:ce.to}),ce.auto?" (\uBE44\uC2B7\uD55C \uC774\uB984\uC774\uB77C \uC800\uC808\uB85C \uC774\uC5C8\uC5B4\uC694)":""]}),e("button",{class:"btn small ghost",disabled:A,onClick:()=>Z(ce.name),children:"\uBC14\uAFB8\uAE30"})]},ce.name))}),(F.counts.respell??0)>0&&e("span",{class:"mem-q-tags-respell",role:"status",children:["\uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uD45C\uAE30(\uAE00\uC758 \uC774\uB984 \xB7 \uCE74\uB4DC\uC758 \uC774\uB984)\uB85C \uC801\uD78C \uB300\uC0AC\uAC00 ",be(F.counts.respell??0),"\uC904 \uC788\uC5B4\uC694. '\uC9C0\uAE08 \uB2E4\uC2DC \uCC44\uC6B0\uAE30'\uB97C \uB204\uB974\uBA74 \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDB0\uC694."]}),F.loose?e("div",{class:"mem-q-tags-held",role:"group","aria-label":"he \xB7 she \uCC44\uC6B0\uB294 \uBC29\uC2DD",children:[e("span",{children:[b("\uC774 \uBC29\uC740")," he \xB7 she \uB9D0\uAF2C\uB9AC\uB97C \uB458\uB808\uC758 \uAE00\uC744 \uBCF4\uC9C0 \uC54A\uACE0 \uCC44\uC6B0\uB294 \uC911\uC774\uC5D0\uC694. \uB2E4\uB978 \uC0AC\uB78C\uC758 he \xB7 she \uAC00 \uC11E\uC5EC \uC788\uC73C\uBA74 'he\xB7she \xB7 \uAC19\uC740 \uBB38\uB2E8' \uCE69\uC5D0\uC11C \uD6D1\uC5B4\uBCF4\uACE0 \uACE0\uCCD0\uC694."]}),e("div",{class:"mem-q-tags-acts",children:e("button",{class:"btn small ghost",disabled:A,onClick:()=>{O(void 0,void 0,!1)},children:"\uC870\uC2EC\uD574\uC11C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB9AC\uAE30"})})]}):tt&&tt.lines>0?e("div",{class:"mem-q-tags-held",role:"group","aria-label":"\uBE44\uC6CC \uB454 he \xB7 she \uC904",children:[e("span",{children:["he \xB7 she \uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6B8 \uC218 \uC788\uB294 \uB300\uC0AC ",be(tt.lines),"\uC904\uC744 \uBE44\uC6CC \uB480\uC5B4\uC694. \uB458\uB808\uC5D0 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uC744 \uC218 \uC788\uC5B4\uC11C\uC608\uC694",xt?` (${xt})`:"","."," ",tt.who?b`이 방의 he · she 가 거의 모두 ${tt.who}의 말이라면 한꺼번에 채울 수 있어요.`:"\uADF8 \uC790\uB9AC\uC5D0 '\uB098' \uB9D0\uACE0 \uC788\uB358 \uD55C \uC0AC\uB78C\uC758 \uB9D0\uB85C \uD55C\uAEBC\uBC88\uC5D0 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694."]}),e("div",{class:"mem-q-tags-acts",children:e("button",{class:"btn small",disabled:A,onClick:()=>{O(void 0,void 0,!0)},children:tt.who?`\uBAA8\uB450 ${tt.who}\uC758 \uB9D0\uB85C \uCC44\uC6B0\uAE30`:"\uB458\uB808\uB97C \uBCF4\uC9C0 \uC54A\uACE0 \uCC44\uC6B0\uAE30"})}),e("span",{class:"field-hint",children:"\uCC44\uC6B4 \uC904\uC740 'he\xB7she \xB7 \uAC19\uC740 \uBB38\uB2E8' \uCE69\uC5D0 \uBAA8\uC5EC\uC694. \uC0C8 \uC7A5\uBA74\uB3C4 \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uCC44\uC6B0\uACE0, \uC5EC\uAE30\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694."})]}):null,e("span",{class:"field-hint",children:"\uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uC758 \uB300\uC0AC\uB294 \uC815\uB9AC\uD560 \uB54C \uC800\uC808\uB85C \uCC44\uC6CC\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC740 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694."}),e("div",{class:"mem-q-tags-acts",children:[e("button",{class:"btn small",disabled:A,onClick:()=>{O()},children:[e(j,{name:"wand"}),"\uC9C0\uAE08 \uB2E4\uC2DC \uCC44\uC6B0\uAE30"]}),e("button",{class:"btn small ghost",disabled:A,onClick:()=>_e(!0),children:"'\uB098' \uBC14\uAFB8\uAE30"}),e("button",{class:"btn small ghost","aria-expanded":P!==null,disabled:A,onClick:()=>re(P===null?"":null),children:"\uC774\uB984 \uC787\uAE30"})]}),P!==null&&e("div",{class:"mem-q-tags-link",role:"group","aria-label":"\uC774\uB984 \uC787\uAE30",children:[e("span",{children:"\uAE00\uC5D0 \uC801\uD78C \uC774\uB984\uC774 \uCE74\uB4DC\uC758 \uC0AC\uB78C\uACFC \uAC19\uC740 \uC0AC\uB78C\uC774\uBA74 \uC774\uC5B4 \uC8FC\uC138\uC694. \uC601\uC5B4\uB85C \uC62E\uAE34 \uC774\uB984\uC774\uB098 \uC9C1\uD568\uCC98\uB7FC \uC18C\uB9AC\uAC00 \uB2EC\uB77C\uB3C4 \uB3FC\uC694. \uC774\uC73C\uBA74 \uD654\uC790\uC640 \uC0C1\uB300\uB97C \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCD94\uACE0, \uC0C8 \uC7A5\uBA74\uB3C4 \uADF8\uB807\uAC8C \uC801\uC5B4\uC694."}),De.length>0&&e("div",{class:"chips",role:"group","aria-label":"\uAE00\uC5D0 \uC801\uD78C \uC774\uB984",children:De.map(ce=>e("button",{class:"chip","aria-pressed":je===ce.name,disabled:A,onClick:()=>re(ce.name),children:[ce.name," ",e("small",{children:be(ce.n)})]},ce.name))}),e("div",{class:"mem-q-type",children:e(U,{label:"\uAE00\uC5D0 \uC801\uD78C \uC774\uB984",value:P,onValue:re,placeholder:De.length>0?"\uC704\uC5D0\uC11C \uACE0\uB974\uAC70\uB098 \uC801\uC5B4\uC694":"\uC774\uB984\uC744 \uC801\uC5B4\uC694",maxLength:40})}),je&&F.people.includes(je)?e("span",{class:"field-hint",children:["'",je,"' \u2014 \uCE74\uB4DC\uC758 \uC774\uB984\uC774\uC5D0\uC694. \uAE00\uC5D0 \uB2E4\uB974\uAC8C \uC801\uD78C \uC774\uB984\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694."]}):je?e(z,{children:[e("span",{children:["'",je,"' \u2014 \uB204\uAD6C\uC640 \uAC19\uC740 \uC0AC\uB78C\uC778\uAC00\uC694?"]}),e("div",{class:"chips",role:"group","aria-label":`${je} \uC774\uB984\uC758 \uC0AC\uB78C`,children:[[...F.people.filter(ce=>ce!==F.pov),...F.pov?[F.pov]:[]].map(ce=>e("button",{class:"chip",disabled:A,onClick:()=>{O(void 0,{[je]:ce})},children:ce},ce)),e("button",{class:"chip",disabled:A,onClick:()=>{O(void 0,{[je]:je})},children:["\uCE74\uB4DC\uC5D0 \uC5C6\uB294 \uC0AC\uB78C (",je," \uADF8\uB300\uB85C)"]})]})]}):null,e("span",{class:"field-hint",children:"\uC774\uC5B4 \uB454 \uC774\uB984\uC740 \uC704\uC5D0 '\uAE00\uC758 \uC774\uB984 \u2192 \uC0AC\uB78C'\uC73C\uB85C \uBCF4\uC774\uACE0, '\uBC14\uAFB8\uAE30'\uB85C \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694. \uC0AC\uC2E4 \u203A \uC778\uBB3C\uAE4C\uC9C0 \uD55C \uC774\uB984\uC73C\uB85C \uD569\uCE58\uB824\uBA74 '\uC774\uB984 \uC815\uB9AC'\uC758 '\uC774\uB984 \uBC14\uAFB8\uAE30\uC640 \uD569\uCE58\uAE30'\uB97C \uC368\uC694."})]})]}),M||l.busy?e("span",{class:"field-hint",children:"\uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB204\uB97C \uC218 \uC788\uC5B4\uC694."}):p.size>0?e("span",{class:"field-hint",children:["\uACE0\uCCD0 \uB454 ",be(p.size),"\uC904\uC744 \uBA3C\uC800 \uC800\uC7A5\uD558\uAC70\uB098 \uB418\uB3CC\uB824 \uC8FC\uC138\uC694."]}):null,C&&e("span",{class:"mem-q-tags-result",role:"status",children:ze(C)})]})})(),Qe="",ye=[];for(let D of l.items){let Y=p.get(D.k),pe=Y?Y.by:D.by,Se=ve(pe),Te=l.scenes[D.sc];D.sc!==Qe&&(Qe=D.sc,ye.push(e("div",{class:"mem-q-scene",children:[e("b",{children:D.sc}),e("span",{children:Te?.title||"\uC81C\uBAA9 \uC5C6\uB294 \uC7A5\uBA74"}),Te?.start!=null&&e("small",{children:[b("\uBA54\uC2DC\uC9C0 "),Te.start,Te.end!=null&&Te.end!==Te.start?`~${Te.end}`:""]}),Te?.edited&&e(X,{children:"\uC9C1\uC811 \uACE0\uCE5C \uC7A5\uBA74"})]},`scene:${D.k}`)));let Re=h===D.k,De=_[D.k];ye.push(e("div",{class:`mem-q-row ${Se}${Y?" changed":""}`,children:[e("button",{class:"mem-q-line","aria-expanded":Re,onClick:()=>{k(Re?null:D.k),E(null)},children:[e("span",{class:"mem-q-who",children:[pe??"\uB204\uAD70\uC9C0 \uBAA8\uB984",!Y&&pe&&D.to?e("small",{children:[" ","\u2192 ",D.to,D.g?"(\uCD94\uC815)":""]}):null]}),e("span",{class:"mem-q-text",children:D.tr?`${D.t} (${D.tr})`:D.t}),!D.tr&&e(We,{text:D.t})]}),e("span",{class:"mem-q-meta",children:[D.r&&_s[D.r]?`${Fi(D.r)} `:"","#",D.n,Y?e(X,{tone:"warn",children:"\uACE0\uCE68 \xB7 \uC800\uC7A5 \uC804"}):D.m?e(X,{children:"\uC9C1\uC811 \uACE0\uCE68"}):D.a==="pronoun"?e(X,{children:"he\xB7she\uB85C \uCC44\uC6C0"}):D.a==="paragraph"?e(X,{children:"\uAC19\uC740 \uBB38\uB2E8\uC73C\uB85C \uCC44\uC6C0"}):D.u==="vocative"?e(X,{children:"\uBD80\uB978 \uC774\uB984\uC73C\uB85C \uCC44\uC6C0"}):D.u==="flow"?e(X,{children:"\uC8FC\uACE0\uBC1B\uAE30\uB85C \uCC44\uC6C0"}):D.u==="named"?e(X,{children:"\uB098\uC628 \uC774\uB984\uC73C\uB85C \uCC44\uC6C0"}):!pe&&D.w?e(X,{children:["\uADDC\uCE59: ",Cc(D.w)]}):null]}),Re&&e("div",{class:"mem-q-pick",children:[e("div",{class:"chips",role:"group","aria-label":"\uB9D0\uD55C \uC0AC\uB78C \uACE0\uB974\uAE30",children:[ot.map(je=>e("button",{class:"chip","aria-pressed":pe===je,onClick:()=>B(D,je),children:je},je)),e("button",{class:"chip","aria-expanded":x!==null,onClick:()=>E(x===null?"":null),children:"\uB2E4\uB978 \uC774\uB984\u2026"}),e("button",{class:"chip","aria-pressed":pe===null,onClick:()=>B(D,null),children:"\uBE44\uC6B0\uAE30"})]}),x!==null&&e("div",{class:"mem-q-type",children:[e(U,{label:"\uB9D0\uD55C \uC0AC\uB78C",value:x,onValue:E,placeholder:"\uC774\uB984\uC744 \uC801\uC5B4\uC694"}),e("button",{class:"btn small primary",disabled:!x.trim(),onClick:()=>B(D,x.trim().slice(0,40)),children:"\uC774 \uC774\uB984\uC73C\uB85C"})]}),Y&&e("button",{class:"btn small ghost",onClick:()=>B(D,Y.was),children:[e(j,{name:"undo"}),"\uCC98\uC74C\uB300\uB85C (",Y.was??"\uB204\uAD70\uC9C0 \uBAA8\uB984",")"]}),De===void 0?e("button",{class:"btn small ghost",onClick:()=>{W(D)},children:[e(j,{name:"file-text"}),"\uC55E\uB4A4 \uAE00 \uBCF4\uAE30"]}):De==="loading"?e("span",{class:"field-hint",children:"\uC55E\uB4A4 \uAE00\uC744 \uC77D\uB294 \uC911\u2026"}):De==="failed"?e("span",{class:"field-hint",children:"\uC55E\uB4A4 \uAE00\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694."}):De.found?e("div",{class:"mem-q-around",children:[e("small",{children:[De.role&&_s[De.role]?`${Fi(De.role)} `:b("\uBA54\uC2DC\uC9C0 "),"#",De.number,De.located?"":" \xB7 \uB300\uC0AC\uC758 \uC790\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD574 \uC55E\uBD80\uBD84\uC744 \uBCF4\uC5EC \uC918\uC694"]}),e("p",{children:[De.cutBefore?"\u2026":"",De.before,De.located?e("mark",{children:De.quote}):De.quote,De.after,De.cutAfter?"\u2026":""]})]}):e("span",{class:"field-hint",children:b("\uC774 \uB300\uC0AC\uAC00 \uB4E0 \uBA54\uC2DC\uC9C0\uAC00 \uC9C0\uAE08\uC740 \uBC29\uC5D0 \uC5C6\uC5B4\uC694.")})]})]},D.k))}return e(z,{children:[e("div",{class:"mem-q-lead",ref:I,children:[e("p",{class:"field-hint",children:b("\uC774 \uBC29\uC758 \uB300\uC0AC\uB9CC \uC774\uC57C\uAE30 \uC21C\uC11C\uB85C \uBAA8\uC558\uC5B4\uC694. \uB204\uAC00 \uD55C \uB9D0\uB85C \uC801\uD600 \uC788\uB294\uC9C0 \uD6D1\uC5B4\uBCF4\uACE0, \uD2C0\uB9B0 \uC904\uC740 \uB20C\uB7EC\uC11C \uACE0\uCCD0\uC694. \uACE0\uCE5C \uC904\uC740 '\uC9C1\uC811 \uACE0\uCE68'\uC73C\uB85C \uC801\uD600\uC11C AI\uAC00 \uB2E4\uC2DC \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694.")}),le,M?e("p",{class:"mem-note",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uB05D\uB098\uBA74 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uC694. \uACE0\uCE60 \uC904\uC740 \uBBF8\uB9AC \uACE8\uB77C \uB458 \uC218 \uC788\uACE0, \uC800\uC7A5\uC740 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB3FC\uC694.")}):we?.pair&&n?.attributionCheck?.mode==="rules"&&we.open+we.asked>0?e("div",{class:"mem-note",role:"status",children:[e("span",{children:b(`\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uAC00 ${be(we.open+we.asked)}\uC904 \uC788\uC5B4\uC694. \uC774 \uBC29\uC740 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC774 '\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C'\uB77C\uC11C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC544\uC694. \uC544\uB798\uC5D0\uC11C '\uBE48\uCE78'\uC744 \uB20C\uB7EC \uC9C1\uC811 \uCC44\uC6B0\uAC70\uB098, 'AI\uB85C \uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)'\uB97C \uB20C\uB7EC \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.`)}),!S&&e("span",{children:"\uB450 \uC0AC\uB78C\uC774 \uC8FC\uACE0\uBC1B\uB294 \uB300\uC0AC\uB294 \uADDC\uCE59\uC774 \uCC44\uC6CC\uC694. \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C\uB9C8\uB2E4 \uB3CC\uACE0, \uC9C0\uAE08 \uBC14\uB85C \uB3CC\uB9B4 \uC218\uB3C4 \uC788\uC5B4\uC694."}),!S&&l.why&&Object.keys(l.why).length>0&&e("span",{children:["\uADDC\uCE59\uC774 \uCC44\uC6B0\uC9C0 \uBABB\uD55C \uAE4C\uB2ED:"," ",Object.entries(l.why).sort((D,Y)=>Y[1]-D[1]).map(([D,Y])=>`${Ni[D]??D} ${be(Y)}`).join(" \xB7 ")]}),e("div",{class:"mem-fill-pair",children:[!S&&e("button",{class:"btn small",disabled:s||M||l.busy||p.size>0,onClick:()=>{Je()},children:[e(j,{name:"wand"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"\uB0B4\uC7A5 \uC9C0\uCE68\uC73C\uB85C"}),e("span",{children:"\uB300\uC0AC \uCC44\uC6B0\uAE30(\uBB34\uB8CC)"})]})]}),e("button",{class:"btn small",disabled:s||M||l.busy||p.size>0||we.open===0,onClick:()=>{ue(we.open)},children:[e(j,{name:"sparkles"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"AI\uB85C"}),e("span",{children:"\uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)"})]})]})]}),p.size>0&&e("span",{class:"field-hint",children:["\uACE0\uCCD0 \uB454 ",be(p.size),"\uC904\uC744 \uBA3C\uC800 \uC800\uC7A5\uD558\uAC70\uB098 \uB418\uB3CC\uB824 \uC8FC\uC138\uC694."]}),we.open===0&&e("span",{class:"field-hint",children:["\uB0A8\uC740 ",be(we.asked),"\uC904\uC740 AI\uC5D0\uAC8C\uB3C4 \uBB3C\uC5B4\uBD24\uC9C0\uB9CC \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uAC00\uB9AC\uC9C0 \uBABB\uD55C \uC904\uC774\uC5D0\uC694. \uAC19\uC740 \uC904\uC740 \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uC544\uC694."]})]}):we?.pair&&we.open>0&&n?.attributionCheck?.mode==="off"?e("div",{class:"mem-note",role:"status",children:e("span",{children:b(`\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uAC00 ${be(we.open)}\uC904 \uC788\uC5B4\uC694. \uC774 \uBC29\uC740 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC774 '\uB044\uAE30'\uB77C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC544\uC694. \uC544\uB798\uC5D0\uC11C \uD654\uC790\uAC00 \uBE48 \uC904\uB9CC \uBAA8\uC544 \uC9C1\uC811 \uCC44\uC6B0\uAC70\uB098, \uC124\uC815 \u203A \uC774 \uBC29\uC5D0\uC11C 'AI\uC5D0\uAC8C \uBB3B\uAE30'\uB85C \uBC14\uAFBC \uB4A4 AI\uB85C \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.`)})}):we?.pair&&we.open>0?e("div",{class:"mem-note",role:"status",children:[e("span",{children:["\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC \uAC00\uC6B4\uB370 AI\uC5D0\uAC8C \uC544\uC9C1 \uBB3B\uC9C0 \uC54A\uC740 \uAC83\uC774 ",be(we.open),"\uC904 \uC788\uC5B4\uC694. \uB204\uB974\uBA74 \uAE30\uC5B5 \uBAA8\uB378\uC744 ",be(Math.ceil(we.open/16)),"\uBC88\uCBE4 \uBD88\uB7EC\uC11C \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uCC44\uC6CC\uC694(\uC9C1\uC811 \uACE0\uCE5C \uC904\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC544\uC694)."]}),e("button",{class:"btn small primary",disabled:s,onClick:G,children:[e(j,{name:"wand"}),"AI\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30"]})]}):Ve.blank>0?e("p",{class:"field-hint",children:["\uBE48\uCE78 ",be(Ve.blank),"\uC904\uC740 AI\uAC00 \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uAC00\uB9AC\uC9C0 \uBABB\uD588\uAC70\uB098 \uC9C1\uC811 \uBE44\uC6B4 \uC904\uC774\uC5D0\uC694. '\uBE48\uCE78'\uC744 \uB20C\uB7EC \uBAA8\uC544 \uBCF4\uACE0 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694."]}):null]}),e("div",{class:"mem-chips",role:"group","aria-label":"\uAC70\uB974\uAE30",children:[Ge("\uC804\uCCB4",Ve.total,"all"),Ge("\uBE48\uCE78",Ve.blank,"blank"),ge.map(D=>Ge(D.name,D.n,"name",D.name)),Ge("\uADF8 \uBC16\uC758 \uC0AC\uB78C",Ve.other,"other"),l.senders&&Ge("\uAE00\uC4F4\uC774\uC640 \uB2E4\uB978 \uD654\uC790",Ve.cross,"cross"),Ge("\uC9C1\uC811 \uACE0\uCE5C \uC904",Ve.manual,"manual"),S&&Ge("he\xB7she \xB7 \uAC19\uC740 \uBB38\uB2E8",Ve.soft??0,"soft"),!S&&Ge("\uBD80\uB978 \uC774\uB984 \xB7 \uC8FC\uACE0\uBC1B\uAE30",Ve.turn??0,"turn")]}),l.filter==="soft"&&e("p",{class:"field-hint",children:"\uB9D0\uAF2C\uB9AC\uC758 he \xB7 she, \uB610\uB294 \uAC19\uC740 \uBB38\uB2E8\uC5D0 \uC788\uB294 \uB2E4\uB978 \uB300\uC0AC\uC758 \uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6B4 \uC904\uC774\uC5D0\uC694. I said \xB7 \uC774\uB984 \uB9D0\uAF2C\uB9AC\uBCF4\uB2E4 \uB35C \uD655\uC2E4\uD574\uC11C \uBAA8\uC544 \uBD24\uC5B4\uC694. \uD2C0\uB9B0 \uC904\uC740 \uB20C\uB7EC\uC11C \uACE0\uCCD0\uC694."}),l.filter==="blank"&&!S&&l.why&&Object.keys(l.why).length>0&&e("p",{class:"field-hint",children:"\uC904\uB9C8\uB2E4 \uADDC\uCE59\uC774 \uCC44\uC6B0\uC9C0 \uBABB\uD55C \uAE4C\uB2ED\uC744 \uBD99\uC5EC \uB450\uC5C8\uC5B4\uC694. \uAE30\uC900 \uC5C6\uC74C: \uC774\uC5B4\uC9C0\uB294 \uB300\uC0AC\uC5D0 \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uC54C \uC218 \uC788\uB294 \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694(\uC774\uB984\uC774\uB098 \uD638\uCE6D\uC73C\uB85C \uBD80\uB974\uAC70\uB098 \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uC774 \uB098\uC628 \uB300\uC0AC, '\u2026\uAC00 \uB9D0\uD588\uB2E4'\uAC00 \uBD99\uC740 \uB300\uC0AC, \uD654\uC790\uAC00 \uC801\uD78C \uC904. \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC904\uB85C \uB0A8\uAE30\uC9C0 \uC54A\uC740 \uB300\uC0AC\uAE4C\uC9C0 \uBD10\uC694). \uC55E\uB4A4\uAC00 \uC5C7\uAC08\uB9BC: \uC55E\uACFC \uB4A4\uC758 \uAE30\uC900\uC774 \uB2E4\uB978 \uC0AC\uB78C\uC744 \uAC00\uB9AC\uCF1C\uC694(\uAC19\uC740 \uC0AC\uB78C\uC774 \uBB38\uB2E8\uC744 \uB098\uB220 \uB9D0\uD588\uC744 \uC218 \uC788\uC5B4\uC694). \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uC74C: \uADF8 \uB2F5\uC7A5\uC5D0\uC11C \uB458 \uB9D0\uACE0 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uB9D0\uD558\uAC70\uB098 \uB4E3\uAC70\uB098 \uBD88\uB838\uC5B4\uC694. \uC11C\uC220\uC774 \uC11E\uC778 \uBB38\uB2E8: \uADF8 \uC904\uC774 \uD55C \uC0AC\uB78C\uC744 \uBD80\uB974\uAC70\uB098 \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uB9CC \uB9D0\uD560 \uB54C\uB9CC \uCC44\uC6CC\uC694. \uB0B4 \uAE00: \uC774\uB984\uC744 \uBD80\uB978 \uC904\uB9CC \uCC44\uC6CC\uC694."}),l.filter==="turn"&&e("p",{class:"field-hint",children:"\uB450 \uC0AC\uB78C\uC774 \uC8FC\uACE0\uBC1B\uB294 \uB300\uC0AC\uC5D0\uC11C \uADDC\uCE59\uC73C\uB85C \uCC44\uC6B4 \uC904\uC774\uC5D0\uC694. \uC774\uB984\uC744 \uBD80\uB978 \uC904\uC740 \uBD80\uB974\uC9C0 \uC54A\uC740 \uCABD\uC774 \uD55C \uB9D0\uB85C, \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uB9CC \uB098\uC628 \uC904\uC740 \uB2E4\uB978 \uCABD\uC774 \uD55C \uB9D0\uB85C, \uB300\uC0AC\uB9CC \uC788\uB294 \uBB38\uB2E8\uC774 \uC774\uC5B4\uC9C0\uBA74 \uBC88\uAC08\uC544 \uD55C \uB9D0\uB85C \uBD24\uC5B4\uC694. \uD2C0\uB9B0 \uC904\uC740 \uB20C\uB7EC\uC11C \uACE0\uCE58\uBA74 '\uC9C1\uC811 \uACE0\uCE68'\uC774 \uB418\uC5B4 \uADDC\uCE59\uC774 \uB2E4\uC2DC \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694."}),l.filter==="cross"&&e("p",{class:"field-hint",children:b("\uB0B4 \uAE00 \uC548\uC758 \uB300\uC0AC\uB97C \uCE90\uB9AD\uD130\uAC00 \uD588\uB2E4\uACE0 \uC801\uC740 \uC904, \uB2F5\uC7A5 \uC548\uC758 \uB300\uC0AC\uB97C \uB0B4 \uCE90\uB9AD\uD130\uAC00 \uD588\uB2E4\uACE0 \uC801\uC740 \uC904\uC774\uC5D0\uC694. \uD2C0\uB838\uB2E4\uB294 \uB73B\uC740 \uC544\uB2C8\uACE0, \uC798\uBABB \uBD99\uAE30 \uC26C\uC6B4 \uC790\uB9AC\uB77C \uBAA8\uC544 \uBD24\uC5B4\uC694.")}),l.filter==="other"&&e("p",{class:"field-hint",children:"\uBC29\uC758 \uCE90\uB9AD\uD130\uB3C4 \uB0B4 \uCE90\uB9AD\uD130\uB3C4 \uC544\uB2CC \uC774\uB984\uC73C\uB85C \uC801\uD78C \uC904\uC774\uC5D0\uC694 (\uC8FC\uBCC0 \uC778\uBB3C)."}),c&&e("p",{class:"mem-note warn",children:["\uC0C8\uB85C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",c]}),Ye,l.total===0?e("p",{class:"mem-note",children:Ve.total===0?"\uC544\uC9C1 \uC815\uB9AC\uD55C \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694. \uD55C\uB208\uC5D0 \uD654\uBA74\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB204\uB974\uBA74 \uC7A5\uBA74\uACFC \uB300\uC0AC\uAC00 \uC313\uC5EC\uC694.":"\uC5EC\uAE30\uC5D0 \uB9DE\uB294 \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694."}):e("div",{class:`mem-q-list${d?" is-loading":""}`,children:ye}),Ye,p.size>0&&e("div",{class:"mem-bulk",children:[e("span",{children:[be(p.size),"\uC904 \uACE0\uCE68",M||l.busy?" \xB7 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uC800\uC7A5\uD560 \uC218 \uC788\uC5B4\uC694":""]}),e("button",{class:"btn small ghost",disabled:s,onClick:()=>g(new Map),children:"\uB418\uB3CC\uB9AC\uAE30"}),e("button",{class:"btn primary small",disabled:s||M||l.busy,onClick:()=>{he()},children:[e(j,{name:"check"}),"\uC800\uC7A5"]})]})]})}var $c=[["\uD55C\uB208\uC5D0","\uAE30\uC5B5\uACFC \uCC44\uD305 \uB9DE\uCDB0 \uBCF4\uAE30, \uC784\uBCA0\uB529 \uC9C0\uAE08 \uB9CC\uB4E4\uAE30"],["\uC774\uC57C\uAE30","\uC7A5\uBA74\xB7\uCC55\uD130\xB7\uD070 \uD750\uB984\xB7\uC904\uAE30 \uC9C0\uC6B0\uAE30, \uB0A0\uC9DC \uC9C1\uC811 \uC815\uD558\uAE30"],["\uC0AC\uC2E4","\uC18C\uD488, \uC0AC\uC2E4 \uC8FC\uC81C \uB098\uB204\uAE30, \uC7A5\uC18C \uAC19\uC740 \uACF3 \uCC3E\uAE30"],["\uD560 \uC77C","\uD56D\uBAA9 \uC9C0\uC6B0\uAE30"],["\uC190\uBCF4\uAE30","\uB300\uC0AC \uAC80\uC218(\uC601\uC5B4 \uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30 \uD3EC\uD568), AI \uC815\uB9AC"],["\uBC31\uC5C5","\uC0AC\uBCF8, \uC784\uBCA0\uB529 \uBC31\uC5C5"],["\uC124\uC815","\uC815\uB9AC\uD560 \uB54C \uC0DD\uAC01, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uC77D\uB294 \uB54C, \uD68C\uC0C1 \uBAA9\uCC28, \uBC29\uB9C8\uB2E4 \uD68C\uC0C1 \uBC29\uC2DD\xB7\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0, \uAE30\uC900 \uC5F0\uB3C4, \uAE30\uC5B5 \uCD08\uAE30\uD654 \uBBF8\uB9AC \uBCF4\uAE30"]];function ji(t){let n=/^(\d+)\.(\d+)\.(\d+)/.exec(t)??[],a=/-lite\.(\d+)/.exec(t);return[Number(n[1]??0),Number(n[2]??0),Number(n[3]??0),a?Number(a[1]):-1]}function zi(t,n){let a=ji(t),s=ji(n);for(let i=0;i<4;i++)if(a[i]!==s[i])return a[i]<s[i]?-1:1;return 0}var Bi="memory-module-lite-notice";function Mc(t,n){try{return localStorage.getItem(`${Bi}:${t}`)===n}catch{return!1}}function Tc(t,n){try{localStorage.setItem(`${Bi}:${t}`,n)}catch{}}function Ec(){return"curl -fsSL https://raw.githubusercontent.com/doraneee/marinara-memory-module-lite/main/install.sh | sh"}async function Ac(t,n){try{await navigator.clipboard.writeText(t),ae("\uBA85\uB839\uC5B4\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694.");return}catch{}if(n){n.focus(),n.select(),n.setSelectionRange(0,t.length);try{if(document.execCommand("copy")){ae("\uBA85\uB839\uC5B4\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694.");return}}catch{}}ae("\uBCF5\uC0AC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uCE78\uC758 \uAE00\uC744 \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694.","error")}function qi(){let t=Ec(),[n,a]=w(null);return e(z,{children:[e("span",{children:["\uC11C\uBC84 \uD130\uBBF8\uB110\uC5D0\uC11C \uC544\uB798 \uD55C \uC904\uC744 \uC2E4\uD589\uD558\uBA74 \uC11C\uBC84 \uBAA8\uB4C8\uC774 \uC774 \uD654\uBA74\uACFC \uAC19\uC740 \uD310\uC73C\uB85C \uBC14\uB00C\uC5B4\uC694. \uB3C4\uCEE4\uB294 \uC5B4\uB514\uC11C\uB4E0, \uADF8\uB0E5 \uC2E4\uD589\xB7Termux\uB294 \uB9C8\uB9AC\uB098\uB77C \uD3F4\uB354\uC5D0\uC11C \uC2E4\uD589\uD574\uC694."," ","\uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB0A8\uC544\uC694."]}),e("div",{class:"mm-cmd",children:[e("input",{class:"input",readOnly:!0,value:t,ref:a,"aria-label":"\uC11C\uBC84 \uBAA8\uB4C8\uC744 \uB9DE\uCD94\uB294 \uBA85\uB839",onFocus:s=>s.currentTarget.select()}),e("button",{class:"btn small",onClick:()=>{Ac(t,n)},children:[e(j,{name:"copy"}),"\uBCF5\uC0AC"]})]})]})}function ha({kind:t,id:n,title:a,children:s}){let[i,o]=w(()=>Mc(t,n));return i?null:e("div",{class:"mem-note warn mm-notice",role:"status",children:[e("button",{class:"icon-btn mm-notice-x","aria-label":"\uC548\uB0B4 \uB2EB\uAE30",title:"\uB2EB\uAE30",onClick:()=>{Tc(t,n),o(!0)},children:e(j,{name:"close"})}),e("b",{children:a}),s]})}function Hi({server:t,screen:n}){if(!t)return null;let a=`${t}|${n}`;if(!/-lite\.\d/.test(t)){let i=zi(t,"0.39.10")<0;return e(ha,{kind:"server",id:a,title:`\uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC6D0\uC791 \uD310(v${t})\uC774\uC5D0\uC694`,children:[e("span",{children:"\uC6D0\uC791\uC5D0 \uC788\uB358 \uAE30\uB2A5\uC740 \uADF8\uB300\uB85C \uC4F8 \uC218 \uC788\uACE0, \uC544\uB798 \uAE30\uB2A5\uB9CC \uC11C\uBC84\uC5D0 \uB77C\uC774\uD2B8\uD310 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC788\uC5B4\uC57C \uC368\uC694."}),e("div",{class:"mm-needs",children:$c.map(([o,r])=>e("div",{children:[e("b",{children:o})," ",r]},o))}),i&&e("span",{children:"\uC11C\uBC84 \uBAA8\uB4C8\uC774 \uC6D0\uC791 0.39.10\uBCF4\uB2E4 \uC624\uB798\uB3FC\uC11C, \uC6D0\uC791\uC5D0 \uC788\uB358 \uAE30\uB2A5 \uAC00\uC6B4\uB370\uC11C\uB3C4 \uC548 \uB418\uB294 \uAC83\uC774 \uC788\uC744 \uC218 \uC788\uC5B4\uC694."}),e(qi,{})]})}let s=zi(t,n);return s===0?null:s<0?e(ha,{kind:"server",id:a,title:`\uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8(v${t})\uC774 \uC774 \uD654\uBA74(v${n})\uBCF4\uB2E4 \uC608\uC804 \uD310\uC774\uC5D0\uC694`,children:[e("span",{children:"\uC774 \uD654\uBA74\uC5D0 \uC0C8\uB85C \uC0DD\uAE34 \uAE30\uB2A5\uC774 \uC11C\uBC84\uC5D0\uC11C \uC548 \uB420 \uC218 \uC788\uC5B4\uC694."}),e(qi,{})]}):e(ha,{kind:"server",id:a,title:`\uC774 \uD654\uBA74(v${n})\uC774 \uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8(v${t})\uBCF4\uB2E4 \uC608\uC804 \uD310\uC774\uC5D0\uC694`,children:e("span",{children:"\uC11C\uBC84\uC5D0 \uC0C8\uB85C \uC0DD\uAE34 \uAE30\uB2A5\uC774 \uD654\uBA74\uC5D0 \uC5C6\uC744 \uC218 \uC788\uC5B4\uC694. \uB9C8\uB9AC\uB098\uB77C \uD655\uC7A5 \uAD00\uB9AC\uC5D0\uC11C \uAE30\uC5B5 \uC11C\uC7AC \uD655\uC7A5\uC744 \uC0C8\uB85C \uAC00\uC838\uC640 \uC8FC\uC138\uC694."})})}function Vi({on:t}){return t?e(ha,{kind:"twin",id:"on",title:"\uC6D0\uB798\uC758 \uAE30\uC5B5 \uC11C\uC7AC \uD655\uC7A5\uB3C4 \uCF1C\uC838 \uC788\uC5B4\uC694",children:e("span",{children:"\uB9C8\uB9AC\uB098\uB77C \uD655\uC7A5 \uAD00\uB9AC\uC5D0\uC11C \uB458 \uC911 \uD558\uB098\uB9CC \uCF1C \uB450\uC138\uC694. \uAE30\uC5B5\uC740 \uC11C\uBC84\uC758 \uAC19\uC740 \uACF3\uC5D0 \uC788\uC5B4\uC11C \uC5B4\uB290 \uCABD\uC73C\uB85C \uBCF4\uB4E0 \uAC19\uC544\uC694."})}):null}var Ss=[["characterState","\uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC"],["keepsakes","\uC18C\uC911\uD55C \uBB3C\uAC74"],["notebook","\uC778\uBB3C\uC758 \uC218\uCCA9"],["trackers","\uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4"],["petNotebook","\uBC18\uB824\uB3D9\uBB3C \uC218\uCCA9"]],va=Ss.map(([t])=>t),ya=t=>!!t&&t.rpTrim===void 0;function ka(t,n){if(t?.liteFull)return t.liteFull;if(!ya(n))return null;let a=n?.features??[],s=va.filter(i=>a.some(o=>o.key===i));return s.length?{on:s.every(i=>a.find(o=>o.key===i)?.global===!0),by:null,keys:s}:null}var $s="\uCF1C\uBA74 \uB77C\uC774\uD2B8\uD310\uC5D0\uC11C \uBE80 \uC6D0\uC791 \uAE30\uB2A5\uC744 \uBAA8\uB450 \uC368\uC694. \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC \xB7 \uC18C\uC911\uD55C \uBB3C\uAC74 \xB7 \uC778\uBB3C\uC758 \uC218\uCCA9 \xB7 \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4 \xB7 \uBC18\uB824\uB3D9\uBB3C \uC218\uCCA9\uC774 \uCF1C\uC9C0\uACE0, \uB2F5\uC7A5\uC758 \uC791\uAC00 \uACC4\uD68D\uACFC [\uD638\uCE6D] \uC904\uB3C4 \uB3CC\uC544\uC640\uC694. \uB044\uBA74(\uAE30\uBCF8) \uB2E4\uC2DC \uAC10\uCDB0\uC694. \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694.",Ms="\uCF1C\uBA74 \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC \xB7 \uC18C\uC911\uD55C \uBB3C\uAC74 \xB7 \uC778\uBB3C\uC758 \uC218\uCCA9 \xB7 \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4 \xB7 \uBC18\uB824\uB3D9\uBB3C \uC218\uCCA9\uC744 \uBAA8\uB4E0 \uBC29\uC5D0\uC11C \uC368\uC694(\uC11C\uBC84 \uD310\uC5D0 \uC788\uB294 \uAC83\uB9CC). \uB044\uBA74 \uB2E4\uC2DC \uAEBC\uC694. \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694.";async function Dc(t,n){if(n.keys){for(let a of n.keys)await $.post("/settings/features",{key:a,on:t});return}if(await $.post("/settings/lite-full",{on:t}),t)for(let a of va)await $.post("/settings/features",{key:a,on:!0})}var Lc=t=>{let n=t.charCodeAt(t.length-1)-44032;return n>=0&&n<11172&&n%28!==0?"\uC740":"\uB294"};function Ts({full:t,onChanged:n,hint:a}){let{act:s}=J();return t.by==="server"?e("div",{class:"toggle-row",children:e("div",{class:"toggle-text",children:[e("div",{children:"\uC6D0\uC791 \uAE30\uB2A5 \uBAA8\uB450 \uC4F0\uAE30 \xB7 \uCF1C\uC9D0"}),e("div",{class:"toggle-hint",children:"\uC11C\uBC84\uC5D0\uC11C MEMORY_MODULE_FULL=1 \uB85C \uCF1C \uB450\uC5B4\uC11C \uC5EC\uAE30\uC11C\uB294 \uBC14\uAFC0 \uC218 \uC5C6\uC5B4\uC694. \uB044\uB824\uBA74 \uC11C\uBC84\uC5D0\uC11C \uADF8 \uAC12\uC744 \uBE7C\uACE0 \uB9C8\uB9AC\uB098\uB77C\uB97C \uB2E4\uC2DC \uCF1C\uC694."})]})}):e(mt,{label:"\uC6D0\uC791 \uAE30\uB2A5 \uBAA8\uB450 \uC4F0\uAE30",hint:a??(t.keys?Ms:$s),checked:t.on,onChange:i=>{s(async()=>{await Dc(i,t),await n()},i?`\uC6D0\uC791 \uAE30\uB2A5\uC744 \uCF30\uC5B4\uC694. \uC0AC\uC2E4\uC5D0 ${!t.keys||t.keys.includes("notebook")?"\uC218\uCCA9\uACFC ":""}\uC0C1\uD0DC\xB7\uC7A5\uC18C\xB7\uBB3C\uAC74\uC774 \uC0DD\uACA8\uC694.`:t.keys?"\uC6D0\uC791 \uAE30\uB2A5\uC744 \uAED0\uC5B4\uC694. \uAE30\uB85D\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.":"\uC6D0\uC791 \uAE30\uB2A5\uC744 \uAC10\uCDC4\uC5B4\uC694. \uAE30\uB85D\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.",["info","world"])}})}function Ki({full:t,onClose:n,onChanged:a}){let s=t.keys?Ss.filter(([i])=>!t.keys.includes(i)):[];return e(Me,{title:"\uC6D0\uC791 \uAE30\uB2A5 \uB354\uD558\uAE30",onClose:n,children:[e("p",{class:"mem-lead",children:"\uB77C\uC774\uD2B8\uD310\uC5D0 \uC5C6\uB294 \uC6D0\uC791 \uAE30\uB2A5\uC744 \uCF24\uAE4C\uC694?"}),e("div",{class:"mm-needs",children:Ss.filter(([i])=>!s.some(([o])=>o===i)).map(([i,o])=>e("div",{children:["\xB7 ",o]},i))}),t.keys?e("p",{class:"field-hint",children:["\uBAA8\uB4E0 \uBC29\uC5D0\uC11C \uCF1C\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC870\uAE08 \uB354 \uC77C\uD574\uC11C \uD1A0\uD070\uC774 \uB298 \uC218 \uC788\uC5B4\uC694. \uBC29\uB9C8\uB2E4 \uB530\uB85C \uB044\uB824\uBA74 \uC124\uC815 \u203A \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C \uACE8\uB77C\uC694. \uB044\uBA74 \uB2E4\uC2DC \uAEBC\uC9C0\uACE0, \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694.",s.length>0&&` ${s.map(([,i])=>i).join(" \xB7 ")}${Lc(s.at(-1)[1])} \uC9C0\uAE08 \uC11C\uBC84 \uD310\uC5D0 \uC5C6\uC5B4\uC694.`," \uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC6D0\uC791 \uD310\uC774\uB77C \uB2F5\uC7A5\uC758 \uC791\uAC00 \uACC4\uD68D\uACFC [\uD638\uCE6D] \uC904\uC740 \uC774 \uC2A4\uC704\uCE58\uC640 \uC0C1\uAD00\uC5C6\uC774 \uC6D0\uC791\uCC98\uB7FC \uB298 \uB4E4\uC5B4\uAC00\uC694."]}):e("p",{class:"field-hint",children:"\uCF1C\uBA74 \uB2F5\uC7A5\uC758 \uC791\uAC00 \uACC4\uD68D\uACFC [\uD638\uCE6D] \uC904\uB3C4 \uC6D0\uC791\uCC98\uB7FC \uB3CC\uC544\uC640\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC870\uAE08 \uB354 \uC77C\uD574\uC11C \uD1A0\uD070\uC774 \uB298 \uC218 \uC788\uC5B4\uC694. \uBC29\uB9C8\uB2E4 \uB530\uB85C \uB044\uB824\uBA74 \uC124\uC815 \u203A \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C \uACE8\uB77C\uC694. \uB044\uBA74 \uB2E4\uC2DC \uAC10\uCD94\uACE0, \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694."}),e(Ts,{full:t,onChanged:a,hint:"\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5\uC758 \uAC19\uC740 \uC2A4\uC704\uCE58\uC608\uC694."})]})}var Ic={keepA:"\uC55E\uC758 \uAC83\uC744 \uB0A8\uAE40",keepB:"\uB4A4\uC758 \uAC83\uC744 \uB0A8\uAE40",both:"\uB458 \uB2E4 \uB9DE\uC74C",dismissed:"\uBB34\uC2DC\uD568"},Gi=Object.fromEntries(Lt.map(t=>[t.key,t.label])),un="none",As=t=>t?Gi[t]??Gt:Gt,Es=t=>`'${As(t)}'${Lt.find(n=>n.key===t)?.to??"\uC73C\uB85C"}`,Wi=[["all","\uC804\uCCB4"],["guess","\uCD94\uC815\uB9CC"],["state","\uC9C0\uAE08 \uC0C1\uD0DC\uB9CC"],["edited","\uC9C1\uC811 \uACE0\uCE5C \uAC83\uB9CC"]],Rc=/\(추정\)|추정된다|\((?:presumed|likely|guess(?:ed)?|assumed|inferred|speculated)\)/i,Yi=t=>!!(t.edited||(t.knowSet?.length??0)>0||t.knownLock),Ui=(t,n)=>n==="all"||(n==="guess"?Rc.test(t.text):n==="state"?t.state===!0:Yi(t)),Fc=[["left","\uB2F5\uBCC0\uC5D0\uC11C \uBE80 \uAC83"],["behind","\uCDA9\uB3CC\uC5D0\uC11C \uB4A4\uB85C \uBB3C\uB9B0 \uAC83"],["merged","\uD569\uCCD0\uC9C4 \uAC83"]],xa=new Map,rt=t=>t.toLocaleString("en-US");function Mn({focus:t,conflicts:n}){let{store:a,info:s,act:i,chatId:o,busy:r,log:l}=J(),[m,c]=w(null),[f,d]=w(!1),[u,p]=w(!1),[g,h]=w(new Set),[k,x]=w(!1),[E,_]=w("all"),[v,y]=w(null),[I,M]=w(0),[S,F]=w(null);Q(()=>{t&&c(t)},[t]),Q(()=>{let B=!0;return $.get(ie(o,"/fact-topics")).then(W=>B&&y(W)).catch(()=>B&&y(null)),()=>{B=!1}},[o,a]);let K=v?.job.state==="running";Q(()=>{if(!K)return;let B=!0,W=window.setTimeout(()=>{$.get(ie(o,"/fact-topics")).then(he=>B&&y(he)).catch(()=>B&&M(he=>he+1))},1500);return()=>{B=!1,window.clearTimeout(W)}},[K,v,I,o]);let C=lt(()=>{let B=a?.facts??[],W=new Set(B.map(ge=>ge.id)),he=new Set;for(let ge of n?.conflicts??[])ge.status==="keepA"?he.add(ge.b):ge.status==="keepB"&&he.add(ge.a);let O=new Set(s?.recallPrefs?.excluded??[]),G=new Set(s?.recallPrefs?.pinned??[]),ue=new Set(v?.hand??[]),Je=ge=>{let ot=v?v.topics[ge.id]:ge.liteTopic;return ot&&Gi[ot]?ot:null},we=ge=>ge.replacedBy&&W.has(ge.replacedBy)?"merged":he.has(ge.id)?"behind":O.has(ge.id)?"left":null,Ve=new Map,et=new Map,Ge={all:0,guess:0,state:0,edited:0};for(let ge of B){let ot=we(ge);for(let[ze]of Wi)Ui(ge,ze)&&Ge[ze]++;if(!Ui(ge,E))continue;if(ot){et.set(ot,[...et.get(ot)??[],ge]);continue}let ct=ge.about||"\uADF8 \uBC16",pt=Je(ge)??un,Ye=Ve.get(ct)??new Map;Ye.set(pt,[...Ye.get(pt)??[],ge]),Ve.set(ct,Ye)}return{ids:W,pinned:G,hand:ue,topicOf:Je,offOf:we,people:Ve,off:et,counts:Ge,offCount:[...et.values()].reduce((ge,ot)=>ge+ot.length,0)}},[a,n,s,v,E]);if(!a)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let H=Ke(s)||v?.busy===!0,de=m?a.facts.find(B=>B.id===m):null,_e=B=>{let W=new Set(g);W.has(B)?W.delete(B):W.add(B),h(W)},se=B=>{let W=new Set(g),he=B.every(O=>W.has(O.id));for(let O of B)he?W.delete(O.id):W.add(O.id);h(W)},ne=()=>{h(new Set),p(!1),x(!1)},q=async()=>{let B=new Set(s?.recallPrefs?.excluded??[]),W=[...g].filter(O=>!B.has(O));await i(async()=>{for(let O of W)await $.post(N(o,"/recall-prefs"),{id:O,action:"exclude"})},`\uC0AC\uC2E4 ${W.length}\uAC1C\uB97C \uB2F5\uBCC0\uC5D0\uC11C \uBE90\uC5B4\uC694. \uB9E8 \uC544\uB798 '\uAE30\uC5B5\uC5D0 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uB294 \uC0AC\uC2E4'\uC5D0 \uBAA8\uC5EC \uC788\uACE0, \uC0AC\uC2E4\uB9C8\uB2E4 '\uBE7C\uAE30'\uB97C \uB2E4\uC2DC \uB204\uB974\uBA74 \uB3CC\uC544\uC640\uC694.`,["info"])&&ne()},Z=async()=>{if(!await te(`\uC0AC\uC2E4 ${g.size}\uAC1C\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;let B=[...g];await i(async()=>{for(let he of B)await $.del(N(o,`/facts/${ke(he)}`))},`\uC0AC\uC2E4 ${B.length}\uAC1C\uB97C \uC9C0\uC6E0\uC5B4\uC694.`,["store","info"])&&ne()},P=async(B,W)=>{let he=null,O=await i(async()=>{he=await $.post(ie(o,"/fact-topics/move"),{ids:B,topic:W})},void 0,[]),G=he;if(!O||!G)return!1;y(G);let ue=G.before??[],Je=ue.length?B.length===1?`${B[0]}\uC758 \uC8FC\uC81C\uB97C ${Es(W)} \uC62E\uACBC\uC5B4\uC694.`:`\uC0AC\uC2E4 ${rt(ue.length)}\uAC1C\uC758 \uC8FC\uC81C\uB97C ${Es(W)} \uC62E\uACBC\uC5B4\uC694.`:"\uC774\uBBF8 \uADF8 \uC8FC\uC81C\uC5D0 \uC788\uC5B4\uC694.";return F({text:Je,...ue.length?{undo:ue}:{}}),ue.length&&l(`\uC0AC\uC2E4 ${rt(ue.length)}\uAC1C\uC758 \uC8FC\uC81C\uB97C ${Es(W)} \uC62E\uAE40`,()=>$.post(ie(o,"/fact-topics/move"),{set:ue})),!0},re=async B=>{let W=null;await i(async()=>{W=await $.post(ie(o,"/fact-topics/move"),{set:B})},void 0,[])&&W&&(y(W),F({text:"\uC62E\uAE30\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694."}))},V=async B=>{if(B&&!await te("\uC8FC\uC81C\uB97C \uC804\uBD80 \uB2E4\uC2DC \uB098\uB20C\uAE4C\uC694?",{body:`\uC9C1\uC811 \uC62E\uAE34 \uC0AC\uC2E4\uC740 \uADF8\uB300\uB85C \uB450\uACE0, \uB098\uBA38\uC9C0 ${rt(v?.ask.againFacts??0)}\uAC1C\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uB2E4\uC2DC \uBB3C\uC5B4\uC694 (${rt(v?.ask.againCalls??0)}\uBC88). \uC0AC\uC2E4\uC758 \uAE00\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694.`,ok:"\uB2E4\uC2DC \uB098\uB204\uAE30"}))return;let W=null;await i(async()=>{W=await $.post(ie(o,"/fact-topics/sort"),B?{again:!0}:{})},void 0,[])&&W&&(F(null),y(W))},Ce=async()=>{let B=null;await i(async()=>{B=await $.post(ie(o,"/fact-topics/stop"),{})},void 0,[])&&B&&y(B)},R=(B,W={})=>e(Oc,{fact:B,off:C.offOf(B),pinned:C.pinned.has(B.id),who:W.who,picking:u,picked:g.has(B.id),onOpen:()=>u?_e(B.id):c(B.id)},B.id),oe=v?.job,ve=E!=="all";return e(z,{children:[e("p",{class:"field-hint mem-lead",children:"\uC0AC\uB78C\uB9C8\uB2E4 \uC55E\uC73C\uB85C\uB3C4 \uACC4\uC18D \uB9DE\uB294 \uC124\uC815 \xB7 \uC131\uACA9 \xB7 \uACFC\uAC70 \xB7 \uAD00\uACC4\uC608\uC694. \uC0AC\uB78C\uACFC \uC8FC\uC81C\uB9C8\uB2E4 \uC811\uC5B4 \uB450\uC5C8\uACE0, \uD55C \uC904\uC744 \uB204\uB974\uBA74 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694."}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>d(!0),disabled:!a.scenes.length,children:[e(j,{name:"plus"}),"\uC0AC\uC2E4 \uB354\uD558\uAE30"]}),a.facts.length>0&&e("button",{class:"btn small","aria-pressed":u,onClick:()=>u?ne():p(!0),children:[e(j,{name:"check"}),u?"\uACE0\uB974\uAE30 \uB05D":"\uC5EC\uB7FF \uACE0\uB974\uAE30"]})]}),v&&a.facts.length>0&&e("div",{class:"mem-panel mem-ft-card","data-topic-job":oe?.state??"idle",children:[K?e(z,{children:[e("span",{role:"status",children:[e("b",{children:"\uC8FC\uC81C\uB97C \uB098\uB204\uB294 \uC911"})," \xB7 \uBB36\uC74C ",rt(oe?.done??0),"/",rt(oe?.total??0)," \xB7 ",rt(oe?.sorted??0),"\uAC1C \uB098\uB214"]}),e("div",{class:"mem-ft-acts",children:e("button",{class:"btn small",disabled:r,onClick:()=>{Ce()},children:"\uBA48\uCD94\uAE30"})})]}):e(z,{children:[e("span",{children:[v.ask.facts>0?e(z,{children:["\uC8FC\uC81C\uAC00 \uC5C6\uB294 \uC0AC\uC2E4 ",e("b",{children:[rt(v.ask.facts),"\uAC1C"]})]}):e(z,{children:"\uC0AC\uC2E4\uC744 \uBAA8\uB450 \uC8FC\uC81C\uB85C \uB098\uB220 \uB450\uC5C8\uC5B4\uC694."}),v.counts.hand>0?` \xB7 \uC9C1\uC811 \uC62E\uAE34 \uAC83 ${rt(v.counts.hand)}\uAC1C`:""]}),e("div",{class:"mem-ft-acts",children:[v.ask.facts>0&&e("button",{class:"btn small",disabled:r||H,onClick:()=>{V(!1)},children:[e(j,{name:"wand"}),"\uC8FC\uC81C \uB098\uB204\uAE30"]}),v.counts.sorted>0&&v.ask.againFacts>0&&e("button",{class:"btn small ghost",disabled:r||H,onClick:()=>{V(!0)},children:"\uC804\uBD80 \uB2E4\uC2DC \uB098\uB204\uAE30"})]}),v.ask.facts>0&&e("span",{class:"field-hint",children:H?"\uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB204\uB97C \uC218 \uC788\uC5B4\uC694.":v.counts.sorted>0?`\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C ${rt(v.ask.calls)}\uBC88 \uBB3C\uC5B4\uC694.`:`\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C ${rt(v.ask.calls)}\uBC88 \uBB3C\uC5B4\uC694. \uBC88\uD638\uC640 \uC8FC\uC81C\uB9CC \uBC1B\uC544\uC11C \uC0AC\uC2E4\uC758 \uAE00\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694. \uC0C8\uB85C \uC0DD\uAE30\uB294 \uC0AC\uC2E4\uC740 \uC815\uB9AC\uD560 \uB54C \uC800\uC808\uB85C \uB098\uB258\uC5B4\uC694.`}),!S&&oe&&oe.state!=="idle"&&e("span",{class:`mem-ft-result${oe.state==="error"?" warn":""}`,role:"status",children:Nc(oe)})]}),S&&e("div",{class:"mem-ft-note",role:"status",children:[e("span",{class:"mem-ft-result",children:S.text}),S.undo&&e("button",{class:"btn small ghost",disabled:r,onClick:()=>{re(S.undo)},children:"\uB418\uB3CC\uB9AC\uAE30"})]})]}),a.facts.length>0&&e("div",{class:"chips mem-ft-filters",role:"group","aria-label":"\uAC78\uB7EC \uBCF4\uAE30",children:Wi.map(([B,W])=>e("button",{class:"chip","aria-pressed":E===B,onClick:()=>_(B),children:[W,B!=="all"&&e("small",{children:rt(C.counts[B])})]},B))}),n&&n.conflicts.length>0&&e(zc,{data:n}),!a.facts.length&&e(Ze,{title:"\uC544\uC9C1 \uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC774 \uC5C6\uC5B4\uC694."}),a.facts.length>0&&!C.people.size&&!C.offCount&&e(Ze,{title:"\uC5EC\uAE30\uC5D0 \uB9DE\uB294 \uC0AC\uC2E4\uC774 \uC5C6\uC5B4\uC694.",children:"'\uC804\uCCB4'\uB97C \uB204\uB974\uBA74 \uBAA8\uB450 \uBCF4\uC5EC\uC694."}),[...C.people].map(([B,W])=>{let he=[...W.values()].reduce((G,ue)=>G+ue.length,0),O=[...Lt.map(G=>G.key),un].filter(G=>W.has(G));return e(Pc,{id:`${o}|person|${B}|${E}`,title:B,count:rt(he),open:ve,children:O.map(G=>{let ue=W.get(G);return e(Ji,{id:`${o}|${B}|${G}|${E}`,title:As(G===un?null:G),count:ue.length,open:ve||he<=12||O.length===1,topic:G,tools:u?e("button",{class:"btn small ghost mem-ft-all",onClick:Je=>{Je.preventDefault(),se(ue)},children:ue.every(Je=>g.has(Je.id))?"\uBAA8\uB450 \uD480\uAE30":"\uBAA8\uB450 \uACE0\uB974\uAE30"}):null,children:ue.map(Je=>R(Je))},`${G}:${E}`)})},`${B}:${E}`)}),C.offCount>0&&e("section",{class:"mem-panel mem-ft-off",children:e(Ji,{id:`${o}|off|${E}`,title:"\uAE30\uC5B5\uC5D0 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uB294 \uC0AC\uC2E4",count:C.offCount,open:!1,topic:"off",hint:"\uB2F5\uBCC0\uC5D0\uC11C \uBE90\uAC70\uB098, \uCDA9\uB3CC\uC5D0\uC11C \uB4A4\uB85C \uBB3C\uB838\uAC70\uB098, \uB2E4\uB978 \uC0AC\uC2E4\uB85C \uD569\uCCD0\uC9C4 \uAC83\uC774\uC5D0\uC694. \uC9C0\uC6B0\uC9C0 \uC54A\uACE0 \uC5EC\uAE30 \uBAA8\uC544 \uB46C\uC694.",children:Fc.filter(([B])=>C.off.has(B)).map(([B,W])=>e("div",{class:"mem-ft-why","data-off":B,children:[e("small",{children:[W," ",rt(C.off.get(B).length)]}),C.off.get(B).map(he=>R(he,{who:!0}))]},B))},`off:${E}`)}),u&&g.size>0&&e("div",{class:"mem-bulk mem-ft-bulk",role:"region","aria-label":"\uACE0\uB978 \uC0AC\uC2E4",children:[e("span",{children:[rt(g.size),"\uAC1C \uACE0\uB984"]}),e("button",{class:"btn small",disabled:r||H,onClick:()=>x(!0),children:"\uC8FC\uC81C \uC62E\uAE30\uAE30"}),e("button",{class:"btn small",disabled:r,onClick:()=>{q()},children:"\uB2F5\uBCC0\uC5D0\uC11C \uBE7C\uAE30"}),e("button",{class:"btn small danger",disabled:r,onClick:()=>{Z()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]})]}),k&&e(Me,{title:`\uC8FC\uC81C \uC62E\uAE30\uAE30 \xB7 ${rt(g.size)}\uAC1C`,onClose:()=>x(!1),children:[e("p",{class:"field-hint",children:"\uC9C1\uC811 \uC62E\uAE34 \uC0AC\uC2E4\uC740 \uB098\uC911\uC5D0 \uC8FC\uC81C\uB97C \uB2E4\uC2DC \uB098\uB220\uB3C4 \uADF8 \uC790\uB9AC\uC5D0 \uC788\uC5B4\uC694."}),e("div",{class:"mem-ft-moves",children:[...Lt.map(B=>B.key),un].map(B=>e("button",{class:"btn",disabled:r,"data-move":B,onClick:async()=>{await P([...g],B===un?null:B)&&ne()},children:As(B===un?null:B)},B))})]}),de&&e(jc,{fact:de,replaced:!!(de.replacedBy&&C.ids.has(de.replacedBy)),topic:v?C.topicOf(de):void 0,byHand:C.hand.has(de.id),locked:H,onMove:B=>P([de.id],B),onClose:()=>c(null)},de.id),f&&e(gs,{onClose:()=>d(!1)})]})}function Nc(t){let n=rt(t.sorted??0),a=t.left??0;return t.state==="done"?a?t.again?`\uBC29\uAE08 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694. ${rt(a)}\uAC1C\uB294 \uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD574 \uADF8\uB300\uB85C \uB450\uC5C8\uC5B4\uC694.`:`\uBC29\uAE08 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694. ${rt(a)}\uAC1C\uB294 \uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD574 '${Gt}'\uC5D0 \uC788\uC5B4\uC694 (\uC9C1\uC811 \uC62E\uAE30\uAC70\uB098 \uD55C \uBC88 \uB354 \uB20C\uB7EC \uBCF4\uC138\uC694).`:`\uBC29\uAE08 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694.`:t.state==="stopped"?t.note==="organizing"?`\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC\uAC00 \uC2DC\uC791\uB418\uC5B4 \uBA48\uCDC4\uC5B4\uC694. \uADF8\uB54C\uAE4C\uC9C0 ${n}\uAC1C\uB97C \uB098\uB234\uACE0, \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB2E4\uC2DC \uB204\uB974\uBA74 \uC774\uC5B4\uC11C \uD574\uC694.`:`\uBA48\uCDC4\uC5B4\uC694. \uADF8\uB54C\uAE4C\uC9C0 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694.`:t.state==="error"?`\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694: ${t.error||"\uAE4C\uB2ED\uC744 \uC54C \uC218 \uC5C6\uC5B4\uC694"} ${(t.sorted??0)>0?`\uADF8\uB54C\uAE4C\uC9C0 \uB098\uB208 ${n}\uAC1C\uB294 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.`:""}`.trim():""}function Pc(t){let[,n]=w(0),a=xa.get(t.id)??t.open;return e("details",{class:"mem-panel mem-fold mem-ft-person",open:a,onToggle:s=>{let i=s.currentTarget.open;i!==a&&(xa.set(t.id,i),n(o=>o+1))},children:[e("summary",{class:"mem-panel-h",children:[e("b",{children:t.title}),e("span",{class:"mem-count",children:t.count}),e(j,{name:"down"})]}),a&&t.children]})}function Ji(t){let[,n]=w(0),a=xa.get(t.id)??t.open;return e("details",{class:"mem-ft-topic","data-topic":t.topic,open:a,onToggle:s=>{let i=s.currentTarget.open;i!==a&&(xa.set(t.id,i),n(o=>o+1))},children:[e("summary",{children:[e("b",{children:t.title}),t.tools,e("span",{class:"mem-count",children:rt(t.count)}),e(j,{name:"down"})]}),a&&t.hint&&e("p",{class:"field-hint",children:t.hint}),a&&t.children]})}function Oc(t){let n=Pe(),a=t.fact;return e("div",{class:`mem-fact mem-fact-c${t.off?" is-off":""}`,"data-fact":a.id,children:[t.picking&&e("span",{class:"mem-pick","aria-hidden":"true",children:e(pn,{on:t.picked})}),e("button",{class:"mem-fact-open","aria-label":t.picking?`${a.id} \uACE0\uB974\uAE30`:`${a.id} \uC0AC\uC2E4 \uACE0\uCE58\uAE30`,"aria-pressed":t.picking?t.picked:void 0,onClick:t.onOpen,children:[e("span",{class:"mem-fact-text",children:n(a.text)}),e("span",{class:"mem-fact-meta",children:[e("span",{class:"mem-fact-id",children:a.id}),t.who&&e(X,{children:a.about||"\uADF8 \uBC16"}),a.state===!0&&e(X,{children:"\uC9C0\uAE08 \uC0C1\uD0DC"}),Yi(a)&&e(X,{tone:"ok",children:"\uC9C1\uC811 \uACE0\uCE68"}),t.pinned&&e(X,{tone:"ok",children:"\uC911\uC694"}),(a.unaware?.length??0)+(a.guess?.length??0)>0&&e(X,{tone:"warn",children:"\uBAA8\uB974\uB294 \uC0AC\uB78C \uC788\uC74C"}),t.off==="merged"&&e(X,{tone:"warn",children:[a.replacedBy,"\uB85C \uD569\uCCD0\uC9D0"]})]})]})]})}function jc({fact:t,replaced:n,topic:a,byHand:s,locked:i,onMove:o,onClose:r}){let{act:l,chatId:m,info:c,store:f,busy:d}=J(),u=Yt(c,f),[p,g]=w(t.text),[h,k]=w(Et(t.knownBy)),[x,E]=w(Et(t.unaware)),[_,v]=w(Et(t.guess)),y=t.sceneId?f?.scenes.find(S=>S.id===t.sceneId):null,I=async()=>{await l(()=>$.patch(N(m,`/facts/${ke(t.id)}`),{text:p,...u?{knownBy:h,unaware:x,guess:_}:{}}),"\uC0AC\uC2E4\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["store","info"])&&r()},M=async()=>{await te(`${t.id} \uC0AC\uC2E4\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await l(()=>$.del(N(m,`/facts/${ke(t.id)}`)),"\uC0AC\uC2E4\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["store","info"])&&r()};return e(Me,{title:e(z,{children:[t.id,e("span",{class:"mem-sub",children:t.about||"\uADF8 \uBC16"})]}),onClose:r,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{M()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",onClick:()=>{I()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:[!n&&e($t,{id:t.id}),y&&e(He,{scene:y,label:"\uC5D0\uC11C \uC54C\uAC8C \uB428"})]}),n&&e("p",{class:"mem-note",children:[t.replacedBy,"\uB85C \uD569\uCCD0\uC838\uC11C \uAE30\uC5B5\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694. \uACE0\uCE58\uB824\uBA74 ",t.replacedBy," \uB97C \uACE0\uCCD0 \uC8FC\uC138\uC694."]}),e(U,{label:"\uC0AC\uC2E4",value:p,onValue:g,long:!0,rows:4}),e(We,{text:t.text}),a!==void 0&&e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC8FC\uC81C"}),e("div",{class:"chips mem-ft-chips",role:"group","aria-label":"\uC8FC\uC81C \uACE0\uB974\uAE30",children:[Lt.map(S=>e("button",{class:"chip","aria-pressed":a===S.key,disabled:d||i,onClick:()=>{a===S.key?null:o(S.key)},children:S.label},S.key)),e("button",{class:"chip","aria-pressed":a===null,disabled:d||i,onClick:()=>{a===null?null:o(null)},children:Gt})]}),e("span",{class:"field-hint",children:i?"\uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uC62E\uAE38 \uC218 \uC788\uC5B4\uC694.":s?"\uC9C1\uC811 \uC62E\uAE34 \uC0AC\uC2E4\uC774\uC5D0\uC694. \uC8FC\uC81C\uB97C \uB2E4\uC2DC \uB098\uB220\uB3C4 \uC774 \uC790\uB9AC\uC5D0 \uC788\uC5B4\uC694.":"\uB204\uB974\uBA74 \uBC14\uB85C \uC62E\uACA8\uC694. \uD654\uBA74\uC5D0\uC11C \uB098\uB220 \uBCF4\uB294 \uB370\uB9CC \uC4F0\uACE0, \uB2F5\uBCC0\uC5D0 \uB123\uB294 \uAE30\uC5B5 \uAE00\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694."})]}),u?e(z,{children:[e(U,{label:"\uC544\uB294 \uC0AC\uB78C",value:h,onValue:k,placeholder:"\uBE44\uC6CC \uB450\uBA74 \uB530\uB85C \uC815\uD558\uC9C0 \uC54A\uC544\uC694",hint:"\uC27C\uD45C\uB85C \uB098\uB220\uC694."}),e(U,{label:"\uC544\uC9C1 \uBAA8\uB974\uB294 \uC778\uBB3C",value:x,onValue:E,placeholder:"\uBAA8\uB450 \uC54C\uBA74 \uBE44\uC6CC\uC694"}),e(U,{label:"\uC9D0\uC791\uB9CC \uD558\uB294 \uC778\uBB3C",value:_,onValue:v,placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}):e(z,{children:[e(Qt,{label:"\uC544\uB294 \uC0AC\uB78C",list:t.knownBy,tone:"ok"}),e(Qt,{label:"\uBAA8\uB974\uB294 \uC0AC\uB78C",list:t.unaware,tone:"warn"}),e(Qt,{label:"\uC9D0\uC791\uB9CC",list:t.guess})]})]})}function zc({data:t}){let{act:n,chatId:a,store:s}=J(),i=r=>r?s?.scenes.find(l=>l.id===r)??null:null,o=(r,l,m)=>{n(()=>$.post(N(a,`/conflicts/${ke(r)}`),{action:l}),m,["conflicts","info"])};return e(ee,{title:t.open?`\uC11C\uB85C \uB2E4\uB978 \uAE30\uB85D ${t.open}\uAC74`:"\uC11C\uB85C \uB2E4\uB978 \uAE30\uB85D (\uBAA8\uB450 \uB2F5\uD568)",open:t.open>0,hint:"\uAC19\uC740 \uC0AC\uB78C \xB7 \uB300\uC0C1\uC758 \uAE30\uB85D \uC911 \uC5B4\uAE0B\uB098 \uBCF4\uC774\uB294 \uAC70\uC608\uC694. \uBAA8\uB378 \uC5C6\uC774 \uAE00\uB9CC \uACAC\uC900 \uAC70\uB77C \uD2C0\uB9B4 \uC218 \uC788\uC5B4\uC694. '\uC55E\uC758 \uAC83 \uB0A8\uAE30\uAE30' \xB7 '\uB4A4\uC758 \uAC83 \uB0A8\uAE30\uAE30'\uB294 \uB0A8\uAE30\uC9C0 \uC54A\uC740 \uCABD\uC744 \uAE30\uC5B5 \uCE78\uC5D0\uC11C\uB9CC \uBE7C\uACE0(\uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694), '\uB458 \uB2E4 \uB9DE\uC74C' \xB7 '\uBB34\uC2DC'\uB294 \uC544\uBB34\uAC83\uB3C4 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694.",children:t.conflicts.map(r=>e("div",{class:"mem-conflict",children:[e("b",{children:[r.about,": ",r.reason]}),e("div",{class:"mem-pair",children:[["\uC55E",r.a,r.aText,r.aScene],["\uB4A4",r.b,r.bText,r.bScene]].map(([l,m,c,f])=>e("div",{class:"mem-pair-side",children:[e("small",{children:[l," ",m]}),e("p",{children:c}),e(He,{scene:i(f)})]},l))}),r.status==="open"?e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>o(r.id,"keepA","\uC55E\uC758 \uAC83\uC744 \uB0A8\uAE30\uACE0 \uB4A4\uC758 \uAC83\uC740 \uAE30\uC5B5 \uCE78\uC5D0\uC11C \uBE90\uC5B4\uC694."),children:"\uC55E\uC758 \uAC83 \uB0A8\uAE30\uAE30"}),e("button",{class:"btn small",onClick:()=>o(r.id,"keepB","\uB4A4\uC758 \uAC83\uC744 \uB0A8\uAE30\uACE0 \uC55E\uC758 \uAC83\uC740 \uAE30\uC5B5 \uCE78\uC5D0\uC11C \uBE90\uC5B4\uC694."),children:"\uB4A4\uC758 \uAC83 \uB0A8\uAE30\uAE30"}),e("button",{class:"btn small",onClick:()=>o(r.id,"both","\uB458 \uB2E4 \uB9DE\uB294 \uAC83\uC73C\uB85C \uD588\uC5B4\uC694."),children:"\uB458 \uB2E4 \uB9DE\uC74C"}),e("button",{class:"btn small ghost",onClick:()=>o(r.id,"dismiss","\uC774 \uCDA9\uB3CC\uC744 \uBB34\uC2DC\uD588\uC5B4\uC694."),children:"\uBB34\uC2DC"})]}):e("p",{class:"field-hint",children:["\uB0B4 \uB2F5: ",Ic[r.status]??r.status," ",e("button",{class:"btn small ghost",onClick:()=>o(r.id,"reopen","\uB2E4\uC2DC \uC5F4\uC5C8\uC5B4\uC694."),children:"\uB2E4\uC2DC \uC5F4\uAE30"})]})]},r.id))})}var Qi=40,qc=400,Xi=30,Zi=10,el=8,Ds=8,Bc=10,ht=t=>t.replace(/\s+/g,"").toLowerCase(),Ls=t=>t.filter((n,a)=>n&&t.findIndex(s=>ht(s)===ht(n))===a),tl=t=>t instanceof Error?t.message:String(t);function Is(t){let{chatId:n,item:a=null}=t,s=t.messageId??a?.source?.messageId??null,[i,o]=w(a?.name??""),[r,l]=w(a?.details??""),[m,c]=w(a?.people??[]),[f,d]=w(a?.scenes??[]),[u,p]=w(a?.place??""),[g,h]=w(a?.keywords??[]),[k,x]=w(a?.pinned??!1),[E,_]=w(null),[v,y]=w(null),[I,M]=w(!1),[S,F]=w(!1),[K,C]=w(""),[H,de]=w(""),[_e,se]=w(!1);Q(()=>{if(!s)return;let O=!0;return $.get(`${ie(n,"/props/source")}?message=${ke(s)}`).then(G=>{if(!O)return;_(G);let ue=G.scene?.id;!a&&ue&&d(Je=>Je.length?Je:[ue])}).catch(G=>O&&y(tl(G))),()=>{O=!1}},[n,s]);let ne=E?.source??a?.source??null,q={...a?.sceneTitles??{},...E?.scene?{[E.scene.id]:E.scene.title}:{}},Z=Ls([...m,...E?.rule.people??[],...E?.people??[]]),P=_e?Z:Z.slice(0,Math.max(Bc,m.length)),re=E?.places??t.places??[],V=E?.scene?.place??null,Ce=V?re.find(O=>ht(O)===ht(V))??(re.length?null:V):null,R=O=>{if(m.some(G=>ht(G)===ht(O)))return c(m.filter(G=>ht(G)!==ht(O)));if(m.length>=el)return ae(`\uC778\uBB3C\uC740 ${el}\uBA85\uAE4C\uC9C0 \uC774\uC744 \uC218 \uC788\uC5B4\uC694.`,"error");c([...m,O])},oe=()=>{let O=K.trim().slice(0,Xi);if(ht(O).length<2)return ae("\uD0A4\uC6CC\uB4DC\uB294 \uB450 \uAE00\uC790 \uC774\uC0C1\uC774\uC5B4\uC57C \uD574\uC694.","error");if(g.some(G=>ht(G)===ht(O)))return C("");if(g.length>=Zi)return ae(`\uD0A4\uC6CC\uB4DC\uB294 ${Zi}\uAC1C\uAE4C\uC9C0\uC608\uC694.`,"error");h([...g,O]),C("")},ve=()=>{let O=H.trim().match(/^s?\s*(\d+)$/i);if(!O)return ae("\uC7A5\uBA74 \uBC88\uD638\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694. \uC608: S12","error");let G=`S${Number(O[1])}`;if(!f.includes(G)){if(f.length>=Ds)return ae(`\uC7A5\uBA74\uC740 ${Ds}\uAC1C\uAE4C\uC9C0 \uC774\uC744 \uC218 \uC788\uC5B4\uC694.`,"error");d([...f,G])}de("")},B=async()=>{if(!(!s||!i.trim()||(r.trim()||m.length||u||g.length)&&!await te("AI \uCD08\uC548\uC73C\uB85C \uBC14\uAFC0\uAE4C\uC694?",{body:"\uC801\uC5B4 \uB454 \uC138\uBD80\uC0AC\uD56D \xB7 \uC778\uBB3C \xB7 \uC7A5\uC18C \xB7 \uD0A4\uC6CC\uB4DC\uB97C AI \uCD08\uC548\uC73C\uB85C \uBC14\uAFD4\uC694. \uC774\uC5B4 \uB454 \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.",ok:"\uBC14\uAFB8\uAE30"}))){M(!0);try{let G=await $.post(ie(n,"/props/draft"),{messageId:s,name:i});l(G.details),c(G.people),p(G.place??""),h(G.keywords),G.scenes.length&&d(ue=>Ls([...ue,...G.scenes]).slice(0,Ds))}catch(G){kt(G)}finally{M(!1)}}},W=async()=>{F(!0);try{let O={name:i,details:r,people:m,scenes:f,place:u.trim()||null,keywords:g,pinned:k},G=a?await $.post(ie(n,`/prop/${ke(a.id)}`),{item:O}):await $.post(ie(n,"/props"),{messageId:s,item:O});ae(a?"\uC18C\uD488\uC744 \uACE0\uCCE4\uC5B4\uC694.":"\uC18C\uD488\uC73C\uB85C \uB0A8\uACBC\uC5B4\uC694.","info",!a&&t.onShow?{label:"\uBCF4\uAE30",run:t.onShow}:void 0),t.onSaved?.(G),t.onClose()}catch(O){kt(O),F(!1)}},he=async()=>{if(!(!a||!await te("\uC774 \uC18C\uD488\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{body:"\uB2F5\uC7A5\uC5D0\uB3C4 \uB354\uB294 \uB123\uC9C0 \uC54A\uC544\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})))try{let O=await $.del(ie(n,`/prop/${ke(a.id)}`));ae("\uC18C\uD488\uC744 \uC9C0\uC6E0\uC5B4\uC694."),t.onSaved?.(O),t.onClose()}catch(O){kt(O)}};return!a&&v===Ya?e(Me,{title:t.title??"\uC18C\uD488\uC73C\uB85C \uB0A8\uAE30\uAE30",onClose:t.onClose,children:e("p",{class:"mem-note",children:v})}):e(Me,{title:t.title??(a?"\uC18C\uD488 \uACE0\uCE58\uAE30":"\uC18C\uD488\uC73C\uB85C \uB0A8\uAE30\uAE30"),onClose:t.onClose,dirty:"auto",footer:e("div",{class:"mem-foot",children:[a&&e("button",{class:"btn small danger",onClick:()=>{he()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("span",{class:"mem-foot-text"}),e("button",{class:"btn primary",disabled:!i.trim()||S||I,onClick:()=>{W()},children:S?"\uC800\uC7A5\uD558\uB294 \uC911\u2026":"\uC800\uC7A5"})]}),children:[e("div",{class:"field",children:[e("span",{class:"field-label",children:["\uC6D0\uBB38",ne?.number?` #${ne.number}`:""]}),ne?e("blockquote",{class:"mem-quote-text prop-source",children:ne.text}):!v&&s?e("span",{class:"field-hint",children:"\uC6D0\uBB38\uC744 \uC77D\uB294 \uC911\u2026"}):null,v&&e("span",{class:"field-hint",children:a?"\uC6D0\uBB38 \uBA54\uC2DC\uC9C0\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB0A8\uAE38 \uB54C \uC801\uC5B4 \uB454 \uC6D0\uBB38\uC774\uC5D0\uC694. AI\uB85C \uCC44\uC6B0\uAE30\uB294 \uC6D0\uBB38\uC774 \uC788\uC5B4\uC57C \uD574\uC694.":v})]}),e(U,{label:"\uC774\uB984",value:i,onValue:o,maxLength:Qi,placeholder:"\uC608: \uD30C\uB780 \uBAA9\uB3C4\uB9AC"}),e("div",{class:"field",children:[e("button",{class:"btn small",disabled:!i.trim()||!s||!E||I||S,onClick:()=>{B()},children:[e(j,{name:"sparkle"}),I?"\uCC44\uC6B0\uB294 \uC911\u2026":"AI\uB85C \uCC44\uC6B0\uAE30 (\uC720\uB8CC)"]}),e("span",{class:"field-hint",children:"\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uD55C \uBC88 \uBB3C\uC5B4 \uC138\uBD80\uC0AC\uD56D \xB7 \uC778\uBB3C \xB7 \uC7A5\uC18C \xB7 \uD0A4\uC6CC\uB4DC\uB97C \uCC44\uC6CC\uC694. \uACE0\uCCD0\uC11C \uC800\uC7A5\uD558\uBA74 \uB3FC\uC694."})]}),e(U,{label:"\uC138\uBD80\uC0AC\uD56D",value:r,onValue:l,long:!0,rows:6,maxLength:qc,placeholder:"\uC0DD\uAE40\uC0C8 \xB7 \uB204\uAC00 \uB204\uAD6C\uC5D0\uAC8C \uC8FC\uC5C8\uB294\uC9C0 \xB7 \uC5BD\uD78C \uC77C \xB7 \uC5B4\uB514\uC5D0 \uC788\uB294\uC9C0"}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC778\uBB3C"}),Z.length?e("div",{class:"mem-chips prop-people",children:[P.map(O=>{let G=m.some(ue=>ht(ue)===ht(O));return e("button",{class:"chip","aria-pressed":G,onClick:()=>R(O),children:O},O)}),Z.length>P.length&&e("button",{class:"chip",onClick:()=>se(!0),children:["\uB354 \uBCF4\uAE30 (",Z.length-P.length,")"]})]}):e("span",{class:"field-hint",children:E||v?"\uACE0\uB97C \uC218 \uC788\uB294 \uC0AC\uB78C\uC774 \uC544\uC9C1 \uC5C6\uC5B4\uC694.":"\uC0AC\uB78C \uBAA9\uB85D\uC744 \uC77D\uB294 \uC911\u2026"}),e("span",{class:"field-hint",children:"\uACE0\uB974\uBA74 \uD0A4\uC6CC\uB4DC\uAC00 \uB098\uC640\uB3C4 \uC774 \uC0AC\uB78C\uC774 \uC9C0\uAE08 \uC7A5\uBA74\uC774\uB098 \uB300\uD654\uC5D0 \uC788\uC744 \uB54C\uB9CC \uB123\uC5B4\uC694."})]}),e("div",{class:"field",children:[re.length?e(me,{label:"\uC7A5\uC18C",value:u,options:[["","\uC774\uC5B4 \uB454 \uC7A5\uC18C \uC5C6\uC74C"],...Ls(u?[u,...re]:re).map(O=>[O,O])],onChange:p}):e(U,{label:"\uC7A5\uC18C",value:u,onValue:p,maxLength:Qi,placeholder:"\uC7A5\uBA74\uC758 \uC7A5\uC18C \uC774\uB984"}),Ce&&ht(Ce)!==ht(u)&&e("div",{class:"mem-chips",children:e("button",{class:"chip",onClick:()=>p(Ce),children:["\uC6D0\uBB38 \uC7A5\uBA74\uC758 \uC7A5\uC18C: ",Ce]})}),e("span",{class:"field-hint",children:"\uC9C0\uAE08 \uC7A5\uBA74\uC774 \uC774 \uC7A5\uC18C\uBA74 \uD0A4\uC6CC\uB4DC \uC5C6\uC774\uB3C4 \uB123\uC5B4\uC694. \uB298 \uADF8 \uC790\uB9AC\uC5D0 \uC788\uB294 \uAC83\uC5D0\uB9CC \uC774\uC5B4 \uC8FC\uC138\uC694."})]}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC7A5\uBA74"}),f.length>0&&e("div",{class:"mem-chips",children:f.map(O=>e("button",{class:"chip","aria-label":`${O} \uBE7C\uAE30`,onClick:()=>d(f.filter(G=>G!==O)),children:[O,q[O]?` ${q[O]}`:"",e(j,{name:"close"})]},O))}),e("div",{class:"prop-add",children:[e("input",{class:"input",value:H,placeholder:"\uC7A5\uBA74 \uBC88\uD638 (\uC608: S12)",inputMode:"text",onInput:O=>de(O.target.value),onKeyDown:O=>O.key==="Enter"&&ve()}),e("button",{class:"btn small",disabled:!H.trim(),onClick:ve,children:"\uC787\uAE30"})]}),e("span",{class:"field-hint",children:"\uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uC774 \uC18C\uD488\uC774 \uB098\uC628 \uC7A5\uBA74\uC73C\uB85C \uAC08 \uC218 \uC788\uAC8C \uC774\uC5B4 \uB46C\uC694."})]}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uD0A4\uC6CC\uB4DC"}),g.length>0&&e("div",{class:"mem-chips",children:g.map(O=>e("button",{class:"chip","aria-label":`${O} \uBE7C\uAE30`,onClick:()=>h(g.filter(G=>G!==O)),children:[O,e(j,{name:"close"})]},O))}),e("div",{class:"prop-add",children:[e("input",{class:"input",value:K,maxLength:Xi,placeholder:"\uB300\uD654\uC5D0\uC11C \uC774 \uC18C\uD488\uC744 \uBD80\uB974\uB294 \uB9D0",onInput:O=>C(O.target.value),onKeyDown:O=>O.key==="Enter"&&oe()}),e("button",{class:"btn small",disabled:!K.trim(),onClick:oe,children:"\uB354\uD558\uAE30"})]}),e("span",{class:"field-hint",children:"\uB0B4 \uC0C8 \uBA54\uC2DC\uC9C0\uB098 \uBC14\uB85C \uC55E \uB2F5\uC7A5\uC5D0 \uC774 \uB9D0\uC774 \uB098\uC624\uBA74 \uB123\uC5B4\uC694. \uBE44\uC6B0\uBA74 \uC774\uB984\uC73C\uB85C \uCC3E\uC544\uC694."})]}),e(mt,{label:"\uB298 \uB123\uAE30",hint:"\uD0A4\uC6CC\uB4DC\uAC00 \uB098\uC624\uC9C0 \uC54A\uC544\uB3C4 \uB2F5\uC7A5\uB9C8\uB2E4 \uB123\uC5B4\uC694.",checked:k,onChange:x}),e("p",{class:"field-hint",children:"\uB2F5\uC7A5\uB9C8\uB2E4 \uC18C\uD488\uC740 \uC138 \uAC1C \xB7 600\uC790\uAE4C\uC9C0 \uB4E4\uC5B4\uAC00\uC694 (\uB298 \uB123\uAE30 \u2192 \uD0A4\uC6CC\uB4DC \u2192 \uC7A5\uC18C \uCC28\uB840)."})]})}function nl(){let{chatId:t}=J(),[n,a]=w(null),[s,i]=w(null),[o,r]=w(null);return Q(()=>{let l=!0;return a(null),i(null),$.get(ie(t,"/props")).then(m=>l&&a(m)).catch(m=>l&&i(tl(m))),()=>{l=!1}},[t]),s?e("p",{class:"mem-note warn",children:["\uC18C\uD488\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",s]}):n?e(z,{children:[e(ee,{title:"\uC18C\uD488",count:n.count,hint:`\uCC44\uD305\uC5D0\uC11C \uC9C1\uC811 \uACE0\uB978 \uBB3C\uAC74 \xB7 \uADF8\uB9BC \xB7 \uD3B8\uC9C0 \uAC19\uC740 \uAC83\uC774\uC5D0\uC694. \uB298 \uB123\uAE30 \xB7 \uD0A4\uC6CC\uB4DC \xB7 \uC7A5\uC18C\uAC00 \uB9DE\uC73C\uBA74 \uB2F5\uC7A5\uC5D0 \uB123\uC5B4\uC694 (${n.inject.items}\uAC1C \xB7 ${n.inject.chars}\uC790\uAE4C\uC9C0).`,children:[!n.items.length&&e(Ze,{title:"\uC544\uC9C1 \uB0A8\uAE34 \uC18C\uD488\uC774 \uC5C6\uC5B4\uC694",children:"\uC5ED\uD560\uADF9 \uBA54\uC2DC\uC9C0\uB97C \uB204\uB974\uBA74 \uB098\uC624\uB294 \uB2E8\uCD94 \uC904\uC758 \uCC45\uAF42\uC774(\uC18C\uD488\uC73C\uB85C \uB0A8\uAE30\uAE30)\uB85C \uB0A8\uACA8\uC694."}),n.items.length>0&&e("div",{class:"mem-rows",children:n.items.map(l=>e(na,{id:`${t}|prop|${l.id}`,class:"prop-card",attrs:{"data-prop":l.id},title:e("b",{class:"mem-title",children:[l.pinned&&e(j,{name:"pin"}),l.name]}),children:e("div",{class:"mem-wcard mem-wfold-body",children:[e("div",{class:"mem-wcard-main",children:[l.details&&e("span",{class:"mem-sum open",children:l.details}),e(Qt,{label:"\uC778\uBB3C",list:l.people}),e(Qt,{label:"\uC7A5\uC18C",list:l.place?[l.place]:[]}),e("span",{class:"mem-meta",children:[e("span",{children:["\uD0A4\uC6CC\uB4DC ",l.keywords.join(", ")]}),l.source?.number?e("span",{children:["\uC6D0\uBB38 #",l.source.number]}):null,l.pinned&&e("span",{children:"\uB298 \uB123\uAE30"})]}),l.scenes.length>0&&e("span",{class:"mem-links",children:l.scenes.map(m=>e(He,{scene:{id:m,title:l.sceneTitles?.[m]??""}},m))})]}),e(Xe,{label:`${l.name} \uACE0\uCE58\uAE30`,onClick:()=>r(l)})]})},l.id))})]}),o&&e(Is,{chatId:t,item:o,places:n.places,onClose:()=>r(null),onSaved:a},o.id)]}):e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"})}function fn({t,onOpen:n,pick:a,picked:s,onPick:i,badge:o}){let{info:r}=J(),l=Pe(),m=t.status!=="open",c=[t.who,t.toward].filter(Boolean).join(" \u2192 "),f=t.due?`\uC57D\uC18D\uD55C \uB54C ${[t.due.date,t.due.time].filter(Boolean).join(" ")}`:t.period?`\uAE30\uAC04 ${t.period.from.slice(2,10)}~${t.period.to.slice(2,10)}`:"";return e("div",{class:`mem-thread${m?" is-off":""}`,"data-tid":t.id,children:[a&&e("button",{class:"mem-pick","aria-label":`${t.id} \uACE0\uB974\uAE30`,"aria-pressed":s,onClick:i,children:e(pn,{on:!!s})}),e("button",{class:"mem-card-main",onClick:n,children:[e("span",{class:"mem-tags",children:[o&&e("span",{class:"mem-badge",children:o}),e(X,{tone:m?void 0:"ink",children:t.plan?"\uC791\uAC00 \uACC4\uD68D":St[t.kind]??t.kind}),r?.recallPrefs?.pinned.includes(t.id)&&e(X,{tone:"ok",children:"\uC911\uC694"}),r?.recallPrefs?.excluded.includes(t.id)&&e(X,{tone:"warn",children:"\uBE8C"})]}),e("b",{class:"mem-title",children:l(t.title)}),t.latest&&!m&&e("span",{class:"mem-now",children:["\uC9C0\uAE08: ",l(t.latest.text)]}),e("span",{class:"mem-meta",children:[e("span",{children:t.id}),c&&e("span",{children:c}),f&&e("span",{children:f}),(t.unaware?.length??0)>0&&e("span",{children:["\uBAA8\uB984: ",t.unaware.join(", ")]}),(t.guess?.length??0)>0&&e("span",{children:["\uC9D0\uC791\uB9CC: ",t.guess.join(", ")]}),m&&e("span",{children:["\uB2EB\uD798: ",l(t.closed?.how)]})]})]}),!a&&e(Xe,{label:`${t.id} \uD56D\uBAA9 \uACE0\uCE58\uAE30`,onClick:n})]})}function al({focus:t}){let{info:n,threads:a,act:s,chatId:i,actions:o,log:r,trim:l,jump:m}=J(),[c,f]=w("all"),[d,u]=w("all"),[p,g]=w(null),[h,k]=w(!1),[x,E]=w(new Set);if(Q(()=>{t&&g(t)},[t]),!a||!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let _=Xn(n,a),v=P=>_-Qn(P)>=cn,y=a.filter(P=>P.status==="open"),I=a.filter(P=>P.status!=="open"),M=y.filter(P=>P.plan),S=[...new Set(y.flatMap(P=>[P.who,P.toward]).filter(Boolean).flatMap(P=>String(P).split(/\s*[·,]\s*/)))],F=P=>d!=="all"&&![P.who,P.toward].some(re=>re&&String(re).includes(d))?!1:c==="all"?!0:c==="old"?v(P):P.kind===c,K=P=>P.due?.date||P.period?.to||"",C=(P,re)=>(K(P)?0:1)-(K(re)?0:1)||K(P).localeCompare(K(re)),H=Xa.map(P=>[P,y.filter(re=>re.kind===P&&!re.plan&&F(re)).sort(P==="promise"?C:()=>0)]).filter(([,P])=>P.length),de=y.filter(P=>!P.plan&&F(P)),_e=p?a.find(P=>P.id===p):null,se=o[0]?.undo?o[0]:null,ne=P=>{let re=new Set(x);re.has(P)?re.delete(P):re.add(P),E(re)},q=async()=>{let P=[...x],re=[];await s(async()=>{try{for(let Ce of P)await $.post(N(i,`/threads/${ke(Ce)}/close`),{how:"\uC9C1\uC811 \uB2EB\uC74C"}),re.push(Ce)}finally{re.length&&r(`${re.join(", ")} \uB2EB\uC74C`,async()=>{for(let Ce of re)await $.post(N(i,`/threads/${ke(Ce)}/reopen`))})}},`${P.length}\uAC1C\uB97C \uB2EB\uC558\uC5B4\uC694. \uC704\uC758 '\uB418\uB3CC\uB9AC\uAE30'\uB85C \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694.`,["threads","info"])&&(E(new Set),k(!1))},Z=async()=>{let P=[...x];if(!await te(`\uD56D\uBAA9 ${P.length}\uAC1C\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uAE30\uC5B5\uC5D0\uC11C \uC544\uC608 \uC9C0\uC6CC\uC694. \uB2E4\uC2DC \uC815\uB9AC\uD574\uB3C4 \uB418\uC0B4\uC544\uB098\uC9C0 \uC54A\uACE0, \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB05D\uB09C \uC77C\uC774\uBA74 '\uB2EB\uAE30'\uAC00 \uB098\uC544\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;await s(async()=>{for(let V of P)await $.del(ie(i,`/threads/${ke(V)}`))},`\uD56D\uBAA9 ${P.length}\uAC1C\uB97C \uC9C0\uC6E0\uC5B4\uC694.`,["threads","info"])&&(E(new Set),k(!1))};return e(z,{children:[e("p",{class:"field-hint mem-lead",children:["\uC57D\uC18D \xB7 \uAC10\uC815 \xB7 \uC0C1\uD0DC \xB7 \uBE44\uBC00 \xB7 \uBBF8\uD574\uACB0 \uC77C\uC774\uC5D0\uC694. \u22EE \uB97C \uB204\uB974\uBA74 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6B0\uACE0, \uC798\uBABB \uB2EB\uD78C \uAC83\uC740 \uB2E4\uC2DC \uC5F4\uACE0, \uB05D\uB09C \uC77C\uC740 \uB2EB\uC544\uC694. \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC740 \uB2E4\uC2DC \uC368\uB3C4 \uB0A8\uC544\uC694. \uC5EC\uB7EC \uAC1C\uB97C \uB9D0\uB85C \uD55C\uAEBC\uBC88\uC5D0 \uB2EB\uAC70\uB098 \uACE0\uCE58\uB824\uBA74"," ",e("button",{class:"mem-inline",onClick:()=>m({tab:"curate"}),children:"AI \uC815\uB9AC"}),"\uC5D0 \uBD80\uD0C1\uD560 \uC218 \uC788\uC5B4\uC694."]}),se&&e("div",{class:"mem-note",role:"status",children:[e("span",{children:se.text}),e("button",{class:"btn small",onClick:()=>{s(async()=>{await se.undo(),se.undo=null,se.text+=" (\uB418\uB3CC\uB9BC)"},"\uB418\uB3CC\uB838\uC5B4\uC694.",["threads","info"])},children:[e(j,{name:"undo"}),"\uB418\uB3CC\uB9AC\uAE30"]})]}),M.length>0&&e(ee,{title:"\uC791\uAC00 \uACC4\uD68D",count:M.length,hint:l?b("\uC791\uAC00 \uACC4\uD68D\uC740 \uC4F0\uC9C0 \uC54A\uAE30\uB85C \uD574\uC11C, \uB2F5\uC7A5\uC5D0 \uB123\uC9C0 \uC54A\uACE0 \uC0C8\uB85C \uB9CC\uB4E4\uC9C0\uB3C4 \uC54A\uC544\uC694. \uC608\uC804\uC5D0 \uB0A8\uC740 \uAC83\uC740 \uC5EC\uAE30\uC11C \uB2EB\uAC70\uB098 \uC9C0\uC6B8 \uC218 \uC788\uC5B4\uC694."):b("OOC(\uC774\uC57C\uAE30 \uBC16 \uB300\uD654)\uC5D0\uC11C \uC815\uD55C \uC55E\uC73C\uB85C\uC758 \uC804\uAC1C\uC608\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uAE30\uBCF8\uC73C\uB85C '\uAC10\uCD94\uB294 \uAC83'(\uB2F5 \uC5C6\uB294 \uD55C \uC904)\uB9CC '\uC544\uC9C1 \uBC1D\uD788\uC9C0 \uB9D0 \uAC83'\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC11C, \uC778\uBB3C\uC774 \uBBF8\uB9AC \uC54C\uC544\uCC44\uC9C0 \uC54A\uC544\uC694. \uC774\uC57C\uAE30\uC5D0\uC11C \uB2E4 \uB4DC\uB7EC\uB098\uBA74 \uB2EB\uD600\uC694."),children:[!l&&e("button",{class:`chip${n.planAnswers?" on":""}`,"aria-pressed":!!n.planAnswers,onClick:()=>{s(()=>$.post(N(i,"/plan-answers"),{on:!n.planAnswers}),n.planAnswers?b("\uC791\uAC00 \uACC4\uD68D\uC740 \uAC10\uCD94\uB294 \uAC83\uB9CC \uB2F5\uC7A5\uC5D0 \uB123\uC5B4\uC694."):b("\uC791\uAC00 \uACC4\uD68D\uC758 \uB2F5\uAE4C\uC9C0 \uB2F5\uC7A5\uC5D0 \uB123\uC5B4\uC694."),["info"])},children:n.planAnswers?"\uB2F5\uAE4C\uC9C0 \uB123\uB294 \uC911":"\uB2F5\uC740 \uB123\uC9C0 \uC54A\uB294 \uC911"}),!l&&n.planAnswers&&e("p",{class:"field-hint",children:"\uB2F5\uAE4C\uC9C0 \uB123\uC73C\uBA74 \uBCF5\uC120\uC744 \uB9DE\uCDB0 \uAE54\uAE30\uB294 \uC26C\uC6CC\uC9C0\uC9C0\uB9CC, AI \uAC00 \uC778\uBB3C \uC0DD\uAC01\uC774\uB098 \uC11C\uC220\uC5D0 \uB2F5\uC744 \uD758\uB9B4 \uC218 \uC788\uC5B4\uC694."}),M.map(P=>e(fn,{t:P,onOpen:()=>g(P.id)},P.id))]}),e("div",{class:"mem-chips",role:"group","aria-label":"\uAC70\uB974\uAE30",children:[[["all","\uC804\uCCB4"],["old",`\uC624\uB798\uB428 ${y.filter(P=>!P.plan&&v(P)).length}`],...Xa.map(P=>[P,St[P]])].map(([P,re])=>e("button",{class:"chip","aria-pressed":c===P,onClick:()=>f(P),children:re},P)),S.length>0&&e("select",{class:"select mem-who","aria-label":"\uC0AC\uB78C\uC73C\uB85C \uAC70\uB974\uAE30",value:d,onChange:P=>u(P.target.value),children:[e("option",{value:"all",children:"\uBAA8\uB4E0 \uC0AC\uB78C"}),S.map(P=>e("option",{value:P,children:P},P))]})]}),c==="old"&&e("p",{class:"field-hint",children:[b("\uBA54\uC2DC\uC9C0\uAC00 "),cn,"\uAC1C \uB118\uAC8C \uC313\uC774\uB3C4\uB85D \uB9D0\uC774 \uC5C6\uB294 \uC77C\uC774\uC5D0\uC694. \uB05D\uB0AC\uB294\uC9C0 \uBCF4\uACE0 \uC5EC\uB7FF \uACE8\uB77C \uB2EB\uC744 \uC218 \uC788\uC5B4\uC694."]}),de.length>0&&e("div",{class:"btn-row",children:[e("button",{class:"btn small","aria-pressed":h,onClick:()=>{k(!h),E(new Set)},children:[e(j,{name:"check"}),h?"\uACE0\uB974\uAE30 \uB05D":"\uC5EC\uB7FF \uACE8\uB77C \uB2EB\uAC70\uB098 \uC9C0\uC6B0\uAE30"]}),h&&e("button",{class:"btn small ghost",onClick:()=>E(new Set(de.map(P=>P.id))),children:["\uBCF4\uC774\uB294 ",de.length,"\uAC1C \uBAA8\uB450"]})]}),!H.length&&!M.length&&e(Ze,{title:"\uC5F4\uB9B0 \uD56D\uBAA9\uC774 \uC5C6\uC5B4\uC694."}),H.map(([P,re])=>e(ee,{title:St[P],count:re.length,children:re.map(V=>e(fn,{t:V,onOpen:()=>g(V.id),pick:h,picked:x.has(V.id),onPick:()=>ne(V.id)},V.id))},P)),I.length>0&&e(ee,{title:"\uB2EB\uD78C \uD56D\uBAA9",count:I.length,open:!1,children:I.map(P=>e(fn,{t:P,onOpen:()=>g(P.id)},P.id))}),e(Hc,{}),h&&x.size>0&&e("div",{class:"mem-bulk",role:"region","aria-label":"\uACE0\uB978 \uD56D\uBAA9",children:[e("span",{children:[x.size,"\uAC1C \uACE0\uB984"]}),e("button",{class:"btn small danger",onClick:()=>{Z()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn small primary",onClick:()=>{q()},children:"\uACE0\uB978 \uAC83 \uB2EB\uAE30"})]}),_e&&e(ol,{t:_e,onClose:()=>g(null)},_e.id)]})}function sl({focus:t}){let{info:n,threads:a,clock:s}=J(),[i,o]=w(null);if(Q(()=>{t&&o(t)},[t]),!a||!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let r=a.filter(h=>h.kind==="promise"&&!h.mergedInto),l=new Map((n.deadlines??[]).map(h=>[h.id,h])),m=h=>h.due?.date||h.period?.to||"",c=r.filter(h=>h.status==="open"),f=c.filter(h=>l.get(h.id)?.state==="overdue").sort((h,k)=>m(h).localeCompare(m(k))),d=c.filter(h=>!f.includes(h)).sort((h,k)=>(m(h)?0:1)-(m(k)?0:1)||m(h).localeCompare(m(k))||(k.latest?.number??k.openedAt?.number??0)-(h.latest?.number??h.openedAt?.number??0)),u=r.filter(h=>h.status!=="open").sort((h,k)=>(k.closed?.at?.number??0)-(h.closed?.at?.number??0)),p=h=>{let k=l.get(h.id);return k?k.state==="shelved"?"\uAE30\uD55C \uC9C0\uB098\uACE0 \uD55C\uB3D9\uC548 \uB9D0 \uC5C6\uC74C":k.state==="unknown"?null:Zn(k):null},g=i?a.find(h=>h.id===i):null;return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uC57D\uC18D\uB9CC \uBAA8\uC544 \uBD10\uC694. \uC9C0\uD0AC \uC57D\uC18D\uC740 \uAE30\uD55C\uC774 \uAC00\uAE4C\uC6B4 \uAC83\uBD80\uD130, \uB05D\uB09C \uC57D\uC18D\uC740 \uC5B4\uB5BB\uAC8C \uB05D\uB0AC\uB294\uC9C0\uC640 \uD568\uAED8 \uB0A8\uC544\uC694. '\uC911\uC694'\uB85C \uB450\uBA74 \uAE30\uC5B5 \uCE78\uC774 \uBAA8\uC790\uB77C\uB3C4 \uB298 \uBA3C\uC800 \uB4E4\uC5B4\uAC00\uC694.")}),!c.length&&!u.length&&e(Ze,{title:"\uC544\uC9C1 \uC57D\uC18D\uC774 \uC5C6\uC5B4\uC694.",children:"\uC815\uB9AC\uAC00 \uB05D\uB098\uBA74 \uC774\uC57C\uAE30 \uC18D \uC57D\uC18D\uC774 \uC5EC\uAE30\uC5D0 \uBAA8\uC5EC\uC694."}),f.length>0&&e(ee,{title:"\uAE30\uD55C \uC9C0\uB09C \uC57D\uC18D",count:f.length,hint:`${s==="real"?"\uC624\uB298 \uB0A0\uC9DC\uB85C":"\uC791\uC911 \uB0A0\uC9DC\uB85C"} \uAE30\uD55C\uC774 \uC9C0\uB0AC\uB294\uB370 \uC544\uC9C1 \uC9C0\uCF30\uB2E4\uB294 \uB9D0\uC774 \uC5C6\uB294 \uC57D\uC18D\uC774\uC5D0\uC694. \uC9C0\uCF30\uAC70\uB098 \uAE68\uC84C\uC73C\uBA74 \uB2EB\uC544 \uC8FC\uC138\uC694.`,children:f.map(h=>e(fn,{t:h,badge:p(h),onOpen:()=>o(h.id)},h.id))}),d.length>0&&e(ee,{title:"\uC9C0\uCF1C\uC57C \uD560 \uC57D\uC18D",count:d.length,children:d.map(h=>e(fn,{t:h,badge:p(h),onOpen:()=>o(h.id)},h.id))}),u.length>0&&e(ee,{title:"\uB05D\uB09C \uC57D\uC18D",count:u.length,open:!1,hint:"\uC9C0\uD0A8 \uAC83 \xB7 \uAE68\uC9C4 \uAC83 \xB7 \uCDE8\uC18C\uB41C \uAC83",children:u.map(h=>e(fn,{t:h,onOpen:()=>o(h.id)},h.id))}),g&&e(ol,{t:g,onClose:()=>o(null)},g.id)]})}function ol({t,onClose:n}){let{act:a,chatId:s,info:i,store:o}=J(),r=Pe(),l=Yt(i,o),m=t.status!=="open",[c,f]=w({title:t.title,who:String(t.who??"").split("\xB7").join(", "),toward:String(t.toward??"").split("\xB7").join(", "),detail:t.detail??"",latest:t.latest?.text??"",mystery:t.mystery??"",need:t.need??"",dueDate:t.due?.date??"",dueTime:t.due?.time??"",unaware:Et(t.unaware),guess:Et(t.guess)}),d=_=>f(v=>({...v,..._})),u=ln(o,t.openedAt?.number),p=ln(o,t.latest?.number),g=ln(o,t.closed?.evidence?.[0]?.number),h=async()=>{let _={title:c.title,detail:c.detail};t.plan||Object.assign(_,{who:c.who,toward:c.toward,latest:c.latest}),t.plan&&(_.mystery=c.mystery),t.kind==="emotion"&&(_.need=c.need),(t.kind==="promise"||t.kind==="pending")&&Object.assign(_,{dueDate:c.dueDate,dueTime:c.dueTime}),l&&Object.assign(_,{unaware:c.unaware,guess:c.guess}),await a(()=>$.post(N(s,`/threads/${ke(t.id)}/edit`),_),`${t.id} \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.`,["threads","info"])&&n()},k=async()=>{await te(`${t.id} \uC744(\uB97C) \uB05D\uB09C \uC77C\uB85C \uB2EB\uC744\uAE4C\uC694?`,{body:"\uB2EB\uC740 \uC77C\uC740 \uAE30\uC5B5 \uCE78\uC5D0 '\uB05D\uB09C \uC77C'\uB85C\uB9CC \uB0A8\uC544\uC694. \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694.",ok:"\uB2EB\uAE30"})&&await a(()=>$.post(N(s,`/threads/${ke(t.id)}/close`),{how:"\uC9C1\uC811 \uB2EB\uC74C"}),`${t.id} \uD56D\uBAA9\uC744 \uB2EB\uC558\uC5B4\uC694.`,["threads","info"])&&n()},x=async()=>{await a(()=>$.post(N(s,`/threads/${ke(t.id)}/reopen`)),`${t.id} \uD56D\uBAA9\uC744 \uB2E4\uC2DC \uC5F4\uC5C8\uC5B4\uC694.`,["threads","info"])&&n()},E=async()=>{await te(`${t.id} \uD56D\uBAA9\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uAE30\uC5B5\uC5D0\uC11C \uC544\uC608 \uC9C0\uC6CC\uC694. \uB2E4\uC2DC \uC815\uB9AC\uD574\uB3C4 \uB418\uC0B4\uC544\uB098\uC9C0 \uC54A\uACE0, \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await a(()=>$.del(ie(s,`/threads/${ke(t.id)}`)),`${t.id} \uD56D\uBAA9\uC744 \uC9C0\uC6E0\uC5B4\uC694.`,["threads","info"])&&n()};return e(Me,{title:e(z,{children:[t.id,e("span",{class:"mem-sub",children:[t.plan?"\uC791\uAC00 \uACC4\uD68D":St[t.kind],m?", \uB2EB\uD798":""]})]}),onClose:n,full:!0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{E()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),m?e("button",{class:"btn small",onClick:()=>{x()},children:"\uB2E4\uC2DC \uC5F4\uAE30"}):e("button",{class:"btn small",onClick:()=>{k()},children:"\uB05D\uB09C \uC77C\uB85C \uB2EB\uAE30"}),e("button",{class:"btn primary",onClick:()=>{h()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:!m&&e($t,{id:t.id})}),t.latest&&e("p",{class:"mem-note",children:e("span",{children:["\uC9C0\uAE08",t.latest.at?` (${t.latest.at})`:"",": ",e("b",{children:r(t.latest.text)})]})}),m&&t.closed?.how&&e("p",{class:"field-hint",children:["\uC5B4\uB5BB\uAC8C \uB05D\uB0AC\uB098: ",r(t.closed.how)]}),e(U,{label:"\uC81C\uBAA9",value:c.title,onValue:_=>d({title:_})}),e(We,{text:t.title}),!t.plan&&e("div",{class:"mem-grid",children:[e(U,{label:"\uB204\uAD6C\uC758 \uC77C",value:c.who,onValue:_=>d({who:_}),placeholder:"\uC5EC\uB7FF\uC774\uBA74 \uC27C\uD45C"}),e(U,{label:"\uB204\uAD6C\uC5D0\uAC8C",value:c.toward,onValue:_=>d({toward:_}),placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}),e(U,{label:"\uC124\uBA85",value:c.detail,onValue:_=>d({detail:_}),long:!0,rows:3}),e(We,{text:t.detail}),!t.plan&&e(U,{label:"\uC9C0\uAE08 \uC0C1\uD0DC (\uBE44\uC6B0\uBA74 \uADF8\uB300\uB85C)",value:c.latest,onValue:_=>d({latest:_})}),t.plan&&e(U,{label:b("\uAC10\uCD94\uB294 \uAC83 (\uB2F5 \uC5C6\uC774, \uB2F5\uC7A5\uC5D0 \uAE30\uBCF8\uC73C\uB85C \uB4E4\uC5B4\uAC00\uB294 \uC904)"),value:c.mystery,onValue:_=>d({mystery:_}),placeholder:"\uB2E4\uC74C \uC7A5\uBD80 \uC815\uB9AC \uB54C \uC800\uC808\uB85C \uC801\uD600\uC694"}),t.kind==="emotion"&&e(U,{label:"\uD480\uB9AC\uB824\uBA74",value:c.need,onValue:_=>d({need:_})}),(t.kind==="promise"||t.kind==="pending")&&e("div",{class:"mem-grid",children:[e(U,{label:"\uAE30\uD55C \uB0A0\uC9DC (\uC791\uC911)",value:c.dueDate,onValue:_=>d({dueDate:_}),placeholder:"\uC608: 24-10-20 (\uBE44\uC6B0\uBA74 \uAE30\uD55C \uC5C6\uC74C)"}),e(U,{label:"\uAE30\uD55C \uC2DC\uAC01",value:c.dueTime,onValue:_=>d({dueTime:_}),placeholder:"\uC608: 17:00"})]}),l&&e("div",{class:"mem-grid",children:[e(U,{label:"\uC544\uC9C1 \uBAA8\uB974\uB294 \uC778\uBB3C",value:c.unaware,onValue:_=>d({unaware:_}),placeholder:"\uBAA8\uB450 \uC54C\uBA74 \uBE44\uC6CC\uC694"}),e(U,{label:"\uC9D0\uC791\uB9CC \uD558\uB294 \uC778\uBB3C",value:c.guess,onValue:_=>d({guess:_}),placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}),(u||p||g)&&e("div",{class:"mem-links",children:[u&&e(He,{scene:u,label:"\uC5D0\uC11C \uC2DC\uC791"}),p&&p!==u&&e(He,{scene:p,label:"\uC5D0\uC11C \uBC14\uB01C"}),g&&e(He,{scene:g,label:"\uC5D0\uC11C \uB05D\uB0A8"})]}),t.cause&&e("p",{class:"field-hint",children:["\uC6D0\uC778: ",r(t.cause)]}),t.evidence?.[0]&&e("div",{class:"mem-quote",children:[e("small",{children:["\uCC98\uC74C \uC6D0\uBB38 #",t.evidence[0].number]}),e("blockquote",{children:It(t.evidence[0]).text})]})]})}function Hc(){let{act:t,chatId:n,trim:a}=J(),[s,i]=w(null),[o,r]=w(""),l={user:"\uB0B4 \uB9D0",assistant:"AI",narrator:"\uD574\uC124"},m=c=>{t(async()=>{i(await $.post(N(n,"/ooc"),c))},"\uC800\uC7A5\uD588\uC5B4\uC694. \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAE30\uC5B5\uBD80\uD130 \uB9DE\uCDB0\uC694.",[])};return e(ee,{title:b("OOC \uB85C \uBCF8 \uBA54\uC2DC\uC9C0"),count:s?s.items.filter(c=>c.ooc).length:void 0,open:!1,hint:a?b("'OOC', '(OOC', '((' \uB85C \uC2DC\uC791\uD558\uB294 \uB0B4 \uBA54\uC2DC\uC9C0\uC640 \uAC70\uAE30\uC5D0 \uC774\uC57C\uAE30 \uBC16\uC73C\uB85C \uB2F5\uD55C AI \uBA54\uC2DC\uC9C0\uB294 \uC7A5\uBA74 \xB7 \uC0AC\uC2E4\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694. \uC798\uBABB \uBCF8 \uBA54\uC2DC\uC9C0\uB294 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694."):b("'OOC', '(OOC', '((' \uB85C \uC2DC\uC791\uD558\uB294 \uB0B4 \uBA54\uC2DC\uC9C0\uC640 \uAC70\uAE30\uC5D0 \uC774\uC57C\uAE30 \uBC16\uC73C\uB85C \uB2F5\uD55C AI \uBA54\uC2DC\uC9C0\uB294 \uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC218\uCCA9\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694. \uAC70\uAE30\uC11C \uC815\uD55C \uC55E\uC73C\uB85C\uC758 \uC804\uAC1C\uB9CC \uC791\uAC00 \uACC4\uD68D\uC73C\uB85C \uB0A8\uACA8\uC694. \uC798\uBABB \uBCF8 \uBA54\uC2DC\uC9C0\uB294 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694."),children:[s?s.items.length?s.items.map(c=>e("div",{class:"mem-sub-card",children:[e("span",{class:"mem-meta",children:[e("span",{children:["#",c.number]}),e("span",{children:l[c.role]??c.role}),e("span",{children:c.ooc?"OOC \uB85C \uBD04":"\uC774\uC57C\uAE30\uB85C \uBD04"}),c.set!=null&&e("span",{children:"\uC9C1\uC811 \uC815\uD568"})]}),e("span",{class:"field-hint",children:c.preview}),e("div",{class:"btn-row",children:[c.ooc?e("button",{class:"btn small ghost",onClick:()=>m({id:c.id,ooc:!1}),children:"\uC774\uC57C\uAE30\uB85C \uBCF4\uAE30"}):e("button",{class:"btn small ghost",onClick:()=>m({id:c.id,ooc:!0}),children:"OOC \uB85C \uBCF4\uAE30"}),c.set!=null&&e("button",{class:"btn small ghost",onClick:()=>m({id:c.id,ooc:null}),children:"\uC800\uC808\uB85C \uC815\uD558\uAC8C \uB418\uB3CC\uB9AC\uAE30"})]})]},c.id)):e("p",{class:"field-hint",children:b("OOC \uB85C \uBCF8 \uBA54\uC2DC\uC9C0\uAC00 \uC5C6\uC5B4\uC694.")}):e("button",{class:"btn small",onClick:()=>{t(async()=>i(await $.get(N(n,"/ooc"))),void 0,[])},children:"\uBD88\uB7EC\uC624\uAE30"}),e("div",{class:"inline-add",children:[e("input",{class:"input",type:"number",min:1,inputMode:"numeric",placeholder:b("\uBA54\uC2DC\uC9C0 \uBC88\uD638"),"aria-label":b("OOC \uB85C \uBCFC \uBA54\uC2DC\uC9C0 \uBC88\uD638"),value:o,onInput:c=>r(c.target.value)}),e("button",{class:"btn small",disabled:!Number(o),onClick:()=>m({number:Number(o),ooc:!0}),children:"\uC774 \uBC88\uD638\uB97C OOC \uB85C"})]})]})}var Vc=Object.entries(Gn),il=(t,n)=>(Date.parse(`${t}:00Z`)-Date.parse(`${n}:00Z`))/6e4;function rl(){let{info:t,act:n,chatId:a,jump:s}=J(),[i,o]=w(null),[r,l]=w(!1),[m,c]=w(null);if(Q(()=>{$.get(N(a,"/names")).then(c).catch(()=>c(null))},[a]),!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let f=t.routineItems??[],d=[...new Set([...t.personas??[],...t.cast??[]].filter(k=>k&&k!=="User"))],u=[...new Set([...f.map(k=>k.who),...d])].filter(Boolean),p=t.routineSetting,g=t.routineGaps??[],h=(m?.duplicates?.length??0)+(m?.suggestions?.length??0);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:"\uC0AC\uB78C\uB9C8\uB2E4 \uB9C8\uC9C0\uB9C9 \uC2DD\uC0AC \xB7 \uC53B\uAE30 \xB7 \uAFB8\uBC08 \xB7 \uC7A0 \xB7 \uC57D\uC774\uC5D0\uC694. \uBA87 \uB07C\uC9F8\uC778\uC9C0, \uBA87 \uC2DC\uAC04 \uC7A4\uB294\uC9C0\uB294 \uC9C0\uBB38\uC758 \uC791\uC911 \uC2DC\uAC01\uC73C\uB85C \uACC4\uC0B0\uD574\uC694."}),p&&!p.enabled&&e("div",{class:"mem-note",role:"status",children:[e("span",{children:[b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uCD5C\uADFC \uC0DD\uD65C \uAE30\uB85D\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694("),p.room==="off"?b("\uC774 \uBC29 \uC124\uC815\uC5D0\uC11C \uAEBC \uB460"):b("\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12\uC774 \uAEBC\uC9D0\uC774\uACE0 \uC774 \uBC29\uC740 \uAE30\uBCF8\uAC12\uC744 \uB530\uB984"),b("). \uC0C8 \uBA54\uC2DC\uC9C0\uC5D0\uC11C \uC0DD\uD65C\uC744 \uC77D\uC9C0 \uC54A\uACE0 \uAE30\uC5B5 \uCE78\uC5D0\uB3C4 \uB123\uC9C0 \uC54A\uC544\uC694. \uC788\uB294 \uAE30\uB85D\uC740 \uADF8\uB300\uB85C\uC608\uC694.")]}),e("button",{class:"btn small primary",onClick:()=>{n(()=>$.post(N(a,"/routine-mode"),{mode:p.global===!1?"on":"default"}),b("\uC774 \uBC29\uC5D0\uC11C \uCD5C\uADFC \uC0DD\uD65C \uAE30\uB85D\uC744 \uCF30\uC5B4\uC694. \uC0C8 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uC774\uC5B4\uC11C \uC801\uC5B4\uC694."),["info"])},children:b("\uC774 \uBC29\uC5D0\uC11C \uCF1C\uAE30")})]}),p?.enabled!==!1&&g.length>0&&e("p",{class:"field-hint",children:[b("\uBA54\uC2DC\uC9C0 "),g.map(k=>k.from===k.to?`${k.from}\uBC88`:`${k.from}~${k.to}\uBC88`).join(", "),"\uC740(\uB294) \uC0DD\uD65C \uAE30\uB85D\uC774 \uAEBC\uC838 \uC788\uB358 \uB3D9\uC548 \uC815\uB9AC\uD574\uC11C \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694. \uADF8 \uAD6C\uAC04\uB3C4 \uCC44\uC6B0\uB824\uBA74 \uD55C\uB208\uC5D0\uC758 \uC7A5\uBA74 \uC815\uB9AC \uC904\uC744 \uD3BC\uCCD0 '\uAE30\uC5B5 \uCD08\uAE30\uD654'\uB97C \uB20C\uB7EC\uC694(\uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uC804\uCCB4\uB97C \uB2E4\uC2DC \uC77D\uC5B4 \uAC12\uC774 \uB4E4\uC5B4\uC694)."]}),h>0&&e("div",{class:"mem-note",role:"status",children:[e("span",{children:["\uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB530\uB85C \uC800\uC7A5\uB418\uC5C8\uC744 \uC218 \uC788\uC5B4\uC694 (",h,"\uAC74). \uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC\uC5D0\uC11C \uD55C \uC0AC\uB78C\uC73C\uB85C \uBAA8\uC744 \uC218 \uC788\uC5B4\uC694."]}),e("button",{class:"btn small",onClick:()=>s({tab:"names"}),children:"\uC774\uB984 \uC815\uB9AC \uC5F4\uAE30"})]}),d.length>=2&&e(Kc,{people:d}),e(ee,{title:"\uC9C0\uAE08 \uB4E4\uC5B4\uAC00\uB294 \uC0DD\uD65C \uAE30\uB85D",children:t.routine?e("pre",{class:"mem-pre",children:t.routine}):e(Ze,{title:"\uC544\uC9C1 \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694."})}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>l(!0),children:[e(j,{name:"plus"}),"\uBE60\uC9C4 \uAE30\uB85D \uB354\uD558\uAE30"]}),e("button",{class:"btn small ghost",onClick:()=>s({tab:"settings"}),children:"\uC124\uC815\uC5D0\uC11C \uBCF4\uAE30"})]}),e("p",{class:"field-hint",children:["\uD2C0\uB9B0 \uAE30\uB85D\uC740 \u22EE \uC5D0\uC11C \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694. \uC9C1\uC811 \uACE0\uCE5C \uAE30\uB85D\uC740 \uB2E4\uC2DC \uC368\uB3C4 \uB0A8\uC544\uC694. \uC2DC\uAC01\uC740 \uC791\uC911 \uC2DC\uAC01\uC774\uC5D0\uC694",t.storyNow?` (\uC791\uC911 \uC9C0\uAE08 ${t.storyNow.replace("T"," ")})`:"","."]}),u.map(k=>{let x=f.filter(y=>y.who===k).slice().reverse();if(!x.length)return null;let E=(y,I)=>{let M=x.slice(I+1).find(S=>S.what==="meal"&&!S.substitute);return y.what==="meal"&&!y.substitute&&!!(M?.at&&y.at)&&il(y.at,M.at)>=0&&il(y.at,M.at)<120},_=x.filter(y=>y.what==="meal"&&!y.substitute).length,v=_-x.filter((y,I)=>E(y,I)).length;return e(ee,{title:k,count:x.length,open:!1,hint:_>v?`\uC2DD\uC0AC ${_}\uAC1C\uB294 ${v}\uB07C\uB85C \uC138\uC694 (\uB450 \uC2DC\uAC04 \uC548\uC5D0 \uC774\uC5B4 \uBA39\uC740 \uAC83\uC740 \uD55C \uB07C).`:void 0,children:x.map((y,I)=>e("div",{class:"mem-thread",children:[e("div",{class:"mem-card-main",children:[e("span",{class:"mem-tags",children:[e(X,{tone:"ink",children:Gn[y.displayWhat??y.what]??y.what}),y.substitute&&e(X,{children:"\uB54C\uC6C0"}),y.claimed&&e(X,{children:"\uBCF8\uC778 \uC8FC\uC7A5"}),E(y,I)&&e(X,{children:"\uC544\uB798 \uC2DD\uC0AC\uC640 \uD55C \uB07C"}),t.storyNow&&y.at&&y.at>t.storyNow&&e(X,{tone:"warn",children:"\uC791\uC911 \uC9C0\uAE08\uBCF4\uB2E4 \uB4A4"})]}),e("span",{children:y.text||"\uB0B4\uC6A9 \uC5C6\uC74C"}),e("span",{class:"mem-meta",children:y.at?e("span",{children:y.at.replace("T"," ")}):e("span",{children:"\uC2DC\uAC01 \uBAA8\uB984"})})]}),e(Xe,{label:`${k}\uC758 ${Gn[y.what]??y.what} \uAE30\uB85D \uACE0\uCE58\uAE30`,onClick:()=>o(y)})]},y.key))},k)}),i&&e(ll,{item:i,people:u,onClose:()=>o(null)}),r&&e(ll,{item:null,people:u,onClose:()=>l(!1)})]})}function Kc({people:t}){let{info:n,act:a,chatId:s}=J(),[i,o]=w(new Set(n?.routinePeople??[]));return e(ee,{title:"\uAE30\uB85D\uD560 \uC0AC\uB78C",count:n?.routinePeople?.length?n.routinePeople.join(", "):"\uBAA8\uB450",open:!1,hint:b("\uACE0\uB978 \uC0AC\uB78C\uB9CC \uC774 \uD654\uBA74\uACFC \uB2F5\uC7A5 \uAE30\uC5B5\uC5D0 \uB098\uC640\uC694. \uACE0\uB978 \uC0AC\uB78C\uC774 \uC544\uC9C1 \uBA39\uAC70\uB098 \uC53B\uAC70\uB098 \uC794 \uC801\uC774 \uC5C6\uC73C\uBA74 '\uAE30\uB85D \uC5C6\uC74C'\uC73C\uB85C \uBCF4\uC5EC\uC694. \uC544\uBB34\uB3C4 \uACE0\uB974\uC9C0 \uC54A\uC73C\uBA74 \uAE30\uB85D\uC774 \uC788\uB294 \uBAA8\uB4E0 \uC0AC\uB78C\uC774 \uB098\uC640\uC694."),children:[e("div",{class:"mem-chips",children:t.map(r=>e("button",{class:"chip","aria-pressed":i.has(r),onClick:()=>{let l=new Set(i);l.has(r)?l.delete(r):l.add(r),o(l)},children:r},r))}),e("button",{class:"btn small",onClick:()=>{a(()=>$.post(N(s,"/routine-people"),{people:[...i]}),i.size?`\uAE30\uB85D\uD560 \uC0AC\uB78C\uC744 ${i.size}\uBA85\uC73C\uB85C \uC815\uD588\uC5B4\uC694.`:"\uAE30\uB85D\uC774 \uC788\uB294 \uBAA8\uB4E0 \uC0AC\uB78C\uC744 \uBCF4\uC5EC \uC918\uC694.",["info"])},children:"\uC800\uC7A5"})]})}function ll({item:t,people:n,onClose:a}){let{act:s,chatId:i,info:o}=J(),r=o?.storyNow||(o?.routineItems??[]).map(I=>I.at).filter(Boolean).sort().at(-1)||"",[l,m]=w(t?.who??""),[c,f]=w(t?.displayWhat??t?.what??"wash"),[d,u]=w((t?t.at:r)??""),[p,g]=w(t?.text??""),[h,k]=w(!!t?.substitute),[x,E]=w(!!t?.claimed),_={what:c,at:d,text:p,substitute:h,claimed:x},v=async()=>{(t?await s(()=>$.post(N(i,"/routine"),{action:"edit",key:t.key,item:{..._,who:t.who}}),"\uC0DD\uD65C \uAE30\uB85D\uC744 \uACE0\uCCE4\uC5B4\uC694.",["info"]):await s(()=>$.post(N(i,"/routine"),{action:"add",item:{..._,who:l}}),"\uC0DD\uD65C \uAE30\uB85D\uC744 \uB354\uD588\uC5B4\uC694.",["info"]))&&a()},y=async()=>{!t||!await te("\uC774 \uC0DD\uD65C \uAE30\uB85D\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0})||await s(()=>$.post(N(i,"/routine"),{action:"delete",key:t.key}),"\uC0DD\uD65C \uAE30\uB85D\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["info"])&&a()};return e(Me,{title:t?`${t.who}\uC758 \uC0DD\uD65C \uAE30\uB85D`:"\uC0DD\uD65C \uAE30\uB85D \uB354\uD558\uAE30",onClose:a,footer:e("div",{class:"mem-foot",children:[t&&e("button",{class:"btn small danger",onClick:()=>{y()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!t&&!l.trim(),onClick:()=>{v()},children:t?"\uC800\uC7A5":"\uB354\uD558\uAE30"})]}),children:[!t&&e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB204\uAC00"}),e("input",{class:"input",list:"mem-routine-people",value:l,onInput:I=>m(I.target.value)}),e("datalist",{id:"mem-routine-people",children:n.map(I=>e("option",{value:I},I))})]}),e(me,{label:"\uBB34\uC5C7",value:c,options:Vc,onChange:f}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uC791\uC911 \uC2DC\uAC01"}),e("input",{class:"input",type:"datetime-local",value:d,onInput:I=>u(I.target.value)})]}),e(U,{label:"\uB0B4\uC6A9",value:p,onValue:g,placeholder:"\uC608: \uC678\uCD9C \uC900\uBE44"}),e("div",{class:"mem-chips",children:[e("button",{class:"chip","aria-pressed":h,onClick:()=>k(!h),children:"\uB54C\uC6C0"}),e("button",{class:"chip","aria-pressed":x,onClick:()=>E(!x),children:"\uBCF8\uC778 \uC8FC\uC7A5"})]})]})}var Wc={daily:"\uD558\uB8E8\uC5D0 \uD55C \uBC88",manual:"\uC9C1\uC811 \uB0A8\uAE40",reread:"\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30 \uC9C1\uC804",rebuild:"\uAE30\uC5B5 \uCD08\uAE30\uD654 \uC9C1\uC804",chapters:"\uCC55\uD130 \uB2E4\uC2DC \uBB36\uAE30 \uC9C1\uC804",restore:"\uBC31\uC5C5 \uB123\uAE30 \uC9C1\uC804",accept:"\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30 \uC9C1\uC804",fill:"\uBE48 \uC790\uB9AC\uB85C \uB450\uAE30 \uC9C1\uC804","before-restore":"\uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30 \uC9C1\uC804",texting:"\uBB38\uC790 \uBC29\uC758 \uB300\uC0AC\uB97C \uBCF4\uB0B8 \uC0AC\uB78C\uC758 \uB9D0\uB85C \uACE0\uCE58\uAE30 \uC9C1\uC804",speakers:"\uD654\uC790 \uBE48\uCE78 \uB2E4\uC2DC \uD655\uC778 \uC9C1\uC804",curate:"AI \uC815\uB9AC \uC9C1\uC804"},Uc=[["scenes","\uC7A5\uBA74"],["chapters","\uCC55\uD130"],["facts","\uC54C\uAC8C \uB41C \uC0AC\uC2E4"],["threads","\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C"],["routine","\uCD5C\uADFC \uC0DD\uD65C \uAE30\uB85D"],["people","\uC774\uB984 \uD45C\uC758 \uC0AC\uB78C"],["selected","\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5"],["props","\uC18C\uD488"],["vectors","\uAC80\uC0C9 \uC0C9\uC778"]],cl=19.5*1024*1024,Jc=t=>{try{return t?new Date(t).toLocaleString("ko-KR"):""}catch{return String(t??"")}},Tn=t=>{try{if(!t)return"";let n=new Date(t),a=n.getFullYear()===new Date().getFullYear();return n.toLocaleString("ko-KR",{...a?{}:{year:"numeric"},month:"long",day:"numeric",hour:"numeric",minute:"2-digit"})}catch{return String(t??"")}};function pl(){let{info:t,act:n,chatId:a}=J(),[s,i]=w(!1),[o,r]=w(null),[l,m]=w(null),[c,f]=w(!1),[d,u]=w(!1),[p,g]=w(!1),[h,k]=w(null),[x,E]=w("backup"),[_,v]=w(null),y=()=>$.get(N(a,"/lite/snapshots")).then(v).catch(()=>v({kept:0,days:0,items:[]}));Q(()=>{y()},[a,t?.scenes?.count,t?.restoreUndo?.at]);let I=t?.job?.state==="running"||t?.sceneJob?.state==="running",M=()=>{n(async()=>{let q=await $.get(N(a,`/backup${s?"?vectors=1":""}`));ea(q.fileName,JSON.stringify(q.backup)),q.backup.header.jobRunning&&ae("\uC815\uB9AC\uD558\uB294 \uC911\uC5D0 \uBC1B\uC544\uC11C \uD30C\uC77C\uB07C\uB9AC \uC2DC\uC810\uC774 \uC870\uAE08 \uB2E4\uB97C \uC218 \uC788\uC5B4\uC694."),ae(q.vectorsLeftOut?`\uBC31\uC5C5\uC744 \uB0B4\uB824\uBC1B\uC558\uC5B4\uC694. \uAC80\uC0C9 \uC0C9\uC778\uC740 \uCEE4\uC11C(${ua(q.vectorsLeftOut.bytes)}) \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694. \uAE30\uC5B5\uC740 \uBAA8\uB450 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uC0C9\uC778\uC740 \uC544\uB798 '\uC784\uBCA0\uB529 \uBC31\uC5C5'\uC5D0\uC11C \uB530\uB85C \uBC1B\uC544 \uB450\uC138\uC694.`:"\uBC31\uC5C5\uC744 \uB0B4\uB824\uBC1B\uC558\uC5B4\uC694.")},void 0,[])},S=async()=>{let q=await ca("");if(q){if(!/\.json$/i.test(q.name)&&q.type!=="application/json"){ae("\uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uB0B4\uB824\uBC1B\uC740 \uBC31\uC5C5 \uD30C\uC77C(.json)\uC744 \uACE8\uB77C \uC8FC\uC138\uC694.","error");return}if(q.size>60*1024*1024){ae("\uBC31\uC5C5 \uD30C\uC77C\uC774 \uB108\uBB34 \uCEE4\uC694 (60MB \uAE4C\uC9C0).","error");return}g(!0),m(null),r(null),u(!1),k(null);try{let Z;try{Z=JSON.parse(await q.text())}catch{throw new Error("\uBC31\uC5C5 \uD30C\uC77C\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uB0B4\uB824\uBC1B\uC740 .json \uD30C\uC77C\uC778\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}let P=Ce=>new Blob([JSON.stringify({backup:Ce,crossRoom:!0})]).size,re=!1;if(Z?.files?.vectors&&P(Z)>cl&&(delete Z.files.vectors,Z.header?.fileHashes&&delete Z.header.fileHashes.vectors,re=!0),P(Z)>cl)throw new Error("\uBC31\uC5C5\uC774 \uB108\uBB34 \uCEE4\uC11C \uB123\uC9C0 \uBABB\uD574\uC694 (\uAC80\uC0C9 \uC0C9\uC778\uC744 \uBE7C\uACE0\uB3C4 20MB \uAC00 \uB118\uC5B4\uC694).");let V=await $.post(N(a,"/restore/preview"),{backup:Z});r(Z),f(re),m(V)}catch(Z){ae(Z instanceof Error?Z.message:String(Z),"error")}finally{g(!1)}}},F=async()=>{if(!o||!l)return;let q=l.lite?.report?.state==="broken";if(!await te("\uC774 \uBC31\uC5C5\uC744 \uB123\uC744\uAE4C\uC694?",{body:b`이 방의 기억이 백업 내용으로 통째로 바뀌어요(백업에 없는 기록은 지워져요). 넣기 전에 지금 모습을 따로 남겨 두니 '넣기 되돌리기'로 돌릴 수 있어요.${q?b(" \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uC5B4\uAE0B\uB09C \uACF3\uC774 \uC788\uC5B4\uC11C, \uB123\uC740 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB450\uACE0 \uC815\uB9AC\uB97C \uBA48\uCDB0 \uB46C\uC694. \uC5B4\uB5BB\uAC8C \uD560\uC9C0\uB294 \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C \uACE8\uB77C\uC694."):""}`,ok:"\uB123\uAE30",danger:!0}))return;let P=null;await n(async()=>{P=await $.post(N(a,"/restore/apply"),{backup:o,crossRoom:d})},"\uBC31\uC5C5\uC744 \uB123\uC5C8\uC5B4\uC694. \uBB38\uC81C\uAC00 \uC788\uC73C\uBA74 \uC544\uB798 '\uB123\uAE30 \uB418\uB3CC\uB9AC\uAE30'\uB85C \uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694.",["info","store","threads","conflicts","world"])&&(r(null),m(null),E("backup"),k(P?.lite??null),y())},K=async()=>{await te("\uB123\uAE30\uB97C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:`${Tn(t?.restoreUndo?.at)}\uC5D0 \uBC14\uAFB8\uAE30 \uC9C1\uC804\uC758 \uBAA8\uC2B5\uC73C\uB85C \uB3CC\uC544\uAC00\uC694.`,ok:"\uB418\uB3CC\uB9AC\uAE30"})&&(await n(()=>$.post(N(a,"/restore/undo")),"\uB123\uAE30\uB97C \uB418\uB3CC\uB838\uC5B4\uC694.",["info","store","threads","conflicts","world"]),k(null))},C=async()=>{try{let q=await $.post(N(a,"/lite/snapshots"));v(Z=>({kept:Z?.kept??10,days:Z?.days??7,items:q.items})),ae(q.made?"\uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACBC\uC5B4\uC694.":"\uC9C0\uB09C \uC0AC\uBCF8\uACFC \uB2EC\uB77C\uC9C4 \uAC83\uC774 \uC5C6\uC5B4\uC11C \uC0C8\uB85C \uB0A8\uAE30\uC9C0 \uC54A\uC558\uC5B4\uC694.")}catch(q){ae(q instanceof Error?q.message:String(q),"error")}},H=async q=>{if(!await te("\uC774 \uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:b`${Tn(q.at)}의 기억(장면 ${q.counts.scenes??0}개, 알게 된 사실 ${q.counts.facts??0}개)으로 이 방의 기억이 통째로 바뀌어요. 지금 모습으로는 위의 '넣기 되돌리기'로 한 번 돌아올 수 있어요. 검색 색인은 그대로 두고, 달라진 장면만 다음 정리 때 다시 만들어요.`,ok:"\uB418\uB3CC\uB9AC\uAE30",danger:!0}))return;let P=null;await n(async()=>{P=await $.post(N(a,`/lite/snapshots/${ke(q.name)}/restore`))},"\uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["info","store","threads","conflicts","world"])&&(E("snapshot"),k(P?.lite??null)),y()},de=q=>{n(async()=>{let Z=await $.get(N(a,`/lite/snapshots/${ke(q.name)}/download`));ea(Z.fileName,JSON.stringify(Z.backup))},"\uC0AC\uBCF8\uC744 \uBC31\uC5C5 \uD30C\uC77C\uB85C \uB0B4\uB824\uBC1B\uC558\uC5B4\uC694.",[])},_e=async q=>{if(await te("\uC774 \uC0AC\uBCF8\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{body:`${Tn(q.at)}\uC758 \uC0AC\uBCF8\uC774\uC5D0\uC694. \uC9C0\uC6B0\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.`,ok:"\uC9C0\uC6B0\uAE30",danger:!0}))try{await $.del(N(a,`/lite/snapshots/${ke(q.name)}`)),y()}catch(Z){ae(Z instanceof Error?Z.message:String(Z),"error")}},se=l?.lite??null,ne=se?.report?se.report.state==="same"?b("\uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uADF8\uB300\uB85C \uB9DE\uC544\uC694. \uB123\uC740 \uB4A4 \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uB3C4 \uB123\uC740 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC608\uC694."):se.report.state==="fixable"?b("\uB123\uC73C\uBA74\uC11C \uC774 \uBC29\uC758 \uCC44\uD305\uC5D0 \uB9DE\uCDB0\uC694. \uBC84\uB9AC\uB294 \uAC83\uC740 \uC5C6\uACE0, \uB123\uC740 \uB4A4 \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uB3C4 \uB123\uC740 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC608\uC694."):se.report.safe?se.fill?b("\uCC3E\uC740 \uBA54\uC2DC\uC9C0\uB294 \uC774 \uBC29\uC5D0 \uB9DE\uCDB0\uC11C \uB123\uC5B4\uC694. \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uAC00 \uC788\uC5B4\uC11C \uC815\uB9AC\uB294 \uBA48\uCDB0 \uB450\uACE0, \uB123\uC740 \uB4A4 \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C '\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uC774\uC5B4 \uAC08 \uC218 \uC788\uC5B4\uC694."):b("\uCC3E\uC740 \uBA54\uC2DC\uC9C0\uB294 \uC774 \uBC29\uC5D0 \uB9DE\uCDB0\uC11C \uB123\uC5B4\uC694. \uB123\uB294 \uAC83\uB9CC\uC73C\uB85C \uC0AC\uB77C\uC9C0\uB294 \uAC83\uC740 \uC5C6\uACE0, \uC5B4\uAE0B\uB09C \uACF3\uC774 \uC788\uC5B4\uC11C \uC815\uB9AC\uB294 \uBA48\uCDB0 \uB46C\uC694. \uC5B4\uB5BB\uAC8C \uD560\uC9C0\uB294 \uB123\uC740 \uB4A4 \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C \uACE8\uB77C\uC694."):b("\uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uC9C0 \uC54A\uC544\uC694. \uB123\uC744 \uC218\uB294 \uC788\uC9C0\uB9CC \uC774\uC5B4\uC11C \uC815\uB9AC\uD558\uBA74 \uBA48\uCDB0\uC694."):"";return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC7A5\uBD80 \xB7 \uC774\uB984 \uD45C \xB7 \uBC88\uC5ED \uAC19\uC740 \uAE30\uC5B5 \uC11C\uC7AC\uC758 \uBAA8\uB4E0 \uAE30\uB85D(\uACFC \uC774 \uBC29\uC758 \uAE30\uC5B5 \uC124\uC815)\uC744 \uD30C\uC77C \uD558\uB098\uB85C \uC8FC\uACE0\uBC1B\uC544\uC694. \uCC44\uD305 \uBA54\uC2DC\uC9C0\uB294 \uB4E4\uC5B4 \uC788\uC9C0 \uC54A\uC544\uC694.")}),e(ee,{title:"\uBC31\uC5C5 \uB0B4\uB824\uBC1B\uAE30",children:[e(mt,{label:"\uAC80\uC0C9 \uC0C9\uC778\uB3C4 \uB123\uAE30",hint:"\uB73B\uC73C\uB85C \uCC3E\uAE30\uC6A9 \uC0C9\uC778(\uC784\uBCA0\uB529)\uC774\uB77C \uCEE4\uC694. 8MB\uAC00 \uB118\uB294 \uC0C9\uC778\uC740 \uB123\uC9C0 \uC54A\uC544\uC694. \uD070 \uC0C9\uC778\uC740 \uC544\uB798 '\uC784\uBCA0\uB529 \uBC31\uC5C5'\uC5D0\uC11C \uB530\uB85C \uBC1B\uC544\uC694.",checked:s,onChange:i}),e("button",{class:"btn primary block",onClick:M,children:[e(j,{name:"download"}),"\uBC31\uC5C5 \uB0B4\uB824\uBC1B\uAE30"]})]}),e(ee,{title:"\uBC31\uC5C5 \uB123\uAE30",hint:"\uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uB0B4\uB824\uBC1B\uC740 \uBC31\uC5C5 \uD30C\uC77C\uC744 \uACE8\uB77C\uC694(\uC6D0\uB798\uC758 \uAE30\uC5B5 \uC11C\uC7AC \xB7 \uB77C\uC774\uD2B8\uD310 \uBAA8\uB450 \uB3FC\uC694). \uBA3C\uC800 \uB0B4\uC6A9\uC744 \uBCF4\uC5EC \uC8FC\uACE0, \uD655\uC778\uD574\uC57C \uBC14\uB00C\uC5B4\uC694. \uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uB123\uC744 \uC218 \uC5C6\uC5B4\uC694.",children:[e("button",{class:"btn primary block",disabled:I||p,onClick:()=>{S()},children:[e(j,{name:"upload"}),p?"\uC77D\uB294 \uC911\u2026":"\uBC31\uC5C5 \uD30C\uC77C \uACE0\uB974\uAE30"]}),l&&e("div",{class:"mem-restore",children:[e("b",{children:"\uB123\uC744 \uBC31\uC5C5"}),e("span",{class:"field-hint",children:[l.source.chatName||"(\uC774\uB984 \uC5C6\uC74C)",", ",Jc(l.source.createdAt),l.source.moduleVersion?`, \uAE30\uC5B5 \uC11C\uC7AC ${l.source.moduleVersion}`:""]}),e("table",{class:"mem-table",children:[e("thead",{children:e("tr",{children:[e("th",{}),e("th",{children:"\uBC31\uC5C5"}),e("th",{children:"\uC9C0\uAE08"})]})}),e("tbody",{children:Uc.map(([q,Z])=>e("tr",{children:[e("th",{children:b(Z)}),e("td",{children:l.backup[q]??0}),e("td",{children:l.current[q]??0})]},q))})]}),c&&e("p",{class:"mem-note",children:"\uBC31\uC5C5\uC774 \uCEE4\uC11C \uAC80\uC0C9 \uC0C9\uC778\uC740 \uBE7C\uACE0 \uB123\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uB9CC\uB4E4\uC5B4\uC694."}),!l.vectors.inBackup&&l.vectors.willClear&&e("p",{class:"field-hint",children:"\uBC31\uC5C5\uC5D0 \uAC80\uC0C9 \uC0C9\uC778\uC774 \uC5C6\uC5B4\uC11C \uC9C0\uAE08 \uC0C9\uC778\uC740 \uC9C0\uC6CC\uC838\uC694. \uB530\uB85C \uBC1B\uC544 \uB454 \uC784\uBCA0\uB529 \uBC31\uC5C5\uC774 \uC788\uC73C\uBA74 \uB123\uC740 \uB4A4\uC5D0 \uC544\uB798 '\uC784\uBCA0\uB529 \uBC31\uC5C5'\uC5D0\uC11C \uC62C\uB9AC\uACE0, \uC5C6\uC73C\uBA74 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uB9CC\uB4E4\uC5B4\uC694."}),l.source.jobRunning&&e("p",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0 \uBC1B\uC740 \uBC31\uC5C5\uC774\uB77C \uD30C\uC77C\uB07C\uB9AC \uC2DC\uC810\uC774 \uC870\uAE08 \uB2E4\uB97C \uC218 \uC788\uC5B4\uC694."}),se?.report&&e(Sn,{compare:se,backup:!0,lead:b("\uC774 \uBC31\uC5C5\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uCDB0 \uBD24\uC5B4\uC694."),children:e("span",{children:ne})}),l.crossRoomRequired&&e("div",{class:"mem-note",children:[e("span",{children:b("\uB2E4\uB978 \uBC29(\uB9C8\uB9AC\uB098\uB77C\uC5D0\uC11C \uC4F0\uB358 \uBC29 \uAC19\uC740)\uC758 \uBC31\uC5C5\uC774\uC5D0\uC694. \uB123\uC744 \uB54C \uC774 \uBC29\uC758 \uBA54\uC2DC\uC9C0\uC640 \uAE00\uB85C \uB9DE\uCDB0 \uBD10\uC694. \uAC19\uC740 \uCC44\uD305\uC744 \uAC00\uC838\uC628 \uBC29\uC774\uBA74 \uB9DE\uACE0, \uB2E4\uB978 \uCC44\uD305\uC774\uBA74 \uB9DE\uC9C0 \uC54A\uC544\uC694.")}),e(mt,{label:b("\uB2E4\uB978 \uBC29\uC758 \uBC31\uC5C5\uC744 \uC774 \uBC29\uC5D0 \uB123\uAE30"),checked:d,onChange:u})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small ghost",onClick:()=>(m(null),r(null)),children:"\uADF8\uB9CC\uB450\uAE30"}),e("button",{class:"btn small primary",disabled:I||l.busy||l.crossRoomRequired&&!d,onClick:()=>{F()},children:"\uC774 \uBC31\uC5C5 \uB123\uAE30"})]})]}),h?.report&&e(Sn,{compare:h,lead:x==="snapshot"?b("\uB418\uB3CC\uB9B0 \uC0AC\uBCF8\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uCDB0 \uBD24\uC5B4\uC694."):b("\uB123\uC740 \uBC31\uC5C5\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uCDB0 \uBD24\uC5B4\uC694."),children:e("span",{children:h.report.state==="same"?`\uADF8\uB300\uB85C \uB9DE\uC544\uC694. \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uB3C4 ${x==="snapshot"?"\uB418\uB3CC\uB9B0":"\uB123\uC740"} \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC608\uC694.`:h.fill?b("\uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uAC00 \uC788\uC5B4\uC11C \uC815\uB9AC\uB97C \uBA48\uCDB0 \uB480\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uACE0, \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C '\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uADF8\uB300\uB85C \uC774\uC5B4 \uAC08 \uC218 \uC788\uC5B4\uC694."):"\uC5B4\uAE0B\uB09C \uACF3\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uACE0, \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C \uC5B4\uB5BB\uAC8C \uD560\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694."})}),t?.restoreUndo&&e("div",{class:"mem-undo",children:[e("button",{class:"btn small",disabled:I,onClick:()=>{K()},children:[e(j,{name:"undo"}),"\uB123\uAE30 \uB418\uB3CC\uB9AC\uAE30"]}),e("span",{class:"field-hint",children:[Tn(t.restoreUndo.at),"\uC5D0 \uBC14\uAFB8\uAE30 \uC9C1\uC804\uC758 \uAE30\uC5B5\uC73C\uB85C \uB3CC\uC544\uAC00\uC694."]})]})]}),e(ps,{}),e(ee,{title:"\uC0AC\uBCF8",count:_?.items.length||void 0,hint:b`'지금 사본 남기기'를 누를 때만 이 방의 기억을 서버에 사본으로 남겨요. 저절로 남기지는 않아요. 기억 초기화와 AI 정리에는 하기 전에 사본을 남길지 고르는 칸이 따로 있어요. 최근 ${_?.kept||10}개를 두고, 그보다 오래된 것은 날마다 그날 처음 남긴 것 하나씩 ${_?.days||7}일치를 둬요. 오래 간직할 것은 내려받아 두세요.`,children:[_&&_.items.length===0&&e("p",{class:"field-hint",children:"\uC544\uC9C1 \uB0A8\uAE34 \uC0AC\uBCF8\uC774 \uC5C6\uC5B4\uC694."}),(_?.items??[]).map(q=>e("div",{class:"mem-snap",children:[e("div",{class:"mem-snap-head",children:[e("b",{children:Tn(q.at)}),e("span",{class:"field-hint",children:b(Wc[q.why]??"\uC0AC\uBCF8")})]}),e("span",{class:"field-hint",children:["\uC7A5\uBA74 ",q.counts.scenes??0,b("\uAC1C, \uCC55\uD130 "),q.counts.chapters??0,"\uAC1C, \uC54C\uAC8C \uB41C \uC0AC\uC2E4 ",q.counts.facts??0,"\uAC1C, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C ",q.counts.threads??0,"\uAC1C"]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",disabled:I,onClick:()=>{H(q)},children:[e(j,{name:"undo"}),"\uC774 \uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30"]}),e("button",{class:"btn small ghost",onClick:()=>de(q),children:"\uB0B4\uB824\uBC1B\uAE30"}),e("button",{class:"btn small ghost",onClick:()=>{_e(q)},children:"\uC9C0\uC6B0\uAE30"})]})]},q.name)),e("button",{class:"btn small",onClick:()=>{C()},children:"\uC9C0\uAE08 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30"})]})]})}var Rs=[["off","\uB044\uAE30 (\uBAA8\uB378 \uD638\uCD9C \uC5C6\uC74C, \uC815\uB9AC \uBAA8\uB378\uC774 \uC801\uC740 \uAC12 \uADF8\uB300\uB85C)"],["rules","\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C (\uBAA8\uB378 \uD638\uCD9C \uC5C6\uC74C, \uC774\uB984 \uBD80\uB984 \xB7 \uC55E \uB300\uC0AC \xB7 \uD638\uCE6D\uC73C\uB85C \uACE0\uCE68, \uAE30\uBCF8)"],["default","AI\uC5D0\uAC8C \uBB3B\uAE30 (\uC7A5\uBA74\uB9C8\uB2E4 1~2\uBC88, \uADDC\uCE59\uC73C\uB85C \uBABB \uAC00\uB9B0 \uB300\uC0AC\uB97C \uBB3C\uC5B4\uBD04)"],["thorough","\uAF3C\uAF3C\uD788 (\uC7A5\uBA74\uB9C8\uB2E4 2~4\uBC88, \uD55C \uBC88 \uB354 \uD655\uC778)"]],ul="\uB300\uC0AC\uB97C \uB204\uAC00 \uB204\uAD6C\uC5D0\uAC8C \uB9D0\uD588\uB294\uC9C0 \uC800\uC7A5\uB41C \uAC12\uC744 \uD655\uC778\uD558\uB294 \uBC29\uC2DD\uC774\uC5D0\uC694. '\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C'\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694. \uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB9CC \uD55C \uBC88 \uCC44\uC6B0\uB824\uBA74 \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC758 'AI\uB85C \uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)'\uB97C \uB204\uB974\uBA74 \uB3FC\uC694. \uD654\uC790\uAC00 \uBE44\uAC70\uB098 \uD2C0\uB9AC\uAC8C \uC801\uD78C \uB300\uC0AC\uAC00 \uACC4\uC18D \uB9CE\uC73C\uBA74 'AI\uC5D0\uAC8C \uBB3B\uAE30'\uB85C \uBC14\uAFD4 \uBCF4\uC138\uC694. \uBC14\uAFD4\uB3C4 \uC800\uC7A5\uB41C \uAC12\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uACE0, \uB354 \uAF3C\uAF3C\uD55C \uBC29\uC2DD\uC73C\uB85C \uBC14\uAFB8\uBA74 \uC544\uC9C1 \uD655\uC778\uD558\uC9C0 \uC54A\uC740 \uB300\uC0AC\uB9CC \uC0C8\uB85C \uD655\uC778\uD574\uC694.",fl="rules",Fs=[["model","\uAE30\uC5B5 \uBAA8\uB378\uC774 \uBAA9\uCC28\uB97C \uBCF4\uACE0 \uACE0\uB974\uAE30 (\uB2F5\uC7A5\uB9C8\uB2E4 \uD638\uCD9C 1\uBC88)"],["fast","\uBE60\uB978 \uBC29\uC2DD (\uB0B1\uB9D0\uACFC \uC7A5\uBD80, \uD638\uCD9C \uC5C6\uC74C, \uAE30\uBCF8)"],["off","\uD68C\uC0C1 \uC548 \uD568"]],gl="fast",bl="'\uBE60\uB978 \uBC29\uC2DD'\uC740 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uBD80\uB974\uC9C0 \uC54A\uACE0 \uB0B1\uB9D0 \xB7 \uC7A5\uBD80 \xB7 \uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uB85C \uC9C0\uB09C \uC7A5\uBA74\uC744 \uACE8\uB77C\uC694. '\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE0\uB974\uAE30'\uB294 \uB2F5\uC7A5\uB9C8\uB2E4 \uD55C \uBC88 \uB354 \uBD88\uB7EC\uC11C \uAC12\uC774 \uB4E4\uC9C0\uB9CC, \uBAA9\uCC28\uB97C \uC77D\uACE0 \uACE8\uB77C\uC11C \uB0B1\uB9D0\uC774 \uACB9\uCE58\uC9C0 \uC54A\uB294 \uC61B\uC77C\uB3C4 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694.",dl=(t,n)=>t.find(([a])=>a===n)?.[1].split(" (")[0]??n,Gc=Object.entries({en:"\uC601\uC5B4",it:"\uC774\uD0C8\uB9AC\uC544\uC5B4",el:"\uADF8\uB9AC\uC2A4\uC5B4",fr:"\uD504\uB791\uC2A4\uC5B4",de:"\uB3C5\uC77C\uC5B4",es:"\uC2A4\uD398\uC778\uC5B4",pt:"\uD3EC\uB974\uD22C\uAC08\uC5B4",ru:"\uB7EC\uC2DC\uC544\uC5B4",la:"\uB77C\uD2F4\uC5B4",ja:"\uC77C\uBCF8\uC5B4",zh:"\uC911\uAD6D\uC5B4",ko:"\uD55C\uAD6D\uC5B4",grc:"\uACE0\uB300 \uADF8\uB9AC\uC2A4\uC5B4"}),Yc=[['"','"\u2026"'],["[","[\u2026]"],["{","{\u2026}"],["<","<\u2026>"],["\u300C","\u300C\u2026\u300D"],["\u300E","\u300E\u2026\u300F"],["\xAB","\xAB\u2026\xBB"]];function hl({status:t,onStatus:n}){let{info:a,act:s,chatId:i}=J(),[o,r]=w([]),[l,m]=w(!1),[c,f]=w(null);if(Q(()=>{rn().then(g=>{r(g),m(!0)}).catch(()=>r([])),$.get("/orphans").then(g=>f(g.orphans)).catch(()=>f(null))},[]),!a)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let d=t?.settings??{},u=(g,h,k,x=["info"])=>s(()=>$.post(g,h),k,x),p=(g,h,k)=>{s(async()=>{await $.post(g,h),await n()},k,["info"])};return e(z,{children:[e(Xc,{info:a,post:u,chatId:i,conns:o,connsReady:l}),e(ed,{info:a,post:u,chatId:i}),(a.features?.length??0)>0&&e(ee,{title:"\uCD94\uAC00 \uAE30\uB2A5",count:`${a.features.filter(g=>g.room==="on"?!0:g.room==="off"?!1:g.global).length}/${a.features.length}`,open:!1,hint:"\uAE30\uB2A5\uB9C8\uB2E4 \uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12\uC744 \uC815\uD558\uACE0, \uBC29\uB9C8\uB2E4 \uB530\uB85C \uCF1C\uACE0 \uB04C \uC218 \uC788\uC5B4\uC694. \uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694.",children:a.features.map(g=>{let h=g.room==="on"?!0:g.room==="off"?!1:g.global;return e("div",{class:"mem-sub-card",children:[e("span",{class:"mem-tags",children:[e("b",{children:g.label}),e(X,{tone:h?"ok":void 0,children:h?"\uCF1C\uC9D0":"\uAEBC\uC9D0"})]}),e(mt,{label:"\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12",hint:g.description,checked:g.global,onChange:k=>p("/settings/features",{key:g.key,on:k},`${g.label} \uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12\uC744 ${k?"\uCF30\uC5B4\uC694":"\uAED0\uC5B4\uC694"}.`)}),e(me,{label:b`이 방의 ${g.label}`,value:g.room,options:[["default",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${g.global?"\uCF1C\uAE30":"\uB044\uAE30"})`],["on","\uCF1C\uAE30"],["off","\uB044\uAE30"]],onChange:k=>{u(N(i,"/feature-mode"),{key:g.key,mode:k},b`이 방의 ${g.label} 설정을 저장했어요.`)}})]},g.key)})}),e(td,{s:d,conns:o,onStatus:n,info:a,full:ka(t,a)}),e(nd,{s:d,conns:o,onStatus:n,info:a}),e(ad,{s:d,status:t,onStatus:n,info:a}),c&&e(ee,{title:"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5",count:c.length,open:!1,hint:"\uBC29\uC744 \uC9C0\uC6B0\uBA74 \uADF8 \uBC29\uC758 \uAE30\uC5B5\uB3C4 \uAC19\uC774 \uC9C0\uC6CC\uC838\uC694. \uC774 \uAE30\uB2A5\uC774 \uC0DD\uAE30\uAE30 \uC804\uC5D0 \uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC740 \uC800\uC808\uB85C \uC9C0\uC6B0\uC9C0 \uC54A\uACE0 \uC5EC\uAE30 \uB0A8\uACA8 \uB450\uC5C8\uC5B4\uC694. \uC9C0\uC6B4 \uC18C\uC124\uC758 \uAE30\uC5B5\uB3C4 \uC5EC\uAE30 \uB0A8\uC544\uC694. \uC9C0\uC6B0\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",children:c.length?e(z,{children:[c.map(g=>e("div",{class:"mem-recent",children:[e("span",{children:[e("b",{children:g.name||g.hint||g.id}),e("small",{class:"field-hint",children:[" ",g.settingsOnly?"\uBC29 \uC124\uC815\uB9CC \uB0A8\uC544 \uC788\uC74C":`\uC7A5\uBA74 ${g.scenes}\uAC1C, \uD30C\uC77C ${g.files}\uAC1C, ${Math.max(1,Math.round((g.bytes??0)/1024))}KB`]})]}),e("button",{class:"btn small danger",onClick:async()=>{await te("\uC774 \uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC544\uC8FC \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>$.del(`/orphans/${ke(g.id)}`),"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC9C0\uC6E0\uC5B4\uC694.",[])&&f(c.filter(h=>h.id!==g.id))},children:"\uC9C0\uC6B0\uAE30"})]},g.id)),e("button",{class:"btn small danger",onClick:async()=>{await te(`\uC9C0\uC6B4 \uBC29 ${c.length}\uAC1C\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",ok:"\uBAA8\uB450 \uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>$.post("/orphans/delete-all"),"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6E0\uC5B4\uC694.",[])&&f([])},children:"\uBAA8\uB450 \uC9C0\uC6B0\uAE30"})]}):e("p",{class:"field-hint",children:"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694."})})]})}var Qc="\uBB38\uC790 \uBC29\uC774\uB77C \uC5ED\uD560\uADF9\uC5D0\uB9CC \uC4F0\uB294 \uC124\uC815\uC740 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694. \uB0A0\uC9DC\uB294 \uBA54\uC2DC\uC9C0\uB97C \uC8FC\uACE0\uBC1B\uC740 \uC2E4\uC81C \uB0A0\uC9DC\uC640 \uC2DC\uAC01\uC744 \uC4F0\uACE0, \uC800\uC7A5\uD558\uB294 \uB300\uC0AC\uB294 \uBCF4\uB0B8 \uC0AC\uB78C\uC758 \uB9D0\uB85C \uC801\uC5B4\uC694.";function Xc({info:t,post:n,chatId:a,conns:s,connsReady:i}){let{convo:o,story:r}=J(),l=M=>M.model?`${M.name} (${M.model})`:M.name,m=t.liteConnection?.global??"",c=t.liteConnection?.room??"follow",f=m?s.find(M=>M.id===m)?.name??(i?"\uC5C6\uC5B4\uC9C4 \uC5F0\uACB0":"\u2026"):"\uACE0\uB974\uC9C0 \uC54A\uC74C",d=c!=="follow"&&i&&!s.some(M=>M.id===c),u=[["follow",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${f})`],...c!=="follow"&&!s.some(M=>M.id===c)?[[c,i?"\uC5C6\uC5B4\uC9C4 \uC5F0\uACB0 (\uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694)":"\u2026"]]:[],...s.map(M=>[M.id,l(M)])],[p,g]=w(!1),[h,k]=w({detailLevel:t.organize?.detailLevel??"standard",npcCoverage:t.organize?.npcCoverage??"standard",quoteMode:t.organize?.quoteMode??"dialogue"}),x=!r&&(!o||t.mode==="simulator"),E=!o||(t.organize?.quoteMode??"dialogue")!=="dialogue",_=o||r,v=(t.setup?.lore??"").trim(),y=_?"":(t.setup?.rules??"").trim(),I=async()=>{await te("\uC608\uC804 \uBC30\uACBD \uC124\uC815\uC744 \uBE44\uC6B8\uAE4C\uC694?",{body:"\uBE44\uC6B4 \uAE00\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB0A8\uAE38 \uAE00\uC740 \uBA3C\uC800 \uB2E4\uB978 \uACF3\uC5D0 \uC62E\uACA8 \uC801\uC5B4 \uB450\uC138\uC694.",ok:"\uBE44\uC6B0\uAE30",danger:!0})&&await n(N(a,"/setup"),_?{lore:""}:{lore:"",rules:""},"\uC608\uC804 \uBC30\uACBD \uC124\uC815\uC744 \uBE44\uC6E0\uC5B4\uC694.")};return e(ee,{title:b("\uC774 \uBC29"),hint:o?Qc:void 0,children:[e(mt,{label:"\uAE30\uC5B5 \uC4F0\uAE30",hint:b("\uCF1C\uBA74 \uB2F5\uC7A5\uB9C8\uB2E4 \uC7A5\uBD80\uC640 \uC7A5\uBA74\uC744 \uC800\uC808\uB85C \uC815\uB9AC\uD574\uC694."),checked:t.enabled,onChange:M=>{n(N(a,M?"/enable":"/disable"),{},M?b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uC368\uC694."):b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694."))}}),x&&e(me,{label:"\uAE30\uC5B5 \uAD00\uB9AC \uBC29\uC2DD",value:t.mode==="simulator"?"simulator":"character",options:[["character","\uCE90\uB9AD\uD130 \uC5ED\uD560\uADF9"],["simulator","\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130"]],onChange:M=>{n(N(a,"/mode"),{mode:M},M==="simulator"?"\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130\uB85C \uBC14\uAFE8\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uB9DE\uCDB0\uC694.":"\uCE90\uB9AD\uD130 \uC5ED\uD560\uADF9\uC73C\uB85C \uBC14\uAFE8\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uB9DE\uCDB0\uC694.")},hint:o?"\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130\uB294 \uC5ED\uD560\uADF9 \uBC29\uC5D0 \uC4F0\uB294 \uBC29\uC2DD\uC774\uC5D0\uC694. '\uCE90\uB9AD\uD130 \uC5ED\uD560\uADF9'\uC73C\uB85C \uBC14\uAFB8\uBA74 \uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uC774 \uACE0\uB974\uAE30\uAC00 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFD4\uB3C4 \uC9C0\uC6B0\uB294 \uAE30\uC5B5\uC740 \uC5C6\uC5B4\uC694.":"\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130\uB294 \uCE90\uB9AD\uD130 \uCE74\uB4DC\uB97C \uC774\uC57C\uAE30\uB97C \uC9C4\uD589\uD558\uB294 \uD574\uC124\uC790\uB85C \uBCF4\uACE0, \uCE74\uB4DC\uAC00 \uC5F0\uAE30\uD558\uB294 \uC0AC\uB78C\uB4E4\uC744 \uD55C \uBA85\uC529 \uAE30\uC5B5\uD574\uC694. \uBC14\uAFD4\uB3C4 \uC9C0\uC6B0\uB294 \uAE30\uC5B5\uC740 \uC5C6\uC5B4\uC694."}),!o&&!r&&e(z,{children:[e(mt,{label:"\uB9D0\uD48D\uC120 \uD0DC\uADF8 \uB418\uC0B4\uB9AC\uAE30",hint:"\uC5EC\uB7EC \uCE90\uB9AD\uD130 \uBC29\uC5D0\uC11C AI \uAC00 \uC228\uC740 \uD654\uC790 \uD0DC\uADF8\uB97C \uB0B4\uB3C4\uB85D \uC9C0\uC2DC\uB97C \uBCF4\uD0DC\uC694.",checked:!!t.speakerTags,onChange:M=>{n(N(a,"/speaker-tags"),{on:M},M?"\uB9D0\uD48D\uC120 \uD0DC\uADF8 \uB418\uC0B4\uB9AC\uAE30\uB97C \uCF30\uC5B4\uC694.":"\uB9D0\uD48D\uC120 \uD0DC\uADF8 \uB418\uC0B4\uB9AC\uAE30\uB97C \uAED0\uC5B4\uC694.")}}),e(mt,{label:"\uB300\uC0AC \uC55E\uC5D0 \uC774\uB984 \uD45C\uC2DC",hint:"\uCE90\uB9AD\uD130 \uB300\uC0AC\uC5D0 '\uC774\uB984 | \uB300\uC0AC'\uB97C \uC4F0\uB3C4\uB85D \uBD80\uD0C1\uD574\uC694.",checked:!!t.speakerNames,onChange:M=>{n(N(a,"/speaker-names"),{on:M},M?"\uB300\uC0AC \uC55E\uC5D0 \uC774\uB984 \uD45C\uC2DC\uB97C \uCF30\uC5B4\uC694.":"\uB300\uC0AC \uC55E\uC5D0 \uC774\uB984 \uD45C\uC2DC\uB97C \uAED0\uC5B4\uC694.")}})]}),e(me,{label:"\uC7A5\uBA74\uC758 \uB514\uD14C\uC77C",value:h.detailLevel,options:[["standard","\uBCF4\uD1B5"],["detailed","\uC790\uC138\uD788"],["very_detailed","\uC544\uC8FC \uC790\uC138\uD788"]],onChange:M=>k({...h,detailLevel:M}),hint:"\uC790\uC138\uD560\uC218\uB85D \uD589\uB3D9\uACFC \uBC18\uC751, \uC0AC\uAC74\uC758 \uC55E\uB4A4\uB97C \uB354 \uC138\uBC00\uD558\uAC8C \uC801\uC5B4\uC694. \uC815\uB9AC\uC640 \uD68C\uC0C1\uC5D0 \uB4DC\uB294 \uD1A0\uD070\uC774 \uB298 \uC218 \uC788\uC5B4\uC694."}),e(me,{label:"\uC8FC\uBCC0 \uC778\uBB3C \uC815\uB9AC",value:h.npcCoverage,options:[["standard","\uAE30\uBCF8"],["expanded","\uC8FC\uBCC0 \uC778\uBB3C\uAE4C\uC9C0 \uC790\uC138\uD788"]],onChange:M=>k({...h,npcCoverage:M})}),E&&e(me,{label:"\uC6D0\uBB38 \uC778\uC6A9 \uBC29\uC2DD",value:h.quoteMode,options:[["dialogue","\uB300\uC0AC \uC704\uC8FC"],["narration","\uC11C\uC220 \uC704\uC8FC"],["both","\uB300\uC0AC\uC640 \uC11C\uC220 \uB458 \uB2E4 (\uD1A0\uD070\uC774 \uB9CE\uC774 \uB4E4\uC5B4\uC694)"]],onChange:M=>k({...h,quoteMode:M}),hint:o?"\uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uBB34\uC5C7\uC744 \uACE8\uB77C\uB3C4 \uC904\uB9C8\uB2E4 \uBCF4\uB0B8 \uC0AC\uB78C\uC758 \uB9D0\uB85C \uC801\uC5B4\uC694. '\uB458 \uB2E4'\uB294 \uC0AC\uAC74\uB9C8\uB2E4 \uB0A8\uAE30\uB294 \uC904\uC774 \uB354 \uB9CE\uACE0 \uD1A0\uD070\uC774 \uB354 \uB4E4\uC5B4\uC694. '\uB300\uC0AC \uC704\uC8FC'\uB85C \uC800\uC7A5\uD558\uBA74 \uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uC774 \uACE0\uB974\uAE30\uAC00 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694.":b("\uC774 \uBC29\uC5D0\uB9CC, \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uB9DE\uCDB0\uC694. \uC774\uBBF8 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC744 \uBC14\uAFB8\uB824\uBA74 \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC57C \uD574\uC694.")}),e("button",{class:"btn small",onClick:()=>{n(N(a,"/organize-preferences"),h,"\uC815\uB9AC \uBC29\uC2DD\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAC83\uBD80\uD130 \uB9DE\uCDB0\uC694.")},children:"\uC815\uB9AC \uBC29\uC2DD \uC800\uC7A5"}),!o&&e(me,{label:b("\uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD"),value:t.attributionCheck?.room??"follow",options:[["follow",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${dl(Rs,t.attributionCheck?.global??fl)})`],...Rs.map(([M,S])=>[M,S.replace(", \uAE30\uBCF8)",")")])],onChange:M=>{n(N(a,"/attribution-check"),{mode:M},b("\uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uB9DE\uCDB0\uC694."))},hint:ul}),e(me,{label:b("\uC774 \uBC29\uC758 \uD68C\uC0C1 \uBC29\uC2DD"),value:t.liteRecall?.room??"follow",options:[["follow",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${b(dl(Fs,t.liteRecall?.global??gl))})`],...Fs.map(([M,S])=>[M,b(S.replace(", \uAE30\uBCF8)",")"))])],onChange:M=>{n(N(a,"/lite-recall"),{mode:M},b("\uC774 \uBC29\uC758 \uD68C\uC0C1 \uBC29\uC2DD\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uB2E4\uC74C \uB2F5\uC7A5\uBD80\uD130 \uB9DE\uCDB0\uC694."))},hint:b(bl)}),e(me,{label:b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0"),value:c,options:u,onChange:M=>{n(N(a,"/lite-connection"),{connection:M},M==="follow"?b("\uC774 \uBC29\uC740 \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5\uC758 \uC5F0\uACB0\uC744 \uB530\uB77C\uC694."):b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uC774 \uC5F0\uACB0\uC744 \uC368\uC694."))},hint:b(`\uC774 \uBC29\uC758 ${o?"\uC7A5\uBA74 \uC815\uB9AC \xB7 \uC7A5\uBD80 \xB7 \uD68C\uC0C1":"\uC7A5\uBA74 \uC815\uB9AC \xB7 \uC7A5\uBD80 \xB7 \uB300\uC0AC \uD655\uC778 \xB7 \uD68C\uC0C1"}\uC774 \uC4F0\uB294 \uC5F0\uACB0\uC774\uC5D0\uC694. \uAC12\uC774 \uC2FC \uC5F0\uACB0\uC744 \uB530\uB85C \uACE8\uB77C \uB458 \uC218 \uC788\uC5B4\uC694. \uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uB294 \uBAA8\uB4E0 \uBC29\uC774 \uAC19\uC740 \uAC83\uC744 \uC4F0\uACE0, \uBC88\uC5ED\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uB530\uB85C \uACE8\uB77C \uB450\uC5C8\uC73C\uBA74 \uBC88\uC5ED\uC740 \uADF8 \uC5F0\uACB0\uC774 \uD574\uC694.`)}),d&&e("p",{class:"mem-note warn",children:b("\uC774 \uBC29\uC774 \uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC5C6\uC5B4\uC84C\uC5B4\uC694. \uB2E4\uC2DC \uACE0\uB974\uAE30 \uC804\uC5D0\uB294 \uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC\uAC00 \uBA48\uCDB0\uC694.")}),c!=="follow"&&!m&&e("p",{class:"mem-note warn",children:b("'\uBAA8\uB4E0 \uBC29 \uACF5\uD1B5'\uC758 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uB3C4 \uACE8\uB77C \uC8FC\uC138\uC694. \uBE44\uC5B4 \uC788\uC73C\uBA74 \uC774 \uBC29\uC758 \uC815\uB9AC \uAC00\uC6B4\uB370 \uC77C\uBD80\uAC00 \uB3CC\uC9C0 \uC54A\uC544\uC694.")}),(v||y)&&e("div",{class:"mem-block mem-old-setup",children:[e("span",{class:"field-label",children:"\uC608\uC804\uC5D0 \uC801\uC5B4 \uB454 \uBC30\uACBD \uC124\uC815"}),e("span",{class:"field-hint",children:b("\uBC30\uACBD \uC124\uC815\uC744 \uC801\uB294 \uD654\uBA74\uC740 \uC5C6\uC5B4\uC84C\uC9C0\uB9CC, \uC774 \uBC29\uC5D0 \uC801\uC5B4 \uB454 \uAE00\uC774 \uB0A8\uC544 \uC788\uC5B4\uC11C \uC9C0\uAE08\uB3C4 \uB2F5\uC7A5\uC5D0 \uB4E4\uC5B4\uAC00\uC694. \uD544\uC694 \uC5C6\uC73C\uBA74 \uBE44\uC6CC \uC8FC\uC138\uC694.")}),v&&e("pre",{class:"mem-pre",children:v}),y&&e(z,{children:[e("span",{class:"field-hint",children:"\uC9C4\uD589 \uADDC\uCE59"}),e("pre",{class:"mem-pre",children:y})]}),e("button",{class:"btn small danger",onClick:()=>{I()},children:"\uBE44\uC6B0\uAE30"})]}),e("div",{class:"mem-block",children:[e("span",{class:"field-label",children:"\uAE30\uC5B5 \uCD08\uAE30\uD654"}),e("span",{class:"field-hint",children:b("\uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uBA54\uC2DC\uC9C0 1\uBC88\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC694. \uB204\uB974\uBA74 \uBB34\uC5C7\uC774 \uC9C0\uC6CC\uC9C0\uB294\uC9C0 \uBA3C\uC800 \uBCF4\uC5EC \uC8FC\uACE0, \uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8\uC744 \uB0A8\uAE38\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694.")}),e("button",{class:"btn small danger",disabled:Ke(t),onClick:()=>g(!0),children:"\uAE30\uC5B5 \uCD08\uAE30\uD654"})]}),p&&e(pa,{onClose:()=>g(!1)})]})}var ml={real:"\uBB38\uC790 \uBC29\uC740 \uBA54\uC2DC\uC9C0\uB97C \uC8FC\uACE0\uBC1B\uC740 \uC2E4\uC81C \uB0A0\uC9DC\uC640 \uC2DC\uAC01\uC744 \uC368\uC694. \uC57D\uC18D\uC774\uB098 \uAE30\uD55C\uC774 \uBA70\uCE60 \uB0A8\uC558\uB294\uC9C0\uB3C4 \uADF8 \uB0A0\uC9DC\uB85C \uC138\uC694.",watch:"\uC6CC\uCE58\uAC00 \uB2F5\uC7A5\uB9C8\uB2E4 \uC801\uC5B4 \uB454 \uB0A0\uC9DC \xB7 \uC2DC\uAC01 \xB7 \uB0A0\uC528\uB97C \uC77D\uC5B4\uC694. \uBA54\uC2DC\uC9C0 \uAE00\uC5D0 \uB0A0\uC9DC \uC904\uC774 \uC788\uC73C\uBA74 \uADF8\uCABD\uC774 \uBA3C\uC800\uC608\uC694. \uC798\uBABB \uC77D\uC5C8\uC73C\uBA74 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694. \uC815\uD55C \uB0A0\uC9DC\uB294 \uADF8 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uB2E4\uC74C \uB0A0\uC9DC\uAC00 \uB098\uC62C \uB54C\uAE4C\uC9C0 \uC774\uC5B4\uC838\uC694.",text:"\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC \uC904\uACFC \uB9C8\uB9AC\uB098\uB77C \uD2B8\uB798\uCEE4\uC758 \uB0A0\uC9DC\uC5D0\uC11C \uC800\uC808\uB85C \uC77D\uC5B4\uC694. \uC798\uBABB \uC77D\uC5C8\uC73C\uBA74 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694. \uC815\uD55C \uB0A0\uC9DC\uB294 \uADF8 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uB2E4\uC74C \uB0A0\uC9DC\uAC00 \uB098\uC62C \uB54C\uAE4C\uC9C0 \uC774\uC5B4\uC838\uC694."};function Zc({d:t,post:n,chatId:a}){let{store:s,clock:i}=J(),[o,r]=w(""),l=lt(()=>{let d=[...ta((s?.scenes??[]).filter(u=>!u.ooc),null).values()];return d.some(u=>u&&!u.yearless)?null:d.find(u=>u?.yearless)?.y??null},[s]),m=i==="watch"?"\uC6CC\uCE58 \uB0A0\uC9DC\uC5D0":"\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC \uC904\uC5D0",c=`/lite/chats/${ke(a)}/dates/year`,f=t.baseYear??null;return e("div",{class:"mem-year",children:[f?e("div",{class:"mem-recent",children:[e("span",{children:["\uAE30\uC900 \uC5F0\uB3C4 ",e("b",{children:[f,"\uB144"]})]}),e("button",{class:"btn small ghost",onClick:()=>{n(c,{year:null},"\uAE30\uC900 \uC5F0\uB3C4\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["info","store"])},children:"\uC9C0\uC6B0\uAE30"})]}):e("div",{class:"mem-grid",children:[e(U,{label:"\uAE30\uC900 \uC5F0\uB3C4",value:o,onValue:d=>r(d.replace(/[^\d]/g,"").slice(0,4)),placeholder:`\uC608: ${l??new Date().getFullYear()}`}),e("button",{class:"btn small primary",disabled:!o.trim(),onClick:()=>{n(c,{year:Number(o)},`${Number(o)}\uB144\uBD80\uD130 \uC138\uC694.`,["info","store"]).then(d=>d&&r(""))},children:"\uC774 \uD574\uBD80\uD130 \uC138\uAE30"})]}),e("p",{class:"field-hint",children:f?`\uC5F0\uB3C4\uAC00 \uC801\uD788\uC9C0 \uC54A\uC740 \uB0A0\uC9DC\uB97C ${f}\uB144\uBD80\uD130 \uC138\uACE0, 12\uC6D4 \uB2E4\uC74C\uC5D0 1\uC6D4\uC774 \uC624\uBA74 \uB2E4\uC74C \uD574\uB85C \uB118\uACA8 \uC138\uC694. \uC5F0\uB3C4\uAC00 \uB4E0 \uB0A0\uC9DC(\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC \uC904 \xB7 \uC544\uB798\uC5D0\uC11C \uC815\uD55C \uB0A0\uC9DC)\uAC00 \uB098\uC624\uBA74 \uADF8\uCABD\uC774 \uBA3C\uC800\uC608\uC694.`:`${m} \uC5F0\uB3C4\uAC00 \uC5C6\uC744 \uB54C \uC774 \uD574\uBD80\uD130 \uC138\uC694. 12\uC6D4 \uB2E4\uC74C\uC5D0 1\uC6D4\uC774 \uC624\uBA74 \uB2E4\uC74C \uD574\uB85C \uB118\uACA8 \uC138\uC694.${l?` \uC7A5\uBA74\uC5D0 \uC801\uD78C \uC694\uC77C\uC774 \uB9DE\uB294 \uD574\uB294 ${l}\uB144\uC774\uC5D0\uC694.`:""}`})]})}function ed({info:t,post:n,chatId:a}){let{clock:s}=J(),[i,o]=w(""),[r,l]=w(""),[m,c]=w(""),f=t.dates;if(!f)return null;let d=[];for(let p of f.fixes??[])d.push({at:p.number,key:p.id,node:e("div",{class:"mem-recent",children:[e("span",{children:[b("\uBA54\uC2DC\uC9C0 "),p.number,"\uBC88\uBD80\uD130 ",e("b",{children:[p.date,p.time?` ${p.time}`:""]})]}),e("button",{class:"btn small ghost",onClick:()=>{n(N(a,"/dates"),{action:"remove",id:p.id},"\uC9C1\uC811 \uC815\uD55C \uB0A0\uC9DC\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["info","store"])},children:"\uC9C0\uC6B0\uAE30"})]},p.id)});for(let p of f.pins??[])d.push({at:p.from,key:p.pin,node:e("div",{class:"mem-recent",children:[e("span",{children:[b("\uBA54\uC2DC\uC9C0 "),p.from===p.to?`${p.from}\uBC88`:`${p.from}~${p.to}\uBC88`," (",p.count.toLocaleString(),"\uAC1C) ",e("b",{children:p.date})]}),e("button",{class:"btn small ghost",onClick:()=>{n(`/lite/chats/${ke(a)}/dates/pin`,{pin:p.pin,date:null},"\uBB36\uC74C\uC73C\uB85C \uC815\uD55C \uB0A0\uC9DC\uB97C \uAC70\uB480\uC5B4\uC694.",["info","store"])},children:"\uC9C0\uC6B0\uAE30"})]},p.pin)});let u=d.sort((p,g)=>p.at-g.at).map(p=>p.node);return s==="real"?u.length?e(ee,{title:"\uC791\uC911 \uB0A0\uC9DC",tools:e(X,{children:f.today??"\uBAA8\uB984"}),open:!1,hint:ml.real,children:u}):null:e(ee,{title:"\uC791\uC911 \uB0A0\uC9DC",tools:e(X,{children:f.today??"\uBAA8\uB984"}),open:!1,hint:b(ml[s]),children:[s==="watch"&&!f.today&&e("p",{class:"field-hint",children:"\uC6CC\uCE58\uC758 \uB0A0\uC9DC\uC5D0 \uC5F0\uB3C4\uAC00 \uC5C6\uC73C\uBA74 \uADF8 \uB0A0\uC9DC \uC774\uB984\uB9CC \uAE30\uC5B5\uC5D0 \uC804\uD558\uACE0, \uBA70\uCE60\uC774 \uC9C0\uB0AC\uB294\uC9C0\uB294 \uC138\uC9C0 \uBABB\uD574\uC694. \uC138\uAC8C \uD558\uB824\uBA74 \uC544\uB798\uC5D0 \uAE30\uC900 \uC5F0\uB3C4\uB97C \uC815\uD558\uAC70\uB098, \uC5F0\uB3C4\uAC00 \uB4E0 \uB0A0\uC9DC\uB97C \uC5EC\uAE30\uC11C \uD55C \uBC88 \uC815\uD574 \uC8FC\uC138\uC694."}),e(Zc,{d:f,post:n,chatId:a}),e("div",{class:"mem-grid",children:[e(U,{label:b("\uBA54\uC2DC\uC9C0 \uBC88\uD638"),value:i,onValue:o,placeholder:b("\uBE44\uC6B0\uBA74 \uB9C8\uC9C0\uB9C9 \uBA54\uC2DC\uC9C0")}),e(U,{label:"\uB0A0\uC9DC (\uC5F0\uB3C4-\uC6D4-\uC77C)",value:r,onValue:l,placeholder:"\uC608: 2024-03-01"}),e(U,{label:"\uC2DC\uAC01 (\uC5C6\uC5B4\uB3C4 \uB3FC\uC694)",value:m,onValue:c,placeholder:"\uC608: 14:30"})]}),e("button",{class:"btn small primary",disabled:!r.trim(),onClick:()=>{n(N(a,"/dates"),{action:"add",number:i.trim()?Number(i):null,date:r,time:m},"\uC791\uC911 \uB0A0\uC9DC\uB97C \uC815\uD588\uC5B4\uC694.",["info","store"]).then(p=>p&&(o(""),l(""),c("")))},children:b("\uC774 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uC774 \uB0A0\uC9DC\uB85C")}),u,e(mt,{label:b("\uBA54\uC2DC\uC9C0 \uAE00\uC5D0\uC11C\uB3C4 \uB0A0\uC9DC \uC77D\uAE30"),hint:b("\uB044\uBA74 \uBA54\uC2DC\uC9C0 \uAE00(\uC0C1\uD0DC\uCC3D \uAC19\uC740 \uAC83)\uC758 \uB0A0\uC9DC\uB294 \uC77D\uC9C0 \uC54A\uACE0 \uD2B8\uB798\uCEE4\uC640 \uC5EC\uAE30\uC11C \uC815\uD55C \uB0A0\uC9DC\uB9CC \uC368\uC694. \uC0C1\uD0DC\uCC3D\uC758 \uC22B\uC790\uB97C \uB0A0\uC9DC\uB85C \uC798\uBABB \uC77D\uC744 \uB54C \uAEBC\uC694."),checked:f.fromText!==!1,onChange:p=>{n(N(a,"/dates"),{fromText:p},p?b("\uBA54\uC2DC\uC9C0 \uAE00\uC5D0\uC11C\uB3C4 \uB0A0\uC9DC\uB97C \uC77D\uC5B4\uC694."):b("\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC\uB294 \uC77D\uC9C0 \uC54A\uC544\uC694."),["info","store"])}})]})}function td({s:t,conns:n,onStatus:a,info:s,full:i}){let{act:o}=J(),r=String(t.recall??s.liteRecall?.global??gl),l=String(t.attributionCheck??s.attributionCheck?.global??fl),[m,c]=w({connection:String(t.connection??""),thinking:String(t.liteThinking??"auto"),pace:String(t.liteLedgerPace??"volume"),recall:r,toc:String(t.liteRecallToc??"short"),amount:String(t.recallAmount??"normal"),length:String(t.chapterLength??"normal"),style:String(t.recallStyle??"natural"),attribution:l});Q(()=>{c({connection:String(t.connection??""),thinking:String(t.liteThinking??"auto"),pace:String(t.liteLedgerPace??"volume"),recall:r,toc:String(t.liteRecallToc??"short"),amount:String(t.recallAmount??"normal"),length:String(t.chapterLength??"normal"),style:String(t.recallStyle??"natural"),attribution:l})},[JSON.stringify(t),r,l]);let f=()=>{let d=[];if(m.connection&&m.connection!==(t.connection??"")&&d.push(["/settings",{connection:m.connection}]),m.thinking!==(t.liteThinking??"auto")&&d.push(["/settings/lite-thinking",{thinking:m.thinking}]),m.pace!==(t.liteLedgerPace??"volume")&&d.push(["/settings/lite-ledger-pace",{pace:m.pace}]),m.recall!==r&&d.push(["/settings/recall",{mode:m.recall}]),m.toc!==(t.liteRecallToc??"short")&&d.push(["/settings/lite-recall-toc",{toc:m.toc}]),m.amount!==(t.recallAmount??"normal")&&d.push(["/settings/recall-amount",{amount:m.amount}]),m.length!==(t.chapterLength??"normal")&&d.push(["/settings/chapter-length",{length:m.length}]),m.style!==(t.recallStyle??"natural")&&d.push(["/settings/recall-style",{style:m.style}]),m.attribution!==l&&d.push(["/settings/attribution-check",{mode:m.attribution}]),!d.length)return ae("\uBC14\uB010 \uC124\uC815\uC774 \uC5C6\uC5B4\uC694.");o(async()=>{for(let[u,p]of d)await $.post(u,p);await a()},"\uC124\uC815\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["info"])};return e(ee,{title:"\uBAA8\uB4E0 \uBC29 \uACF5\uD1B5",children:[i&&e(Ts,{full:i,onChanged:a,hint:`${i.keys?Ms:$s} \uC0AC\uC2E4 \uD0ED\uC758 +\uC5D0\uC11C\uB3C4 \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694.`}),e(me,{label:"\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0",value:m.connection,options:[...m.connection?[]:[["","\uACE0\uB974\uC9C0 \uC54A\uC74C"]],...n.map(d=>[d.id,d.model?`${d.name} (${d.model})`:d.name])],onChange:d=>c({...m,connection:d})}),e(me,{label:"\uC815\uB9AC\uD560 \uB54C \uC0DD\uAC01",value:m.thinking,options:[["auto","\uC790\uB3D9 (\uCD94\uCC9C): \uB04C \uC218 \uC788\uC73C\uBA74 \uB044\uACE0, \uBABB \uB044\uB294 \uBAA8\uB378\uC740 \uAC00\uBCCD\uAC8C"],["low","\uAC00\uBCCD\uAC8C"],["medium","\uBCF4\uD1B5"],["high","\uAE4A\uAC8C"]],onChange:d=>c({...m,thinking:d}),hint:b("\uAE30\uC5B5 \uC815\uB9AC\uC640 \uBC88\uC5ED, \uD68C\uC0C1\uC5D0 \uC4F0\uB294 \uC0DD\uAC01(\uCD94\uB860)\uC774\uC5D0\uC694. \uB2F5\uC7A5\uC758 \uC0DD\uAC01\uC740 \uC9C0\uCE68 \uD2C0\uC758 '\uC0DD\uAC01 \uB2E8\uACC4'\uC5D0\uC11C \uB530\uB85C \uC815\uD574\uC694. \uAE4A\uAC8C \uD560\uC218\uB85D \uB290\uB9AC\uACE0 \uD1A0\uD070\uC744 \uB354 \uC368\uC694. \uC0DD\uAC01\uD558\uB290\uB77C \uB2F5 \uC4F8 \uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uB2F5\uC774 \uBE44\uAC70\uB098 \uC798\uB9AC\uBA74 \uC790\uB9AC\uB97C \uB298\uB824 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uC694. Gemini 4(Neon \uAC19\uC740 \uAC83)\uCC98\uB7FC \uC0DD\uAC01\uC744 \uB04C \uC218 \uC5C6\uB294 \uBAA8\uB378\uC740 \uC815\uB9AC \uD55C \uBC88\uB9C8\uB2E4 \uC0DD\uAC01\uD55C \uB9CC\uD07C \uC2DC\uAC04\uACFC \uAC12\uC774 \uB354 \uB4E4\uC5B4\uC694.")}),e(me,{label:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uC77D\uB294 \uB54C",value:m.pace,options:[["volume","\uBD84\uB7C9\uC774 \uC313\uC600\uC744 \uB54C (\uCD94\uCC9C)"],["reply","\uB2F5\uBCC0\uB9C8\uB2E4 (\uC608\uC804 \uBC29\uC2DD)"]],onChange:d=>c({...m,pace:d}),hint:"\uB2F5\uBCC0 \uB4A4\uC5D0 '\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C'\uACFC '\uCD5C\uADFC \uC0DD\uD65C'\uC744 \uACE0\uCCD0 \uC801\uB294 \uD638\uCD9C\uC774\uC5D0\uC694. \uBD80\uB97C \uB54C\uB9C8\uB2E4 \uAE34 \uC9C0\uCE68\uACFC \uC5F4\uB9B0 \uD56D\uBAA9 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uBCF4\uB0B4\uC11C, '\uBD84\uB7C9\uC774 \uC313\uC600\uC744 \uB54C'\uB294 \uB2F5\uBCC0 \uB450\uC138 \uAC1C\uB97C \uBAA8\uC544 \uD55C \uBC88\uC5D0 \uC77D\uC5B4\uC694(\uAE00\uC774 \uAE38\uBA74 \uB450 \uAC1C\uC529). \uADF8 \uC0AC\uC774\uC758 \uB300\uD654\uB294 \uB2F5\uBCC0 \uBAA8\uB378\uC774 \uC6D0\uBB38\uC73C\uB85C \uBCF4\uACE0 \uC788\uC5B4\uC694. \uB300\uC2E0 \uBC29\uAE08 \uC9C0\uD0A8 \uC57D\uC18D\uC774 \uD55C\uB450 \uBC88 \uB354 \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uB85C \uB0A8\uC544 \uC788\uC744 \uC218 \uC788\uC5B4\uC694. \uBC14\uB85C \uC77D\uD788\uB824\uBA74 \uD55C\uB208\uC5D0 \uD0ED\uC758 '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC\uC694."}),e(me,{label:"\uD68C\uC0C1 \uBC29\uC2DD",value:m.recall,options:Fs.map(([d,u])=>[d,b(u)]),onChange:d=>c({...m,recall:d}),hint:b(`${bl} '\uC774 \uBC29'\uC5D0\uC11C \uB530\uB85C \uACE0\uB97C \uC218\uB3C4 \uC788\uC5B4\uC694.`)}),m.recall==="model"&&e(me,{label:"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uC77D\uB294 \uBAA9\uCC28",value:m.toc,options:[["short","\uAC00\uAE4C\uC6B4 \uD6C4\uBCF4\uB9CC (\uCD94\uCC9C)"],["full","\uC804\uCCB4 \uBAA9\uCC28 (\uC608\uC804 \uBC29\uC2DD, 50,000\uC790\uAE4C\uC9C0)"]],onChange:d=>c({...m,toc:d}),hint:b("\uB2F5\uC7A5\uB9C8\uB2E4 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC9C0\uB09C \uC7A5\uBA74\uC744 \uACE0\uB97C \uB54C \uC77D\uB294 \uAE00\uC774\uC5D0\uC694. '\uAC00\uAE4C\uC6B4 \uD6C4\uBCF4\uB9CC'\uC740 \uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uC640 \uB0B1\uB9D0\uB85C \uCD94\uB9B0 \uC7A5\uBA74\uC744 20,000\uC790 \uC548\uC5D0\uC11C \uAC00\uAE4C\uC6B4 \uAC83\uBD80\uD130 \uB0B4\uC6A9\uAE4C\uC9C0, \uADF8\uB2E4\uC74C\uC740 \uC81C\uBAA9\uB9CC \uC77D\uC5B4\uC694. \uB098\uBA38\uC9C0\uB294 \uCC55\uD130 \uC81C\uBAA9\uB9CC \uC77D\uC5B4\uC11C \uD638\uCD9C\uC774 \uAC00\uBCBC\uC6CC\uC694. \uC804\uCCB4 \uBAA9\uCC28\uAC00 20,000\uC790\uB97C \uB118\uC9C0 \uC54A\uB294 \uBC29\uACFC \uB73B\uC73C\uB85C \uCC3E\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC744 \uB54C\uB294 \uC800\uC808\uB85C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5B4\uC694.")}),e(me,{label:"\uD68C\uC0C1 \uC591",value:m.amount,options:[["less","\uC801\uAC8C (\uC7A5\uBA74 2\uAC1C, \uC6D0\uBB38 1\uACF3)"],["normal","\uBCF4\uD1B5 (\uC7A5\uBA74 4\uAC1C, \uAC00\uAE4C\uC6B4 \uC0AC\uAC74 3\uAC1C, \uC6D0\uBB38 2\uACF3)"],["more","\uB9CE\uC774 (\uC7A5\uBA74 6\uAC1C, \uAC00\uAE4C\uC6B4 \uC0AC\uAC74 6\uAC1C, \uC6D0\uBB38 2\uACF3)"]],onChange:d=>c({...m,amount:d})}),e(me,{label:"\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984 \uAE38\uC774",value:m.length,options:[["short","\uC9E7\uAC8C (2,000\uC790, \uC57D 1,000\uD1A0\uD070)"],["normal","\uBCF4\uD1B5 (4,000\uC790, \uC57D 2,000\uD1A0\uD070, \uAE30\uBCF8)"],["long","\uAE38\uAC8C (8,000\uC790, \uC57D 4,000\uD1A0\uD070)"],["full","\uC544\uC8FC \uAE38\uAC8C (16,000\uC790, \uC57D 8,000\uD1A0\uD070)"]],onChange:d=>c({...m,length:d}),hint:b("\uAE38\uC218\uB85D \uC624\uB798\uB41C \uCC55\uD130\uC758 \uC694\uC57D\uACFC \uC138\uBD80 \uC0AC\uD56D\uC774 \uB354 \uB9CE\uC774 \uB4E4\uC5B4\uAC00\uC9C0\uB9CC \uB2F5\uC7A5\uB9C8\uB2E4 \uADF8\uB9CC\uD07C \uC785\uB825\uC774 \uB298\uC5B4\uC694. \uAE30\uC5B5 \uC804\uCCB4 \uD55C\uB3C4(40,000\uC790) \uC548\uC5D0\uC11C \uB098\uB220 \uC368\uC694.")}),e(me,{label:"\uCE90\uB9AD\uD130\uAC00 \uC9C0\uB09C \uC77C\uC744 \uBA3C\uC800 \uAEBC\uB0B4\uB294 \uC815\uB3C4",value:m.style,options:[["quiet","\uC740\uC740\uD558\uAC8C (\uAF2D \uD544\uC694\uD560 \uB54C\uB9CC \uC0B4\uC9DD)"],["natural","\uC790\uC5F0\uC2A4\uB7FD\uAC8C (\uC0C1\uD669\uC5D0 \uB9DE\uC73C\uBA74 \uBA3C\uC800 \uAEBC\uB0C4)"],["active","\uC801\uADF9\uC801\uC73C\uB85C (\uC9C0\uB09C \uC57D\uC18D \xB7 \uD588\uB358 \uB9D0\uC744 \uC790\uC8FC \uB04C\uC5B4\uC634)"]],onChange:d=>c({...m,style:d}),hint:"\uC5B4\uB290 \uCABD\uC774\uB4E0 \uC9C0\uB09C \uC77C\uC744 \uC904\uC904\uC774 \uC124\uBA85\uD558\uC9C0\uB294 \uC54A\uAC8C \uD574\uC694."}),e(me,{label:"\uB300\uC0AC \uD655\uC778 \uBC29\uC2DD (\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12)",value:m.attribution,options:Rs,onChange:d=>c({...m,attribution:d}),hint:ul}),e("button",{class:"btn small primary",onClick:f,children:"\uC800\uC7A5"}),!s.enabled&&e("p",{class:"field-hint",children:b("\uC774 \uBC29\uC740 \uC544\uC9C1 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. '\uC774 \uBC29'\uC758 \uAE30\uC5B5 \uC4F0\uAE30\uB97C \uCF1C\uBA74 \uC815\uB9AC\uB97C \uC2DC\uC791\uD574\uC694.")})]})}function nd({s:t,conns:n,onStatus:a,info:s}){let{act:i,chatId:o,convo:r,story:l}=J(),m=()=>({write:["ko","en","zh"].includes(t.writeLanguage)?String(t.writeLanguage):"auto",memory:String(t.memoryLanguage??"auto"),trConn:String(t.translateConnection??""),autoTr:t.autoTranslate!==!1,trQuotes:!!t.translateQuotes}),[c,f]=w(m);Q(()=>f(m()),[JSON.stringify(t)]);let[d,u]=w(()=>(s.speechMarks??[]).flatMap(h=>Object.entries(h.marks??{}).map(([k,x])=>({from:h.from,mark:k,lang:x})))),p=()=>{let h=new Map;for(let k of d){let x=Math.max(1,Math.floor(Number(k.from)||1));h.set(x,{...h.get(x)??{},[k.mark]:k.lang})}i(()=>$.post(N(o,"/speech-marks"),{rules:[...h].map(([k,x])=>({from:k,marks:x}))}),h.size?"\uD398\uB974\uC18C\uB098 \uB9D0 \uD45C\uC2DC\uB97C \uC800\uC7A5\uD588\uC5B4\uC694. \uC800\uC7A5\uB41C \uB300\uC0AC\uB3C4 \uB2E4\uC74C \uC815\uB9AC \uB54C \uC5B8\uC5B4\uB97C \uBD99\uC5EC\uC694.":"\uD398\uB974\uC18C\uB098 \uB9D0 \uD45C\uC2DC\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["info"])},g=s.translationPrep;return e(ee,{title:"\uAE30\uC5B5 \uC5B8\uC5B4",open:!1,hint:b("\uC815\uB9AC\uD560 \uC5B8\uC5B4\uB294 \uAE30\uC5B5 \uC11C\uC7AC\uC5D0 \uC800\uC7A5\uB418\uB294 \uC5B8\uC5B4, \uB123\uC744 \uC5B8\uC5B4\uB294 \uB2F5\uC7A5\uC744 \uB9CC\uB4E4 \uB54C \uC9C0\uC2DC\uBB38\uC5D0 \uB123\uB294 \uC5B8\uC5B4\uC608\uC694. \uB123\uC744 \uC5B8\uC5B4\uB9CC \uBC14\uAFB8\uBA74 \uC800\uC7A5\uB41C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB450\uACE0 \uB123\uC744 \uB54C\uB9CC \uBC88\uC5ED\uD574\uC11C \uB2E4\uC2DC \uC815\uB9AC\uD560 \uD544\uC694\uAC00 \uC5C6\uC5B4\uC694."),children:[s.chatLang&&e("p",{class:"field-hint",children:[b("\uC774 \uBC29\uC740 "),{en:"\uC601\uC5B4",zh:"\uC911\uAD6D\uC5B4"}[s.chatLang]??"\uD55C\uAD6D\uC5B4",b("\uB85C \uC9C4\uD589\uB418\uB294 \uAC83 \uAC19\uC544\uC694(\uCD5C\uADFC \uBA54\uC2DC\uC9C0 \uAE30\uC900).")]}),g&&g.total>0&&e("p",{class:"field-hint",children:g.working?b`이 방 기억을 옮기는 중이에요 (${g.total-g.left}/${g.total}줄).`:g.error?`\uBC88\uC5ED\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB0A8\uC740 ${g.left}\uC904\uC740 \uC6D0\uB798 \uC5B8\uC5B4\uB85C \uB4E4\uC5B4\uAC00\uC694. (${g.error})`:g.left?`\uAE30\uC5B5 ${g.total}\uC904 \uC911 ${g.left}\uC904\uC774 \uC544\uC9C1 \uBC88\uC5ED\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694.`:b`이 방 기억은 넣을 준비가 끝났어요 (${g.total}줄).`}),e(me,{label:"\uAE30\uC5B5\uC744 \uC815\uB9AC\uD560 \uC5B8\uC5B4 (\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12)",value:c.write,options:[["auto",b("\uCC44\uD305 \uC5B8\uC5B4\uB85C (\uAE30\uBCF8)")],["ko","\uD55C\uAD6D\uC5B4\uB85C"],["en","\uC601\uC5B4\uB85C"],["zh","\uC911\uAD6D\uC5B4\uB85C (\uAC04\uCCB4)"]],onChange:h=>f({...c,write:h}),hint:"\uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAE30\uC5B5\uBD80\uD130 \uADF8 \uC5B8\uC5B4\uB85C \uC800\uC7A5\uD574\uC694. \uC774\uBBF8 \uC815\uB9AC\uB41C \uAE30\uC5B5\uC740 \uB123\uC744 \uB54C \uBC88\uC5ED\uD574\uC694. \uB300\uC0AC \uC778\uC6A9\uACFC \uC774\uB984\uC740 \uB298 \uC6D0\uBB38 \uADF8\uB300\uB85C\uC608\uC694."}),e(me,{label:b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5B8\uC5B4"),value:s.roomWriteLanguage??"follow",options:[["follow","\uBAA8\uB4E0 \uBC29 \uC124\uC815 \uB530\uB984"],["chat",b("\uCC44\uD305 \uC5B8\uC5B4\uB85C")],["ko","\uD55C\uAD6D\uC5B4\uB85C"],["en","\uC601\uC5B4\uB85C"],["zh","\uC911\uAD6D\uC5B4\uB85C (\uAC04\uCCB4)"]],onChange:h=>{i(()=>$.post(N(o,"/write-language"),{lang:h}),h==="follow"?b("\uC774 \uBC29\uC740 \uBAA8\uB4E0 \uBC29 \uC124\uC815\uC744 \uB530\uB77C\uC694."):b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5B8\uC5B4\uB97C \uC800\uC7A5\uD588\uC5B4\uC694. \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAE30\uC5B5\uBD80\uD130 \uB9DE\uCDB0\uC694."),["info"])},hint:l?"\uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694. \uC18C\uC124\uC740 \uCC98\uC74C\uC5D0 '\uAE00 \uC5B8\uC5B4\uB85C'\uB85C \uB9DE\uCDB0 \uB46C\uC694: \uC601\uC5B4 \uC18C\uC124\uC758 \uAE30\uC5B5\uC740 \uC601\uC5B4\uB85C \uC800\uC7A5\uB418\uACE0, \uC11C\uC7AC \uD654\uBA74\uC5D0\uB294 \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC774 \uAC19\uC774 \uBCF4\uC5EC\uC694. \uC77C\uBCF8\uC5B4 \uAE00\uC740 \uC544\uC9C1 \uC77C\uBCF8\uC5B4\uB85C \uC815\uB9AC\uD558\uC9C0 \uBABB\uD574\uC11C \uD55C\uAD6D\uC5B4\uB85C \uC815\uB9AC\uD574\uC694.":"\uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694."}),(!r&&!l||(s.speechMarks??[]).length>0)&&e("div",{class:"mem-sub-card",children:[e("b",{children:"\uD398\uB974\uC18C\uB098 \uB9D0 \uD45C\uC2DC"}),e("p",{class:"field-hint",children:b('\uB0B4 \uCE90\uB9AD\uD130\uAC00 \uD45C\uC2DC\uB9C8\uB2E4 \uB2E4\uB978 \uC5B8\uC5B4\uB85C \uB9D0\uD560 \uB54C \uC368\uC694. \uC608\uB97C \uB4E4\uC5B4 "\u2026"\uB294 \uC601\uC5B4, [\u2026]\uB294 \uC774\uD0C8\uB9AC\uC544\uC5B4\uB85C \uC815\uD574 \uB450\uBA74 \uAE30\uC5B5\uC5D0 "(\uC774\uD0C8\uB9AC\uC544\uC5B4\uB85C)"\uCC98\uB7FC \uBB34\uC2A8 \uC5B8\uC5B4\uB85C \uD55C \uB9D0\uC778\uC9C0 \uAC19\uC774 \uB0A8\uC544\uC694. \uB73B\uC744 \uBC14\uAFC0 \uB54C\uB294 \uC9C0\uC6B0\uC9C0 \uB9D0\uACE0 \uADF8\uB54C \uBA54\uC2DC\uC9C0 \uBC88\uD638\uB85C \uC2DC\uC791\uD558\uB294 \uC904\uC744 \uC0C8\uB85C \uB354\uD574\uC694.')}),d.map((h,k)=>e("div",{class:"mem-grid",children:[e(U,{label:b("\uC2DC\uC791 \uBA54\uC2DC\uC9C0"),value:String(h.from),onValue:x=>u(d.map((E,_)=>_===k?{...E,from:Number(x)||1}:E))}),e(me,{label:"\uD45C\uC2DC",value:h.mark,options:Yc,onChange:x=>u(d.map((E,_)=>_===k?{...E,mark:x}:E))}),e(me,{label:"\uC5B8\uC5B4",value:h.lang,options:Gc,onChange:x=>u(d.map((E,_)=>_===k?{...E,lang:x}:E))}),e("button",{class:"btn small ghost",onClick:()=>u(d.filter((x,E)=>E!==k)),children:"\uBE7C\uAE30"})]},k)),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>u([...d,{from:d.at(-1)?.from??1,mark:d.length?"[":'"',lang:d.at(-1)?.lang==="en"?"it":"en"}]),children:[e(j,{name:"plus"}),"\uC904 \uB354\uD558\uAE30"]}),e("button",{class:"btn small",onClick:p,children:"\uB9D0 \uD45C\uC2DC \uC800\uC7A5"})]})]}),e(me,{label:"\uAE30\uC5B5\uC744 \uB123\uC744 \uC5B8\uC5B4",value:c.memory,options:[["auto","\uC815\uB9AC\uD55C \uC5B8\uC5B4 \uADF8\uB300\uB85C (\uAE30\uBCF8, \uBC88\uC5ED \uC5C6\uC74C)"],["ko","\uD55C\uAD6D\uC5B4"],["en","\uC601\uC5B4 (\uBC88\uC5ED\uD574\uC11C \uB123\uC74C)"],["zh","\uC911\uAD6D\uC5B4 (\uAC04\uCCB4\uB85C \uBC88\uC5ED\uD574\uC11C \uB123\uC74C)"]],onChange:h=>f({...c,memory:h})}),e(me,{label:"\uBC88\uC5ED\uC5D0 \uC4F8 \uC5F0\uACB0",value:c.trConn,options:[["","\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0 \uADF8\uB300\uB85C"],...n.map(h=>[h.id,h.model?`${h.name} (${h.model})`:h.name])],onChange:h=>f({...c,trConn:h})}),e(mt,{label:"\uC601\uC5B4 \xB7 \uC911\uAD6D\uC5B4 \uAE30\uC5B5\uC744 \uD55C\uAD6D\uC5B4\uB85C \uC800\uC808\uB85C \uBC88\uC5ED",hint:"\uC774 \uD654\uBA74\uC5D0\uC11C \uBCFC \uB54C \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC744 \uB9CC\uB4E4\uC5B4\uC694. \uB044\uBA74 \uBC88\uC5ED \uC5C6\uB294 \uAC83\uC740 \uC6D0\uB798 \uC5B8\uC5B4\uB85C \uBCF4\uC5EC\uC694.",checked:c.autoTr,onChange:h=>f({...c,autoTr:h})}),e(mt,{label:"\uC601\uC5B4 \uB300\uC0AC\uB3C4 \uD55C\uAD6D\uC5B4\uB85C \uBCF4\uAE30",hint:"\uC774 \uD654\uBA74\uC5D0\uC11C \uC601\uC5B4 \uB300\uC0AC \uC544\uB798\uC5D0 \uBC88\uC5ED\uC744 \uAC19\uC774 \uBCF4\uC5EC \uC918\uC694. \uAE30\uC5B5 \uCE78\uC758 \uB300\uC0AC\uB294 \uB298 \uC6D0\uBB38 \uADF8\uB300\uB85C\uC608\uC694.",checked:c.trQuotes,onChange:h=>f({...c,trQuotes:h})}),e("button",{class:"btn small primary",onClick:()=>{i(async()=>{await $.post("/settings/language",{memoryLanguage:c.memory,writeLanguage:c.write,translateConnection:c.trConn,translateQuotes:c.trQuotes,autoTranslate:c.autoTr}),await a()},"\uAE30\uC5B5 \uC5B8\uC5B4\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.",["info"])},children:"\uC800\uC7A5"})]})}function ad({s:t,status:n,onStatus:a,info:s}){let{act:i,chatId:o}=J(),r=()=>t.embedding===null?"off":t.embedding?.model?"manual":"connection",[l,m]=w(r),[c,f]=w(String(t.embedding?.model??""));Q(()=>{m(r()),f(String(t.embedding?.model??""))},[JSON.stringify(t.embedding??null)]);let d=n?.embedding,u=()=>{i(async()=>{let p=await $.post("/settings/embedding",{mode:l,model:c});await a(),l!=="off"&&s.enabled&&await $.post(N(o,"/start"),{}).catch(()=>{}),ae(l==="off"?"\uB73B\uC73C\uB85C \uCC3E\uAE30\uB97C \uAED0\uC5B4\uC694.":`\uC784\uBCA0\uB529\uC744 \uC774\uC5C8\uC5B4\uC694: ${p.model} (${p.dimensions}\uCC28\uC6D0${(p.dimensions??0)>1024?", \uC0C9\uC778\uC5D0\uB294 \uC55E\uC758 1,024\uAC1C\uB9CC \uAC04\uC9C1\uD574\uC694":""}). \uC784\uBCA0\uB529\uC774 \uC5C6\uB294 \uC870\uAC01\uC740 \uC544\uB798 '\uC784\uBCA0\uB529\uD558\uAE30'\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694.`)},void 0,["info"])};return e(ee,{title:"\uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)",hint:"\uB9D0\uC744 \uBC14\uAFD4 \uBB3C\uC5B4\uB3C4 \uBE44\uC2B7\uD55C \uC9C0\uB09C \uC7A5\uBA74\uC744 \uCC3E\uC544\uC694. \uD55C\uAD6D\uC5B4\uB77C\uBA74 Qwen3-Embedding \uC774\uB098 bge-m3 \uAC19\uC740 \uB2E4\uAD6D\uC5B4 \uC784\uBCA0\uB529 \uBAA8\uB378\uC774 \uC88B\uC544\uC694.",children:[e(me,{label:"\uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uC5B4\uB514\uC11C \uAC00\uC838\uC62C\uAE4C\uC694",value:l,options:[["connection","\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC758 \uC784\uBCA0\uB529 \uC124\uC815 \uADF8\uB300\uB85C (\uCD94\uCC9C)"],["manual","\uC5EC\uAE30\uC11C \uC9C1\uC811 \uC801\uAE30"],["off","\uB044\uAE30"]],onChange:m,hint:"'\uADF8\uB300\uB85C'\uB294 \uC704 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0' \uACC4\uC815\uC758 \uB73B \uCC3E\uAE30 \uC784\uBCA0\uB529(\uC5F0\uACB0 \uD654\uBA74\uC758 \uACC4\uC815 \uACE0\uCE58\uAE30\uC5D0\uC11C \uC815\uD568)\uC744 \uC368\uC694. '\uC9C1\uC811 \uC801\uAE30'\uB294 \uBAA8\uB378 \uC774\uB984\uB9CC \uBC14\uAFB8\uACE0, \uADF8 \uACC4\uC815\uC5D0 \uC784\uBCA0\uB529 \uC5F0\uACB0\uC774 \uC788\uC73C\uBA74 \uADF8 \uC8FC\uC18C\uC640 \uD0A4\uB85C \uBD88\uB7EC\uC694."}),l==="manual"&&e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uC9C1\uC811 \uC801\uC744 \uC784\uBCA0\uB529 \uBAA8\uB378"}),e("input",{class:"input",list:"mem-embed-models",value:c,placeholder:"\uC608: qwen/qwen3-embedding-8b",spellcheck:!1,onInput:p=>f(p.target.value)}),e("datalist",{id:"mem-embed-models",children:[e("option",{value:"qwen/qwen3-embedding-8b"}),e("option",{value:"Qwen/Qwen3-Embedding-8B"}),e("option",{value:"BAAI/bge-m3"}),e("option",{value:"Qwen/Qwen3-Embedding-0.6B"})]})]}),e("p",{class:"field-hint",children:["\uC9C0\uAE08: ",d?.model?`${d.model} (${d.label??""})`:d?.error?d.error:l==="off"?"\uAEBC\uC838 \uC788\uC5B4\uC694.":"\uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0 \uD654\uBA74\uC758 \uACC4\uC815\uC5D0 \uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uB123\uAC70\uB098 \uC5EC\uAE30\uC11C \uC9C1\uC811 \uC801\uC5B4 \uC8FC\uC138\uC694."]}),e("p",{class:"field-hint",children:"\uC22B\uC790\uAC00 1,024\uAC1C\uBCF4\uB2E4 \uB9CE\uC740 \uBAA8\uB378(Qwen3-Embedding-8B \uB294 4,096\uAC1C)\uC740 \uC870\uAC01\uB9C8\uB2E4 \uC55E\uC758 1,024\uAC1C\uB9CC \uAC04\uC9C1\uD574\uC694. \uC11C\uBC84 \uBA54\uBAA8\uB9AC\uB97C \uC544\uB07C\uB824\uB294 \uAC83\uC774\uC5D0\uC694. Qwen3-Embedding \uC740 \uC55E\uCABD \uC22B\uC790\uC5D0 \uB73B\uC744 \uBAA8\uC544 \uB450\uB294 \uBAA8\uB378\uC774\uB77C \uCC3E\uB294 \uD798\uC774 \uAC70\uC758 \uAC19\uC544\uC694."}),s.vectors&&e("p",{class:"field-hint",children:[b("\uC774 \uBC29: \uC7A5\uBA74 "),s.vectors.total,"\uAC1C \uC911 ",s.vectors.indexed,"\uAC1C \uC0C9\uC778",s.vectors.error?`, \uCD5C\uADFC \uC0C9\uC778 \uC2E4\uD328: ${s.vectors.error}`:""]}),e("button",{class:"btn small primary",disabled:l==="manual"&&!c.trim(),onClick:u,children:"\uC784\uBCA0\uB529 \uC800\uC7A5 \xB7 \uC5F0\uACB0 \uD655\uC778"}),e(ti,{full:!0}),e(ps,{bare:!0})]})}var Ns={home:"\uC0C1\uD0DC",timeline:"\uC2DC\uAC04\uC21C",lines:"\uC904\uAE30",scenes:"\uC7A5\uBA74\xB7\uCC55\uD130",quotes:"\uB300\uC0AC \uAC80\uC218",person:"\uC778\uBB3C\uBCC4",facts:"\uC778\uBB3C",notebook:"\uC218\uCCA9",world:"\uC0C1\uD0DC\xB7\uC7A5\uC18C\xB7\uBB3C\uAC74",props:"\uC18C\uD488",names:"\uC774\uB984 \uC815\uB9AC",ledger:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",promises:"\uC57D\uC18D",life:"\uCD5C\uADFC \uC0DD\uD65C",search:"\uAC80\uC0C9",curate:"AI \uC815\uB9AC",inject:"\uC8FC\uC785 \uD655\uC778",backup:"\uBC31\uC5C5",settings:"\uC124\uC815"},sd={world:"\uBB3C\uAC74\xB7\uD2B8\uB798\uCEE4"},od={world:"\uC7A5\uC18C"},id=["notebook"],ld=["notebook","world"],rd={home:"archive",story:"folder",people:"person",todo:"note",fix:"wand",backup:"download",settings:"settings"},Ps=[{key:"home",label:"\uD55C\uB208\uC5D0",tabs:["home","inject"]},{key:"story",label:"\uC774\uC57C\uAE30",tabs:["timeline","lines","scenes"]},{key:"people",label:"\uC0AC\uC2E4",tabs:["facts","world","props","notebook"]},{key:"todo",label:"\uD560 \uC77C",tabs:["ledger","promises","life"]},{key:"fix",label:"\uC190\uBCF4\uAE30",tabs:["quotes","names","curate"]},{key:"backup",label:"\uBC31\uC5C5",tabs:["backup"]},{key:"settings",label:"\uC124\uC815",tabs:["settings"]}],cd=[...Ps.flatMap(t=>t.tabs),"search"],vl=t=>Ps.find(n=>n.tabs.includes(t))??null,yl=["scenes","facts","ledger","promises","timeline","lines","person","search"];var kl="lite-memory-tab";function dd(){try{let t=localStorage.getItem(kl);return t==="person"?"facts":t&&t!=="search"&&cd.includes(t)?t:"home"}catch{return"home"}}function Os({chatId:t,roomName:n,clock:a="text",story:s=!1,startTab:i,onClose:o,host:r}){ls(s),Q(()=>()=>ls(!1),[]);let[l,m]=w(()=>i??dd()),[c,f]=w(null),[d,u]=w(null),p=Ie(l);p.current=l;let[g,h]=w(null),[k,x]=w(null),[E,_]=w(null),[v,y]=w(null),[I,M]=w(null),[S,F]=w(null),[K,C]=w(null),[H,de]=w(null),[_e,se]=w(!1),[ne,q]=w(null),[Z,P]=w(!1),[re,V]=w([]),Ce=Ie(!1),R=Ie({}),oe=Ie(!1),ve=Ie(null),B=Ie({}),W=Ie(t);W.current=t;let he=Ie("home"),O=L=>{let $e=vl(L);if($e){B.current[$e.key]=L;try{localStorage.setItem(kl,L)}catch{}}},G=L=>{m(L),f(null),O(L)};Q(()=>{i&&O(i)},[]);let ue=L=>a==="real"?Lo(L,No()):L,Je=async()=>{let L=ue(await $.get(N(t)));return W.current!==t?null:(h(L),x(null),L)},we=async()=>{oe.current=!1;let L=await $.get(N(t,"/scenes"));W.current===t&&_(L)},Ve=async L=>{let $e=await $.get(N(t,"/threads"));W.current===t&&(y($e.threads??[]),R.current.threads=L)},et=async()=>{let L=await $.get(N(t,"/conflicts")).catch(()=>null);W.current===t&&M(L)},Ge=async()=>{let L=await $.get(N(t,"/world")).catch(()=>null);W.current===t&&F(L)},ge=async()=>{let L=await $.get(N(t,"/names")).catch(()=>null);W.current===t&&C(L)},ot=async()=>{let L=await $.get("/status").catch(()=>null);W.current===t&&de(L)},ct=async L=>{let $e=await $.get(N(t,"/translations")).catch(T=>({error:T instanceof Error?T.message:String(T)}));W.current===t&&(q($e),R.current.tr=L)},pt=async(L=["info","store","threads"])=>{let $e=[],T=null;L.includes("info")&&$e.push(Je().then(fe=>T=fe)),L.includes("store")&&$e.push(we()),L.includes("conflicts")&&$e.push(et()),L.includes("world")&&$e.push(Ge()),L.includes("names")&&$e.push(ge()),await Promise.all($e),L.includes("threads")&&await Ve(T?.threadsStamp??g?.threadsStamp)};Q(()=>{u(null),h(null),_(null),y(null),F(null),C(null),(async()=>{try{let L=await Je();ct(L?.translationStamp),ot(),ge(),await Promise.all([we(),Ve(L?.threadsStamp)])}catch(L){x(L instanceof Error?L.message:String(L))}})()},[t]),Q(()=>{!d||E&&!oe.current||we().catch(L=>{kt(L),u(null)})},[d]),Q(()=>{g&&(oe.current&&yl.includes(l)&&(oe.current=!1,we()),(l==="facts"||l==="home")&&et(),(l==="home"||l==="person"||l==="notebook"||l==="world"||l==="search")&&Ge(),(l==="person"||l==="names"||l==="home")&&ge(),(l==="settings"||l==="home"||l==="inject")&&ot())},[l,g===null]),Q(()=>{for(let L of ve.current?.querySelectorAll('[role="tablist"]')??[])L.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"})},[l]),Q(()=>{if(!g)return;let L=Ke(g),$e=L||g.translationPrep?.working||g.displayTranslating,T=window.setTimeout(async()=>{if(Ce.current||document.visibilityState!=="visible"){h({...g});return}try{let fe=ue(await $.get(N(t)));if(W.current!==t)return;let Ee=`${fe.scenes?.count}:${fe.scenes?.coveredThrough}:${fe.scenes?.chapters}:${fe.scenes?.facts}`,nt=L&&!Ke(fe);if((nt||Ke(fe)&&Ee!==R.current.scenes)&&(nt||yl.includes(l)?we():oe.current=!0),R.current.scenes=Ee,(nt||fe.threadsStamp!==R.current.threads)&&Ve(fe.threadsStamp),((ne?.missing??0)>0||fe.translationStamp!=null&&fe.translationStamp!==R.current.tr)&&ct(fe.translationStamp),nt){l==="home"&&Ge(),(l==="facts"||l==="home")&&et(),ge();let gt=fe.job?.state==="error"||fe.sceneJob?.state==="error",wt=yt=>g[yt]?.state==="running"&&(fe[yt]?.state??"idle")==="idle",vt=["job","sceneJob"].some(yt=>wt(yt)&&!fe[yt]?.finishedAt),Ct=["job","sceneJob"].some(yt=>wt(yt)&&!!fe[yt]?.finishedAt);vt?ae("\uC11C\uBC84\uAC00 \uB2E4\uC2DC \uCF1C\uC838\uC11C \uC815\uB9AC\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uC815\uB9AC\uD55C \uB370\uAE4C\uC9C0\uB294 \uADF8\uB300\uB85C \uC788\uACE0, \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB204\uB974\uBA74 \uC774\uC5B4 \uAC00\uC694.","error"):Ct&&!gt?ae("\uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uC815\uB9AC\uD55C \uB370\uAE4C\uC9C0\uB294 \uADF8\uB300\uB85C \uC788\uACE0, '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB204\uB974\uBA74 \uC774\uC5B4 \uAC00\uC694.","info"):ae(gt?"\uC815\uB9AC\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uC704\uC5D0 \uB72C \uC624\uB958\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.":"\uC815\uB9AC\uAC00 \uB05D\uB0AC\uC5B4\uC694.",gt?"error":"info")}h(fe)}catch{h({...g})}},$e?3e3:1e4);return()=>window.clearTimeout(T)},[g,t,l]);let Ye=ne?.items??{},ze=a==="real",A=g?.rpTrim===!0,le=g?.features??[],Qe=L=>le.some($e=>$e.key===L&&$e.enabled===!0),ye=A||ya(g)&&!va.some(Qe)&&!(ze&&Qe("places")),D=g?ye:!0,Y=ka(H,g),pe=ze?ld:id,Se=ya(g)&&!le.some(L=>L.key==="notebook"),Te=L=>b(ze?sd[L]??Ns[L]:D?od[L]??Ns[L]:Ns[L]),Re=L=>!(ze&&L==="quotes")&&!(D&&pe.includes(L))&&!(L==="notebook"&&Se)&&!(L==="props"&&(ze||s));Q(()=>{ye&&pe.includes(l)||Se&&l==="notebook"?G("facts"):ze&&l==="quotes"?G("names"):l==="props"&&(ze||s)&&G("facts")},[ye,Se,l,pe,ze,s]);let De=lt(()=>({chatId:t,clock:a,convo:ze,story:s,trim:A,lean:ye,info:g,store:E,threads:v,busy:Z,async act(L,$e,T=["info","store","threads"]){P(!0),Ce.current=!0;try{return await L(),$e&&ae($e),T.length&&await pt(T),!0}catch(fe){return kt(fe),pt(T.length?T:["info"]).catch(()=>{}),!1}finally{P(!1),Ce.current=!1}},reload:pt,staleStore(){oe.current=!0},jump(L){let $e=L.tab==="person"?"facts":L.tab;u(null),m($e),f(L),O($e)},openScene(L){if(p.current!=="scenes")return u(L);m("scenes"),f({tab:"scenes",scene:L}),O("scenes")},ko(L){let $e=Ye[String(L??"").trim()];return $e&&$e!==L?$e:null},log(L,$e){V(T=>[{at:new Date,text:L,undo:$e??null},...T].slice(0,8))},actions:re}),[t,a,ze,s,A,ye,g,E,v,Z,ne,re]),je=Ke(g),tt=g?.job?.error||g?.sceneJob?.error,xt=g?.sceneJob?.state==="running"?g.sceneJob:g?.job,ce=g?e("div",{class:"mem-foot",children:je?e(z,{children:[e("span",{class:"field-hint mem-foot-text",children:["\uC815\uB9AC\uD558\uB294 \uC911",xt?.stage?`: ${b(xt.stage)}`:"",xt?.total?` ${xt.done??0}/${xt.total}`:"",e("span",{class:"typing mem-typing","aria-hidden":"true",children:[e("span",{}),e("span",{}),e("span",{})]})]}),e("button",{class:"btn small",disabled:Z,onClick:()=>{De.act(()=>$.post(N(t,"/stop")),"\uBA48\uCD94\uB294 \uC911\uC774\uC5D0\uC694.",["info"])},children:[e(j,{name:"stop"}),"\uBA48\uCD94\uAE30"]})]}):e(z,{children:[e("span",{class:"field-hint mem-foot-text",children:g.scenes?.coveredThrough?b`장면은 메시지 ${g.scenes.coveredThrough}번까지 정리했어요`:g.enabled?"\uC544\uC9C1 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694":b("\uC774 \uBC29\uC740 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694")}),e("button",{class:"btn primary small",disabled:Z||!g.enabled,onClick:()=>{De.act(()=>$.post(N(t,"/start"),{fresh:!1}),"\uC815\uB9AC\uB97C \uC2DC\uC791\uD588\uC5B4\uC694.",["info"])},children:[e(j,{name:"repeat"}),"\uC774\uC5B4\uC11C \uC815\uB9AC"]})]})}):void 0,it=A&&S?{...S,characterState:!1,keepsakes:!1,notebook:!1,cards:[],notes:{},keepList:[],trackers:void 0}:S,Zt=A&&K?.address?{...K,address:{...K.address,addressBook:!1,entries:[],blocked:[],suggestions:(K.address.suggestions??[]).filter(L=>L.kind==="alias"),applied:(K.address.applied??[]).filter(L=>L.kind==="alias")}}:K,gn=(K?.duplicates?.length??0)+(K?.suggestions?.length??0),en=!ze&&g?.speakerGaps?.pair?g.speakerGaps.open+g.speakerGaps.asked:0,jt=L=>L==="quotes"?en:L==="names"?gn:0,tn=(en>0?1:0)+(gn>0?1:0),En=L=>{let $e=L.tabs.find(Re)??L.tabs[0];G(L.key==="home"?$e:B.current[L.key]??$e)},_a=()=>{if(l==="search")return G(he.current);he.current=l,G("search")},Fe=vl(l),Ne;if(!g)Ne=k?e("p",{class:"mem-note warn",children:["\uAE30\uC5B5 \uC11C\uC7AC\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. ",k]}):e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});else{let L=c;l==="home"?Ne=e(si,{status:H,world:it,conflicts:I,dupes:gn,onBackup:()=>G("backup")}):l==="timeline"?Ne=e(di,{}):l==="lines"?Ne=e(mi,{focus:L&&"line"in L?L.line:null}):l==="quotes"?Ne=e(Oi,{},t):l==="scenes"?Ne=e(ii,{focus:L?.tab==="scenes"&&"scene"in L||L?.tab==="scenes"&&("chapter"in L||"arc"in L)?L:null}):l==="search"?Ne=e(hi,{world:it}):l==="notebook"?Ne=Re("notebook")?e(wi,{world:S}):e(Mn,{focus:null,conflicts:I}):l==="world"?Ne=Re("world")?e(Ci,{world:it}):e(Mn,{focus:null,conflicts:I}):l==="props"?Ne=Re("props")?e(nl,{},t):e(Mn,{focus:null,conflicts:I}):l==="names"?Ne=e(fi,{names:Zt}):l==="curate"?Ne=e(Ri,{},t):l==="inject"?Ne=e(Ei,{status:H}):l==="facts"||l==="person"?Ne=e(Mn,{focus:L&&"fact"in L?L.fact:null,conflicts:I}):l==="ledger"?Ne=e(al,{focus:L&&"thread"in L&&L.tab==="ledger"?L.thread:null}):l==="promises"?Ne=e(sl,{focus:L&&"thread"in L&&L.tab==="promises"?L.thread:null}):l==="life"?Ne=e(rl,{}):l==="backup"?Ne=e(pl,{}):Ne=e(hl,{status:H,onStatus:ot})}let Sa=ne&&((ne.missing??0)>0||ne.error)?e("div",{class:"mem-note",children:[e("span",{children:[ne.error?`\uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC744 \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694. ${ne.error}`:ne.working?"\uD55C\uAD6D\uC5B4\uB85C \uBC88\uC5ED\uD558\uB294 \uC911\uC774\uC5D0\uC694.":ne.auto!==!1?"\uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694.":"\uC800\uC808\uB85C \uBC88\uC5ED\uD558\uAE30\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC11C \uC77C\uBD80\uAC00 \uC6D0\uB798 \uC5B8\uC5B4\uB85C \uBCF4\uC5EC\uC694.",ne.missing?` \uB0A8\uC740 \uAC83: ${ne.missing}\uAC1C.`:""]}),e("button",{class:"btn small",disabled:Z,onClick:()=>{De.act(async()=>{let L=await $.post(N(t,"/translations/retry"));ae(L.alreadyWorking?"\uC774\uBBF8 \uBC88\uC5ED\uD558\uB294 \uC911\uC774\uC5D0\uC694.":L.missing===0?"\uB0A8\uC740 \uBC88\uC5ED\uC774 \uC5C6\uC5B4\uC694.":"\uB0A8\uC740 \uAC83\uC744 \uBC88\uC5ED\uD558\uACE0 \uC788\uC5B4\uC694."),await ct(g?.translationStamp)},void 0,["info"])},children:ne.auto!==!1||ne.error?"\uB0A8\uC740 \uAC83 \uB2E4\uC2DC \uBC88\uC5ED":"\uC9C0\uAE08 \uBC88\uC5ED"})]}):null,$a=L=>(L.branch?`${L.name} \xB7 \uAC08\uB798${L.branch.name?` ${L.branch.name}`:""}`:L.name)||L.id,bn=je,zt=g?.enabled===!0,hn=()=>{De.act(()=>$.post(N(t,zt?"/disable":"/enable")),zt?b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694."):b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uCF30\uC5B4\uC694. \uCC98\uC74C \uCF30\uB2E4\uBA74 \uD55C\uB208\uC5D0\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."),["info"])};return e(ss.Provider,{value:De,children:[e("div",{class:`mm-shell${bn?" is-running":""}`,children:[e("aside",{class:"mm-side",children:[e("div",{class:"brand",children:[e("span",{class:"logo","aria-hidden":"true",children:[e("i",{class:"disc"}),e("i",{class:"sleeve"})]}),e("div",{children:["\uAE30\uC5B5 \uC11C\uC7AC",e("small",{children:"MEMORY MODULE"})]})]}),e("button",{class:"mm-close-mobile icon-btn","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC \uB2EB\uAE30",onClick:o,children:e(j,{name:"close"})}),e("div",{class:"nav-label",children:"YOUR MEMORIES"}),e("nav",{class:"mm-nav",role:"tablist","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC",ref:ve,children:Ps.map(L=>e("button",{role:"tab","aria-selected":Fe===L,"aria-description":L.key==="fix"&&tn>0?`\uC190\uBCFC \uD654\uBA74 ${tn}`:void 0,onClick:()=>En(L),children:[e(j,{name:rd[L.key]??"note"}),e("span",{children:L.label}),L.key==="fix"&&tn>0&&e("span",{class:"tab-count","aria-hidden":"true",children:tn})]},L.key))}),e("div",{class:"side-bottom",children:[e("label",{class:"room-switch",children:[e("span",{children:zt?"\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5 \uC0AC\uC6A9 \uC911":"\uC774 \uBC29\uC5D0\uC11C \uC0AC\uC6A9 \uC548 \uD568"}),e("button",{class:"switch",role:"switch","aria-checked":zt,"aria-label":"\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5 \uC0AC\uC6A9",disabled:!g||Z,onClick:hn})]}),e("button",{class:"side-refresh",disabled:Z,onClick:()=>{De.act(async()=>{},"\uC11C\uBC84\uC5D0\uC11C \uC0C8\uB85C \uC77D\uC5C8\uC5B4\uC694.",["info","store","threads"])},children:[e(j,{name:"refresh"}),"\uC11C\uBC84\uC5D0\uC11C \uC0C8\uB85C\uACE0\uCE68"]}),e("small",{children:["\uAE30\uC5B5 \uC11C\uC7AC \xB7 \uB77C\uC774\uD2B8\uD310 v",r.version]})]})]}),e("div",{class:"mm-work",children:[e("header",{class:"mm-top",children:[e("select",{class:"mm-room","aria-label":"\uCC44\uD305\uBC29",value:t,onChange:L=>r.onRoom(L.currentTarget.value),children:[!r.rooms.some(L=>L.id===t)&&e("option",{value:t,children:n||t}),r.rooms.map(L=>e("option",{value:L.id,children:[$a(L),L.enabled?" \u25CF":""]},L.id))]}),e("button",{class:"icon-btn round mem-search-btn","aria-label":"\uAC80\uC0C9","aria-pressed":l==="search",onClick:_a,children:e(j,{name:"search"})}),e("button",{class:"icon-btn round","aria-label":"\uD654\uBA74 \uBC1D\uAE30 \uBC14\uAFB8\uAE30",onClick:r.onTheme,children:e(j,{name:r.theme==="dark"?"sun":"moon"})}),e("button",{class:"icon-btn round mm-close","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC \uB2EB\uAE30",title:"\uB2EB\uAE30",onClick:o,children:e(j,{name:"close"})})]}),Fe&&Fe.tabs.filter(Re).length>1&&e("div",{class:"mem-subtabs",role:"tablist","aria-label":`${Fe.label}\uC758 \uD654\uBA74`,children:[Fe.tabs.filter(Re).map(L=>e("button",{role:"tab","aria-selected":l===L,"aria-description":jt(L)>0?`\uC190\uBCFC \uAC83 ${jt(L).toLocaleString("ko-KR")}`:void 0,onClick:()=>G(L),children:[Te(L),jt(L)>0&&e("span",{class:"tab-count","aria-hidden":"true",children:jt(L).toLocaleString("ko-KR")})]},L)),Fe.key==="people"&&Y&&e("button",{class:"mm-plus","aria-label":"\uC6D0\uC791 \uAE30\uB2A5 \uB354\uD558\uAE30",title:"\uC6D0\uC791 \uAE30\uB2A5 \uB354\uD558\uAE30","aria-pressed":Y.on,onClick:()=>se(!0),children:e(j,{name:"plus"})})]}),e("main",{class:"mm-content",children:e("div",{class:"mm-page",children:[e("div",{class:"eyebrow",children:["MEMORY MODULE \xB7 ",(Fe?.label??"\uAC80\uC0C9").toUpperCase()]}),l==="home"&&e(z,{children:[e(Hi,{server:g?.version,screen:r.version}),e(Vi,{on:!!r.twin})]}),g&&!g.enabled&&l!=="settings"&&l!=="backup"&&l!=="home"&&e("div",{class:"mem-note",children:[e("span",{children:b("\uC774 \uBC29\uC740 \uC544\uC9C1 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uCF1C\uBA74 \uB2F5\uC7A5\uB9C8\uB2E4 \uC7A5\uBA74\uACFC \uC7A5\uBD80\uB97C \uC800\uC808\uB85C \uC815\uB9AC\uD574\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uB044\uB354\uB77C\uB3C4 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.")}),e("button",{class:"btn small primary",disabled:Z,onClick:()=>{De.act(()=>$.post(N(t,"/enable")),b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uCF30\uC5B4\uC694. \uCC98\uC74C \uCF30\uB2E4\uBA74 \uD55C\uB208\uC5D0\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."),["info"])},children:"\uAE30\uC5B5 \uC4F0\uAE30 \uCF1C\uAE30"})]}),tt&&l!=="home"&&e("p",{class:"mem-note warn",role:"alert",children:["\uAE30\uC5B5 \uC815\uB9AC\uB97C \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694. ",tt]}),Sa,Ne]})}),(l==="scenes"||je&&l!=="home")&&ce&&e("div",{class:"mm-foot",children:ce})]}),e("aside",{class:"mm-rail","aria-label":"\uC774 \uBC29\uC758 \uAE30\uC5B5",children:[e("div",{class:"rail-title",children:"\uC774 \uBC29\uC758 \uAE30\uC5B5"}),[["scenes",g?.scenes?.count,"\uC7A5\uBA74",g?.scenes?.coveredThrough?b`메시지 ${g.scenes.coveredThrough}번까지`:null],["facts",g?.scenes?.facts,"\uC54C\uAC8C \uB41C \uAC83",null],["ledger",g?.threadStats?.open,"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",null]].map(([L,$e,T,fe])=>{let Ee=($e??0).toLocaleString("ko-KR");return e("button",{class:"rail-stat",disabled:!g,onClick:()=>De.jump({tab:L}),children:[e("b",{class:Ee.length>3?"long":void 0,children:Ee}),e("small",{children:[T,fe&&e("span",{children:fe})]})]},L)}),e("div",{class:"rail-divider"}),e("div",{class:"rail-note",children:[e(j,{name:"sparkle"}),e("b",{children:"\uAE30\uC5B5\uC740 \uC11C\uBC84\uC5D0 \uC788\uC5B4\uC694"}),e("p",{children:"\uC5EC\uAE30\uC11C \uACE0\uCE5C \uB0B4\uC6A9\uC740 \uC11C\uBC84\uC758 \uAE30\uC5B5 \uBAA8\uB4C8\uC5D0 \uBC14\uB85C \uC800\uC7A5\uB418\uACE0, \uB2E4\uC74C \uB2F5\uC7A5\uBD80\uD130 \uC4F0\uC5EC\uC694."})]}),e("small",{class:"rail-footer",children:["\uAE30\uC5B5 \uC11C\uC7AC \xB7 \uB77C\uC774\uD2B8\uD310 v",r.version]})]})]}),d&&e(li,{id:d,onClose:()=>u(null)}),_e&&Y&&e(Ki,{full:Y,onClose:()=>se(!1),onChanged:ot})]})}function xl({picked:t,onClose:n,onShow:a}){let[s,i]=w("memory"),[o,r]=w(!1),l=e(ra,{label:"\uC815\uB9AC\uD560 \uAC83",value:s,options:[["memory","\uAE30\uC5B5 \uC815\uB9AC"],["prop","\uC18C\uD488 \uC815\uB9AC"]],onChange:i});return s==="memory"?o?e(Zo,{chatId:t.chatId,parts:t.parts.map(m=>({id:m.sourceId,text:m.text,plain:m.text})),onClose:n}):e(Me,{title:l,onClose:n,footer:e("div",{class:"mem-foot",children:[e("span",{class:"field-hint mem-foot-text",children:"\uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694"}),e("button",{class:"btn primary",onClick:()=>r(!0),children:"\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC"})]}),children:[e("p",{class:"mem-lead",children:"\uACE0\uB978 \uAE00\uC744 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC81C\uBAA9\uACFC \uB0B4\uC6A9\uC73C\uB85C \uC815\uB9AC\uD574 \uB0A8\uACA8\uC694. \uAD00\uB828\uB41C \uC774\uC57C\uAE30\uAC00 \uB098\uC624\uBA74 \uC6D0\uBB38\uACFC \uD568\uAED8 \uB2F5\uC7A5\uC5D0 \uCC38\uACE0\uD574\uC694."}),t.parts.map((m,c)=>e("blockquote",{class:"mem-quote-text",children:m.text},c))]}):t.parts.length!==1?e(Me,{title:l,onClose:n,children:e("p",{class:"mem-note",children:"\uC18C\uD488\uC740 \uBA54\uC2DC\uC9C0 \uD558\uB098\uC5D0\uC11C\uB9CC \uB0A8\uAE38 \uC218 \uC788\uC5B4\uC694. \uBA54\uC2DC\uC9C0 \uD558\uB098 \uC548\uC758 \uAE00\uC744 \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694."})}):e(Is,{title:l,chatId:t.chatId,messageId:t.parts[0].sourceId,onClose:n,onShow:()=>a("props")})}var wl=`<svg class="launch-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 11L4.75 11A2.05 2.05 0 0 0 8.85 11L10.35 11A2.05 2.05 0 0 0 14.45 11L15.95 11A2.05 2.05 0 0 0 20.05 11L21.55 11A2.05 2.05 0 0 0 25.65 11L27.15 11A2.05 2.05 0 0 0 31.25 11L32.75 11A2.05 2.05 0 0 0 36.85 11L38.35 11A2.05 2.05 0 0 0 42.45 11L43.95 11A2.05 2.05 0 0 0 48.05 11L49.55 11A2.05 2.05 0 0 0 53.65 11L55.15 11A2.05 2.05 0 0 0 59.25 11L60 11L60 11.57A2.05 2.05 0 0 0 60 15.68L60 16.82A2.05 2.05 0 0 0 60 20.93L60 22.07A2.05 2.05 0 0 0 60 26.18L60 27.32A2.05 2.05 0 0 0 60 31.43L60 32.58A2.05 2.05 0 0 0 60 36.67L60 37.83A2.05 2.05 0 0 0 60 41.92L60 43.08A2.05 2.05 0 0 0 60 47.17L60 48.33A2.05 2.05 0 0 0 60 52.42L60 53L59.25 53A2.05 2.05 0 0 0 55.15 53L53.65 53A2.05 2.05 0 0 0 49.55 53L48.05 53A2.05 2.05 0 0 0 43.95 53L42.45 53A2.05 2.05 0 0 0 38.35 53L36.85 53A2.05 2.05 0 0 0 32.75 53L31.25 53A2.05 2.05 0 0 0 27.15 53L25.65 53A2.05 2.05 0 0 0 21.55 53L20.05 53A2.05 2.05 0 0 0 15.95 53L14.45 53A2.05 2.05 0 0 0 10.35 53L8.85 53A2.05 2.05 0 0 0 4.75 53L4 53L4 52.42A2.05 2.05 0 0 0 4 48.33L4 47.17A2.05 2.05 0 0 0 4 43.08L4 41.92A2.05 2.05 0 0 0 4 37.83L4 36.67A2.05 2.05 0 0 0 4 32.58L4 31.43A2.05 2.05 0 0 0 4 27.32L4 26.18A2.05 2.05 0 0 0 4 22.07L4 20.93A2.05 2.05 0 0 0 4 16.82L4 15.68A2.05 2.05 0 0 0 4 11.57Z" fill="#f1eee7" stroke="#0000002e" stroke-width=".5"/><rect x="9" y="15.5" width="46" height="33" fill="none" stroke="#141414" stroke-width=".9"/><line x1="43.5" y1="16.5" x2="43.5" y2="47.5" stroke="#141414" stroke-width=".9" stroke-dasharray="1.6 1.6"/><text x="26.2" y="30.3" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="6" text-anchor="middle" fill="#141414" letter-spacing=".25">MEMORY</text><text x="26.2" y="38.6" font-family="ui-monospace,Menlo,monospace" font-size="3.4" text-anchor="middle" fill="#141414" letter-spacing=".2">ADMIT ONE</text><path d="M49.3 27.7C49.815999999999995 31.484 49.815999999999995 31.484 53.599999999999994 32C49.815999999999995 32.516 49.815999999999995 32.516 49.3 36.3C48.784 32.516 48.784 32.516 45 32C48.784 31.484 48.784 31.484 49.3 27.7Z" fill="#141414"/></svg>`,Cl=`
#memory-module-launcher{position:fixed;right:18px;bottom:122px;z-index:2147483647;width:64px;height:64px;padding:0;margin:0;border:0;border-radius:0;
  background:transparent;box-shadow:none;color:inherit;line-height:0;display:grid;place-items:center;cursor:grab;touch-action:none;
  user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;
  filter:drop-shadow(0 3px 6px #00000038);transition:transform .15s,filter .15s}
#memory-module-launcher:hover{background:transparent;transform:translateY(-2px) rotate(-3deg);filter:drop-shadow(0 6px 9px #00000050)}
#memory-module-launcher:active{background:transparent;transform:scale(.95)}
#memory-module-launcher.dragging{cursor:grabbing;transform:rotate(-5deg) scale(1.06);filter:drop-shadow(0 10px 14px #00000060);transition:none}
#memory-module-launcher:focus-visible{outline:3px solid #aaa7e5;outline-offset:3px}
#memory-module-launcher[data-theme=dark]{filter:drop-shadow(0 3px 7px #000000a0)}
#memory-module-launcher .launch-icon{width:100%;height:100%;display:block;pointer-events:none}
@media(max-width:720px){#memory-module-launcher{width:58px;height:58px}}
`;var js="memory-module-launch-pos",qs="memory-module-panel-geometry",$l="memory-module-theme",Ml="memory-module-lite-room";function wa(){try{return localStorage.getItem("marinara-active-chat-id")||""}catch{return""}}function Bs(){try{return localStorage.getItem(Ml)||""}catch{return""}}function Tl(t){try{localStorage.setItem(Ml,t)}catch{}}function El(){try{let t=localStorage.getItem($l);if(t==="light"||t==="dark")return t}catch{}return window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}function Al(t){try{localStorage.setItem($l,t)}catch{}}function zs(t,n){if(!n||t.dataset.exdHidden!==void 0)return;let a=t.offsetWidth||50,s=t.offsetHeight||50,i=Math.min(Math.max(n.x*innerWidth-a/2,6),innerWidth-a-6),o=Math.min(Math.max(n.y*innerHeight-s/2,6),innerHeight-s-6);t.style.left=`${Math.round(i)}px`,t.style.top=`${Math.round(o)}px`,t.style.right="auto",t.style.bottom="auto"}function md(t){let n=null;try{n=JSON.parse(localStorage.getItem(js)||"null")}catch{n=null}n&&!(n.x>=0&&n.x<=1&&n.y>=0&&n.y<=1)&&(n=null),zs(t,n);let a=null,s=!1;t.addEventListener("pointerdown",r=>{if(r.button!==0||!r.isTrusted)return;let l=t.getBoundingClientRect();a={id:r.pointerId,sx:r.clientX,sy:r.clientY,dx:r.clientX-l.left,dy:r.clientY-l.top},s=!1;try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{!a||r.pointerId!==a.id||!s&&Math.hypot(r.clientX-a.sx,r.clientY-a.sy)<6||(s||(s=!0,t.classList.add("dragging")),n={x:(r.clientX-a.dx+t.offsetWidth/2)/innerWidth,y:(r.clientY-a.dy+t.offsetHeight/2)/innerHeight},zs(t,n))});let i=r=>{if(!(!a||r.pointerId!==a.id)&&(a=null,t.classList.remove("dragging"),s))try{localStorage.setItem(js,JSON.stringify(n))}catch{}};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("click",r=>{s&&(s=!1,r.stopImmediatePropagation(),r.preventDefault())},!0);let o=()=>zs(t,n);return addEventListener("resize",o),t.addEventListener("dblclick",()=>{n=null;try{localStorage.removeItem(js)}catch{}for(let r of["left","top","right","bottom"])t.style.removeProperty(r)}),()=>removeEventListener("resize",o)}function Dl(t){if(!document.getElementById("memory-module-launcher-style")){let s=document.createElement("style");s.id="memory-module-launcher-style",s.textContent=Cl,(document.head||document.documentElement).append(s)}let n=document.createElement("button");n.type="button",n.id="memory-module-launcher",n.dataset.edition="lite",n.setAttribute("data-drawer-launcher",""),n.setAttribute("aria-label","\uAE30\uC5B5 \uC11C\uC7AC \uC5F4\uAE30"),n.setAttribute("aria-haspopup","dialog"),n.setAttribute("aria-expanded","false"),n.title="\uAE30\uC5B5 \uC11C\uC7AC (\uB04C\uC5B4\uC11C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4 \xB7 \uB450 \uBC88 \uB204\uB974\uBA74 \uC81C\uC790\uB9AC)",n.innerHTML=wl,n.addEventListener("click",t),(document.body||document.documentElement).append(n);let a=md(n);return{button:n,dispose:()=>{a(),n.remove()}}}function Hs(){for(let t of document.querySelectorAll("#memory-module-launcher"))if(t.dataset.edition!=="lite")return t;return null}function Ll(){let t=wa(),n=window.getSelection?.();if(!t||!n||n.isCollapsed||n.rangeCount!==1)return null;let a=n.getRangeAt(0),s=c=>c?.nodeType===1?c:c?.parentElement??null,i=s(a.startContainer)?.closest?.("[data-message-id]"),o=s(a.endContainer)?.closest?.("[data-message-id]");if(!i||!o)return null;let r=[];for(let c of document.querySelectorAll("[data-message-id]")){if(!c.dataset.messageId||!a.intersectsNode(c))continue;let f=a.cloneRange();f.selectNodeContents(c),c===i&&f.setStart(a.startContainer,a.startOffset),c===o&&f.setEnd(a.endContainer,a.endOffset);let d=f.toString().trim();d&&r.push({sourceId:c.dataset.messageId,text:d})}let l=a.getClientRects(),m=l[l.length-1];return!m||!r.length||r.length>30||r.reduce((c,f)=>c+f.text.length,0)>5e4?null:{picked:{chatId:t,parts:r},rect:m}}var _l=520,Sl=360,Vs=720;function Ks(t,n,a){if(!t||![t.x,t.y,t.w,t.h].every(Number.isFinite)||!(t.w>0)||!(t.h>0)||!Number.isFinite(n)||!Number.isFinite(a)||n<_l||a<Sl)return null;let s=Math.round(Math.min(n,Math.max(_l,t.w))),i=Math.round(Math.min(a,Math.max(Sl,t.h)));return{x:Math.round(Math.min(Math.max(0,t.x),n-s)),y:Math.round(Math.min(Math.max(0,t.y),a-i)),w:s,h:i}}function Il(){try{let t=JSON.parse(localStorage.getItem(qs)||"null");return t&&typeof t=="object"?{x:Number(t.x),y:Number(t.y),w:Number(t.w),h:Number(t.h)}:null}catch{return null}}function Rl(t){try{t?localStorage.setItem(qs,JSON.stringify(t)):localStorage.removeItem(qs)}catch{}}var Fl=`/* Art from the original \uAE30\uC5B5 \uC11C\uC7AC (tlsiddl/marinara-memory-module, MIT): record, label, paper grain, logo record and sleeve */
:host{
  --vinyl:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cg%20transform%3D%22translate(9%200)%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2239%22%20fill%3D%22%23111%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2214%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2217%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2220%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2223%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2226%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2229%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2232%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2235%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Cpolygon%20points%3D%2268.07%2C16.57%2069.91%2C17.63%2065.91%2C22.45%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2270.95%2C18.30%2073.11%2C19.83%2067.38%2C25.59%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2273.66%2C20.26%2076.07%2C22.35%2068.25%2C28.94%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2276.19%2C22.46%2078.75%2C25.15%2067.71%2C33.11%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2278.51%2C24.88%2081.13%2C28.21%2066.40%2C37.10%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2280.61%2C27.49%2083.19%2C31.50%2065.90%2C39.78%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2282.62%2C30.50%2084.80%2C34.74%2062.65%2C43.48%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2284.43%2C33.93%2086.01%2C37.87%2068.63%2C42.54%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2285.89%2C37.53%2086.94%2C41.09%2071.35%2C43.73%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2286.98%2C41.25%2087.58%2C44.38%2074.46%2C45.29%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.68%2C45.07%2087.93%2C47.71%2080.65%2C47.07%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.99%2C48.94%2087.99%2C51.06%2082.92%2C50.00%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2210%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%221.8%22%20fill%3D%22%23111%22%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%224%22%20y%3D%2210%22%20width%3D%2258%22%20height%3D%2280%22%20rx%3D%222%22%20fill%3D%22%23f2efe8%22%20stroke%3D%22%23111%22%20stroke-width%3D%222.4%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2024h28M12%2030h18%22%20stroke%3D%22%23111%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%2233%22%20y%3D%2278%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%229%22%20font-weight%3D%22700%22%20fill%3D%22%23111%22%3EMEMORY%3C%2Ftext%3E%3C%2Fsvg%3E");
  --vinyl-label:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2249%22%20fill%3D%22%23111%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2225.0%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2227.4%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2229.8%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2232.2%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2234.6%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2237.0%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2239.4%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2241.8%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2244.2%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M50%204.5A45.5%2045.5%200%200%201%2092.5%2034%22%20fill%3D%22none%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.85%22%2F%3E%3Cpath%20d%3D%22M50%2012A38%2038%200%200%201%2084%2032%22%20fill%3D%22none%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M50%2095.5A45.5%2045.5%200%200%201%207.5%2066%22%20fill%3D%22none%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.85%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2222%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2219.5%22%20fill%3D%22none%22%20stroke%3D%22%23111%22%20stroke-width%3D%22.5%22%20opacity%3D%22.35%22%2F%3E%3C%2Fsvg%3E");
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --logo-disc:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cg%20transform%3D%22translate(9%200)%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2239%22%20fill%3D%22%23111%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2214%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2217%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2220%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2223%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2226%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2229%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2232%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2235%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Cpolygon%20points%3D%2268.07%2C16.57%2069.91%2C17.63%2065.91%2C22.45%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2270.95%2C18.30%2073.11%2C19.83%2067.38%2C25.59%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2273.66%2C20.26%2076.07%2C22.35%2068.25%2C28.94%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2276.19%2C22.46%2078.75%2C25.15%2067.71%2C33.11%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2278.51%2C24.88%2081.13%2C28.21%2066.40%2C37.10%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2280.61%2C27.49%2083.19%2C31.50%2065.90%2C39.78%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2282.62%2C30.50%2084.80%2C34.74%2062.65%2C43.48%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2284.43%2C33.93%2086.01%2C37.87%2068.63%2C42.54%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2285.89%2C37.53%2086.94%2C41.09%2071.35%2C43.73%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2286.98%2C41.25%2087.58%2C44.38%2074.46%2C45.29%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.68%2C45.07%2087.93%2C47.71%2080.65%2C47.07%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.99%2C48.94%2087.99%2C51.06%2082.92%2C50.00%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2210%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%221.8%22%20fill%3D%22%23111%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");
  --logo-sleeve:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%224%22%20y%3D%2210%22%20width%3D%2258%22%20height%3D%2280%22%20rx%3D%222%22%20fill%3D%22%23f2efe8%22%20stroke%3D%22%23111%22%20stroke-width%3D%222.4%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2024h28M12%2030h18%22%20stroke%3D%22%23111%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%2233%22%20y%3D%2278%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%229%22%20font-weight%3D%22700%22%20fill%3D%22%23111%22%3EMEMORY%3C%2Ftext%3E%3C%2Fsvg%3E");
}
`;var Nl=`/* Inside the library's shadow root: resets, and the colour names the screens use, set to the original library's
   paper-ticket palette (ink on paper; at night, the same paper tickets laid on a black table). */
:host {
  --t-ink: #151515;
  --t-paper: #f4f1ea;
  --t-paper2: #ebe7dd;
  --t-muted: #6d685f;
  --t-line: #15151526;
  --t-hair: #15151514;
  --serif: "Nanum Myeongjo", "Noto Serif KR", "AppleMyungjo", "Batang", Georgia, serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --body-font: var(--font-y2k, "Pretendard", "Noto Sans KR", "Apple SD Gothic Neo", system-ui, sans-serif);

  --ui: 1;
  --bw: 1.5px;
  --pr: none;
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);

  --paper: var(--t-paper);
  --raised: #faf8f3;
  --sunk: #e9e5db;
  --field: #faf8f3;
  --ink: var(--t-ink);
  --ink-2: var(--t-muted);
  --ink-3: #77726a;
  --line: #15151544;
  --line-soft: var(--t-line);
  --line-input: #15151570;
  --danger: #a8443d;
  --warn: #e6d8bf;
  --leaf: #cfd6d2;
  --mark: #ece2b6;
  --fur: #000;
  --peach: #e6d8bf;
  --grass: #3f7d5c;
  --me: #3f5d4a;
  --font-meta: var(--mono);
  --pbc: var(--line);
  color-scheme: light;
}
:host([data-theme="dark"]) {
  --t-ink: #ece8df;
  --t-paper: #121212;
  --t-paper2: #0b0b0b;
  --t-muted: #a39d92;
  --t-line: #ece8df2b;
  --t-hair: #ece8df14;
  --raised: #1d1c1a;
  --sunk: #262422;
  --field: #1d1c1a;
  --ink-3: #8f897e;
  --line: #ece8df44;
  --line-input: #ece8df70;
  --danger: #e59487;
  --warn: #4a3e2c;
  --leaf: #2e3b35;
  --mark: #4a4430;
  --fur: #fff;
  --peach: #4a3e2c;
  --grass: #8fc0a2;
  --me: #9fc2a8;
  color-scheme: dark;
}
/* Paper tickets stay paper at night */
:host([data-theme="dark"])
  :is(.mem-panel, .mem-card, .mem-thread, .mem-stat, .mem-tile, .mem-restore, .mem-cal, .mem-chbar-row, .sheet, .mem-note, .mm-pick, .toast) {
  --t-ink: #151515;
  --t-paper: #ece8df;
  --t-paper2: #e2ddd2;
  --t-muted: #5f5a51;
  --t-line: #15151526;
  --paper: #ece8df;
  --raised: #f7f4ee;
  --sunk: #e2ddd2;
  --field: #f7f4ee;
  --ink: #151515;
  --ink-2: #5f5a51;
  --ink-3: #6d685f;
  --line: #15151544;
  --line-soft: #15151526;
  --line-input: #15151570;
  --danger: #a8443d;
  --warn: #e6d8bf;
  --leaf: #cfd6d2;
  --mark: #ece2b6;
  --fur: #000;
  --grass: #3f7d5c;
  --me: #3f5d4a;
  color: #151515;
  color-scheme: light;
}

#mm-root {
  font-family: var(--body-font);
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink);
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
  text-align: left;
  letter-spacing: normal;
  font-weight: 400;
}
:where(#mm-root) *,
:where(#mm-root) *::before,
:where(#mm-root) *::after {
  box-sizing: border-box;
}
:where(#mm-root) :is(button, input, textarea, select) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
}
:where(#mm-root) button {
  cursor: pointer;
}
:where(#mm-root) button:disabled {
  cursor: default;
}
:where(#mm-root) :focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}
:where(#mm-root) a {
  color: var(--ink);
}
:where(#mm-root) :is(h1, h2, h3, h4) {
  font-family: var(--serif);
  font-weight: 700;
  margin: 0;
}
:where(#mm-root) :is(b, strong) {
  font-weight: 700;
}
:where(#mm-root) p {
  margin: 0;
}
:where(#mm-root) ul,
:where(#mm-root) ol {
  margin: 0;
}
:where(#mm-root) code {
  font-family: var(--mono);
  font-size: 0.92em;
}
:where(#mm-root) ::selection {
  background: var(--mark);
  color: var(--ink);
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.typing {
  display: flex;
  gap: 4px;
  padding: 4px 2px;
}
.typing span {
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ink-2);
  animation: mm-typing 1.2s steps(1) infinite;
}
.typing span:nth-child(2) {
  animation-delay: 0.2s;
}
.typing span:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes mm-typing {
  0%,
  100% {
    opacity: 0.3;
  }
  30% {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  :where(#mm-root) *,
  :where(#mm-root) *::before,
  :where(#mm-root) *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;var Pl=`/* Sheets, buttons, fields and small controls (layout and shapes; colours and the paper look are in theme.css) */
.icon {
  width: 24px;
  height: 24px;
  flex: none;
  display: block;
}
.icon-btn {
  width: calc(40px * var(--ui));
  height: calc(40px * var(--ui));
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--ink);
}
.icon-btn:active {
  background: var(--sunk);
}
.icon-btn[disabled] {
  opacity: 0.35;
  pointer-events: none;
}
.section-label {
  margin: 6px 0 0;
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  font-weight: 700;
  color: var(--ink-2);
}
.tag {
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
  padding: 0 6px;
  background: var(--sunk);
  color: var(--ink-2);
}
.tag.ok {
  background: var(--leaf);
  color: var(--ink);
}
.tag.warn {
  background: var(--warn);
  color: var(--ink);
}
.btn {
  height: calc(40px * var(--ui));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 12px;
  background: var(--raised);
  color: var(--ink);
  border: 0;
  white-space: nowrap;
  text-decoration: none;
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.btn:active {
  background: var(--sunk);
}
.btn.primary {
  background-color: var(--ink);
  color: var(--paper);
  font-weight: 700;
  --pbc: var(--ink);
}
.btn.primary:active {
  background-color: var(--fur);
}
.btn.danger {
  color: var(--danger);
}
.btn.ghost {
  background: transparent;
  box-shadow: none;
  color: var(--ink-2);
}
.btn.small {
  height: calc(32px * var(--ui));
  padding: 0 10px;
  font-size: calc(13px * var(--ui));
}
.btn.block {
  width: 100%;
}
.btn[disabled] {
  opacity: 0.45;
  pointer-events: none;
}
.btn .icon {
  width: 20px;
  height: 20px;
}
.btn.small .icon {
  width: 16px;
  height: 16px;
}
.btn-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  font-weight: 700;
  color: var(--ink-2);
}
.field-hint {
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  color: var(--ink-2);
}
.input, .select, .textarea {
  display: block;
  width: 100%;
  border: 0;
  border-radius: 0;
  background: var(--raised);
  color: var(--ink);
  padding: 8px 10px;
  --pbc: var(--line-input);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
  -webkit-appearance: none;
  appearance: none;
}
.input, .select {
  height: calc(40px * var(--ui));
  line-height: calc(24px * var(--ui));
}
.textarea {
  line-height: calc(22px * var(--ui));
  resize: none;
}
.input:focus, .select:focus, .textarea:focus {
  outline: none;
  --pbc: var(--ink);
}
.input::placeholder, .textarea::placeholder {
  color: var(--ink-3);
}
.select {
  padding-right: 32px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' shape-rendering='crispEdges'%3E%3Cpath fill='%232b1d18' d='M7 8h2v2H7zm2 2h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 6px center;
  background-size: 20px 20px;
}
.toggle-row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: calc(40px * var(--ui));
}
.toggle-row .toggle-text {
  flex: 1;
  min-width: 0;
}
.toggle-row .toggle-hint {
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  color: var(--ink-2);
}
.switch {
  flex: none;
  width: 44px;
  height: 24px;
  border: 0;
  padding: 0;
  position: relative;
  background: var(--sunk);
  --pbc: var(--line-input);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.switch::after {
  content: "";
  position: absolute;
  left: 3px;
  top: 3px;
  width: 18px;
  height: 18px;
  background: var(--line-input);
}
.switch[aria-checked="true"] {
  background: var(--ink);
  --pbc: var(--ink);
}
.switch[aria-checked="true"]::after {
  left: 23px;
  background: var(--paper);
}
.segmented {
  display: flex;
  height: calc(32px * var(--ui));
  background: var(--sunk);
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.segmented button {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--ink-2);
  padding: 0 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  white-space: nowrap;
}
.segmented button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
  font-weight: 700;
}
.chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.chip {
  height: calc(28px * var(--ui));
  padding: 0 9px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--raised);
  color: var(--ink);
  border: 0;
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.chip[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
  font-weight: 700;
  --pbc: var(--ink);
}
.sheet-backdrop {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(43, 29, 24, 0.42);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  animation: fade-in 120ms ease-out;
}
.sheet {
  width: 100%;
  max-width: 640px;
  max-height: 88%;
  display: flex;
  flex-direction: column;
  background: var(--paper);
  padding-bottom: var(--safe-bottom);
  animation: sheet-up 160ms ease-out;
}
.sheet.full {
  height: 92%;
}
.sheet.is-cover {
  height: 100%;
  max-height: 100%;
  padding-top: var(--safe-top);
  animation: none;
}
.sheet.is-cover > .sheet-head {
  padding-top: 10px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--line);
}
.sheet.is-cover > .sheet-body {
  padding-top: 12px;
}
.sheet-head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 14px 6px 18px;
}
.sheet-title {
  flex: 1;
  min-width: 0;
  font-size: calc(18px * var(--ui));
  line-height: calc(26px * var(--ui));
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}
.sheet-head .icon-btn {
  width: calc(32px * var(--ui));
  height: calc(32px * var(--ui));
  background: var(--raised);
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.sheet-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sheet-body > * {
  flex-shrink: 0;
}
.sheet-foot {
  flex: none;
  display: flex;
  gap: 8px;
  padding: 10px 18px 12px;
  border-top: 2px solid var(--line);
  background: var(--paper);
}
.sheet-foot .btn {
  flex: 1;
}
@keyframes fade-in{
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes sheet-up{
  from {
    transform: translateY(24px);
    opacity: 0.6;
  }
}
.action-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.action-list button {
  width: 100%;
  min-height: calc(48px * var(--ui));
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 4px;
  border: 0;
  border-bottom: 2px solid var(--line-soft);
  background: none;
  color: var(--ink);
  text-align: left;
}
.action-list li:last-child button {
  border-bottom: 0;
}
.action-list .icon {
  color: var(--ink-2);
}
.action-list button.danger, .action-list button.danger .icon {
  color: var(--danger);
}
.action-list button:disabled {
  color: var(--ink-3);
}
.action-list button:disabled .icon {
  opacity: 0.5;
}
.toast-wrap {
  position: fixed;
  left: 0;
  right: 0;
  top: calc(var(--safe-top) + 58px);
  z-index: 60;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  pointer-events: none;
  padding: 0 18px;
}
.toast {
  max-width: 560px;
  padding: 8px 12px;
  background: var(--ink);
  color: var(--paper);
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
  clip-path: var(--pr);
}
.toast.error {
  background: var(--danger);
}
.toast.has-action {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 6px;
  pointer-events: auto;
}
.toast-act {
  flex: none;
  height: calc(28px * var(--ui));
  padding: 0 10px;
  border: 0;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  font-weight: 700;
  clip-path: var(--pr);
}
.loading {
  padding: 28px 0;
  text-align: center;
  color: var(--ink-3);
}
.segmented button[disabled] {
  opacity: 0.4;
}
.action-list .act-hint {
  margin-left: auto;
  padding-left: 8px;
  color: var(--ink-3);
  font-family: var(--font-meta);
  font-size: calc(12px * var(--ui));
}
.action-list .act-badge {
  margin-left: auto;
  min-width: 20px;
  padding: 0 6px;
  background: var(--me);
  color: var(--paper);
  font-size: calc(12px * var(--ui));
  line-height: calc(20px * var(--ui));
  text-align: center;
}
.icon-btn[aria-pressed="true"] {
  color: var(--peach);
}
button.tag {
  border: 0;
  font: inherit;
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
}
.inline-add {
  display: flex;
  gap: 6px;
  align-items: center;
}
.inline-add .input {
  flex: 1;
  min-width: 0;
}
.selbox {
  flex: none;
  width: 22px;
  height: 22px;
  background: var(--raised);
  --pbc: var(--line-input);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
  margin: 2px 2px 2px 4px;
}
.selbox.on {
  --pbc: var(--ink);
  background: var(--ink);
  box-shadow: 0 0 0 var(--bw) var(--pbc), inset 0 0 0 4px var(--raised);
}
.chip-n {
  font-family: var(--font-meta);
  font-size: calc(10px * var(--ui));
  color: var(--ink-3);
}
.chip[aria-pressed="true"] .chip-n {
  color: var(--line);
}
.ck-line {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 4px 0;
}
.ck-line small {
  display: block;
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  color: var(--ink-2);
}
.ck-box {
  width: 20px;
  height: 20px;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 2px;
  padding: 0;
  border: 0;
  background: var(--raised);
  color: var(--paper);
  --pbc: var(--line-input);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.ck-box.on {
  background: var(--ink);
  --pbc: var(--ink);
}
.sheet-backdrop.is-confirm {
  z-index: 55;
}`;var Ol=`/* The memory library screens (layout and shapes; colours and the paper-ticket look are in theme.css) */
.mem-sub {
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  font-weight: 400;
  color: var(--ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mem-tabs {
  position: sticky;
  top: -8px;
  z-index: 3;
  background: var(--paper);
  margin-top: -8px;
  padding-top: 8px;
}
.sheet.is-cover > .sheet-body > .mem-tabs {
  top: -12px;
  margin-top: -12px;
  padding-top: 12px;
}
.mem-tabs .stabs button {
  flex: 1 1 auto;
  padding: 6px 2px;
}
.mem-tabs .stabs .tab-count,
.mem-subtabs .tab-count {
  margin-left: 4px;
  font-family: var(--font-meta);
  font-size: calc(11px * var(--ui));
  font-weight: 400;
  color: var(--ink);
  opacity: 1;
}
.mem-tabs .stabs button[aria-selected="true"] .tab-count {
  color: var(--paper);
}
.sheet-head .mem-search-btn[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
  --pbc: var(--ink);
}
.mem-lead {
  margin: 0;
}
.mem-subtabs {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
  margin: 0 -18px;
  padding: 0 18px;
  border-bottom: 2px solid var(--line);
}
.mem-subtabs::-webkit-scrollbar {
  display: none;
}
.mem-subtabs button {
  flex: none;
  padding: 6px 9px 5px;
  border: 0;
  background: transparent;
  color: var(--ink-3);
  white-space: nowrap;
  font-size: calc(13px * var(--ui));
}
.mem-subtabs button[aria-selected="true"] {
  color: var(--ink);
  font-weight: 700;
  box-shadow: inset 0 -3px 0 0 var(--ink);
}
.mem-panel,
.mem-card,
.mem-thread,
.mem-sub-card,
.mem-stat,
.mem-restore,
.mem-tile {
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
  background: var(--raised);
}
.mem-panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  margin: 2px;
}
.mem-panel-h {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: calc(24px * var(--ui));
}
.mem-panel-h > b {
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-fold {
  display: block;
}
.mem-fold > * + * {
  margin-top: 8px;
}
.mem-fold > summary {
  list-style: none;
  cursor: pointer;
}
.mem-fold > summary::-webkit-details-marker {
  display: none;
}
.mem-fold > summary .icon {
  flex: none;
  width: 18px;
  height: 18px;
  margin-left: 4px;
}
.mem-fold[open] > summary .icon {
  transform: rotate(180deg);
}
.mem-count {
  margin-left: auto;
  padding: 0 6px;
  background: var(--sunk);
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
  line-height: calc(20px * var(--ui));
  white-space: nowrap;
}
.mem-panel-h .mem-count + .mem-tag,
.mem-panel-h .mem-count + .mem-badge {
  margin-left: 0;
}
.mem-panel-h > .mem-tag:last-child {
  margin-left: auto;
}
.mem-fold > summary > .mem-tag {
  margin-left: auto;
}
.mem-badge,
.mem-tag {
  flex: none;
  padding: 0 6px;
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
  white-space: nowrap;
}
.mem-badge {
  background: var(--ink);
  color: var(--paper);
  font-weight: 700;
}
.mem-tag {
  background: var(--sunk);
  color: var(--ink-2);
}
.mem-tag.warn {
  background: var(--warn);
  color: var(--ink);
}
.mem-tag.ok {
  background: var(--leaf);
  color: var(--ink);
}
.mem-tag.ink {
  background: var(--ink);
  color: var(--paper);
}
.mem-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 2px;
}
.mem-card {
  display: flex;
  align-items: stretch;
  gap: 10px;
  padding: 8px 4px 8px 10px;
}
.mem-card.is-live {
  --pbc: var(--ink);
}
.mem-date {
  width: 48px;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--ink);
  color: var(--paper);
  padding: 4px 0;
}
.mem-date b {
  font-size: calc(18px * var(--ui));
  line-height: calc(22px * var(--ui));
}
.mem-date span {
  font-size: calc(11px * var(--ui));
  line-height: calc(14px * var(--ui));
  max-width: 44px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mem-card-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 3px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
  text-align: left;
  font: inherit;
}
.mem-title {
  overflow-wrap: anywhere;
}
.mem-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  color: var(--ink-2);
}
.mem-sum {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.mem-sum.open {
  display: block;
}
.mem-now {
  font-size: calc(13px * var(--ui));
  line-height: calc(19px * var(--ui));
  color: var(--ink-2);
  overflow-wrap: anywhere;
}
.mem-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
}
.mem-more {
  width: 36px;
  height: 36px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
}
.mem-thread,
.mem-fact {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 4px 8px 10px;
}
.mem-fact {
  box-shadow: none;
  background: transparent;
  padding: 8px 0;
  border-top: 2px solid var(--line-soft);
}
.mem-panel > .mem-fact:first-of-type {
  border-top: 0;
}
.mem-thread.is-off,
.mem-fact.is-off {
  opacity: 0.6;
}
.mem-fact-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mem-fact-text {
  overflow-wrap: anywhere;
}
.mem-people {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}
.mem-people small {
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
  margin-right: 2px;
}
.mem-pick {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
}
.mem-bulk {
  position: sticky;
  bottom: -20px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 -18px -20px;
  padding: 10px 18px;
  background: var(--paper);
  border-top: 2px solid var(--ink);
}
.mem-bulk > span {
  flex: 1;
  min-width: 0;
  font-weight: 700;
}
.mem-links {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
}
.mem-link {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 2px 8px;
  padding: 6px 8px;
  border: 0;
  background: var(--sunk);
  color: var(--ink);
  text-align: left;
  font: inherit;
}
.mem-link-id {
  flex: none;
  font-size: calc(12px * var(--ui));
  font-weight: 700;
}
.mem-link-title {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-link small {
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
}
.mem-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 2px;
}
.mem-chips .chip {
  height: auto;
  min-height: calc(28px * var(--ui));
  padding: 4px 9px;
  text-align: left;
  white-space: normal;
  overflow-wrap: anywhere;
}
.mem-chips .chip[aria-selected="true"] {
  background: var(--ink);
  color: var(--paper);
  --pbc: var(--ink);
}
.mem-who {
  width: auto;
  min-width: 0;
  max-width: 50%;
  height: calc(28px * var(--ui));
  padding-top: 0;
  padding-bottom: 0;
}
.mem-shelf {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-marks {
  display: inline-flex;
  gap: 8px;
}
.mem-marks .chip.on {
  background: var(--ink);
  color: var(--paper);
  --pbc: var(--ink);
}
.mem-sheet-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.mem-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mem-sub-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  margin: 2px;
}
.mem-sub-card.is-dropped,
.mem-quote.is-dropped {
  opacity: 0.5;
}
.mem-sub-card.is-dropped .field,
.mem-quote.is-dropped .field {
  pointer-events: none;
}
.mem-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 8px 10px;
  align-items: end;
}
.mem-area {
  min-height: 0;
  resize: vertical;
}
.mem-quote {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 0 0;
  border-top: 2px dashed var(--line);
}
.mem-quote small {
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
}
.mem-quote blockquote,
.mem-quote-text {
  margin: 0;
  padding: 6px 10px;
  background: var(--sunk);
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.mem-quote .btn,
.mem-sub-card > .btn {
  align-self: flex-start;
}
.mem-ko {
  margin-top: -4px;
}
.mem-pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px;
}
.mem-pair-side {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  background: var(--sunk);
  overflow-wrap: anywhere;
}
.mem-conflict {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 0;
  border-top: 2px solid var(--line-soft);
}
.mem-foot {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}
.mem-foot-text {
  flex: 1;
  min-width: 0;
}
.sheet-foot .mem-foot .btn {
  flex: none;
}
.sheet-foot .mem-foot .btn.primary:last-child {
  margin-left: auto;
  min-width: 96px;
}
.mem-typing {
  display: inline-flex;
  vertical-align: middle;
  margin-left: 6px;
  padding: 0;
}
.mem-note {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  padding: 10px 12px;
  background: var(--sunk);
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
  overflow-wrap: anywhere;
}
.mem-note.warn {
  background: var(--warn);
}
.mem-fill-pair {
  display: flex;
  gap: 8px;
  width: 100%;
}
.mem-fill-pair .btn {
  flex: 1 1 0;
  min-width: 0;
  height: auto;
  min-height: calc(44px * var(--ui));
  padding: 6px 8px;
  justify-content: flex-start;
  white-space: normal;
}
.mem-fill-pair .btn .icon {
  flex: none;
}
.mem-fill-label {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  line-height: calc(17px * var(--ui));
  text-align: left;
  overflow-wrap: anywhere;
}
.mem-align-sizes {
  color: var(--ink-2);
}
.mem-align-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding-left: 18px;
}
.mem-align-list .is-off {
  font-weight: 600;
}
.mem-snap {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
}
.mem-snap:first-of-type {
  border-top: 0;
  padding-top: 0;
}
.mem-undo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.mem-snap-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
}
.mem-empty {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 0;
}
.mem-inline {
  display: inline;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  text-decoration: underline;
}
.mem-gaps {
  margin: 0 0 4px;
}
.mem-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 10px;
  padding: 2px;
}
.mem-stat {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0;
  padding: 8px 10px;
  border: 0;
  color: var(--ink);
  text-align: left;
  font: inherit;
}
.mem-stat b {
  font-size: calc(20px * var(--ui));
  line-height: calc(26px * var(--ui));
}
.mem-stat span {
  font-size: calc(12px * var(--ui));
  color: var(--ink-2);
}
.mem-stat small {
  font-size: calc(11px * var(--ui));
  color: var(--ink-3);
}
.mem-next {
  display: flex;
  align-items: center;
  gap: 10px;
}
.mem-next > span:nth-child(2) {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.mem-next small {
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
  overflow-wrap: anywhere;
}
.mem-sev {
  width: 10px;
  height: 10px;
  flex: none;
  background: var(--peach);
}
.mem-sev.bad {
  background: var(--danger);
}
.mem-sev.ok {
  background: var(--grass);
}
.mem-sev.wait {
  background: var(--line);
}
.mem-st {
  gap: 0;
}
.mem-st > .mem-panel-h {
  margin-bottom: 4px;
}
.mem-st-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 0;
  border-top: 2px solid var(--line-soft);
}
.mem-st-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mem-st-row.is-top {
  align-items: flex-start;
}
.mem-st-row.is-top > .mem-sev {
  margin-top: calc(7px * var(--ui));
}
.mem-st-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.mem-st-row.is-top > .mem-st-main {
  gap: 4px;
}
.mem-st-tap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
}
.mem-st-title {
  display: flex;
  align-items: center;
  gap: 2px;
  font-weight: 700;
}
.mem-st-title .icon {
  width: 16px;
  height: 16px;
  color: var(--ink-3);
}
.mem-st-state {
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
  font-weight: 400;
  color: var(--ink-2);
  overflow-wrap: anywhere;
}
.mem-st-row > .btn {
  flex: none;
}
.mem-st-detail,
.mem-st-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-left: 18px;
  padding: 10px;
  background: var(--paper);
}
.mem-st-detail > *,
.mem-st-inner > * {
  max-width: 100%;
}
.mem-st-detail p,
.mem-st-inner p {
  margin: 0;
}
.mem-st-detail .field-hint,
.mem-st-inner .field-hint {
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
}
.mem-st-detail .mem-note,
.mem-st-inner .mem-note {
  align-self: stretch;
}
.mem-st-detail.wide {
  align-items: stretch;
  margin-left: 0;
  padding: 0;
  background: transparent;
}
.mem-st-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mem-st-chip {
  height: calc(32px * var(--ui));
  padding: 0 6px;
  border: 0;
  background: var(--sunk);
  color: var(--ink);
  font-size: calc(12px * var(--ui));
  white-space: nowrap;
}
.mem-st-chip:active {
  background: var(--line-soft);
}
.mem-st-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 2px solid var(--line-soft);
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
  color: var(--ink-2);
}
.mem-st-foot > span {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-st-foot > .mem-inline {
  flex: none;
  white-space: nowrap;
}
.mem-st-foot .mem-nowrap {
  white-space: nowrap;
}
.mem-year {
  margin: 2px 0 14px;
}
.mem-year .field-hint {
  margin-top: 6px;
}
.mem-recent {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  border-top: 2px solid var(--line-soft);
}
.mem-recent:first-of-type {
  border-top: 0;
}
.mem-recent > span {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-recent > small {
  flex: none;
  color: var(--ink-3);
  font-size: calc(12px * var(--ui));
}
.mem-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 10px;
  padding: 2px;
}
.mem-tile {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
}
.mem-tile small {
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
}
.mem-cost {
  display: grid;
  grid-template-columns: 64px auto 1fr;
  align-items: baseline;
  gap: 8px;
}
.mem-cost small {
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
}
.mem-prow {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mem-prow-text {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-fold-inner > summary {
  cursor: pointer;
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
  color: var(--ink-2);
}
.mem-fold-inner details {
  margin-top: 6px;
}
.mem-attr {
  margin: 6px 0 0;
  padding: 6px 8px;
  background: var(--sunk);
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
  overflow-wrap: anywhere;
}
.mem-pre {
  margin: 0;
  padding: 10px 12px;
  background: var(--sunk);
  font-family: var(--font-meta);
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.mem-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mem-restore {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  margin: 2px;
}
.mem-table {
  width: 100%;
  border-collapse: collapse;
  font-size: calc(13px * var(--ui));
}
.mem-table th,
.mem-table td {
  padding: 4px 6px;
  border-bottom: 2px solid var(--line-soft);
  text-align: right;
}
.mem-table th:first-child {
  text-align: left;
  font-weight: 400;
}
.mem-table thead th {
  font-weight: 700;
  color: var(--ink-2);
}
.inline-add {
  display: flex;
  gap: 8px;
}
.inline-add .input {
  flex: 1;
  min-width: 0;
}
.mem-cal {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  margin: 2px;
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
  background: var(--raised);
}
.mem-cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mem-cal-yearless {
  margin-left: 4px;
  font-size: calc(11px * var(--ui));
  font-weight: 400;
  color: var(--ink-3);
}
.mem-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
  text-align: center;
}
.mem-cal-week {
  font-size: calc(11px * var(--ui));
  line-height: calc(16px * var(--ui));
  color: var(--ink-3);
}
.mem-cal-off,
.mem-cal-day {
  min-height: calc(38px * var(--ui));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(13px * var(--ui));
  line-height: calc(16px * var(--ui));
}
.mem-cal-off {
  color: var(--ink-3);
}
.mem-cal-day {
  padding: 0;
  border: 0;
  background: var(--sunk);
  color: var(--ink);
  font-weight: 700;
}
.mem-cal-day small {
  font-size: calc(10px * var(--ui));
  line-height: calc(12px * var(--ui));
  font-weight: 400;
  color: var(--ink-2);
}
.mem-cal-day[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
}
.mem-cal-day[aria-pressed="true"] small {
  color: var(--paper);
}
.mem-day {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mem-day-stamp {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 2px;
}
.mem-tl {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-tl-chapter {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 2px 0;
  font-weight: 700;
}
.mem-tl-chapter span:last-child {
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-card.mem-tl-scene {
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  margin: 0 2px;
}
.mem-tl-head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mem-tl-sum,
.mem-tl-after {
  margin: 0;
  overflow-wrap: anywhere;
}
.mem-tl-after {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  font-size: calc(13px * var(--ui));
  line-height: calc(19px * var(--ui));
  color: var(--ink-2);
}
.mem-tl-after > .mem-tl-text {
  flex: 1;
  min-width: 60%;
}
.mem-tl-after > .mem-tag {
  flex: none;
}
.mem-tl-after b {
  color: var(--ink);
}
.mem-tl-steps {
  justify-content: space-between;
}
.mem-line-chip {
  height: auto;
  min-height: calc(26px * var(--ui));
  padding: 3px 8px;
  white-space: normal;
  text-align: left;
  overflow-wrap: anywhere;
}
.mem-line-chip small {
  color: var(--ink-2);
}
.mem-line-main {
  gap: 6px;
}
.mem-kofix {
  margin-top: -4px;
}
.mem-search {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mem-search-filters {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.mem-card.mem-hit {
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  margin: 0 2px;
  border: 0;
  color: var(--ink);
  text-align: left;
  font: inherit;
}
.mem-hit-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.mem-hit-head .mem-tag {
  flex: none;
}
.mem-hit-text {
  font-size: calc(13px * var(--ui));
  line-height: calc(19px * var(--ui));
  color: var(--ink-2);
  overflow-wrap: anywhere;
}
.mem-person.is-open {
  --pbc: var(--ink);
}
.mem-person .mem-panel-h {
  justify-content: space-between;
}
.mem-person-rows {
  margin: 0;
  gap: 6px;
  padding: 0;
}
.mem-person-rows > div {
  display: grid;
  grid-template-columns: calc(84px * var(--ui)) minmax(0, 1fr);
  gap: 8px;
}
.mem-person-rows dt {
  color: var(--ink-2);
  font-size: calc(13px * var(--ui));
}
.mem-person-rows dd {
  margin: 0;
  overflow-wrap: anywhere;
}
.mem-person-last {
  display: block;
}
.mem-person-detail {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 10px;
  border-top: 2px dashed var(--line);
}
.mem-person-calls {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  font-size: calc(13px * var(--ui));
  line-height: calc(19px * var(--ui));
  color: var(--ink-2);
}
.mem-person-calls b {
  flex-basis: 100%;
  color: var(--ink);
}
.mem-person-note {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  overflow-wrap: anywhere;
}
.mem-person-quote {
  border-left: 0;
  border-right: 0;
  border-bottom: 0;
  background: transparent;
  color: var(--ink);
  text-align: left;
  font: inherit;
}
.mem-nbnote,
.mem-wcard {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 4px 8px 10px;
}
.mem-nbnote-main,
.mem-wcard-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-nbnote-text {
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.mem-locked {
  margin-left: 6px;
}
.mem-wfield {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mem-unlock {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
}
.mem-add {
  flex-wrap: wrap;
}
.mem-add .input {
  flex: 1;
  min-width: 120px;
}
.mem-merge {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}
.mem-merge .field {
  flex: 1;
  min-width: 0;
}
.mem-keep-history {
  margin: 0;
  padding-left: 18px;
}
.mem-keep-history li {
  overflow-wrap: anywhere;
}
.mem-tk-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
}
.mem-tk-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 6px;
  width: 100%;
}
.mem-tk-starts {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-nrow {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 0;
  border-top: 2px dashed var(--line);
  overflow-wrap: anywhere;
}
.mem-nrow:first-child {
  border-top: 0;
}
.mem-nrow-why {
  display: block;
}
.mem-nlist {
  margin: 0;
  padding-left: 18px;
}
.mem-nlist li {
  overflow-wrap: anywhere;
}
.mem-checkrow {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.mem-checkrow input {
  flex: none;
  margin-top: 3px;
}
.mem-alias {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
}
.mem-alias-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.mem-alias-row .input {
  flex: 1;
  min-width: 100px;
}
.mem-preview {
  --pbc: var(--ink);
}
.mem-preview-what {
  margin: 0;
  overflow-wrap: anywhere;
}
.mem-sample {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  overflow-wrap: anywhere;
}
.mem-sample s {
  color: var(--ink-2);
}
.mem-addr {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 4px 8px 10px;
}
.mem-addr-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-wrap: anywhere;
}
.mem-addr-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.mem-addr-form .btn {
  grid-column: 1 / -1;
  justify-self: start;
}
.mem-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-bar-row {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr) calc(36px * var(--ui));
  align-items: center;
  gap: 8px;
  font-size: calc(13px * var(--ui));
}
.mem-bar-name {
  overflow-wrap: anywhere;
}
.mem-bar {
  height: 10px;
  background: var(--sunk);
}
.mem-bar > span {
  display: block;
  height: 100%;
  background: var(--ink);
}
.mem-bar-row small {
  text-align: right;
  color: var(--ink-2);
}
.mem-test,
.mem-reasons {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-reason {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 0;
  border-top: 2px dashed var(--line);
}
.mem-reason-main {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  overflow-wrap: anywhere;
}
.mem-scenepick {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}
.mem-scenepick-box {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
}
.mem-line-more {
  align-self: flex-start;
}
.mem-vectors {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.mem-reset {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mem-reset .field-label {
  margin-top: 6px;
}
.mem-reset .mem-lead {
  margin: 0;
}
.mem-cur-ask {
  gap: 2px;
}
.mem-cur-examples {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-cur-example {
  padding: 8px 10px;
  border: 0;
  background: var(--sunk);
  color: var(--ink);
  font: inherit;
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
  text-align: left;
  overflow-wrap: anywhere;
}
.mem-cur-layers {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mem-cur-layer {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mem-cur-layer > span {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
}
.mem-cur-item {
  gap: 8px;
}
.mem-cur-item.off > :not(.mem-cur-head) {
  opacity: 0.45;
}
.mem-cur-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.mem-cur-title {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow-wrap: anywhere;
}
.mem-cur-line {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 8px;
  background: var(--sunk);
  overflow-wrap: anywhere;
}
.mem-cur-line > small {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.mem-cur-line s {
  color: var(--ink-2);
}
.mem-cur-line.held {
  opacity: 0.45;
}
.mem-cur-gone {
  font-weight: 700;
}
.mem-cur-opt {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.mem-cur-quotes {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mem-cur-quotes > summary {
  display: inline;
  cursor: pointer;
  list-style: none;
}
.mem-cur-quotes > summary::-webkit-details-marker {
  display: none;
}
.mem-cur-quotes[open] > summary {
  margin-bottom: 6px;
}
.mem-cur-quotes > .mem-cur-line + .mem-cur-line {
  margin-top: 6px;
}
.mem-cur-quote {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.mem-cur-quote > :last-child {
  flex: 1;
  min-width: 0;
}
.mem-cur-quotes.held > .mem-cur-line {
  opacity: 0.45;
}
.mem-cur-bar {
  flex-wrap: wrap;
  justify-content: flex-end;
}
.mem-cur-bar > span {
  flex-basis: 100%;
  font-size: calc(13px * var(--ui));
  line-height: calc(20px * var(--ui));
}
.mem-q-lead {
  display: flex;
  flex-direction: column;
  gap: 8px;
  scroll-margin-top: 96px;
}
.mem-q-lead > p {
  margin: 0;
}
.mem-q-pager {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mem-q-tags .chips {
  gap: 8px;
  padding: 2px;
}
.mem-q-tags .chip {
  height: auto;
  min-height: calc(34px * var(--ui));
  padding: 5px 12px;
  font-size: calc(13px * var(--ui));
  white-space: normal;
  overflow-wrap: anywhere;
  text-align: left;
}
.mem-q-tags-acts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.mem-q-tags-ask {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--line);
}
.mem-q-tags-links {
  align-self: stretch;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
}
.mem-q-tags-linked {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.mem-q-tags-result {
  align-self: stretch;
  padding-top: 8px;
  border-top: 1px dashed var(--line);
}
.mem-q-tags-held {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--line);
}
.mem-q-tags-link {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--line);
}
.mem-q-tags-link .chip small {
  color: var(--ink-2);
  font-variant-numeric: tabular-nums;
}
.mem-q-tags-respell {
  align-self: stretch;
  padding: 6px 10px;
  border: 1px dashed var(--ink-2);
}
.mem-q-pager .select {
  flex: 1;
  min-width: 0;
}
.mem-q-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mem-q-list.is-loading {
  opacity: 0.55;
}
.mem-q-scene {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  margin-top: 6px;
  padding-top: 10px;
  border-top: 2px dashed var(--line);
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
  overflow-wrap: anywhere;
}
.mem-q-scene:first-child {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}
.mem-q-scene > b {
  color: var(--ink);
}
.mem-q-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  max-width: 92%;
  align-self: flex-start;
}
.mem-q-row.me {
  align-self: flex-end;
  align-items: flex-end;
}
.mem-q-line {
  display: flex;
  flex-direction: column;
  align-items: inherit;
  gap: 3px;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  text-align: left;
}
.mem-q-who {
  font-size: calc(12px * var(--ui));
  line-height: calc(18px * var(--ui));
  font-weight: 700;
  overflow-wrap: anywhere;
}
.mem-q-who > small {
  color: var(--ink-2);
  font-weight: 400;
}
.mem-q-text {
  padding: 7px 10px;
  background: var(--raised);
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.mem-q-row .mem-ko {
  display: block;
  margin-top: 4px;
  text-align: left;
}
.mem-q-row.me .mem-q-text {
  background: var(--leaf);
}
.mem-q-row.other .mem-q-text {
  background: var(--sunk);
}
.mem-q-row.blank .mem-q-text {
  background: transparent;
  box-shadow: none;
  outline: 2px dashed var(--line-input);
  outline-offset: 0;
}
.mem-q-row.blank .mem-q-who {
  color: var(--ink-2);
}
.mem-q-row.changed .mem-q-text,
.mem-q-line[aria-expanded="true"] .mem-q-text {
  --pbc: var(--ink);
}
.mem-q-row.blank.changed .mem-q-text,
.mem-q-row.blank .mem-q-line[aria-expanded="true"] .mem-q-text {
  outline-color: var(--ink);
}
.mem-q-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  color: var(--ink-2);
  font-size: calc(11px * var(--ui));
  line-height: calc(16px * var(--ui));
}
.mem-q-pick {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: 4px;
  padding: 10px;
  background: var(--sunk);
}
.mem-q-row.me .mem-q-pick {
  align-items: flex-start;
}
.mem-q-pick .chips {
  gap: 8px;
  padding: 2px;
}
.mem-q-pick .chip {
  height: auto;
  min-height: calc(34px * var(--ui));
  padding: 5px 12px;
  font-size: calc(13px * var(--ui));
  white-space: normal;
  overflow-wrap: anywhere;
  text-align: left;
}
.mem-q-type {
  align-self: stretch;
  display: flex;
  align-items: flex-end;
  gap: 8px;
}
.mem-q-type > .field {
  flex: 1;
  min-width: 0;
}
.mem-q-around {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mem-q-around > small {
  color: var(--ink-2);
  font-size: calc(11px * var(--ui));
}
.mem-q-around > p {
  margin: 0;
  padding: 8px 10px;
  background: var(--paper);
  font-size: calc(13px * var(--ui));
  line-height: calc(21px * var(--ui));
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.mem-q-around mark {
  background: var(--mark);
  color: inherit;
  font-weight: 700;
}
.mem-day-stamp > .btn {
  margin-left: auto;
}
.mem-day-fix {
  align-items: stretch;
}
.mem-day-fix .input[type="date"] {
  max-width: 220px;
}
.mem-embed {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.mem-embed > .toggle-row {
  align-self: stretch;
}
.mem-ft-card {
  gap: 6px;
}
.mem-ft-acts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.mem-ft-result {
  font-size: calc(13px * var(--ui));
  line-height: calc(19px * var(--ui));
  color: var(--ink-2);
  overflow-wrap: anywhere;
}
.mem-ft-result.warn {
  color: var(--ink);
  box-shadow: inset 3px 0 0 0 var(--warn);
  padding-left: 8px;
}
.mem-ft-note {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mem-ft-note > .mem-ft-result {
  flex: 1;
  min-width: 0;
}
.mem-ft-note > .btn {
  flex: none;
}
.mem-ft-filters {
  gap: 8px;
  padding: 2px;
}
.mem-ft-filters .chip small {
  font-size: calc(11px * var(--ui));
  opacity: 0.75;
}
.mem-ft-topic {
  display: block;
}
.mem-ft-topic > summary {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: calc(36px * var(--ui));
  padding: 0 8px;
  background: var(--sunk);
  list-style: none;
  cursor: pointer;
}
.mem-ft-topic > summary::-webkit-details-marker {
  display: none;
}
.mem-ft-topic > summary > b {
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: calc(14px * var(--ui));
}
.mem-ft-topic > summary .mem-count {
  background: var(--raised);
}
.mem-ft-topic > summary .icon {
  flex: none;
  width: 16px;
  height: 16px;
}
.mem-ft-topic[open] > summary .icon {
  transform: rotate(180deg);
}
.mem-ft-topic > .field-hint {
  margin: 6px 0 0;
}
.mem-ft-all {
  margin-left: auto;
  height: calc(26px * var(--ui));
  padding: 0 8px;
}
.mem-ft-all + .mem-count {
  margin-left: 0;
}
.mem-ft-off > .mem-ft-topic > summary {
  background: transparent;
  padding: 0;
  min-height: calc(24px * var(--ui));
}
.mem-ft-off > .mem-ft-topic > summary .mem-count {
  background: var(--sunk);
}
.mem-ft-why {
  display: flex;
  flex-direction: column;
  margin-top: 8px;
}
.mem-ft-why > small {
  color: var(--ink-2);
  font-size: calc(12px * var(--ui));
  font-weight: 700;
}
.mem-fact-c {
  padding: 0;
  align-items: stretch;
  gap: 4px;
}
.mem-ft-topic > .mem-fact-c:first-of-type,
.mem-ft-why > .mem-fact-c:first-of-type {
  border-top: 0;
}
.mem-fact-c .mem-pick {
  align-self: center;
}
.mem-fact-open {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 7px 2px;
  border: 0;
  background: transparent;
  color: var(--ink);
  text-align: left;
  font: inherit;
}
.mem-fact-c .mem-fact-text {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: calc(14px * var(--ui));
  line-height: calc(20px * var(--ui));
}
.mem-fact-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}
.mem-fact-id {
  color: var(--ink-3);
  font-size: calc(11px * var(--ui));
  line-height: calc(18px * var(--ui));
  margin-right: 2px;
}
.mem-ft-bulk {
  flex-wrap: wrap;
  row-gap: 6px;
}
.mem-ft-bulk > span {
  flex: 1 0 100%;
  white-space: nowrap;
}
.mem-ft-moves {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mem-ft-chips {
  gap: 8px;
  padding: 2px;
}
.mem-ft-chips .chip {
  min-height: calc(32px * var(--ui));
  height: auto;
  padding: 4px 11px;
  font-size: calc(13px * var(--ui));
}
.mem-same {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}
.mem-same-found {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mem-same-head,
.mem-same-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mem-same-foot .field-hint {
  flex: 1 1 auto;
  min-width: 0;
}
.mem-same-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.mem-same-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  min-height: calc(40px * var(--ui));
  padding: 6px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
}
.mem-same-row .selbox {
  margin-top: 2px;
}
.mem-same-name {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-same-name small {
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  color: var(--ink-2);
}
.prop-source {
  max-height: calc(168px * var(--ui));
  overflow-y: auto;
}
.prop-add {
  display: flex;
  align-items: center;
  gap: 8px;
}
.prop-add .input {
  flex: 1;
  min-width: 0;
}
.prop-add .btn {
  flex: none;
}
.mem-chips .chip .icon {
  width: 12px;
  height: 12px;
}
.mem-foldbox > summary > b + .icon {
  margin-left: auto;
}
.mem-wfold-body {
  padding: 0;
}
.prop-card .mem-title {
  display: flex;
  align-items: center;
  gap: 4px;
}
.mem-fold.prop-card > summary .mem-title .icon {
  flex: none;
  width: 14px;
  height: 14px;
  margin: 0;
  transform: none;
}
.mem-chbar {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mem-chbar-row {
  display: flex;
  align-items: stretch;
  gap: 6px;
  margin: 2px;
  padding: 6px;
  background: var(--raised);
  --pbc: var(--ink);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.mem-chbar-step {
  flex: none;
  width: calc(44px * var(--ui));
  min-height: calc(44px * var(--ui));
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  background: var(--paper);
  color: var(--ink);
  --pbc: var(--line);
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.mem-chbar-step:disabled {
  color: var(--ink-3);
  opacity: 0.5;
}
.mem-chbar-now {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  text-align: center;
}
.mem-chbar-title,
.mem-chbar-meta {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mem-chbar-title {
  font-weight: 700;
}
.mem-chbar-meta {
  font-size: calc(12px * var(--ui));
  color: var(--ink-2);
}
.mem-toc {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.mem-toc-group {
  display: flex;
  flex-direction: column;
}
.mem-toc-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: calc(36px * var(--ui));
}
.mem-toc-head .field-label {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-toc-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: calc(44px * var(--ui));
  padding: 0 10px;
  border: 0;
  border-bottom: 2px solid var(--line-soft);
  background: transparent;
  color: var(--ink);
  font: inherit;
  text-align: left;
}
.mem-toc-row[aria-current="true"] {
  background: var(--ink);
  color: var(--paper);
  border-bottom-color: var(--ink);
}
.mem-toc-row[aria-current="true"] .mem-count {
  background: var(--paper);
  color: var(--ink);
}
.mem-toc-id {
  flex: none;
  min-width: calc(40px * var(--ui));
  font-size: calc(13px * var(--ui));
}
.mem-toc-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;var jl=`/* The original library's look ("paper tickets and LP records"): a dark ticket-stub sidebar with a record in its sleeve,
   paper tickets with an ink edge and an offset shadow, admission stubs for numbers, records on the shelf, serif
   headings and typewriter labels. Shapes from the screens (memory.css, ui.css) are kept; only the dress changes. */

/* ---------- frame ---------- */
#backdrop {
  position: fixed;
  inset: 0;
  z-index: 1;
  background: #0a0a0a8c;
  -webkit-backdrop-filter: grayscale(1);
  backdrop-filter: grayscale(1);
  pointer-events: auto;
  animation: fade-in 120ms ease-out;
}
#panel {
  position: fixed;
  z-index: 2;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(1240px, 96vw);
  height: min(880px, 92vh);
  height: min(880px, 92dvh);
  display: flex;
  overflow: hidden;
  background: var(--grain), var(--t-paper);
  color: var(--t-ink);
  border: 1.5px solid var(--t-ink);
  border-radius: 6px;
  box-shadow: 0 30px 90px #0007;
  pointer-events: auto;
}
:host([data-theme="dark"]) #panel {
  border-color: #ece8df55;
}
#panel[data-placed] {
  transform: translate(0, 0);
}
.mm-none {
  margin: auto;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;
}

/* ---------- shell: stub, work area, record shelf ---------- */
.mm-shell {
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: 196px minmax(0, 1fr) 216px;
  min-height: 0;
}
.mm-side {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: auto;
  padding: 26px 16px 18px;
  background: var(--grain), #151515;
  color: #ece8df;
  scrollbar-width: none;
}
.mm-side::-webkit-scrollbar {
  display: none;
}
:host([data-theme="dark"]) .mm-side {
  background: var(--grain), #1d1c1a;
}
.mm-side::after {
  content: "";
  position: absolute;
  top: 10px;
  bottom: 10px;
  right: -1px;
  border-right: 2px dashed #ece8df55;
  pointer-events: none;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 4px 24px;
  font-family: var(--serif);
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.5px;
  line-height: 1.25;
  color: #ece8df;
}
.brand small {
  display: block;
  margin-top: 4px;
  font-family: var(--mono);
  font-size: 9px;
  font-weight: 400;
  letter-spacing: 2.5px;
  color: #ece8df99;
}
.brand .logo {
  position: relative;
  flex: none;
  width: 56px;
  height: 56px;
  margin-right: 2px;
}
.brand .logo i {
  position: absolute;
  inset: 0;
  background: center / contain no-repeat;
}
.brand .logo .disc {
  background-image: var(--logo-disc);
  transform-origin: 59% 50%;
  transition: transform 0.5s;
}
.brand .logo .sleeve {
  background-image: var(--logo-sleeve);
}
/* While memory is being sorted the record slides out of its sleeve and plays */
.mm-shell.is-running .brand .logo .disc {
  animation: mm-play 4s linear infinite;
}
@keyframes mm-play {
  0% {
    transform: translateX(0) rotate(0);
  }
  12% {
    transform: translateX(18%) rotate(40deg);
  }
  88% {
    transform: translateX(18%) rotate(680deg);
  }
  100% {
    transform: translateX(0) rotate(720deg);
  }
}
.nav-label {
  padding: 4px 10px 10px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 3px;
  color: #ece8df80;
}
.mm-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mm-nav button {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 42px;
  padding: 9px 12px;
  border: 1px solid transparent;
  border-radius: 3px;
  background: transparent;
  color: #ece8dfcc;
  font-size: 13px;
  font-weight: 500;
  text-align: left;
}
.mm-nav button:hover {
  background: #ece8df14;
  color: #fff;
}
.mm-nav button .icon {
  width: 18px;
  height: 18px;
}
.mm-nav button > span:not(.tab-count) {
  flex: 1;
  min-width: 0;
}
.mm-nav button[aria-selected="true"] {
  background: #ece8df;
  border-color: #ece8df;
  color: #151515;
  font-weight: 700;
  -webkit-mask: radial-gradient(circle at 0 50%, #0000 6px, #000 6.5px) left / 51% 100% no-repeat, radial-gradient(circle at 100% 50%, #0000 6px, #000 6.5px) right / 51% 100% no-repeat;
  mask: radial-gradient(circle at 0 50%, #0000 6px, #000 6.5px) left / 51% 100% no-repeat, radial-gradient(circle at 100% 50%, #0000 6px, #000 6.5px) right / 51% 100% no-repeat;
}
.mm-nav .tab-count {
  flex: none;
  min-width: 20px;
  padding: 0 5px;
  border: 1px solid currentColor;
  border-radius: 2px;
  font-family: var(--mono);
  font-size: 10px;
  line-height: 16px;
  text-align: center;
}
.side-bottom {
  margin-top: auto;
  padding-top: 22px;
  display: grid;
  gap: 10px;
  color: #ece8dfaa;
}
.room-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
  line-height: 1.4;
}
.room-switch .switch {
  --pbc: #ece8df88;
  background: transparent;
  border-radius: 999px;
}
.room-switch .switch::after {
  background: #ece8df88;
}
.room-switch .switch[aria-checked="true"] {
  --pbc: #ece8df;
  background: #ece8df;
}
.room-switch .switch[aria-checked="true"]::after {
  background: #151515;
}
.side-refresh {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border: 1px solid #ece8df55;
  border-radius: 3px;
  background: transparent;
  color: #ece8df;
  font-size: 12px;
}
.side-refresh:hover {
  background: #ece8df14;
}
.side-refresh .icon {
  width: 16px;
  height: 16px;
}
.side-bottom small {
  font-size: 10px;
  padding-left: 2px;
  color: #ece8df99;
}
.mm-close-mobile {
  display: none;
}

.mm-work {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.mm-top {
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 76px;
  padding: 14px 26px;
  border-bottom: 1.5px solid var(--t-ink);
}
.mm-room {
  flex: 0 1 380px;
  min-width: 0;
  height: 38px;
  margin-right: auto;
  padding: 0 30px 0 12px;
  border: 1px solid var(--line-input);
  border-radius: 3px;
  background: var(--field)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23777' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
    no-repeat right 8px center / 16px;
  color: var(--t-ink);
  font-weight: 700;
  -webkit-appearance: none;
  appearance: none;
  text-overflow: ellipsis;
}
.icon-btn.round {
  width: 38px;
  height: 38px;
  border: 1px solid var(--t-ink);
  border-radius: 50%;
  background: transparent;
  color: var(--t-ink);
}
.icon-btn.round .icon {
  width: 18px;
  height: 18px;
}
.icon-btn.round:hover {
  background: var(--sunk);
}
.icon-btn.round[aria-pressed="true"] {
  background: var(--t-ink);
  color: var(--t-paper);
}
.mm-close {
  width: 44px !important;
  height: 44px !important;
}
.mm-close .icon {
  width: 20px !important;
  height: 20px !important;
}

/* Screens of the chosen tab: small round labels, like the original's sub tabs */
.mem-subtabs {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 14px 26px 0;
  border: 0;
  overflow: visible;
}
.mem-subtabs button {
  padding: 5px 12px;
  border: 1px solid var(--t-ink);
  border-radius: 999px;
  background: transparent;
  color: var(--t-ink);
  font-size: 12px;
  line-height: 1.4;
  box-shadow: none;
}
.mem-subtabs button:hover {
  background: var(--sunk);
}
.mem-subtabs button[aria-selected="true"] {
  background: var(--t-ink);
  color: var(--t-paper);
  font-weight: 700;
  box-shadow: none;
}
.mem-subtabs .tab-count {
  margin-left: 6px;
  color: inherit;
  font-family: var(--mono);
  font-size: 10px;
}
.mem-subtabs button[aria-selected="true"] .tab-count {
  color: inherit;
}

.mm-content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 6px 26px 32px;
  scrollbar-width: thin;
  scrollbar-color: var(--line) transparent;
}
.mm-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 940px;
}
.mm-page > * {
  flex-shrink: 0;
}
.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 0 0;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--t-ink);
  opacity: 0.75;
}
.eyebrow::after {
  content: "";
  flex: 1;
  max-width: 220px;
  border-top: 1px dashed currentColor;
  opacity: 0.6;
}
.mm-foot {
  flex: none;
  padding: 10px 26px calc(10px + var(--safe-bottom));
  border-top: 1.5px dashed var(--t-ink);
}
.mm-foot .mem-foot {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* ---------- the record shelf (wide screens) ---------- */
.mm-rail {
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 26px 18px 20px;
  border-left: 1.5px solid var(--t-ink);
  scrollbar-width: none;
}
.rail-title {
  margin-bottom: 10px;
  font-family: var(--serif);
  font-size: 14px;
  font-weight: 700;
}
.rail-stat {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 0;
  border: 0;
  background: transparent;
  color: var(--t-ink);
  text-align: left;
}
.rail-stat b {
  flex: none;
  width: 70px;
  height: 70px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--vinyl-label) center / contain no-repeat;
  color: #151515;
  font: 700 16px var(--serif);
  box-shadow: 0 4px 10px #0003;
  transition: transform 0.6s;
}
:host([data-theme="dark"]) .rail-stat b {
  box-shadow: 0 0 0 1.5px #ece8df40, 0 6px 14px #000c;
}
.rail-stat b.long {
  font-size: 11px;
}
.rail-stat:not(:disabled):hover b {
  transform: rotate(200deg);
}
.rail-stat small {
  display: flex;
  flex-direction: column;
  font-size: 12.5px;
  line-height: 1.5;
}
.rail-stat small span {
  color: var(--t-muted);
  font-size: 11.5px;
}
.rail-divider {
  margin: 12px 0;
  border-top: 1.5px dashed var(--t-line);
}
.rail-note {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
}
.rail-note .icon {
  width: 26px;
  height: 26px;
}
.rail-note b {
  font-size: 13px;
}
.rail-note p {
  color: var(--t-muted);
  line-height: 1.7;
}
.rail-footer {
  margin-top: 18px;
  color: var(--t-muted);
  font-size: 10.5px;
}

/* ---------- resizing (wide screens) ---------- */
.resize-edge,
.resize-grip {
  position: absolute;
  z-index: 30;
  touch-action: none;
}
.resize-r {
  top: 26px;
  right: 0;
  bottom: 26px;
  width: 6px;
  cursor: ew-resize;
}
.resize-b {
  left: 26px;
  right: 26px;
  bottom: 0;
  height: 6px;
  cursor: ns-resize;
}
.resize-grip {
  right: 0;
  bottom: 0;
  width: 22px;
  height: 22px;
  cursor: nwse-resize;
  background: linear-gradient(135deg, transparent 0 55%, var(--t-muted) 55% 60%, transparent 60% 72%, var(--t-muted) 72% 77%, transparent 77% 88%, var(--t-muted) 88% 93%, transparent 93%);
  opacity: 0.55;
}
.resize-grip:hover {
  opacity: 1;
}
@media (min-width: 721px) {
  .mm-top {
    cursor: move;
    -webkit-user-select: none;
    user-select: none;
    touch-action: none;
  }
  .mm-top :is(button, select) {
    cursor: pointer;
  }
}

/* ---------- paper tickets ---------- */
.mem-panel,
.mem-card,
.mem-thread,
.mem-restore,
.mem-cal {
  --pbc: var(--t-ink);
  background: var(--grain), var(--t-paper);
  border-radius: 4px;
  box-shadow: 0 0 0 var(--bw) var(--pbc), 4px 4px 0 var(--bw) var(--pbc);
  margin: 2px 6px 6px 2px;
}
.mem-panel {
  padding: 14px 16px;
}
.mem-rows {
  gap: 14px;
}
/* Tickets inside a ticket: just the edge */
:is(.mem-panel, .mem-card, .sheet) :is(.mem-panel, .mem-card, .mem-thread, .mem-cal) {
  box-shadow: 0 0 0 1px var(--pbc);
  margin: 1px;
}
.mem-sub-card,
.mem-tile {
  --pbc: var(--t-line);
  background: transparent;
  border-radius: 3px;
}
:host([data-theme="dark"]) .mem-panel,
:host([data-theme="dark"]) .mem-card,
:host([data-theme="dark"]) .mem-thread,
:host([data-theme="dark"]) .mem-restore,
:host([data-theme="dark"]) .mem-cal {
  box-shadow: 0 0 0 var(--bw) #ece8df, 0 10px 28px #000c;
}
.mem-panel-h > b,
.mem-fold > summary > b,
.mem-title {
  font-family: var(--serif);
  font-weight: 700;
}
.mem-panel-h > b {
  font-size: 15px;
}
.mem-date {
  border-radius: 2px;
  background: var(--grain), var(--t-ink);
  color: var(--t-paper);
}
.mem-date b {
  font-family: var(--serif);
}
/* Small labels: typewriter stamps */
.mem-tag,
.mem-badge,
.mem-count {
  border: 1px solid var(--t-ink);
  border-radius: 2px;
  background: transparent;
  color: var(--t-ink);
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.5px;
}
.mem-tag {
  transform: rotate(-2deg);
}
.mem-tag.warn {
  background: var(--warn);
}
.mem-tag.ok {
  background: var(--leaf);
}
.mem-badge,
.mem-tag.ink {
  background: var(--t-ink);
  color: var(--t-paper);
}
.mem-note {
  border: 1px dashed var(--t-ink);
  border-radius: 3px;
  background: var(--sunk);
  color: var(--t-ink);
}
.mem-note.warn {
  background: var(--warn);
}
.mem-link {
  border: 1px solid var(--t-line);
  border-radius: 2px;
  background: transparent;
}
.mem-link:hover {
  background: var(--sunk);
}
.mem-link-id {
  font-family: var(--mono);
  font-weight: 400;
}

/* Numbers: admission stubs with a barcode */
.mem-stats {
  gap: 12px;
}
.mem-stat {
  position: relative;
  padding: 16px 16px 26px;
  border-radius: 0;
  background: var(--grain), var(--t-paper);
  box-shadow: none;
  outline: 1.5px solid var(--t-ink);
  outline-offset: -6px;
  filter: drop-shadow(0 2px 3px #0002);
  -webkit-mask: radial-gradient(circle at 0 50%, #0000 7px, #000 7.5px) left / 51% 100% no-repeat, radial-gradient(circle at 100% 50%, #0000 7px, #000 7.5px) right / 51% 100% no-repeat;
  mask: radial-gradient(circle at 0 50%, #0000 7px, #000 7.5px) left / 51% 100% no-repeat, radial-gradient(circle at 100% 50%, #0000 7px, #000 7.5px) right / 51% 100% no-repeat;
}
.mem-stat::after {
  content: "";
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 10px;
  height: 7px;
  opacity: 0.35;
  background: repeating-linear-gradient(90deg, currentColor 0 1px, #0000 1px 3px, currentColor 3px 5px, #0000 5px 7px);
}
.mem-stat b {
  font: 800 26px/1.25 var(--serif);
}
.mem-stat span {
  font-size: 11.5px;
}
:host([data-theme="dark"]) .mem-stat {
  filter: drop-shadow(0 6px 12px #000c);
  outline-color: #151515;
}

/* ---------- controls ---------- */
.btn {
  --pbc: var(--t-ink);
  border-radius: 3px;
  background: transparent;
  box-shadow: 0 0 0 var(--bw) var(--pbc);
}
.btn:hover {
  background: var(--sunk);
}
.btn.primary {
  background: var(--t-ink);
  color: var(--t-paper);
  letter-spacing: 0.3px;
}
.btn.primary:hover {
  background: #000;
}
:host([data-theme="dark"]) .btn.primary:hover {
  background: #fff;
}
:host([data-theme="dark"]) :is(.mem-panel, .mem-card, .sheet, .mem-note) .btn.primary:hover {
  background: #000;
}
.btn.ghost {
  box-shadow: none;
}
.btn.danger {
  --pbc: var(--danger);
}
.icon-btn {
  border-radius: 3px;
}
.icon-btn:hover {
  background: var(--sunk);
}
.input,
.select,
.textarea {
  --pbc: var(--line-input);
  border-radius: 3px;
  background-color: var(--field);
  box-shadow: 0 0 0 1px var(--pbc);
}
.input:focus,
.select:focus,
.textarea:focus {
  box-shadow: 0 0 0 1.5px var(--t-ink);
}
.select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23777' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-size: 16px 16px;
  background-position: right 8px center;
}
.chip {
  --pbc: var(--t-ink);
  border-radius: 2px;
  background: transparent;
  box-shadow: 0 0 0 1px var(--pbc);
}
.chip[aria-pressed="true"],
.mem-chips .chip[aria-selected="true"] {
  background: var(--t-ink);
  color: var(--t-paper);
}
.segmented {
  --pbc: var(--t-ink);
  border-radius: 3px;
  overflow: hidden;
  background: transparent;
  box-shadow: 0 0 0 1px var(--pbc);
}
.segmented button[aria-pressed="true"] {
  background: var(--t-ink);
  color: var(--t-paper);
}
.switch {
  border-radius: 999px;
  --pbc: var(--line-input);
}
.switch::after {
  border-radius: 50%;
}
.switch[aria-checked="true"] {
  --pbc: var(--t-ink);
  background: var(--t-ink);
}
.switch[aria-checked="true"]::after {
  background: var(--t-paper);
}
.selbox,
.ck-box {
  border-radius: 2px;
}
.tag {
  border: 1px solid var(--t-ink);
  border-radius: 2px;
  background: transparent;
  font-family: var(--mono);
  font-size: 11px;
}
.field-label,
.section-label {
  font-weight: 700;
}
.loading {
  font-family: var(--mono);
  letter-spacing: 1px;
}

/* ---------- sheets: a paper ticket over the library ---------- */
.sheet-backdrop {
  background: #0a0a0a8c;
  pointer-events: auto;
}
.sheet {
  background: var(--grain), var(--t-paper);
  color: var(--t-ink);
  border: 1.5px solid var(--t-ink);
  border-bottom: 0;
  border-radius: 6px 6px 0 0;
}
.sheet-head {
  border-bottom: 1.5px dashed var(--line);
  padding-bottom: 10px;
}
.sheet-title {
  font-family: var(--serif);
}
.sheet-head .icon-btn {
  --pbc: var(--t-ink);
  border-radius: 50%;
  background: transparent;
  box-shadow: 0 0 0 1px var(--pbc);
}
.sheet-foot {
  background: transparent;
  border-top: 1.5px dashed var(--line);
}
@media (min-width: 721px) {
  .sheet-backdrop {
    align-items: center;
    padding: 24px;
  }
  .sheet {
    max-height: 90%;
    border-bottom: 1.5px solid var(--t-ink);
    border-radius: 6px;
    box-shadow: 6px 6px 0 var(--t-ink), 0 24px 60px #0006;
  }
  .sheet.full {
    height: 90%;
  }
  .sheet.is-cover {
    max-width: 100%;
    height: 100%;
    max-height: 100%;
    border-radius: 0;
    box-shadow: none;
  }
  :host([data-theme="dark"]) .sheet {
    box-shadow: 0 24px 60px #000c;
  }
}

/* ---------- toasts, selection buttons ---------- */
.toast-wrap {
  top: auto;
  bottom: calc(var(--safe-bottom) + 22px);
  z-index: 60;
}
.toast {
  border: 1.5px solid #151515;
  border-radius: 3px;
  background: var(--grain), #151515;
  color: #ece8df;
  box-shadow: 4px 4px 0 #15151566;
  pointer-events: auto;
}
:host([data-theme="dark"]) .toast {
  background: var(--grain), #ece8df;
  color: #151515;
  border-color: #ece8df;
}
.toast.error {
  background: var(--grain), #a8443d;
  border-color: #a8443d;
  color: #fff;
}
.toast-act {
  border-radius: 2px;
  background: #ece8df;
  color: #151515;
}
.mm-pick {
  position: fixed;
  z-index: 50;
  display: flex;
  gap: 8px;
  padding: 8px;
  border: 1.5px solid var(--t-ink);
  border-radius: 4px;
  background: var(--grain), var(--t-paper);
  box-shadow: 4px 4px 0 var(--t-ink);
  pointer-events: auto;
}

/* ---------- narrower screens ---------- */
@media (max-width: 1120px) {
  .mm-shell {
    grid-template-columns: 178px minmax(0, 1fr);
  }
  .mm-rail {
    display: none;
  }
  .mm-side {
    padding-left: 12px;
    padding-right: 12px;
  }
}
@media (max-width: 720px) {
  #backdrop {
    display: none;
  }
  #panel {
    inset: 0;
    left: 0;
    top: 0;
    transform: none;
    width: 100%;
    height: 100%;
    height: 100dvh;
    border: 0;
    border-radius: 0;
    box-shadow: none;
  }
  .resize-edge,
  .resize-grip {
    display: none;
  }
  .mm-shell {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
  .mm-side {
    overflow: visible;
    padding: calc(8px + var(--safe-top)) 10px 0;
  }
  .mm-side::after {
    top: auto;
    left: 10px;
    right: 10px;
    bottom: 0;
    border-right: 0;
    border-bottom: 2px dashed #ece8df55;
  }
  .brand {
    min-height: 40px;
    padding: 0 96px 8px 2px;
    gap: 8px;
    font-size: 16px;
  }
  .brand .logo {
    width: 30px;
    height: 30px;
    margin-right: 0;
  }
  .brand small,
  .nav-label,
  .side-bottom {
    display: none;
  }
  .mm-close-mobile {
    position: absolute;
    top: calc(6px + var(--safe-top));
    right: 10px;
    z-index: 5;
    display: inline-flex;
    width: 38px;
    height: 38px;
    border: 1.5px solid #151515;
    border-radius: 50%;
    background: #f3efe7;
    color: #151515;
  }
  .mm-close-mobile .icon {
    width: 18px;
    height: 18px;
  }
  :host([data-theme="dark"]) .mm-close-mobile {
    background: #262522;
    color: #f3efe7;
    border-color: #f3efe7;
  }
  .mm-nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 4px 6px;
    padding-bottom: 10px;
  }
  .mm-nav button {
    flex: 0 0 auto;
    min-height: 36px;
    padding: 6px 10px;
    gap: 6px;
    font-size: 12.5px;
    white-space: nowrap;
  }
  .mm-nav button .icon {
    width: 15px;
    height: 15px;
  }
  .mm-top {
    min-height: 0;
    padding: 8px 12px;
    gap: 6px;
  }
  .mm-room {
    flex: 1 1 auto;
    margin-right: 0;
  }
  .mm-top .icon-btn.round {
    width: 36px;
    height: 36px;
  }
  .mm-close {
    display: none !important;
  }
  .mem-subtabs {
    padding: 10px 12px 0;
    gap: 5px;
  }
  .mem-subtabs button {
    padding: 4px 10px;
  }
  .mm-content {
    padding: 2px 14px calc(26px + var(--safe-bottom));
  }
  .eyebrow {
    margin-top: 10px;
    font-size: 9px;
    letter-spacing: 2px;
  }
  .mm-foot {
    padding: 8px 14px calc(8px + var(--safe-bottom));
  }
  .mem-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .mem-panel,
  .mem-card,
  .mem-thread,
  .mem-restore,
  .mem-cal {
    margin: 2px 5px 5px 2px;
    box-shadow: 0 0 0 var(--bw) var(--pbc), 3px 3px 0 var(--bw) var(--pbc);
  }
  .mem-panel {
    padding: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .mm-shell.is-running .brand .logo .disc {
    animation: mm-play 12s linear infinite;
  }
}

/* ---------- notices on \uD55C\uB208\uC5D0 (closed with \xD7) ---------- */
.mm-notice {
  position: relative;
  padding-right: 48px;
}
.mm-notice > b {
  font-family: var(--serif);
  font-size: 14.5px;
}
.mm-notice-x {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 34px;
  height: 34px;
  border: 1px solid var(--t-ink);
  border-radius: 50%;
  background: transparent;
}
.mm-notice-x .icon {
  width: 16px;
  height: 16px;
}
.mm-needs {
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 100%;
  font-size: 12.5px;
  line-height: 1.6;
}
.mm-needs b {
  display: inline-block;
  min-width: 3.6em;
  margin-right: 6px;
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 700;
}
.mm-cmd {
  display: flex;
  gap: 8px;
  width: 100%;
  align-items: center;
}
.mm-cmd .input {
  flex: 1;
  min-width: 0;
  height: 34px;
  font-family: var(--mono);
  font-size: 12px;
}

/* \uC0AC\uC2E4 \u203A + (the original module's left-out features) */
.mem-subtabs .mm-plus {
  width: 30px;
  height: 30px;
  padding: 0;
  display: inline-grid;
  place-items: center;
  border: 1px dashed var(--t-ink);
  border-radius: 50%;
  background: transparent;
  color: var(--t-ink);
}
.mem-subtabs .mm-plus .icon {
  width: 16px;
  height: 16px;
}
.mem-subtabs .mm-plus[aria-pressed="true"] {
  border-style: solid;
}
`;var Le={open:ut(!1),chatId:ut(""),rooms:ut([]),theme:ut(El()),startTab:ut(void 0),pick:ut(null),twin:ut(!1)},Xt=null;async function hd(){try{let t=await _t.get("/memory-module/chats"),n=Array.isArray(t)?t:[];return Le.rooms.value=n,n}catch(t){return kt(t),Le.rooms.value}}async function vd(){let t=await hd(),n=i=>!!i&&t.some(o=>o.id===i),s=wa()||(n(Bs())?Bs():"")||t[0]?.id||"";Le.chatId.value=s}function Ca(t){Le.startTab.value=t,Le.twin.value=!!Hs(),Le.open.value=!0,Xt?.setAttribute("aria-expanded","true"),vd()}function Ot(){Le.open.value=!1,Le.startTab.value=void 0,Xt?.setAttribute("aria-expanded","false")}function yd(){let t=Ie(null),[n,a]=w(()=>Il()),[s,i]=w(()=>innerWidth>Vs);Q(()=>{let d=()=>i(innerWidth>Vs);return addEventListener("resize",d),()=>removeEventListener("resize",d)},[]);let o=s?Ks(n,innerWidth,innerHeight):null,r=o?{left:`${o.x}px`,top:`${o.y}px`,width:`${o.w}px`,height:`${o.h}px`,transform:"none"}:void 0,l=d=>u=>{if(u.button!==0||!s||d==="move"&&u.target?.closest?.("button,select,input,textarea,a,label,summary"))return;let p=t.current;if(!p)return;let g=p.getBoundingClientRect(),h={x:u.clientX,y:u.clientY,g:{x:g.left,y:g.top,w:g.width,h:g.height}},k=u.currentTarget;try{k.setPointerCapture(u.pointerId)}catch{}let x=null,E=v=>{let y={...h.g},I=v.clientX-h.x,M=v.clientY-h.y;d==="move"?(y.x+=I,y.y+=M):(d!=="b"&&(y.w=Math.min(y.w+I,innerWidth-y.x)),d!=="r"&&(y.h=Math.min(y.h+M,innerHeight-y.y))),x=Ks(y,innerWidth,innerHeight),x&&a(x)},_=()=>{k.removeEventListener("pointermove",E),k.removeEventListener("pointerup",_),k.removeEventListener("pointercancel",_),x&&Rl(x)};k.addEventListener("pointermove",E),k.addEventListener("pointerup",_),k.addEventListener("pointercancel",_),d==="move"&&u.preventDefault()};Q(()=>{let d=t.current?.querySelector(".mm-top");if(!d)return;let u=l("move");return d.addEventListener("pointerdown",u),()=>d.removeEventListener("pointerdown",u)});let m=Le.chatId.value,c=Le.rooms.value,f={rooms:c,onRoom:d=>{Le.chatId.value=d,Tl(d)},theme:Le.theme.value,onTheme:()=>{Le.theme.value=Le.theme.value==="dark"?"light":"dark",Al(Le.theme.value)},version:"0.39.10-lite.1",twin:Le.twin.value};return e(z,{children:[e("div",{id:"backdrop",onClick:Ot}),e("section",{id:"panel",ref:t,role:"dialog","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC","aria-modal":"true",style:r,"data-placed":o?"true":void 0,children:[m?e(Os,{chatId:m,roomName:c.find(d=>d.id===m)?.name,startTab:Le.startTab.value,onClose:Ot,host:f},m):e("div",{class:"mm-none",children:[e("p",{children:"\uAE30\uC5B5\uC744 \uBCFC \uCC44\uD305\uBC29\uC774 \uC5C6\uC5B4\uC694. \uB9C8\uB9AC\uB098\uB77C\uC5D0\uC11C \uCC44\uD305\uBC29\uC744 \uC5F0 \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694."}),e("button",{class:"btn",onClick:Ot,children:"\uB2EB\uAE30"})]}),o&&e(z,{children:[e("div",{class:"resize-edge resize-r","aria-hidden":"true",onPointerDown:l("r")}),e("div",{class:"resize-edge resize-b","aria-hidden":"true",onPointerDown:l("b")}),e("div",{class:"resize-grip",title:"\uB04C\uC5B4\uC11C \uD06C\uAE30 \uBC14\uAFB8\uAE30","aria-hidden":"true",onPointerDown:l("rb")})]})]})]})}function kd({root:t}){let[n,a]=w(null);if(Q(()=>{let o=0,r=()=>{clearTimeout(o),o=window.setTimeout(()=>{if(Le.open.value||Le.pick.value)return a(null);let m=window.getSelection?.();if(m?.anchorNode&&t.host.contains(m.anchorNode))return a(null);let c=Ll();if(!c)return a(null);let f=c.rect,d=f.top-52>=8?f.top-52:f.bottom+8;a({picked:c.picked,x:Math.max(8,Math.min(innerWidth-260,f.right-240)),y:Math.max(8,Math.min(innerHeight-60,d))})},120)},l=()=>a(null);return document.addEventListener("selectionchange",r),addEventListener("scroll",l,!0),()=>{document.removeEventListener("selectionchange",r),removeEventListener("scroll",l,!0),clearTimeout(o)}},[]),!n||Le.open.value)return null;let s=o=>o.preventDefault(),i=()=>{let o=n.picked;if(a(null),wa()!==o.chatId)return ae("\uCC44\uD305\uBC29\uC774 \uBC14\uB00C\uC5C8\uC5B4\uC694. \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694.","error");Le.pick.value=o};return e("div",{class:"mm-pick",style:{left:`${n.x}px`,top:`${n.y}px`},onMouseDown:s,onTouchStart:s,children:e("button",{class:"btn small primary",onClick:i,children:"\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC"})})}function xd({root:t}){let n=Le.theme.value;Q(()=>{t.host.setAttribute("data-theme",n),Xt?.setAttribute("data-theme",n)},[n]);let a=Le.pick.value;return e(z,{children:[Le.open.value&&e(yd,{}),a&&e(xl,{picked:a,onClose:()=>Le.pick.value=null,onShow:s=>{Le.pick.value=null,Le.chatId.value=a.chatId,Ca(s)}}),e(kd,{root:t}),e(Uo,{}),e(Jo,{})]})}function wd(){let t=document.createElement("div");t.id="memory-library-lite",t.setAttribute("style","position:fixed!important;inset:0!important;z-index:2147483646!important;pointer-events:none!important;display:block!important;");let n=t.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=`${Fl}
${Nl}
${Pl}
${Ol}
${jl}`;let s=document.createElement("div");s.id="mm-root",n.append(a,s),(document.body||document.documentElement).append(t);let i=f=>{let d=f;d.type==="keydown"&&d.key==="Escape"&&!d.isComposing&&(d.preventDefault(),!os(d)&&Le.open.value&&Ot()),f.stopPropagation()};for(let f of["keydown","keypress","keyup"])n.addEventListener(f,i);let o=f=>{f.key!=="Escape"||f.isComposing||f.defaultPrevented||os(f)||Le.open.value&&Ot()};document.addEventListener("keydown",o);let r=Dl(()=>Le.open.value?Ot():Ca());Xt=r.button;let l={open:()=>Ca(),close:Ot,toggle:()=>Le.open.value?Ot():Ca(),isOpen:()=>Le.open.value,launcher:r.button,edition:"lite",version:"0.39.10-lite.1"},m=()=>{let f=Hs();f&&f.style.display!=="none"&&(f.style.display="none"),Xt&&!Xt.isConnected&&(document.body||document.documentElement).append(Xt),f&&window.memoryModuleLibrary!==l&&(window.memoryModuleLibrary=l)};window.memoryModuleLibrary=l,m();let c=new MutationObserver(m);return c.observe(document.body||document.documentElement,{childList:!0}),Pa(e(xd,{root:n}),s),window.dispatchEvent(new CustomEvent("memory-module:ready",{detail:{launcher:r.button}})),()=>{c.disconnect(),document.removeEventListener("keydown",o),Pa(null,s),r.dispose(),t.remove(),window.memoryModuleLibrary===l&&delete window.memoryModuleLibrary}}(()=>{window.memoryModuleLibrary?.dispose?.();let t=wd();window.memoryModuleLibrary&&(window.memoryModuleLibrary.dispose=t);try{typeof marinara=="object"&&typeof marinara?.onCleanup=="function"&&marinara.onCleanup(t)}catch{}})();})();
