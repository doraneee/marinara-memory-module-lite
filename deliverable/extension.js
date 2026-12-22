/* 기억 서재 · 라이트판 — 마리나라 엔진용 기억 모듈(비공식)의 화면. MIT License, 원작 Copyright (c) 2026 tlsiddl (github.com/tlsiddl/marinara-memory-module). 함께 묶음: Preact (MIT, (c) 2015-present Jason Miller), @preact/signals (MIT, (c) 2022-present Preact Team). */
"use strict";(()=>{var Yl=Object.defineProperty;var Ql=(t,n,a)=>n in t?Yl(t,n,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[n]=a;var Xs=(t,n,a)=>Ql(t,typeof n!="symbol"?n+"":n,a);var Hn,Ee,no,Fa,Ft,Zs,ao,so,Da,On,wn,oo,Na,La,Ia,io,zn={},qn=[],Xl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Vn=Array.isArray;function Tt(t,n){for(var a in n)t[a]=n[a];return t}function Pa(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function Oa(t,n,a){var s,i,o,r={};for(o in n)o=="key"?s=n[o]:o=="ref"?i=n[o]:r[o]=n[o];if(arguments.length>2&&(r.children=arguments.length>3?Hn.call(arguments,2):a),typeof t=="function"&&t.defaultProps!=null)for(o in t.defaultProps)r[o]===void 0&&(r[o]=t.defaultProps[o]);return jn(t,r,s,i,null)}function jn(t,n,a,s,i){var o={type:t,props:n,key:a,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++no,__i:-1,__u:0};return i==null&&Ee.vnode!=null&&Ee.vnode(o),o}function z(t){return t.children}function on(t,n){this.props=t,this.context=n}function Wt(t,n){if(n==null)return t.__?Wt(t.__,t.__i+1):null;for(var a;n<t.__k.length;n++)if((a=t.__k[n])!=null&&a.__e!=null)return a.__e;return typeof t.type=="function"?Wt(t):null}function Zl(t){if(t.__P&&t.__d){var n=t.__v,a=n.__e,s=[],i=[],o=Tt({},n);o.__v=n.__v+1,Ee.vnode&&Ee.vnode(o),ja(t.__P,o,n,t.__n,t.__P.namespaceURI,32&n.__u?[a]:null,s,a??Wt(n),!!(32&n.__u),i),o.__v=n.__v,o.__.__k[o.__i]=o,po(s,o,i),n.__e=n.__=null,o.__e!=a&&lo(o)}}function lo(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(n){if(n!=null&&n.__e!=null)return t.__e=t.__c.base=n.__e}),lo(t)}function Ra(t){(!t.__d&&(t.__d=!0)&&Ft.push(t)&&!Bn.__r++||Zs!=Ee.debounceRendering)&&((Zs=Ee.debounceRendering)||ao)(Bn)}function Bn(){try{for(var t,n=1;Ft.length;)Ft.length>n&&Ft.sort(so),t=Ft.shift(),n=Ft.length,Zl(t)}finally{Ft.length=Bn.__r=0}}function ro(t,n,a,s,i,o,r,l,m,c,u){var d,f,p,g,v,k,w=s&&s.__k||qn,D=n.length;for(m=er(a,n,w,m,D),d=0;d<D;d++)(p=a.__k[d])!=null&&(f=p.__i!=-1&&w[p.__i]||zn,p.__i=d,k=ja(t,p,f,i,o,r,l,m,c,u),g=p.__e,p.ref&&f.ref!=p.ref&&(f.ref&&za(f.ref,null,p),u.push(p.ref,p.__c||g,p)),v==null&&g!=null&&(v=g),4&p.__u?(m=co(p,m,t),f.__e&&(f.__e=null)):typeof p.type=="function"&&k!==void 0?m=k:g&&(m=g.nextSibling),p.__u&=-7);return a.__e=v,m}function er(t,n,a,s,i){var o,r,l,m,c,u=a.length,d=u,f=0;for(t.__k=new Array(i),o=0;o<i;o++)(r=n[o])!=null&&typeof r!="boolean"&&typeof r!="function"?(typeof r=="string"||typeof r=="number"||typeof r=="bigint"||r.constructor==String?r=t.__k[o]=jn(null,r,null,null,null):Vn(r)?r=t.__k[o]=jn(z,{children:r},null,null,null):r.constructor===void 0&&r.__b>0?r=t.__k[o]=jn(r.type,r.props,r.key,r.ref?r.ref:null,r.__v):t.__k[o]=r,m=o+f,r.__=t,r.__b=t.__b+1,l=null,(c=r.__i=tr(r,a,m,d))!=-1&&(d--,(l=a[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>u?f--:i<u&&f++),typeof r.type!="function"&&(r.__u|=4)):c!=m&&(c==m-1?f--:c==m+1?f++:(c>m?f--:f++,r.__u|=4))):t.__k[o]=null;if(d)for(o=0;o<u;o++)(l=a[o])!=null&&(2&l.__u)==0&&(l.__e==s&&(s=Wt(l)),fo(l,l));return s}function co(t,n,a){var s,i;if(typeof t.type=="function"){for(s=t.__k,i=0;s&&i<s.length;i++)s[i]&&(s[i].__=t,n=co(s[i],n,a));return n}t.__e!=n&&(n&&t.type&&!n.parentNode&&(n=Wt(t)),n=a.insertBefore(t.__e,n||null));do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function tr(t,n,a,s){var i,o,r,l=t.key,m=t.type,c=n[a],u=c!=null&&(2&c.__u)==0;if(c===null&&l==null||u&&l==c.key&&m==c.type)return a;if(s>(u?1:0)){for(i=a-1,o=a+1;i>=0||o<n.length;)if((c=n[r=i>=0?i--:o++])!=null&&(2&c.__u)==0&&l==c.key&&m==c.type)return r}return-1}function eo(t,n,a){n[0]=="-"?t.setProperty(n,a??""):t[n]=a==null?"":typeof a!="number"||Xl.test(n)?a:a+"px"}function Pn(t,n,a,s,i){var o,r;e:if(n=="style")if(typeof a=="string")t.style.cssText=a;else{if(typeof s=="string"&&(t.style.cssText=s=""),s)for(n in s)a&&n in a||eo(t.style,n,"");if(a)for(n in a)s&&a[n]==s[n]||eo(t.style,n,a[n])}else if(n[0]=="o"&&n[1]=="n")o=n!=(n=n.replace(oo,"$1")),r=n.toLowerCase(),n=r in t||n=="onFocusOut"||n=="onFocusIn"?r.slice(2):n.slice(2),t.l||(t.l={}),t.l[n+o]=a,a?s?a[wn]=s[wn]:(a[wn]=Na,t.addEventListener(n,o?Ia:La,o)):t.removeEventListener(n,o?Ia:La,o);else{if(i=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in t)try{t[n]=a??"";break e}catch{}typeof a=="function"||(a==null||a===!1&&n[4]!="-"?t.removeAttribute(n):t.setAttribute(n,n=="popover"&&a==1?"":a))}}function to(t){return function(n){if(this.l){var a=this.l[n.type+t];if(n[On]==null)n[On]=Na++;else if(n[On]<a[wn])return;return a(Ee.event?Ee.event(n):n)}}}function ja(t,n,a,s,i,o,r,l,m,c){var u,d,f,p,g,v,k,w,D,S,y,x,A,T,M,P,B=n.type;if(n.constructor!==void 0)return null;128&a.__u&&(m=!!(32&a.__u),o=[l=n.__e=a.__e]),(u=Ee.__b)&&u(n);e:if(typeof B=="function"){d=r.length;try{if(D=n.props,S=B.prototype&&B.prototype.render,y=(u=B.contextType)&&s[u.__c],x=u?y?y.props.value:u.__:s,a.__c?w=(f=n.__c=a.__c).__=f.__E:(S?n.__c=f=new B(D,x):(n.__c=f=new on(D,x),f.constructor=B,f.render=ar),y&&y.sub(f),f.state||(f.state={}),f.__n=s,p=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&B.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Tt({},f.__s)),Tt(f.__s,B.getDerivedStateFromProps(D,f.__s))),g=f.props,v=f.state,f.__v=n,p)S&&B.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(S&&B.getDerivedStateFromProps==null&&D!==g&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(D,x),n.__v==a.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(D,f.__s,x)===!1){n.__v!=a.__v&&(f.props=D,f.state=f.__s,f.__d=!1),n.__e=a.__e,n.__k=a.__k,n.__k.some(function($){$&&($.__=n)}),qn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&r.push(f),l=Wt(a);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(D,f.__s,x),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(g,v,k)})}if(f.context=x,f.props=D,f.__P=t,f.__e=!1,A=Ee.__r,T=0,S)f.state=f.__s,f.__d=!1,A&&A(n),u=f.render(f.props,f.state,f.context),qn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,A&&A(n),u=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++T<25);f.state=f.__s,f.getChildContext!=null&&(s=Tt(Tt({},s),f.getChildContext())),S&&!p&&f.getSnapshotBeforeUpdate!=null&&(k=f.getSnapshotBeforeUpdate(g,v)),M=u!=null&&u.type===z&&u.key==null?uo(u.props.children):u,l=ro(t,Vn(M)?M:[M],n,a,s,i,o,r,l,m,c),f.base=n.__e,n.__u&=-161,f.__h.length&&r.push(f),w&&(f.__E=f.__=null)}catch($){if(r.length=d,n.__v=null,m||o!=null){if($.then){for(n.__u|=m?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),n.__e=l}else if(o!=null)for(P=o.length;P--;)Pa(o[P])}else n.__e=a.__e;n.__k==null&&(n.__k=a.__k||[]),$.then||mo(n),Ee.__e($,n,a)}}else o==null&&n.__v==a.__v?(n.__k=a.__k,n.__e=a.__e):l=n.__e=nr(a.__e,n,a,s,i,o,r,m,c);return(u=Ee.diffed)&&u(n),128&n.__u?void 0:l}function mo(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(mo))}function po(t,n,a){for(var s=0;s<a.length;s++)za(a[s],a[++s],a[++s]);Ee.__c&&Ee.__c(n,t),t.some(function(i){try{t=i.__h,i.__h=[],t.some(function(o){o.call(i)})}catch(o){Ee.__e(o,i.__v)}})}function uo(t){return typeof t!="object"||t==null||t.__b>0?t:Vn(t)?t.map(uo):t.constructor!==void 0?null:Tt({},t)}function nr(t,n,a,s,i,o,r,l,m){var c,u,d,f,p,g,v,k=a.props||zn,w=n.props,D=n.type;if(D=="svg"?i="http://www.w3.org/2000/svg":D=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((p=o[c])&&"setAttribute"in p==!!D&&(D?p.localName==D:p.nodeType==3)){t=p,o[c]=null;break}}if(t==null){if(D==null)return document.createTextNode(w);t=document.createElementNS(i,D,w.is&&w),l&&(Ee.__m&&Ee.__m(n,o),l=!1),o=null}if(D==null)k===w||l&&t.data==w||(t.data=w);else{if(o=D=="textarea"&&w.defaultValue!=null?null:o&&Hn.call(t.childNodes),!l&&o!=null)for(k={},c=0;c<t.attributes.length;c++)k[(p=t.attributes[c]).name]=p.value;for(c in k)p=k[c],c=="dangerouslySetInnerHTML"?d=p:c=="children"||c in w||c=="value"&&"defaultValue"in w||c=="checked"&&"defaultChecked"in w||Pn(t,c,null,p,i);for(c in w)p=w[c],c=="children"?f=p:c=="dangerouslySetInnerHTML"?u=p:c=="value"?g=p:c=="checked"?v=p:l&&typeof p!="function"||k[c]===p||Pn(t,c,p,k[c],i);if(u)l||d&&(u.__html==d.__html||u.__html==t.innerHTML)||(t.innerHTML=u.__html),n.__k=[];else if(d&&(t.innerHTML=""),ro(n.type=="template"?t.content:t,Vn(f)?f:[f],n,a,s,D=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,r,o?o[0]:a.__k&&Wt(a,0),l,m),o!=null)for(c=o.length;c--;)Pa(o[c]);l&&D!="textarea"||(c="value",D=="progress"&&g==null?t.removeAttribute("value"):g!=null&&(g!==t[c]||D=="progress"&&!g||D=="option"&&g!=k[c])&&Pn(t,c,g,k[c],i),c="checked",v!=null&&v!=t[c]&&Pn(t,c,v,k[c],i))}return t}function za(t,n,a){try{if(typeof t=="function"){var s=typeof t.__u=="function";s&&t.__u(),s&&n==null||(t.__u=t(n))}else t.current=n}catch(i){Ee.__e(i,a)}}function fo(t,n,a){var s,i;if(Ee.unmount&&Ee.unmount(t),(s=t.ref)&&(s.current&&s.current!=t.__e||za(s,null,n)),(s=t.__c)!=null){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(o){Ee.__e(o,n)}s.base=s.__P=s.__n=null}if(s=t.__k)for(i=0;i<s.length;i++)s[i]&&fo(s[i],n,a||typeof t.type!="function");a||Pa(t.__e),t.__c=t.__=t.__e=void 0}function ar(t,n,a){return this.constructor(t,a)}function qa(t,n,a){var s,i,o,r;n==document&&(n=document.documentElement),Ee.__&&Ee.__(t,n),i=(s=typeof a=="function")?null:a&&a.__k||n.__k,o=[],r=[],ja(n,t=(!s&&a||n).__k=Oa(z,null,[t]),i||zn,zn,n.namespaceURI,!s&&a?[a]:i?null:n.firstChild?Hn.call(n.childNodes):null,o,!s&&a?a:i?i.__e:n.firstChild,s,r),po(o,t,r),t.props.children=null}function go(t){function n(a){var s,i;return this.getChildContext||(s=new Set,(i={})[n.__c]=this,this.getChildContext=function(){return i},this.componentWillUnmount=function(){s=null},this.shouldComponentUpdate=function(o){this.props.value!=o.value&&s.forEach(function(r){r.__e=!0,Ra(r)})},this.sub=function(o){s.add(o);var r=o.componentWillUnmount;o.componentWillUnmount=function(){s&&s.delete(o),r&&r.call(o)}}),a.children}return n.__c="__cC"+io++,n.__=t,n.Provider=n.__l=(n.Consumer=function(a,s){return a.children(s)}).contextType=n,n}Hn=qn.slice,Ee={__e:function(t,n,a,s){for(var i,o,r;n=n.__;)if((i=n.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(t)),r=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(t,s||{}),r=i.__d),r)return i.__E=i}catch(l){t=l}throw t}},no=0,Fa=function(t){return t!=null&&t.constructor===void 0},on.prototype.setState=function(t,n){var a;a=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Tt({},this.state),typeof t=="function"&&(t=t(Tt({},a),this.props)),t&&Tt(a,t),t!=null&&this.__v&&(n&&this._sb.push(n),Ra(this))},on.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),Ra(this))},on.prototype.render=z,Ft=[],ao=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,so=function(t,n){return t.__v.__b-n.__v.__b},Bn.__r=0,Da=Math.random().toString(8),On="__d"+Da,wn="__a"+Da,oo=/(PointerCapture)$|Capture$/i,Na=0,La=to(!1),Ia=to(!0),io=0;var Ut,Ue,Ba,bo,Wn=0,_o=[],st=Ee,ho=st.__b,vo=st.__r,yo=st.diffed,ko=st.__c,xo=st.unmount,wo=st.__;function Cn(t,n){st.__h&&st.__h(Ue,t,Wn||n),Wn=0;var a=Ue.__H||(Ue.__H={__:[],__h:[]});return t>=a.__.length&&a.__.push({}),a.__[t]}function _(t){return Wn=1,sr($o,t)}function sr(t,n,a){var s=Cn(Ut++,2);if(s.t=t,!s.__c&&(s.__=[a?a(n):$o(void 0,n),function(l){var m=s.__N?s.__N[0]:s.__[0],c=s.t(m,l);m!==c&&(s.__N=[c,s.__[1]],s.__c.setState({}))}],s.__c=Ue,!Ue.__f)){var i=function(l,m,c){if(!s.__c.__H)return!0;var u=!1,d=s.__c.props!==l;if(s.__c.__H.__.some(function(p){if(p.__N){u=!0;var g=p.__[0];p.__=p.__N,p.__N=void 0,g!==p.__[0]&&(d=!0)}}),o){var f=o.call(this,l,m,c);return u?f||d:f}return!u||d};Ue.__f=!0;var o=Ue.shouldComponentUpdate,r=Ue.componentWillUpdate;Ue.componentWillUpdate=function(l,m,c){if(this.__e){var u=o;o=void 0,i(l,m,c),o=u}r&&r.call(this,l,m,c)},Ue.shouldComponentUpdate=i}return s.__N||s.__}function Z(t,n){var a=Cn(Ut++,3);!st.__s&&Ka(a.__H,n)&&(a.__=t,a.u=n,Ue.__H.__h.push(a))}function Va(t,n){var a=Cn(Ut++,4);!st.__s&&Ka(a.__H,n)&&(a.__=t,a.u=n,Ue.__h.push(a))}function Ae(t){return Wn=5,tt(function(){return{current:t}},[])}function tt(t,n){var a=Cn(Ut++,7);return Ka(a.__H,n)&&(a.__=t(),a.__H=n,a.__h=t),a.__}function So(t){var n=Ue.context[t.__c],a=Cn(Ut++,9);return a.c=t,n?(a.__==null&&(a.__=!0,n.sub(Ue)),n.props.value):t.__}function or(){for(var t;t=_o.shift();){var n=t.__H;if(t.__P&&n)try{n.__h.some(Kn),n.__h.some(Ha),n.__h=[]}catch(a){n.__h=[],st.__e(a,t.__v)}}}st.__b=function(t){Ue=null,ho&&ho(t)},st.__=function(t,n){t&&n.__k&&n.__k.__m&&(t.__m=n.__k.__m),wo&&wo(t,n)},st.__r=function(t){vo&&vo(t),Ut=0;var n=(Ue=t.__c).__H;n&&(Ba===Ue?(n.__h=[],Ue.__h=[],n.__.some(function(a){a.__N&&(a.__=a.__N),a.u=a.__N=void 0})):(n.__h.some(Kn),n.__h.some(Ha),n.__h=[],Ut=0)),Ba=Ue},st.diffed=function(t){yo&&yo(t);var n=t.__c;n&&n.__H&&(n.__H.__h.length&&(_o.push(n)!==1&&bo===st.requestAnimationFrame||((bo=st.requestAnimationFrame)||ir)(or)),n.__H.__.some(function(a){a.u&&(a.__H=a.u,a.u=void 0)})),Ba=Ue=null},st.__c=function(t,n){n.some(function(a){try{a.__h.some(Kn),a.__h=a.__h.filter(function(s){return!s.__||Ha(s)})}catch(s){n.some(function(i){i.__h&&(i.__h=[])}),n=[],st.__e(s,a.__v)}}),ko&&ko(t,n)},st.unmount=function(t){xo&&xo(t);var n,a=t.__c;a&&a.__H&&(a.__H.__.some(function(s){try{Kn(s)}catch(i){n=i}}),a.__H=void 0,n&&st.__e(n,a.__v))};var Co=typeof requestAnimationFrame=="function";function ir(t){var n,a=function(){clearTimeout(s),Co&&cancelAnimationFrame(n),setTimeout(t)},s=setTimeout(a,35);Co&&(n=requestAnimationFrame(a))}function Kn(t){var n=Ue,a=t.__c;typeof a=="function"&&(t.__c=void 0,a()),Ue=n}function Ha(t){var n=Ue;t.__c=t.__(),Ue=n}function Ka(t,n){return!t||t.length!==n.length||n.some(function(a,s){return a!==t[s]})}function $o(t,n){return typeof n=="function"?n(t):n}var lr=Symbol.for("preact-signals");function Yn(){if(Et>1)Et--;else{var t,n=!1;for((function(){var i=Jn;for(Jn=void 0;i!==void 0;){var o=i.S;if(o.v===i.v)for(var r=o.t;r!==void 0;r=r.x)r.i===i.i&&(r.i=o.i);i=i.o}})();Sn!==void 0;){var a=Sn;for(Sn=void 0,Un++;a!==void 0;){var s=a.u;if(a.u=void 0,a.f&=-3,!(8&a.f)&&To(a))try{a.c()}catch(i){n||(t=i,n=!0)}a=s}}if(Un=0,Et--,n)throw t}}function Ua(t){if(Et>0)return t();Wa=++rr,Et++;try{return t()}finally{Yn()}}var _n,Je=void 0;function Jt(t){var n=Je,a=_n;Je=void 0,_n=void 0;try{return t()}finally{Je=n,_n=a}}var Sn=void 0,Et=0,Un=0,rr=0,Wa=0,Jn=void 0,Gn=0;function Mo(t){if(Je!==void 0){var n=t.n;if(n===void 0||n.t!==Je)return n={i:0,S:t,p:Je.s,n:void 0,t:Je,e:void 0,x:void 0,r:n},Je.s!==void 0&&(Je.s.n=n),Je.s=n,t.n=n,32&Je.f&&t.S(n),n;if(n.i===-1)return n.i=0,n.n!==void 0&&(n.n.p=n.p,n.p!==void 0&&(n.p.n=n.n),n.p=Je.s,n.n=void 0,Je.s.n=n,Je.s=n),n}}function rt(t,n){this.v=t,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=n?.watched,this.Z=n?.unwatched,this.name=n?.name}rt.prototype.brand=lr;rt.prototype.h=function(){return!0};rt.prototype.S=function(t){var n=this,a=this.t;a!==t&&t.e===void 0&&(t.x=a,this.t=t,a!==void 0?a.e=t:Jt(function(){var s;(s=n.W)==null||s.call(n)}))};rt.prototype.U=function(t){var n=this;if(this.t!==void 0){var a=t.e,s=t.x;a!==void 0&&(a.x=s,t.e=void 0),s!==void 0&&(s.e=a,t.x=void 0),t===this.t&&(this.t=s,s===void 0&&Jt(function(){var i;(i=n.Z)==null||i.call(n)}))}};rt.prototype.subscribe=function(t){var n=this;return Yt(function(){var a=n.value;Jt(function(){return t(a)})},{name:"sub"})};rt.prototype.valueOf=function(){return this.value};rt.prototype.toString=function(){return this.value+""};rt.prototype.toJSON=function(){return this.value};rt.prototype.peek=function(){var t=this;return Jt(function(){return t.value})};Object.defineProperty(rt.prototype,"value",{get:function(){var t=Mo(this);return t!==void 0&&(t.i=this.i),this.v},set:function(t){if(t!==this.v){if(Un>100)throw new Error("Cycle detected");(function(a){Et!==0&&Un===0&&a.l!==Wa&&(a.l=Wa,Jn={S:a,v:a.v,i:a.i,o:Jn})})(this),this.v=t,this.i++,Gn++,Et++;try{for(var n=this.t;n!==void 0;n=n.x)n.t.N()}finally{Yn()}}}});function ft(t,n){return new rt(t,n)}function To(t){for(var n=t.s;n!==void 0;n=n.n)if(n.S.i!==n.i||!n.S.h()||n.S.i!==n.i)return!0;return!1}function Eo(t){for(var n=t.s;n!==void 0;n=n.n){var a=n.S.n;if(a!==void 0&&(n.r=a),n.S.n=n,n.i=-1,n.n===void 0){t.s=n;break}}}function Ao(t){for(var n=t.s,a=void 0;n!==void 0;){var s=n.p;n.i===-1?(n.S.U(n),s!==void 0&&(s.n=n.n),n.n!==void 0&&(n.n.p=s)):a=n,n.S.n=n.r,n.r!==void 0&&(n.r=void 0),n=s}t.s=a}function Gt(t,n){rt.call(this,void 0,n),this.x=t,this.s=void 0,this.g=Gn-1,this.f=4}Gt.prototype=new rt;Gt.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Gn))return!0;if(this.g=Gn,this.f|=1,this.i>0&&!To(this))return this.f&=-2,!0;var t=Je;try{Eo(this),Je=this;var n=this.x();(16&this.f||this.v!==n||this.i===0)&&(this.v=n,this.f&=-17,this.i++)}catch(a){this.v=a,this.f|=16,this.i++}return Je=t,Ao(this),this.f&=-2,!0};Gt.prototype.S=function(t){if(this.t===void 0){this.f|=36;for(var n=this.s;n!==void 0;n=n.n)n.S.S(n)}rt.prototype.S.call(this,t)};Gt.prototype.U=function(t){if(this.t!==void 0&&(rt.prototype.U.call(this,t),this.t===void 0)){this.f&=-33;for(var n=this.s;n!==void 0;n=n.n)n.S.U(n)}};Gt.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var t=this.t;t!==void 0;t=t.x)t.t.N()}};Object.defineProperty(Gt.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var t=Mo(this);if(this.h(),t!==void 0&&(t.i=this.i),16&this.f)throw this.v;return this.v}});function Qn(t,n){return new Gt(t,n)}function Do(t){var n=t.j;if(t.j=void 0,typeof n=="function"){Et++;var a=Je;Je=void 0;try{n()}catch(s){throw t.x=void 0,t.f&=-2,t.f|=8,Ja(t),s}finally{Je=a,Yn()}}}function Ja(t){for(var n=t.s;n!==void 0;n=n.n)n.S.U(n);t.s=void 0,Do(t)}function cr(t){if(Je!==this)throw new Error("Out-of-order effect");Ao(this),Je=t,this.f&=-2;try{8&this.f&&Ja(this)}finally{Yn()}}function ln(t,n){this.x=t,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=n?.name,_n&&_n.push(this)}ln.prototype.c=function(){var t=this.S();try{if(8&this.f||this.x===void 0)return;var n=this.x();typeof n=="function"&&(this.j=n)}finally{t()}};ln.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,Do(this),Eo(this),Et++;var t=Je;return Je=this,cr.bind(this,t)};ln.prototype.N=function(){2&this.f||(this.f|=2,this.u=Sn,Sn=this)};ln.prototype.d=function(){this.x=void 0,this.f|=8,1&this.f||Ja(this)};ln.prototype.dispose=function(){this.d()};function Yt(t,n){var a=new ln(t,n);try{a.c()}catch(i){throw a.d(),i}var s=a.d.bind(a);return s[Symbol.dispose]=s,s}var Lo,Zn,Xn,mr=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__;var Io=[];Yt(function(){Lo=this.N})();function Qt(t,n){Ee[t]=n.bind(null,Ee[t]||function(){})}function $n(t){if(Xn){var n=Xn;Xn=void 0,n()}Xn=t&&t.S()}function Ro(t){var n=this,a=t.data,s=ur(a);s.name="ReactiveDom",s.value=a;var i=tt(function(){for(var l=n,m=n.__v;m=m.__;)if(m.__c){m.__c.__$f|=4;break}var c=Qn(function(){var p=s.value.value;return p===0?0:p===!0?"":p||""}),u=Qn(function(){return!Array.isArray(c.value)&&!Fa(c.value)}),d=Yt(function(){if(this.N=Fo,u.value){var p=c.value;l.__v&&l.__v.__e&&l.__v.__e.nodeType===3&&(l.__v.__e.data=p)}}),f=n.__$u.d;return n.__$u.d=function(){d(),f.call(this)},[u,c]},[]),o=i[0],r=i[1];return o.value?r.peek():r.value}Ro.displayName="ReactiveTextNode";Object.defineProperties(rt.prototype,{constructor:{configurable:!0,value:Oa(z,null).constructor},type:{configurable:!0,value:Ro},props:{configurable:!0,get:function(){var t=this;return{data:{get value(){return t.value}}}}},__b:{configurable:!0,value:1}});Qt("__b",function(t,n){if($n(),Zn=void 0,typeof n.type=="string"){var a,s=n.props;for(var i in s)if(i!=="children"){var o=s[i];o instanceof rt&&(a||(n.__np=a={}),a[i]=o,s[i]=o.peek())}}t(n)});Qt("__r",function(t,n){if(t(n),n.type!==z){$n();var a,s=n.__c;s&&(s.__$f&=-2,(a=s.__$u)===void 0&&(s.__$u=a=(function(i,o){var r;return Yt(function(){r=this},{name:o}),r.c=i,r})((function(i){return function(){var o;mr&&((o=this.y)==null||o.call(this)),i.__$f|=1,i.setState({})}})(s),typeof n.type=="function"?n.type.displayName||n.type.name:""))),Zn=s,$n(a)}});Qt("__e",function(t,n,a,s){$n(),Zn=void 0,t(n,a,s)});Qt("diffed",function(t,n){$n(),Zn=void 0;var a;if(typeof n.type=="string"&&(a=n.__e)){var s=n.__np,i=n.props,o=a.U;if(o)for(var r in o){var l=o[r];l===void 0||s&&r in s||(l.d(),o[r]=void 0)}if(s){o||(o={},a.U=o);for(var m in s){var c=o[m],u=s[m];c===void 0?(c=pr(a,m,u,i),o[m]=c):c.o(u,i)}}}t(n)});function pr(t,n,a,s){var i=n in t&&t.ownerSVGElement===void 0,o=ft(a);return{o:function(r,l){o.value=r,s=l},d:Yt(function(){this.N=Fo;var r=o.value.value;s[n]!==r&&(s[n]=r,i?t[n]=r:r!=null&&(r!==!1||n[4]==="-")?t.setAttribute(n,r):t.removeAttribute(n))})}}Qt("unmount",function(t,n){if(typeof n.type=="string"){var a=n.__e;if(a){var s=a.U;if(s){a.U=void 0;for(var i in s){var o=s[i];o&&o.d()}}}var r=n.__np;if(r){var l=n.props;for(var m in r)l[m]=r[m]}n.__np=void 0}else{var c=n.__c;if(c){c.__$f|=8;var u=c.__$u;u&&(c.__$u=void 0,u.d());var d=c.__$m;if(d){c.__$m=void 0;for(var f;f=d.pop();)f[Symbol.dispose]&&f[Symbol.dispose]()}}}t(n)});Qt("__k",function(t){return Jt(t)});Qt("__h",function(t,n,a,s){s<3&&(n.__$f|=2),t(n,a,s)});on.prototype.shouldComponentUpdate=function(t,n){if(this.__R)return!0;var a=this.__$u,s=a&&a.s!==void 0;for(var i in n)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var o=2&this.__$f;if(!(s||o||4&this.__$f)||1&this.__$f)return!0}else if(!(s||4&this.__$f)||3&this.__$f)return!0;for(var r in t)if(r!=="__source"&&t[r]!==this.props[r])return!0;for(var l in this.props)if(!(l in t))return!0;return!1};function ur(t,n){return tt(function(){return ft(t,n)},[])}var fr=function(t){queueMicrotask(function(){queueMicrotask(t)})};function gr(){Ua(function(){for(var t;t=Io.shift();)Lo.call(t)})}function Fo(){Io.push(this)===1&&(Ee.requestAnimationFrame||fr)(gr)}var br=0;function e(t,n,a,s,i,o){n||(n={});var r,l,m=n;if("ref"in m)for(l in m={},n)l=="ref"?r=n[l]:m[l]=n[l];var c={type:t,props:m,key:a,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--br,__i:-1,__u:0,__source:i,__self:o};if(typeof t=="function"&&(r=t.defaultProps))for(l in r)m[l]===void 0&&(m[l]=r[l]);return Ee.vnode&&Ee.vnode(c),c}var No={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',moon:'<path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',library:'<path d="M6 3h12a2 2 0 0 1 2 2v16H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/><path d="M6 3v15h14M10 3v8l3-2 3 2V3"/>',archive:'<path d="M3 7h18v14H3zM2 3h20v4H2zM9 11h6"/>',folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11H3z"/>',book:'<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v16h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4zM12 5v16"/>',note:'<path d="M5 3h10l4 4v14H5zM15 3v5h4M8 12h8M8 16h6"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 6a8 8 0 0 1 14 6M4 12a8 8 0 0 0 14 6"/>',spark:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>',sparkle:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>',sparkles:'<path d="m10 4 1.8 4.9L17 11l-5.2 2.1L10 18l-1.8-4.9L3 11l5.2-2.1z"/><path d="M18 3v4M16 5h4M18 16v4M16 18h4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',ticket:'<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M15 7v10" stroke-dasharray="1.5 2"/>',trash:'<path d="M4 7h16M10 3h4M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',wand:'<path d="m4 20 11-11M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM19 11l.6 1.4L21 13l-1.4.6L19 15l-.6-1.4L17 13l1.4-.6z"/>',undo:'<path d="M9 8H4V3"/><path d="M4.5 8A8 8 0 1 1 6 16.5"/>',repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="1"/>',next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="m5 15 7-7 7 7"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',pin:'<path d="M9 3h6l-1 6 4 3v2H6v-2l4-3zM12 14v7"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',download:'<path d="M12 4v12M7 11l5 5 5-5M4 16v4h16v-4"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',toc:'<path d="M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11"/>',scan:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16"/>',more:'<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',moreH:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V4H4v12h4"/>',disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5"/>'};function j({name:t,size:n}){return e("svg",{class:"icon",viewBox:"0 0 24 24",width:n,height:n,fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:No[t]??No.note}})}var rn=ft([]),hr=1;function Ga(t){rn.value=rn.value.filter(n=>n.id!==t)}function oe(t,n="info",a){let s=hr++;rn.value=[...rn.value.slice(-3),{id:s,text:t,kind:n,action:a}],setTimeout(()=>Ga(s),n==="error"?7e3:a?6e3:3200)}function vt(t){oe(t instanceof Error?t.message:String(t),"error")}var ea=/^\d{4}-\d{2}-\d{2}$/,Po=t=>Date.parse(`${t}T00:00:00Z`);function vr(t,n){return ea.test(n)?t.map(a=>{if(!ea.test(a.date))return a;let s=Math.round((Po(a.date)-Po(n))/864e5),i=a.state==="shelved"&&s<0?"shelved":s<0?"overdue":s===0?"today":"ahead";return{...a,days:s,state:i}}):t}function Oo(t,n){if(!ea.test(n))return t;let a=typeof t.storyDate=="string"&&ea.test(t.storyDate)?t.storyDate:null,s=a&&a>n?a:n;return{...t,storyDate:s,...t.deadlines?{deadlines:vr(t.deadlines,s)}:{},...t.dates?{dates:{...t.dates,today:s}}:{}}}var Ya=["\uC77C","\uC6D4","\uD654","\uC218","\uBAA9","\uAE08","\uD1A0"],jo="(?:\\s*\\(\\s*[\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0]\\s*\\)|\\s*[\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0]\uC694\uC77C)?",yr=new RegExp(`^\\s*(\\d{4}|\\d{2})[-./](\\d{1,2})[-./](\\d{1,2})${jo}`),kr=new RegExp(`^\\s*(\\d{1,4})\\s*\uB144\\s*(\\d{1,2})\\s*\uC6D4\\s*(\\d{1,2})\\s*\uC77C(?!\\s*[\uCC28\uC9F8])${jo}`);function Qa(t,n,a){if(!Number.isInteger(t)||t<1||t>9999)return null;let s=new Date(Date.UTC(2e3,0,1));return s.setUTCFullYear(t,n-1,a),s.getUTCFullYear()===t&&s.getUTCMonth()===n-1&&s.getUTCDate()===a?s:null}var Xt=t=>String(t).padStart(2,"0");function xr(t,n,a,s){return t>=2e3&&t<=2099?`${Xt(t%100)}-${Xt(n)}-${Xt(a)} (${Ya[s]})`:`${t}\uB144 ${n}\uC6D4 ${a}\uC77C (${Ya[s]})`}function Xa(t){let n=String(t??""),a=n.match(yr)??n.match(kr);if(!a)return null;let s=a[1].length===2?2e3+Number(a[1]):Number(a[1]),i=Number(a[2]),o=Number(a[3]),r=Qa(s,i,o);return r?{y:s,m:i,d:o,iso:`${String(s).padStart(4,"0")}-${Xt(i)}-${Xt(o)}`,label:xr(s,i,o,r.getUTCDay()),raw:a[0].trim()}:null}var wr={\uC77C:0,\uC6D4:1,\uD654:2,\uC218:3,\uBAA9:4,\uAE08:5,\uD1A0:6},Cr=/^\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일(?!\s*[차째])(?:\s*\(\s*([일월화수목금토])\s*\)|\s*([일월화수목금토])요일|\s+([일월화수목금토])(?=$|[\s,·~)]))?/;function _r(t){let n=String(t??"");if(Xa(n))return null;let a=n.match(Cr);if(!a)return null;let s=Number(a[1]),i=Number(a[2]);if(s<1||s>12||i<1||i>31)return null;let o=a[3]??a[4]??a[5];return{m:s,d:i,week:o?wr[o]:null,raw:a[0].trim()}}function zo(t,n=null,a=new Date().getUTCFullYear()){let s=t.map(c=>Xa(c)),i=t.map((c,u)=>s[u]?null:_r(c));if(!i.some(Boolean))return s;let o=Xa(n),r=(c,u,d)=>Qa(c,u,d)?.getUTCDay()??-1,l=t.map(()=>null),m=null;for(let c=0;c<t.length;){if(s[c]&&(m=s[c]),!i[c]){c++;continue}let u=[],d=c;for(;d<t.length&&!s[d];d++)i[d]&&u.push(d);let f=[],p=0;u.forEach((D,S)=>{S>0&&i[D].m<i[u[S-1]].m-5&&p++,f.push(p)});let g=i[u[0]],v=i[u.at(-1)],k=d<t.length?s[d]:o,w;if(m)w=m.y+(g.m<m.m-5?1:0);else if(k)w=k.y-(v.m>k.m+5?1:0)-p;else{let D=u.flatMap((y,x)=>i[y].week!==null?[{...i[y],shift:f[x]}]:[]);w=a;let S=-1;if(D.length)for(let y=0;y<=30;y++)for(let x of y?[a-y,a+y]:[a]){let A=D.filter(T=>r(x+T.shift,T.m,T.d)===T.week).length;A>S&&(S=A,w=x)}}u.forEach((D,S)=>l[D]=w+f[S]),c=d}return t.map((c,u)=>{if(s[u])return s[u];let d=i[u],f=l[u];if(!d||f===null||f===void 0)return null;let p=Qa(f,d.m,d.d);return p?{y:f,m:d.m,d:d.d,iso:`${String(f).padStart(4,"0")}-${Xt(d.m)}-${Xt(d.d)}`,label:`${d.m}\uC6D4 ${d.d}\uC77C (${Ya[p.getUTCDay()]})`,raw:d.raw,yearless:!0}:null})}var Sr=[[/새벽|동틀/,"dawn"],[/늦은 밤|한밤|심야|자정|밤/,"night"],[/저녁|노을|해 질|해질/,"evening"],[/점심|정오|한낮|낮|오후/,"afternoon"],[/아침|오전/,"morning"]];function qo(t){let n=String(t??""),a=n.match(/(\d{1,2}):\d{2}/);if(a)return Number(a[1]);let s=null;for(let[i,o]of Sr){let r=n.search(i);r>=0&&(!s||r<s.at)&&(s={at:r,key:o})}return s?.key??"unknown"}function $r(t){return new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(t))}function Bo(){return $r(Date.now())}var Zt=class extends Error{constructor(a,s){super(a);Xs(this,"status");this.status=s}},Ho={"x-marinara-csrf":"1"},Mr=/\/lite\/|\/lite-|\/settings\/lite-/,es="\uC774 \uAE30\uB2A5\uC740 \uC11C\uBC84\uC5D0 \uC774 \uD654\uBA74\uACFC \uAC19\uC740 \uD310\uC758 \uB77C\uC774\uD2B8\uD310 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC788\uC5B4\uC57C \uC368\uC694. \uD55C\uB208\uC5D0 \uD0ED\uC758 \uC548\uB0B4\uB300\uB85C \uC11C\uBC84 \uBAA8\uB4C8\uC744 \uB9DE\uCDB0 \uC8FC\uC138\uC694.";function Za(t,n,a,s){let i=n?.error,o=t===404&&(!i||i==="Not Found"||/route .* not found/i.test(String(n?.message??"")));return o&&Mr.test(s)?es:typeof i=="string"&&i&&!o?i:t===404?"\uC11C\uBC84\uC5D0 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC5C6\uAC70\uB098 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC11C\uBC84\uC5D0 \uAE30\uC5B5 \uBAA8\uB4C8\uC744 \uC124\uCE58\uD588\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.":t===401?"\uB9C8\uB9AC\uB098\uB77C \uB85C\uADF8\uC778\uC774 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uACE0\uCCD0 \uB2E4\uC2DC \uB85C\uADF8\uC778\uD55C \uB4A4 \uAE30\uC5B5 \uC11C\uC7AC\uB97C \uC5F4\uC5B4 \uC8FC\uC138\uC694.":t===413?"\uBCF4\uB0B8 \uD30C\uC77C\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.":a.slice(0,200)||`\uC11C\uBC84 \uC624\uB958 (${t})`}async function cn(t,n,a,s){let i={method:t,credentials:"same-origin",cache:"no-store",headers:{...Ho}};s?(i.headers["content-type"]=s.type,i.body=s.body):t!=="GET"&&t!=="HEAD"&&(i.headers["content-type"]="application/json",i.body=JSON.stringify(a??{}));let o;try{o=await fetch(`/api${n}`,i)}catch{throw new Zt("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB9C8\uB9AC\uB098\uB77C\uAC00 \uB2E4\uC2DC \uCF1C\uC9C0\uB294 \uC911\uC774\uB77C\uBA74 \uC7A0\uC2DC \uB4A4\uC5D0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",0)}let r=await o.text(),l=null;try{l=r?JSON.parse(r):null}catch{l=null}if(!o.ok)throw new Zt(Za(o.status,l,r,n),o.status);if(l===null&&/^\s*</.test(r))throw new Zt(Za(404,null,"",n),404);return l}var Ct={get:t=>cn("GET",t),post:(t,n={})=>cn("POST",t,n),patch:(t,n)=>cn("PATCH",t,n),put:(t,n)=>cn("PUT",t,n),del:t=>cn("DELETE",t),sendFile:(t,n,a="application/x-memory-vectors")=>cn("POST",t,void 0,{body:n,type:a})};function Tr(t,n){if(!t)return n;let a=/filename\*=UTF-8''([^;]+)/i.exec(t);if(a)try{return decodeURIComponent(a[1].trim())}catch{}let s=/filename="?([^";]+)"?/i.exec(t);return s?s[1].trim():n}function Er(t,n){let a=URL.createObjectURL(t),s=document.createElement("a");s.href=a,s.download=n,s.rel="noopener",(document.body||document.documentElement).append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(a),6e4)}async function Vo(t,n="download.json"){let a;try{a=await fetch(`/api${t}`,{credentials:"same-origin",cache:"no-store",headers:{...Ho}})}catch{throw new Zt("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",0)}if(!a.ok){let s=await a.text().catch(()=>""),i=null;try{i=s?JSON.parse(s):null}catch{i=null}throw new Zt(Za(a.status,i,s,t),a.status)}Er(await a.blob(),Tr(a.headers.get("content-disposition"),n))}var ta="/memory-module",E={get:t=>Ct.get(`${ta}${t}`),post:(t,n={})=>Ct.post(`${ta}${t}`,n),patch:(t,n)=>Ct.patch(`${ta}${t}`,n),del:t=>Ct.del(`${ta}${t}`)},O=(t,n="")=>`/chats/${encodeURIComponent(t)}${n}`,ie=(t,n="")=>`/lite/chats/${encodeURIComponent(t)}${n}`,ye=encodeURIComponent;async function mn(){let t=a=>(Array.isArray(a)?a:[]).filter(s=>!!s&&typeof s.id=="string").map(s=>({id:s.id,name:String(s.name??s.id),...s.model?{model:String(s.model)}:{}}));try{let a=await Ct.get("/connections"),s=Array.isArray(a)?a:a?.connections;if(Array.isArray(s))return t(s)}catch{}let n=await E.get("/lite/connections");return t(n?.list)}var _t=[{key:"body",label:"\uAC89\uBAA8\uC2B5\xB7\uBAB8",to:"\uC73C\uB85C"},{key:"mind",label:"\uC131\uACA9\xB7\uC18D\uB9C8\uC74C",to:"\uC73C\uB85C"},{key:"habit",label:"\uBC84\uB987\xB7\uB9D0\uD22C",to:"\uB85C"},{key:"taste",label:"\uC88B\uC544\uD568\xB7\uC2EB\uC5B4\uD568",to:"\uC73C\uB85C"},{key:"past",label:"\uACFC\uAC70",to:"\uB85C"},{key:"bond",label:"\uAD00\uACC4\xB7\uC57D\uC18D",to:"\uC73C\uB85C"},{key:"life",label:"\uC0DD\uD65C\xB7\uBB3C\uAC74",to:"\uC73C\uB85C"}],At="\uC544\uC9C1 \uC548 \uB098\uB208 \uAC83",St={emotion:"\uAC10\uC815",state:"\uC0C1\uD0DC",promise:"\uC57D\uC18D",secret:"\uBE44\uBC00",pending:"\uBBF8\uD574\uACB0"},ns=["promise","emotion","state","secret","pending"],Ko={full:"\uC628\uC804\uD788 \uAE30\uC5B5",partial:"\uD750\uB9BF\uD558\uAC8C\uB9CC \uAE30\uC5B5",none:"\uAE30\uC5B5 \uBABB \uD568"},Wo={critical:"\uACB0\uC815\uC801",major:"\uC911\uC694",minor:"\uC791\uC74C"};var na={meal:"\uC2DD\uC0AC",wash:"\uC53B\uAE30",groom:"\uAFB8\uBC08",sleep:"\uC7A0\uB4E6",wake:"\uAE78",medicine:"\uC57D"},pn=50,We=t=>t?.job?.state==="running"||t?.sceneJob?.state==="running"||t?.notebookJob?.state==="running",aa=(t="")=>Math.round(t.length/1.5),ts=t=>t>=1e4?`${Math.round(t/1e3)}k`:t>=1e3?`${(t/1e3).toFixed(1)}k`:String(t||0);function Uo(t){let n=[t.thoughts?`\uC0DD\uAC01 ${ts(t.thoughts)} \uD3EC\uD568`:"",t.estimated?"\uC77C\uBD80 \uC5B4\uB9BC":""].filter(Boolean);return`\uC785\uB825 ${ts(t.input)}, \uCD9C\uB825 ${ts(t.output)} \uD1A0\uD070${n.length?` (${n.join(", ")})`:""}`}var Ar={setting:"\uC124\uC815\uB300\uB85C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694",small:"\uC9C0\uB09C \uC7A5\uBA74\uC774 \uB9CE\uC9C0 \uC54A\uC544\uC11C \uBAA9\uCC28\uB97C \uD1B5\uC9F8\uB85C \uC77D\uC5C8\uC5B4\uC694","no-meaning":"\uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC11C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694","thin-index":"\uB73B\uC73C\uB85C \uCC3E\uAE30 \uC0C9\uC778\uC774 \uB35C \uCC28\uC11C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694"};function as(t,n=!1){if(!t)return"";let a=i=>(i??0).toLocaleString("ko-KR"),s=t.prompt?` (\uC77D\uC740 \uAE00 ${a(t.prompt)}\uC790)`:"";return t.kind==="short"?`${n?"\uADF8":`\uC9C0\uB09C \uC7A5\uBA74 ${a(t.all)}\uAC1C`} \uAC00\uC6B4\uB370 \uAC00\uAE4C\uC6B4 ${a(t.shown)}\uAC1C\uC640 \uCC55\uD130 \uC81C\uBAA9\uB9CC \uC77D\uC5C8\uC5B4\uC694${s}.`:`${Ar[t.why??""]??"\uAC00\uAE4C\uC6B4 \uD6C4\uBCF4\uB97C \uCD94\uB9AC\uC9C0 \uBABB\uD574\uC11C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5C8\uC5B4\uC694"}${s}.`}function en(t,n){let a=n?.personas??t?.personas??[];return(t?.cast??n?.cast??[]).filter(s=>!a.includes(s)).length>=2}var Dt=t=>(t??[]).join(", "),ss=t=>t.split(`
`).map(n=>n.trim()).filter(Boolean);function Nt(t){return{who:t.by?`${t.by}${t.to?` \u2192 ${t.to}${t.toGuess?"(\uCD94\uC815)":""}`:""}`:t.kind==="narration"?"\uC11C\uC220":"\uB204\uAD70\uC9C0 \uBAA8\uB984",text:t.translation?`${t.text} (${t.translation})`:t.text}}function dn(t,n){return!t||typeof n!="number"?null:t.scenes.find(a=>n>=a.start&&n<=a.end)??null}function os(t,n){let a=i=>typeof i=="number"&&t.start<=i&&i<=t.end,s=[];for(let i of n){let o=a(i.openedAt?.number)?"\uC2DC\uC791":(i.closed?.evidence??[]).some(r=>a(r.number))?"\uB05D\uB0A8":[...i.evidence??[],...i.clues??[]].some(r=>a(r.number))||a(i.latest?.number)?"\uBC14\uB01C":"";o&&s.push({t:i,how:o})}return s}function sa(t){let n=[...t.evidence??[],...t.clues??[]].map(a=>a.number).filter(a=>typeof a=="number");return typeof t.latest?.number=="number"&&!(t.latest.by==="check"||t.latest.scene)&&n.push(t.latest.number),n.length?Math.max(...n):t.openedAt?.number??0}function oa(t,n){let a=t?.scenes?.coveredThrough??0;for(let s of n)for(let i of[...s.evidence??[],...s.clues??[]])(i.number??0)>a&&(a=i.number);return a}function ia(t){return t.state==="shelved"?`${-t.days}\uC77C \uC9C0\uB0A8, \uBCF4\uAD00 \uC911`:t.state==="overdue"?`${-t.days}\uC77C \uC9C0\uB0A8`:t.state==="today"?"\uC624\uB298":t.state==="ahead"?`D-${t.days}`:"\uC791\uC911 \uB0A0\uC9DC \uBAA8\uB984"}function la(t,n){let a=URL.createObjectURL(new Blob([n],{type:"application/json"})),s=document.createElement("a");s.href=a,s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e4)}function ra(t,n){let a=zo(t.map(s=>s.time),n??null);return new Map(t.map((s,i)=>[s.id,a[i]??null]))}var Pt=t=>String(t??"").toLowerCase().replace(/[\s"'“”‘’「」『』.,!?·~\-_()]/g,"");function is(t){let n=new Map,a=new Map;(t?.scenes??[]).forEach((s,i)=>a.set(s.id,i));for(let s of t?.scenes??[])if(!s.ooc)for(let i of s.lines??[]){let o=Pt(i.name);if(!o)continue;let r=n.get(o)??{name:i.name,scenes:[],now:null,nowScene:null};r.scenes.push(s.id),i.now&&(r.now=i.now,r.nowScene=s.id),n.set(o,r)}return[...n.values()].sort((s,i)=>(a.get(i.scenes.at(-1)??"")??-1)-(a.get(s.scenes.at(-1)??"")??-1))}function Jo(t,n,a){let s=o=>typeof o=="number"&&t.start<=o&&o<=t.end,i=[];for(let o of n)o.plan||o.mergedInto||!s(o.openedAt?.number??o.evidence?.[0]?.number)||(o.status!=="open"&&o.closed?.how&&!/에 합침/.test(o.closed.how)?i.push({t:o,text:o.closed.how,now:!1,end:dn(a,o.closed.at?.number??o.closed.evidence?.[0]?.number)}):o.status==="open"&&o.latest?.text&&(o.latest.number??0)>t.end&&i.push({t:o,text:o.latest.text,now:!0,end:dn(a,o.latest.number)}));return i.slice(0,3)}var Go=8,Mn=[{key:"dawn",label:"\uC0C8\uBCBD",from:0,to:5},{key:"morning",label:"\uC624\uC804",from:6,to:11},{key:"afternoon",label:"\uC624\uD6C4",from:12,to:17},{key:"evening",label:"\uC800\uB141",from:18,to:20},{key:"night",label:"\uBC24",from:21,to:23},{key:"unknown",label:"\uC2DC\uAC01 \uBAA8\uB984",from:-1,to:-1}];function Yo(t){let n=qo(t.time);return typeof n=="string"?n:(Mn.find(a=>n>=a.from&&n<=a.to)??Mn[Mn.length-1]).key}var Ot="\uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uBA3C\uC800 \uBC31\uC5C5 \uD0ED\uC5D0\uC11C '\uC9C0\uAE08 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.";var un=t=>document.getElementById("memory-library-lite")?.shadowRoot?.querySelector(t)??null,rs=go(null),W=()=>So(rs);function Pe(){let{ko:t}=W();return n=>t(n)||n||""}function Qe({text:t}){let{ko:n}=W(),a=n(t);return a&&a!==t?e("span",{class:"field-hint mem-ko",children:a}):null}function ne({children:t,tone:n}){return e("span",{class:`mem-tag${n?` ${n}`:""}`,children:t})}function nt({label:t,onClick:n}){return e("button",{class:"mem-more","aria-label":t,onClick:n,children:e(j,{name:"more"})})}function se(t){let n=e(z,{children:[e("b",{children:t.title}),t.count!==void 0&&e("span",{class:"mem-count",children:t.count})]});return t.open===void 0?e("section",{class:"mem-panel",children:[e("div",{class:"mem-panel-h",children:[n,t.tools]}),t.hint&&e("p",{class:"field-hint",children:t.hint}),t.children]}):e("details",{class:"mem-panel mem-fold",open:t.open,children:[e("summary",{class:"mem-panel-h",children:[n,t.tools,e(j,{name:"down"})]}),t.hint&&e("p",{class:"field-hint",children:t.hint}),t.children]})}var Qo=new Map;function ca(t){let[,n]=_(0),a=Qo.get(t.id)??t.open??!1;return e("details",{class:`mem-panel mem-fold mem-foldbox${t.class?` ${t.class}`:""}`,...t.attrs??{},open:a,onToggle:s=>{let i=s.currentTarget.open;i!==a&&(Qo.set(t.id,i),n(o=>o+1))},children:[e("summary",{class:"mem-panel-h",children:[t.title,t.count!==void 0&&t.count!==null&&e("span",{class:"mem-count",title:t.countLabel,"aria-label":t.countLabel,children:t.count}),e(j,{name:"down"})]}),a&&t.children]})}function $t({id:t}){let{info:n,act:a,chatId:s}=W(),i=n?.recallPrefs?.pinned.includes(t)??!1,o=n?.recallPrefs?.excluded.includes(t)??!1,r=l=>{a(()=>E.post(O(s,"/recall-prefs"),{id:t,action:l}),l==="pin"?i?"\uC911\uC694 \uD45C\uC2DC\uB97C \uD480\uC5C8\uC5B4\uC694.":"\uC911\uC694\uB85C \uD45C\uC2DC\uD588\uC5B4\uC694. \uAE30\uC5B5 \uCE78\uC5D0 \uBA3C\uC800 \uB4E4\uC5B4\uAC00\uC694.":o?"\uB2E4\uC2DC \uAE30\uC5B5 \uCE78\uC5D0 \uB123\uC5B4\uC694.":"\uAE30\uC5B5 \uCE78\uC5D0\uC11C \uBE90\uC5B4\uC694. \uAE30\uB85D\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.",["info"])};return e("span",{class:"mem-marks",children:[e("button",{class:`chip${i?" on":""}`,"aria-pressed":i,onClick:()=>r("pin"),title:"\uC815\uD574\uC9C4 \uD06C\uAE30 \uC548\uC5D0\uC11C \uAE30\uC5B5 \uCE78\uC5D0 \uBA3C\uC800 \uB123\uC5B4\uC694",children:[e(j,{name:"pin"}),"\uC911\uC694"]}),e("button",{class:`chip${o?" on":""}`,"aria-pressed":o,onClick:()=>r("exclude"),title:"\uC790\uB3D9\uC73C\uB85C\uB294 \uAE30\uC5B5 \uCE78\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694 (\uAE30\uB85D\uC740 \uB0A8\uC544\uC694)",children:"\uBE7C\uAE30"})]})}function Ge({scene:t,label:n}){let{openScene:a}=W(),s=Pe();return t?e("button",{class:"mem-link",onClick:()=>a(t.id),children:[e("span",{class:"mem-link-id",children:t.id}),e("span",{class:"mem-link-title",children:s(t.title)}),n&&e("small",{children:n})]}):null}function at({title:t,children:n}){return e("div",{class:"mem-empty",children:[e("b",{children:t}),n&&e("span",{class:"field-hint",children:n})]})}function tn({label:t,list:n,tone:a}){return n?.length?e("span",{class:"mem-people",children:[e("small",{children:t}),n.map(s=>e(ne,{tone:a,children:s},s))]}):null}function K(t){return e("label",{class:"field",children:[e("span",{class:"field-label",children:t.label}),t.long?e("textarea",{class:"textarea mem-area",rows:t.rows??3,value:t.value,placeholder:t.placeholder,maxLength:t.maxLength,onInput:n=>t.onValue(n.target.value)}):e("input",{class:"input",value:t.value,placeholder:t.placeholder,maxLength:t.maxLength,onInput:n=>t.onValue(n.target.value)}),t.hint&&e("span",{class:"field-hint",children:t.hint})]})}function pe(t){return e("label",{class:"field",children:[e("span",{class:"field-label",children:t.label}),e("select",{class:"select",value:t.value,onChange:n=>t.onChange(n.target.value),children:t.options.map(([n,a])=>e("option",{value:n,children:a},n))}),t.hint&&e("span",{class:"field-hint",children:t.hint})]})}function fn({src:t,fixes:n,onFixes:a}){let{ko:s}=W(),i=String(t??"").trim(),o=s(t);return!o||!i?null:e("label",{class:"field mem-kofix",children:[e("span",{class:"field-label",children:"\uD55C\uAD6D\uC5B4"}),e("textarea",{class:"textarea mem-area",rows:2,value:n[i]??o,onInput:r=>a({...n,[i]:r.target.value})}),e("span",{class:"field-hint",children:"\uACE0\uCE58\uBA74 \uC800\uC7A5\uD560 \uB54C \uC6D0\uB798 \uC5B8\uC5B4(\uC601\uC5B4 \xB7 \uC911\uAD6D\uC5B4) \uAE30\uC5B5\uB3C4 \uAC19\uC774 \uACE0\uCCD0\uC838\uC694."})]})}function ls(t,n,a){if(!(n==="quotes"||n==="loose")){if(typeof t=="string")a(t.trim());else if(Array.isArray(t))for(let s of t)ls(s,null,a);else if(t&&typeof t=="object")for(let[s,i]of Object.entries(t))ls(i,s,a)}}async function da(t,n,a,s){let i=new Set;ls(s,null,c=>i.add(c));let o=Object.entries(a).map(([c,u])=>({en:c,ko:u.trim()})).filter(c=>c.ko&&i.has(c.en)&&c.ko!==(n(c.en)??"").trim());if(!o.length)return s;let r=await E.post(O(t,"/translations/back"),{items:o}),l=new Map;(r.items??[]).forEach((c,u)=>{o[u]&&c?.en&&l.set(o[u].en,c.en)});let m=(c,u)=>u==="quotes"||u==="loose"?c:typeof c=="string"?l.get(c.trim())??c:Array.isArray(c)?c.map(d=>m(d,null)):c&&typeof c=="object"?Object.fromEntries(Object.entries(c).map(([d,f])=>[d,m(f,d)])):c;return m(s,null)}function ma({ids:t,label:n}){let{store:a}=W(),s=t.filter(i=>!!i);return s.length?e("span",{class:"mem-links",children:s.map(i=>e(Ge,{scene:a?.scenes.find(o=>o.id===i)??{id:i,title:""},label:n},i))}):null}var cs=t=>t.key==="Enter"&&!t.isComposing&&t.keyCode!==229,pa=[];function Xo(t){return pa.push(t),()=>{let n=pa.lastIndexOf(t);n>=0&&pa.splice(n,1)}}function ds(t){let n=pa.at(-1);return n?(n(t),!0):!1}var ua=[];function $e(t){let n=Ae(Symbol("sheet")).current,a=Ae(!1),s=Ae(!1),i=Ae(t);i.current=t;let o=()=>{let l=i.current;if(!(l.dirty==="auto"?a.current:l.dirty===!0))return l.onClose();s.current||(s.current=!0,ae("\uC800\uC7A5\uD558\uC9C0 \uC54A\uACE0 \uB2EB\uC744\uAE4C\uC694?",{body:"\uACE0\uCE5C \uB0B4\uC6A9\uC774 \uC0AC\uB77C\uC838\uC694.",ok:"\uB2EB\uAE30",danger:!0}).then(c=>{s.current=!1,c&&i.current.onClose()}))};Va(()=>{ua.push(n);let l=Xo(()=>{ua.at(-1)===n&&o()});return()=>{l();let m=ua.lastIndexOf(n);m>=0&&ua.splice(m,1)}},[]);let r=()=>{a.current=!0};return e("div",{class:`sheet-backdrop${t.layer?` ${t.layer}`:""}`,onClick:l=>{l.target===l.currentTarget&&o()},children:e("div",{class:`sheet${t.full?" full":""}${t.cover?" is-cover":""}`,role:"dialog","aria-modal":"true",children:[e("div",{class:"sheet-head",children:[e("div",{class:"sheet-title",children:t.title}),t.actions,!t.lock&&e("button",{class:"icon-btn","aria-label":"\uB2EB\uAE30",onClick:o,children:e(j,{name:"close"})})]}),e("div",{class:"sheet-body",onInput:t.dirty==="auto"?r:void 0,onChange:t.dirty==="auto"?r:void 0,children:t.children}),t.footer&&e("div",{class:"sheet-foot",children:t.footer})]})})}var ms=ft(null);function ae(t,n={}){return new Promise(a=>{ms.value={title:t,body:n.body,ok:n.ok??"\uD655\uC778",danger:n.danger,resolve:a}})}function Zo(){let t=ms.value;if(!t)return null;let n=a=>{ms.value=null,t.resolve(a)};return e($e,{title:t.title,onClose:()=>n(!1),layer:"is-confirm",children:[t.body&&e("p",{style:{color:"var(--ink-2)",lineHeight:1.6,marginBottom:"16px"},children:t.body}),e("div",{class:"btn-row",style:{justifyContent:"flex-end"},children:[e("button",{class:"btn ghost",onClick:()=>n(!1),children:"\uCDE8\uC18C"}),e("button",{class:`btn ${t.danger?"danger":"primary"}`,onClick:()=>n(!0),children:t.ok})]})]})}function ei(){return e("div",{class:"toast-wrap","aria-live":"polite",children:rn.value.map(t=>e("div",{class:`toast${t.kind==="error"?" error":""}${t.action?" has-action":""}`,role:t.kind==="error"?"alert":"status",children:[e("span",{children:t.text}),t.action&&e("button",{class:"toast-act",onClick:()=>{Ga(t.id),t.action.run()},children:t.action.label})]},t.id))})}function ct(t){return e("div",{class:"toggle-row",children:[e("div",{class:"toggle-text",children:[e("div",{children:t.label}),t.hint&&e("div",{class:"toggle-hint",children:t.hint})]}),e("button",{class:"switch",role:"switch","aria-checked":t.checked,"aria-label":typeof t.label=="string"?t.label:void 0,onClick:()=>t.onChange(!t.checked)})]})}function ga(t){return e("div",{class:"segmented",role:"group","aria-label":t.label,children:t.options.map(([n,a])=>e("button",{type:"button","aria-pressed":t.value===n,onClick:()=>t.onChange(n),children:a},n))})}function ba(t){return Dr(t,!1).then(n=>n[0]??null)}var fa=null;function Dr(t,n=!0){return new Promise(a=>{fa?.remove();let s=document.createElement("input");s.type="file",s.accept=t,s.multiple=n,s.tabIndex=-1,s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-1000px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;",(document.body||document.documentElement).appendChild(s),fa=s;let i=!1,o=l=>{i||(i=!0,s.remove(),fa===s&&(fa=null),a(l))},r=()=>o(Array.from(s.files??[]));s.addEventListener("change",r),s.addEventListener("input",r),s.addEventListener("cancel",()=>o([])),s.click()})}function ha({label:t,checked:n,onChange:a}){return e("button",{class:`ck-box${n?" on":""}`,role:"checkbox","aria-checked":n,"aria-label":t,onClick:()=>a(!n),children:n&&e("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",children:e("path",{d:"m5 12.5 4.5 4.5L19 7.5"})})})}function va({label:t,sub:n,checked:a,onChange:s}){return e("div",{class:"ck-line",children:[e(ha,{label:t,checked:a,onChange:s}),e("span",{children:[t,n&&e("small",{children:n})]})]})}var Tn=!1;function ps(t){Tn=t}var us=()=>Tn,Lr={\uB97C:"\uC744",\uAC00:"\uC774",\uB294:"\uC740",\uC640:"\uACFC",\uB85C:"\uC73C\uB85C",\uB77C:"\uC774\uB77C",\uC608\uC694:"\uC774\uC5D0\uC694",\uC600:"\uC774\uC5C8",\uBA74:"\uC774\uBA74",\uC57C:"\uC774\uC57C",\uB791:"\uC774\uB791"},ti=t=>(n,a)=>`${t}${a?Lr[a]??a:""}`,Ir=[[/챕터(예요|였|를|가|는|와|로|라|면|야|랑)?/g,ti("\uB300\uBAA9")],[/역할극 답장을 쓸 때/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C"],[/답장을 쓰는 모델/g,"\uCC55\uD130\uB97C \uC4F0\uB294 \uBAA8\uB378"],[/답장 모델/g,"\uC4F0\uB294 \uBAA8\uB378"],[/답장을 (쓸|만들) 때/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C"],[/답장할 때/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C"],[/답장마다/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C\uB9C8\uB2E4"],[/다음 답장부터/g,"\uB2E4\uC74C\uC5D0 \uCC55\uD130\uB97C \uC4F8 \uB54C\uBD80\uD130"],[/이번 답장에/g,"\uC774\uBC88\uC5D0 \uC4F8 \uB54C"],[/답장은 만들지 않고/g,"\uCC55\uD130\uB294 \uC4F0\uC9C0 \uC54A\uACE0"],[/답장 자체는/g,"\uCC55\uD130 \uC4F0\uAE30 \uC790\uCCB4\uB294"],[/답장의 생각/g,"\uCC55\uD130\uB97C \uC4F8 \uB54C\uC758 \uC0DD\uAC01"],[/답장 기억/g,"\uC4F0\uAE30 \uC694\uCCAD\uC758 \uAE30\uC5B5"],[/답장에는/g,"\uC4F0\uAE30 \uC694\uCCAD\uC5D0\uB294"],[/답장에/g,"\uC4F0\uAE30 \uC694\uCCAD\uC5D0"],[/답장 뒤/g,"\uCC55\uD130\uB97C \uC4F4 \uB4A4"],[/답장 안의/g,"\uBCF8\uBB38 \uC548\uC758"],[/답장/g,"\uCC55\uD130 \uC4F0\uAE30"],[/보낼 메시지/g,"\uC791\uAC00 \uBA54\uBAA8"],[/채팅 메시지/g,"\uC18C\uC124\uC758 \uCC55\uD130"],[/내 메시지(를|가|는|와)?/g,ti("\uB0B4 \uAE00")],[/메시지/g,"\uCC55\uD130"],[/ 기억을 꺼 둔 방에도 들어가요\./g,""],[/ 이 방의 워치를 켜면 워치의 날짜 · 시각 · 날씨도 읽어요\./g,""],[/채팅 전체를 가져온 방/g,"\uCC55\uD130\uAC00 \uBAA8\uB450 \uC788\uB294 \uC18C\uC124"],[/채팅 ?방의/g,"\uC18C\uC124\uC758"],[/채팅 ?방/g,"\uC18C\uC124"],[/지금은 방에 없어요/g,"\uC9C0\uAE08\uC740 \uC18C\uC124\uC5D0 \uC5C6\uC5B4\uC694"],[/지운 방이에요/g,"\uC9C0\uC6B4 \uC18C\uC124\uC774\uC5D0\uC694"],[/이 방으로/g,"\uC774 \uC18C\uC124\uB85C"],[/이 방(?=은|을|이|의|에|도|만|과|마|$|[^가-힣])/g,"\uC774 \uC18C\uC124"],[/채팅 글/g,"\uC18C\uC124\uC758 \uAE00"],[/채팅으로/g,"\uAE00\uB85C"],[/채팅/g,"\uAE00"]];function fs(t,n){return Tn?t===n?`\uCC55\uD130 ${t}`:`\uCC55\uD130 ${t}~${n}`:`\uBA54\uC2DC\uC9C0 ${t}~${n}`}function ni(t){let n=t;for(let[a,s]of Ir)n=n.replace(a,s);return n}function b(t,...n){if(typeof t=="string")return Tn?ni(t):t;let a="";for(let s=0;s<t.length;s++)a+=Tn?ni(t[s]):t[s],s<n.length&&(a+=String(n[s]));return a}var He=t=>t.toLocaleString("ko-KR");function ai(t){return[t.head?`\uC55E\uCABD ${He(t.head)}\uAC1C`:"",t.middle?`\uAC00\uC6B4\uB370 ${He(t.middle)}\uAC1C`:"",t.tail?`\uB4A4\uCABD ${He(t.tail)}\uAC1C`:""].filter(Boolean).join(", ")}function gs(t){return t?.gapScenes?b` 그 가운데 장면 ${He(t.gapScenes)}개는 이 방에 없는 메시지(빈 자리)를 읽은 것이라 다시 만들 수 없어요.`:""}var si=t=>t.scenes??t.ledger;function Rr(t,n=!1,a=!1){let s=[],i=[],o=si(t);if(!o)return{fix:s,off:i};t.mixed&&i.push(n?b("\uC774 \uBC31\uC5C5\uC740 \uC7A5\uBA74\uC5D0 \uC801\uD78C \uBA54\uC2DC\uC9C0\uC640 '\uC77D\uC740 \uBA54\uC2DC\uC9C0 \uBAA9\uB85D'\uC774 \uC11C\uB85C \uB2EC\uB77C\uC694. \uC608\uC804 \uD310(0.7.9)\uC758 '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB978 \uB4A4\uC5D0 \uBC1B\uC740 \uBC31\uC5C5\uC774\uC5D0\uC694. \uADF8 \uC804\uC5D0 \uBC1B\uC544 \uB454 \uBC31\uC5C5\uC744 \uB123\uC5B4 \uC8FC\uC138\uC694."):b("\uC7A5\uBA74\uC5D0 \uC801\uD78C \uBA54\uC2DC\uC9C0\uC640 '\uC77D\uC740 \uBA54\uC2DC\uC9C0 \uBAA9\uB85D'\uC774 \uC11C\uB85C \uB2EC\uB77C\uC694. \uC608\uC804 \uD310(0.7.9)\uC758 '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uAC00 \uB0A8\uAE34 \uD754\uC801\uC774\uC5D0\uC694. \uBC1B\uC544 \uB454 \uBC31\uC5C5\uC744 \uB2E4\uC2DC \uB123\uC73C\uBA74 \uB098\uC544\uC694.")),o.trusted||i.push(b("\uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB2E4\uB978 \uC774\uC57C\uAE30\uC758 \uAE30\uC5B5 \uAC19\uC544\uC694. \uAE00\uC774 \uAC19\uC740 \uBA54\uC2DC\uC9C0\uB97C \uAC70\uC758 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.")),o.hidden&&s.push(b`기억이 읽은 메시지 가운데 ${He(o.hidden)}개가 이 방에서는 숨겨져 있어요${o.hiddenAt?` (${He(o.hiddenAt)}\uBC88\uBD80\uD130)`:""}. 숨긴 채로 두고 기억 서재만 읽게 표시하면 맞아요. AI 에게는 그대로 보내지 않아요.`),o.byText&&s.push(b`메시지 ${He(o.byText)}개는 이 방에서 이름표(id)가 새로 붙었어요. 글이 같아서 찾았고, 기억에 적힌 이름표를 이 방의 것으로 바꿔 적으면 맞아요.`),o.unkeep&&s.push(b`기억이 읽지 않은 숨긴 메시지 ${He(o.unkeep)}개에 기억용 표시가 붙어 있어요. 표시를 떼면 맞아요.`),o.changed&&s.push(b`메시지 ${He(o.changed)}개는 기억이 읽은 뒤에 글이 달라졌어요${o.changedAt?` (${He(o.changedAt)}\uBC88\uBD80\uD130)`:""}.`);let r=o.missing-o.missingTail-o.missingHead;return o.missingHead&&i.push(b`기억은 이 방에 없는 앞쪽 메시지 ${He(o.missingHead)}개부터 읽었어요. 이 방에는 채팅의 뒷부분만 들어 있어요.`),o.missingTail&&i.push(b`기억은 이 방에 없는 뒤쪽 메시지 ${He(o.missingTail)}개까지 읽었어요. 이 방의 채팅은 ${He(t.chat.last)}번에서 끝나요. 채팅이 덜 들어왔거나 뒤쪽을 지운 방이에요.`),r>0&&i.push(b`기억이 읽은 메시지 ${He(r)}개가 이 방에 없어요${o.missingAt?` (${He(o.missingAt)}\uBC88 \uADFC\uCC98\uBD80\uD130)`:""}. 지운 메시지예요.`),o.extra&&i.push(b`기억이 읽지 않은 메시지 ${He(o.extra)}개가 사이에 보여요${o.extraAt?` (${He(o.extraAt)}\uBC88\uBD80\uD130)`:""}. 그 메시지를 숨기면 맞아요.`),t.numbers.off&&!r&&!a&&i.push(b`장면 ${He(t.numbers.off)}개는 적힌 메시지 번호가 지금과 달라요. 원문 보기가 옆 메시지를 가리킬 수 있어요.`),{fix:s,off:i}}function Fr(t){let n=si(t),a=t.chat.gaps??0,s=a?b`이 방의 채팅은 빈 자리 ${He(a)}개를 넣어 세면 ${He(t.chat.last)}번까지 있`:b`이 방의 채팅은 ${He(t.chat.last)}번까지 있`,i=t.chat.hidden?b`${s}고 숨긴 메시지는 ${He(t.chat.hidden)}개예요.`:`${s}\uC5B4\uC694.`;if(!n)return i;let o=t.scenes?Math.min(a,n.found):0;return o?b`${i} 기억은 메시지 ${He(n.total)}개를 읽었고, 그 가운데 ${He(n.found-o)}개를 이 방에서 찾았어요. ${He(o)}개는 빈 자리예요.`:b`${i} 기억은 메시지 ${He(n.total)}개를 읽었고, 그 가운데 ${He(n.found)}개를 이 방에서 찾았어요.`}function En({compare:t,lead:n,backup:a=!1,children:s}){let i=t.report;if(!i||i.state==="none")return null;let{fix:o,off:r}=Rr(i,a,!!t.fill),l=i.state==="same";return e("div",{class:`mem-note${l?"":" warn"} mem-align`,"data-state":i.state,children:[n&&e("span",{children:n}),e("span",{class:"mem-align-sizes",children:Fr(i)}),(o.length>0||r.length>0)&&e("ul",{class:"mem-align-list",children:[r.map(m=>e("li",{class:"is-off",children:m},m)),o.map(m=>e("li",{children:m},m))]}),s]})}var ot=t=>t.toLocaleString("ko-KR");function Nr(t){let n=[],a=[`\uC7A5\uBA74 ${ot(t.scenes)}\uAC1C`,`\uC54C\uAC8C \uB41C \uC0AC\uC2E4 ${ot(t.facts)}\uAC1C`,t.chapters?b`챕터 ${ot(t.chapters)}개`:"",t.arcs?`\uD070 \uD750\uB984 ${ot(t.arcs)}\uAC1C`:""].filter(Boolean);n.push(a.join(" \xB7 ")),t.threads.all&&n.push(`\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C ${ot(t.threads.open)}\uAC1C${t.threads.all>t.threads.open?` (\uB05D\uB09C \uC77C\uAE4C\uC9C0 ${ot(t.threads.all)}\uAC1C)`:""}`);let s=t.edited,i=s.scenes+s.facts+s.chapters+s.arcs+s.threads;if(i){let r=[s.scenes?`\uC7A5\uBA74 ${ot(s.scenes)}`:"",s.facts?`\uC0AC\uC2E4 ${ot(s.facts)}`:"",s.chapters?b`챕터 ${ot(s.chapters)}`:"",s.arcs?`\uD070 \uD750\uB984 ${ot(s.arcs)}`:"",s.threads?`\uC7A5\uBD80 ${ot(s.threads)}`:""].filter(Boolean);n.push(`\uADF8 \uAC00\uC6B4\uB370 \uC9C1\uC811 \uACE0\uCE5C \uAC83 ${ot(i)}\uAC1C (${r.join(" \xB7 ")})`)}let o=[t.marks.excluded?`\uD68C\uC0C1\uC5D0\uC11C \uBE80 \uD45C\uC2DC ${ot(t.marks.excluded)}\uAC1C`:"",t.marks.pinned?`\uC911\uC694 \uD45C\uC2DC ${ot(t.marks.pinned)}\uAC1C`:""].filter(Boolean);return o.length&&n.push(o.join(" \xB7 ")),t.conflicts&&n.push(`\uAE30\uB85D \uCDA9\uB3CC ${ot(t.conflicts)}\uAC1C\uC640 \uACE0\uB978 \uB2F5`),t.attributionRuns&&n.push(`\uB300\uC0AC \uD655\uC778 \uAE30\uB85D ${ot(t.attributionRuns)}\uBC88`),n}function ya({onClose:t}){let{chatId:n,act:a,jump:s,info:i}=W(),[o,r]=_(null),[l,m]=_(null),[c,u]=_(!1),[d,f]=_(!1);Z(()=>{let k=!0;return E.get(ie(n,"/reset")).then(w=>k&&r(w),w=>k&&m(w instanceof Error?w.message:String(w))),()=>{k=!1}},[n]);let p=!!o?.busy||We(i),g=!o||p||!o.connection||c,v=async()=>{if(!o)return;let k=o.empty?"\uAE30\uC5B5\uC774 \uC544\uC9C1 \uC5C6\uC5B4\uC11C \uC9C0\uC6B8 \uAC83\uC740 \uC5C6\uC5B4\uC694.":`\uC7A5\uBA74 ${ot(o.scenes)}\uAC1C \xB7 \uC54C\uAC8C \uB41C \uC0AC\uC2E4 ${ot(o.facts)}\uAC1C\uB97C \uC9C0\uC6CC\uC694. ${d?"\uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACA8\uC694.":"\uC0AC\uBCF8\uC744 \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uCDE8\uC18C\uD558\uACE0 '\uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uCF1C \uC8FC\uC138\uC694."}`;if(!await ae("\uAE30\uC5B5\uC744 \uC9C0\uC6B0\uACE0 \uCC98\uC74C\uBD80\uD130 \uC815\uB9AC\uD560\uAE4C\uC694?",{body:k,ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;u(!0);let w=await a(()=>E.post(O(n,"/start"),{fresh:!0,copy:d&&!o.empty}),"\uAE30\uC5B5\uC744 \uBE44\uC6B0\uACE0 \uCC98\uC74C\uBD80\uD130 \uC815\uB9AC\uB97C \uC2DC\uC791\uD588\uC5B4\uC694.",["info","store","threads","conflicts","world","names"]);u(!1),w&&(t(),s({tab:"home"}))};return e($e,{title:"\uAE30\uC5B5 \uCD08\uAE30\uD654",onClose:t,footer:e("div",{class:"mem-foot",children:[e("span",{class:"mem-foot-text field-hint",children:c?"\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uD655\uC778\uD558\uB294 \uC911\u2026":""}),e("button",{class:"btn danger",disabled:g,onClick:()=>{v()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uACE0 \uCC98\uC74C\uBD80\uD130 \uC815\uB9AC"]})]}),children:e("div",{class:"mem-reset",children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uBA54\uC2DC\uC9C0 1\uBC88\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC694.")}),l?e("p",{class:"mem-note warn",children:l}):o?e(z,{children:[p&&e("p",{class:"mem-note warn",children:"\uC9C0\uAE08 \uC815\uB9AC \uC911\uC774\uC5D0\uC694. \uD55C\uB208\uC5D0\uC11C \uBA48\uCD98 \uB4A4\uC5D0 \uB20C\uB7EC \uC8FC\uC138\uC694."}),!o.connection&&e("p",{class:"mem-note warn",children:"\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC815\uD574 \uC8FC\uC138\uC694 (\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5)."}),e("span",{class:"field-label",children:"\uC9C0\uC6CC\uC9C0\uB294 \uAC83"}),o.empty?e("p",{class:"field-hint",children:"\uC544\uC9C1 \uC313\uC778 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694."}):e("ul",{class:"mem-list",children:Nr(o).map(k=>e("li",{children:k},k))}),e("span",{class:"field-label",children:"\uADF8\uB300\uB85C \uB450\uB294 \uAC83"}),e("p",{class:"field-hint",children:[b("\uCC44\uD305 \uBA54\uC2DC\uC9C0, \uC774 \uBC29 \uC124\uC815, \uC774\uB984 \uC815\uB9AC"),o.selected?`, \uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5 ${ot(o.selected)}\uAC1C`:"",o.props?`, \uC18C\uD488 ${ot(o.props)}\uAC1C`:"",b("\uB294 \uADF8\uB300\uB85C\uC608\uC694. \uC228\uAE34 \uBA54\uC2DC\uC9C0 \uAC00\uC6B4\uB370 \uAE30\uC5B5\uC774 \uC77D\uB358 \uAC83\uB3C4 \uACC4\uC18D \uC77D\uC5B4\uC694.")]}),e("span",{class:"field-label",children:"\uB418\uB3CC\uB9AC\uAE30"}),!o.empty&&e(ct,{label:"\uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30",hint:"\uCF1C\uBA74 \uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uAE30\uACE0 \uC9C0\uC6CC\uC694. \uBC31\uC5C5 \uD0ED\uC758 \uC0AC\uBCF8\uC5D0\uC11C '\uAE30\uC5B5 \uCD08\uAE30\uD654 \uC9C1\uC804'\uC744 \uACE0\uB974\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694. \uB044\uBA74 \uC9C0\uC6B4 \uAE30\uC5B5\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",checked:d,onChange:f}),e("p",{class:"field-hint",children:["\uC0AC\uBCF8\uC740 \uC800\uC808\uB85C \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC694. \uB0A8\uAE34 \uC0AC\uBCF8\uB3C4 \uCD5C\uADFC \uAC83\uBD80\uD130 \uC5F4 \uAC1C\uCBE4\uB9CC \uB0A8\uC73C\uB2C8, \uC624\uB798 \uAC04\uC9C1\uD558\uB824\uBA74"," ",e("button",{class:"mem-inline",onClick:()=>{t(),s({tab:"backup"})},children:"\uBC31\uC5C5 \uD30C\uC77C"}),"\uB85C \uBC1B\uC544 \uB450\uC138\uC694."]}),e("span",{class:"field-label",children:"\uB2E4\uC2DC \uC815\uB9AC"}),e("p",{class:"field-hint",children:[o.messages!=null?b`메시지 ${ot(o.messages)}개를`:b("\uBA54\uC2DC\uC9C0\uB97C"),b(" \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC77D\uC5B4\uC694. \uCC98\uC74C \uC815\uB9AC\uD560 \uB54C\uCC98\uB7FC \uC624\uB798 \uAC78\uB9AC\uACE0 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uB9CE\uC774 \uBD88\uB7EC\uC694. \uADF8\uB3D9\uC548 \uB2F5\uC7A5\uC5D0\uB294 \uB2E4\uC2DC \uC815\uB9AC\uB41C \uB9CC\uD07C\uB9CC \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC00\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC744 \uBC14\uAFC0 \uAC70\uBA74 \uBA3C\uC800 \uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5 \u203A '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uC744 \uBC14\uAFD4 \uC8FC\uC138\uC694. \uB204\uB974\uBA74 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uB2F5\uD558\uB294\uC9C0 \uBA3C\uC800 \uD655\uC778\uD558\uACE0, \uB2F5\uD558\uC9C0 \uC54A\uC73C\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694.")]})]}):e("div",{class:"loading",children:"\uC138\uB294 \uC911\u2026"})]})})}function bs(t){let[n,a]=_(t.item.title),[s,i]=_(t.item.summary);return e($e,{title:"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5",onClose:t.onClose,dirty:n!==t.item.title||s!==t.item.summary,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:t.onRemove,children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!n.trim()||!s.trim(),onClick:()=>t.onSave(n,s),children:"\uC800\uC7A5"})]}),children:[t.note&&e("p",{class:"mem-note",children:t.note}),e(K,{label:"\uC81C\uBAA9",value:n,onValue:a,maxLength:100}),e(K,{label:"\uB0B4\uC6A9",value:s,onValue:i,long:!0,rows:5,maxLength:4e3}),t.item.parts.map((o,r)=>e("blockquote",{class:"mem-quote-text",children:o.text},r))]})}function oi({chatId:t,parts:n,onClose:a}){let[s,i]=_(null),[o,r]=_(null),l=Ae(!0);if(Z(()=>{let c=u=>E.post(O(t,"/selected-memory"),{parts:n.map(d=>({sourceId:d.id,text:u?d.plain:d.text}))});return(async()=>{try{let u;try{u=await c(!1)}catch(d){if(!(d instanceof Error&&d.message.includes("\uC6D0\uBB38\uACFC \uC77C\uCE58\uD558\uC9C0"))||!n.some(p=>p.plain&&p.plain!==p.text))throw d;u=await c(!0)}l.current?i(u):oe(u.duplicate?"\uC774\uBBF8 \uC815\uB9AC\uD55C \uAE00\uC774\uC5D0\uC694.":"\uACE0\uB978 \uAE00\uC744 \uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC\uD588\uC5B4\uC694. \uAE30\uC5B5 \uC11C\uC7AC \u203A \uD55C\uB208\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694.")}catch(u){l.current?r(u instanceof Error?u.message:String(u)):vt(u)}})(),()=>{l.current=!1}},[]),!s)return e($e,{title:"\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC",onClose:a,children:[o?e("p",{class:"mem-note warn",children:["\uC815\uB9AC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. ",o]}):e("p",{class:"mem-note",children:[e("span",{children:"\uACE0\uB978 \uAE00\uC744 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694\u2026 (\uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694)"}),e("span",{children:"\uB2EB\uC544\uB3C4 \uC815\uB9AC\uB294 \uB05D\uAE4C\uC9C0 \uD558\uACE0 \uC54C\uB824 \uB4DC\uB824\uC694."})]}),n.map((c,u)=>e("blockquote",{class:"mem-quote-text",children:c.text},u))]});let{memory:m}=s;return e(bs,{item:m,note:s.duplicate?"\uC774\uBBF8 \uC815\uB9AC\uD55C \uAE00\uC774\uB77C \uB0A8\uACA8 \uB454 \uAC83\uC744 \uBCF4\uC5EC \uB4DC\uB824\uC694.":"\uC815\uB9AC\uD588\uC5B4\uC694. \uACE0\uCE60 \uB370\uAC00 \uC788\uC73C\uBA74 \uACE0\uCCD0\uC11C \uC800\uC7A5\uD574\uC694. \uAD00\uB828\uB41C \uC774\uC57C\uAE30\uAC00 \uB098\uC624\uBA74 \uC6D0\uBB38\uACFC \uD568\uAED8 \uB2F5\uC7A5\uC5D0 \uCC38\uACE0\uD574\uC694.",onClose:a,onSave:async(c,u)=>{try{await E.post(ie(t,`/selected-memory/${ye(m.id)}`),{title:c,summary:u}),oe("\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5\uC744 \uACE0\uCCE4\uC5B4\uC694."),a()}catch(d){vt(d)}},onRemove:async()=>{if(await ae("\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0}))try{await E.del(O(t,`/selected-memory/${ye(m.id)}`)),oe("\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6E0\uC5B4\uC694."),a()}catch(c){vt(c)}}})}var ii=96*1024*1024,gt=t=>t.toLocaleString("ko-KR"),ka=t=>t>=1024*1024?`${(t/1024/1024).toFixed(t>=10*1024*1024?0:1)}MB`:`${Math.max(1,Math.round(t/1024))}KB`;function Pr(t){let n=[t.had?`\uC774\uBBF8 \uC788\uB358 \uAC83 ${gt(t.had)}\uAC1C`:"",t.apart?`\uC9C0\uAE08 \uC7A5\uBA74\uACFC \uB9DE\uC9C0 \uC54A\uB294 \uAC83 ${gt(t.apart)}\uAC1C`:"",t.wrong?`\uC22B\uC790\uC758 \uC218\uAC00 \uB2EC\uB77C \uBABB \uB123\uB294 \uAC83 ${gt(t.wrong)}\uAC1C`:""].filter(Boolean),a=b`이 방의 조각 ${gt(t.total)}개 중 ${gt(t.after)}개에 임베딩이 있어요.${t.after<t.total?" \uB0A8\uC740 \uAC83\uC740 '\uC784\uBCA0\uB529\uD558\uAE30'\uB85C \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694.":""}`;return t.added?`\uD30C\uC77C\uC758 \uC784\uBCA0\uB529 ${gt(t.pieces)}\uAC1C \uC911 ${gt(t.added)}\uAC1C\uB97C \uB123\uC5C8\uC5B4\uC694.${n.length?` ${n.join(", ")}\uB294 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694.`:""} ${a}`:t.had&&!t.apart&&!t.wrong?b`파일의 임베딩은 이 방에 이미 다 있어요. 바뀐 것은 없어요. ${a}`:t.apart&&!t.had?b("\uC774 \uBC29\uC758 \uC9C0\uAE08 \uC7A5\uBA74\uACFC \uB9DE\uB294 \uC784\uBCA0\uB529\uC774 \uC5C6\uC5B4\uC11C \uC544\uBB34\uAC83\uB3C4 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694. \uB2E4\uB978 \uBC29\uC758 \uC784\uBCA0\uB529\uC774\uAC70\uB098, \uAE30\uC5B5\uC744 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC11C \uC7A5\uBA74\uC758 \uAE00\uC774 \uB2EC\uB77C\uC9C4 \uAC70\uC608\uC694. \uAE30\uC5B5 \uBC31\uC5C5\uC744 \uBA3C\uC800 \uB123\uC740 \uB4A4\uC5D0 \uC62C\uB824 \uC8FC\uC138\uC694."):`\uC0C8\uB85C \uB123\uC744 \uAC83\uC774 \uC5C6\uC5B4\uC694 (${n.join(", ")}). \uBC14\uB010 \uAC83\uC740 \uC5C6\uC5B4\uC694. ${a}`}function hs({bare:t=!1}){let{info:n,chatId:a,reload:s}=W(),[i,o]=_(null),[r,l]=_(!1),[m,c]=_(!1),[u,d]=_(!1),[f,p]=_(null),g=We(n),v=()=>E.get(ie(a,"/vectors")).then(T=>(o(T),l(!1))).catch(()=>l(!0));Z(()=>{v()},[a,n?.vectors?.indexed,n?.vectors?.total,g]),Z(()=>p(null),[a]);let k=i?.file??null,w=async()=>{d(!0),oe("\uC784\uBCA0\uB529 \uBC31\uC5C5\uC744 \uBC1B\uB294 \uC911\uC774\uC5D0\uC694. \uD30C\uC77C\uC774 \uD06C\uBA74 \uC870\uAE08 \uAC78\uB824\uC694.");try{await Vo(`/memory-module${ie(a,"/vectors/download")}`,"\uC784\uBCA0\uB529\uBC31\uC5C5.json")}catch(T){oe(T instanceof Error?T.message:String(T),"error")}finally{d(!1)}},D=async()=>{let T=await ba("");if(T){if(T.size>ii){oe(`\uC784\uBCA0\uB529 \uBC31\uC5C5\uC774 \uB108\uBB34 \uCEE4\uC694 (${ka(ii)}\uAE4C\uC9C0).`,"error");return}c(!0),p(null);try{let M=await Ct.sendFile(`/memory-module${ie(a,"/vectors/upload")}`,T);p(M),oe(M.added?`\uC784\uBCA0\uB529 ${gt(M.added)}\uAC1C\uB97C \uB123\uC5C8\uC5B4\uC694.`:"\uC0C8\uB85C \uB123\uC740 \uC784\uBCA0\uB529\uC740 \uC5C6\uC5B4\uC694."),await Promise.all([v(),s(["info"])])}catch(M){oe(M instanceof Error?M.message:String(M),"error")}finally{c(!1)}}},S=r?"\uC784\uBCA0\uB529\uC774 \uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.":i?k?b`이 방의 임베딩: 조각 ${gt(k.pieces)}개, ${ka(k.bytes)} (${k.model})`:b("\uC774 \uBC29\uC5D0\uB294 \uC544\uC9C1 \uC784\uBCA0\uB529\uC774 \uC5C6\uC5B4\uC694."):"\uC138\uB294 \uC911\u2026",y=i?i.on?k&&i.model&&k.model.toLowerCase()!==i.model.toLowerCase()?`\uC9C0\uAE08 \uC784\uBCA0\uB529 \uBAA8\uB378(${i.model})\uACFC \uB2EC\uB77C\uC11C \uC774 \uC784\uBCA0\uB529\uC740 \uCC3E\uAE30\uC5D0 \uC4F0\uC774\uC9C0 \uC54A\uC544\uC694. \uC9C0\uAE08 \uBAA8\uB378\uC758 \uC784\uBCA0\uB529\uC740 \uC0C8\uB85C \uB9CC\uB4E4\uC5B4\uC57C \uD574\uC694('\uC784\uBCA0\uB529\uD558\uAE30').`:"":"\uB73B\uC73C\uB85C \uCC3E\uAE30\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC62C\uB9B4 \uC218 \uC788\uC5B4\uC694.":"",x=e(z,{children:[e("span",{class:"field-hint",children:S}),y&&e("span",{class:"field-hint",children:y}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",disabled:!k||u,onClick:()=>{w()},children:[e(j,{name:"download"}),u?"\uBC1B\uB294 \uC911\u2026":"\uC784\uBCA0\uB529 \uB0B4\uB824\uBC1B\uAE30"]}),e("button",{class:"btn small",disabled:g||m||!i?.on||!i.can,onClick:()=>{D()},children:[e(j,{name:"upload"}),m?"\uC62C\uB9AC\uB294 \uC911\u2026":"\uC784\uBCA0\uB529 \uC62C\uB9AC\uAE30"]})]}),g&&e("span",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uC62C\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uC9C0\uAE08 \uB0B4\uB824\uBC1B\uC73C\uBA74 \uC9C0\uAE08\uAE4C\uC9C0 \uB9CC\uB4E0 \uC784\uBCA0\uB529\uB9CC \uB4E4\uC5B4 \uC788\uC5B4\uC694."}),f&&e("p",{class:"mem-note",children:Pr(f)})]}),A="\uB73B\uC73C\uB85C \uCC3E\uAE30 \uC0C9\uC778(\uC784\uBCA0\uB529)\uB9CC \uB530\uB85C \uC8FC\uACE0\uBC1B\uC544\uC694. \uC0C9\uC778\uC740 \uCEE4\uC11C \uAE30\uC5B5 \uBC31\uC5C5\uC5D0\uB294 8MB\uAE4C\uC9C0\uB9CC \uB4E4\uC5B4\uAC00\uC694. \uAE30\uC5B5 \uBC31\uC5C5\uC744 \uBA3C\uC800 \uB123\uACE0 \uADF8\uB2E4\uC74C\uC5D0 \uC774 \uD30C\uC77C\uC744 \uC62C\uB9AC\uBA74, \uC9C0\uAE08 \uC7A5\uBA74\uACFC \uB9DE\uB294 \uAC83\uB9CC \uB123\uC5B4\uC11C \uC784\uBCA0\uB529\uC744 \uB2E4\uC2DC \uB9CC\uB4E4\uC9C0 \uC54A\uC544\uB3C4 \uB3FC\uC694. \uC9C0\uAE08 \uC788\uB294 \uC784\uBCA0\uB529\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694.";return t?e("div",{class:"mem-vectors",children:[e("b",{children:b("\uC774 \uBC29\uC758 \uC784\uBCA0\uB529 \uBC31\uC5C5")}),e("span",{class:"field-hint",children:A}),x]}):e(se,{title:"\uC784\uBCA0\uB529 \uBC31\uC5C5",hint:A,children:x})}function vs(){let{info:t,chatId:n,reload:a}=W(),[s,i]=_(null),[o,r]=_(!1),[l,m]=_(!1),c=We(t),u=w=>oe(w instanceof Error?w.message:String(w),"error"),d=()=>E.get(ie(n,"/embed")).then(w=>(i(w),r(!1))).catch(()=>r(!0));Z(()=>{d()},[n,c,t?.vectors?.indexed,t?.vectors?.total,t?.scenes?.count]);let f=s?.job?.state??null;Z(()=>{if(f!=="running")return;let w=setInterval(()=>{d()},2e3);return()=>clearInterval(w)},[f,n]);let p=Ae(null);return Z(()=>{if(p.current==="running"&&f&&f!=="running"){let w=s.job;f==="done"?oe(`\uC784\uBCA0\uB529\uC744 \uB2E4 \uB9CC\uB4E4\uC5C8\uC5B4\uC694 (\uC870\uAC01 ${gt(w.done)}\uAC1C).`):f==="stopped"?oe("\uC784\uBCA0\uB529\uC744 \uBA48\uCDC4\uC5B4\uC694. \uB9CC\uB4E0 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC5B4\uC694."):oe(`\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694. ${w.error??""}`,"error"),a(["info"])}p.current=f},[f]),Z(()=>{p.current=null},[n]),{view:s,failed:o,doing:l,tidying:c,start:async()=>{m(!0);try{let w=await E.post(ie(n,"/embed"));i(w),!w.started&&w.job?.state!=="running"&&oe("\uC784\uBCA0\uB529\uC740 \uC774\uBBF8 \uB2E4 \uB9CC\uB4E4\uC5B4\uC838 \uC788\uC5B4\uC694.")}catch(w){u(w)}finally{m(!1)}},stop:()=>E.post(ie(n,"/embed/stop")).then(i).catch(u),setManual:async w=>{try{await E.post("/settings/lite-embed-manual",{manual:w}),oe(w?"\uC784\uBCA0\uB529\uC740 \uC774\uC81C '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uC5B4\uC694.":"\uC784\uBCA0\uB529\uC744 \uB2E4\uC2DC \uC800\uC808\uB85C \uB9CC\uB4E4\uC5B4\uC694."),await d()}catch(D){u(D)}}}}function ys(t,n=!1){let a=t.total??0,s=t.left??0,i=t.job;if(i?.state==="running")return`\uC784\uBCA0\uB529\uD558\uB294 \uC911\uC774\uC5D0\uC694: \uC870\uAC01 ${gt(a)}\uAC1C \uC911 ${gt(a-s)}\uAC1C\uAC00 \uC788\uC5B4\uC694 (\uC774\uBC88\uC5D0 ${gt(i.done)}\uAC1C \uB9CC\uB4E6).${t.tidying?" \uC9C0\uAE08 \uB3C4\uB294 \uC815\uB9AC\uAC00 \uB05D\uB098\uBA74 \uC774\uC5B4\uC11C \uD574\uC694.":""}`;let o=n?"":"\uC784\uBCA0\uB529: ";return a?s?`${o}\uC870\uAC01 ${gt(a)}\uAC1C \uC911 ${gt(a-s)}\uAC1C\uAC00 \uC788\uC5B4\uC694. ${t.manual?"\uB098\uBA38\uC9C0\uB294 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB974\uBA74 \uB9CC\uB4E4\uC5B4\uC694.":"\uB098\uBA38\uC9C0\uB294 \uB2E4\uC74C \uC815\uB9AC \uB54C \uC800\uC808\uB85C \uB9CC\uB4E4\uACE0, \uC9C0\uAE08 \uB9CC\uB4E4\uB824\uBA74 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB20C\uB7EC\uC694."}`:`${o}\uC870\uAC01 ${gt(a)}\uAC1C\uAC00 \uBAA8\uB450 \uC788\uC5B4\uC694.`:`${o}\uC544\uC9C1 \uC784\uBCA0\uB529\uD560 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.`}function li({full:t=!1}){let{view:n,failed:a,doing:s,tidying:i,start:o,stop:r,setManual:l}=vs();if(!n)return t?e("span",{class:"field-hint",children:a?"\uC784\uBCA0\uB529\uC774 \uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.":"\uC138\uB294 \uC911\u2026"}):null;let m=t?e(ct,{label:"\uC784\uBCA0\uB529\uC740 \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uAE30",hint:"\uAEBC \uB450\uBA74(\uCC98\uC74C \uBAA8\uC2B5) \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uAC70\uB098 \uACE0\uCE60 \uB54C\uB9C8\uB2E4 \uC800\uC808\uB85C \uB9CC\uB4E4\uC5B4\uC694. \uCF1C\uBA74 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uC5B4\uC694. \uC11C\uC7AC\uB97C \uB2E4 \uACE0\uCE5C \uB4A4\uC5D0 \uD55C \uBC88\uC5D0 \uB9CC\uB4E4\uACE0 \uC2F6\uC744 \uB54C \uCF1C\uC694. \uC784\uBCA0\uB529\uC774 \uC5C6\uB294 \uC870\uAC01\uC740 \uB73B\uC73C\uB85C \uCC3E\uAE30\uC5D0\uC11C \uBE60\uC9C0\uACE0 \uB0B1\uB9D0\uB85C\uB9CC \uCC3E\uC544\uC694. \uBAA8\uB4E0 \uBC29\uC5D0 \uAC19\uC774 \uC801\uC6A9\uB3FC\uC694.",checked:n.manual,onChange:p=>{l(p)}}):null;if(!n.on||!n.model)return m;let c=n.left??0,u=n.job,d=u?.state==="running",f=ys(n);return e("div",{class:"mem-embed",children:[e("span",{class:"field-hint",children:f}),u?.state==="failed"&&u.error&&e("p",{class:"mem-note warn",children:["\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694. ",u.error]}),t&&!d&&i&&c>0&&!n.manual&&e("span",{class:"field-hint",children:"\uC9C0\uAE08 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uC784\uBCA0\uB529\uC740 \uC774 \uC815\uB9AC\uC758 \uB9E8 \uB05D\uC5D0 \uB9CC\uB4E4\uC5B4\uC11C, \uC815\uB9AC\uAC00 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0\uB294 \uC22B\uC790\uAC00 \uADF8\uB300\uB85C\uC608\uC694."}),e("div",{class:"btn-row",children:d?e("button",{class:"btn small",onClick:()=>{r()},children:[e(j,{name:"stop"}),"\uC784\uBCA0\uB529 \uBA48\uCD94\uAE30"]}):e("button",{class:"btn small",disabled:s||i||!c,onClick:()=>{o()},children:[e(j,{name:"scan"}),"\uC784\uBCA0\uB529\uD558\uAE30"]})}),!d&&i&&c>0&&e("span",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uB204\uB97C \uC218 \uC5C6\uC5B4\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB20C\uB7EC \uC8FC\uC138\uC694."}),m]})}var Xe=t=>t.toLocaleString("ko-KR"),Or={idle:"\uC26C\uB294 \uC911\uC774\uC5D0\uC694",running:"\uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694",done:"\uC815\uB9AC\uB97C \uB9C8\uCCE4\uC5B4\uC694",error:"\uC624\uB958\uB85C \uBA48\uCDC4\uC5B4\uC694"};function ri(t,n,a){let s=t.state??"idle";if(a&&s==="error")return"\uBA48\uCDB0 \uC788\uC5B4\uC694";let o=[(s==="running"||s==="error")&&t.stage?b(t.stage):"",n&&s==="running"&&t.total?`${t.done??0}/${t.total}`:""].filter(Boolean).join(" ");return`${Or[s]??s}${o?`: ${o}`:""}`}var jr={ok:" ok",warn:"",bad:" bad",wait:" wait"};function zr({line:t,open:n,primary:a,onToggle:s}){let i=!!t.detail&&!t.forced,o=!!t.detail&&(t.forced||n),r=e("span",{class:"mem-st-title",children:[t.title,i&&e(j,{name:n?"up":"down"})]}),l=e("span",{class:"mem-st-state",children:t.state});return e("div",{class:"mem-st-item","data-row":t.id,"data-tone":t.tone,children:[e("div",{class:`mem-st-row${t.body?" is-top":""}`,children:[e("span",{class:`mem-sev${jr[t.tone]}`,"aria-hidden":"true"}),e("div",{class:"mem-st-main",children:t.body?e(z,{children:[i?e("button",{class:"mem-st-tap","aria-expanded":n,onClick:s,children:r}):r,t.body]}):i?e("button",{class:"mem-st-tap","aria-expanded":n,onClick:s,children:[r,l]}):e(z,{children:[r,l]})}),t.action&&e("button",{class:`btn${a?" primary":""}`,disabled:t.action.disabled,onClick:t.action.run,children:t.action.label})]}),o&&e("div",{class:`mem-st-detail${t.wide?" wide":""}`,children:t.detail})]})}function di({status:t,world:n,conflicts:a,dupes:s,onBackup:i}){let{info:o,threads:r,act:l,chatId:m,jump:c,actions:u,clock:d,convo:f,trim:p,story:g}=W(),v=Pe(),[k,w]=_(null),[D,S]=_(!1),[y,x]=_(0),[A,T]=_(!1),[M,P]=_(null),[B,$]=_(null);Z(()=>{let h=!0;return mn().then(J=>h&&$(J)).catch(()=>{}),()=>{h=!1}},[]);let V=vs(),me=o?We(o):!0,re=`${m}|${o?.liteHold?.at??""}|${o?.summary?.needsRebuild?1:0}|${o?.scenes?.count??0}|${o?.scenes?.coveredThrough??0}|${me?1:0}|${y}`;if(Z(()=>{if(me)return;let h=!0;return E.get(O(m,"/lite/compare")).then(J=>{h&&(w(J),S(!1))}).catch(()=>{h&&(w(null),S(!0))}),()=>{h=!1}},[re]),!o)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let Y=We(o),ee=o.job??{},q=o.sceneJob??{},Q=o.summary?.lastTidy,N=r??[],le=oa(o,N),H=N.filter(h=>h.status==="open"&&!h.plan),fe=H.filter(h=>le-sa(h)>=pn),F=(o.deadlines??[]).filter(h=>h.state==="overdue"),ce=N.filter(h=>h.status==="open"&&h.plan),ve=Date.now()-864e5,Fe=N.filter(h=>h.status!=="open"&&h.updatedAt&&Date.parse(h.updatedAt)>ve&&!/직접/.test(h.closed?.how??"")).slice(0,5),be=o.health,qe=o.liteHold??null,C=k?.report??null,R=async()=>{if(!await ae("\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC08\uAE4C\uC694?",{body:b("\uC7A5\uBA74 \xB7 \uC54C\uAC8C \uB41C \uC0AC\uC2E4 \xB7 \uC7A5\uBD80 \xB7 \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC740 \uD558\uB098\uB3C4 \uBC84\uB9AC\uC9C0 \uC54A\uC544\uC694. \uC228\uAE34 \uBA54\uC2DC\uC9C0\uC5D0\uB294 \uAE30\uC5B5 \uC11C\uC7AC\uB9CC \uC77D\uB294 \uD45C\uC2DC\uB97C \uBD99\uC774\uACE0(AI \uC5D0\uAC8C\uB294 \uADF8\uB300\uB85C \uBCF4\uB0B4\uC9C0 \uC54A\uC544\uC694), \uAE00\uC774 \uB2EC\uB77C\uC9C4 \uC61B \uBA54\uC2DC\uC9C0\uB294 \uB2E4\uC2DC \uC77D\uC9C0 \uC54A\uACE0 \uC9C0\uAE08 \uAE00\uC744 \uC77D\uC740 \uAC83\uC73C\uB85C \uC801\uC5B4 \uB46C\uC694."),ok:"\uC774\uC5B4 \uAC00\uAE30"}))return;let J=null,ge=await l(async()=>{J=await E.post(O(m,"/lite/ledger-accept"))});x(Ie=>Ie+1),ge&&oe(J?.matched===!1?"\uB9DE\uCD9C \uC218 \uC788\uB294 \uB9CC\uD07C \uB9DE\uCDC4\uC5B4\uC694. \uC5B4\uAE0B\uB09C \uACF3\uC774 \uB0A8\uC544 \uC788\uACE0, \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694.":b("\uAE30\uC5B5\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uC5D0 \uB9DE\uCDC4\uC5B4\uC694. \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uC694."))},U=k?.reread??null,xe=async()=>{!U||!await ae("\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uC744\uAE4C\uC694?",{body:b`장면 ${U.scenes}개와 알게 된 사실 ${U.facts}개${U.edits?`(\uC9C1\uC811 \uACE0\uCE5C \uAC83 ${U.edits}\uAC1C \uD3EC\uD568)`:""}${U.chapters?b`, 챕터 ${U.chapters}개`:""}가 사라지고, 이 방에 남아 있는 메시지는 정리 모델로 새로 읽어요.${gs(U)} ${Ot}`,ok:"\uB2E4\uC2DC \uC77D\uAE30",danger:!0})||(await l(()=>E.post(O(m,"/lite/scene-reread")),"\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694."),x(J=>J+1))},X=k?.redo??null,Ce=X?`${X.scenes.slice(0,6).join(" \xB7 ")}${X.count>6?` \uC678 ${X.count-6}\uAC1C`:""}`:"",Te=X?X.count-X.ooc:0,Oe=async()=>{!X||!await ae("\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uC744\uAE4C\uC694?",{body:b`글이 달라진 메시지가 든 장면 ${X.count}개(${Ce})만 지금 글로 다시 읽어요. 그 장면의 요약 · 사건 · 대사 · 알게 된 사실을 새로 적고, 다른 장면 · 사실 · 장부(끝나지 않은 일 · 약속 · 최근 생활)는 그대로예요.${Te?b` 기억 모델을 ${Te}번 불러요(안 되면 한 번 더).`:""}${X.edits?` \uADF8 \uC7A5\uBA74\uC5D0\uC11C \uC9C1\uC811 \uACE0\uCE5C \uAC83 ${X.edits}\uAC1C(\uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uB300\uC0AC\uC758 \uD654\uC790)\uB294 \uC0C8\uB85C \uC801\uD600\uC694(\uAC19\uC740 \uB300\uC0AC\uC758 \uD654\uC790\uB294 \uB0A8\uACA8\uC694).`:""} 그 장면이 든 챕터는 다음 정리 때 다시 요약해요. ${Ot}`,ok:"\uB2E4\uC2DC \uC77D\uAE30"})||(await l(()=>E.post(O(m,"/lite/scene-redo")),"\uBC14\uB010 \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uC77D\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uC11C\uC7AC \uC0C1\uD0DC\uC758 \uC7A5\uBA74 \uC815\uB9AC \uC904\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694."),x(J=>J+1))},Le=k?.fill??null,mt=async()=>{if(!Le||!await ae("\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC08\uAE4C\uC694?",{body:b`기억은 읽었지만 이 방에는 없는 메시지 ${Le.count.toLocaleString("ko-KR")}개(${ai(Le)})의 자리를 빈 자리로 둬요. 장면 · 알게 된 사실 · 장부 · 직접 고친 것은 하나도 버리지 않고, 정리 모델도 다시 쓰지 않아요. 채팅방의 메시지는 바뀌지 않아요.${Le.tail?b(" \uB4A4\uCABD\uC774 \uBE48 \uBC29\uC5D0\uC11C\uB294 \uB9C8\uC9C0\uB9C9 \uBA54\uC2DC\uC9C0\uB97C \uACE0\uCE58\uAC70\uB098 \uB2E4\uC2DC \uBC1B\uC73C\uBA74 \uC815\uB9AC\uAC00 \uBA48\uCD94\uACE0 \uC5B4\uB5BB\uAC8C \uD560\uC9C0 \uBB3C\uC5B4\uBD10\uC694."):""} ${Ot}`,ok:"\uBE48 \uC790\uB9AC\uB85C \uB450\uAE30"}))return;let J=null,ge=await l(async()=>{J=await E.post(O(m,"/lite/fill"))});x(Re=>Re+1);let Ie=J;ge&&oe(Ie?.matched===!1?"\uBE48 \uC790\uB9AC\uB97C \uB480\uC9C0\uB9CC \uC5B4\uAE0B\uB09C \uACF3\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694.":b`빈 자리 ${(Ie?.filled??Le.count).toLocaleString("ko-KR")}개를 두고 기억을 이 방의 채팅에 맞췄어요. 이어서 정리해요.`)},it=!!(o.summary?.needsRebuild||qe),_e=C?.state==="fixable"||C?.state==="broken",Ne=C?C.scenes??C.ledger:null,pt=!!(Ne&&Ne.missingTail+Ne.missingHead>0&&Ne.missing===Ne.missingTail+Ne.missingHead&&!Ne.extra),L=C?qe?Ne&&Ne.missing>0&&!Ne.changed&&!Ne.extra?b("\uAE30\uC5B5\uC774 \uC77D\uC740 \uBA54\uC2DC\uC9C0 \uAC00\uC6B4\uB370 \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uAC83\uC774 \uC788\uC5B4\uC11C \uC7A5\uBA74 \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694."):b("\uC608\uC804 \uBA54\uC2DC\uC9C0\uAC00 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC77D\uC740 \uAC83\uACFC \uB2EC\uB77C\uC11C \uC7A5\uBA74 \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694."):o.summary?.needsRebuild?b("\uC608\uC804 \uBA54\uC2DC\uC9C0\uAC00 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC77D\uC740 \uAC83\uACFC \uB2EC\uB77C\uC11C \uC7A5\uBD80(\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C \xB7 \uC57D\uC18D \xB7 \uCD5C\uADFC \uC0DD\uD65C)\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uC801\uC5B4 \uB454 \uAC83\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694."):C.state==="broken"?b("\uAE30\uC5B5\uACFC \uC774 \uBC29\uC758 \uCC44\uD305\uC774 \uC5B4\uAE0B\uB098 \uC788\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694."):b("\uAE30\uC5B5\uACFC \uC774 \uBC29\uC758 \uCC44\uD305\uC774 \uC870\uAE08 \uB2EC\uB77C\uC694."):"",te=C?C.state==="same"?b("\uC9C0\uAE08\uC740 \uAE30\uC5B5\uACFC \uCC44\uD305\uC774 \uB2E4\uC2DC \uB9DE\uC544\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uBA48\uCDA4\uC774 \uD480\uB824\uC694."):C.state==="fixable"?C.quiet?b("\uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uB9DE\uCD9C \uC218 \uC788\uC5B4\uC694. \uB2E4\uC74C\uC5D0 \uC815\uB9AC\uD558\uAC70\uB098 \uB2F5\uC7A5\uD560 \uB54C \uC800\uC808\uB85C \uB9DE\uCDB0\uC9C0\uACE0, \uC9C0\uAE08 \uB9DE\uCD94\uB824\uBA74 \uC544\uB798 \uB2E8\uCD94\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."):X?"\uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uB9DE\uCD9C \uC218 \uC788\uC5B4\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB294 \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uB2E4\uC2DC \uC77D\uC9C0 \uC54A\uACE0 \uAE30\uC5B5\uC744 \uADF8\uB300\uB85C \uB46C\uC694. \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uAE30\uC5B5\uC5D0 \uB123\uC73C\uB824\uBA74 '\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uAE30'(\uADF8 \uC7A5\uBA74\uB9CC)\uB098 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'(\uADF8 \uC7A5\uBA74\uBD80\uD130 \uB05D\uAE4C\uC9C0)\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.":"\uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uB9DE\uCD9C \uC218 \uC788\uC5B4\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB294 \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uB2E4\uC2DC \uC77D\uC9C0 \uC54A\uACE0 \uAE30\uC5B5\uC744 \uADF8\uB300\uB85C \uB46C\uC694. \uB2EC\uB77C\uC9C4 \uAE00\uC744 \uAE30\uC5B5\uC5D0 \uB123\uC73C\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.":C.mixed?b("\uBC1B\uC544 \uB454 \uBC31\uC5C5\uC774 \uC788\uC73C\uBA74 \uBC31\uC5C5 \uD0ED\uC5D0\uC11C \uB2E4\uC2DC \uB123\uC5B4 \uC8FC\uC138\uC694. \uB123\uC744 \uB54C \uC774 \uBC29\uC758 \uCC44\uD305\uC5D0 \uB9DE\uCDB0\uC838\uC694."):Le?pt?b("'\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC790\uB9AC\uB97C \uBE44\uC6CC \uB450\uACE0, \uADF8 \uC7A5\uBA74\uACFC \uC0AC\uC2E4\uC744 \uADF8\uB300\uB85C \uAC00\uC9C4 \uCC44 \uC774\uC5B4 \uAC00\uC694. \uCC44\uD305 \uC804\uCCB4\uB97C \uAC00\uC838\uC628 \uBC29\uC774 \uC788\uB2E4\uBA74 \uAC70\uAE30\uC5D0 \uBC31\uC5C5\uC744 \uB123\uC5B4\uB3C4 \uB3FC\uC694(\uC6D0\uBB38\uAE4C\uC9C0 \uAC19\uC774 \uC788\uC5B4\uC694)."):b("'\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC790\uB9AC\uB97C \uBE44\uC6CC \uB450\uACE0, \uADF8 \uC7A5\uBA74\uACFC \uC0AC\uC2E4\uC744 \uADF8\uB300\uB85C \uAC00\uC9C4 \uCC44 \uC774\uC5B4 \uAC00\uC694. \uC9C0\uC6B4 \uBA54\uC2DC\uC9C0\uB97C \uAE30\uC5B5\uC5D0\uC11C\uB3C4 \uC9C0\uC6B0\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694."):pt?b("\uCC44\uD305 \uC804\uCCB4\uB97C \uAC00\uC838\uC628 \uBC29\uC5D0 \uBC31\uC5C5\uC744 \uB123\uC73C\uBA74 \uBAA8\uB450 \uB9DE\uC544\uC694. \uC774 \uBC29\uC5D0\uC11C \uADF8\uB300\uB85C \uC774\uC5B4 \uAC00\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694. \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC7A5\uBA74\uC740 \uC0AC\uB77C\uC838\uC694."):b("\uC774 \uBC29\uC5D0\uC11C \uADF8\uB300\uB85C \uC774\uC5B4 \uAC00\uB824\uBA74 '\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30'\uB97C \uACE8\uB77C \uC8FC\uC138\uC694. \uC5B4\uAE0B\uB09C \uACF3 \uB4A4\uC758 \uC7A5\uBA74\uC744 \uC0C8\uB85C \uB9CC\uB4E4\uC5B4\uC694. \uBA54\uC2DC\uC9C0\uB97C \uC228\uACA8\uC11C \uB9DE\uCD9C \uC218 \uC788\uB294 \uACF3\uC740 \uC228\uAE30\uBA74 \uC800\uC808\uB85C \uD480\uB824\uC694."):"",ze=async()=>{await ae(b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uC744\uAE4C\uC694?"),{body:b("\uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC7A5\uBD80\uB294 \uADF8\uB300\uB85C \uB450\uACE0 \uCC55\uD130\uC640 \uD070 \uD750\uB984\uB9CC \uC0C8\uB85C \uBB36\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uCC55\uD130 \xB7 \uD070 \uD750\uB984\uC740 \uBC14\uB00C\uC5B4\uC694."),ok:"\uB2E4\uC2DC \uBB36\uAE30"})&&await l(()=>E.post(O(m,"/chapters/rebuild")),b("\uCC55\uD130\uB97C \uB2E4\uC2DC \uBB36\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694."))},we=h=>()=>c(h),I=[];o.enabled||I.push({id:"on",title:"\uAE30\uC5B5 \uC4F0\uAE30",tone:"bad",state:b("\uC774 \uBC29\uC740 \uC544\uC9C1 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694"),action:{label:"\uCF1C\uAE30",disabled:Y,run:()=>{l(()=>E.post(O(m,"/enable")),b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uCF30\uC5B4\uC694. \uCC98\uC74C \uCF30\uB2E4\uBA74 '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."),["info"])}},detail:e("span",{class:"field-hint",children:b("\uCF1C\uBA74 \uB2F5\uC7A5\uB9C8\uB2E4 \uC7A5\uBA74\uACFC \uC7A5\uBD80\uB97C \uC800\uC808\uB85C \uC815\uB9AC\uD574\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uB044\uB354\uB77C\uB3C4 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.")})});let G=String(t?.settings?.connection??""),ue=o.liteConnection?.room&&o.liteConnection.room!=="follow"?o.liteConnection.room:"",Se=ue||G,Me=Se?B?.find(h=>h.id===Se)??null:null,Ve=!!t&&(!Se||B!==null&&!Me),Ke=!!ue;Ve&&I.push({id:"model",title:"\uC815\uB9AC \uBAA8\uB378",tone:"bad",state:Se?Ke?b("\uC774 \uBC29\uC774 \uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC5C6\uC5B4\uC84C\uC5B4\uC694. \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694"):"\uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC5C6\uC5B4\uC84C\uC5B4\uC694. \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694":"\uAE30\uC5B5\uC744 \uC815\uB9AC\uD560 \uC5F0\uACB0\uC744 \uACE8\uB77C \uC8FC\uC138\uC694",action:{label:"\uACE0\uB974\uAE30",run:we({tab:"settings"})},detail:e("span",{class:"field-hint",children:Ke?b("\uC124\uC815 \u203A \uC774 \uBC29\uC758 '\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0'\uC5D0\uC11C \uB2E4\uC2DC \uACE0\uB974\uAC70\uB098 '\uAE30\uBCF8\uAC12 \uB530\uB984'\uC73C\uB85C \uB3CC\uB824\uC694."):"\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5\uC758 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uC5D0\uC11C \uACE8\uB77C\uC694. \uC7A5\uBA74 \uC815\uB9AC \xB7 \uB300\uC0AC \uD655\uC778 \xB7 \uD68C\uC0C1\uC774 \uADF8 \uC5F0\uACB0\uC758 \uBAA8\uB378\uC744 \uC368\uC694."})});let je=q.state==="running"?q:ee,Be=!!(ee.error&&!o.summary?.needsRebuild||q.error&&!qe),It=(o.organizeFails?.length??0)>0,de=it||_e,Ze=o.scenes?.coveredThrough??0,Ht=()=>{l(()=>E.post(O(m,"/start"),{fresh:!1}),"\uC815\uB9AC\uB97C \uC2DC\uC791\uD588\uC5B4\uC694.")},vn=de?k&&C?e(En,{compare:k,lead:L,children:[e("span",{children:te}),X&&e("span",{class:"mem-align-redo",children:["\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uC73C\uBA74 \uC7A5\uBA74 ",X.count,"\uAC1C(",Ce,")\uB9CC \uC0C8\uB85C \uC801\uC5B4\uC694. \uB2E4\uB978 \uC7A5\uBA74\uACFC \uC0AC\uC2E4\uC740 \uADF8\uB300\uB85C\uC608\uC694."]}),U&&U.scenes>0&&e("span",{class:"mem-align-loss",children:["\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uC73C\uBA74 \uC7A5\uBA74 ",U.scenes,"\uAC1C\uC640 \uC54C\uAC8C \uB41C \uC0AC\uC2E4 ",U.facts,"\uAC1C",U.edits?`(\uC9C1\uC811 \uACE0\uCE5C \uAC83 ${U.edits}\uAC1C \uD3EC\uD568)`:"","\uAC00 \uC0AC\uB77C\uC9C0\uACE0 \uC0C8\uB85C \uB9CC\uB4E4\uC5B4\uC838\uC694.",gs(U)]}),it&&C.state!=="same"&&!pt&&e("span",{children:b("\uBA48\uCDB0 \uC788\uB294 \uB3D9\uC548\uC5D0\uB3C4 \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uAE30\uC5B5\uC774 \uADF8\uB300\uB85C \uB4E4\uC5B4\uAC00\uC694.")}),e("div",{class:"btn-row",children:[(k.canAccept||it&&C.state==="same")&&e("button",{class:"btn small primary",disabled:Y,onClick:()=>{R()},children:"\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30"}),X&&k.canAccept&&e("button",{class:"btn small",disabled:Y,onClick:()=>{Oe()},children:"\uBC14\uB010 \uC7A5\uBA74\uB9CC \uB2E4\uC2DC \uC77D\uAE30"}),Le&&!k.canAccept&&e("button",{class:"btn small primary",disabled:Y,onClick:()=>{mt()},children:"\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30"}),U&&U.scenes>0&&e("button",{class:"btn small",disabled:Y,onClick:()=>{xe()},children:"\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30"}),(C.mixed>0||pt&&!Le)&&e("button",{class:"btn small ghost",onClick:i,children:"\uBC31\uC5C5 \uD0ED\uC73C\uB85C"})]})]}):e("div",{class:"mem-note warn",children:[e("span",{children:b("\uC608\uC804 \uBA54\uC2DC\uC9C0\uAC00 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC77D\uC740 \uAC83\uACFC \uB2EC\uB77C\uC11C \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uC5B4\uC694.")}),Y?e("span",{children:"\uC815\uB9AC\uAC00 \uB05D\uB098\uBA74 \uC5B4\uB514\uAC00 \uC5B4\uAE0B\uB0AC\uB294\uC9C0 \uBCF4\uC5EC \uC904\uAC8C\uC694."}):D?e(z,{children:[e("span",{children:"\uC5B4\uB514\uAC00 \uC5B4\uAE0B\uB0AC\uB294\uC9C0 \uC0B4\uD3B4\uBCF4\uC9C0 \uBABB\uD588\uC5B4\uC694. '\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30'\uB294 \uBC84\uB9AC\uC9C0 \uC54A\uACE0 \uB9DE\uCD9C \uC218 \uC788\uB294 \uAC83\uB9CC \uB9DE\uCDB0\uC694."}),e("div",{class:"btn-row",children:e("button",{class:"btn small primary",disabled:Y,onClick:()=>{R()},children:"\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30"})})]}):e("span",{children:"\uC5B4\uB514\uAC00 \uC5B4\uAE0B\uB0AC\uB294\uC9C0 \uC0B4\uD3B4\uBCF4\uB294 \uC911\uC774\uC5D0\uC694\u2026"})]}):null,yn=ri(ee,!0,!!o.summary?.needsRebuild),nn=ri(q,!1,!!qe),Rn=yn===nn?`\uC7A5\uBD80\uC640 \uC7A5\uBA74 \uBAA8\uB450 ${yn}.`:`\uC7A5\uBD80\uB294 ${yn}. \uC7A5\uBA74\uC740 ${nn}.`,Vt=e(z,{children:[e("span",{class:"field-hint",children:[Rn,ee.state!=="running"&&ee.liteWait?b` 새 메시지 ${ee.liteWait.messages}개는 더 쌓이면 같이 읽어요.`:""]}),Q&&e("span",{class:"field-hint",children:["\uB9C8\uC9C0\uB9C9 \uC7A5\uBD80 \uC810\uAC80\uC5D0\uC11C \uB2EB\uC74C ",Q.closed,Q.feelingsResolved!=null?` (\uD480\uB9B0 \uAC10\uC815 ${Q.feelingsResolved})`:"",", \uD569\uCE68 ",Q.merged,Q.updated?`, \uC9C0\uAE08 \uC0C1\uD669 \uACE0\uCE68 ${Q.updated}`:"",Q.oldWaiting?`, \uC624\uB798 \uADF8\uB300\uB85C\uB77C \uBBF8\uB8EC \uD655\uC778 ${Q.oldWaiting}`:""]}),ee.error&&!o.summary?.needsRebuild&&e("p",{class:"mem-note warn",children:b(ee.error)}),q.error&&!qe&&e("p",{class:"mem-note warn",children:b(q.error)}),(o.organizeFails??[]).map(h=>e("p",{class:"mem-note warn",children:[b(h.what),"\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694",h.target||h.count>1?` (${[h.target,h.count>1?`\uC787\uB2EC\uC544 ${h.count}\uBC88`:""].filter(Boolean).join(", ")})`:"",": ",h.error?`${h.error}${/[.!?。]$/.test(h.error)?"":"."}`:"\uAE4C\uB2ED\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694."," ",h.what==="\uB300\uC0AC \uD655\uC778"?"\uD654\uC790\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD55C \uB300\uC0AC\uB294 \uADF8\uB300\uB85C \uC788\uACE0, \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uBB3C\uC5B4\uC694.":h.what==="\uBC14\uB010 \uC7A5\uBA74 \uB2E4\uC2DC \uC77D\uAE30"?"\uADF8 \uC7A5\uBA74\uC740 \uC608\uC804\uC5D0 \uC815\uB9AC\uD55C \uADF8\uB300\uB85C\uC608\uC694. \uC704\uC5D0\uC11C \uB2E4\uC2DC \uB204\uB974\uAC70\uB098 \uB2E4\uB978 \uAE38\uC744 \uACE8\uB77C \uC8FC\uC138\uC694.":"\uC7A5\uBA74\uC740 \uADF8\uB300\uB85C \uC788\uACE0, \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uD574 \uBD10\uC694.",h.count>1?" \uAC19\uC740 \uACF3\uC5D0\uC11C \uACC4\uC18D \uC548 \uB418\uBA74 \uC124\uC815\uC758 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.":""]},h.what)),e("div",{class:"btn-row",children:[e("button",{class:"btn small",disabled:Y,onClick:()=>{l(()=>E.post(O(m,"/tidy")),"\uC7A5\uBD80 \uC810\uAC80\uC744 \uC2DC\uC791\uD588\uC5B4\uC694.")},children:"\uC7A5\uBD80 \uC810\uAC80"}),(o.scenes?.chapters??0)>0&&e("button",{class:"btn small",disabled:Y,onClick:()=>{ze()},children:b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uAE30")}),e("button",{class:"btn small danger",disabled:Y,onClick:()=>T(!0),children:"\uAE30\uC5B5 \uCD08\uAE30\uD654"})]}),e("span",{class:"field-hint",children:b("'\uC774\uC5B4\uC11C \uC815\uB9AC'\uB294 \uBC00\uB9B0 \uC815\uB9AC(\uBAA8\uC544 \uB454 \uC0C8 \uBA54\uC2DC\uC9C0\uB3C4)\uB97C \uBC14\uB85C \uD574\uC694.")}),e("span",{class:"field-hint",children:"'\uC7A5\uBD80 \uC810\uAC80'\uC740 \uB05D\uB09C \uC77C\uC744 \uB2EB\uACE0 \uACB9\uCE5C \uC77C\uC744 \uD569\uCCD0\uC694. \uC624\uB798 \uADF8\uB300\uB85C\uC778 \uC77C\uC740 \uC544\uB798 '\uC190\uBCFC \uAE30\uB85D'\uC758 '\uC624\uB798\uB41C \uC77C'\uC5D0\uC11C \uC9C1\uC811 \uBCF4\uACE0 \uB2EB\uC544\uC694."}),e("span",{class:"field-hint",children:b("'\uAE30\uC5B5 \uCD08\uAE30\uD654'\uB294 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uBA54\uC2DC\uC9C0 1\uBC88\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC694. \uB204\uB974\uBA74 \uBB34\uC5C7\uC774 \uC9C0\uC6CC\uC9C0\uB294\uC9C0 \uBA3C\uC800 \uBCF4\uC5EC \uC8FC\uACE0, \uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8\uC744 \uB0A8\uAE38\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694.")})]}),an=Ze?b`메시지 ${Xe(Ze)}번까지 정리했어요`:"\uC544\uC9C1 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694",Ye={id:"scenes",title:"\uC7A5\uBA74 \uC815\uB9AC",tone:"ok",detail:Vt};if(Y?(Ye.state=e(z,{children:["\uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694",je.stage?`: ${b(je.stage)}`:"",je.total?` ${je.done??0}/${je.total}`:""]}),Ye.action={label:"\uBA48\uCD94\uAE30",run:()=>{l(()=>E.post(O(m,"/stop")),"\uBA48\uCD94\uB294 \uC911\uC774\uC5D0\uC694.")}}):de?(Ye.tone=it?"bad":"warn",Ye.state=it?b("\uBA48\uCDC4\uC5B4\uC694. \uAE30\uC5B5\uACFC \uCC44\uD305\uC774 \uC5B4\uAE0B\uB098 \uC788\uC5B4\uC694"):b("\uAE30\uC5B5\uACFC \uCC44\uD305\uC774 \uC870\uAE08 \uB2EC\uB77C\uC694"),Ye.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Ht,plain:!0,disabled:!o.enabled||Ve}):!o.enabled||Ve?(Ye.tone="wait",Ye.state=!o.enabled&&Ve?"\uC704 \uB450 \uAC00\uC9C0\uB97C \uC815\uD558\uBA74 \uC2DC\uC791\uD574\uC694":o.enabled?"\uC815\uB9AC \uBAA8\uB378\uC744 \uACE0\uB974\uBA74 \uC2DC\uC791\uD574\uC694":Ze?b`메시지 ${Xe(Ze)}번까지 정리했어요. 지금은 꺼져 있어요`:"\uAE30\uC5B5 \uC4F0\uAE30\uB97C \uCF1C\uBA74 \uC2DC\uC791\uD574\uC694",Ye.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Ht,disabled:!0}):Be||It?(Ye.tone=Be?"bad":"warn",Ye.state=Be?"\uC815\uB9AC\uAC00 \uC624\uB958\uB85C \uBA48\uCDC4\uC5B4\uC694":"\uC815\uB9AC\uD558\uB2E4 \uC548 \uB41C \uC77C\uC774 \uC788\uC5B4\uC694",Ye.forced=!0,Ye.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Ht}):(Ye.tone=Ze?"ok":"wait",Ye.state=an,Ye.action={label:"\uC774\uC5B4\uC11C \uC815\uB9AC",run:Ht}),de&&(Ye.forced=!0,Ye.wide=!0,Ye.holds=!Y,Ye.detail=e(z,{children:[vn,e("div",{class:"mem-st-inner",children:Vt})]})),I.push(Ye),!f){let h=o.speakerGaps??null,J=we({tab:"quotes"}),ge=(o.attributionRuns??0)>0||(q.attributionDiagnostics?.length??0)>0?e(Hr,{}):null,Ie=e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:J,children:"\uB300\uC0AC \uAC80\uC218 \uC5F4\uAE30"})});if(!h)I.push({id:"speakers",title:"\uB300\uC0AC\uC758 \uD654\uC790",tone:"wait",state:b("\uC7A5\uBA74\uC744 \uC815\uB9AC\uD558\uBA74 \uBCF4\uC5EC\uC694"),detail:ge??void 0});else if(!h.pair)I.push({id:"speakers",title:"\uB300\uC0AC\uC758 \uD654\uC790",tone:"wait",state:"\uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uD6D1\uC5B4\uBCFC \uC218 \uC788\uC5B4\uC694",action:{label:"\uB300\uC0AC \uAC80\uC218",run:J},detail:e(z,{children:[e("span",{class:"field-hint",children:b("\uC774 \uBC29\uC758 \uB300\uC0AC\uB9CC \uBAA8\uC544 \uB204\uAC00 \uD55C \uB9D0\uB85C \uC801\uD600 \uC788\uB294\uC9C0 \uBCF4\uACE0, \uD2C0\uB9B0 \uC904\uC744 \uB20C\uB7EC \uACE0\uCCD0\uC694. \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC5D0 \uC788\uC5B4\uC694.")}),ge]})});else{let Re=h.open+h.asked,wt=h.missed??0,ut=o.attributionCheck?.mode??"rules",yt=ut!=="rules"&&ut!=="off",Kt=`\uAE30\uC5B5 \uBAA8\uB378\uC744 ${Xe(Math.ceil(h.open/16))}\uBC88\uCBE4 \uBD88\uB7EC\uC694(\uB2F5\uC774 \uBAA8\uC790\uB780 \uC904\uC740 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uC11C, \uB9CE\uC73C\uBA74 \uADF8 \uB450 \uBC30)`,Aa=async()=>{await ae("\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C AI\uB85C \uCC44\uC6B8\uAE4C\uC694?",{body:`\uC544\uC9C1 \uBB3B\uC9C0 \uC54A\uC740 ${Xe(h.open)}\uC904\uC744 \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uAC00\uB824 \uB2EC\uB77C\uACE0 ${Kt}. ${Ot}`,ok:"\uCC44\uC6B0\uAE30"})&&await l(()=>E.post(ie(m,"/speakers/recheck"),{}),"\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694.",["info"])};I.push({id:"speakers",title:"\uB300\uC0AC\uC758 \uD654\uC790",tone:Re?"warn":"ok",state:h.open?`\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uAC00 ${Xe(Re)}\uC904 \uC788\uC5B4\uC694`:h.asked?`AI\uAC00 \uAC00\uB9AC\uC9C0 \uBABB\uD55C \uB300\uC0AC\uAC00 ${Xe(h.asked)}\uC904 \uC788\uC5B4\uC694`:"\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694",action:h.open&&yt?{label:"AI\uB85C \uCC44\uC6B0\uAE30",disabled:Y,run:()=>{Aa()}}:Re?{label:"\uB300\uC0AC \uAC80\uC218",run:J}:null,detail:e(z,{children:[h.open>0&&!yt&&e(z,{children:[e("span",{class:"field-hint",children:b(`\uC774 \uBC29\uC740 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC774 ${ut==="off"?"'\uB044\uAE30'\uB77C":"'\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C'\uB77C\uC11C"} \uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC544\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uB9D0\uD55C \uC0AC\uB78C \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uACE0, \uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uC9C1\uC811 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.`)}),ut==="rules"&&e("span",{class:"field-hint",children:"\uB450 \uC0AC\uB78C\uC774 \uC8FC\uACE0\uBC1B\uB294 \uB300\uC0AC\uB294 \uADDC\uCE59\uC774 \uCC44\uC6CC\uC694(\uC774\uB984\uC774\uB098 \uD638\uCE6D\uC73C\uB85C \uBD80\uB978 \uC904 \xB7 \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uC774 \uB098\uC628 \uC904 \xB7 \uB300\uC0AC\uB9CC \uC774\uC5B4\uC9C0\uB294 \uBB38\uB2E8). \uB0A8\uC740 \uC904\uC740 \uC55E\uB4A4\uAC00 \uB9DE\uC9C0 \uC54A\uAC70\uB098, \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uB358 \uC790\uB9AC\uC608\uC694."}),ut==="rules"&&e("span",{class:"field-hint",children:b(`\uB300\uC0AC \uAC80\uC218\uC758 'AI\uB85C \uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)'\uB97C \uB204\uB974\uBA74 \uC774\uBC88 \uD55C \uBC88\uB9CC \uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3C\uC5B4\uC694(${Xe(Math.ceil(h.open/16))}\uBC88\uCBE4).`)}),e("span",{class:"field-hint",children:b("\uB298 AI\uB85C \uCC44\uC6B0\uB824\uBA74 \uC124\uC815 \u203A \uC774 \uBC29\uC758 '\uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD'\uC744 'AI\uC5D0\uAC8C \uBB3B\uAE30'\uB85C \uBC14\uAFD4 \uC8FC\uC138\uC694. \uADF8 \uB4A4\uB85C\uB294 \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C\uB9C8\uB2E4 \uADDC\uCE59\uC73C\uB85C \uBABB \uAC00\uB9B0 \uB300\uC0AC\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3C\uC5B4\uC694.")}),e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:we({tab:"settings"}),children:"\uC124\uC815 \uC5F4\uAE30"})})]}),h.open>0&&yt&&e("span",{class:"field-hint",children:[h.asked>0?`\uC774 \uAC00\uC6B4\uB370 ${Xe(h.open)}\uC904\uC740 \uC544\uC9C1 \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC558\uC5B4\uC694.`:"\uC544\uC9C1 \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC740 \uB300\uC0AC\uC608\uC694."," 'AI\uB85C \uCC44\uC6B0\uAE30'\uB97C \uB204\uB974\uBA74 \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uAC00\uB824 \uB2EC\uB77C\uACE0 ",Kt,". ",Ot]}),wt>0&&e("span",{class:"field-hint",children:["\uC774 \uAC00\uC6B4\uB370 ",Xe(wt),"\uC904\uC740 \uC9C0\uB09C\uBC88\uC5D0 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC4F8 \uC218 \uC788\uB294 \uB2F5\uC744 \uC8FC\uC9C0 \uC54A\uC558\uC5B4\uC694(\uC5F0\uACB0\uC774 \uB04A\uACBC\uAC70\uB098, \uB2F5\uC774 \uC798\uB838\uAC70\uB098, \uBAA8\uB378\uC774 \uADF8 \uB300\uBAA9\uC5D0 \uB2F5\uD558\uC9C0 \uC54A\uC558\uC744 \uC218 \uC788\uC5B4\uC694). \uB2E4\uC2DC \uB204\uB974\uBA74 \uD55C \uBC88 \uB354 \uBB3B\uACE0, \uADF8\uB798\uB3C4 \uADF8\uB300\uB85C\uBA74 \uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F0\uB294 \uBAA8\uB378\uC744 \uBC14\uAFD4\uC11C \uB20C\uB7EC \uBCF4\uC138\uC694."]}),h.asked>0&&e("span",{class:"field-hint",children:["\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3C\uC5C8\uC9C0\uB9CC \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uAC00\uB9AC\uC9C0 \uBABB\uD55C \uB300\uC0AC\uAC00 ",Xe(h.asked),b("\uC904 \uC788\uC5B4\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uB9D0\uD55C \uC0AC\uB78C \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uACE0, \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uBAA8\uC544 \uBCF4\uACE0 \uC9C1\uC811 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.")]}),e("span",{class:"field-hint",children:"\uCC44\uC6CC\uC9C4 \uD654\uC790\uAC00 \uB9DE\uB294\uC9C0\uB294 \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC5D0\uC11C \uB300\uC0AC\uB9CC \uBAA8\uC544 \uD6D1\uC5B4\uBCFC \uC218 \uC788\uC5B4\uC694."}),(yt?h.open>0||!h.asked:!Re)&&Ie,ge]})})}}{let h=V.view,J=e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:we({tab:"settings"}),children:"\uC784\uBCA0\uB529 \uC124\uC815 \uC5F4\uAE30"})});if(!h)I.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:"wait",state:V.failed?"\uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694":"\uC138\uB294 \uC911\u2026"});else if(!h.on)I.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:"wait",state:"\uB73B\uC73C\uB85C \uCC3E\uAE30\uB97C \uAEBC \uB480\uC5B4\uC694",action:{label:"\uC124\uC815",run:we({tab:"settings"})},detail:e("span",{class:"field-hint",children:"\uB9D0\uC744 \uBC14\uAFD4 \uBB3C\uC5B4\uB3C4 \uBE44\uC2B7\uD55C \uC9C0\uB09C \uC7A5\uBA74\uC744 \uCC3E\uB294 \uAE30\uB2A5\uC774\uC5D0\uC694. \uAEBC \uB450\uBA74 \uB0B1\uB9D0\uB85C\uB9CC \uCC3E\uC544\uC694. \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C \uCF1C\uC694."})});else if(!h.model)I.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:"warn",state:"\uBAA8\uB378\uC774 \uC5C6\uC5B4\uC694. \uC5C6\uC5B4\uB3C4 \uAE30\uC5B5\uC740 \uB3CC\uC544\uC694",action:{label:"\uC124\uC815",run:we({tab:"settings"}),plain:!0},detail:e("span",{class:"field-hint",children:[t?.embedding?.error||"\uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0 \uD654\uBA74\uC758 \uACC4\uC815\uC5D0 \uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uB123\uAC70\uB098 \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C \uC9C1\uC811 \uC801\uC5B4 \uC8FC\uC138\uC694."," \uC784\uBCA0\uB529\uC774 \uC5C6\uC73C\uBA74 \uC9C0\uB09C \uC7A5\uBA74\uC744 \uB0B1\uB9D0\uB85C\uB9CC \uCC3E\uC544\uC694."]})});else{let ge=h.total??0,Ie=h.left??0,Re=h.job,wt=Re?.state==="running",ut=Re?.state==="failed",yt=o.vectors?.error??null,Kt={label:"\uC784\uBCA0\uB529\uD558\uAE30",disabled:V.doing||V.tidying||!Ie,run:()=>{V.start()}};I.push({id:"embed",title:"\uC784\uBCA0\uB529",tone:wt?"ok":ut?"bad":ge?Ie&&(h.manual||yt)?"warn":"ok":"wait",state:wt?`${Xe(ge-Ie)}/${Xe(ge)}\uAC1C \uB9CC\uB4DC\uB294 \uC911\uC774\uC5D0\uC694`:ut?"\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694":ge?Ie?h.manual?Ie===ge?`\uC870\uAC01 ${Xe(ge)}\uAC1C\uB97C \uC544\uC9C1 \uB9CC\uB4E4\uC9C0 \uC54A\uC558\uC5B4\uC694`:`${Xe(ge)}\uAC1C \uC911 ${Xe(Ie)}\uAC1C\uAC00 \uC5C6\uC5B4\uC694`:`${Xe(Ie)}\uAC1C\uB294 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB9CC\uB4E4\uC5B4\uC694`:`\uC870\uAC01 ${Xe(ge)}\uAC1C\uAC00 \uBAA8\uB450 \uC788\uC5B4\uC694`:b("\uC544\uC9C1 \uC784\uBCA0\uB529\uD560 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694"),action:wt?{label:"\uC784\uBCA0\uB529 \uBA48\uCD94\uAE30",run:()=>{V.stop()}}:Ie?Kt:null,forced:ut,detail:e(z,{children:[e("span",{class:"field-hint",children:ys(h,!0)}),ut&&Re?.error&&e("p",{class:"mem-note warn",children:["\uC784\uBCA0\uB529\uC774 \uBA48\uCDC4\uC5B4\uC694. ",Re.error]}),yt&&!ut&&e("p",{class:"mem-note warn",children:["\uCD5C\uADFC \uC0C9\uC778 \uC2E4\uD328: ",yt]}),!wt&&V.tidying&&Ie>0&&e("span",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uB204\uB97C \uC218 \uC5C6\uC5B4\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB20C\uB7EC \uC8FC\uC138\uC694."}),e("span",{class:"field-hint",children:h.manual?"\uC9C0\uAE08\uC740 '\uC784\uBCA0\uB529\uD558\uAE30'\uB97C \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uC5B4\uC694. \uC800\uC808\uB85C \uB9CC\uB4E4\uAC8C \uD558\uB824\uBA74 \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C '\uC784\uBCA0\uB529\uC740 \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uAE30'\uB97C \uAEBC\uC694.":"\uC11C\uC7AC\uB97C \uACE0\uCE5C \uB4A4\uC5D0 \uD55C \uBC88\uC5D0 \uB9CC\uB4E4\uB824\uBA74 \uC124\uC815 \u203A \uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)\uC5D0\uC11C '\uC784\uBCA0\uB529\uC740 \uB204\uB97C \uB54C\uB9CC \uB9CC\uB4E4\uAE30'\uB97C \uCF1C\uC694."}),J]})})}}{let h=[],J=a?.open??0;J>0&&h.push({key:"conflicts",label:`\uCDA9\uB3CC ${Xe(J)}`,to:{tab:"facts"},why:"\uCDA9\uB3CC: \uAC19\uC740 \uC0AC\uB78C \xB7 \uB300\uC0C1\uC758 \uAE30\uB85D \uAC00\uC6B4\uB370 \uC11C\uB85C \uC5B4\uAE0B\uB098 \uBCF4\uC774\uB294 \uAC83\uC774\uC5D0\uC694. \uC0AC\uC2E4 \u203A \uC778\uBB3C\uC758 '\uC11C\uB85C \uB2E4\uB978 \uAE30\uB85D'\uC5D0\uC11C \uC5B4\uB290 \uCABD\uC744 \uB0A8\uAE38\uC9C0 \uB2F5\uD574\uC694."}),fe.length>0&&h.push({key:"old",label:`\uC624\uB798\uB41C \uC77C ${Xe(fe.length)}`,to:{tab:"ledger"},why:b`오래된 일: 메시지가 ${pn}개 넘게 쌓이도록 말이 없는 끝나지 않은 일이에요. 끝났는지 보고 골라서 닫아요.`}),F.length>0&&h.push({key:"overdue",label:`\uC9C0\uB09C \uAE30\uD55C ${Xe(F.length)}`,to:{tab:"promises"},why:`\uC9C0\uB09C \uAE30\uD55C: ${F.slice(0,2).map(ge=>v(ge.title)).join(", ")}${F.length>2?` \uC678 ${F.length-2}\uAC1C`:""}`}),s>0&&h.push({key:"names",label:`\uACB9\uCE5C \uC774\uB984 ${Xe(s)}`,to:{tab:"names"},why:"\uACB9\uCE5C \uC774\uB984: \uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB530\uB85C \uC800\uC7A5\uB418\uC5C8\uC744 \uC218 \uC788\uC5B4\uC694. \uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC\uC5D0\uC11C \uD55C \uC0AC\uB78C\uC73C\uB85C \uBAA8\uC544\uC694."}),ce.length>0&&h.push({key:"plans",label:`\uC791\uAC00 \uACC4\uD68D ${Xe(ce.length)}`,to:{tab:"ledger"},soft:!0,why:`\uC791\uAC00 \uACC4\uD68D: ${p?b("\uC4F0\uC9C0 \uC54A\uAE30\uB85C \uD574\uC11C \uB2F5\uC7A5\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694. \uD544\uC694 \uC5C6\uC73C\uBA74 \uB2EB\uAC70\uB098 \uC9C0\uC6CC \uC8FC\uC138\uC694."):b("\uC774\uC57C\uAE30\uC5D0\uC11C \uC774\uBBF8 \uB4DC\uB7EC\uB09C \uACC4\uD68D\uC774 \uC788\uC73C\uBA74 \uB2EB\uC544 \uC8FC\uC138\uC694(\uB2F5\uC7A5\uC5D0 '\uC778\uBB3C\uB4E4\uC740 \uBAA8\uB984'\uC73C\uB85C \uACC4\uC18D \uB4E4\uC5B4\uAC00\uC694).")}`}),I.push({id:"records",title:"\uC190\uBCFC \uAE30\uB85D",tone:h.some(ge=>!ge.soft)?"warn":"ok",state:h.length?void 0:"\uC9C0\uAE08\uC740 \uC5C6\uC5B4\uC694",body:h.length?e("div",{class:"mem-st-chips",children:h.map(ge=>e("button",{class:"mem-st-chip","data-chip":ge.key,onClick:we(ge.to),children:ge.label},ge.key))}):void 0,detail:h.length?e(z,{children:h.map(ge=>e("span",{class:"field-hint",children:ge.why},ge.key))}):void 0})}let xt=I.filter(h=>h.tone==="bad"||h.tone==="warn"),Mt=!!(V.view?.on&&!V.view.model),et=xt.length>0&&xt.every(h=>h.id==="on"||h.id==="model"||h.id==="embed"&&Mt),kn=!Ze&&!(o.scenes?.count??0),Fn=h=>!!(h.action&&!h.action.disabled&&!h.action.plain),xn=xt.findIndex(h=>h.holds),sn=(xn<0?xt:xt.slice(0,xn)).find(Fn)?.id??(xn<0&&kn&&!Y&&Fn(Ye)?"scenes":null),Nn=Me?Me.model?`${Me.name} (${Me.model})`:Me.name:"";return e(z,{children:[(be?.broken??[]).map(h=>e("p",{class:"mem-note",role:"alert",children:e("span",{children:["\uAE30\uC5B5 \uD30C\uC77C ",h.file,"\uC744(\uB97C) ",h.reason==="version"?`\uC774 \uD310\uC758 \uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uBAA8\uB974\uB294 \uD615\uC2DD\uC774\uB77C(${h.error})`:"\uC77D\uC9C0 \uBABB\uD574\uC11C"," \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uB3C4\uB85D \uC774 \uD30C\uC77C\uC758 \uC800\uC7A5\uACFC \uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694.",h.backup?` \uC6D0\uB798 \uD30C\uC77C \uC0AC\uBCF8: ${h.backup}`:""]})},h.file)),(be?.failed?.length??0)>0&&e("p",{class:"mem-note",children:["\uAE30\uC5B5 \uC11C\uC7AC\uC758 \uC77C\uBD80 \uAE30\uB2A5(",be.failed.join(", "),")\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694. \uB9C8\uB9AC\uB098\uB77C\uB294 \uADF8\uB300\uB85C \uB3CC\uC544\uC694."]}),g&&e("p",{class:"field-hint mem-lead",children:"\uC18C\uC124\uC758 \uAE30\uC5B5 \uC11C\uC7AC\uC608\uC694. \uCC55\uD130 \uD558\uB098\uB97C \uAE00 \uD55C \uD3B8\uC73C\uB85C \uC77D\uC5B4 \uC7A5\uBA74\uC73C\uB85C \uC815\uB9AC\uD574\uC694. \uC804\uBB38\uC73C\uB85C \uBCF4\uB0B4\uB294 \uB9C8\uC9C0\uB9C9 \uCC55\uD130\uB4E4(\uC774\uC57C\uAE30 \uC124\uC815\uC758 '\uC804\uBB38 \uC720\uC9C0')\uC740 \uC544\uC9C1 \uC77D\uC9C0 \uC54A\uACE0, \uADF8 \uC55E \uCC55\uD130\uBD80\uD130 \uAE30\uC5B5\uC774 \uB9E1\uC544\uC694. \uB2E4\uC74C \uCC55\uD130\uB97C \uC4F8 \uB54C '\uC9C0\uB09C \uCC55\uD130 \uC694\uC57D' \uC790\uB9AC\uC5D0 \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC00\uACE0, \uAE30\uC5B5\uC774 \uC77D\uC740 \uCC55\uD130\uC758 \uC694\uC57D\uC740 \uBCF4\uB0B4\uC9C0 \uC54A\uC544\uC694."}),e("section",{class:"mem-panel mem-st","aria-label":"\uC11C\uC7AC \uC0C1\uD0DC",children:[e("div",{class:"mem-panel-h",children:[e("b",{children:"\uC11C\uC7AC \uC0C1\uD0DC"}),e(ne,{tone:xt.length?"warn":Y?"ink":kn?void 0:"ok",children:xt.length?`${et?"\uC815\uD560 \uAC83":"\uC190\uBCFC \uAC83"} ${xt.length}`:Y?"\uC815\uB9AC\uD558\uB294 \uC911":kn?"\uC544\uC9C1 \uC815\uB9AC \uC804":"\uBAA8\uB450 \uC88B\uC544\uC694"})]}),I.map(h=>e(zr,{line:h,open:M===h.id,primary:sn===h.id,onToggle:()=>P(M===h.id?null:h.id)},h.id)),Nn&&!Ve&&e("div",{class:"mem-st-foot",children:[e("span",{children:["\uC815\uB9AC \uBAA8\uB378: ",Nn,ue?e("span",{class:"mem-nowrap",children:[" ",b("(\uC774 \uBC29\uB9CC)")]}):null]}),e("button",{class:"mem-inline",onClick:we({tab:"settings"}),children:"\uC124\uC815 \u203A"})]})]}),A&&e(ya,{onClose:()=>T(!1)}),(k?.report?.chat.gaps??0)>0&&!(it||_e)&&e("p",{class:"field-hint mem-gaps",children:[b("\uC774 \uBC29\uC5D0\uB294 \uBE48 \uC790\uB9AC\uAC00 "),k.report.chat.gaps.toLocaleString("ko-KR"),b("\uAC1C \uC788\uC5B4\uC694. \uAE30\uC5B5\uC740 \uC77D\uC5C8\uC9C0\uB9CC \uC774 \uBC29\uC5D0\uB294 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uC758 \uC790\uB9AC\uC608\uC694. \uAE30\uC5B5 \uC11C\uC7AC\uC758 \uBA54\uC2DC\uC9C0 \uBC88\uD638\uB294 \uBE48 \uC790\uB9AC\uAE4C\uC9C0 \uC138\uC694.")]}),e("div",{class:"mem-stats",children:[e("button",{class:"mem-stat",onClick:()=>c({tab:"scenes"}),children:[e("b",{children:o.scenes?.count??0}),e("span",{children:"\uC7A5\uBA74"}),e("small",{children:o.scenes?.coveredThrough?g?b`메시지 ${o.scenes.coveredThrough}번까지`:`${Xe(o.scenes.coveredThrough)}\uBC88\uAE4C\uC9C0`:"\uC544\uC9C1 \uC815\uB9AC \uC804"})]}),(o.scenes?.chapters??0)>0&&e("button",{class:"mem-stat",onClick:()=>c({tab:"scenes"}),children:[e("b",{children:o.scenes.chapters}),e("span",{children:b("\uCC55\uD130")})]}),e("button",{class:"mem-stat",onClick:()=>c({tab:"facts"}),children:[e("b",{children:o.scenes?.facts??0}),e("span",{children:"\uC54C\uAC8C \uB41C \uAC83"})]}),e("button",{class:"mem-stat",onClick:()=>c({tab:"ledger"}),children:[e("b",{children:o.threadStats?.open??H.length}),e("span",{children:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C"})]}),e("button",{class:"mem-stat",onClick:()=>c({tab:"inject"}),children:[e("b",{children:aa(o.rendered).toLocaleString()}),e("span",{children:"\uB123\uB294 \uAE30\uC5B5"}),e("small",{children:"\uB300\uB7B5 \uD1A0\uD070"})]})]}),(o.selectedCount??0)>0&&e(qr,{}),(n?.trackers?.items?.length??0)>0&&e(se,{title:"\uC138\uACE0 \uC788\uB294 \uAC83",hint:`\uACE0\uCE58\uAE30\uC640 \uB354\uD558\uAE30\uB294 \uC0AC\uC2E4 \u203A ${f?"\uBB3C\uAC74\xB7\uD2B8\uB798\uCEE4":"\uC0C1\uD0DC\xB7\uC7A5\uC18C\xB7\uBB3C\uAC74"}\uC5D0\uC11C \uD574\uC694.`,children:e("div",{class:"mem-tiles",children:n.trackers.items.map(h=>e("div",{class:"mem-tile",children:[e("small",{children:v(h.label)}),e("b",{children:h.status?.text??""}),h.inject&&h.inject!=="off"&&e("small",{children:b("\uB2F5\uC7A5\uC5D0 \uB123\uC74C")})]},h.id))})}),(u.length>0||Fe.length>0)&&e(se,{title:"\uCD5C\uADFC \uBC14\uB010 \uAC83",children:[u.map((h,J)=>e("div",{class:"mem-recent",children:[e("small",{children:`${String(h.at.getHours()).padStart(2,"0")}:${String(h.at.getMinutes()).padStart(2,"0")}`}),e("span",{children:h.text}),h.undo&&e("button",{class:"btn small ghost",onClick:()=>{l(async()=>{await h.undo(),h.undo=null,h.text+=" (\uB418\uB3CC\uB9BC)"},"\uB418\uB3CC\uB838\uC5B4\uC694.",["threads","info"])},children:"\uB418\uB3CC\uB9AC\uAE30"})]},J)),Fe.map(h=>e("div",{class:"mem-recent",children:[e("small",{children:"\uC800\uC808\uB85C"}),e("span",{children:[h.id," ",v(h.title)," \uB2EB\uD798: ",v(h.closed?.how??"")]}),e("button",{class:"btn small ghost",onClick:()=>{l(()=>E.post(O(m,`/threads/${ye(h.id)}/reopen`)),`${h.id} \uD56D\uBAA9\uC744 \uB2E4\uC2DC \uC5F4\uC5C8\uC5B4\uC694.`,["threads","info"])},children:"\uB2E4\uC2DC \uC5F4\uAE30"})]},h.id))]}),(o.deadlines?.length??0)>0&&e(se,{title:"\uAE30\uD55C",tools:o.storyDate?e(ne,{children:[d==="real"?"\uC624\uB298":"\uC791\uC911 \uC624\uB298"," ",o.storyDate]}):void 0,hint:b("\uAE30\uD55C\uC774 \uAC00\uAE4C\uC6B4 \uAC83\uBD80\uD130 \uB2F5\uC7A5\uB9C8\uB2E4 \uB4E4\uC5B4\uAC00\uC694. \uAE30\uD55C\uC774 \uC9C0\uB098\uACE0 \uBA54\uC2DC\uC9C0 50\uAC1C \uB3D9\uC548 \uB9D0\uC774 \uC5C6\uC73C\uBA74 '\uBCF4\uAD00 \uC911'\uC774 \uB418\uC5B4 \uAD00\uB828 \uC774\uC57C\uAE30\uAC00 \uB098\uC62C \uB54C\uB9CC \uB4E4\uC5B4\uAC00\uC694."),children:o.deadlines.map(h=>e("div",{class:"mem-prow",children:[e("span",{class:h.state==="ahead"||h.state==="unknown"?"mem-tag":"mem-badge",children:ia(h)}),e("span",{class:"mem-prow-text",children:[e("b",{children:v(h.title)}),e("small",{class:"field-hint",children:[" ",h.id,", ",h.date,h.time?` ${h.time}`:"",h.who?`, ${h.who}`:""]})]}),e(nt,{label:`${h.id} \uC57D\uC18D \uBCF4\uAE30`,onClick:()=>c({tab:"promises",thread:h.id})})]},h.id))})]})}function qr(){let{info:t,act:n,chatId:a}=W(),[s,i]=_(null),[o,r]=_(null),l=()=>{E.get(O(a,"/selected-memories")).then(m=>i(m.items)).catch(()=>i([]))};return Z(l,[a,JSON.stringify(t?.selectedStamp??null)]),e(se,{title:"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5",count:t?.selectedCount,hint:b("\uCC44\uD305 \uAE00\uC744 \uAE38\uAC8C \uB20C\uB7EC \uACE0\uB978 \uB4A4 '\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC'\uD55C \uAC70\uC608\uC694. \uAD00\uB828\uB41C \uC774\uC57C\uAE30\uAC00 \uB098\uC624\uBA74 \uC6D0\uBB38\uACFC \uD568\uAED8 \uCC38\uACE0\uD574\uC694."),children:[!s&&e("span",{class:"field-hint",children:"\uD3BC\uCE58\uB294 \uC911\u2026"}),s?.map(m=>e("div",{class:"mem-thread",children:[e("div",{class:"mem-card-main",children:[e("b",{class:"mem-title",children:[m.title,m.stale?" (\uC6D0\uBB38 \uBC14\uB01C)":""]}),e("span",{class:"mem-sum",children:m.summary})]}),e(nt,{label:`${m.title} \uACE0\uCE58\uAE30`,onClick:()=>r(m)})]},m.id)),o&&e(bs,{item:o,onClose:()=>r(null),onSave:async(m,c)=>{await n(()=>E.post(ie(a,`/selected-memory/${ye(o.id)}`),{title:m,summary:c}),"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5\uC744 \uACE0\uCCE4\uC5B4\uC694.",["info"])&&(r(null),l())},onRemove:async()=>{await ae("\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await n(()=>E.del(O(a,`/selected-memory/${ye(o.id)}`)),"\uACE0\uB978 \uAE30\uC5B5\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["info"])&&(r(null),l())}})]})}var Br={agree:"\uB450 \uD310\uB2E8 \uC77C\uCE58","one-proven":"\uD55C \uD310\uB2E8\uB9CC \uADFC\uAC70 \uD655\uC778","single-answer":"\uD55C \uD310\uB2E8\uB9CC \uBC1B\uC74C",disagree:"\uB450 \uD310\uB2E8\uC774 \uB2E4\uB984",reask:"\uB2E4\uC2DC \uBB3C\uC5B4 \uD655\uC778","no-proven-speaker":"\uADFC\uAC70 \uC788\uB294 \uD654\uC790 \uC5C6\uC74C",vocative:"\uB300\uC0AC \uC548\uC5D0\uC11C \uBD88\uB9B0 \uC0AC\uB78C\uC744 \uD654\uC790\uB85C \uB2F5\uD568",kept:"\uAE30\uC874 \uAC12 \uC720\uC9C0","kept-disagree":"\uD310\uB2E8\uC774 \uB2EC\uB77C \uAE30\uC874 \uAC12 \uC720\uC9C0","cleared-vocative":"\uBD88\uB9B0 \uC0AC\uB78C\uC774 \uD654\uC790\uB85C \uC800\uC7A5\uB418\uC5B4 \uC9C0\uC6C0","cleared-narration":"\uC606 \uC11C\uC220\uACFC \uB9DE\uC9C0 \uC54A\uC544 \uC9C0\uC6C0",narration:"\uC606 \uC11C\uC220\uC774 \uAC00\uB9AC\uD0A8 \uD654\uC790",sender:"\uBA54\uC2DC\uC9C0 \uC791\uC131\uC790",manual:"\uC9C1\uC811 \uACE0\uCE5C \uB300\uC0AC\uB77C \uAC74\uB108\uB700","changed-during-check":"\uD655\uC778 \uC911 \uBC14\uB00C\uC5B4 \uAC74\uB108\uB700",malformed:"\uC751\uB2F5 \uD615\uC2DD \uC624\uB958",unanswered:"\uC751\uB2F5 \uC5C6\uC74C","message-missing":"\uC6D0\uBB38 \uBA54\uC2DC\uC9C0 \uC5C6\uC74C","message-changed":"\uC6D0\uBB38 \uBA54\uC2DC\uC9C0\uAC00 \uBC14\uB01C","pointer-mismatch":"\uC6D0\uBB38 \uC704\uCE58\uAC00 \uB9DE\uC9C0 \uC54A\uC74C","vocative-speaker":"\uBD88\uB9B0 \uC0AC\uB78C\uC774 \uD654\uC790","narration-speaker":"\uC606 \uC11C\uC220\uACFC \uB2E4\uB978 \uD654\uC790","narration-fill":"\uC606 \uC11C\uC220\uB85C \uD654\uC790 \uCC44\uC6C0","story-pronoun":"\uB9D0\uAF2C\uB9AC\uC758 he \xB7 she\uB85C \uD654\uC790 \uCC44\uC6C0","story-paragraph":"\uAC19\uC740 \uBB38\uB2E8\uC758 \uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6C0","relay-listener":"\uC804\uD574 \uB2EC\uB77C\uB294 \uC81C3\uC790\uB97C \uC0C1\uB300\uC5D0\uC11C \uBE8C","self-listener":"\uD654\uC790\uAC00 \uC0C1\uB300\uC5D0 \uD3EC\uD568","vocative-listener":"\uBD88\uB9B0 \uC0AC\uB78C\uC744 \uC0C1\uB300\uB85C",reply:"\uC55E \uB300\uC0AC\uC5D0 \uB300\uD55C \uB300\uB2F5","narration-conflict":"\uC606 \uC11C\uC220\uACFC \uB2E4\uB978 \uD654\uC790","role-name":"\uC606 \uC11C\uC220\uC758 \uC5ED\uD560\uC744 \uC7A5\uBA74\uC5D0\uC11C \uC774\uB984\uC73C\uB85C \uD655\uC778","evidence-missing":"\uADFC\uAC70\uAC00 \uC6D0\uBB38\uC5D0 \uC5C6\uC74C","evidence-in-quote":"\uADFC\uAC70\uAC00 \uB300\uC0AC \uC548\uC5D0\uB9CC \uC788\uC74C","evidence-unanchored":"\uADFC\uAC70\uC5D0 \uD654\uC790 \uC774\uB984\uC774\uB098 \uC5ED\uD560\uC774 \uC5C6\uC74C","role-unresolved":"\uC5ED\uD560\uC758 \uC774\uB984\uC744 \uC6D0\uBB38\uC5D0\uC11C \uBABB \uCC3E\uC74C","unknown-name":"\uBAA8\uB974\uB294 \uC774\uB984",label:"\uD654\uC790 \uD45C\uAE30",evidence:"\uC11C\uC220 \uADFC\uAC70","pair-context":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uBB38\uB9E5\uC73C\uB85C \uAC00\uB9B0 \uD654\uC790",blank:"\uBE44\uC6C0",applied:"\uC800\uC7A5",unchanged:"\uADF8\uB300\uB85C",skipped:"\uAC74\uB108\uB700","single-clean":"\uD55C \uBC88 \uD655\uC778 (\uBB38\uC81C \uC5C6\uC74C)","swapped-reversed":"\uD654\uC790\uC640 \uC0C1\uB300\uAC00 \uB4A4\uBC14\uB00C\uC5B4 \uBC14\uB85C\uC7A1\uC74C","cleared-reversed":"\uB450 \uD310\uB2E8 \uBAA8\uB450 \uC800\uC7A5\uB41C \uD654\uC790\uB97C \uC0C1\uB300\uB85C \uBD10\uC11C \uC9C0\uC6C0","cleared-label":"\uD654\uC790 \uD45C\uAE30\uAC00 \uC11C\uC220\uACFC \uB9DE\uC9C0 \uC54A\uC544 \uC9C0\uC6C0","label-contradicted":"\uD654\uC790 \uD45C\uAE30\uAC00 \uC606 \uC11C\uC220\uACFC \uB9DE\uC9C0 \uC54A\uC74C","kept-listener":"\uB450 \uD310\uB2E8\uC774 \uAC19\uC740 \uAE30\uC874 \uC0C1\uB300 \uC720\uC9C0","agreed-listener":"\uB450 \uD310\uB2E8\uC774 \uAC19\uC740 \uC0C1\uB300 \uCD94\uAC00","reversed-listener":"\uC800\uC7A5\uB410\uB358 \uD654\uC790\uB97C \uC0C1\uB300\uB85C","title-listener":"\uD638\uCE6D\uC73C\uB85C \uBD88\uB9B0 \uC0AC\uB78C\uC744 \uC0C1\uB300\uB85C","address-book":"\uD638\uCE6D \uC0AC\uC804\uC758 \uBD80\uB974\uB294 \uB9D0\uB85C \uBD88\uB9B0 \uC0AC\uB78C\uC744 \uC0C1\uB300\uB85C",settled:"\uADDC\uCE59\uC73C\uB85C \uD655\uC815","settled-label":"\uADDC\uCE59\uC73C\uB85C \uD655\uC815 (\uD654\uC790 \uD45C\uAE30)","settled-narration":"\uADDC\uCE59\uC73C\uB85C \uD655\uC815 (\uC606 \uC11C\uC220)","settled-sender":"\uADDC\uCE59\uC73C\uB85C \uD655\uC815 (\uBA54\uC2DC\uC9C0 \uC791\uC131\uC790)","differs-from-stored":"\uC800\uC7A5 \uAC12\uACFC \uB2E4\uB978 \uD310\uB2E8","listener-differs":"\uC0C1\uB300\uAC00 \uC800\uC7A5 \uAC12\uACFC \uB2E4\uB984","listener-rejected":"\uC0C1\uB300 \uADFC\uAC70 \uBD80\uC871",role:"\uC5ED\uD560\uB85C\uB9CC \uB098\uC628 \uD654\uC790","listener-evidence":"\uC0C1\uB300 \uADFC\uAC70\uAC00 \uC6D0\uBB38\uC5D0 \uC5C6\uC74C","listener-relay":"\uC804\uD574 \uB2EC\uB77C\uB294 \uC81C3\uC790","listener-unknown-name":"\uBAA8\uB974\uB294 \uC0C1\uB300 \uC774\uB984","kept-agreed":"\uB450 \uD310\uB2E8\uACFC \uBD80\uB978 \uC0C1\uB300\uAC00 \uB9DE\uC544 \uAE30\uC874 \uAC12 \uC720\uC9C0","empty-speaker":"\uC800\uC7A5\uB41C \uD654\uC790\uAC00 \uC5C6\uC74C",relocated:"\uC6D0\uBB38 \uC704\uCE58\uB97C \uACE0\uCE68","pointer-updated":"\uAC19\uC740 \uBA54\uC2DC\uC9C0\uC5D0\uC11C \uB300\uC0AC\uB97C \uCC3E\uC544 \uC704\uCE58\uB97C \uACE0\uCE68","turn-vocative":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uC774\uB984\uC744 \uBD80\uB974\uC9C0 \uC54A\uC740 \uCABD\uC774 \uD654\uC790","turn-flow":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uC8FC\uACE0\uBC1B\uB294 \uD750\uB984\uC73C\uB85C \uD654\uC790 \uCC44\uC6C0","turn-cleared":"\uC8FC\uACE0\uBC1B\uB294 \uD750\uB984\uC774 \uBC14\uB00C\uC5B4 \uB3C4\uB85C \uBE44\uC6C0","turn-named":"\uB450 \uC0AC\uB78C\uC758 \uBC29: \uB300\uC0AC\uC5D0 \uC774\uB984\uC774 \uB098\uC624\uC9C0 \uC54A\uC740 \uCABD\uC774 \uD654\uC790"},jt=t=>String(t??"").split(",").filter(Boolean).map(n=>b(Br[n]??n)).join(", "),ci={off:"\uB044\uAE30",rules:"\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C",default:"AI\uC5D0\uAC8C \uBB3B\uAE30",thorough:"\uAF3C\uAF3C\uD788",once:"AI\uB85C \uD55C \uBC88 \uCC44\uC6C0"};function Hr(){let{info:t,chatId:n}=W(),[a,s]=_(null),[i,o]=_(!1),[r,l]=_("");Z(()=>{i&&E.get(O(n,"/attribution-log")).then(p=>s(p.runs)).catch(()=>s([]))},[i,n,JSON.stringify(t?.attributionStamp??null)]);let m=p=>p?`${p.by||"\uBBF8\uD655\uC815"} \u2192 ${Array.isArray(p.to)?p.to.join(", ")||"\uBBF8\uD655\uC815":p.to||"\uBBF8\uD655\uC815"}`:"\uC751\uB2F5 \uC5C6\uC74C",c=p=>p?.byReason?` (${jt(p.byReason)})`:"",u=p=>{let g=r.trim().replace(/^#/,"");return!!g&&!(p===g||p.startsWith(g.includes(".")?g:`${g}.`))},d=(p,g)=>{let v=`${p.number}.${p.sentence}`;if(u(v))return null;let k=[];return p.role&&k.push(`\uC5ED\uD560: ${p.role}${p.roleName?` \u2192 ${p.roleName}`:" (\uC7A5\uBA74\uC5D0\uC11C \uC774\uB984\uC744 \uBABB \uCC3E\uC74C)"}`),p.first!==void 0&&p.source!=="rule"&&k.push(`\uCCAB \uD310\uB2E8: ${m(p.first)}${c(p.first)}`,p.asked===1?"\uB450 \uBC88\uC9F8 \uD310\uB2E8: \uBB3B\uC9C0 \uC54A\uC74C (\uCCAB \uD310\uB2E8\uC5D0 \uBB38\uC81C \uC5C6\uC74C)":`\uB450 \uBC88\uC9F8 \uD310\uB2E8: ${m(p.second)}${c(p.second)}`),p.reask&&k.push(`\uB2E4\uC2DC \uBB3C\uC74C: ${m(p.reask)}${c(p.reask)}`),p.violations?.length&&k.push(`\uAC80\uD1A0 \uC774\uC720: ${jt(p.violations.join(","))}`),p.asked===2&&p.flags?.length&&k.push(`\uB2E4\uC2DC \uBB3C\uC740 \uC774\uC720: ${jt(p.flags.join(","))}`),p.fired?.length&&k.push(`\uC801\uC6A9\uD55C \uADDC\uCE59: ${jt(p.fired.join(","))}`),p.rejected?.length&&k.push(`\uBC1B\uC544\uB4E4\uC774\uC9C0 \uC54A\uC740 \uC774\uC720: ${jt(p.rejected.join(","))}`),p.before&&k.push(`\uC800\uC7A5 \uC804: ${m(p.before)}`),p.after&&k.push(`\uC800\uC7A5 \uD6C4: ${m(p.after)}`),k.push(`\uACB0\uACFC: ${jt(p.decision)}${p.rule?`, ${jt(p.rule)}`:p.agreed?.reason?`, ${jt(p.agreed.reason)}`:""}`),e("p",{class:"mem-attr",children:[e("b",{children:[p.scene?`${p.scene} `:"","#",v]}),p.source==="rule"?" (\uADDC\uCE59)":"",p.from?` (\uC804\uC5D0\uB294 #${p.from.number}.${p.from.sentence})`:"",k.map((w,D)=>e("span",{children:[e("br",{}),w]},D))]},g)},f=t?.sceneJob?.state==="running"?t.sceneJob.attributionDiagnostics??[]:[];return e("details",{class:"mem-fold-inner",open:i,onToggle:p=>o(p.target.open),children:[e("summary",{children:["\uB300\uC0AC \uD655\uC778 \uAE30\uB85D (",t?.attributionRuns??0,"\uD68C",f.length?", \uC9C4\uD589 \uC911":"","), \uD655\uC778 \uBC29\uC2DD: ",ci[t?.attributionCheck?.mode??"rules"]??t?.attributionCheck?.mode]}),e("p",{class:"field-hint",children:"\uD654\uC790 \xB7 \uC0C1\uB300 \uD310\uB2E8\uACFC \uC800\uC7A5 \uACB0\uACFC\uC608\uC694. \uBC29\uB9C8\uB2E4 \uCD5C\uADFC 5\uD68C\uAE4C\uC9C0 \uB0A8\uC544\uC694. \uBC14\uB00C\uC5C8\uAC70\uB098 \uB2E4\uC2DC \uBB3C\uC5C8\uAC70\uB098 \uBC1B\uC544\uB4E4\uC774\uC9C0 \uC54A\uC740 \uB300\uC0AC\uB294 \uBAA8\uB450 \uB0A8\uACE0, \uADF8\uB300\uB85C\uC778 \uB300\uC0AC\uB294 \uC7A5\uBA74\uBCC4 \uAC1C\uC218\uB85C\uB9CC \uBCF4\uC5EC\uC694. \uB300\uC0AC \uC6D0\uBB38\uC740 \uC801\uC9C0 \uC54A\uC544\uC694."}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB300\uC0AC \uBC88\uD638\uB85C \uCC3E\uAE30"}),e("input",{class:"input",value:r,placeholder:"\uC608: #1.24",onInput:p=>l(p.target.value)})]}),f.length>0&&e("details",{open:!0,children:[e("summary",{children:["\uC9C4\uD589 \uC911 (",f.length,")"]}),[...f].sort((p,g)=>p.number-g.number||p.sentence-g.sentence).map(d)]}),!a&&i&&e("span",{class:"field-hint",children:"\uD3BC\uCE58\uB294 \uC911\u2026"}),a?.map((p,g)=>e("details",{open:g===0&&!f.length,children:[e("summary",{children:[String(p.at??"").replace("T"," ").slice(0,16)," ",p.reason??"",p.mode?`, ${ci[p.mode]??p.mode}`:"",", ",p.entries.length,"\uC904, \uBC14\uB01C ",p.entries.filter(v=>v.decision==="applied").length,p.counts?`, \uD655\uC778 ${p.counts.reviewed??0}, \uB450 \uBC88 \uBB3C\uC74C ${p.counts.second??0}, \uAC74\uB108\uB700 ${(p.counts.skipped??0)+(p.counts.settled??0)}, \uBAA8\uB378 \uD638\uCD9C ${p.counts.calls??0}`:"",p.dropped?`, ${p.dropped}\uC904\uC740 \uAE30\uB85D \uD55C\uB3C4\uB85C \uC0DD\uB7B5`:""]}),(p.notes??[]).map((v,k)=>e("p",{class:"field-hint",children:v},k)),(p.summary??[]).filter(v=>v.unchanged||v.settled||v.skipped||v.changed||v.moved).map((v,k)=>e("p",{class:"field-hint",children:[v.scene??"?",":"," ",[[v.changed,"\uBC14\uB01C"],[v.listed,"\uBAA9\uB85D"],[v.unchanged,"\uADF8\uB300\uB85C"],[v.settled,"\uADDC\uCE59 \uD655\uC815"],[v.skipped,"\uBCC0\uD654 \uC5C6\uC5B4 \uAC74\uB108\uB700"],[v.moved,"\uC704\uCE58 \uACE0\uCE68"]].filter(([w])=>w).map(([w,D])=>`${D} ${w}`).join(", ")]},`s${k}`)),p.entries.map(d)]},g))]})}var mi=40;function pi({focus:t}){let{store:n,info:a,threads:s,act:i,chatId:o}=W(),r=Pe(),[l,m]=_(null),[c,u]=_(mi),[d,f]=_(null),[p,g]=_(null),[v,k]=_(!1),w=n?.chapters??[],D=n?.arcs??[],S=H=>w.find(fe=>fe.scenes.includes(H))??null;if(Z(()=>{!t||!n||(t.scene?(m(S(t.scene)?.id??""),g({kind:"scene",id:t.scene})):t.chapter?(m(t.chapter),g({kind:"chapter",id:t.chapter})):t.arc&&g({kind:"arc",id:t.arc}))},[t,n===null]),!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});if(!n.scenes.length)return e(at,{title:"\uC544\uC9C1 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.",children:b("AI \uC5D0\uAC8C \uBCF4\uB0B4\uB294 \uAE30\uB85D \uBC16\uC73C\uB85C \uBC00\uB824\uB09C \uBA54\uC2DC\uC9C0\uAC00 \uC0DD\uAE30\uBA74 \uC7A5\uBA74\uC73C\uB85C \uC815\uB9AC\uD574\uC694. '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB85C \uBC14\uB85C \uC815\uB9AC\uD560 \uC218\uB3C4 \uC788\uC5B4\uC694.")});let y=l??(w.length,""),x=w.find(H=>H.id===y)??null,T=[...x?n.scenes.filter(H=>x.scenes.includes(H.id)):n.scenes.filter(H=>!S(H.id))].reverse(),M=a?.scenes?.firstInside??null,P=new Map(n.scenes.map((H,fe)=>[H.id,fe+1])),B=p?.kind==="scene"?n.scenes.find(H=>H.id===p.id):null,$=p?.kind==="chapter"?w.find(H=>H.id===p.id):null,V=p?.kind==="arc"?D.find(H=>H.id===p.id):null,me=a?.sceneJob?.state==="running",re=x?w.indexOf(x):w.length,Y=re>0?w[re-1]??null:null,ee=n.scenes.filter(H=>!S(H.id)).length,q=x?w[re+1]?.id??(ee>0?"":null):null,N=x?(H=>D.find(fe=>fe.chapters.includes(H))??null)(x.id):null,le=async()=>{await ae(b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uC744\uAE4C\uC694?"),{body:b("\uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC7A5\uBD80\uB294 \uADF8\uB300\uB85C \uB450\uACE0 \uCC55\uD130\uC640 \uD070 \uD750\uB984\uB9CC \uC0C8\uB85C \uBB36\uC5B4\uC694. \uCC55\uD130 \xB7 \uD070 \uD750\uB984\uC744 \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC740 \uC0AC\uB77C\uC9C0\uACE0, \uC815\uB9AC \uBAA8\uB378\uC744 \uC368\uC694."),ok:"\uB2E4\uC2DC \uBB36\uAE30"})&&(m(""),await i(()=>E.post(O(o,"/chapters/rebuild")),b("\uCC55\uD130\uB97C \uB2E4\uC2DC \uBB36\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694.")))};return e(z,{children:[e("p",{class:"field-hint mem-lead",children:["\u22EE \uB97C \uB204\uB974\uBA74 \uC7A5\uBA74\uC744 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694. '\uC6D0\uBB38\uC73C\uB85C \uBCF4\uB294 \uC911' \uC7A5\uBA74\uC740 AI \uAC00 \uC544\uC9C1 \uC6D0\uBB38\uC73C\uB85C \uC77D\uACE0 \uC788\uC5B4\uC11C \uAE30\uC5B5 \uCE78\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694.",w.length?b(" \uC624\uB798\uB41C \uC7A5\uBA74\uC740 \uCC55\uD130\uB85C \uBB36\uC5EC \uCC55\uD130 \uC694\uC57D\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC694."):""]}),w.length>0&&e("div",{class:"mem-chbar",role:"group","aria-label":b("\uCC55\uD130 \uACE0\uB974\uAE30"),children:[e("div",{class:"mem-chbar-row",children:[e("button",{class:"mem-chbar-step","aria-label":b("\uC55E \uCC55\uD130"),disabled:!Y,onClick:()=>Y&&m(Y.id),children:e(j,{name:"back"})}),e("button",{class:"mem-chbar-now","aria-label":b("\uCC55\uD130 \uBAA9\uCC28 \uC5F4\uAE30"),onClick:()=>k(!0),children:x?e(z,{children:[e("span",{class:"mem-chbar-title",children:[e("b",{children:x.id})," ",r(x.title)]}),e("span",{class:"mem-chbar-meta",children:[N?`${N.id} ${r(N.title)}`:b("\uD070 \uD750\uB984 \uC804")," \xB7 ",re+1,"/",w.length]})]}):e(z,{children:[e("span",{class:"mem-chbar-title",children:e("b",{children:b("\uCD5C\uADFC \uC7A5\uBA74")})}),e("span",{class:"mem-chbar-meta",children:b(`\uCC55\uD130\uB85C \uBB36\uAE30 \uC804 \xB7 \uC7A5\uBA74 ${ee}\uAC1C`)})]})}),e("button",{class:"mem-chbar-step","aria-label":b("\uB2E4\uC74C \uCC55\uD130"),disabled:q===null,onClick:()=>q!==null&&m(q),children:e(j,{name:"next"})})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>k(!0),children:[e(j,{name:"toc"}),b("\uBAA9\uCC28")]}),e("button",{class:"btn small",disabled:!x,onClick:()=>m(""),children:b("\uCD5C\uADFC \uC7A5\uBA74\uC73C\uB85C")})]})]}),x&&e("div",{class:"mem-card mem-chapter",children:[e("span",{class:"mem-date scene","aria-hidden":"true",children:[e("b",{children:x.id}),e("span",{children:b("\uCC55\uD130")})]}),e("button",{class:"mem-card-main","aria-expanded":d===x.id,onClick:()=>f(d===x.id?null:x.id),children:[e("b",{class:"mem-title",children:r(x.title)}),e("span",{class:"mem-meta",children:[e("span",{children:[x.scenes[0],"~",x.scenes.at(-1)]}),x.time&&e("span",{children:x.time}),x.edited&&e("span",{children:"\uACE0\uCE68"}),x.stale&&e("span",{children:"\uB2E4\uC2DC \uC694\uC57D \uB300\uAE30"})]}),e("span",{class:`mem-sum${d===x.id?" open":""}`,children:r(x.summary)})]}),e(nt,{label:b`${x.id} 챕터 고치기`,onClick:()=>g({kind:"chapter",id:x.id})})]}),e("div",{class:"mem-rows",children:[T.length===0&&e("p",{class:"field-hint",children:"\uC774 \uBB36\uC74C\uC5D0\uB294 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}),T.slice(0,c).map(H=>{let fe=M==null||H.start<M,F=s?os(H,s).length:0,ce=n.facts.filter(Fe=>Fe.sceneId===H.id).length,ve=d===H.id;return e("div",{class:`mem-card${fe?"":" is-live"}`,children:[e("span",{class:"mem-date scene","aria-hidden":"true",children:[e("b",{children:P.get(H.id)}),e("span",{children:H.id})]}),e("button",{class:"mem-card-main","aria-expanded":ve,onClick:()=>f(ve?null:H.id),children:[e("b",{class:"mem-title",children:r(H.title)||"\uC774\uB984 \uC5C6\uB294 \uC7A5\uBA74"}),e("span",{class:"mem-meta",children:[e("span",{children:fs(H.start,H.end)}),H.time&&e("span",{children:H.time}),H.place&&e("span",{children:H.place}),H.weather&&e("span",{children:H.weather}),H.edited&&e("span",{children:"\uACE0\uCE68"})]}),e("span",{class:`mem-sum${ve?" open":""}`,children:r(H.summary)}),e("span",{class:"mem-tags",children:[!fe&&e(ne,{tone:"ink",children:"\uC6D0\uBB38\uC73C\uB85C \uBCF4\uB294 \uC911"}),H.events.length>0&&e(ne,{children:["\uC0AC\uAC74 ",H.events.length]}),H.recollections.length>0&&e(ne,{children:["\uD68C\uC0C1 ",H.recollections.length]}),F>0&&e(ne,{children:["\uC774\uC5B4\uC9C4 \uC77C ",F]}),ce>0&&e(ne,{children:["\uC54C\uAC8C \uB41C \uAC83 ",ce]}),a?.recallPrefs?.pinned.includes(H.id)&&e(ne,{tone:"ok",children:"\uC911\uC694"}),a?.recallPrefs?.excluded.includes(H.id)&&e(ne,{tone:"warn",children:"\uBE8C"})]})]}),e(nt,{label:`${H.id} \uC7A5\uBA74 \uACE0\uCE58\uAE30`,onClick:()=>g({kind:"scene",id:H.id})})]},H.id)}),T.length>c&&e("button",{class:"btn small",onClick:()=>u(H=>H+mi),children:["\uC7A5\uBA74 ",T.length-c,"\uAC1C \uB354 \uBCF4\uAE30"]})]}),v&&e(Vr,{chapters:w,arcs:D,current:y,recentCount:ee,recentFirst:n.scenes.find(H=>!S(H.id))?.id??null,running:me,onPick:H=>{m(H),k(!1)},onArc:H=>{k(!1),g({kind:"arc",id:H})},onRebuild:()=>{k(!1),le()},onClose:()=>k(!1)}),B&&e(fi,{scene:B,onClose:()=>g(null)},B.id),$&&e(Wr,{chapter:$,onClose:()=>g(null)},$.id),V&&e(Ur,{arc:V,onClose:()=>g(null)},V.id)]})}function Vr(t){let n=Pe(),[a,s]=_(""),i=Ae(null);Z(()=>{i.current?.querySelector('[aria-current="true"]')?.scrollIntoView({block:"center"})},[]);let o=u=>u.replace(/\s+/g,"").toLowerCase(),r=o(a),l=u=>!r||o(`${u.id} ${n(u.title)} ${u.title}`).includes(r),m=new Set(t.arcs.flatMap(u=>u.chapters)),c=[...t.arcs.map(u=>({id:u.id,arc:u,label:`${u.id} ${n(u.title)}`,items:t.chapters.filter(d=>u.chapters.includes(d.id))})),{id:"-",arc:null,label:t.arcs.length?b("\uC544\uC9C1 \uD070 \uD750\uB984\uC5D0 \uC548 \uBB36\uC778 \uCC55\uD130"):b("\uCC55\uD130"),items:t.chapters.filter(u=>!m.has(u.id))}].map(u=>({...u,items:u.items.filter(l)})).filter(u=>u.items.length>0);return e($e,{title:b("\uCC55\uD130 \uBAA9\uCC28"),onClose:t.onClose,actions:e("button",{class:"btn small",disabled:t.current==="",onClick:()=>t.onPick(""),children:b("\uCD5C\uADFC \uC7A5\uBA74\uC73C\uB85C")}),footer:e("button",{class:"btn small",disabled:t.running,onClick:t.onRebuild,children:[e(j,{name:"repeat"}),b("\uCC55\uD130\uB9CC \uB2E4\uC2DC \uBB36\uAE30")]}),children:[t.arcs.length>0&&e("p",{class:"field-hint",children:b("\uD070 \uD750\uB984\uC740 \uC624\uB798\uB41C \uCC55\uD130 \uC5EC\uB7EC \uAC1C\uB97C \uD55C \uBC88 \uB354 \uBB36\uC740 \uAC70\uC608\uC694. \uAE30\uC5B5 \uCE78\uC758 '\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984' \uB9E8 \uC55E\uC5D0 \uB298 \uB4E4\uC5B4\uAC00\uC694. \uBB36\uC74C \uC774\uB984 \uC606 \u22EE \uB85C \uACE0\uCCD0\uC694.")}),e("label",{class:"field",children:[e("span",{class:"field-label",children:b("\uCC55\uD130 \uCC3E\uAE30")}),e("input",{class:"input",value:a,placeholder:"\uBC88\uD638\uB098 \uC81C\uBAA9",onInput:u=>s(u.target.value)})]}),e("div",{class:"mem-toc",ref:i,children:[c.map(u=>e("section",{class:"mem-toc-group","aria-label":u.label,children:[e("div",{class:"mem-toc-head",children:[e("span",{class:"field-label",children:u.label}),u.arc&&e(nt,{label:b`${u.arc.id} 큰 흐름 고치기`,onClick:()=>t.onArc(u.arc.id)})]}),u.items.map(d=>e("button",{class:"mem-toc-row","aria-current":d.id===t.current?"true":void 0,onClick:()=>t.onPick(d.id),children:[e("b",{class:"mem-toc-id",children:d.id}),e("span",{class:"mem-toc-title",children:n(d.title)}),e("span",{class:"mem-count","aria-label":`\uC7A5\uBA74 ${d.scenes.length}\uAC1C`,children:d.scenes.length})]},d.id))]},u.id)),!r&&e("button",{class:"mem-toc-row","aria-current":t.current===""?"true":void 0,onClick:()=>t.onPick(""),children:[e("b",{class:"mem-toc-id",children:t.recentFirst?`${t.recentFirst}~`:"\u2014"}),e("span",{class:"mem-toc-title",children:b("\uCD5C\uADFC \uC7A5\uBA74 (\uCC55\uD130\uB85C \uBB36\uAE30 \uC804)")}),e("span",{class:"mem-count","aria-label":`\uC7A5\uBA74 ${t.recentCount}\uAC1C`,children:t.recentCount})]}),r&&!c.length&&e("p",{class:"field-hint",children:b("\uCC3E\uB294 \uCC55\uD130\uAC00 \uC5C6\uC5B4\uC694.")})]})]})}function ui({id:t,onClose:n}){let{store:a}=W(),s=a?.scenes.find(i=>i.id===t)??null;return Z(()=>{!a||s||(oe("\uADF8 \uC7A5\uBA74\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC9C0\uC6CC\uC84C\uAC70\uB098 \uB2E4\uC2DC \uC815\uB9AC\uB410\uC744 \uC218 \uC788\uC5B4\uC694.","error"),n())},[a,s]),s?e(fi,{scene:s,onClose:n},s.id):null}function Kr(t){return{title:t.title??"",time:t.time??"",place:t.place??"",weather:t.weather??"",summary:t.summary??"",present:Dt(t.present),events:t.events.map(n=>({...n,quotes:n.quotes.map(a=>({...a,byText:a.by??"",toText:a.to??""}))})),recs:t.recollections.map(n=>({...n})),looseDrop:new Set,later:(t.later??[]).map((n,a)=>({i:a,what:n.what,when:n.when??"",by:n.by??null,drop:!1}))}}function fi({scene:t,onClose:n}){let{act:a,chatId:s,info:i,store:o,threads:r,jump:l}=W(),m=Pe(),[c,u]=_(()=>Kr(t)),[d,f]=_(!1),p=M=>u(P=>({...P,...M})),g=(M,P)=>p({events:c.events.map((B,$)=>$===M?{...B,...P}:B)}),v=(M,P,B)=>g(M,{quotes:c.events[M].quotes.map(($,V)=>V===P?{...$,...B}:$)}),k=(M,P)=>p({recs:c.recs.map((B,$)=>$===M?{...B,...P}:B)}),w=i?.personas??[],D=en(i,o),S=r?os(t,r):[],y=o?.facts.filter(M=>M.sceneId===t.id)??[],x=c.later.some(M=>M.drop||M.what!==t.later?.[M.i]?.what||(M.when||null)!==(t.later?.[M.i]?.when??null)),A=async()=>{let M={title:c.title,time:c.time,place:c.place,weather:c.weather,summary:c.summary,...D?{present:c.present}:{},events:c.events.filter($=>!$.drop).map(({drop:$,isNew:V,...me})=>({...me,quotes:me.quotes.filter(re=>!re.drop).map(({drop:re,byText:Y,toText:ee,...q})=>{let Q=Y.trim()||null,N=ee.trim()||null;if(N!==(q.to??null)){let{toGuess:le,...H}=q;return{...H,by:Q,to:N}}return{...q,by:Q,to:N}})})),recollections:c.recs.filter($=>!$.drop).map(({drop:$,isNew:V,...me})=>me)},P=c.looseDrop.size||x?{looseDrop:[...c.looseDrop],...x?{later:c.later.filter($=>!$.drop).map($=>({i:$.i,what:$.what,when:$.when}))}:{}}:null;await a(async()=>{await E.patch(O(s,`/scenes/${ye(t.id)}`),M),P&&await E.post(ie(s,`/scenes/${ye(t.id)}/extra`),P)},"\uC7A5\uBA74\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["store","info","threads"])&&n()},T=async()=>{await ae(`${t.id} \uC7A5\uBA74\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:b("\uC774 \uC7A5\uBA74\uC758 \uBA54\uC2DC\uC9C0\uB294 \uC55E \uC7A5\uBA74(\uCCAB \uC7A5\uBA74\uC774\uBA74 \uB4A4 \uC7A5\uBA74)\uC774 \uB118\uACA8\uBC1B\uACE0, \uC774 \uC7A5\uBA74\uC758 \uC0AC\uAC74 \xB7 \uB300\uC0AC \xB7 \uD68C\uC0C1\uACFC \uC5EC\uAE30\uC11C \uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC740 \uC0AC\uB77C\uC838\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694."),ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await a(()=>E.del(ie(s,`/scenes/${ye(t.id)}`)),`${t.id} \uC7A5\uBA74\uC744 \uC9C0\uC6E0\uC5B4\uC694.`,["store","info","threads"])&&n()};return e($e,{title:e(z,{children:[t.id,e("span",{class:"mem-sub",children:fs(t.start,t.end)})]}),onClose:n,full:!0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{T()},children:[e(j,{name:"trash"}),"\uC7A5\uBA74 \uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",onClick:()=>{A()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:[t.edited&&e(ne,{tone:"ok",children:"\uC9C1\uC811 \uACE0\uCE68"}),e($t,{id:t.id})]}),e(Jr,{scene:t}),e(K,{label:"\uC81C\uBAA9",value:c.title,onValue:M=>p({title:M})}),e(Qe,{text:t.title}),e("div",{class:"mem-grid",children:[e(K,{label:"\uC791\uC911 \uC2DC\uAC04",value:c.time,onValue:M=>p({time:M})}),e(K,{label:"\uC7A5\uC18C",value:c.place,onValue:M=>p({place:M})}),e(K,{label:"\uB0A0\uC528",value:c.weather,onValue:M=>p({weather:M}),placeholder:"\uC608: \uBE44, \uCCAB\uB208 (\uBAA8\uB974\uBA74 \uBE44\uC6CC\uC694)"})]}),e(K,{label:"\uC694\uC57D",value:c.summary,onValue:M=>p({summary:M}),long:!0,rows:4}),e(Qe,{text:t.summary}),D&&e(K,{label:"\uADF8 \uC790\uB9AC\uC5D0 \uC788\uB358 \uC0AC\uB78C",value:c.present,onValue:M=>p({present:M}),placeholder:"\uC27C\uD45C\uB85C \uB098\uB220\uC694",hint:e(z,{children:["\uC5C6\uB358 \uC0AC\uB78C\uC740 \uC774 \uC7A5\uBA74 \uC77C\uC744 \uBAA8\uB974\uB294 \uAC83\uC73C\uB85C \uAE30\uC5B5\uD574\uC694.",(t.heardLater??[]).length>0&&` \uB098\uC911\uC5D0 \uB4E4\uC740 \uC0AC\uB78C: ${t.heardLater.map(M=>M.from?`${M.who}(${M.from}\uC5D0\uAC8C)`:M.who).join(", ")}.`]})}),(t.extras??[]).length>0&&e("p",{class:"field-hint",children:["\uC8FC\uBCC0 \uC778\uBB3C: ",t.extras.join(", ")]}),c.later.length>0&&e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uB098\uC911\uC5D0 \uBC1D\uD600\uC9C4 \uAC83"}),c.later.map((M,P)=>e("div",{class:`mem-sub-card${M.drop?" is-dropped":""}`,children:[e(K,{label:"\uBC1D\uD600\uC9C4 \uAC83",value:M.what,onValue:B=>p({later:c.later.map(($,V)=>V===P?{...$,what:B}:$)}),long:!0,rows:2}),e(K,{label:"\uC5B8\uC81C",value:M.when,onValue:B=>p({later:c.later.map(($,V)=>V===P?{...$,when:B}:$)})}),M.by&&e("p",{class:"field-hint",children:["\uBC1D\uD78C \uC0AC\uB78C: ",M.by]}),e("button",{class:"btn small ghost",onClick:()=>p({later:c.later.map((B,$)=>$===P?{...B,drop:!B.drop}:B)}),children:M.drop?"\uB418\uC0B4\uB9AC\uAE30":"\uBE7C\uAE30"})]},M.i))]}),(S.length>0||y.length>0)&&e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uC774 \uC7A5\uBA74\uACFC \uC774\uC5B4\uC9C4 \uAE30\uB85D"}),e("div",{class:"mem-links",children:[S.map(({t:M,how:P})=>e("button",{class:"mem-link",onClick:()=>l({tab:M.kind==="promise"?"promises":"ledger",thread:M.id}),children:[e("span",{class:"mem-link-id",children:M.plan?"\uC791\uAC00 \uACC4\uD68D":St[M.kind]}),e("span",{class:"mem-link-title",children:m(M.title)}),e("small",{children:["\uC774 \uC7A5\uBA74\uC5D0\uC11C ",P,M.status!=="open"&&P!=="\uB05D\uB0A8"?", \uC9C0\uAE08\uC740 \uB2EB\uD798":""]})]},M.id)),y.map(M=>e("button",{class:"mem-link",onClick:()=>l({tab:"facts",fact:M.id}),children:[e("span",{class:"mem-link-id",children:"\uC0AC\uC2E4"}),e("span",{class:"mem-link-title",children:[M.about?`${M.about}: `:"",m(M.text)]}),e("small",{children:M.id})]},M.id))]})]}),e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:()=>f(!0),children:[e(j,{name:"plus"}),"\uC774 \uC7A5\uBA74\uC5D0 \uC0AC\uC2E4 \uB354\uD558\uAE30"]})}),e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uC0AC\uAC74"}),c.events.length===0&&e("p",{class:"field-hint",children:"\uC0AC\uAC74\uC774 \uC5C6\uC5B4\uC694."}),c.events.map((M,P)=>e("div",{class:`mem-sub-card${M.drop?" is-dropped":""}`,children:[e(K,{label:"\uC0AC\uAC74 (\uB204\uAC00 \uB204\uAD6C\uC5D0\uAC8C \uBB34\uC5C7\uC744 \uC5B4\uB5BB\uAC8C)",value:M.text,onValue:B=>g(P,{text:B}),long:!0,rows:2}),!M.isNew&&e(Qe,{text:t.events[P]?.text}),e("div",{class:"mem-grid",children:[e(K,{label:"\uC791\uC911 \uC2DC\uAC01",value:M.time??"",onValue:B=>g(P,{time:B}),placeholder:"\uC608: 02:22"}),e(pe,{label:"\uC911\uC694\uB3C4",value:M.importance??"major",options:Object.entries(Wo),onChange:B=>g(P,{importance:B})})]}),e(K,{label:"\uACC4\uAE30 (\uC6D0\uBB38\uC5D0 \uC788\uC744 \uB54C\uB9CC)",value:M.why??"",onValue:B=>g(P,{why:B})}),[...M.quotes.entries()].sort(([,B],[,$])=>(B.number??0)-($.number??0)||(B.sentence??0)-($.sentence??0)).map(([B,$])=>{let V=Nt($);return e("div",{class:`mem-quote${$.drop?" is-dropped":""}`,children:[e("small",{children:[V.who," #",$.number,".",$.sentence]}),e("blockquote",{children:V.text}),!$.translation&&e(Qe,{text:$.text}),e("div",{class:"mem-grid",children:[e(K,{label:"\uB9D0\uD55C \uC0AC\uB78C",value:$.byText,onValue:me=>v(P,B,{byText:me}),placeholder:"\uBAA8\uB974\uBA74 \uBE44\uC6CC\uC694"}),e(K,{label:$.toGuess?"\uB4E4\uC740 \uC0AC\uB78C (\uCD94\uC815, \uACE0\uCE58\uBA74 \uD655\uC815)":"\uB4E4\uC740 \uC0AC\uB78C",value:$.toText,onValue:me=>v(P,B,{toText:me}),placeholder:"\uBAA8\uB974\uBA74 \uBE44\uC6CC\uC694"})]}),e("button",{class:"btn small ghost",onClick:()=>v(P,B,{drop:!$.drop}),children:$.drop?"\uB300\uC0AC \uB418\uC0B4\uB9AC\uAE30":"\uB300\uC0AC \uBE7C\uAE30"})]},B)}),e("button",{class:"btn small ghost",onClick:()=>g(P,{drop:!M.drop}),children:M.drop?"\uB418\uC0B4\uB9AC\uAE30":M.isNew?"\uC774 \uC0AC\uAC74 \uC9C0\uC6B0\uAE30":"\uC774 \uC0AC\uAC74 \uBE7C\uAE30"})]},P)),e("button",{class:"btn small",onClick:()=>p({events:[...c.events,{text:"",time:"",why:"",importance:"major",quotes:[],isNew:!0}]}),children:[e(j,{name:"plus"}),"\uC0AC\uAC74 \uB354\uD558\uAE30"]})]}),(t.loose??[]).length>0&&e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uC5F0\uACB0 \uBBF8\uD655\uC815 \uB300\uC0AC"}),e("p",{class:"field-hint",children:"\uC774 \uC7A5\uBA74\uC758 \uB300\uC0AC\uC9C0\uB9CC \uC5B4\uB290 \uC0AC\uAC74\uC5D0 \uBD99\uC744\uC9C0 \uD655\uC2E4\uD558\uC9C0 \uC54A\uC544 \uB530\uB85C \uB450\uC5C8\uC5B4\uC694. \uC0AC\uAC74\uC744 \uACE0\uCCD0 \uC800\uC7A5\uD558\uBA74 \uB2E4\uC2DC \uB9DE\uCDB0 \uBD10\uC694."}),[...t.loose??[]].sort((M,P)=>(M.number??0)-(P.number??0)||(M.sentence??0)-(P.sentence??0)).map(M=>{let P=`${M.number}.${M.sentence}`,B=c.looseDrop.has(P),$=Nt(M);return e("div",{class:`mem-quote${B?" is-dropped":""}`,children:[e("small",{children:[$.who," #",P]}),e("blockquote",{children:$.text}),!M.translation&&e(Qe,{text:M.text}),e("button",{class:"btn small ghost",onClick:()=>{let V=new Set(c.looseDrop);B?V.delete(P):V.add(P),p({looseDrop:V})},children:B?"\uB300\uC0AC \uB418\uC0B4\uB9AC\uAE30":"\uB300\uC0AC \uBE7C\uAE30"})]},P)})]}),e("div",{class:"mem-block",children:[e("h3",{class:"section-label",children:"\uD68C\uC0C1"}),c.recs.length===0&&e("p",{class:"field-hint",children:"\uD68C\uC0C1\uC774 \uC5C6\uC5B4\uC694."}),c.recs.map((M,P)=>{let B=w.includes(M.who);return e("div",{class:`mem-sub-card${M.drop?" is-dropped":""}`,children:[e("div",{class:"mem-grid",children:[e(K,{label:"\uC778\uBB3C",value:M.who,onValue:$=>k(P,{who:$})}),e(pe,{label:"\uAE30\uC5B5 \uC815\uB3C4",value:M.remembers,options:Object.entries(Ko),onChange:$=>k(P,{remembers:$})})]}),e(K,{label:"\uC774\uC720 (\uC7A0, \uC5F4, \uC220 \uAC19\uC740 \uAC83)",value:M.why??"",onValue:$=>k(P,{why:$})}),B?e("p",{class:"field-hint",children:"\uB0B4 \uCE90\uB9AD\uD130\uB294 \uC18D\uB9C8\uC74C\uC744 \uC801\uC9C0 \uC54A\uC544\uC694. \uD55C \uB9D0\uACFC \uD589\uB3D9\uC740 \uC0AC\uAC74\uC5D0 \uC788\uC5B4\uC694."}):e(z,{children:[e(K,{label:"\uADF8\uB54C (\uADF8 \uC778\uBB3C\uC774 \uC2E4\uC81C\uB85C \uD55C \uB9D0 \xB7 \uD589\uB3D9 \xB7 \uB290\uB08C)",value:M.text??"",onValue:$=>k(P,{text:$}),long:!0,rows:2}),!M.isNew&&e(Qe,{text:t.recollections[P]?.text})]}),M.remembers==="partial"&&e(K,{label:"\uB0A8\uC740 \uAE30\uC5B5 (\uD750\uB9BF\uD558\uAC8C\uB9CC \uAE30\uC5B5\uD560 \uB54C)",value:M.kept??"",onValue:$=>k(P,{kept:$})}),e("button",{class:"btn small ghost",onClick:()=>k(P,{drop:!M.drop}),children:M.drop?"\uB418\uC0B4\uB9AC\uAE30":M.isNew?"\uC774 \uD68C\uC0C1 \uC9C0\uC6B0\uAE30":"\uC774 \uD68C\uC0C1 \uBE7C\uAE30"})]},P)}),e("button",{class:"btn small",onClick:()=>p({recs:[...c.recs,{who:"",remembers:"full",why:"",text:"",kept:"",isNew:!0}]}),children:[e(j,{name:"plus"}),"\uD68C\uC0C1 \uB354\uD558\uAE30"]})]}),e("p",{class:"field-hint",children:b("\uC800\uC7A5\uD558\uBA74 '\uC9C1\uC811 \uACE0\uCE68'\uC73C\uB85C \uB0A8\uC544 \uB2E4\uC2DC \uC815\uB9AC\uD574\uB3C4 \uADF8\uB300\uB85C\uC608\uC694. \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD558\uAC70\uB098 \uADF8 \uC7A5\uBA74\uC758 \uBA54\uC2DC\uC9C0\uAC00 \uBC14\uB00C\uBA74 \uC0AC\uB77C\uC838\uC694.")}),d&&e(ks,{sceneId:t.id,onClose:()=>f(!1)})]})}function ks({sceneId:t,onClose:n}){let{act:a,chatId:s,store:i,info:o}=W(),[r,l]=_(null),m=en(o,i),c=[...new Set([...o?.personas??[],...o?.cast??[]])],[u,d]=_(t??i?.scenes.at(-1)?.id??""),[f,p]=_(""),[g,v]=_(""),[k,w]=_(""),[D,S]=_(""),[y,x]=_(""),A=async()=>{if(!g.trim())return;await a(async()=>{let M=await E.post(O(s,"/facts"),{sceneId:u,about:f,text:g,...m?{knownBy:k,unaware:D,guess:y}:{}});r&&M?.id&&await E.post(ie(s,"/fact-topics/move"),{ids:[M.id],topic:r}).catch(()=>{})},"\uC0AC\uC2E4\uC744 \uB354\uD588\uC5B4\uC694.",["store","info"])&&n()};return e($e,{title:"\uC0AC\uC2E4 \uB354\uD558\uAE30",onClose:n,children:[!t&&e(pe,{label:"\uC54C\uAC8C \uB41C \uC7A5\uBA74",value:u,options:(i?.scenes??[]).map(T=>[T.id,`${T.id} ${T.title}`]).reverse(),onChange:d}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB204\uAD6C\uC5D0 \uB300\uD55C \uAC83"}),e("input",{class:"input",list:"mem-people",value:f,onInput:T=>p(T.target.value),placeholder:"\uBE44\uC6CC\uB3C4 \uB3FC\uC694"}),e("datalist",{id:"mem-people",children:c.map(T=>e("option",{value:T},T))})]}),e(K,{label:"\uC0AC\uC2E4",value:g,onValue:v,long:!0,rows:3,maxLength:1e3,hint:"\uC55E\uC73C\uB85C\uB3C4 \uACC4\uC18D \uB9DE\uB294 \uC124\uC815 \xB7 \uC131\uACA9 \xB7 \uACFC\uAC70 \xB7 \uAD00\uACC4\uB97C \uC801\uC5B4\uC694."}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC8FC\uC81C"}),e("div",{class:"chips mem-ft-chips",role:"group","aria-label":"\uC8FC\uC81C \uACE0\uB974\uAE30",children:_t.map(T=>e("button",{type:"button",class:"chip","aria-pressed":r===T.key,onClick:()=>l(r===T.key?null:T.key),children:T.label},T.key))}),e("span",{class:"field-hint",children:["\uACE0\uB974\uC9C0 \uC54A\uC73C\uBA74 '",At,"'\uC5D0 \uB4E4\uC5B4\uAC00\uC694."]})]}),m&&e(z,{children:[e(K,{label:"\uC544\uB294 \uC0AC\uB78C",value:k,onValue:w,placeholder:"\uC27C\uD45C\uB85C \uB098\uB220\uC694"}),e(K,{label:"\uC544\uC9C1 \uBAA8\uB974\uB294 \uC778\uBB3C",value:D,onValue:S,placeholder:"\uBAA8\uB450 \uC54C\uBA74 \uBE44\uC6CC\uC694"}),e(K,{label:"\uC9D0\uC791\uB9CC \uD558\uB294 \uC778\uBB3C",value:y,onValue:x,placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}),e("button",{class:"btn primary block",disabled:!g.trim()||!u,onClick:()=>{A()},children:"\uB354\uD558\uAE30"})]})}function gi(t){let{item:n}=t,[a,s]=_(n.title),[i,o]=_(n.summary),[r,l]=_((n.turns??[]).join(`
`)),[m,c]=_((n.keep??[]).join(`
`));return e($e,{title:e(z,{children:[t.title,e("span",{class:"mem-sub",children:t.sub})]}),onClose:t.onClose,full:!0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{t.onRemove().then(u=>u&&t.onClose())},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",onClick:()=>{t.onSave({title:a,summary:i,turns:ss(r),keep:ss(m)}).then(u=>u&&t.onClose())},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:[n.edited&&e(ne,{tone:"ok",children:"\uC9C1\uC811 \uACE0\uCE68"}),"stale"in n&&n.stale&&e(ne,{tone:"warn",children:"\uB2E4\uC2DC \uC694\uC57D \uB300\uAE30"}),t.marks&&e($t,{id:n.id})]}),e(K,{label:"\uC81C\uBAA9",value:a,onValue:s}),e(Qe,{text:n.title}),e(K,{label:t.summaryLabel,value:i,onValue:o,long:!0,rows:5}),e(Qe,{text:n.summary}),e(K,{label:t.turnsLabel,value:r,onValue:l,long:!0,rows:3,hint:"\uD55C \uC904\uC5D0 \uD558\uB098\uC529 \uC801\uC5B4\uC694."}),e(K,{label:t.keepLabel,value:m,onValue:c,long:!0,rows:3,hint:"\uD55C \uC904\uC5D0 \uD558\uB098\uC529 \uC801\uC5B4\uC694."})]})}function Wr({chapter:t,onClose:n}){let{act:a,chatId:s}=W();return e(gi,{title:b`${t.id} 챕터`,sub:`${t.scenes[0]}~${t.scenes.at(-1)}${t.time?`, ${t.time}`:""}`,item:t,summaryLabel:b("\uCC55\uD130 \uC694\uC57D (\uAE30\uC5B5 \uCE78\uC758 '\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984'\uC5D0 \uB4E4\uC5B4\uAC00\uC694)"),turnsLabel:"\uC804\uD658\uC810",keepLabel:"\uAF2D \uAE30\uC5B5\uD560 \uC138\uBD80 \uC0AC\uD56D (\uB0A0\uC9DC \xB7 \uAE30\uD55C \xB7 \uC870\uAC74 \uAC19\uC740 \uAC83)",marks:!0,onClose:n,onSave:i=>a(()=>E.patch(O(s,`/chapters/${ye(t.id)}`),i),b("\uCC55\uD130\uB97C \uC800\uC7A5\uD588\uC5B4\uC694."),["store","info"]),onRemove:async()=>await ae(b`${t.id} 챕터를 지울까요?`,{body:b("\uC7A5\uBA74\uC740 \uADF8\uB300\uB85C \uB0A8\uACE0, \uAE30\uC5B5 \uCE78\uC5D0\uB294 \uADF8 \uC7A5\uBA74\uB4E4\uC774 \uD558\uB098\uC529 \uB4E4\uC5B4\uAC00\uC694. \uC774 \uCC55\uD130\uB97C \uBB36\uC740 \uD070 \uD750\uB984\uB3C4 \uC5C6\uC5B4\uC838\uC694."),ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&a(()=>E.del(ie(s,`/chapters/${ye(t.id)}`)),b`${t.id} 챕터를 지웠어요.`,["store","info"])})}function Ur({arc:t,onClose:n}){let{act:a,chatId:s}=W();return e(gi,{title:`${t.id} \uD070 \uD750\uB984`,sub:`${t.chapters[0]}~${t.chapters.at(-1)}${t.time?`, ${t.time}`:""}`,item:t,summaryLabel:"\uC694\uC57D",turnsLabel:"\uADF8 \uC2DC\uAE30\uB97C \uBC14\uAFBC \uC77C",keepLabel:"\uC9C0\uAE08\uAE4C\uC9C0 \uC601\uD5A5\uC744 \uC8FC\uB294 \uC138\uBD80 \uC0AC\uD56D",marks:!1,onClose:n,onSave:i=>a(()=>E.patch(O(s,`/arcs/${ye(t.id)}`),i),"\uD070 \uD750\uB984\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["store","info"]),onRemove:async()=>await ae(`${t.id} \uD070 \uD750\uB984\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:b("\uCC55\uD130\uB294 \uADF8\uB300\uB85C \uB0A8\uC544\uC694."),ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&a(()=>E.del(ie(s,`/arcs/${ye(t.id)}`)),`${t.id} \uD070 \uD750\uB984\uC744 \uC9C0\uC6E0\uC5B4\uC694.`,["store","info"])})}function Jr({scene:t}){let{info:n,act:a,chatId:s}=W(),i=n?.trackerPick,[o,r]=_(!1),[l,m]=_({trackerId:"",label:"",p1:"",p2:""});if(!i)return null;let c=i.sceneDates?.[t.id];if(!c)return e("span",{class:"field-hint",children:"\uC774 \uC7A5\uBA74\uC5D0\uB294 \uC791\uC911 \uB0A0\uC9DC\uAC00 \uC5C6\uC5B4\uC11C \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4\uC758 \uC2DC\uC791\uC77C\uB85C \uC4F8 \uC218 \uC5C6\uC5B4\uC694."});let u=async()=>{let d=[l.p1,l.p2].map(p=>p.trim()).filter(Boolean);await a(()=>E.post(O(s,"/trackers"),{action:"fromScene",sceneId:t.id,id:l.trackerId,label:l.label,scope:d.length===0?"room":d.length===1?"person":"pair",people:d}),"\uC774 \uC7A5\uBA74\uC758 \uB0A0\uC9DC\uB97C \uC2DC\uC791\uC77C\uB85C \uC801\uC5C8\uC5B4\uC694.",["info","world"])&&(r(!1),m({trackerId:"",label:"",p1:"",p2:""}))};return e("div",{class:"mem-scenepick",children:[e("button",{class:"btn small","aria-expanded":o,onClick:()=>r(!o),children:[e(j,{name:"calendar-note"}),"\uC774 \uC7A5\uBA74\uBD80\uD130 \uC138\uAE30"]}),o&&e("div",{class:"mem-sub-card mem-scenepick-box",children:[e("span",{children:[e("b",{children:c}),"\uBD80\uD130 \uC138\uC694."]}),e(pe,{label:"\uD2B8\uB798\uCEE4",value:l.trackerId,options:[["","'\uBA70\uCE60\uC9F8' \uD2B8\uB798\uCEE4 \uC0C8\uB85C \uB9CC\uB4E4\uAE30"],...(i.items??[]).map(d=>[d.id,`${[...d.people??[],d.label].join(" ")} (${d.type==="cycle"?"\uC8FC\uAE30: \uC2DC\uC791\uC77C\uB85C \uC801\uAE30":"\uC2DC\uC791\uC77C \uBC14\uAFB8\uAE30"})`])],onChange:d=>m({...l,trackerId:d})}),!l.trackerId&&e(z,{children:[e(K,{label:"\uC774\uB984",value:l.label,onValue:d=>m({...l,label:d}),placeholder:"\uC608: \uB9CC\uB09C \uC9C0"}),e("div",{class:"mem-grid",children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uCCAB\uC9F8 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-scene-people",value:l.p1,placeholder:"\uBE44\uC6B0\uBA74 \uBC29 \uC804\uCCB4",onInput:d=>m({...l,p1:d.target.value})})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB458\uC9F8 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-scene-people",value:l.p2,placeholder:"\uB458\uC774\uBA74 \uAC19\uC774 \uC801\uAE30",onInput:d=>m({...l,p2:d.target.value})})]})]}),e("datalist",{id:"mem-scene-people",children:(i.people??[]).map(d=>e("option",{value:d},d))})]}),e("div",{class:"btn-row",children:e("button",{class:"btn small primary",disabled:!l.trackerId&&!l.label.trim(),onClick:()=>{u()},children:"\uC801\uC6A9"})})]})]})}var Gr="\uB0A0\uC9DC \uBAA8\uB984",Yr=["\uC77C","\uC6D4","\uD654","\uC218","\uBAA9","\uAE08","\uD1A0"];function bi(){let{store:t,threads:n,chatId:a,info:s,act:i,busy:o,clock:r}=W(),l=Pe(),[m,c]=_({run:null,month:null,part:null}),[u,d]=_(null);Z(()=>{c({run:null,month:null,part:null}),d(null)},[a]);let f=tt(()=>(t?.scenes??[]).filter(F=>!F.ooc),[t]),p=s?.storyDate??null,g=tt(()=>ra(f,p),[f,p]),v=tt(()=>{let F=[];for(let ce of f){let ve=g.get(ce.id)??null,Fe=ve?.label??Gr,be=ve?.iso??null;(!F.length||F.at(-1).day!==Fe)&&F.push({key:ce.id,day:Fe,list:[],iso:be,ymd:ve?{y:ve.y,m:ve.m,d:ve.d}:null,yearless:!!ve?.yearless}),F.at(-1).list.push(ce)}return F},[f,g]),k=tt(()=>is(t),[t]);if(!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});if(!f.length)return e(at,{title:"\uC544\uC9C1 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.",children:"\uC7A5\uBA74\uC774 \uC815\uB9AC\uB418\uBA74 \uC791\uC911 \uB0A0\uC9DC\uBCC4\uB85C \uC774\uC5B4\uC11C \uBCF4\uC5EC \uC918\uC694."});let w=new Map;for(let F of t.chapters??[])for(let ce of F.scenes??[])w.set(ce,F);let D=m.run?v.findIndex(F=>F.list.some(ce=>ce.id===m.run)):-1,S=D>=0?D:v.length-1,y=v[S],x=Mn.map(F=>({...F,list:y.list.filter(ce=>Yo(ce)===F.key)})).filter(F=>F.list.length),A=y.list.length>Go&&x.length>1,T=A?x.find(F=>F.key===m.part)??null:null,M=T?T.list:y.list,P=F=>{c({run:F,month:null,part:null}),d(null),un(".mm-content")?.scrollTo({top:0})},B=We(s),$=r!=="real",V=y.iso?v.filter(F=>F.iso===y.iso):[],me=u?Math.max(0,y.list.findIndex(F=>F.id===u.from)):0,re=u?Math.max(me,y.list.findIndex(F=>F.id===u.to)):y.list.length-1,Y=y.list[me],ee=y.list[re],q=s?.dates,Q=(q?.fixes??[]).filter(F=>F.number>=Y.start&&F.number<=ee.end).length+(q?.pins??[]).filter(F=>F.to>=Y.start&&F.from<=ee.end).length,N=()=>{if(u)return d(null);let F=y.iso,ce=F?null:(S>0?v[S-1].iso:null)??(S<v.length-1?v[S+1].iso:null)??null;d({date:F??ce??"",from:y.list[0].id,to:y.list.at(-1).id,near:!F&&!!ce,guess:y.yearless})},le=F=>{let ce=g.get(F.id)?.raw,ve=(ce?String(F.time??"").replace(ce,""):String(F.time??"")).replace(/\s+/g," ").trim();return`${F.id}${ve?` \xB7 ${ve.length>22?`${ve.slice(0,22)}\u2026`:ve}`:""}`},H=F=>{i(async()=>{let ce=await E.post(ie(a,"/dates/pin"),{from:Y.id,to:ee.id,date:F});oe(F?b`장면 ${(ce.redated+ce.stamped).toLocaleString()}개의 날짜를 맞췄어요 (메시지 ${ce.messages.toLocaleString()}개에 날짜를 정했어요).`:ce.messages?`\uC815\uD574 \uB454 \uB0A0\uC9DC\uB97C \uAC70\uB480\uC5B4\uC694 (\uC7A5\uBA74 ${ce.redated.toLocaleString()}\uAC1C\uAC00 \uD2B8\uB798\uCEE4 \xB7 \uBCF8\uBB38\uC758 \uB0A0\uC9DC\uB85C \uB3CC\uC544\uAC14\uC5B4\uC694).`:"\uC774 \uBC94\uC704\uC5D0\uB294 \uC815\uD574 \uB454 \uB0A0\uC9DC\uAC00 \uC5C6\uC5B4\uC694."),c({run:Y.id,month:null,part:null}),d(null)},void 0,["info","store"])},fe=S>0?w.get(v[S-1].list.at(-1).id)??null:null;return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC791\uC911 \uB0A0\uC9DC\uBCC4\uB85C \uC7A5\uBA74\uC744 \uC774\uC5B4 \uBCF4\uC5EC \uC918\uC694. \uC7A5\uBA74\uC5D0\uC11C \uC2DC\uC791\uB41C \uC77C\uC774 \uADF8 \uB4A4 \uC5B4\uB5BB\uAC8C \uB410\uB294\uC9C0\uC640 \uADF8 \uC7A5\uBA74\uC758 \uC904\uAE30\uB3C4 \uAC19\uC774 \uBCF4\uC5EC\uC694. \uC7A5\uBA74 \uBC88\uD638\uB97C \uB204\uB974\uBA74 \uC7A5\uBA74\xB7\uCC55\uD130\uC5D0\uC11C \uC5F4\uB824\uC694.")}),e(Xr,{days:v,shownDay:y,month:m.month,onDay:P,onMonth:F=>c({...m,month:F})}),A&&e("div",{class:"mem-chips",role:"group","aria-label":"\uD558\uB8E8\uC758 \uB54C",children:[e("button",{class:"chip","aria-pressed":!T,onClick:()=>c({...m,part:null}),children:["\uD558\uB8E8 \uC804\uCCB4 ",e("small",{children:y.list.length})]}),x.map(F=>e("button",{class:"chip","aria-pressed":T?.key===F.key,onClick:()=>c({...m,part:F.key}),children:[F.label," ",e("small",{children:F.list.length})]},F.key))]}),e("section",{class:"mem-day","aria-label":y.day,children:[e("div",{class:"mem-day-stamp",children:[e("b",{children:y.day}),e("span",{class:"mem-count",children:["\uC7A5\uBA74 ",M.length]}),T&&e(ne,{children:T.label}),$&&e("button",{class:"btn small ghost","aria-expanded":u!==null,onClick:N,children:[e(j,{name:"edit"}),"\uB0A0\uC9DC \uACE0\uCE58\uAE30"]})]}),V.length>1&&e("div",{class:"mem-chips",role:"group","aria-label":"\uC774 \uB0A0\uC9DC\uC758 \uBB36\uC74C",children:V.map(F=>e("button",{class:"chip","aria-pressed":F===y,onClick:()=>P(F.key),children:[F.list[0].id,F.list.length>1?`~${F.list.at(-1).id}`:""," ",e("small",{children:F.list.length})]},F.key))}),u!==null&&e("div",{class:"mem-note mem-day-fix",children:[e("span",{children:["\uC7A5\uBA74 ",(re-me+1).toLocaleString(),"\uAC1C(",Y.id,ee.id!==Y.id?`~${ee.id}`:"",b(", \uBA54\uC2DC\uC9C0 "),Y.start,"~",ee.end,")\uB97C \uD55C \uB0A0\uC9DC\uB85C \uB9DE\uCDB0\uC694. \uD2B8\uB798\uCEE4\uB098 \uBCF8\uBB38\uC5D0 \uC801\uD78C \uB0A0\uC9DC\uBCF4\uB2E4 \uC5EC\uAE30\uC11C \uC815\uD55C \uB0A0\uC9DC\uAC00 \uBA3C\uC800\uC608\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC740 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694."]}),y.list.length>1&&e("div",{class:"mem-grid",children:[e(pe,{label:"\uC774 \uC7A5\uBA74\uBD80\uD130",value:Y.id,options:y.list.map(F=>[F.id,le(F)]),onChange:F=>d({...u,from:F,to:y.list.findIndex(ce=>ce.id===F)>re?F:u.to})}),e(pe,{label:"\uC774 \uC7A5\uBA74\uAE4C\uC9C0",value:ee.id,options:y.list.slice(me).map(F=>[F.id,le(F)]),onChange:F=>d({...u,to:F})})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB9DE\uCD9C \uB0A0\uC9DC"}),e("input",{class:"input",type:"date",value:u.date,onInput:F=>d({...u,date:F.target.value,near:!1,guess:!1})}),u.near&&e("span",{class:"field-hint",children:"\uB0A0\uC9DC\uAC00 \uC5C6\uB294 \uBB36\uC74C\uC774\uB77C \uAC00\uAE4C\uC6B4 \uBB36\uC74C\uC758 \uB0A0\uC9DC\uB97C \uB123\uC5B4 \uB480\uC5B4\uC694. \uB9DE\uB294 \uB0A0\uC9DC\uB85C \uBC14\uAFD4 \uC8FC\uC138\uC694."}),u.guess&&e("span",{class:"field-hint",children:"\uC5F0\uB3C4\uAC00 \uC801\uD600 \uC788\uC9C0 \uC54A\uC544 \uC694\uC77C\uC5D0 \uB9DE\uB294 \uD574\uB97C \uB123\uC5B4 \uB480\uC5B4\uC694. \uB9DE\uB294 \uD574\uB85C \uBC14\uAFD4 \uC8FC\uC138\uC694."})]}),B&&e("span",{children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}),e("div",{class:"btn-row",children:[e("button",{class:"btn small primary",disabled:o||B||!/^\d{4}-\d{2}-\d{2}$/.test(u.date),onClick:()=>H(u.date),children:"\uC774 \uB0A0\uC9DC\uB85C"}),Q>0&&e("button",{class:"btn small",disabled:o||B,onClick:()=>H(null),children:"\uC815\uD574 \uB454 \uB0A0\uC9DC \uAC70\uB450\uAE30"}),e("button",{class:"btn small ghost",onClick:()=>d(null),children:"\uB2EB\uAE30"})]})]}),e("div",{class:"mem-list",children:M.map(F=>{let ce=w.get(F.id)??null,ve=ce&&ce!==fe?ce:null;fe=ce??fe;let Fe=String(F.time??"").replace(g.get(F.id)?.raw??"","").trim(),be=F.events.some(R=>R.importance==="critical"),qe=Jo(F,n??[],t),C=k.filter(R=>R.scenes.includes(F.id));return e("div",{class:"mem-tl",children:[ve&&e("div",{class:"mem-tl-chapter",children:[e(ne,{children:ve.id}),e("span",{children:l(ve.title)})]}),e("div",{class:"mem-card mem-tl-scene",children:[e("div",{class:"mem-tl-head",children:[e(Ge,{scene:F}),e("span",{class:"mem-meta",children:[Fe&&e("span",{children:Fe}),F.place&&e("span",{children:l(F.place)}),be&&e(ne,{tone:"ink",children:"\uACB0\uC815\uC801"})]})]}),(F.elsewhere?.length??0)>0&&e("span",{class:"field-hint",children:["\uB530\uB85C \uC788\uB358 \uC0AC\uB78C: ",F.elsewhere.map(R=>l(R)).join(", ")]}),e("p",{class:"mem-tl-sum",children:l(F.summary)}),qe.map(R=>e("p",{class:"mem-tl-after",children:[e(ne,{tone:R.now?"ok":void 0,children:R.now?"\uC9C0\uAE08":"\uADF8 \uB4A4"}),e("span",{class:"mem-tl-text",children:[e("b",{children:l(R.t.title)})," ",l(R.text)]}),R.end&&R.end.id!==F.id&&e(Ge,{scene:R.end})]},R.t.id)),C.length>0&&e("span",{class:"mem-tags",children:C.map(R=>e(Qr,{line:R},R.name))})]})]},F.id)})})]}),e("div",{class:"btn-row mem-tl-steps",children:[S>0&&e("button",{class:"btn small",onClick:()=>P(v[S-1].key),children:[e(j,{name:"back"}),v[S-1].day]}),S<v.length-1&&e("button",{class:"btn small",onClick:()=>P(v[S+1].key),children:[v[S+1].day,e(j,{name:"next"})]})]})]})}function Qr({line:t}){let{jump:n}=W(),a=Pe();return e("button",{class:"chip mem-line-chip",onClick:()=>n({tab:"lines",line:t.name}),children:[e("small",{children:"\uC904\uAE30"})," ",a(t.name)]})}function Xr({days:t,shownDay:n,month:a,onDay:s,onMonth:i}){let o=t.flatMap(y=>y.ymd?[{d:y,ymd:y.ymd}]:[]),r=t.filter(y=>!y.ymd),l=r.length>0?e("div",{class:"mem-chips",children:r.map(y=>e("button",{class:"chip","aria-pressed":y===n,onClick:()=>s(y.key),children:[y.day," ",e("small",{children:y.list.length})]},y.key))}):null;if(!o.length)return l;let m=[...new Set(o.map(y=>`${y.ymd.y}-${y.ymd.m}`))],c=n.ymd,u=a&&m.includes(a)?a:c?`${c.y}-${c.m}`:m.at(-1),[d,f]=u.split("-").map(Number),p=m.indexOf(u),g=o.filter(y=>y.ymd.y===d&&y.ymd.m===f),v=new Map(g.map(y=>[y.ymd.d,y.d])),k=g.every(y=>y.d.yearless),w=(y,x)=>{let A=new Date(2e3,0,1);return A.setFullYear(d,y,x),A},D=w(f-1,1).getDay(),S=w(f,0).getDate();return e("div",{class:"mem-cal",children:[e("div",{class:"mem-cal-head",children:[e("button",{class:"btn icon small","aria-label":"\uC55E \uB2EC",disabled:p<=0,onClick:()=>m[p-1]&&i(m[p-1]),children:e(j,{name:"back"})}),k?e("b",{children:[f,"\uC6D4 ",e("small",{class:"mem-cal-yearless",children:"\uC5F0\uB3C4 \uC5C6\uC74C"})]}):e("b",{children:[d,"\uB144 ",f,"\uC6D4"]}),e("button",{class:"btn icon small","aria-label":"\uB2E4\uC74C \uB2EC",disabled:p>=m.length-1,onClick:()=>m[p+1]&&i(m[p+1]),children:e(j,{name:"next"})})]}),e("div",{class:"mem-cal-grid",children:[Yr.map(y=>e("span",{class:"mem-cal-week",children:y},y)),Array.from({length:D},(y,x)=>e("span",{},`b${x}`)),Array.from({length:S},(y,x)=>{let A=x+1,T=v.get(A);return T?e("button",{class:"mem-cal-day","aria-pressed":T===n,"aria-label":`${T.day}, \uC7A5\uBA74 ${T.list.length}\uAC1C`,onClick:()=>s(T.key),children:[A,e("small",{children:T.list.length})]},A):e("span",{class:"mem-cal-off",children:A},A)})]}),l]})}function hi({focus:t}){let{store:n,info:a,act:s,chatId:i}=W(),o=Pe(),[r,l]=_(null),m=tt(()=>is(n),[n]);if(Z(()=>{if(!t)return;let v=Pt(t);requestAnimationFrame(()=>un(`[data-line="${CSS.escape(v)}"]`)?.scrollIntoView({block:"center"}))},[t,m.length]),!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let u=n.scenes.filter(v=>!v.ooc).filter(v=>!(v.lines??[]).length&&!(n.lineFillTried??[]).includes(v.id)).length,d=n.scenes.some(v=>v.linesFilled),f=a?.sceneJob?.state==="running",p=r?m.find(v=>Pt(v.name)===r)??null:null,g=v=>{s(async()=>{let k=await E.post(O(i,"/lines/fill"),v?{redo:!0}:{});if(!v&&!k.started)throw new Error("\uCC44\uC6B8 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694.")},v?"\uCC44\uC6B4 \uC904\uAE30\uB97C \uC9C0\uC6B0\uACE0 \uB2E4\uC2DC \uB9CC\uB4DC\uB294 \uC911\uC774\uC5D0\uC694. \uC870\uAE08 \uB4A4\uC5D0 \uBCF4\uC5EC\uC694.":"\uC904\uAE30\uB97C \uCC44\uC6B0\uB294 \uC911\uC774\uC5D0\uC694. \uC870\uAE08 \uB4A4\uC5D0 \uBCF4\uC5EC\uC694.",["info","store"])};return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uB5A8\uC5B4\uC9C4 \uC7A5\uBA74\uC774\uB77C\uB3C4 \uAC19\uC740 \uC77C\uC744 \uB530\uB77C\uAC00\uBA74 \uD55C \uC904\uAE30\uB85C \uBB36\uACE0, \uC904\uAE30\uB9C8\uB2E4 \uC9C0\uAE08 \uC5B4\uB514\uAE4C\uC9C0 \uC654\uB294\uC9C0 \uD55C \uC904\uC744 \uB46C\uC694. \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC774 \uC801\uC5B4\uC11C \uBAA8\uB378 \uD638\uCD9C\uC774 \uB530\uB85C \uB298\uC9C0 \uC54A\uC544\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC694\uC998 \uC904\uAE30\uC640 \uB5A0\uC624\uB978 \uC7A5\uBA74\uC758 \uC904\uAE30\uAC00 \uB4E4\uC5B4\uAC00\uC694. \u22EE \uB97C \uB204\uB974\uBA74 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694.")}),u>=3?e("div",{class:"mem-note",children:[e("span",{children:["\uC904\uAE30\uAC00 \uC5C6\uB294 \uC7A5\uBA74\uC774 ",u,"\uAC1C \uC788\uC5B4\uC694(\uC904\uAE30 \uAE30\uB2A5\uC774 \uC0DD\uAE30\uAE30 \uC804\uC5D0 \uC815\uB9AC\uD55C \uC7A5\uBA74). \uC7A5\uBA74 \uC694\uC57D\uB9CC \uC77D\uC5B4\uC11C \uCC44\uC6CC\uC694. \uC6D0\uBB38\uC740 \uC77D\uC9C0 \uC54A\uACE0, \uBAA8\uB378 \uD638\uCD9C\uC740 ",Math.ceil(u/30),"\uBC88\uCBE4\uC774\uC5D0\uC694. \uB2E4\uC74C \uC7A5\uBA74 \uC815\uB9AC \uB54C\uB3C4 \uC800\uC808\uB85C \uCC44\uC6CC\uC694."]}),e("button",{class:"btn small primary",disabled:f,onClick:()=>g(!1),children:"\uC9C0\uAE08 \uCC44\uC6B0\uAE30"})]}):d?e("div",{class:"mem-note",children:[e("span",{children:"\uC55E \uC7A5\uBA74\uC758 \uC904\uAE30\uB294 \uC7A5\uBA74 \uC694\uC57D\uB9CC \uC77D\uC5B4 \uCC44\uC6B4 \uAC83\uC774\uC5D0\uC694. \uC774\uC0C1\uD558\uBA74 \uB2E4\uC2DC \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694(\uC190\uC73C\uB85C \uACE0\uCE5C \uC904\uAE30\uB294 \uADF8\uB300\uB85C \uB46C\uC694)."}),e("button",{class:"btn small",disabled:f,onClick:async()=>{await ae("\uCC44\uC6B4 \uC904\uAE30\uB97C \uB2E4\uC2DC \uB9CC\uB4E4\uAE4C\uC694?",{body:"\uC7A5\uBA74 \uC694\uC57D\uB9CC \uC77D\uC5B4 \uCC44\uC6B4 \uC904\uAE30\uB97C \uC9C0\uC6B0\uACE0 \uC0C8\uB85C \uCC44\uC6CC\uC694. \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uC801\uD78C \uC904\uAE30\uC640 \uC190\uC73C\uB85C \uACE0\uCE5C \uC904\uAE30\uB294 \uADF8\uB300\uB85C\uC608\uC694. \uC815\uB9AC \uBAA8\uB378\uC744 \uC368\uC694.",ok:"\uB2E4\uC2DC \uB9CC\uB4E4\uAE30"})&&g(!0)},children:"\uCC44\uC6B4 \uC904\uAE30 \uB2E4\uC2DC \uB9CC\uB4E4\uAE30"})]}):null,m.length?e("div",{class:"mem-list",children:m.map(v=>e("div",{class:"mem-card mem-line","data-line":Pt(v.name),children:[e("div",{class:"mem-card-main mem-line-main",children:[e("b",{class:"mem-title",children:o(v.name)}),e("span",{class:"mem-meta",children:e("span",{children:["\uC7A5\uBA74 ",v.scenes.length,"\uAC1C"]})}),e(vi,{ids:v.scenes}),v.now?e("p",{class:"mem-tl-after",children:[e(ne,{tone:"ok",children:"\uC9C0\uAE08"}),e("span",{class:"mem-tl-text",children:o(v.now)}),v.nowScene&&e("small",{class:"field-hint",children:[v.nowScene," \uAE30\uC900"]})]}):e("span",{class:"field-hint",children:"\uC9C0\uAE08 \uC0C1\uD0DC\uAC00 \uC544\uC9C1 \uC5C6\uC5B4\uC694."})]}),e(nt,{label:`${v.name} \uC904\uAE30 \uACE0\uCE58\uAE30`,onClick:()=>l(Pt(v.name))})]},Pt(v.name)))}):e(at,{title:"\uC544\uC9C1 \uC904\uAE30\uAC00 \uC5C6\uC5B4\uC694.",children:"\uC0C8\uB85C \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uC5D0 \uC904\uAE30\uAC00 \uBD99\uC5B4\uC694. \uC774\uBBF8 \uC815\uB9AC\uB41C \uC7A5\uBA74\uC740 \uC704\uC758 '\uC9C0\uAE08 \uCC44\uC6B0\uAE30'\uAC00 \uB728\uBA74 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694."}),p&&e(Zr,{line:p,onClose:()=>l(null)},Pt(p.name))]})}var xs=6;function vi({ids:t}){let[n,a]=_(!1);return t.length<=xs||n?e(ma,{ids:t}):e(z,{children:[e("button",{class:"btn small mem-line-more",onClick:()=>a(!0),children:["\uC55E\uC758 \uC7A5\uBA74 ",t.length-xs,"\uAC1C \uB354 \uBCF4\uAE30"]}),e(ma,{ids:t.slice(-xs)})]})}function Zr({line:t,onClose:n}){let{act:a,chatId:s,ko:i,info:o}=W(),[r,l]=_(t.name),[m,c]=_(t.now??""),[u,d]=_({}),f=o?.sceneJob?.state==="running",p=r!==t.name||m!==(t.now??"")||Object.keys(u).length>0,g=async()=>{await a(async()=>E.post(O(s,"/lines/edit"),{...await da(s,i,u,{name:r,now:m}),from:t.name}),"\uC904\uAE30\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.",["store"])&&n()},v=async()=>{if(!await ae(`'${t.name}' \uC904\uAE30\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:`\uC774 \uC904\uAE30\uAC00 \uBD99\uC740 \uC7A5\uBA74 ${t.scenes.length}\uAC1C\uC5D0\uC11C \uC904\uAE30 \uD45C\uC2DC\uB9CC \uC9C0\uC6CC\uC694. \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.`,ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;await a(()=>E.post(ie(s,"/lines/delete"),{name:t.name}),"\uC904\uAE30\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["store"])&&n()};return e($e,{title:"\uC904\uAE30 \uACE0\uCE58\uAE30",onClose:n,dirty:p,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",disabled:f,onClick:()=>{v()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!r.trim()||f,onClick:()=>{g()},children:"\uC800\uC7A5"})]}),children:[f&&e("p",{class:"mem-note",children:"\uC9C0\uAE08 \uC7A5\uBA74\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uB05D\uB09C \uB4A4\uC5D0 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694."}),e(K,{label:"\uC904\uAE30 \uC774\uB984",value:r,onValue:l,maxLength:30,hint:`\uC774 \uC904\uAE30\uAC00 \uBD99\uC740 \uC7A5\uBA74 ${t.scenes.length}\uAC1C\uAC00 \uBAA8\uB450 \uBC14\uB00C\uC5B4\uC694.`}),e(fn,{src:t.name,fixes:u,onFixes:d}),e(K,{label:"\uC9C0\uAE08 \uC5B4\uB514\uAE4C\uC9C0 \uC654\uB294\uC9C0",value:m,onValue:c,long:!0,rows:3,maxLength:300}),e(fn,{src:t.now,fixes:u,onFixes:d}),e("span",{class:"field-label",children:"\uC774 \uC904\uAE30\uC758 \uC7A5\uBA74"}),e(vi,{ids:t.scenes})]})}var ec={"\uC744/\uB97C":["\uC744","\uB97C"],"\uC774/\uAC00":["\uC774","\uAC00"],"\uC740/\uB294":["\uC740","\uB294"],"\uACFC/\uC640":["\uACFC","\uC640"],"\uC544/\uC57C":["\uC544","\uC57C"]};function gn(t,n){let[a,s]=ec[n],i=t.trim().at(-1);if(!i)return t;let o=i.charCodeAt(0);return o<44032||o>55203?`${t}${a}(${s})`:`${t}${(o-44032)%28?a:s}`}function kt(t,n){return`'${t}'${gn(t,n).slice(t.length)}`}var tc=["quoteBy","quoteTo","events","facts","threads","routine","chapters"],nc={merge:"\uC911\uBCF5 \uD569\uCE58\uAE30","alias-text":"\uAE00 \uC18D \uD45C\uAE30 \uBC14\uAFB8\uAE30"},yi=t=>{let n=new Date(t);return Number.isNaN(n.getTime())?t:n.toLocaleDateString("ko-KR",{month:"long",day:"numeric"})},ws=["info","store","threads","names"];function ki({names:t}){let{act:n,chatId:a}=W(),[s,i]=_({source:"",target:"",display:"",text:!1}),[o,r]=_(null),[l,m]=_({});if(Z(()=>{i({source:"",target:"",display:"",text:!1}),r(null),m({})},[a]),!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let c=t.used??[],u=t.known??[],d=[...new Set([...u,...c.map(y=>y.name)])],f=y=>{let x=t.people?.[y],A=y.split(/\s+/).filter(T=>T.length>=2);return[...new Set([y,...A.length>1?A:[],...x?.aliases??[]].filter(Boolean))]},p=y=>y.split(/\s+/).filter(Boolean)[0]||y,g=(y,x)=>E.post(O(a,y),x??{}),v=y=>{n(async()=>{r(await y()),requestAnimationFrame(()=>un(".mem-preview")?.scrollIntoView({block:"start"}))},void 0,[])},k=y=>v(async()=>({kind:"rename",form:y,data:await g("/names/preview",y)})),w=async()=>{if(!o)return;let y=o,x=y.kind==="merge"?"\uC911\uBCF5 \uC774\uB984\uC744 \uD569\uCE60\uAE4C\uC694?":y.kind==="alias"?`\uAE00 \uC18D ${kt(y.form.alias,"\uC744/\uB97C")} '${y.form.display}'(\uC73C)\uB85C \uBC14\uAFC0\uAE4C\uC694?`:`${kt(y.form.source,"\uC744/\uB97C")} '${y.form.target}'(\uC73C)\uB85C \uBC14\uAFC0\uAE4C\uC694?`;if(!await ae(x,{body:`\uAE30\uC5B5 ${(y.data.total??0).toLocaleString("ko-KR")}\uACF3\uC774 \uBC14\uB00C\uC5B4\uC694. \uC6D0\uBB38 \uB300\uC0AC\uC758 \uAE00\uC790\uB294 \uBC14\uAFB8\uC9C0 \uC54A\uACE0, \uC801\uC6A9\uD55C \uB4A4 \uC544\uB798 '\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30 \uB418\uB3CC\uB9AC\uAE30'\uB85C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694.`,ok:y.kind==="merge"?"\uD569\uCE58\uAE30":"\uC801\uC6A9"}))return;await n(()=>y.kind==="merge"?g("/names/merge",{token:y.data.token,confirm:!0}):y.kind==="alias"?g("/names/alias-text-apply",{...y.form,token:y.data.token,confirm:!0}):g("/names/apply",{...y.form,token:y.data.token,confirm:!0}),y.kind==="merge"?"\uC911\uBCF5 \uC774\uB984\uC744 \uD569\uCCE4\uC5B4\uC694.":y.kind==="alias"?"\uAE00 \uC18D \uD45C\uAE30\uB97C \uBC14\uAFE8\uC5B4\uC694.":"\uC774\uB984\uC744 \uBC14\uAFE8\uC5B4\uC694.",ws)&&r(null)},D=Object.entries(t.people??{}).filter(([,y])=>y.aliases?.length||y.display),S=(t.history??[]).at(-1);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:"\uAC19\uC740 \uC0AC\uB78C\uC774 \uC5EC\uB7EC \uC774\uB984(\uD55C\uAD6D\uC5B4\uC640 \uC601\uC5B4 \uD45C\uAE30, \uC560\uCE6D, \uC624\uD0C0)\uC73C\uB85C \uB530\uB85C \uC800\uC7A5\uB41C \uAC83\uC744 \uD55C \uC0AC\uB78C\uC73C\uB85C \uBAA8\uC544\uC694. \uCE90\uB9AD\uD130 \uCE74\uB4DC\uC640 \uB0B4 \uCE90\uB9AD\uD130(\uD398\uB974\uC18C\uB098)\uC758 \uC774\uB984\uC740 \uC800\uC808\uB85C \uAE30\uC900 \uC774\uB984\uC774 \uB3FC\uC694."}),t.busy&&e("p",{class:"mem-note",role:"status",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uBBF8\uB9AC \uBCF4\uAE30\uB294 \uB418\uC9C0\uB9CC \uC801\uC6A9\uC740 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}),o&&e(ac,{preview:o,busy:!!t.busy,onApply:()=>{w()},onClose:()=>r(null)}),e(sc,{names:t,known:u}),e(se,{title:"\uC774\uB984 \uBC14\uAFB8\uAE30\uC640 \uD569\uCE58\uAE30",hint:"\uCC98\uC74C\uC5D0 \uB2E4\uB978 \uC774\uB984(\uC560\uCE6D, \uC624\uD0C0, \uC601\uC5B4 \uD45C\uAE30)\uC73C\uB85C \uC800\uC7A5\uB41C \uC0AC\uB78C\uC744 \uD55C \uC774\uB984\uC73C\uB85C \uBC14\uAFD4\uC694. \uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uC740 \uC774\uB984\uC774 \uC815\uD655\uD788 \uAC19\uC744 \uB54C\uB9CC, \uAE00 \uC18D\uC5D0\uC11C\uB294 \uC774\uB984 \uB2E8\uC704\uB85C\uB9CC \uBC14\uAFB8\uACE0 \uC870\uC0AC(\uC774/\uAC00, \uC740/\uB294 \u2026)\uB97C \uC0C8 \uC774\uB984\uC5D0 \uB9DE\uCDB0\uC694. \uBC14\uAFBC \uC774\uB984\uC740 \uBCC4\uCE6D\uC73C\uB85C \uB0A8\uC544 \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uAC19\uC740 \uC0AC\uB78C\uC73C\uB85C \uBD10\uC694.",children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uC9C0\uAE08 \uAE30\uC5B5\uC5D0 \uC4F0\uC778 \uC774\uB984"}),e("select",{class:"select",value:s.source,onChange:y=>i({...s,source:y.target.value}),children:[e("option",{value:"",children:"\uACE0\uB974\uAE30"}),c.map(y=>e("option",{value:y.name,children:[y.name," (",y.count,"\uACF3)"]},y.name))]})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBC14\uAFC0 \uC774\uB984 (\uAE30\uC900 \uC774\uB984)"}),e("input",{class:"input",list:"mem-name-known",value:s.target,placeholder:"\uC608: \uCE74\uB4DC\uC5D0 \uC801\uD78C \uC804\uCCB4 \uC774\uB984",onInput:y=>i({...s,target:y.target.value})}),e("datalist",{id:"mem-name-known",children:d.map(y=>e("option",{value:y},y))})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uAE00 \uC18D\uC5D0 \uC4F8 \uC774\uB984"}),e("input",{class:"input",list:"mem-name-forms",value:s.display,placeholder:"\uBE44\uC6CC \uB450\uBA74 \uAE30\uC900 \uC774\uB984",onInput:y=>i({...s,display:y.target.value})}),e("datalist",{id:"mem-name-forms",children:f(s.target).map(y=>e("option",{value:y},y))}),e("span",{class:"field-hint",children:"\uC804\uCCB4 \uC774\uB984\uC774 \uBB38\uC7A5\uC5D0\uC11C \uC5B4\uC0C9\uD558\uBA74 \uC9E7\uC740 \uC774\uB984(\uC774\uB984\uB9CC, \uC131\uB9CC)\uC744 \uACE0\uB974\uC138\uC694. \uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uC5D0\uB294 \uAE30\uC900 \uC774\uB984\uC774 \uB4E4\uC5B4\uAC00\uC694."})]}),e("label",{class:"mem-checkrow",children:[e("input",{type:"checkbox",checked:s.text,onChange:y=>i({...s,text:y.target.checked})}),e("span",{children:b("\uAE00 \uC18D \uC774\uB984\uB3C4 \uBC14\uAFB8\uAE30 (\uC694\uC57D, \uC0AC\uAC74, \uC0AC\uC2E4, \uD560 \uC77C, \uC0DD\uD65C \uAE30\uB85D, \uCC55\uD130)")})]}),e("div",{class:"btn-row",children:e("button",{class:"btn primary small",disabled:!s.source||!s.target.trim(),onClick:()=>k({...s,target:s.target.trim(),display:s.display.trim()}),children:"\uBBF8\uB9AC \uBCF4\uAE30"})})]}),e(se,{title:"\uC800\uC808\uB85C \uD569\uCE5C \uC774\uB984",count:`${t.autoMerged?.length??0}\uAC74`,open:(t.autoMerged?.length??0)>0,hint:"\uBC88\uC5ED \uB2E8\uC5B4\uC7A5\uC5D0 \uC9DD\uC9C0\uC5B4 \uB454 \uC774\uB984(\uC608: Daniel = \uB2E4\uB2C8\uC5D8)\uC774 \uAE30\uC5B5\uC5D0 \uB530\uB85C \uC800\uC7A5\uB3FC \uC788\uC73C\uBA74 \uD55C \uC0AC\uB78C\uC73C\uB85C \uC800\uC808\uB85C \uD569\uCCD0\uC694. \uB0A8\uAE30\uB294 \uC774\uB984\uC740 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC5B8\uC5B4\uB97C \uB530\uB77C\uC694. \uB418\uB3CC\uB9AC\uBA74 \uADF8 \uD569\uCE68\uC73C\uB85C \uBC14\uB010 \uACF3\uC774 \uC6D0\uB798\uB300\uB85C \uB3CC\uC544\uAC00\uACE0(\uADF8 \uB4A4\uC5D0 \uB2E4\uC2DC \uACE0\uCE5C \uACF3\uC740 \uADF8\uB300\uB85C), \uADF8 \uC9DD\uC740 \uB2E4\uC2DC \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694.",children:(t.autoMerged??[]).length?e("div",{class:"mem-rows",children:t.autoMerged.map(y=>e("div",{class:"mem-nrow",children:[e("span",{children:[e("small",{class:"field-hint",children:yi(y.at)})," ",e("b",{children:y.source})," \u2192 ",e("b",{children:y.target})," (",y.changes,"\uACF3)",y.why?e("small",{class:"field-hint mem-nrow-why",children:["\uB2E8\uC5B4\uC7A5: ",y.why]}):null]}),e("button",{class:"btn small",onClick:async()=>{await ae(`'${y.source}' \u2192 '${y.target}' \uD569\uCE68\uC744 \uB418\uB3CC\uB9B4\uAE4C\uC694?`,{body:"\uADF8 \uD569\uCE68\uC73C\uB85C \uBC14\uB010 \uACF3\uC774 \uC6D0\uB798\uB300\uB85C \uB3CC\uC544\uAC00\uC694. \uC774 \uC9DD\uC740 \uB2E4\uC2DC \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694.",ok:"\uB418\uB3CC\uB9AC\uAE30"})&&await n(()=>g("/names/auto-undo",{id:y.id}),"\uC800\uC808\uB85C \uD569\uCE5C \uAC83\uC744 \uB418\uB3CC\uB838\uC5B4\uC694.",ws)},children:"\uB418\uB3CC\uB9AC\uAE30"})]},y.id))}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})}),e(se,{title:"\uAC19\uC740 \uC0AC\uB78C\uC77C \uC218 \uC788\uC74C",count:`${t.suggestions?.length??0}\uAC74`,open:(t.suggestions?.length??0)>0,hint:"\uCCA0\uC790\uB098 \uC18C\uB9AC\uAC00 \uBE44\uC2B7\uD560 \uBFD0 \uD655\uC2E4\uD558\uC9C0 \uC54A\uC544\uC11C \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694. \uAC19\uC740 \uC0AC\uB78C\uC774\uBA74 \uBBF8\uB9AC \uBCF4\uAE30 \uB4A4 \uD569\uCE58\uACE0, \uB2E4\uB978 \uC0AC\uB78C\uC774\uBA74 '\uB2E4\uB978 \uC0AC\uB78C'\uC744 \uB20C\uB7EC \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uAC8C \uD558\uC138\uC694.",children:(t.suggestions??[]).length?e("div",{class:"mem-rows",children:t.suggestions.map(y=>e("div",{class:"mem-nrow",children:[e("span",{children:[e("b",{children:y.source})," (",y.sourceCount,"\uACF3) \u2192 ",e("b",{children:y.target})," (",y.targetCount,"\uACF3) ",e("small",{class:"field-hint",children:y.label})]}),e("span",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>{let x={source:y.source,target:y.target,display:"",text:!1};i(x),k(x)},children:"\uAC19\uC740 \uC0AC\uB78C\uC774\uC5D0\uC694 (\uBBF8\uB9AC \uBCF4\uAE30)"}),e("button",{class:"btn small",onClick:()=>{n(()=>g("/names/dismiss",{source:y.source,target:y.target}),"\uB2E4\uB978 \uC0AC\uB78C\uC73C\uB85C \uC801\uC5B4 \uB480\uC5B4\uC694. \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uC544\uC694.",["names"])},children:"\uB2E4\uB978 \uC0AC\uB78C"})]})]},`${y.source}\u2192${y.target}`))}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})}),e(se,{title:"\uC774\uBBF8 \uC800\uC7A5\uB41C \uC911\uBCF5",count:`${t.duplicates?.length??0}\uBA85`,open:(t.duplicates?.length??0)>0,hint:"\uBCC4\uCE6D\uC774\uB098 \uC774\uB984\uB9CC \uBD80\uB978 \uD615\uD0DC(\uC870\uC0AC\uAC00 \uBD99\uC740 \uAC83\uAE4C\uC9C0)\uCC98\uB7FC \uADDC\uCE59\uC73C\uB85C \uAC19\uC740 \uC0AC\uB78C\uC778 \uC774\uB984\uC774 \uB530\uB85C \uC800\uC7A5\uB41C \uACBD\uC6B0\uC608\uC694. \uD569\uCE58\uBA74 \uAE30\uB85D\uC740 \uD558\uB098\uB3C4 \uBC84\uB9AC\uC9C0 \uC54A\uACE0 \uC774\uC57C\uAE30 \uCC28\uB840\uB300\uB85C \uBAA8\uC544\uC694(\uAC19\uC740 \uAE30\uB85D\uC774 \uB450 \uBC88 \uC800\uC7A5\uB41C \uAC83\uB9CC \uD558\uB098\uB85C).",children:(t.duplicates??[]).length?e(z,{children:[e("ul",{class:"mem-list mem-nlist",children:t.duplicates.map(y=>e("li",{children:[e("b",{children:y.target})," \u2190 ",y.variants.map(x=>`${x.name} (${x.count}\uACF3)`).join(", ")]},y.target))}),e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:()=>v(async()=>({kind:"merge",form:null,data:await g("/names/merge-preview")})),children:"\uC911\uBCF5 \uD569\uCE58\uAE30 \uBBF8\uB9AC \uBCF4\uAE30"})})]}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})}),e(se,{title:"\uBCC4\uCE6D \uD45C",count:D.length,open:!1,children:D.length?e("div",{class:"mem-rows",children:D.map(([y,x])=>e("div",{class:"mem-sub-card mem-alias",children:[e("b",{children:y}),x.display&&e("span",{class:"field-hint",children:["\uAE00\uC5D0\uB294 ",x.display]}),(x.aliases??[]).map(A=>{let T=l[A]??p(y);return e("div",{class:"mem-alias-row",children:[e(ne,{children:A}),e("input",{class:"input",value:T,"aria-label":`${A} \uB300\uC2E0 \uAE00\uC5D0 \uC4F8 \uD45C\uAE30`,onInput:M=>m({...l,[A]:M.target.value})}),e("button",{class:"btn small",disabled:!T.trim(),onClick:()=>v(async()=>({kind:"alias",form:{alias:A,display:T.trim()},data:await g("/names/alias-text-preview",{alias:A,display:T.trim()})})),children:"\uAE00 \uC18D \uD45C\uAE30 \uBC14\uAFB8\uAE30"})]},A)})]},y))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uBCC4\uCE6D\uC774 \uC5C6\uC5B4\uC694."})}),e(se,{title:"\uCD5C\uADFC \uC774\uB984 \uBC14\uAFB8\uAE30",count:(t.history??[]).length,open:!1,children:[(t.history??[]).length?e("ul",{class:"mem-list mem-nlist",children:[...t.history].reverse().map((y,x)=>e("li",{children:[e("small",{class:"field-hint",children:yi(y.at)})," ",nc[y.kind]??"\uC774\uB984 \uBC14\uAFB8\uAE30",": ",y.source," \u2192 ",y.target," (",y.changes,"\uACF3)"]},x))}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."}),S&&e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:async()=>{await ae("\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30\uB97C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:`'${S.source}' \u2192 '${S.target}'\uB85C \uBC14\uAFBC ${S.changes}\uACF3\uC774 \uC6D0\uB798\uB300\uB85C \uB3CC\uC544\uAC00\uC694.`,ok:"\uB418\uB3CC\uB9AC\uAE30"})&&await n(()=>g("/names/undo"),"\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30\uB97C \uB418\uB3CC\uB838\uC5B4\uC694.",ws)},children:[e(j,{name:"undo"}),"\uB9C8\uC9C0\uB9C9 \uBC14\uAFB8\uAE30 \uB418\uB3CC\uB9AC\uAE30"]})})]})]})}function ac({preview:t,busy:n,onApply:a,onClose:s}){let i=t.data;return e("section",{class:"mem-panel mem-preview",children:[e("div",{class:"mem-panel-h",children:[e("b",{children:"\uBBF8\uB9AC \uBCF4\uAE30"}),e("span",{class:"mem-count",children:["\uBAA8\uB450 ",(i.total??0).toLocaleString("ko-KR"),"\uACF3"]})]}),t.kind==="alias"?e(z,{children:[e("p",{class:"mem-preview-what",children:["\uAE00 \uC18D ",e("b",{children:i.source??t.form.alias})," \u2192 ",e("b",{children:i.display??t.form.display}),b(" (\uC694\uC57D, \uC0AC\uAC74, \uC0AC\uC2E4, \uCC55\uD130, \uD560 \uC77C, \uC0DD\uD65C \uAE30\uB85D\uC758 \uAE00\uB9CC)")]}),e("span",{class:"field-hint",children:"\uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uACFC \uC6D0\uBB38 \uB300\uC0AC(\uBC88\uC5ED\uAE4C\uC9C0), \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694. \uC774\uB984 \uD45C\uB294 \uADF8\uB300\uB85C\uC608\uC694."})]}):t.kind==="merge"?e(z,{children:[e("p",{class:"mem-preview-what",children:(i.items??[]).map((o,r)=>e("span",{children:[r>0&&", ",e("b",{children:o.source})," \u2192 ",e("b",{children:o.target})]},r))}),e("span",{class:"field-hint",children:"\uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3(\uB9D0\uD55C \uC0AC\uB78C, \uB4E4\uC740 \uC0AC\uB78C, \uC778\uBB3C, \uB204\uAD6C)\uB9CC \uD569\uCCD0\uC694. \uAE00 \uC18D \uD45C\uD604\uC740 \uADF8\uB300\uB85C \uB46C\uC694."})]}):e("p",{class:"mem-preview-what",children:[e("b",{children:i.source??t.form.source})," \u2192 ",e("b",{children:i.target??t.form.target}),i.text?e(z,{children:[". \uAE00 \uC18D\uC5D0\uB294 ",e("b",{children:i.display}),"(\uC73C)\uB85C \uC368\uC694."]}):". \uC774\uB984\uC73C\uB85C \uC801\uD78C \uACF3\uB9CC \uBC14\uAFD4\uC694."]}),e("table",{class:"mem-table",children:e("tbody",{children:tc.map(o=>e("tr",{children:[e("th",{children:i.areas?.[o]??o}),e("td",{children:[i.counts?.[o]??0,"\uACF3"]})]},o))})}),(i.samples??[]).length>0&&e(z,{children:[e("span",{class:"field-label",children:"\uBC14\uB00C\uB294 \uC608"}),e("div",{class:"mem-rows",children:i.samples.map((o,r)=>e("div",{class:"mem-sub-card mem-sample",children:[e("small",{class:"field-hint",children:[o.areaName," ",o.label]}),e("s",{children:o.before}),e("span",{children:o.after})]},r))})]}),e("span",{class:"field-hint",children:"\uBC14\uB010 \uAE30\uB85D\uC740 \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC73C\uB85C \uD45C\uC2DC\uB418\uC5B4 \uC800\uC808\uB85C \uD558\uB294 \uC815\uB9AC\uC640 \uB300\uC0AC \uD655\uC778\uC774 \uB418\uB3CC\uB9AC\uC9C0 \uC54A\uC544\uC694. \uC6D0\uBB38 \uB300\uC0AC\uC758 \uAE00\uC790\uB294 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694."}),n&&e("p",{class:"mem-note warn",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uB77C \uC801\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4 \uB2E4\uC2DC \uBBF8\uB9AC \uBCF4\uAE30\uB97C \uD574 \uC8FC\uC138\uC694.")}),e("div",{class:"btn-row",children:[i.total?e("button",{class:"btn primary small",disabled:n,onClick:a,children:t.kind==="merge"?"\uD569\uCE58\uAE30":"\uC801\uC6A9"}):e("span",{class:"field-hint",children:"\uBC14\uB00C\uB294 \uACF3\uC774 \uC5C6\uC5B4\uC694."}),e("button",{class:"btn small",onClick:s,children:"\uB2EB\uAE30"})]})]})}function sc({names:t,known:n}){let{act:a,chatId:s}=W(),i=t.address,[o,r]=_({from:"",to:"",term:"",note:""}),[l,m]=_(null),[c,u]=_({});if(!i||!i.addressBook&&!i.learnFromEdits)return null;let d=i.entries??[],f=w=>d.find(D=>D.id===w.pairWith)??null,p=d.filter(w=>!(w.pairOf&&d.some(D=>D.id===w.pairOf))),g=(w,D)=>a(()=>E.post(O(s,"/address"),w),D,["names"]),v=l?d.find(w=>w.id===l)??null:null,k=i.suggestions??[];return e(z,{children:[i.addressBook&&e(se,{title:"\uBD80\uB974\uB294 \uB9D0 \uC0AC\uC804",count:`${p.length}\uAC1C`,hint:"\uB204\uAC00 \uB204\uAD6C\uB97C \uC5B4\uB5BB\uAC8C \uBD80\uB974\uB294\uC9C0\uC608\uC694. \uC800\uC7A5\uB41C \uB300\uC0AC\uC5D0\uC11C \uAC19\uC740 \uBD80\uB974\uB294 \uB9D0\uC744 \uB450 \uBC88 \uB118\uAC8C \uC4F4 \uAC83\uB9CC \uC800\uC808\uB85C \uC62C\uB77C\uC624\uACE0(\uBAA8\uB378\uC744 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694), \uC9C1\uC811 \uB354\uD55C \uAC83\uC740 \uD69F\uC218\uC640 \uC0C1\uAD00\uC5C6\uC774 \uB0A8\uC544\uC694. '\uB300\uC0AC \uD655\uC778\uC5D0 \uC4F0\uAE30'\uB97C \uCF1C \uB454 \uB9D0\uC740 \uB300\uC0AC\uB97C \uB9D0\uD55C \uC0AC\uB78C\uACFC \uB4E4\uC740 \uC0AC\uB78C\uC744 \uD655\uC778\uD560 \uB54C \uC4F0\uC5EC\uC694(\uADF8 \uB9D0\uB85C \uBD88\uB9B0 \uC0AC\uB78C\uC740 \uB4E3\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694). \uC9C1\uC811 \uB354\uD55C \uB9D0\uC740 \uBC14\uB85C \uC4F0\uACE0, \uC800\uC808\uB85C \uC62C\uB77C\uC628 \uB9D0\uC740 \uB2E4\uC12F \uBC88 \uC774\uC0C1 \uB098\uC654\uACE0 \uD55C \uC0AC\uB78C\uB9CC \uBD80\uB974\uB294 \uB9D0\uC77C \uB54C\uB9CC \uB4E4\uC740 \uC0AC\uB78C\uC774 \uBE48 \uB300\uC0AC\uB97C \uCC44\uC6B0\uB294 \uB370 \uC368\uC694.",children:[p.length?e("div",{class:"mem-rows",children:p.map(w=>{let D=f(w),S=c[w.id]??(w.useForCheck!==!1||!!(D&&D.useForCheck!==!1));return e("div",{class:"mem-sub-card mem-addr","data-aid":w.id,children:[e("div",{class:"mem-addr-main",children:[e("span",{children:[e("b",{children:w.from})," \u2192 ",e("b",{children:w.to})]}),e("span",{class:"mem-addr-term",children:["\u201C",D?`${w.term}(${D.term})`:w.term,"\u201D ",e("small",{class:"field-hint",children:[Number(D?w.pairCount??w.count:w.count)||0,"\uBC88"]})]}),e("span",{class:"mem-tags",children:[e(ne,{children:w.source==="user"?"\uC9C1\uC811 \uB354\uD568":w.source==="auto-learned"?"\uC800\uC808\uB85C \uC801\uC6A9":"\uC800\uC808\uB85C"}),typeof w.note=="string"&&w.note&&e("span",{class:"field-hint",children:w.note})]}),e("label",{class:"mem-checkrow",children:[e("input",{type:"checkbox",checked:S,onChange:async y=>{let x=y.target.checked;u(A=>({...A,[w.id]:x})),await g({action:"toggle",id:w.id,on:x},x?"\uB300\uC0AC \uD655\uC778\uC5D0 \uC368\uC694.":"\uB300\uC0AC \uD655\uC778\uC5D0 \uC4F0\uC9C0 \uC54A\uC544\uC694."),u(A=>Object.fromEntries(Object.entries(A).filter(([T])=>T!==w.id)))}}),e("span",{children:"\uB300\uC0AC \uD655\uC778\uC5D0 \uC4F0\uAE30"})]})]}),e(nt,{label:`${w.from}\uC758 \uBD80\uB974\uB294 \uB9D0 \uACE0\uCE58\uAE30`,onClick:()=>m(w.id)})]},w.id)})}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694."}),(i.blocked??[]).length>0&&e("details",{class:"mem-fold-inner",children:[e("summary",{children:["\uC9C0\uC6B4 \uBD80\uB974\uB294 \uB9D0 ",i.blocked.length,"\uAC1C (\uB2E4\uC2DC \uC800\uC808\uB85C \uB9CC\uB4E4\uC9C0 \uC54A\uC544\uC694)"]}),e("span",{class:"field-hint",children:"\uC9C0\uC6B4 \uB9D0\uC740 \uC800\uC7A5\uB41C \uB300\uC0AC\uC5D0 \uB2E4\uC2DC \uB098\uC640\uB3C4 \uC800\uC808\uB85C \uC62C\uB9AC\uC9C0 \uC54A\uC544\uC694. \uB418\uC0B4\uB9AC\uBA74 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB300\uC0AC\uC5D0 \uC788\uC73C\uBA74 \uB2E4\uC2DC \uC62C\uB77C\uC640\uC694."}),e("div",{class:"mem-rows",children:i.blocked.map(w=>e("div",{class:"mem-nrow",children:[e("span",{children:[e("b",{children:w.from})," \u2192 ",e("b",{children:w.to}),": ",w.term]}),e("button",{class:"btn small",onClick:()=>{g({action:"unblock",key:w.key},"\uB418\uC0B4\uB838\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC \uB54C \uB300\uC0AC\uC5D0 \uC788\uC73C\uBA74 \uB2E4\uC2DC \uC62C\uB77C\uC640\uC694.")},children:"\uB418\uC0B4\uB9AC\uAE30"})]},w.key))})]}),e("span",{class:"field-label",children:"\uBD80\uB974\uB294 \uB9D0 \uC9C1\uC811 \uB354\uD558\uAE30"}),e("form",{class:"mem-addr-form",onSubmit:async w=>{w.preventDefault(),await g({action:"add",entry:{...o}},"\uBD80\uB974\uB294 \uB9D0\uC744 \uB354\uD588\uC5B4\uC694.")&&r({from:"",to:"",term:"",note:""})},children:[e("input",{class:"input",list:"mem-addr-people",value:o.from,placeholder:"\uBD80\uB974\uB294 \uC0AC\uB78C","aria-label":"\uBD80\uB974\uB294 \uC0AC\uB78C",onInput:w=>r({...o,from:w.target.value})}),e("input",{class:"input",list:"mem-addr-people",value:o.to,placeholder:"\uBD88\uB9AC\uB294 \uC0AC\uB78C","aria-label":"\uBD88\uB9AC\uB294 \uC0AC\uB78C",onInput:w=>r({...o,to:w.target.value})}),e("input",{class:"input",value:o.term,placeholder:"\uBD80\uB974\uB294 \uB9D0 (\uC608: \uC0AC\uC11C\uB2D8)","aria-label":"\uBD80\uB974\uB294 \uB9D0",onInput:w=>r({...o,term:w.target.value})}),e("input",{class:"input",value:o.note,placeholder:"\uBA54\uBAA8 (\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694)","aria-label":"\uBA54\uBAA8",onInput:w=>r({...o,note:w.target.value})}),e("datalist",{id:"mem-addr-people",children:n.map(w=>e("option",{value:w},w))}),e("button",{class:"btn primary small",type:"submit",disabled:!o.from.trim()||!o.to.trim()||!o.term.trim(),children:[e(j,{name:"plus"}),"\uB354\uD558\uAE30"]})]})]}),i.learnFromEdits&&e(se,{title:"\uC9C1\uC811 \uACE0\uCE5C \uAC83\uC5D0\uC11C \uBC30\uC6B4 \uC81C\uC548",count:`${k.length}\uAC74`,open:k.length>0||(i.applied??[]).length>0,hint:"\uC7A5\uBA74\uC744 \uACE0\uCE60 \uB54C \uB300\uC0AC\uB97C \uB9D0\uD55C \uC0AC\uB78C\uC774\uB098 \uB4E4\uC740 \uC0AC\uB78C\uC744 \uC9C1\uC811 \uACE0\uCE58\uBA74 \uB9CC\uB4E4\uC5B4\uC838\uC694. \uC124\uC815\uC758 \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C '\uC81C\uC548 \uC790\uB3D9 \uC801\uC6A9'\uC744 \uCF30\uC73C\uBA74 \uBC14\uB85C \uC801\uC6A9\uD558\uACE0 \uC5EC\uAE30\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC788\uACE0, \uAED0\uC73C\uBA74 \uB204\uB974\uAE30 \uC804\uAE4C\uC9C0 \uC544\uBB34\uAC83\uB3C4 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694. \uB118\uC5B4\uAC00\uAC70\uB098 \uB418\uB3CC\uB9B0 \uC81C\uC548\uC740 \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uC544\uC694.",children:[(i.applied??[]).map(w=>e("div",{class:"mem-nrow","data-applied":w.id,children:[e("span",{children:["\uC800\uC808\uB85C \uC801\uC6A9\uD568: ",w.text," ",e("small",{class:"field-hint",children:w.kind==="alias"?"\uB2E4\uB978 \uC774\uB984":"\uBD80\uB974\uB294 \uB9D0"})]}),e("button",{class:"btn small",onClick:()=>{a(()=>E.post(O(s,`/address/applied/${encodeURIComponent(w.id)}/undo`)),"\uC800\uC808\uB85C \uC801\uC6A9\uD55C \uAC83\uC744 \uB418\uB3CC\uB838\uC5B4\uC694.",["names","store"])},children:"\uB418\uB3CC\uB9AC\uAE30"})]},w.id)),k.length?k.map(w=>e("div",{class:"mem-nrow","data-sid":w.id,children:[e("span",{children:w.kind==="alias"?`${kt(w.source??"","\uC740/\uB294")} ${w.target}\uC758 \uB2E4\uB978 \uC774\uB984\uC77C\uAE4C\uC694? (${w.count}\uACF3\uC5D0\uC11C \uC4F0\uC784)`:`${kt(w.term??"","\uC740/\uB294")} ${gn(w.to??"","\uC744/\uB97C")} \uBD80\uB974\uB294 \uB9D0\uC77C\uAE4C\uC694? (${gn(w.from??"","\uC774/\uAC00")} \uD55C \uB9D0)`}),e("span",{class:"btn-row",children:[e("button",{class:"btn small primary",onClick:()=>{a(()=>E.post(O(s,`/address/suggestion/${encodeURIComponent(w.id)}`),{action:"accept"}),"\uC81C\uC548\uC744 \uBC1B\uC544\uB4E4\uC600\uC5B4\uC694.",["names","store"])},children:w.kind==="alias"?"\uAC19\uC740 \uC0AC\uB78C\uC73C\uB85C \uB354\uD558\uAE30":"\uB354\uD558\uAE30"}),e("button",{class:"btn small",onClick:()=>{a(()=>E.post(O(s,`/address/suggestion/${encodeURIComponent(w.id)}`),{action:"ignore"}),"\uC774 \uC81C\uC548\uC740 \uB118\uC5B4\uAC14\uC5B4\uC694.",["names"])},children:"\uB118\uC5B4\uAC00\uAE30"})]})]},w.id)):e("span",{class:"field-hint",children:"\uC81C\uC548\uC774 \uC5C6\uC5B4\uC694."})]}),v&&e(oc,{entry:v,paired:!!f(v),known:n,onClose:()=>m(null)},v.id)]})}function oc({entry:t,paired:n,known:a,onClose:s}){let{act:i,chatId:o}=W(),[r,l]=_({from:t.from,to:t.to,term:t.term,note:typeof t.note=="string"?t.note:""}),m=r.from!==t.from||r.to!==t.to||r.term!==t.term||r.note!==(typeof t.note=="string"?t.note:""),c=(d,f)=>i(()=>E.post(O(o,"/address"),{id:t.id,...d}),f,["names"]),u=async()=>{await ae(n?"\uC6D0\uC5B4\uC640 \uBC88\uC5ED\uC744 \uB458 \uB2E4 \uC9C0\uC6B8\uAE4C\uC694?":"\uC774 \uBD80\uB974\uB294 \uB9D0\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{body:"\uC9C0\uC6B4 \uB9D0\uC740 \uC800\uC7A5\uB41C \uB300\uC0AC\uC5D0 \uB2E4\uC2DC \uB098\uC640\uB3C4 \uC800\uC808\uB85C \uC62C\uB9AC\uC9C0 \uC54A\uC544\uC694(\uC544\uB798 '\uC9C0\uC6B4 \uBD80\uB974\uB294 \uB9D0'\uC5D0\uC11C \uB418\uC0B4\uB9B4 \uC218 \uC788\uC5B4\uC694).",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await c({action:"delete"},"\uBD80\uB974\uB294 \uB9D0\uC744 \uC9C0\uC6E0\uC5B4\uC694.")&&s()};return e($e,{title:"\uBD80\uB974\uB294 \uB9D0 \uACE0\uCE58\uAE30",onClose:s,dirty:m,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{u()},children:[e(j,{name:"trash"}),n?"\uB458 \uB2E4 \uC9C0\uC6B0\uAE30":"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!r.from.trim()||!r.to.trim()||!r.term.trim(),onClick:async()=>await c({action:"edit",entry:{id:t.id,...r}},"\uBD80\uB974\uB294 \uB9D0\uC744 \uACE0\uCCE4\uC5B4\uC694.")&&s(),children:"\uC800\uC7A5"})]}),children:[e("span",{class:"field-hint",children:"\uC800\uC808\uB85C \uC62C\uB77C\uC628 \uD56D\uBAA9\uC740 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB300\uC0AC\uC5D0 \uB9DE\uAC8C \uB2E4\uC2DC \uC138\uACE0, \uACE0\uCE58\uBA74 \uC9C1\uC811 \uB354\uD55C \uAC83\uC774 \uB3FC\uC694."}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBD80\uB974\uB294 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-addr-people-edit",value:r.from,onInput:d=>l({...r,from:d.target.value})})]}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBD88\uB9AC\uB294 \uC0AC\uB78C"}),e("input",{class:"input",list:"mem-addr-people-edit",value:r.to,onInput:d=>l({...r,to:d.target.value})})]}),e("datalist",{id:"mem-addr-people-edit",children:a.map(d=>e("option",{value:d},d))}),e(K,{label:"\uBD80\uB974\uB294 \uB9D0",value:r.term,onValue:d=>l({...r,term:d})}),e(K,{label:"\uBA54\uBAA8",value:r.note,onValue:d=>l({...r,note:d}),placeholder:"\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694"}),n&&e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:async()=>await c({action:"split"},"\uC6D0\uC5B4\uC640 \uBC88\uC5ED\uC744 \uB530\uB85C \uBCF4\uC774\uAC8C \uD588\uC5B4\uC694.")&&s(),children:"\uC6D0\uC5B4\uC640 \uBC88\uC5ED \uB530\uB85C \uBCF4\uAE30"})})]})}function xi(t,n,a){let s=new Set([...t?.cast??n?.cast??[],...t?.personas??n?.personas??[]]);for(let i of a?.cards??[])s.add(i.name);for(let i of t?.facts??[])i.about&&s.add(i.about);return[...s].filter(Boolean)}var wi=[["scene","\uC7A5\uBA74"],["quote","\uB300\uC0AC"],["chapter","\uCC55\uD130"],["arc","\uD070 \uD750\uB984"],["fact","\uC0AC\uC2E4"],["thread","\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uACFC \uB2EB\uD78C \uAE30\uB85D"]],ic=new Set(["title","summary","text","why","time","place","weather","what","kept","detail","cause","need","about","who","toward","by","to","how","turns","keep","present"]),lc=new Set(["events","quotes","loose","recollections","later","learned","latest","closed","evidence","clues"]),Cs=200;function Ci({world:t}){let{store:n,threads:a,info:s,ko:i,jump:o}=W(),r=Pe(),[l,m]=_(""),[c,u]=_(""),[d,f]=_("all"),[p,g]=_("all"),v=tt(()=>xi(n,s,t),[n,s,t]),k=x=>{let A=i(x);return A?`${x} ${A}`:x},w=x=>{if(x==null)return"";if(Array.isArray(x))return x.map(w).filter(Boolean).join(" ");if(typeof x!="object")return k(String(x));let A=[];for(let[T,M]of Object.entries(x))M!=null&&(ic.has(T)?A.push(Array.isArray(M)?M.filter(P=>typeof P=="string").map(k).join(" "):typeof M=="string"?k(M):""):lc.has(T)&&A.push(w(M)));return A.filter(Boolean).join(" ").replace(/\s+/g," ")},D=tt(()=>{let x=c.toLocaleLowerCase();if(!x||!n)return[];let A=[["\uC7A5\uBA74","scene",n.scenes],["\uB300\uC0AC","quote",rc(n,i)],[b("\uCC55\uD130"),"chapter",n.chapters??[]],["\uD070 \uD750\uB984","arc",n.arcs??[]],["\uC0AC\uC2E4","fact",n.facts],["\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C","thread",a??[]]],T=[];for(let[M,P,B]of A)if(!(d!=="all"&&d!==P))for(let $ of B){let V=P==="quote"?String($.text??""):w($);if(p!=="all"&&![$.who,$.toward,$.about,...$.present??[],...$.people??[]].filter(Boolean).map(String).some(ee=>ee.includes(p))&&!V.includes(p))continue;let me=V.toLocaleLowerCase().indexOf(x);if(me<0)continue;let re=Math.max(0,me-45);T.push({label:M,kind:P,record:$,excerpt:`${re?"\u2026":""}${V.slice(re,me+x.length+110)}${V.length>me+x.length+110?"\u2026":""}`})}return T},[c,d,p,n,a,i]);if(!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let S=(x,A)=>{o(x==="scene"||x==="quote"?{tab:"scenes",scene:A.id}:x==="chapter"?{tab:"scenes",chapter:A.id}:x==="arc"?{tab:"scenes",arc:A.id}:x==="fact"?{tab:"facts",fact:A.id}:{tab:A.kind==="promise"?"promises":"ledger",thread:A.id})},y=(x,A)=>x==="thread"?A.status==="open"?St[A.kind]??"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C":"\uB2EB\uD78C \uAE30\uB85D":b(wi.find(([T])=>T===x)[1]);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uC7A5\uBA74, \uB300\uC0AC, \uCC55\uD130, \uD070 \uD750\uB984, \uC0AC\uC2E4, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uACFC \uB2EB\uD78C \uAE30\uB85D\uC5D0\uC11C \uC801\uC740 \uAE00\uC790\uB97C \uCC3E\uC544\uC694. \uC601\uC5B4\uB098 \uC911\uAD6D\uC5B4 \uAE30\uC5B5\uC740 \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC73C\uB85C\uB3C4 \uCC3E\uC544\uC694(\uBC88\uC5ED\uC774 \uC544\uC9C1 \uC5C6\uC73C\uBA74 \uC6D0\uBB38\uC73C\uB85C\uB9CC). \uACB0\uACFC\uB97C \uB204\uB974\uBA74 \uADF8 \uAE30\uB85D\uC73C\uB85C \uAC00\uC694.")}),e("form",{class:"mem-search",onSubmit:x=>{x.preventDefault(),u(l.trim())},children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uCC3E\uC744 \uB9D0"}),e("input",{class:"input",type:"search",value:l,placeholder:"\uC774\uB984, \uB300\uC0AC, \uC7A5\uC18C \uAC19\uC740 \uAC83",autocomplete:"off",enterkeyhint:"search",onInput:x=>m(x.target.value)})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn primary",type:"submit",disabled:!l.trim(),children:[e(j,{name:"search"}),"\uCC3E\uAE30"]}),e("button",{class:"btn",type:"button",disabled:!l&&!c,onClick:()=>{m(""),u("")},children:"\uC9C0\uC6B0\uAE30"})]}),e("div",{class:"mem-search-filters",children:[e(pe,{label:"\uC885\uB958",value:d,options:[["all","\uBAA8\uB4E0 \uC885\uB958"],...wi.map(([x,A])=>[x,b(A)])],onChange:f}),e(pe,{label:"\uC778\uBB3C",value:p,options:[["all","\uBAA8\uB4E0 \uC778\uBB3C"],...v.map(x=>[x,r(x)])],onChange:g})]})]}),e("p",{class:"field-hint",role:"status",children:c?`'${c}'${D.length?` \uCC3E\uC740 \uAC83 ${D.length.toLocaleString("ko-KR")}\uAC1C${D.length>Cs?` (\uC55E\uC758 ${Cs}\uAC1C\uB9CC \uBCF4\uC5EC\uC694. \uC885\uB958\uB098 \uC778\uBB3C\uB85C \uC881\uD600 \uBCF4\uC138\uC694)`:""}`:""}`:"\uCC3E\uC744 \uB9D0\uC744 \uC801\uACE0 '\uCC3E\uAE30'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."}),c&&!D.length&&e(at,{title:"\uB9DE\uB294 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694.",children:"\uB744\uC5B4\uC4F0\uAE30\uB97C \uBC14\uAFB8\uAC70\uB098 \uB354 \uC9E7\uC740 \uB9D0\uB85C \uCC3E\uC544\uBCF4\uC138\uC694."}),D.length>0&&e("div",{class:"mem-list",children:D.slice(0,Cs).map(({kind:x,record:A,excerpt:T},M)=>e("button",{class:"mem-card mem-hit",onClick:()=>S(x,A),children:[e("span",{class:"mem-hit-head",children:[e(ne,{tone:x==="thread"&&A.status!=="open"?void 0:x==="thread"?"warn":void 0,children:y(x,A)}),e("b",{class:"mem-title",children:r(String(A.title||A.about||A.id))})]}),e("span",{class:"mem-hit-text",children:T})]},`${x}:${A.id}:${M}`))})]})}function rc(t,n){let a=[];for(let s of t.scenes)for(let i of[...(s.events??[]).flatMap(o=>o.quotes??[]),...s.loose??[]]){let o=Nt(i),r=i.translation?null:n(i.text);a.push({id:s.id,title:`${s.id} ${o.who}`,text:r?`${o.text} (${r})`:o.text,people:[i.by,i.to].filter(l=>!!l)})}return a}function Lt(t){return e("span",{class:`selbox${t.on?" on":""}`,"aria-hidden":"true"})}var wa=t=>(t??[]).join(`
`),zt=(t,n)=>n?{id:n,title:t?.sceneTitles?.[n]??""}:null;function Mi({children:t}){let{jump:n}=W();return e("div",{class:"mem-note",role:"status",children:[e("span",{children:t}),e("button",{class:"btn small",onClick:()=>n({tab:"settings"}),children:"\uC124\uC815\uC758 \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C \uCF1C\uAE30"})]})}var cc={about:"\uB300\uD558\uB294 \uBC95",heart:"\uC18D\uB9C8\uC74C\uACFC \uB2E4\uC9D0"},_i={ko:"\uD55C\uAD6D\uC5B4",en:"\uC601\uC5B4",zh:"\uC911\uAD6D\uC5B4"};function Ti({world:t}){let{info:n,act:a,chatId:s}=W(),i=Pe(),[o,r]=_(null);if(!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});if(!t.notebook)return e(Mi,{children:b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC778\uBB3C\uC758 \uC218\uCCA9\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694.")});let l=Object.entries(t.notes??{}),m=l.flatMap(([,g])=>g),c=o?m.find(g=>g.id===o)??null:null,u=n?.notebookJob??{state:"idle"},d=["repeat","copied","noEvidence","notAllowed","tooMany"].reduce((g,v)=>g+(u.stats?.[v]??0),0),f=(g,v)=>{a(()=>E.post(O(s,"/notebook/rebuild"),g),v,["info"])},p=t.notebookLanguage||"write";return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC778\uBB3C\uB9C8\uB2E4 \uB9C8\uC74C\uC5D0 \uB2F4\uC544 \uB454 \uAC83\uC744 \uADF8 \uC778\uBB3C \uC2DC\uC810\uC758 \uC9E7\uC740 \uBA54\uBAA8\uB85C \uC801\uC5B4 \uB46C\uC694. \uB9D0\uD22C\uB294 \uD749\uB0B4 \uB0B4\uC9C0 \uC54A\uACE0, \uB2F5\uC7A5\uC744 \uC4F0\uB294 \uBAA8\uB378\uC774 \uCE90\uB9AD\uD130\uC758 \uB9D0\uD22C\uB85C \uD480\uC5B4\uB0B4\uC694. '\uB300\uD558\uB294 \uBC95'\uC740 \uADF8 \uC778\uBB3C\uC774 \uC0C1\uB300\uB97C \uC5B4\uB5BB\uAC8C \uBCF4\uACE0 \uC5B4\uB5BB\uAC8C \uB300\uD558\uAE30\uB85C \uD588\uB294\uC9C0, '\uC18D\uB9C8\uC74C\uACFC \uB2E4\uC9D0'\uC740 \uB9C8\uC74C\uC5D0 \uAC78\uB9AC\uB294 \uAC83\uACFC \uD558\uAE30\uB85C \uC815\uD55C \uAC83\uC774\uC5D0\uC694. \uC0C1\uB300\uAC00 \uC5B4\uB5A4 \uC0AC\uB78C\uC778\uC9C0 \uAC19\uC740 \uC0AC\uC2E4\uC740 \uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC774 \uB9E1\uC544\uC694. \u22EE \uB97C \uB204\uB974\uBA74 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694.")}),e(se,{title:"\uC218\uCCA9 \uC5B8\uC5B4",open:!1,hint:b("\uBA54\uBAA8\uB294 \uB9D0\uD22C \uC5C6\uB294 \uBA54\uBAA8\uCCB4\uB77C \uC5B4\uB290 \uC5B8\uC5B4\uB85C \uC801\uC5B4\uB3C4 \uB3FC\uC694. \uAE30\uC5B5\uC744 \uC601\uC5B4\uB85C \uC815\uB9AC\uD558\uB294 \uBC29\uC740 \uC601\uC5B4\uB85C \uB450\uBA74 \uB2F5\uC7A5\uC5D0 \uB123\uC744 \uB54C \uBC88\uC5ED\uC774 \uD544\uC694 \uC5C6\uACE0, \uC5EC\uAE30\uC5D0\uB294 \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC774 \uAC19\uC774 \uBCF4\uC5EC\uC694."),children:e(pe,{label:"\uC0C8 \uBA54\uBAA8\uB97C \uC801\uC744 \uC5B8\uC5B4",value:p,options:[["write",`\uAE30\uC5B5 \uC815\uB9AC \uC5B8\uC5B4\uB97C \uB530\uB77C\uAC00\uC694${_i[t.notebookWriteLanguage??""]?` (\uC9C0\uAE08\uC740 ${_i[t.notebookWriteLanguage]})`:""}`],["character","\uC778\uBB3C\uC774 \uB9D0\uD558\uB294 \uC5B8\uC5B4 (\uD55C\uAD6D\uC5B4\uB97C \uAC19\uC774 \uC801\uB294 \uC778\uBB3C\uC740 \uD55C\uAD6D\uC5B4)"],["ko","\uD55C\uAD6D\uC5B4"],["en","\uC601\uC5B4"],["zh","\uC911\uAD6D\uC5B4 (\uAC04\uCCB4)"]],onChange:g=>{a(()=>E.post(O(s,"/notebook/language"),{language:g}),"\uC218\uCCA9 \uC5B8\uC5B4\uB97C \uBC14\uAFE8\uC5B4\uC694. \uC0C8\uB85C \uC801\uB294 \uBA54\uBAA8\uBD80\uD130 \uADF8 \uC5B8\uC5B4\uB85C \uC801\uC5B4\uC694.",["world"])},hint:"\uBC14\uAFB8\uBA74 \uC0C8\uB85C \uC801\uB294 \uBA54\uBAA8\uBD80\uD130 \uADF8 \uC5B8\uC5B4\uB85C \uC801\uC5B4\uC694. \uC9C0\uAE08 \uBA54\uBAA8\uAE4C\uC9C0 \uBC14\uAFB8\uB824\uBA74 \uC544\uB798 '\uBAA8\uB4E0 \uC7A5\uBA74 \uB2E4\uC2DC \uBC1B\uAE30'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."})}),e(se,{title:"\uC218\uCCA9\uB9CC \uB2E4\uC2DC \uBC1B\uAE30",open:u.state==="running"||u.state==="error",hint:b("\uC774\uBBF8 \uC815\uB9AC\uB41C \uC7A5\uBA74\uC758 \uC6D0\uBB38\uC744 \uB2E4\uC2DC \uC77D\uACE0 \uC778\uBB3C\uC758 \uC218\uCCA9\uB9CC \uC801\uC5B4\uC694. \uC7A5\uBA74 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC774\uACE0, \uBA87 \uC7A5\uBA74\uC529 \uBB36\uC5B4 \uB4A4\uC5D0\uC11C \uCC98\uB9AC\uD574\uC11C \uADF8\uB3D9\uC548 \uCC44\uD305\uC744 \uACC4\uC18D\uD560 \uC218 \uC788\uC5B4\uC694."),children:[u.state==="running"&&e("p",{class:"mem-note",role:"status",children:["\uC218\uCCA9\uC744 \uBC1B\uB294 \uC911\uC774\uC5D0\uC694",u.stage?`: ${u.stage}`:"",b(". \uCC44\uD305\uC740 \uADF8\uB300\uB85C \uACC4\uC18D\uD574\uB3C4 \uB3FC\uC694.")]}),u.state==="done"&&e("span",{class:"field-hint",children:["\uC9C0\uB09C\uBC88\uC5D0\uB294 \uC7A5\uBA74 ",u.done??0,"\uAC1C\uB97C \uC77D\uACE0 \uBA54\uBAA8 ",u.kept??0,"\uAC1C\uB97C \uC801\uC5C8\uC5B4\uC694",d?`(\uACB9\uCE58\uAC70\uB098 \uADFC\uAC70\uAC00 \uC5C6\uB294 ${d}\uAC1C\uB294 \uBE90\uC5B4\uC694)`:"",".",u.total===0?" \uB2E4\uC2DC \uBC1B\uC744 \uC7A5\uBA74\uC774 \uC5C6\uC5C8\uC5B4\uC694.":""]}),u.state==="stopped"&&e("span",{class:"field-hint",children:["\uBA48\uCDC4\uC5B4\uC694. \uC7A5\uBA74 ",u.done??0,"/",u.total??0,"\uAC1C\uAE4C\uC9C0 \uC77D\uACE0 \uBA54\uBAA8 ",u.kept??0,"\uAC1C\uB97C \uC801\uC5C8\uC5B4\uC694. \uB098\uBA38\uC9C0 \uC7A5\uBA74\uC758 \uBA54\uBAA8\uB294 \uADF8\uB300\uB85C\uC608\uC694."]}),u.state==="error"&&e("p",{class:"mem-note warn",role:"alert",children:["\uC218\uCCA9 \uBC1B\uAE30\uAC00 \uBA48\uCDC4\uC5B4\uC694. ",u.error??"",u.done?` (\uC7A5\uBA74 ${u.done}/${u.total??0}\uAC1C\uAE4C\uC9C0 \uC800\uC7A5\uD588\uC5B4\uC694)`:""]}),u.state==="running"?e("div",{class:"btn-row",children:e("button",{class:"btn small",onClick:()=>f({stop:!0},"\uC218\uCCA9 \uBC1B\uAE30\uB97C \uBA48\uCD94\uB294 \uC911\uC774\uC5D0\uC694."),children:[e(j,{name:"stop"}),"\uBA48\uCD94\uAE30"]})}):e(z,{children:[e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>f({all:!1},b("\uC218\uCCA9 \uBC1B\uAE30\uB97C \uC2DC\uC791\uD588\uC5B4\uC694. \uCC44\uD305\uC740 \uACC4\uC18D\uD574\uB3C4 \uB3FC\uC694.")),children:"\uBE48 \uC7A5\uBA74\uACFC \uC0C1\uD669 \uC5C6\uB294 \uBA54\uBAA8\uB9CC \uBC1B\uAE30"}),e("button",{class:"btn small",onClick:async()=>{await ae("\uBAA8\uB4E0 \uC7A5\uBA74\uC758 \uC218\uCCA9\uC744 \uB2E4\uC2DC \uBC1B\uC744\uAE4C\uC694?",{body:"\uC9C0\uAE08 \uBA54\uBAA8\uB97C \uC7A5\uBA74\uC5D0\uC11C \uC0C8\uB85C \uC801\uC740 \uAC83\uC73C\uB85C \uBC14\uAFD4\uC694. \uC911\uC694 \uD45C\uC2DC, \uC9C1\uC811 \uACE0\uCE5C \uBA54\uBAA8, \uC9C0\uC6B4 \uBA54\uBAA8\uB294 \uADF8\uB300\uB85C \uC9C0\uCF1C\uC838\uC694. \uC815\uB9AC \uBAA8\uB378\uC744 \uC368\uC694.",ok:"\uB2E4\uC2DC \uBC1B\uAE30"})&&f({all:!0},b("\uC218\uCCA9 \uBC1B\uAE30\uB97C \uC2DC\uC791\uD588\uC5B4\uC694. \uCC44\uD305\uC740 \uACC4\uC18D\uD574\uB3C4 \uB3FC\uC694."))},children:"\uBAA8\uB4E0 \uC7A5\uBA74 \uB2E4\uC2DC \uBC1B\uAE30"})]}),e("span",{class:"field-hint",children:"'\uBE48 \uC7A5\uBA74\uACFC \uC0C1\uD669 \uC5C6\uB294 \uBA54\uBAA8\uB9CC \uBC1B\uAE30'\uB294 \uBA54\uBAA8\uAC00 \uC5C6\uB294 \uC7A5\uBA74\uACFC, \uC0C1\uD669 \uC904\uC774 \uC0DD\uAE30\uAE30 \uC804\uC5D0 \uC801\uD78C \uBA54\uBAA8\uAC00 \uC788\uB294 \uC7A5\uBA74\uB9CC \uC77D\uC5B4\uC694."})]})]}),e("p",{class:"field-hint",children:b("\uBA54\uBAA8\uB9C8\uB2E4 \uC0C1\uD669(\uADF8\uB54C \uBB34\uC2A8 \uC77C\uC774 \uC788\uC5C8\uB294\uC9C0)\uC774 \uAC19\uC774 \uC801\uD600 \uB2F5\uC7A5\uC5D0\uB3C4 \uAC19\uC774 \uB4E4\uC5B4\uAC00\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uB294 \uC778\uBB3C\uC758 \uAC83\uB9CC \uB4E4\uC5B4\uAC00\uC694. \uC778\uBB3C\uB9C8\uB2E4 \uD575\uC2EC \uC14B(\uC911\uC694 \uD45C\uC2DC \uBA3C\uC800, \uADF8\uB2E4\uC74C \uCD5C\uADFC \uAC83)\uC740 \uB298 \uB4E4\uC5B4\uAC00\uACE0, \uC9C0\uAE08 \uB300\uD654\uC640 \uB73B\uC774 \uAC00\uAE4C\uC6B4 \uAC83 \uC14B\uAE4C\uC9C0 \uB354 \uB4E4\uC5B4\uAC00\uC694(\uC784\uBCA0\uB529\uC774 \uC5C6\uC73C\uBA74 \uB0B1\uB9D0\uB85C \uCC3E\uC544\uC694). \uB2E4\uB978 \uC778\uBB3C\uC740 \uC774 \uC218\uCCA9\uC744 \uBAA8\uB974\uB294 \uAC83\uC73C\uB85C \uB2E4\uB904\uC694. \uB0B4 \uCE90\uB9AD\uD130(\uD398\uB974\uC18C\uB098)\uC758 \uC218\uCCA9\uC740 \uB9CC\uB4E4\uC9C0 \uC54A\uC544\uC694.")}),l.length?l.map(([g,v])=>e(se,{title:`${i(g)}\uC758 \uC218\uCCA9`,count:v.some(k=>k.star)?`${v.length}\uAC1C, \uC911\uC694 ${v.filter(k=>k.star).length}`:v.length,open:l.length===1,children:e("div",{class:"mem-rows",children:v.map(k=>e("div",{class:"mem-sub-card mem-nbnote","data-note":k.id,children:[e("div",{class:"mem-nbnote-main",children:[e("span",{class:"mem-tags",children:[e(ne,{tone:k.kind==="heart"?"ink":void 0,children:cc[k.kind??""]??k.kind}),k.star&&e(ne,{tone:"ok",children:"\uC911\uC694"}),typeof k.about=="string"&&k.about&&e(ne,{children:[i(k.about),"\uC5D0 \uB300\uD574"]}),k.edited&&e(ne,{children:"\uC9C1\uC811 \uACE0\uCE68"})]}),k.when&&e("span",{class:"field-hint",children:i(k.when)}),e("span",{class:"mem-nbnote-text",children:k.text}),e(Qe,{text:k.text}),k.sceneId&&e(Ge,{scene:zt(t,k.sceneId)})]}),e(nt,{label:`${g}\uC758 \uBA54\uBAA8 \uACE0\uCE58\uAE30`,onClick:()=>r(k.id)})]},k.id))})},g)):e(at,{title:"\uC544\uC9C1 \uC218\uCCA9\uC774 \uC5C6\uC5B4\uC694.",children:"\uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694. \uC774\uBBF8 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC740 \uC704\uC758 '\uC218\uCCA9\uB9CC \uB2E4\uC2DC \uBC1B\uAE30'\uB85C \uBC1B\uC744 \uC218 \uC788\uC5B4\uC694."}),c&&e(dc,{note:c,onClose:()=>r(null)},c.id)]})}function dc({note:t,onClose:n}){let{act:a,chatId:s,ko:i}=W(),[o,r]=_(t.text),[l,m]=_(t.when??""),[c,u]=_({}),d=o!==t.text||l!==(t.when??"")||Object.keys(c).length>0,f=(v,k)=>a(()=>E.post(O(s,"/notebook"),{id:t.id,...v}),k,["world"]),p=async()=>{await a(async()=>E.post(O(s,"/notebook"),{action:"edit",id:t.id,...await da(s,i,c,{text:o,when:l})}),"\uBA54\uBAA8\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.",["world"])&&n()},g=async()=>{await ae("\uC774 \uBA54\uBAA8\uB97C \uC9C0\uC6B8\uAE4C\uC694?",{body:"\uC9C0\uC6B4 \uBA54\uBAA8\uB294 \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uB3C4 \uB2E4\uC2DC \uC801\uC9C0 \uC54A\uC544\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await f({action:"delete"},"\uBA54\uBAA8\uB97C \uC9C0\uC6E0\uC5B4\uC694.")&&n()};return e($e,{title:e(z,{children:["\uBA54\uBAA8 \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.who})]}),onClose:n,dirty:d,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{g()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!o.trim(),onClick:()=>{p()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:e("button",{class:`chip${t.star?" on":""}`,"aria-pressed":!!t.star,onClick:()=>{f({action:t.star?"unstar":"star"},t.star?"\uC911\uC694 \uD45C\uC2DC\uB97C \uBE90\uC5B4\uC694.":"\uC911\uC694\uB85C \uD45C\uC2DC\uD588\uC5B4\uC694. \uC774 \uC778\uBB3C\uC774 \uC7A5\uBA74\uC5D0 \uC788\uC73C\uBA74 \uB298 \uBA3C\uC800 \uB4E4\uC5B4\uAC00\uC694.")},children:[e(j,{name:"pin"}),"\uC911\uC694"]})}),e(K,{label:"\uC0C1\uD669",value:l,onValue:m,placeholder:"\uADF8\uB54C \uBB34\uC2A8 \uC77C\uC774 \uC788\uC5C8\uB294\uC9C0",hint:"\uBE44\uC5B4 \uC788\uC73C\uBA74 '\uC218\uCCA9\uB9CC \uB2E4\uC2DC \uBC1B\uAE30'\uB85C \uCC44\uC6CC\uC838\uC694."}),e(fn,{src:t.when,fixes:c,onFixes:u}),e(K,{label:"\uBA54\uBAA8",value:o,onValue:r,long:!0,rows:4,hint:"\uACE0\uCE5C \uBA54\uBAA8\uB294 \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uB3C4 \uADF8\uB300\uB85C \uC9C0\uCF1C\uC838\uC694."}),e(fn,{src:t.text,fixes:c,onFixes:u})]})}function Ei({world:t}){let{convo:n,lean:a}=W(),[s,i]=_(null);if(!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let o=t.trackers??null,r=!t.characterState&&!t.places&&!t.keepsakes&&!o,l=t.cards??[],m=t.placeList??[],c=t.keepList??[],u=s?.kind==="state"?l.find(p=>p.name===s.name)??null:null,d=s?.kind==="place"?m.find(p=>p.id===s.id)??null:null,f=s?.kind==="keep"?c.find(p=>p.id===s.id)??null:null;return e(z,{children:[e("p",{class:"field-hint mem-lead",children:a?"\uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC740 \uBAA8\uB378 \uD638\uCD9C\uC5D0\uC11C \uAC19\uC774 \uC77D\uC5B4 \uB454 \uC7A5\uC18C\uC758 \uBAA8\uC2B5\uC774\uC5D0\uC694. \uCF20 \uB4A4\uC5D0 \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC9C0\uACE0, \uC6D0\uBB38\uC5D0 \uBCF4\uC778 \uAC83\uB9CC \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uC7A0\uACA8\uC11C \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694.":n?"\uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC740 \uBAA8\uB378 \uD638\uCD9C\uC5D0\uC11C \uAC19\uC774 \uC77D\uC5B4 \uB454 \uC18C\uC911\uD55C \uBB3C\uAC74\uACFC, \uB0A0\uC9DC\uB97C \uC138\uB294 \uD2B8\uB798\uCEE4\uC608\uC694. \uCF20 \uB4A4\uC5D0 \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC9C0\uACE0, \uC6D0\uBB38\uC5D0 \uBCF4\uC778 \uAC83\uB9CC \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uC7A0\uACA8\uC11C \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694. \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC\uC640 \uC7A5\uC18C \uAE30\uC5B5\uC740 \uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uC4F0\uC9C0 \uC54A\uC544\uC694.":"\uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C \uAC19\uC740 \uBAA8\uB378 \uD638\uCD9C\uC5D0\uC11C \uAC19\uC774 \uC77D\uC5B4 \uB454 \uC778\uBB3C\uC758 \uD604\uC7AC \uC0C1\uD0DC, \uC7A5\uC18C\uC758 \uBAA8\uC2B5, \uC18C\uC911\uD55C \uBB3C\uAC74\uC774\uC5D0\uC694. \uCF20 \uB4A4\uC5D0 \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC9C0\uACE0, \uC6D0\uBB38\uC5D0 \uBCF4\uC778 \uAC83\uB9CC \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC740 \uC7A0\uACA8\uC11C \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694."}),r&&e(Mi,{children:a?b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC7A5\uC18C \uAE30\uC5B5\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694."):n?b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC18C\uC911\uD55C \uBB3C\uAC74, \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4\uAC00 \uBAA8\uB450 \uAEBC\uC838 \uC788\uC5B4\uC694."):b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC, \uC7A5\uC18C \uAE30\uC5B5, \uC18C\uC911\uD55C \uBB3C\uAC74, \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4\uAC00 \uBAA8\uB450 \uAEBC\uC838 \uC788\uC5B4\uC694.")}),t.characterState&&e(mc,{world:t,cards:l,onEdit:p=>i({kind:"state",name:p})}),t.places&&e(gc,{world:t,places:m,onEdit:p=>i({kind:"place",id:p})}),t.keepsakes&&e(hc,{world:t,keeps:c,onEdit:p=>i({kind:"keep",id:p})}),o&&e(yc,{world:t,trackers:o,onEdit:p=>i({kind:"tracker",id:p})}),u&&e(pc,{card:u,onClose:()=>i(null)},u.name),d&&e(bc,{place:d,others:m.filter(p=>p.id!==d.id),onClose:()=>i(null)},d.id),f&&e(vc,{keep:f,others:c.filter(p=>p.id!==f.id),onClose:()=>i(null)},f.id),s?.kind==="tracker"&&o&&e(Cc,{item:s.id?o.items.find(p=>p.id===s.id)??null:null,people:o.people??[],onClose:()=>i(null)},s.id??"new")]})}function _s({label:t,placeholder:n,extra:a,onAdd:s}){let[i,o]=_(""),[r,l]=_("");return e("form",{class:"inline-add mem-add",onSubmit:async m=>{m.preventDefault(),i.trim()&&await s(i.trim(),r.trim())&&(o(""),l(""))},children:[e("input",{class:"input",value:i,placeholder:n,"aria-label":t,onInput:m=>o(m.target.value)}),a&&e("input",{class:"input",value:r,placeholder:a.placeholder,"aria-label":a.placeholder,onInput:m=>l(m.target.value)}),e("button",{class:"btn small primary",type:"submit",disabled:!i.trim(),children:[e(j,{name:"plus"}),"\uB354\uD558\uAE30"]})]})}function bt({label:t,value:n,locked:a}){let s=Pe(),i=(Array.isArray(n)?n:n?[n]:[]).filter(Boolean);return i.length?e("div",{children:[e("dt",{children:t}),e("dd",{children:[i.map(o=>s(o)).join(", "),a&&e("small",{class:"field-hint mem-locked",children:"\uC9C1\uC811 \uACE0\uCE68"})]})]}):null}var xa=[["location","\uC788\uB294 \uACF3","text"],["outfit","\uC637\uCC28\uB9BC","text"],["injuries","\uB2E4\uCE5C \uACF3","list"],["carrying","\uAC00\uC9C4 \uAC83","list"],["mood","\uAE30\uBD84","text"],["other","\uADF8 \uBC16","text"]];function mc({world:t,cards:n,onEdit:a}){let{act:s,chatId:i}=W(),o=Pe();return e(se,{title:"\uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC",count:`${n.length}\uBA85`,hint:b("\uC7A5\uBA74\uC5D0\uC11C \uC0C1\uD0DC\uAC00 \uBC14\uB010 \uC778\uBB3C\uB9CC \uC774\uC5B4\uC11C \uAE30\uB85D\uD574\uC694(\uB098\uC740 \uACF3, \uB0B4\uB824\uB193\uC740 \uBB3C\uAC74\uC740 \uBE60\uC838\uC694). \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC758 \uC0C1\uD0DC\uB9CC \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."),children:[n.length?e("div",{class:"mem-rows",children:n.map(r=>e("div",{class:"mem-sub-card mem-wcard","data-card":r.name,children:[e("div",{class:"mem-wcard-main",children:[e("b",{class:"mem-title",children:o(r.name)}),e("dl",{class:"mem-rows mem-person-rows",children:xa.map(([l,m])=>e(bt,{label:m,value:r[l],locked:r.sources?.[l]==="user"},l))}),r.asOf?.scene?e(Ge,{scene:zt(t,r.asOf.scene),label:"\uAE30\uC900 \uC7A5\uBA74"}):e("span",{class:"field-hint",children:"\uC800\uC808\uB85C \uC801\uD78C \uAC83\uC774 \uC5C6\uC5B4\uC694(\uC9C1\uC811 \uC801\uC740 \uCE74\uB4DC)."}),(r.asOf?.scene||(r.evidence??[]).length>0)&&e("span",{class:"field-hint",children:[r.asOf?.scene?b`${r.asOf.number??""}번 메시지까지`:"",(r.evidence??[]).length>0?` \uADFC\uAC70 ${r.evidence.map(l=>`#${l.number}.${l.sentence}`).join(" ")}`:""]})]}),e(nt,{label:`${r.name} \uC0C1\uD0DC \uACE0\uCE58\uAE30`,onClick:()=>a(r.name)})]},r.name))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694."}),e("span",{class:"field-label",children:"\uC778\uBB3C \uCE74\uB4DC \uC9C1\uC811 \uB354\uD558\uAE30"}),e(_s,{label:"\uC778\uBB3C \uC774\uB984",placeholder:"\uC778\uBB3C \uC774\uB984",onAdd:r=>s(()=>E.post(O(i,"/state"),{action:"add",name:r}),"\uC778\uBB3C \uCE74\uB4DC\uB97C \uB354\uD588\uC5B4\uC694.",["world"])})]})}function Ss({onUnlock:t}){return e("span",{class:"mem-unlock",children:[e("small",{class:"field-hint",children:"\uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC774\uC5D0\uC694."}),e("button",{class:"btn small",onClick:t,children:"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB9AC\uAE30"})]})}function pc({card:t,onClose:n}){let{act:a,chatId:s}=W(),i=Object.fromEntries(xa.map(([d,,f])=>[d,f==="list"?wa(t[d]):String(t[d]??"")])),[o,r]=_(i),l=xa.filter(([d])=>o[d]!==i[d]),m=d=>E.post(O(s,"/state"),{name:t.name,...d}),c=async()=>{await a(async()=>{for(let[f]of l)await m({action:"set",field:f,value:o[f]})},"\uACE0\uCE5C \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uC774 \uD56D\uBAA9\uC740 \uC800\uC808\uB85C \uC801\uB294 \uAE30\uB85D\uC774 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC544\uC694.",["world"])&&n()},u=async()=>{await ae(`${t.name} \uCE74\uB4DC\uC758 \uC9C1\uC811 \uACE0\uCE68\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC9C1\uC811 \uACE0\uCE5C \uD56D\uBAA9\uC774 \uBAA8\uB450 \uD480\uB9AC\uACE0, \uC7A5\uBA74\uC5D0\uC11C \uC800\uC808\uB85C \uC801\uC740 \uAC83\uB9CC \uB0A8\uC544\uC694. \uC9C1\uC811 \uB354\uD55C \uCE74\uB4DC\uB294 \uC0AC\uB77C\uC838\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await a(()=>m({action:"reset"}),"\uCE74\uB4DC\uC758 \uC9C1\uC811 \uACE0\uCE68\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["world"])&&n()};return e($e,{title:e(z,{children:["\uC0C1\uD0DC \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.name})]}),onClose:n,dirty:l.length>0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{u()},children:[e(j,{name:"trash"}),"\uC9C1\uC811 \uACE0\uCE68 \uBAA8\uB450 \uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!l.length,onClick:()=>{c()},children:"\uC800\uC7A5"})]}),children:xa.map(([d,f,p])=>e("div",{class:"mem-wfield",children:[e(K,{label:f,value:o[d]??"",onValue:g=>r({...o,[d]:g}),long:p==="list",rows:2,placeholder:p==="list"?"\uD55C \uC904\uC5D0 \uD558\uB098\uC529":"\uC5C6\uC74C"}),e(Qe,{text:p==="list"?null:t[d]}),t.sources?.[d]==="user"&&e(Ss,{onUnlock:()=>{a(()=>m({action:"unlock",field:d}),"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]).then(g=>g&&n())}})]},d))})}var uc={spot:"\uADF8 \uC548\uC758 \uC790\uB9AC",same:"\uC774\uB984\uB9CC \uB2E4\uB978 \uAC19\uC740 \uACF3",pass:"\uC5EC\uB7EC \uACF3\uC744 \uC9C0\uB098\uAC04 \uC774\uB984 \xB7 \uD655\uC778\uD574 \uBD10\uC694",room:"\uC548\uC758 \uB2E4\uB978 \uBC29\uC77C \uC218\uB3C4 \xB7 \uD655\uC778\uD574 \uBD10\uC694",ai:"AI\uAC00 \uAC19\uC740 \uACF3\uC73C\uB85C \uBD04"},Si=new Map;function fc({count:t}){let{act:n,chatId:a,busy:s,log:i}=W(),[o,r]=_(()=>Si.get(a)??{found:null,keep:[],picked:[],merged:null}),l=S=>{Si.set(a,S),r(S)},{found:m,keep:c,picked:u,merged:d}=o,f=async S=>{if(S==="ai"&&!await ae("AI\uB85C \uAC19\uC740 \uACF3\uC744 \uCC3E\uC744\uAE4C\uC694?",{body:`\uC774 \uBC29\uC758 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694 (\uC7A5\uC18C ${t}\uACF3). \uCC3E\uAE30\uB9CC \uD558\uACE0, \uD569\uCE58\uB294 \uAC83\uC740 \uACE0\uB978 \uB4A4\uC5D0 \uD574\uC694.`,ok:"\uCC3E\uAE30"}))return;let y={data:null},x=await n(async()=>{y.data=await E.post(ie(a,"/places/groups"),{by:S})},void 0,[]),A=y.data;!x||!A||l({found:A,keep:A.groups.map(T=>T.into),picked:A.groups.map(T=>T.members.filter(M=>M.id!==T.into&&!M.unsure).map(M=>M.id)),merged:null})},p=m?m.groups.map((S,y)=>({into:c[y],from:S.members.map(x=>x.id).filter(x=>x!==c[y]&&u[y]?.includes(x))})).filter(S=>S.from.length>0):[],g=p.reduce((S,y)=>S+y.from.length,0),v=(S,y)=>l({...o,picked:u.map((x,A)=>A!==S?x:x.includes(y)?x.filter(T=>T!==y):[...x,y])}),k=(S,y)=>l({...o,keep:c.map((x,A)=>A===S?y:x),picked:u.map((x,A)=>A!==S?x:[...x.filter(T=>T!==y),...c[S]&&c[S]!==y?[c[S]]:[]])}),w=async()=>{if(!g||!await ae(`\uC7A5\uC18C ${g}\uACF3\uC744 ${p.length}\uACF3\uC5D0 \uD569\uCE60\uAE4C\uC694?`,{body:"\uD569\uCCD0\uC9C0\uB294 \uC7A5\uC18C\uC758 \uC774\uB984\uC740 \uB0A8\uB294 \uC7A5\uC18C\uC758 '\uB2E4\uB978 \uC774\uB984'\uC774 \uB418\uACE0, \uADF8 \uC774\uB984\uC73C\uB85C \uC801\uD78C \uC7A5\uBA74\uB3C4 \uB0A8\uB294 \uC7A5\uC18C\uB85C \uBAA8\uC5EC\uC694. \uB2E4\uB978 \uC774\uB984\uC5D0\uC11C \uC9C0\uC6B0\uBA74 \uB2E4\uC2DC \uB5A8\uC5B4\uC838\uC694.",ok:"\uD569\uCE58\uAE30"}))return;let S={data:null};if(!await n(async()=>{S.data=await E.post(ie(a,"/places/merge"),{groups:p})},"\uC7A5\uC18C\uB97C \uD569\uCCE4\uC5B4\uC694.",["world"]))return;let x=S.data?.merged??null;l({found:null,keep:[],picked:[],merged:x}),x&&i(`\uC7A5\uC18C ${x.from}\uACF3\uC744 ${x.to}\uACF3\uC73C\uB85C \uD569\uCE68`)},D=async()=>{let S=await n(()=>E.post(ie(a,"/places/undo")),"\uD569\uCE58\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]);l({...o,merged:null}),S&&d&&i(`\uC7A5\uC18C \uD569\uCE58\uAE30\uB97C \uB418\uB3CC\uB9BC (${d.to}\uACF3 \u2192 ${d.from}\uACF3)`)};return e("div",{class:"mem-same",children:[e("span",{class:"field-label",children:"\uAC19\uC740 \uACF3 \uCC3E\uAE30"}),e("span",{class:"field-hint",children:"\uC774\uB984\uC774 \uB2EC\uB77C \uC5EC\uB7EC \uC7A5\uC73C\uB85C \uB098\uB25C \uAC19\uC740 \uACF3\uC744 \uCC3E\uC544\uC694. \uCC3E\uAE30\uB9CC \uD558\uACE0, \uACE0\uB978 \uAC83\uB9CC \uD569\uCCD0\uC694."}),e("div",{class:"mem-fill-pair",children:[e("button",{class:"btn small",disabled:s||t<2,onClick:()=>{f("rules")},children:[e(j,{name:"wand"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"\uADDC\uCE59\uC73C\uB85C"}),e("span",{children:"\uAC19\uC740 \uACF3 \uCC3E\uAE30(\uBB34\uB8CC)"})]})]}),e("button",{class:"btn small",disabled:s||t<2,onClick:()=>{f("ai")},children:[e(j,{name:"sparkles"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"AI\uB85C"}),e("span",{children:"\uAC19\uC740 \uACF3 \uCC3E\uAE30(\uC720\uB8CC)"})]})]})]}),d&&e("div",{class:"mem-note mem-same-done",children:[e("span",{children:["\uC7A5\uC18C ",d.from,"\uACF3\uC744 ",d.to,"\uACF3\uC73C\uB85C \uD569\uCCE4\uC5B4\uC694. \uC0C8 \uC7A5\uBA74\uC744 \uC815\uB9AC\uD558\uAC70\uB098 \uC7A5\uC18C\uB97C \uACE0\uCE58\uAE30 \uC804\uAE4C\uC9C0\uB294 \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694."]}),e("button",{class:"btn small ghost",disabled:s,onClick:()=>{D()},children:"\uB418\uB3CC\uB9AC\uAE30"})]}),m&&e("div",{class:"mem-same-found",children:[e("div",{class:"mem-same-head",children:[e("b",{children:[m.by==="ai"?"AI\uAC00":"\uADDC\uCE59\uC73C\uB85C"," \uCC3E\uC740 \uBB36\uC74C ",m.groups.length,"\uAC1C"]}),e("button",{class:"btn small ghost",onClick:()=>l({...o,found:null,keep:[],picked:[]}),children:"\uB2EB\uAE30"})]}),!m.groups.length&&e("span",{class:"field-hint",children:m.by==="ai"?"\uAC19\uC740 \uACF3\uC73C\uB85C \uBCF4\uC774\uB294 \uC7A5\uC18C\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.":"\uAC19\uC740 \uACF3\uC73C\uB85C \uBCF4\uC774\uB294 \uC7A5\uC18C\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC774\uB984\uC774 \uB9CE\uC774 \uB2E4\uB974\uBA74 AI\uB85C \uCC3E\uC544\uBCFC \uC218 \uC788\uC5B4\uC694."}),m.groups.map((S,y)=>e("div",{class:"mem-sub-card mem-same-group","data-group":y,children:[e(pe,{label:"\uB0A8\uAE38 \uC774\uB984",value:c[y]??S.into,options:S.members.map(x=>[x.id,`${x.name} (\uC7A5\uBA74 ${x.scenes}\uAC1C)`]),onChange:x=>k(y,x)}),S.members.filter(x=>x.id!==(c[y]??S.into)).map(x=>{let A=u[y]?.includes(x.id)??!1;return e("button",{class:"mem-same-row",role:"checkbox","aria-checked":A,"aria-label":`${x.name} \uD569\uCE58\uAE30`,onClick:()=>v(y,x.id),children:[e(Lt,{on:A}),e("span",{class:"mem-same-name",children:[e("span",{children:x.name}),e("small",{children:["\uC7A5\uBA74 ",x.scenes,"\uAC1C",x.why?` \xB7 ${uc[x.why]}`:""]})]})]},x.id)})]},`${S.into}-${y}`)),m.groups.length>0&&e("div",{class:"mem-same-foot",children:[e("span",{class:"field-hint",children:g?`\uACE0\uB978 \uC7A5\uC18C ${g}\uACF3\uC744 ${p.length}\uACF3\uC5D0 \uD569\uCCD0\uC694.`:"\uD569\uCE60 \uC7A5\uC18C\uB97C \uACE8\uB77C \uC8FC\uC138\uC694."}),e("button",{class:"btn primary small",disabled:s||!g,onClick:()=>{w()},children:"\uACE0\uB978 \uBB36\uC74C \uD569\uCE58\uAE30"})]})]})]})}function gc({world:t,places:n,onEdit:a}){let{act:s,chatId:i}=W(),o=Pe();return e(se,{title:"\uC7A5\uC18C",count:`${n.length}\uACF3`,hint:b("'\uC544\uB378\uC758 \uC9D1\uBB34\uC2E4'\uACFC '\uC9D1\uBB34\uC2E4'\uCC98\uB7FC \uAC19\uC740 \uACF3\uC758 \uB2E4\uB978 \uC774\uB984\uC740 \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC544\uC694. '\uAC19\uC740 \uACF3 \uCC3E\uAE30'\uB85C \uBB36\uC74C\uC744 \uCC3E\uC544 \uACE8\uB77C\uC11C \uD569\uCE58\uAC70\uB098, \uD55C \uC7A5\uC18C\uC758 '\uB2E4\uB978 \uC774\uB984'\uC5D0 \uC801\uC5B4\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC758 \uC7A5\uC18C\uB9CC \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."),children:[e(fc,{count:n.length}),n.length?e("div",{class:"mem-rows",children:n.map(r=>e(ca,{id:`${i}|place|${r.id}`,class:"mem-wfold",attrs:{"data-place":r.id},title:e("b",{class:"mem-title",children:o(r.name)}),count:(r.scenes??[]).length.toLocaleString("ko-KR"),countLabel:`\uC7A5\uBA74 ${(r.scenes??[]).length.toLocaleString("ko-KR")}\uAC1C`,children:e("div",{class:"mem-wcard mem-wfold-body",children:[e("div",{class:"mem-wcard-main",children:[e("dl",{class:"mem-rows mem-person-rows",children:[e(bt,{label:"\uBAA8\uC2B5",value:r.description,locked:r.sources?.description==="user"}),e(bt,{label:"\uBC30\uCE58",value:r.layout,locked:r.sources?.layout==="user"}),e(bt,{label:"\uD2B9\uC9D5",value:r.features,locked:r.sources?.features==="user"}),e(bt,{label:"\uB2E4\uB978 \uC774\uB984",value:r.aliases})]}),e("span",{class:"field-hint",children:(r.scenes??[]).length?`\uC7A5\uBA74 ${r.scenes.length}\uAC1C\uC5D0 \uB098\uC654\uC5B4\uC694.`:"\uC7A5\uBA74\uC5D0 \uC774\uC5B4\uC9C0\uC9C0 \uC54A\uC740 \uC7A5\uC18C\uC608\uC694."}),(r.scenes??[]).length>0&&e("span",{class:"mem-links",children:[e(Ge,{scene:zt(t,r.firstSeen?.scene),label:"\uCC98\uC74C"}),r.lastSeen?.scene&&r.lastSeen.scene!==r.firstSeen?.scene&&e(Ge,{scene:zt(t,r.lastSeen.scene),label:"\uB9C8\uC9C0\uB9C9"})]})]}),e(nt,{label:`${r.name} \uC7A5\uC18C \uACE0\uCE58\uAE30`,onClick:()=>a(r.id)})]})},r.id))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694."}),e("span",{class:"field-label",children:"\uC7A5\uC18C \uC9C1\uC811 \uB354\uD558\uAE30"}),e(_s,{label:"\uC7A5\uC18C \uC774\uB984",placeholder:"\uC7A5\uC18C \uC774\uB984",onAdd:r=>s(()=>E.post(O(i,"/places"),{action:"add",name:r}),"\uC7A5\uC18C\uB97C \uB354\uD588\uC5B4\uC694.",["world"])})]})}function Ai({what:t,others:n,onMerge:a}){let[s,i]=_("");return n.length?e("div",{class:"mem-merge",children:[e(pe,{label:`\uB2E4\uB978 ${t}\uC5D0 \uD569\uCE58\uAE30`,value:s,options:[["","\uACE0\uB974\uAE30"],...n.map(o=>[o.id,o.name])],onChange:i,hint:"\uD569\uCE5C \uCABD \uC774\uB984\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB0A8\uC544\uC694."}),e("button",{class:"btn small",disabled:!s,onClick:()=>a(s),children:"\uD569\uCE58\uAE30"})]}):null}function bc({place:t,others:n,onClose:a}){let{act:s,chatId:i}=W(),o={description:t.description??"",layout:t.layout??"",features:wa(t.features),aliases:wa(t.aliases)},[r,l]=_(o),m=Object.keys(o).filter(g=>r[g]!==o[g]),c=g=>E.post(O(i,"/places"),{id:t.id,...g}),u=async()=>{await s(async()=>{for(let v of m)await c(v==="aliases"?{action:"aliases",value:r.aliases}:{action:"set",field:v,value:r[v]})},"\uACE0\uCE5C \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["world"])&&a()},d=async()=>{await ae(`'${t.name}' \uC7A5\uC18C\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC774 \uC7A5\uC18C\uC758 \uAE30\uB85D\uC744 \uC9C0\uC6CC\uC694. \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>c({action:"delete"}),"\uC7A5\uC18C\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["world"])&&a()},f=async g=>{let v=n.find(k=>k.id===g);await ae(`${kt(t.name,"\uC744/\uB97C")} '${v?.name??""}'\uC5D0 \uD569\uCE60\uAE4C\uC694?`,{body:"\uB450 \uC7A5\uC18C\uC758 \uAE30\uB85D\uC744 \uD558\uB098\uB85C \uBAA8\uC73C\uACE0, \uD569\uCE5C \uCABD \uC774\uB984\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB0A8\uC544\uC694.",ok:"\uD569\uCE58\uAE30"})&&await s(()=>c({action:"merge",into:g}),"\uB450 \uC7A5\uC18C\uB97C \uD558\uB098\uB85C \uD569\uCCE4\uC5B4\uC694.",["world"])&&a()},p=(g,v,k,w)=>e("div",{class:"mem-wfield",children:[e(K,{label:v,value:r[g]??"",onValue:D=>l({...r,[g]:D}),long:k,rows:3,placeholder:w}),e(Qe,{text:g==="features"?null:t[g]}),t.sources?.[g]==="user"&&e(Ss,{onUnlock:()=>{s(()=>c({action:"unlock",field:g}),"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]).then(D=>D&&a())}})]});return e($e,{title:e(z,{children:["\uC7A5\uC18C \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.name})]}),onClose:a,dirty:m.length>0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{d()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!m.length,onClick:()=>{u()},children:"\uC800\uC7A5"})]}),children:[p("description","\uBAA8\uC2B5",!1,"\uD55C \uAD6C\uC808"),p("layout","\uBC30\uCE58",!1,"\uD55C \uAD6C\uC808"),p("features","\uD2B9\uC9D5",!0,"\uD55C \uC904\uC5D0 \uD558\uB098\uC529 (\uC800\uC808\uB85C\uB294 \uCD5C\uADFC 12\uAC1C\uAE4C\uC9C0)"),e(K,{label:"\uB2E4\uB978 \uC774\uB984",value:r.aliases??"",onValue:g=>l({...r,aliases:g}),long:!0,rows:2,placeholder:"\uAC19\uC740 \uACF3\uC758 \uB2E4\uB978 \uC774\uB984\uC744 \uD55C \uC904\uC5D0 \uD558\uB098\uC529"}),e(Ai,{what:"\uC7A5\uC18C",others:n,onMerge:g=>{f(g)}})]})}var Di=[["kept","\uAC04\uC9C1\uD568"],["given","\uB0A8\uC5D0\uAC8C \uC90C"],["lost","\uC783\uC5B4\uBC84\uB9BC"],["broken","\uB9DD\uAC00\uC9D0"],["unknown","\uBAA8\uB984"]];function hc({world:t,keeps:n,onEdit:a}){let{act:s,chatId:i,convo:o}=W(),r=Pe();return e(se,{title:"\uC18C\uC911\uD55C \uBB3C\uAC74",count:`${n.length}\uAC1C`,hint:o?b("\uC120\uBB3C, \uAE30\uB150\uD488\uCC98\uB7FC \uB450 \uC0AC\uB78C\uC5D0\uAC8C \uB73B\uC774 \uC788\uB294 \uBB3C\uAC74\uC774\uC5D0\uC694. \uAC19\uC740 \uBB3C\uAC74\uC758 \uB2E4\uB978 \uC774\uB984\uC740 \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC73C\uB2C8 '\uB2E4\uB978 \uC774\uB984'\uC774\uB098 '\uD569\uCE58\uAE30'\uB97C \uC4F0\uC138\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."):b("\uC120\uBB3C, \uAE30\uB150\uD488, \uC720\uD488\uCC98\uB7FC \uC774\uC57C\uAE30\uC5D0\uC11C \uB73B\uC774 \uC788\uB294 \uBB3C\uAC74\uC774\uC5D0\uC694. \uD3C9\uBC94\uD55C \uC18C\uD488\uC774\uB098 \uC9C0\uAE08 \uB4E4\uACE0 \uC788\uB294 \uBB3C\uAC74\uC740 \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC\uC758 '\uAC00\uC9C4 \uAC83'\uC5D0 \uC788\uC5B4\uC694. \uAC19\uC740 \uBB3C\uAC74\uC758 \uB2E4\uB978 \uC774\uB984\uC740 \uC800\uC808\uB85C \uD569\uCE58\uC9C0 \uC54A\uC73C\uB2C8 '\uB2E4\uB978 \uC774\uB984'\uC774\uB098 '\uD569\uCE58\uAE30'\uB97C \uC4F0\uC138\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC758 \uBB3C\uAC74\uB9CC \uD55C \uC904\uB85C \uB4E4\uC5B4\uAC00\uC694."),children:[n.length?e("div",{class:"mem-rows",children:n.map(l=>e("div",{class:"mem-sub-card mem-wcard","data-keep":l.id,children:[e("div",{class:"mem-wcard-main",children:[e("b",{class:"mem-title",children:r(l.name)}),e("dl",{class:"mem-rows mem-person-rows",children:[e(bt,{label:"\uAC00\uC9C4 \uC0AC\uB78C",value:l.owner,locked:l.sources?.owner==="user"}),e(bt,{label:"\uC900 \uC0AC\uB78C\uC774\uB098 \uC720\uB798",value:l.from,locked:l.sources?.from==="user"}),e(bt,{label:"\uB2F4\uAE34 \uB73B",value:l.meaning,locked:l.sources?.meaning==="user"}),e(bt,{label:"\uC0C1\uD0DC",value:Di.find(([m])=>m===(l.status||"unknown"))?.[1],locked:l.sources?.status==="user"}),e(bt,{label:"\uB2E4\uB978 \uC774\uB984",value:l.aliases})]}),l.gotAt?.scene?e(Ge,{scene:zt(t,l.gotAt.scene),label:"\uCC98\uC74C"}):e("span",{class:"field-hint",children:"\uC7A5\uBA74\uC5D0 \uC774\uC5B4\uC9C0\uC9C0 \uC54A\uC740 \uBB3C\uAC74\uC774\uC5D0\uC694."}),l.gotAt?.scene&&l.gotAt.date&&e("span",{class:"field-hint",children:["\uCC98\uC74C \uC5BB\uC740 \uB0A0 ",l.gotAt.date]}),(l.history??[]).length>0&&e("ul",{class:"mem-list mem-keep-history",children:l.history.map((m,c)=>e("li",{children:[e("span",{children:r(m.event)}),m.scene&&e(Ge,{scene:zt(t,m.scene)})]},c))})]}),e(nt,{label:`${l.name} \uBB3C\uAC74 \uACE0\uCE58\uAE30`,onClick:()=>a(l.id)})]},l.id))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694. \uCF20 \uB4A4\uC5D0 \uC815\uB9AC\uB418\uB294 \uC7A5\uBA74\uBD80\uD130 \uCC44\uC6CC\uC838\uC694."}),e("span",{class:"field-label",children:"\uBB3C\uAC74 \uC9C1\uC811 \uB354\uD558\uAE30"}),e(_s,{label:"\uBB3C\uAC74 \uC774\uB984",placeholder:"\uBB3C\uAC74 \uC774\uB984",extra:{placeholder:"\uAC00\uC9C4 \uC0AC\uB78C (\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694)"},onAdd:(l,m)=>s(()=>E.post(O(i,"/keepsakes"),{action:"add",name:l,...m?{owner:m}:{}}),"\uBB3C\uAC74\uC744 \uB354\uD588\uC5B4\uC694.",["world"])})]})}function vc({keep:t,others:n,onClose:a}){let{act:s,chatId:i}=W(),o={owner:t.owner??"",from:t.from??"",meaning:t.meaning??"",status:t.status||"unknown",aliases:wa(t.aliases)},[r,l]=_(o),m=Object.keys(o).filter(g=>r[g]!==o[g]),c=g=>E.post(O(i,"/keepsakes"),{id:t.id,...g}),u=async()=>{await s(async()=>{for(let v of m)await c(v==="aliases"?{action:"aliases",value:r.aliases}:{action:"set",field:v,value:r[v]})},"\uACE0\uCE5C \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["world"])&&a()},d=async()=>{await ae(`'${t.name}' \uBB3C\uAC74\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC774 \uBB3C\uAC74\uC758 \uAE30\uB85D\uC744 \uC9C0\uC6CC\uC694. \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>c({action:"delete"}),"\uBB3C\uAC74\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["world"])&&a()},f=async g=>{let v=n.find(k=>k.id===g);await ae(`${kt(t.name,"\uC744/\uB97C")} '${v?.name??""}'\uC5D0 \uD569\uCE60\uAE4C\uC694?`,{body:"\uB450 \uBB3C\uAC74\uC758 \uAE30\uB85D\uC744 \uD558\uB098\uB85C \uBAA8\uC73C\uACE0, \uD569\uCE5C \uCABD \uC774\uB984\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB0A8\uC544\uC694.",ok:"\uD569\uCE58\uAE30"})&&await s(()=>c({action:"merge",into:g}),"\uB450 \uBB3C\uAC74\uC744 \uD558\uB098\uB85C \uD569\uCCE4\uC5B4\uC694.",["world"])&&a()},p=g=>t.sources?.[g]==="user"?e(Ss,{onUnlock:()=>{s(()=>c({action:"unlock",field:g}),"\uC800\uC808\uB85C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["world"]).then(v=>v&&a())}}):null;return e($e,{title:e(z,{children:["\uBB3C\uAC74 \uACE0\uCE58\uAE30",e("span",{class:"mem-sub",children:t.name})]}),onClose:a,dirty:m.length>0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{d()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!m.length,onClick:()=>{u()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-wfield",children:[e(K,{label:"\uAC00\uC9C4 \uC0AC\uB78C",value:r.owner??"",onValue:g=>l({...r,owner:g}),placeholder:"\uC9C0\uAE08 \uAC00\uC9C4 \uC0AC\uB78C"}),p("owner")]}),e("div",{class:"mem-wfield",children:[e(K,{label:"\uC900 \uC0AC\uB78C\uC774\uB098 \uC720\uB798",value:r.from??"",onValue:g=>l({...r,from:g}),placeholder:"\uC900 \uC0AC\uB78C\uC774\uB098 \uC720\uB798"}),e(Qe,{text:t.from}),p("from")]}),e("div",{class:"mem-wfield",children:[e(K,{label:"\uB2F4\uAE34 \uB73B",value:r.meaning??"",onValue:g=>l({...r,meaning:g}),placeholder:"\uD55C \uAD6C\uC808"}),e(Qe,{text:t.meaning}),p("meaning")]}),e("div",{class:"mem-wfield",children:[e(pe,{label:"\uC0C1\uD0DC",value:r.status??"unknown",options:Di,onChange:g=>l({...r,status:g})}),p("status")]}),e(K,{label:"\uB2E4\uB978 \uC774\uB984",value:r.aliases??"",onValue:g=>l({...r,aliases:g}),long:!0,rows:2,placeholder:"\uAC19\uC740 \uBB3C\uAC74\uC758 \uB2E4\uB978 \uC774\uB984\uC744 \uD55C \uC904\uC5D0 \uD558\uB098\uC529"}),e(Ai,{what:"\uBB3C\uAC74",others:n,onMerge:g=>{f(g)}})]})}var Li={count:"\uBA70\uCE60\uC9F8 (\uC2DC\uC791\uC77C\uBD80\uD130 \uC138\uC694)",until:"D-day (\uBAA9\uD45C\uC77C\uAE4C\uC9C0 \uC138\uC694)",cycle:"\uC8FC\uAE30 (\uB418\uD480\uC774\uB418\uB294 \uC77C)"},Ii={present:"\uAD00\uB828\uB41C \uC0AC\uB78C\uC774 \uC9C0\uAE08 \uC7A5\uBA74\uC5D0 \uC788\uC744 \uB54C",always:"\uB298",never:"\uB123\uC9C0 \uC54A\uC74C"},Ri={story:"\uC774\uC57C\uAE30 \uC18D \uB0A0\uC9DC",real:"\uC2E4\uC81C \uC624\uB298 \uB0A0\uC9DC"};function yc({world:t,trackers:n,onEdit:a}){let{act:s,chatId:i,convo:o}=W(),r=Pe(),[l,m]=_({}),c=(d,f)=>s(()=>E.post(O(i,"/trackers"),d),f,["world","info"]),u=async d=>{await ae(`'${d.label}' \uD2B8\uB798\uCEE4\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uC801\uC5B4 \uB454 \uC2DC\uC791\uC77C\uB3C4 \uAC19\uC774 \uC9C0\uC6CC\uC838\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await c({action:"delete",id:d.id},"\uD2B8\uB798\uCEE4\uB97C \uC9C0\uC6E0\uC5B4\uC694.")};return e(se,{title:"\uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4",count:`${n.items.length}\uAC1C`,hint:o?b`직접 만든 날짜 기록이에요(모델 호출 없음). 문자 방이라 메시지를 주고받은 실제 날짜로 세요(오늘 ${n.storyDate??n.realDate??""}). 답장에는 한 줄(200자 안쪽)만 들어가요. 셀 만한 날짜가 대화에 나오면, 설정의 추가 기능에서 '제안 자동 적용'을 켰을 때는 바로 적고 아래에서 되돌릴 수 있고, 껐을 때는 제안만 해요.`:b`직접 만든 날짜 기록이에요(모델 호출 없음). 오늘은 ${n.storyDate?`\uC774\uC57C\uAE30 \uC18D ${n.storyDate}`:"\uC774\uC57C\uAE30 \uB0A0\uC9DC\uB97C \uC544\uC9C1 \uBAB0\uB77C\uC694"}, 실제로는 ${n.realDate??""}예요. 답장에는 한 줄(200자 안쪽)만 들어가요. 주기의 시작이 이야기에 나오면, 설정의 추가 기능에서 '제안 자동 적용'을 켰을 때는 바로 적고 아래에서 되돌릴 수 있고, 껐을 때는 제안만 해요.`,children:[(n.applied??[]).length>0&&e("div",{class:"mem-note",role:"status",children:[e("b",{children:"\uC800\uC808\uB85C \uC801\uC6A9\uD55C \uAC83"}),n.applied.map(d=>e("div",{class:"mem-tk-row",children:[e("span",{children:d.text}),d.sceneId&&e(Ge,{scene:zt(t,d.sceneId),label:"\uC5D0\uC11C \uBC1B\uC74C"}),e("button",{class:"btn small",onClick:async()=>{await ae("\uC774 \uC801\uC6A9\uC744 \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:"\uADF8 \uB4A4\uB85C \uACE0\uCE58\uAC70\uB098 \uB354\uD55C \uC2DC\uC791\uC77C\uB3C4 \uAC19\uC774 \uC0AC\uB77C\uC838\uC694.",ok:"\uB418\uB3CC\uB9AC\uAE30"})&&await c({action:"undoApplied",aid:d.id},"\uC800\uC808\uB85C \uC801\uC6A9\uD55C \uAC83\uC744 \uB418\uB3CC\uB838\uC5B4\uC694.")},children:"\uB418\uB3CC\uB9AC\uAE30"})]},d.id))]}),(n.suggestions??[]).length>0&&e("div",{class:"mem-note",role:"status",children:[e("b",{children:"\uC774\uC57C\uAE30\uC5D0\uC11C \uCC3E\uC740 \uC2DC\uC791\uC77C"}),n.suggestions.map(d=>e("div",{class:"mem-tk-row",children:[e("span",{children:d.text}),d.sceneId&&e(Ge,{scene:zt(t,d.sceneId),label:"\uC5D0\uC11C \uCC3E\uC74C"}),e("span",{class:"btn-row",children:[e("button",{class:"btn small primary",onClick:()=>{c({action:"accept",sid:d.id},"\uC2DC\uC791\uC77C\uB85C \uC801\uC5C8\uC5B4\uC694.")},children:"\uC801\uAE30"}),e("button",{class:"btn small",onClick:()=>{c({action:"ignore",sid:d.id},"\uC774 \uC81C\uC548\uC740 \uB118\uC5B4\uAC14\uC5B4\uC694.")},children:"\uB118\uC5B4\uAC00\uAE30"})]})]},d.id))]}),n.items.length?e("div",{class:"mem-rows",children:n.items.map(d=>e("div",{class:"mem-sub-card mem-wcard","data-tracker":d.id,children:e("div",{class:"mem-wcard-main",children:[e("span",{class:"mem-tk-head",children:[e("b",{class:"mem-title",children:r(d.label)}),e(ne,{tone:d.status?.ok?"ok":void 0,children:d.status?.text??""})]}),e("dl",{class:"mem-rows mem-person-rows",children:[e(bt,{label:"\uC885\uB958",value:Li[d.type]}),e(bt,{label:"\uB300\uC0C1",value:d.scope==="room"?"\uBC29 \uC804\uCCB4":(d.people??[]).join(", ")}),e(bt,{label:"\uB0A0\uC9DC \uAE30\uC900",value:Ri[d.clock]}),e(bt,{label:b("\uB2F5\uC7A5\uC5D0 \uB123\uAE30"),value:Ii[d.inject]}),e(bt,{label:"\uAE30\uC900\uC77C",value:d.status?.today})]}),d.type==="cycle"&&e("div",{class:"mem-tk-starts",children:[e("span",{class:"field-label",children:"\uC2DC\uC791\uC77C"}),(d.cycle?.starts??[]).length?d.cycle.starts.map(f=>e(kc,{tracker:d,date:f},f)):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC801\uD78C \uAC83\uC774 \uC5C6\uC5B4\uC694."}),e("form",{class:"inline-add mem-add",onSubmit:async f=>{f.preventDefault();let p=(l[d.id]??"").trim();p&&await c({action:"addStart",id:d.id,date:p},"\uC2DC\uC791\uC77C\uC744 \uB354\uD588\uC5B4\uC694.")&&m({...l,[d.id]:""})},children:[e("input",{class:"input",value:l[d.id]??"",placeholder:"\uC2DC\uC791\uC77C \uC9C1\uC811 \uB354\uD558\uAE30 (\uC608: 24-07-16)","aria-label":`${d.label} \uC2DC\uC791\uC77C \uB354\uD558\uAE30`,onInput:f=>m({...l,[d.id]:f.target.value})}),e("button",{class:"btn small",type:"submit",disabled:!(l[d.id]??"").trim(),children:"\uC2DC\uC791\uC77C \uB354\uD558\uAE30"}),e("button",{class:"btn small primary",type:"button",onClick:()=>{c({action:"start",id:d.id},"\uC624\uB298\uC744 \uC2DC\uC791\uC77C\uB85C \uC801\uC5C8\uC5B4\uC694.")},children:"\uC624\uB298 \uC2DC\uC791"})]})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>a(d.id),children:[e(j,{name:"edit"}),"\uACE0\uCE58\uAE30"]}),e("button",{class:"btn small danger",onClick:()=>{u(d)},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]})]})]})},d.id))}):e("span",{class:"field-hint",children:"\uC544\uC9C1 \uC5C6\uC5B4\uC694."}),e("div",{class:"btn-row",children:e("button",{class:"btn small primary",onClick:()=>a(null),children:[e(j,{name:"plus"}),"\uD2B8\uB798\uCEE4 \uB354\uD558\uAE30"]})})]})}function kc({tracker:t,date:n}){let{act:a,chatId:s}=W(),[i,o]=_(n),r=(l,m)=>a(()=>E.post(O(s,"/trackers"),{id:t.id,...l}),m,["world","info"]);return e("form",{class:"inline-add mem-add",onSubmit:l=>{l.preventDefault(),i.trim()&&i.trim()!==n&&r({action:"editStart",from:n,to:i.trim()},"\uC2DC\uC791\uC77C\uC744 \uACE0\uCCE4\uC5B4\uC694.")},children:[e("input",{class:"input",value:i,"aria-label":`${t.label} \uC2DC\uC791\uC77C ${n}`,onInput:l=>o(l.target.value)}),e("button",{class:"btn small",type:"submit",disabled:!i.trim()||i.trim()===n,children:"\uACE0\uCE58\uAE30"}),e("button",{class:"btn small danger",type:"button",onClick:async()=>{await ae(`${n} \uC2DC\uC791\uC77C\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await r({action:"removeStart",date:n},"\uC2DC\uC791\uC77C\uC744 \uC9C0\uC6E0\uC5B4\uC694.")},children:"\uC9C0\uC6B0\uAE30"})]})}var xc=()=>({type:"count",label:"",scope:"room",p1:"",p2:"",clock:"story",inject:"present",start:"",firstDay:"1",target:"",every:"28",unit:"day",length:"5",predict:"fixed",starts:""}),wc=t=>({type:t.type,label:t.label,scope:t.scope,p1:t.people?.[0]??"",p2:t.people?.[1]??"",clock:t.clock,inject:t.inject,start:t.count?.start??"",firstDay:String(t.count?.firstDay??1),target:t.until?.target??"",every:String(t.cycle?.every??28),unit:t.cycle?.unit??"day",length:String(t.cycle?.length??5),predict:t.cycle?.predict??"fixed",starts:(t.cycle?.starts??[]).join(", ")});function $i(t){let n=[t.p1,t.p2].map(s=>s.trim()).filter(Boolean),a={type:t.type,label:t.label,scope:t.scope,people:t.scope==="room"?[]:t.scope==="person"?n.slice(0,1):n.slice(0,2),clock:t.clock,inject:t.inject};return t.type==="count"?a.count={start:t.start,firstDay:Number(t.firstDay)===0?0:1}:t.type==="until"?a.until={target:t.target}:a.cycle={every:Number(t.every),unit:t.unit,length:Number(t.length),predict:t.predict,starts:t.starts.split(/[,\s]+/).filter(Boolean)},a}function Cc({item:t,people:n,onClose:a}){let{act:s,chatId:i}=W(),[o,r]=_(t?wc(t):xc()),[l,m]=_(!1),c=f=>{r({...o,...f}),m(!0)},u=async()=>{await s(()=>E.post(O(i,"/trackers"),t?{action:"edit",id:t.id,item:$i(o)}:{action:"add",item:$i(o)}),t?"\uD2B8\uB798\uCEE4\uB97C \uACE0\uCCE4\uC5B4\uC694.":"\uD2B8\uB798\uCEE4\uB97C \uB354\uD588\uC5B4\uC694.",["world","info"])&&a()},d=(f,p)=>e("label",{class:"field",children:[e("span",{class:"field-label",children:p}),e("input",{class:"input",list:"mem-tk-people",value:o[f],placeholder:"\uC774\uB984",onInput:g=>c({[f]:g.target.value})})]});return e($e,{title:t?"\uD2B8\uB798\uCEE4 \uACE0\uCE58\uAE30":"\uD2B8\uB798\uCEE4 \uB354\uD558\uAE30",onClose:a,dirty:l,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn",onClick:a,children:"\uB2EB\uAE30"}),e("button",{class:"btn primary",disabled:!o.label.trim(),onClick:()=>{u()},children:t?"\uC800\uC7A5":"\uB354\uD558\uAE30"})]}),children:[!t&&e(pe,{label:"\uC885\uB958",value:o.type,options:Object.entries(Li),onChange:f=>c({type:f})}),e(K,{label:"\uC774\uB984",value:o.label,onValue:f=>c({label:f}),placeholder:o.type==="cycle"?"\uC608: \uC815\uAE30 \uAC80\uC9C4":o.type==="until"?"\uC608: \uC2DC\uD5D8":"\uC608: \uB9CC\uB09C \uC9C0"}),e(pe,{label:"\uB300\uC0C1",value:o.scope,options:[["room","\uBC29 \uC804\uCCB4"],["person","\uD55C \uC0AC\uB78C"],["pair","\uB450 \uC0AC\uB78C"]],onChange:f=>c({scope:f})}),o.scope==="person"&&d("p1","\uC0AC\uB78C"),o.scope==="pair"&&e("div",{class:"mem-grid",children:[d("p1","\uCCAB\uC9F8 \uC0AC\uB78C"),d("p2","\uB458\uC9F8 \uC0AC\uB78C")]}),e("datalist",{id:"mem-tk-people",children:n.map(f=>e("option",{value:f},f))}),o.type==="count"&&e(z,{children:[e(K,{label:"\uC2DC\uC791\uC77C",value:o.start,onValue:f=>c({start:f}),placeholder:"\uC608: 24-07-16"}),e(pe,{label:"\uC138\uB294 \uBC95",value:o.firstDay,options:[["1","\uC2DC\uC791\uD55C \uB0A0\uC744 1\uC77C\uC9F8\uB85C"],["0","\uC2DC\uC791\uD55C \uB0A0\uC744 0\uC77C\uC9F8\uB85C"]],onChange:f=>c({firstDay:f})})]}),o.type==="until"&&e(K,{label:"\uBAA9\uD45C\uC77C",value:o.target,onValue:f=>c({target:f}),placeholder:"\uC608: 24-08-01"}),o.type==="cycle"&&e(z,{children:[e("div",{class:"mem-grid",children:[e(K,{label:"\uC8FC\uAE30",value:o.every,onValue:f=>c({every:f}),placeholder:"\uC608: 28"}),e(pe,{label:"\uB2E8\uC704",value:o.unit,options:[["day","\uC77C\uB9C8\uB2E4"],["month","\uAC1C\uC6D4\uB9C8\uB2E4"]],onChange:f=>c({unit:f})})]}),e(K,{label:"\uAE30\uAC04(\uC77C)",value:o.length,onValue:f=>c({length:f}),placeholder:"\uC608: 5"}),e(pe,{label:"\uB2E4\uC74C \uB0A0\uC9DC",value:o.predict,options:[["fixed","\uB298 \uAC19\uC740 \uC8FC\uAE30\uB85C"],["average","\uC9C0\uB09C \uAC04\uACA9\uC758 \uD3C9\uADE0\uC73C\uB85C"]],onChange:f=>c({predict:f})}),e(K,{label:"\uC9C0\uB09C \uC2DC\uC791\uC77C",value:o.starts,onValue:f=>c({starts:f}),placeholder:"\uC27C\uD45C\uB85C \uB098\uB220 \uC801\uAE30 (\uC548 \uC801\uC5B4\uB3C4 \uB3FC\uC694)"})]}),e(pe,{label:"\uB0A0\uC9DC \uAE30\uC900",value:o.clock,options:Object.entries(Ri),onChange:f=>c({clock:f})}),e(pe,{label:b("\uB2F5\uC7A5\uC5D0 \uB123\uAE30"),value:o.inject,options:Object.entries(Ii),onChange:f=>c({inject:f})})]})}var _c={chapters:"\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984",overview:"\uC9C0\uB09C \uC7A5\uBA74\uB4E4 (\uD55C \uC904 \uC694\uC57D)",recalled:"\uC9C0\uAE08 \uB5A0\uC624\uB974\uB294 \uC9C0\uB09C \uC7A5\uBA74",near:"\uB73B\uC774 \uAC00\uAE4C\uC6B4 \uC9C0\uB09C \uC0AC\uAC74",raw:"\uC6D0\uBB38\uC5D0\uC11C \uB5A0\uC624\uB978 \uB300\uBAA9",facts:"\uC54C\uAC8C \uB41C \uC0AC\uC2E4",threads:"\uC544\uC9C1 \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",selected:"\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5"};function Fi({status:t}){let{info:n,store:a,chatId:s,act:i,jump:o,openScene:r}=W(),l=Pe(),[m,c]=_(null),[u,d]=_(""),[f,p]=_(null),g=`${n?.recallPrefs?.pinned.join(",")}|${n?.recallPrefs?.excluded.join(",")}`;if(Z(()=>{let $=!0;return E.get(O(s,"/recall-report")).then(V=>$&&c({chatId:s,data:V,error:null})).catch(V=>$&&c({chatId:s,data:null,error:V instanceof Error?V.message:String(V)})),()=>{$=!1}},[s,g,n?.rendered]),Z(()=>{d(""),p(null)},[s]),!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let v=n.rendered??"",k=n.recall??{},w=($,V)=>V||a?.scenes.find(me=>me.id===$)?.title||"",D=m?.chatId===s?m:null,S=f?.chatId===s?f.data:null,y=[],x={name:"\uC548\uB0B4\uBB38",size:0};for(let $ of v.split(`
`)){let V=$.match(/^\[([^\]\n]{1,40})\]/);/^\[(Memory:|End of memory)/.test($)?(y.push(x),x={name:"\uC548\uB0B4\uBB38",size:0}):V&&(y.push(x),x={name:V[1],size:0}),x.size+=$.length+1}y.push(x);let A=y.reduce(($,V)=>$+V.size,0)||1,T=[...y.reduce(($,V)=>$.set(V.name,($.get(V.name)??0)+V.size),new Map)].filter(([,$])=>$>0).sort(($,V)=>V[1]-$[1]),M=$=>(D?.data?.sections??[]).some(V=>V.items.some(me=>me.id===$)),P=(D?.data?.marks??[]).filter($=>$.state==="excluded"||!M($.id)),B=(D?.data?.sections??[]).filter($=>$.items.length);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:["\uC9C0\uAE08 \uD504\uB9AC\uC14B\uC758 ","{{\uAE30\uC5B5}}",b(" \uC790\uB9AC\uC5D0 \uB4E4\uC5B4\uAC00\uB294 \uB0B4\uC6A9 \uADF8\uB300\uB85C\uC608\uC694. \uB5A0\uC62C\uB9B0 \uC7A5\uBA74\uC740 \uB2F5\uC7A5\uB9C8\uB2E4 \uBC14\uB00C\uC5B4\uC694. \uC9C0\uAE08\uC740 \uB300\uB7B5 "),aa(v).toLocaleString("ko-KR")," \uD1A0\uD070\uC774\uC5D0\uC694."]}),v&&e(se,{title:"\uC139\uC158\uB9C8\uB2E4 \uCC28\uC9C0\uD558\uB294 \uC591",children:e("div",{class:"mem-bars",children:T.map(([$,V])=>{let me=Math.round(V/A*100);return e("div",{class:"mem-bar-row",children:[e("span",{class:"mem-bar-name",children:$}),e("span",{class:"mem-bar","aria-hidden":"true",children:e("span",{style:{width:`${Math.max(1,me)}%`}})}),e("small",{children:[me,"%"]})]},$)})})}),t?.usage&&e(se,{title:"\uAE30\uC5B5 \uBE44\uC6A9",hint:b("\uAE30\uC5B5 \uC11C\uC7AC\uAC00 \uC815\uB9AC, \uC810\uAC80, \uBC88\uC5ED\uC5D0 \uC4F4 \uBAA8\uB378 \uD638\uCD9C\uC774\uC5D0\uC694(\uB2F5\uC7A5 \uC790\uCCB4\uB294 \uBE7C\uACE0, \uBAA8\uB4E0 \uBC29 \uD569\uACC4). \uCD9C\uB825\uC740 \uC0DD\uAC01\uC5D0 \uC4F4 \uD1A0\uD070\uAE4C\uC9C0 \uC13C \uC218\uC608\uC694."),children:e("div",{class:"mem-rows",children:[["\uC624\uB298",t.usage.today],["\uCD5C\uADFC 7\uC77C",t.usage.week]].map(([$,V])=>e("div",{class:"mem-cost",children:[e("span",{children:$}),e("b",{children:["\uD638\uCD9C ",V.calls,"\uBC88"]}),e("small",{children:Uo(V)})]},$))})}),e(se,{title:b("\uC774\uBC88 \uB2F5\uC7A5\uC5D0 \uB5A0\uC624\uB978 \uC7A5\uBA74"),children:k.at?e(z,{children:[e("span",{class:"field-hint",children:[k.used==="model"?"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE8\uB790\uC5B4\uC694":"\uBE60\uB978 \uBC29\uC2DD\uC73C\uB85C \uACE8\uB790\uC5B4\uC694",", ",((k.ms??0)/1e3).toFixed(1),"\uCD08",k.used==="model"&&k.toc?`. ${as(k.toc)}`:""]}),(k.picks??[]).length?e("div",{class:"mem-rows",children:k.picks.map($=>e("button",{class:"mem-link",onClick:()=>r($.id),children:[e("span",{class:"mem-link-id",children:$.id}),e("span",{class:"mem-link-title",children:l(w($.id,$.title)||$.id)}),$.why&&e("small",{children:$.why})]},$.id))}):e("span",{class:"field-hint",children:"\uACE0\uB978 \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}),(k.semantic??[]).length>0&&e(z,{children:[e("span",{class:"field-label",children:"\uB73B\uC774 \uAC00\uAE4C\uC6B4 \uC7A5\uBA74 (\uC784\uBCA0\uB529)"}),e("span",{class:"mem-links",children:k.semantic.map($=>e(Ge,{scene:{id:$.id,title:w($.id,$.title)||$.id},label:`${$.score}${$.strong?" \uB69C\uB837\uD568":""}`},$.id))}),e("span",{class:"field-hint",children:"\uC22B\uC790\uB294 \uBE44\uC2B7\uD55C \uC815\uB3C4\uC608\uC694. \uB2E4\uB978 \uC7A5\uBA74\uBCF4\uB2E4 \uB208\uC5D0 \uB744\uAC8C \uAC00\uAE4C\uC6B4 \uC7A5\uBA74(\uB69C\uB837\uD568)\uC740 \uBAA8\uB378\uC774 \uB193\uCCD0\uB3C4 \uAC19\uC774 \uB5A0\uC62C\uB824\uC694."})]}),(k.raw?.length??0)>0&&e("span",{class:"field-hint",children:["\uC6D0\uBB38\uC5D0\uC11C \uCC3E\uC740 \uB300\uBAA9: ",k.raw.map($=>`${$.number}\uBC88`).join(", ")]}),k.error&&e("p",{class:"mem-note warn",children:k.error}),k.semanticError&&e("p",{class:"mem-note warn",children:["\uB73B \uCC3E\uAE30 \uC624\uB958: ",k.semanticError]})]}):e("span",{class:"field-hint",children:b("\uB2E4\uC74C \uB2F5\uC7A5\uBD80\uD130 \uBCF4\uC5EC\uC694.")})}),e(se,{title:"\uD68C\uC0C1 \uC2DC\uD5D8",hint:b("\uBCF4\uB0BC \uBA54\uC2DC\uC9C0\uB97C \uC801\uC73C\uBA74, \uB2F5\uC7A5\uC740 \uB9CC\uB4E4\uC9C0 \uC54A\uACE0 \uC5B4\uB5A4 \uC9C0\uB09C \uC7A5\uBA74\uC774 \uB5A0\uC624\uB97C\uC9C0\uB9CC \uBCF4\uC5EC \uC918\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694."),children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:b("\uBCF4\uB0BC \uBA54\uC2DC\uC9C0")}),e("textarea",{class:"textarea mem-area",rows:3,value:u,placeholder:"\uC608: \uADF8\uB54C \uBC14\uB2E4\uC5D0\uC11C \uD588\uB358 \uC57D\uC18D \uAE30\uC5B5\uB098?",onInput:$=>d($.target.value)})]}),e("div",{class:"btn-row",children:e("button",{class:"btn primary small",disabled:!u.trim(),onClick:()=>{i(async()=>{p({chatId:s,data:await E.post(O(s,"/recall-test"),{text:u})})},"\uD68C\uC0C1 \uC2DC\uD5D8\uC744 \uB9C8\uCCE4\uC5B4\uC694.",[])},children:[e(j,{name:"search"}),"\uC2DC\uD5D8\uD558\uAE30"]})}),S&&e("div",{class:"mem-test",children:[e("span",{class:"field-label",children:"\uB5A0\uC624\uB97C \uC7A5\uBA74"}),e("span",{class:"field-hint",children:"\uC7A5\uBA74\uC744 \uD1B5\uC9F8\uB85C, \uC124\uC815\uC758 \uD68C\uC0C1 \uC591\uB9CC\uD07C \uB123\uC5B4\uC694."}),S.picks.length?e("div",{class:"mem-rows",children:S.picks.map($=>e("button",{class:"mem-link",onClick:()=>r($.id),children:[e("span",{class:"mem-link-id",children:$.id}),e("span",{class:"mem-link-title",children:l(w($.id,$.title)||$.id)}),$.why&&e("small",{children:$.why})]},$.id))}):e("span",{class:"field-hint",children:"\uB5A0\uC624\uB97C \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694."}),e("span",{class:"field-hint",children:[S.used==="model"?"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE8\uB790\uC5B4\uC694":"\uBE60\uB978 \uBC29\uC2DD\uC73C\uB85C \uACE8\uB790\uC5B4\uC694",". ",((S.ms??0)/1e3).toFixed(1),"\uCD08 \uAC78\uB838\uACE0, \uD68C\uC0C1 \uD6C4\uBCF4\uB294 ",S.candidates??0,"\uAC1C\uC600\uC5B4\uC694.",S.used==="model"&&S.liteToc?` ${as(S.liteToc,!0)}`:"",S.alreadyShown?` ${S.alreadyShown}\uB294 \uC6D0\uBB38\uC774\uB098 \uC804\uCCB4 \uC7A5\uBA74\uC73C\uB85C \uC774\uBBF8 \uB4E4\uC5B4\uAC00 \uC788\uC5B4\uC11C \uD68C\uC0C1 \uB300\uC0C1\uC774 \uC544\uB2C8\uC5D0\uC694.`:""]}),S.error&&e("p",{class:"mem-note warn",children:S.error}),e("span",{class:"field-label",children:"\uB73B\uC774 \uAC00\uAE4C\uC6B4 \uC7A5\uBA74 (\uC784\uBCA0\uB529)"}),e("span",{class:"field-hint",children:"\uC704\uC5D0 \uC5C6\uB294 \uAC83\uC740 \uADF8 \uC0AC\uAC74\uB9CC \uB4E4\uC5B4\uAC00\uC694."}),S.vectors?S.semantic.length?e("div",{class:"mem-rows",children:S.semantic.map($=>e("button",{class:"mem-link",onClick:()=>r($.id),children:[e("span",{class:"mem-link-id",children:$.id}),e("span",{class:"mem-link-title",children:l(w($.id,$.title)||$.id)}),e("small",{children:[$.score,$.strong?" \uB69C\uB837\uD568":"",$.event?` \uAC00\uAE4C\uC6B4 \uC0AC\uAC74: ${$.event}`:" \uC7A5\uBA74 \uAC1C\uC694"]})]},$.id))}):e("span",{class:"field-hint",children:["\uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694",S.semanticError?`: ${S.semanticError}`:"","."]}):e("span",{class:"field-hint",children:"\uAEBC\uC838 \uC788\uC5B4\uC694. \uC124\uC815\uC5D0\uC11C \uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uC815\uD558\uBA74 \uCF1C\uC838\uC694."}),e("span",{class:"field-label",children:"\uB4DC\uBB38 \uB0B1\uB9D0\uB85C \uCC3E\uC740 \uC7A5\uBA74"}),S.direct?e("button",{class:"mem-link",onClick:()=>r(S.direct.id),children:[e("span",{class:"mem-link-id",children:S.direct.id}),e("span",{class:"mem-link-title",children:l(w(S.direct.id,S.direct.title)||S.direct.id)}),e("small",{children:S.direct.hits.join(", ")})]}):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."}),e("span",{class:"field-label",children:"\uC6D0\uBB38\uC5D0\uC11C \uCC3E\uC740 \uB300\uBAA9"}),S.raw.length?S.raw.map(($,V)=>e("div",{class:"mem-quote",children:[e("small",{children:["#",$.number]}),e("span",{class:"mem-quote-text",children:$.text})]},V)):e("span",{class:"field-hint",children:"\uC5C6\uC5B4\uC694."})]})]}),D?D.error?e(se,{title:"\uC65C \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC14\uB098",children:e("p",{class:"mem-note warn",role:"alert",children:["\uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",D.error]})}):B.length||P.length?e(se,{title:"\uC65C \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC14\uB098",hint:b("\uC544\uB798 \uC774\uC720\uB294 \uBCF4\uC5EC \uC8FC\uAE30\uB9CC \uD558\uACE0, \uB2F5\uC7A5\uC5D0 \uB123\uB294 \uAE30\uC5B5\uC758 \uAE00\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694. '\uC911\uC694'\uB294 \uC815\uD574\uC9C4 \uD06C\uAE30 \uC548\uC5D0\uC11C \uBA3C\uC800 \uB123\uACE0, '\uBE7C\uAE30'\uB294 \uC800\uC808\uB85C \uB123\uC9C0 \uC54A\uC544\uC694(\uAE30\uB85D\uC740 \uC9C0\uC6CC\uC9C0\uC9C0 \uC54A\uACE0 \uC11C\uC7AC\uC5D0 \uADF8\uB300\uB85C \uC788\uC5B4\uC694)."),children:[B.map($=>e("div",{class:"mem-reasons",children:[e("span",{class:"field-label",children:[_c[$.section]??$.section," ",e("span",{class:"mem-count",children:$.items.length})]}),$.items.map((V,me)=>e("div",{class:"mem-reason",children:[e("span",{class:"mem-reason-main",children:[e("b",{children:l(V.title)}),V.id&&e("small",{class:"field-hint",children:V.id}),e("span",{class:"mem-tags",children:(V.reasons??[]).map((re,Y)=>e("span",{title:re.why??"",children:e(ne,{tone:re.kind==="pinned"?"ok":void 0,children:re.label})},Y))})]}),V.id&&e($t,{id:V.id})]},V.id??me))]},$.section)),P.length>0&&e("div",{class:"mem-reasons",children:[e("span",{class:"field-label",children:["\uC911\uC694\uD558\uAC70\uB098 \uBE80 \uAC83 \uAC00\uC6B4\uB370 \uC9C0\uAE08 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uB294 \uAC83 ",e("span",{class:"mem-count",children:P.length})]}),P.map($=>e("div",{class:"mem-reason",children:[e("span",{class:"mem-reason-main",children:[e("b",{children:l($.title)}),e("small",{class:"field-hint",children:$.id}),e("span",{class:"mem-tags",children:e(ne,{children:$.state==="pinned"?"\uC911\uC694":"\uBE8C"})})]}),e($t,{id:$.id})]},$.id))]})]}):null:e(se,{title:"\uC65C \uC774 \uAE30\uC5B5\uC774 \uB4E4\uC5B4\uAC14\uB098",children:e("span",{class:"field-hint",children:"\uC77D\uB294 \uC911\u2026"})}),e("span",{class:"field-label",children:b("\uB2F5\uC7A5\uC5D0 \uB123\uB294 \uAE30\uC5B5")}),v?e("pre",{class:"mem-pre",children:v}):e(at,{title:n.enabled?"\uC544\uC9C1 \uB4E4\uC5B4\uAC00\uB294 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694.":b("\uC774 \uBC29\uC740 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694."),children:n.enabled?void 0:"\uADF8\uB798\uC11C {{\uAE30\uC5B5}} \uC790\uB9AC\uC5D0 \uC544\uBB34\uAC83\uB3C4 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694. \uC800\uC7A5\uB41C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC5B4\uC694."})]})}var $s="lite-curate-copy",Ni=["open","closed","facts","arcs","chapters","scenes"],Pi={open:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",closed:"\uB05D\uB09C \uC77C",facts:"\uC54C\uAC8C \uB41C \uC0AC\uC2E4",arcs:"\uD070 \uD750\uB984",chapters:"\uCC55\uD130",scenes:"\uC7A5\uBA74 \xB7 \uC904\uAE30"},ke=t=>t.toLocaleString("ko-KR"),Ms=t=>t instanceof Error?t.message:String(t),Ca=20,Sc={delete:"\uC9C0\uC6B0\uAE30",close:"\uB2EB\uAE30",exclude:"\uD68C\uC0C1\uC5D0\uC11C \uBE7C\uAE30"},$c=["'\uC61B \uC774\uB984'\uC774\uB77C\uACE0 \uC801\uD78C \uACF3\uC744 '\uC0C8 \uC774\uB984'\uC73C\uB85C \uBC14\uAFD4 \uC918.","'\uB0B1\uB9D0'\uC5D0 \uB300\uD55C \uB0B4\uC6A9\uC740 \uC9C0\uC6CC \uC918.","\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC5D0\uC11C '\uB0A8\uAE38 \uC77C 1'\uACFC '\uB0A8\uAE38 \uC77C 2'\uB97C \uC81C\uC678\uD558\uACE0 \uB098\uBA38\uC9C0\uB97C \uB2EB\uC544 \uC918."],Oi=new Map,ji=(t,n)=>`${t}:${n.number}.${n.sentence}`,Mc=(t,n)=>!!t.op||t.lines.some(a=>a.after!==void 0&&(n||!a.off));function An(t,n=!1){return[t.lines?`${n?"\uACE0\uCCD0 \uC4F4":"\uACE0\uCCD0 \uC4F0\uB294"} \uC904 ${ke(t.lines)}\uAC1C`:"",t.names?`${n?"\uBC14\uAFBC":"\uBC14\uAFB8\uB294"} \uC904\uAE30 \uC774\uB984 ${ke(t.names)}\uAC1C`:"",t.drops?`${n?"\uC9C0\uC6B4":"\uC9C0\uC6B0\uB294"} \uC904 ${ke(t.drops)}\uAC1C`:"",t.deletes?`${n?"\uC9C0\uC6B4":"\uC9C0\uC6B0\uB294"} \uC0AC\uC2E4 ${ke(t.deletes)}\uAC1C`:"",t.closes?`${n?"\uB2EB\uC740":"\uB2EB\uB294"} \uC77C ${ke(t.closes)}\uAC1C`:"",t.excludes?b`회상에서 ${n?"\uBE80":"\uBE7C\uB294"} 장면 · 챕터 ${ke(t.excludes)}개`:"",t.quotes?`${n?"\uBE80":"\uBE7C\uB294"} \uB300\uC0AC ${ke(t.quotes)}\uC904`:""].filter(Boolean).join(" \xB7 ")}function Tc(t,n,{skip:a,quotes:s,loose:i,keep:o}){let r={pieces:0,lines:0,names:0,drops:0,deletes:0,closes:0,excludes:0,quotes:0};for(let l of t)if(!(a.has(l.id)||!Mc(l,i))){if(r.pieces++,l.op==="delete"){r.deletes++;continue}l.op==="close"&&r.closes++,l.op==="exclude"&&r.excludes++;for(let m of l.lines)m.after===void 0||m.off&&!i||(m.after===null?r.drops++:l.kind==="line"?r.names++:r.lines++)}if(s)for(let l of n)a.has(l.scene)||(r.quotes+=l.drops.filter(m=>!o.has(ji(l.scene,m))).length);return r}function Ec(t){return t.kind==="scene"?{tab:"scenes",scene:t.id}:t.kind==="chapter"?{tab:"scenes",chapter:t.id}:t.kind==="arc"?{tab:"scenes",arc:t.id}:t.kind==="fact"?{tab:"facts",fact:t.id}:t.kind==="thread"?{tab:"ledger",thread:t.id}:null}function Ac({item:t,on:n,loose:a,onToggle:s}){let{jump:i}=W(),[o,r]=_(!1),l=t.lines.filter(d=>d.after!==void 0),m=t.lines.filter(d=>d.after===void 0),c=o?m:m.slice(0,2),u=Ec(t);return e("div",{class:`mem-sub-card mem-cur-item${n?"":" off"}`,"data-piece":t.id,children:[e("div",{class:"mem-cur-head",children:[e(ha,{label:`${t.id} \uB123\uAE30`,checked:n,onChange:s}),e("span",{class:"mem-cur-title",children:[e("b",{children:t.kind==="line"?"\uC774\uC57C\uAE30 \uC904\uAE30 \uC774\uB984":t.title||t.id}),e("small",{class:"field-hint",children:[t.id," \xB7 ",t.head]})]}),t.op&&e(ne,{tone:"warn",children:Sc[t.op]})]}),l.map(d=>e("div",{class:`mem-cur-line${d.off&&!a?" held":""}`,children:[e("small",{class:"field-hint",children:[d.what,d.off&&e(ne,{children:"\uCC3E\uC744 \uB9D0 \uC5C6\uC74C"})]}),e("s",{children:d.before}),d.after===null?e("span",{class:"mem-cur-gone",children:"\uC774 \uC904\uC744 \uC9C0\uC6CC\uC694"}):e("span",{children:d.after})]},d.key)),c.map(d=>e("div",{class:"mem-cur-line",children:[e("small",{class:"field-hint",children:d.what}),t.op==="delete"?e("s",{children:d.before}):e("span",{children:d.before})]},d.key)),(m.length>2||u)&&e("div",{class:"btn-row",children:[m.length>2&&e("button",{class:"mem-inline",onClick:()=>r(!o),children:o?"\uC811\uAE30":`\uB098\uBA38\uC9C0 ${ke(m.length-2)}\uC904 \uBCF4\uAE30`}),u&&e("button",{class:"mem-inline",onClick:()=>i(u),children:"\uAE30\uC5B5\uC5D0\uC11C \uC5F4\uAE30"})]})]})}function zi(){let{chatId:t,info:n,threads:a,act:s,jump:i,busy:o}=W(),[r,l]=_(null),[m,c]=_(null),[u,d]=_(null),[f,p]=_(""),[g,v]=_(""),[k,w]=_(Ca),[D,S]=_(0),y=Ae(t);y.current=t;let x=We(n),A=L=>{y.current===t&&(l(L),c(null))},[T,M]=_([]),[P,B]=_(()=>{try{return localStorage.getItem($s)==="1"}catch{return!1}}),$=L=>{B(L);try{L?localStorage.setItem($s,"1"):localStorage.removeItem($s)}catch{}};Z(()=>{mn().then(M).catch(()=>M([]))},[]);let V=L=>L.model?`${L.name} (${L.model})`:L.name,me=r?.uses?.own&&T.some(L=>L.id===r.uses.own)?r.uses.own:"",re=T.find(L=>L.id===r?.uses?.memory)??null,Y=async L=>{try{await E.post("/settings/lite-curate-connection",{connection:L}),oe(L?"AI \uC815\uB9AC\uB294 \uC774\uC81C \uC774 \uC5F0\uACB0\uC744 \uC368\uC694.":"AI \uC815\uB9AC\uB294 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC744 \uADF8\uB300\uB85C \uC368\uC694."),await ee()}catch(te){oe(te instanceof Error?te.message:String(te),"error")}},ee=(L=!0)=>E.get(ie(t,`/curate${L?"":"?full=0"}`)).then(A).catch(te=>y.current===t&&c(Ms(te)));Z(()=>{l(null),w(Ca),ee()},[t]);let q=r?.draft??null,Q=r?.job?.state==="running",N=async L=>{if(y.current===t){if(L.job?.state==="running"){l(L);return}await ee(),L.draft?.error?oe("\uBC1B\uC544 \uC624\uB2E4\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uAE4C\uB2ED\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.","error"):oe(L.draft?.state==="stopped"?"\uBC1B\uC544 \uC624\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uBC1B\uC740 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC5B4\uC694.":"\uACE0\uCE60 \uACF3\uC744 \uB2E4 \uBC1B\uC544 \uC654\uC5B4\uC694.")}};Z(()=>{if(!Q)return;let L=window.setTimeout(()=>{E.get(ie(t,"/curate?full=0")).then(N).catch(()=>S(te=>te+1))},1500);return()=>window.clearTimeout(L)},[r,Q,t,D]);let le=q?.plan?.find.join(", ")??"";Z(()=>v(le),[q?.id,le]),Z(()=>w(Ca),[q?.id,q?.state]);let H=async(L,te,ze={})=>{d(L);try{let we=await E.post(ie(t,`/curate${te}`),ze);return A(we),we}catch(we){return oe(Ms(we),"error"),null}finally{d(null)}},fe=async(L,te,ze={})=>{d(L);try{await E.post(ie(t,`/curate${te}`),ze),await N(await E.get(ie(t,"/curate?full=0")))}catch(we){oe(Ms(we),"error"),ee()}finally{d(null)}},F=q?Oi.get(q.id)??Oi.set(q.id,{skip:new Set,quotes:!0,loose:!1,keep:new Set}).get(q.id):null,ce=L=>{F&&(L(F),S(te=>te+1))},ve=q?.proposal?.items??[],Fe=q?.proposal?.quotes??[],be=q?.proposal?.summary??null,qe=F?Tc(ve,Fe,F):null,C=!!u||o,R=async()=>{let L=f.trim();L&&await H("plan","/plan",{ask:L})},U=async()=>{let L=q?.ask??"";q?.proposal&&!await ae("\uC774 \uBD80\uD0C1\uC744 \uBC84\uB9B4\uAE4C\uC694?",{body:"\uBC1B\uC544 \uC628 \uACE0\uCE60 \uACF3\uB3C4 \uAC19\uC774 \uBC84\uB824\uC694. \uAE30\uC5B5\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694.",ok:"\uBC84\uB9AC\uAE30",danger:!0})||await H("clear","/clear")&&p(L)},xe=async()=>{if(!q||!F||!qe)return;let L=An(qe);!L||!await ae("\uACE0\uB978 \uAC83\uC744 \uAE30\uC5B5\uC5D0 \uB123\uC744\uAE4C\uC694?",{body:`${L}. ${P?"\uB123\uAE30 \uC804\uC5D0 \uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACA8\uC11C, \uB123\uC740 \uB4A4\uC5D0 \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694.":"\uC0AC\uBCF8\uC744 \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC11C \uB123\uC740 \uB4A4\uC5D0\uB294 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uCDE8\uC18C\uD558\uACE0 '\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uCF1C \uC8FC\uC138\uC694."}`,ok:"\uB123\uAE30"})||(d("apply"),await s(async()=>A(await E.post(ie(t,"/curate/apply"),{skip:[...F.skip],quotes:F.quotes,loose:F.loose,keep:[...F.keep],copy:P})),"\uAE30\uC5B5\uC5D0 \uB123\uC5C8\uC5B4\uC694.",["info","store","threads","conflicts","world"]),d(null),ee())},X=async()=>{let L=q?.applied?.snapshot;if(!q||!L||!await ae("\uC815\uB9AC\uD558\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:b("\uB123\uAE30 \uC9C1\uC804\uC5D0 \uB0A8\uAE34 \uC0AC\uBCF8\uC73C\uB85C \uC774 \uBC29\uC758 \uAE30\uC5B5\uC774 \uD1B5\uC9F8\uB85C \uB3CC\uC544\uAC00\uC694. \uB123\uC740 \uB4A4\uC5D0 \uC0C8\uB85C \uC313\uC778 \uAE30\uC5B5\uC774 \uC788\uC73C\uBA74 \uADF8\uAC83\uB3C4 \uADF8\uB54C\uB85C \uB3CC\uC544\uAC00\uACE0, \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uC77D\uC5B4\uC694. \uC9C0\uAE08 \uBAA8\uC2B5\uC73C\uB85C\uB294 \uBC31\uC5C5 \uD0ED\uC758 '\uB123\uAE30 \uB418\uB3CC\uB9AC\uAE30'\uB85C \uD55C \uBC88 \uB3CC\uC544\uC62C \uC218 \uC788\uC5B4\uC694."),ok:"\uB418\uB3CC\uB9AC\uAE30",danger:!0}))return;d("undo");let ze=await s(async()=>{await E.post(O(t,`/lite/snapshots/${ye(L)}/restore`)),A(await E.post(ie(t,"/curate/reopen")))},"\uC815\uB9AC\uD558\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694. \uACE0\uCE60 \uACF3\uC740 \uADF8\uB300\uB85C \uB0A8\uACA8 \uB480\uC5B4\uC694.",["info","store","threads","conflicts","world"]);d(null),ze||ee()};if(!r)return m?e("p",{class:"mem-note warn",children:["AI \uC815\uB9AC\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. ",m]}):e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let Ce=Ni.reduce((L,te)=>L+(r.sizes[te]??0),0),Te=r.connection?x||r.busy?b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4(\uB610\uB294 \uBA48\uCD98 \uB4A4)\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694."):"":"\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC815\uD574 \uC8FC\uC138\uC694 (\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5).";if(!q)return e(z,{children:[e(se,{title:"AI\uC5D0\uAC8C \uAE30\uC5B5 \uC815\uB9AC \uBD80\uD0C1\uD558\uAE30",hint:b("\uC9C0\uC6B0\uAC70\uB098 \uACE0\uCE60 \uAC83\uC744 \uB9D0\uB85C \uC801\uC73C\uBA74, \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC774 \uBC29\uC758 \uAE30\uC5B5\uB9CC \uC77D\uACE0 \uACE0\uCE60 \uACF3\uC744 \uC801\uC5B4 \uC640\uC694. \uB123\uAE30 \uC804\uC5D0 \uBC14\uAFB8\uAE30 \uC804\uACFC \uD6C4\uB97C \uBCF4\uC5EC \uC8FC\uACE0, \uACE0\uB978 \uAC83\uB9CC \uB123\uC5B4\uC694."),children:Ce?e(z,{children:[e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uBD80\uD0C1"}),e("textarea",{class:"textarea mem-area",rows:4,value:f,maxLength:r.limit.askChars,placeholder:"\uBB34\uC5C7\uC744 \uC9C0\uC6B0\uAC70\uB098 \uACE0\uCE60\uC9C0 \uC801\uC5B4 \uC8FC\uC138\uC694. \uCC3E\uC744 \uB9D0\uC740 \uB530\uC634\uD45C\uB85C \uBB36\uC73C\uBA74 \uB354 \uC815\uD655\uD574\uC694.",onInput:L=>p(L.target.value)}),e("span",{class:"field-hint",children:[ke(f.length),"/",ke(r.limit.askChars),"\uC790"]})]}),e("span",{class:"field-label",children:"\uC774\uB807\uAC8C \uC801\uC744 \uC218 \uC788\uC5B4\uC694"}),e("div",{class:"mem-cur-examples",children:$c.map(L=>e("button",{class:"mem-cur-example",onClick:()=>p(L),children:L},L))}),r.uses&&e(pe,{label:"AI \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0",value:me,options:[["",`\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0 \uADF8\uB300\uB85C${re?` (${V(re)})`:""}`],...T.map(L=>[L.id,V(L)])],onChange:L=>{Y(L)},hint:r.uses.own&&!me?"\uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC9C0\uC6CC\uC838\uC11C \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC744 \uC368\uC694.":"\uBD80\uD0C1\uC744 \uC77D\uACE0(\uCC3E\uC544\uBCF4\uAE30) \uACE0\uCE60 \uACF3\uC744 \uC801\uC5B4 \uC624\uB294 \uC77C\uC5D0\uB9CC \uC368\uC694. \uB354 \uB611\uB611\uD55C \uBAA8\uB378\uC744 \uACE0\uB974\uBA74 \uACE0\uCE5C \uAE00\uC774 \uB098\uC544\uC9C0\uACE0, \uADF8\uB9CC\uD07C \uAC12\uC774 \uB4E4\uC5B4\uC694. \uC7A5\uBA74 \uC815\uB9AC \uAC19\uC740 \uB2E4\uB978 \uAE30\uC5B5 \uC77C\uC740 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0 \uADF8\uB300\uB85C\uC608\uC694."}),r.connection?Te&&e("p",{class:"mem-note",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uCC3E\uC544\uBCF4\uAE30\uB294 \uD560 \uC218 \uC788\uACE0, \uACE0\uCE60 \uACF3 \uBC1B\uC544 \uC624\uAE30\uC640 \uB123\uAE30\uB294 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4(\uB610\uB294 \uBA48\uCD98 \uB4A4)\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}):e("p",{class:"mem-note warn",children:Te}),e("div",{class:"btn-row",children:e("button",{class:"btn primary",disabled:C||!f.trim()||!r.connection,onClick:()=>{R()},children:[e(j,{name:"search"}),u==="plan"?"\uBD80\uD0C1\uC744 \uC77D\uB294 \uC911\u2026":"\uCC3E\uC544\uBCF4\uAE30"]})}),e("span",{class:"field-hint",children:"\uCC3E\uC544\uBCF4\uAE30\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC11C \uC5B4\uB514\uB97C \uC77D\uC744\uC9C0 \uC815\uD574\uC694. \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694."})]}):e("p",{class:"mem-note",children:b("\uC774 \uBC29\uC5D0\uB294 \uC544\uC9C1 \uC815\uB9AC\uD560 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694.")})}),e(se,{title:"\uD560 \uC218 \uC788\uB294 \uAC83",open:!1,children:e("ul",{class:"mem-list",children:[e("li",{children:b("\uC7A5\uBA74 \xB7 \uCC55\uD130 \xB7 \uD070 \uD750\uB984\uC758 \uAE00(\uC81C\uBAA9, \uC694\uC57D, \uC0AC\uAC74, \uD68C\uC0C1\u2026)\uACFC \uC54C\uAC8C \uB41C \uC0AC\uC2E4, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC758 \uAE00\uC744 \uACE0\uCCD0 \uC4F0\uAC70\uB098 \uC904\uC744 \uC9C0\uC6CC\uC694.")}),e("li",{children:b("\uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC744 \uD1B5\uC9F8\uB85C \uC9C0\uC6B0\uACE0, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uB2EB\uACE0, \uC7A5\uBA74 \xB7 \uCC55\uD130\uB97C \uD68C\uC0C1\uC5D0\uC11C \uBE7C\uC694.")}),e("li",{children:"\uB300\uC0AC\uB294 \uC6D0\uBB38 \uADF8\uB300\uB85C\uB77C \uACE0\uCCD0 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uCC3E\uC744 \uB9D0\uC774 \uB4E0 \uB300\uC0AC\uB97C \uBE84\uC9C0\uB9CC \uACE0\uB97C \uC218 \uC788\uACE0(\uB300\uC0AC\uB9C8\uB2E4 \uB0A8\uAE38 \uC218 \uC788\uC5B4\uC694), \uC0AC\uAC74\uC744 \uC9C0\uC6CC\uB3C4 \uADF8 \uC0AC\uAC74\uC758 \uB2E4\uB978 \uB300\uC0AC\uB294 \uC7A5\uBA74\uC5D0 \uB0A8\uACA8\uC694."}),e("li",{children:"\uC0AC\uB78C \uC774\uB984 \uCE78(\uB4F1\uC7A5, \uB9D0\uD55C \uC0AC\uB78C)\uC740 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694. \uADF8\uAC74 \uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC\uC5D0\uC11C \uD574\uC694."}),e("li",{children:b("\uCC44\uD305 \uBA54\uC2DC\uC9C0\uB294 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC544\uC694.")})]})})]});let Oe=e("p",{class:"mem-note mem-cur-ask",children:[e("small",{class:"field-hint",children:"\uBD80\uD0C1"}),e("span",{children:q.ask})]});if(q.state==="planned"){let L=q.counts,te=(we,I)=>{H("count","/count",{layers:{[we]:I}})},ze=g.trim()!==le;return e(z,{children:[e(se,{title:"\uC77D\uC744 \uACF3",tools:e(ne,{children:q.plan.by==="rule"?"\uADDC\uCE59\uC73C\uB85C \uC815\uD568":"AI\uAC00 \uC815\uD568"}),children:[Oe,q.plan.say&&e("span",{class:"field-hint",children:["\uC774\uB807\uAC8C \uC774\uD574\uD588\uC5B4\uC694: ",q.plan.say]}),q.plan.by==="rule"&&e("p",{class:"mem-note warn",children:"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uC77D\uC744 \uACF3\uC744 \uC815\uD558\uC9C0 \uBABB\uD574\uC11C \uADDC\uCE59\uC73C\uB85C \uC815\uD588\uC5B4\uC694 (\uB530\uC634\uD45C \uC548\uC758 \uB9D0\uC744 \uCC3E\uC744 \uB9D0\uB85C). \uC544\uB798\uC5D0\uC11C \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694."}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uCC3E\uC744 \uB9D0"}),e("div",{class:"mem-alias-row",children:[e("input",{class:"input",value:g,placeholder:"\uC27C\uD45C\uB85C \uB098\uB220 \uC801\uC5B4\uC694",onInput:we=>v(we.target.value)}),e("button",{class:"btn small",disabled:C||!ze,onClick:()=>{H("count","/count",{find:g})},children:"\uB2E4\uC2DC \uC138\uAE30"})]}),e("span",{class:"field-hint",children:["\uC774 \uB9D0\uC774 \uB4E0 \uC870\uAC01\uB9CC \uACE8\uB77C \uC77D\uD600\uC694. \uB450 \uAE00\uC790\uBD80\uD130, ",ke(r.limit.maxTerms),"\uAC1C\uAE4C\uC9C0. \uBC14\uAFB8\uB294 \uBD80\uD0C1\uC774\uBA74 \uBC14\uB00C\uAE30 \uC804 \uB9D0\uB9CC \uC801\uC5B4\uC694."]})]}),e("span",{class:"field-label",children:"\uC5B4\uB514\uB97C \uC77D\uD790\uAE4C\uC694"}),e("div",{class:"mem-cur-layers",children:Ni.map(we=>{let I=L?.layers[we]??{total:r.sizes[we]??0,hit:0,picked:0},G=q.plan.layers[we];return I.total?e("div",{class:"mem-cur-layer","data-layer":we,children:[e("span",{children:[e("b",{children:b(Pi[we])}),e("small",{class:"field-hint",children:G==="none"?`\uC77D\uC9C0 \uC54A\uC544\uC694 (\uC804\uCCB4 ${ke(I.total)}\uAC1C)`:G==="all"?`\uC804\uCCB4 ${ke(I.total)}\uAC1C\uB97C \uC77D\uC5B4\uC694`:`\uCC3E\uC744 \uB9D0\uC774 \uB4E0 ${ke(I.hit)}\uAC1C\uB97C \uC77D\uC5B4\uC694 (\uC804\uCCB4 ${ke(I.total)}\uAC1C)`})]}),e(ga,{label:`${b(Pi[we])} \uC77D\uB294 \uBC29\uC2DD`,value:G,options:[["find","\uCC3E\uC744 \uB9D0\uB9CC"],["all","\uC804\uBD80"],["none","\uC548 \uC77D\uC74C"]],onChange:ue=>ue!==G&&!C&&te(we,ue)})]},we):null})}),!q.plan.find.length&&e("span",{class:"field-hint",children:"\uCC3E\uC744 \uB9D0\uC774 \uC5C6\uC73C\uBA74 '\uCC3E\uC744 \uB9D0\uB9CC'\uC740 \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694 ('\uC548 \uC77D\uC74C'\uC774 \uB3FC\uC694)."}),L&&e("p",{class:`mem-note${L.over?" warn":""}`,children:[L.pieces?e("span",{children:["\uC870\uAC01 ",ke(L.pieces),"\uAC1C(\uAE00 ",ke(L.chars),"\uC790)\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C ",e("b",{children:[ke(L.calls),"\uBC88"]}),"\uC5D0 \uB098\uB220 \uBCF4\uC5EC \uC918\uC694."]}):e("span",{children:"\uC77D\uD790 \uC870\uAC01\uC774 \uC5C6\uC5B4\uC694. \uCC3E\uC744 \uB9D0\uC774\uB098 \uC77D\uC744 \uACF3\uC744 \uBC14\uAFD4 \uC8FC\uC138\uC694."}),L.quotes.lines>0&&e("span",{children:["\uCC3E\uC744 \uB9D0\uC774 \uB4E0 \uB300\uC0AC\uB294 ",ke(L.quotes.lines),"\uC904(\uC7A5\uBA74 ",ke(L.quotes.scenes),"\uAC1C)\uC774\uC5D0\uC694. \uB300\uC0AC\uB294 \uC77D\uD788\uC9C0 \uC54A\uACE0, \uB123\uC744 \uB54C \uBE84\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694."]}),L.over&&e("span",{children:["\uD55C \uBC88\uC5D0 \uC77D\uD790 \uC218 \uC788\uB294 \uC591(",ke(r.limit.maxChars),"\uC790)\uC744 \uB118\uC5B4\uC694. \uCC3E\uC744 \uB9D0\uC744 \uC801\uAC70\uB098 \uC77D\uC744 \uACF3\uC744 \uC904\uC5EC \uC8FC\uC138\uC694."]})]}),Te&&e("p",{class:"mem-note warn",children:Te}),e("span",{class:"field-hint",children:"\uBC1B\uC544 \uC640\uB3C4 \uAE30\uC5B5\uC740 \uC544\uC9C1 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFB8\uAE30 \uC804\uACFC \uD6C4\uB97C \uBCF4\uACE0 \uB123\uC744 \uAC83\uC744 \uACE8\uB77C\uC694."})]}),e("div",{class:"mem-bulk mem-cur-bar",children:[e("span",{children:L?L.pieces?`\uC870\uAC01 ${ke(L.pieces)}\uAC1C \xB7 \uAE30\uC5B5 \uBAA8\uB378 \uD638\uCD9C ${ke(L.calls)}\uBC88`:L.quotes.lines?`\uC77D\uD790 \uC870\uAC01\uC740 \uC5C6\uACE0, \uBE84 \uC218 \uC788\uB294 \uB300\uC0AC ${ke(L.quotes.lines)}\uC904`:"\uC77D\uD790 \uC870\uAC01\uC774 \uC5C6\uC5B4\uC694":"\uC138\uB294 \uC911\u2026"}),e("button",{class:"btn small ghost",disabled:C,onClick:()=>{U()},children:"\uBD80\uD0C1 \uB2E4\uC2DC \uC4F0\uAE30"}),e("button",{class:"btn primary small",disabled:C||!!Te||!L||L.over||!L.pieces&&!L.quotes.lines,onClick:()=>{fe("run","/run")},children:[e(j,{name:"wand"}),u==="run"?"\uC2DC\uC791\uD558\uB294 \uC911\u2026":"\uACE0\uCE60 \uACF3 \uBC1B\uC544 \uC624\uAE30"]})]})]})}if(Q){let L=r.job,te=L.total?Math.round(L.done/L.total*100):0;return e(z,{children:e(se,{title:"\uACE0\uCE60 \uACF3\uC744 \uBC1B\uC544 \uC624\uB294 \uC911",children:[Oe,e("div",{class:"mem-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":L.total,"aria-valuenow":L.done,children:e("span",{style:{width:`${te}%`}})}),e("span",{class:"field-hint",children:["\uBB36\uC74C ",ke(L.done),"/",ke(L.total)," \xB7 \uAE30\uC5B5 \uBAA8\uB378 \uD638\uCD9C ",ke(L.calls),"\uBC88",be?` \xB7 \uC9C0\uAE08\uAE4C\uC9C0 \uACE0\uCE60 \uC870\uAC01 ${ke(be.pieces)}\uAC1C`:""]}),e("div",{class:"btn-row",children:e("button",{class:"btn",disabled:u==="stop",onClick:()=>{fe("stop","/stop")},children:[e(j,{name:"stop"}),u==="stop"?"\uBA48\uCD94\uB294 \uC911\u2026":"\uBA48\uCD94\uAE30"]})}),e("span",{class:"field-hint",children:"\uB2E4\uB978 \uD0ED\uC744 \uBCF4\uAC70\uB098 \uC11C\uC7AC\uB97C \uB2EB\uC544\uB3C4 \uACC4\uC18D \uBC1B\uC544 \uC640\uC694. \uBA48\uCD94\uBA74 \uBC1B\uC740 \uB370\uAE4C\uC9C0 \uB0A8\uACE0, \uC774\uC5B4\uC11C \uBC1B\uC744 \uC218 \uC788\uC5B4\uC694."})]})})}if(q.state==="applied"&&q.applied){let L=q.applied,te=q.left,ze=An(L.counts,!0),we=te&&(te.lines||te.quotes||te.evidence||te.names);return e(z,{children:e(se,{title:"\uAE30\uC5B5\uC5D0 \uB123\uC5C8\uC5B4\uC694",children:[Oe,e("p",{class:"mem-note",children:[e("span",{children:ze||"\uBC14\uB010 \uAC83\uC774 \uC5C6\uC5B4\uC694."}),L.skipped>0&&e("span",{children:["\uBC1B\uC544 \uC628 \uB4A4\uC5D0 \uAE00\uC774 \uB2EC\uB77C\uC9C4 ",ke(L.skipped),"\uACF3\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC558\uC5B4\uC694."]}),L.held>0&&e("span",{children:["\uCC3E\uC744 \uB9D0\uC774 \uC5C6\uB294 \uC904 ",ke(L.held),"\uAC1C\uB294 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694."]}),L.left>0&&e("span",{children:["\uACE0\uB974\uC9C0 \uC54A\uC740 \uC870\uAC01 ",ke(L.left),"\uAC1C\uB294 \uADF8\uB300\uB85C\uC608\uC694."]})]}),we?e(z,{children:[e("span",{class:"field-label",children:"\uCC3E\uC744 \uB9D0\uC774 \uC544\uC9C1 \uB0A8\uC740 \uACF3"}),e("ul",{class:"mem-list",children:[te.lines>0&&e("li",{children:["\uACE0\uCE60 \uC218 \uC788\uB294 \uAE00 ",ke(te.lines),"\uC904 (",te.pieces.slice(0,12).join(", "),te.pieces.length>12?" \u2026":"","). \uACE0\uB974\uC9C0 \uC54A\uC558\uAC70\uB098 AI\uAC00 \uADF8\uB300\uB85C \uB454 \uACF3\uC774\uC5D0\uC694. \uAC19\uC740 \uBD80\uD0C1\uC744 \uD55C \uBC88 \uB354 \uD558\uBA74 \uB0A8\uC740 \uC870\uAC01\uB9CC \uC77D\uD600\uC694."]}),te.quotes>0&&e("li",{children:["\uB300\uC0AC ",ke(te.quotes),"\uC904. \uB300\uC0AC\uB294 \uC6D0\uBB38 \uADF8\uB300\uB85C\uB77C \uBE7C\uAE30\uB9CC \uD560 \uC218 \uC788\uC5B4\uC694."]}),te.evidence>0&&e("li",{children:["\uADFC\uAC70 \uBB38\uC7A5 ",ke(te.evidence),b("\uAC1C. \uD654\uBA74\uC5D0\uB9CC \uBCF4\uC774\uACE0 \uB2F5\uC7A5\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694.")]}),te.names>0&&e("li",{children:["\uC0AC\uB78C \uC774\uB984 \uCE78 ",ke(te.names),"\uACF3."," ",e("button",{class:"mem-inline",onClick:()=>i({tab:"names"}),children:"\uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC"}),"\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694."]})]})]}):q.plan.find.length>0&&e("span",{class:"field-hint",children:["\uCC3E\uC744 \uB9D0(",q.plan.find.join(", "),b(")\uC740 \uC774\uC81C \uB2F5\uC7A5\uC5D0 \uB4E4\uC5B4\uAC00\uB294 \uAE30\uC5B5\uC5D0 \uB0A8\uC544 \uC788\uC9C0 \uC54A\uC544\uC694.")]}),e("span",{class:"field-hint",children:b("\uCC44\uD305 \uBA54\uC2DC\uC9C0\uB294 \uADF8\uB300\uB85C\uC608\uC694. \uC9C0\uB09C \uBA54\uC2DC\uC9C0 \uC6D0\uBB38\uC774 \uD68C\uC0C1\uC73C\uB85C \uB4E4\uC5B4\uAC08 \uB54C\uB294 \uC608\uC804 \uB9D0\uC774 \uBCF4\uC77C \uC218 \uC788\uC5B4\uC694. \uAE30\uC5B5\uC744 \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD558\uBA74 \uC774\uBC88\uC5D0 \uACE0\uCE5C \uAC83\uC740 \uC0AC\uB77C\uC838\uC694.")}),e("div",{class:"btn-row",children:[e("button",{class:"btn primary",disabled:C,onClick:()=>{H("clear","/clear").then(I=>I&&p(""))},children:"\uC0C8 \uBD80\uD0C1 \uC4F0\uAE30"}),e("button",{class:"btn",disabled:C||!L.snapshot||x,onClick:()=>{X()},children:[e(j,{name:"undo"}),u==="undo"?"\uB418\uB3CC\uB9AC\uB294 \uC911\u2026":"\uB418\uB3CC\uB9AC\uAE30"]})]}),!L.snapshot&&e("span",{class:"field-hint",children:"\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8\uC744 \uB0A8\uAE30\uC9C0 \uC54A\uC544\uC11C \uC5EC\uAE30\uC11C\uB294 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB2E4\uC74C\uC5D0 \uB418\uB3CC\uB9B4 \uC218 \uC788\uAC8C \uD558\uB824\uBA74 \uB123\uAE30 \uC804\uC5D0 '\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30'\uB97C \uCF1C \uC8FC\uC138\uC694."})]})})}let Le=q.state!=="ready",mt=!ve.length&&!Fe.length,it=new Set(ve.filter(L=>L.op==="close"&&!F.skip.has(L.id)).map(L=>L.id)),_e=it.size&&!Le&&a?a.filter(L=>L.status==="open"&&!L.plan&&!L.mergedInto&&!it.has(L.id)):[],Ne=ve.slice(0,k),pt=ve.length>0&&ve.every(L=>!F.skip.has(L.id));return e(z,{children:[e(se,{title:Le?"\uBC1B\uC740 \uB370\uAE4C\uC9C0\uC758 \uACE0\uCE60 \uACF3":"\uACE0\uCE60 \uACF3",count:be?`\uC870\uAC01 ${ke(be.pieces)}\uAC1C`:void 0,children:[Oe,Le&&e("p",{class:"mem-note warn",children:[e("span",{children:q.error?q.error:"\uBC1B\uC544 \uC624\uB2E4\uAC00 \uBA48\uCDC4\uC5B4\uC694."}),be&&be.read>0&&e("span",{children:["\uC870\uAC01 ",ke(be.read),"\uAC1C\uAE4C\uC9C0 \uC77D\uC5C8\uC5B4\uC694. \uC774\uC5B4\uC11C \uBC1B\uC73C\uBA74 \uC77D\uC740 \uC870\uAC01\uC740 \uB2E4\uC2DC \uC77D\uD788\uC9C0 \uC54A\uC544\uC694."]})]}),be&&(be.rejected>0||be.failed>0)&&e("span",{class:"field-hint",children:[be.rejected>0?`\uBC1B\uC744 \uC218 \uC5C6\uB294 \uACE0\uCE68 ${ke(be.rejected)}\uAC1C\uB294 \uBC84\uB838\uC5B4\uC694 (\uC5C6\uB294 \uC904, \uC9C0\uC6B8 \uC218 \uC5C6\uB294 \uC904, \uB108\uBB34 \uAE34 \uAE00 \uAC19\uC740 \uAC83). `:"",be.failed>0?`\uC870\uAC01 ${ke(be.failed)}\uAC1C\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC758 \uB2F5\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694.`:""]}),mt?e("p",{class:"mem-note",children:Le?"\uC544\uC9C1 \uBC1B\uC740 \uACE0\uCE60 \uACF3\uC774 \uC5C6\uC5B4\uC694.":"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE0\uCE60 \uACF3\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uBD80\uD0C1\uC744 \uB354 \uB610\uB837\uD558\uAC8C \uC801\uAC70\uB098, \uCC3E\uC744 \uB9D0\uACFC \uC77D\uC744 \uACF3\uC744 \uBC14\uAFD4 \uBCF4\uC138\uC694."}):e(z,{children:[Fe.length>0&&be&&e("div",{class:"mem-cur-opt",children:[e(va,{label:`\uCC3E\uC744 \uB9D0\uC774 \uB4E0 \uB300\uC0AC ${ke(be.quotes)}\uC904 \uBE7C\uAE30`,sub:"\uB300\uC0AC\uB294 \uC6D0\uBB38\uC774\uB77C \uACE0\uCCD0 \uC4F0\uC9C0 \uC54A\uACE0 \uBE7C\uAE30\uB9CC \uD574\uC694. \uCC3E\uC744 \uB9D0\uC774 \uB2E4\uB978 \uB0B1\uB9D0 \uC18D\uC5D0 \uB4E0 \uB300\uC0AC\uB3C4 \uC7A1\uD788\uB2C8, \uB0A8\uAE38 \uB300\uC0AC\uB294 \uCCB4\uD06C\uB97C \uD480\uC5B4 \uC8FC\uC138\uC694.",checked:F.quotes,onChange:L=>ce(te=>te.quotes=L)}),e("details",{class:`mem-cur-quotes${F.quotes?"":" held"}`,open:be.quotes<=12,children:[e("summary",{class:"mem-inline",children:"\uBE7C\uB294 \uB300\uC0AC \uBCF4\uAE30"}),Fe.map(L=>e("div",{class:`mem-cur-line${F.skip.has(L.scene)?" held":""}`,children:[e("small",{class:"field-hint",children:[L.scene," ",L.title]}),L.drops.map(te=>{let ze=ji(L.scene,te),we=!F.keep.has(ze);return e("span",{class:"mem-cur-quote",children:[e(ha,{label:`${L.scene}\uC758 \uB300\uC0AC \uBE7C\uAE30: ${te.text.slice(0,30)}`,checked:we,onChange:()=>ce(I=>we?I.keep.add(ze):I.keep.delete(ze))}),we?e("s",{children:te.text}):e("span",{children:te.text})]},ze)})]},L.scene))]})]}),be&&be.off>0&&e("div",{class:"mem-cur-opt",children:e(va,{label:`\uCC3E\uC744 \uB9D0\uC774 \uC5C6\uB294 \uC904 ${ke(be.off)}\uAC1C\uB3C4 \uB123\uAE30`,sub:"AI\uAC00 \uCC3E\uC744 \uB9D0\uC774 \uC5C6\uB294 \uC904\uB3C4 \uACE0\uCCD0 \uC654\uC5B4\uC694. '\uCC3E\uC744 \uB9D0 \uC5C6\uC74C' \uD45C\uC2DC\uAC00 \uBD99\uC740 \uC904\uC774\uC5D0\uC694. \uB044\uBA74 \uADF8 \uC904\uC740 \uB123\uC9C0 \uC54A\uC544\uC694.",checked:F.loose,onChange:L=>ce(te=>te.loose=L)})}),e("div",{class:"mem-cur-opt",children:e(va,{label:"\uB123\uAE30 \uC804\uC5D0 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30",sub:"\uCF1C\uBA74 \uB123\uAE30 \uC9C1\uC804\uC758 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACA8\uC11C, \uB123\uC740 \uB4A4\uC5D0 '\uB418\uB3CC\uB9AC\uAE30'\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694. \uB044\uBA74 \uB123\uC740 \uAC83\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",checked:P,onChange:$})}),it.size>0&&!Le&&a&&e("p",{class:"mem-note mem-cur-stay",children:_e.length?e("span",{children:["\uB2EB\uC9C0 \uC54A\uACE0 \uC5F4\uC5B4 \uB450\uB294 \uC77C ",ke(_e.length),"\uAC1C: ",_e.slice(0,8).map(L=>L.title).join(" \xB7 "),_e.length>8?` \u2026 \uC678 ${ke(_e.length-8)}\uAC1C`:""]}):e("span",{children:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uBAA8\uB450 \uB2EB\uC544\uC694. \uC5F4\uC5B4 \uB450\uB294 \uC77C\uC774 \uC5C6\uC5B4\uC694."})}),ve.length>0&&e("div",{class:"btn-row",children:[e("button",{class:"btn small ghost",onClick:()=>ce(L=>pt?ve.forEach(te=>L.skip.add(te.id)):L.skip.clear()),children:pt?"\uBAA8\uB450 \uBE7C\uAE30":"\uBAA8\uB450 \uACE0\uB974\uAE30"}),e("span",{class:"field-hint",children:"\uC870\uAC01\uB9C8\uB2E4 \uB123\uC744\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694."})]}),e("div",{class:"mem-rows",children:Ne.map(L=>e(Ac,{item:L,on:!F.skip.has(L.id),loose:F.loose,onToggle:()=>ce(te=>te.skip.has(L.id)?te.skip.delete(L.id):te.skip.add(L.id))},L.id))}),ve.length>k&&e("button",{class:"btn small",onClick:()=>w(k+Ca*2),children:["\uB354 \uBCF4\uAE30 (\uB0A8\uC740 ",ke(ve.length-k),"\uAC1C)"]})]}),(x||r.busy)&&e("p",{class:"mem-note warn",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uB123\uAE30\uC640 \uC774\uC5B4\uC11C \uBC1B\uAE30\uB294 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4(\uB610\uB294 \uBA48\uCD98 \uB4A4)\uC5D0 \uD560 \uC218 \uC788\uC5B4\uC694.")}),Le&&!r.connection&&e("p",{class:"mem-note warn",children:"\uC774\uC5B4\uC11C \uBC1B\uC73C\uB824\uBA74 \uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uBA3C\uC800 \uC815\uD574 \uC8FC\uC138\uC694 (\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5)."})]}),e("div",{class:"mem-bulk mem-cur-bar",children:[e("span",{children:qe&&An(qe)?An(qe):"\uB123\uC744 \uAC83\uC744 \uACE8\uB77C \uC8FC\uC138\uC694"}),e("button",{class:"btn small ghost",disabled:C,onClick:()=>{U()},children:"\uBC84\uB9AC\uAE30"}),Le&&e("button",{class:"btn small",disabled:C||!!Te,onClick:()=>{fe("run","/run",{resume:!0})},children:"\uC774\uC5B4\uC11C \uBC1B\uAE30"}),e("button",{class:"btn primary small",disabled:C||x||r.busy||!qe||!An(qe),onClick:()=>{xe()},children:[e(j,{name:"check"}),"\uB123\uAE30"]})]})]})}var Dc=["all","blank","name","other","cross","manual","soft","turn"],Bi={none:"\uAE30\uC900 \uC5C6\uC74C",split:"\uC55E\uB4A4\uAC00 \uC5C7\uAC08\uB9BC",crowd:"\uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uC74C",stop:"\uBB38\uB2E8 \uC548\uC774 \uC5C7\uAC08\uB9BC",mixed:"\uC11C\uC220\uC774 \uC11E\uC778 \uBB38\uB2E8",mine:"\uB0B4 \uAE00",alone:"\uC774\uC5B4\uC9C0\uB294 \uB300\uC0AC \uC5C6\uC74C",paragraph:"\uBB38\uB2E8\uC744 \uBABB \uB098\uB214",stale:"\uC6D0\uBB38\uC5D0\uC11C \uBABB \uCC3E\uC74C",ruled:"\uC774\uB984\uD45C \xB7 \uC606 \uC11C\uC220"},Lc=t=>`${Bi[t.r]??t.r}${t.r==="crowd"&&t.n?.length?`(${t.n.join(", ")})`:""}`,Ic=100,he=t=>t.toLocaleString("ko-KR"),Hi=t=>`lite-quote-review:${t}`,Ts=new Map;function Rc(t){try{let n=JSON.parse(localStorage.getItem(Hi(t))||"null");if(n&&typeof n=="object")return{filter:Dc.includes(n.filter)?n.filter:"all",by:typeof n.by=="string"?n.by:null,from:typeof n.from=="number"&&Number.isFinite(n.from)&&n.from>=0?Math.floor(n.from):0}}catch{}return{filter:"all",by:null,from:0}}var Es={user:"\uB0B4 \uAE00",assistant:"\uB2F5\uC7A5",narrator:"\uD574\uC124"},qi=t=>us()?"\uCC55\uD130":Es[t];function Vi(){let{chatId:t,info:n,act:a,busy:s,staleStore:i}=W(),[o,r]=_(()=>Rc(t)),[l,m]=_(null),[c,u]=_(null),[d,f]=_(!1),[p,g]=_(()=>new Map(Ts.get(t)??[])),[v,k]=_(null),[w,D]=_(null),[S,y]=_({}),x=Ae(0),A=Ae(null),T=We(n),M=us(),[P,B]=_(null),[$,V]=_(null),[me,re]=_(!1),[Y,ee]=_(null),[q,Q]=_(null),[N,le]=_(null),H=async(I,G=!1)=>{let ue=++x.current;f(!0);try{let Se=`filter=${I.filter}${I.filter==="name"&&I.by?`&by=${ye(I.by)}`:""}&from=${I.from}&limit=${Ic}`,Me=await E.get(ie(t,`/quotes?${Se}`));if(ue!==x.current)return;m(Me),u(null),G&&A.current?.scrollIntoView({block:"start"})}catch(Se){ue===x.current&&u(Se instanceof Error?Se.message:String(Se))}finally{ue===x.current&&f(!1)}},fe=Ae(!0);Z(()=>{H(o,!fe.current),fe.current=!1,k(null),D(null);try{localStorage.setItem(Hi(t),JSON.stringify(o))}catch{}},[t,o.filter,o.by,o.from]);let F=Ae(T);Z(()=>{F.current&&!T&&H(o),F.current=T},[T]),Z(()=>{p.size?Ts.set(t,p):Ts.delete(t)},[p,t]),Z(()=>{let I=!0;return E.get(ie(t,"/story-tags")).then(G=>I&&B(G)).catch(()=>I&&B(null)),()=>{I=!1}},[t,M,T]);let ce=I=>r(G=>({...G,...I})),ve=I=>I?l?.personas.includes(I)?"me":l?.cast.includes(I)?"cast":"other":"blank",Fe=(I,G)=>{g(ue=>{let Se=ue.has(I.k)?ue.get(I.k).was:I.by,Me=new Map(ue);return Se===G?Me.delete(I.k):Me.set(I.k,{by:G,was:Se}),Me}),k(null),D(null)},be=async I=>{y(G=>({...G,[I.k]:"loading"}));try{let G=await E.get(ie(t,`/quotes/around?k=${ye(I.k)}`));y(ue=>({...ue,[I.k]:G}))}catch{y(G=>({...G,[I.k]:"failed"}))}},qe=async()=>{if(!p.size)return;let I=[...p].map(([Me,Ve])=>({k:Me,by:Ve.by,was:Ve.was})),G=0,ue=0;if(!await a(async()=>{for(let Me=0;Me<I.length;Me+=400){let Ve=await E.post(ie(t,"/quotes/speakers"),{set:I.slice(Me,Me+400)});G+=Ve.changed,ue+=Ve.missed+Ve.conflict}},void 0,["info"])){H(o);return}g(new Map),i(),oe(ue?`${he(G)}\uC904\uC744 \uACE0\uCCE4\uC5B4\uC694. ${he(ue)}\uC904\uC740 \uADF8 \uC0AC\uC774\uC5D0 \uBC14\uB00C\uC5B4\uC11C \uADF8\uB300\uB85C \uB450\uC5C8\uC5B4\uC694.`:`${he(G)}\uC904\uC744 \uACE0\uCCE4\uC5B4\uC694.`),await H(o)},C=async(I,G,ue)=>{let Se=null;if(!await a(async()=>{Se=await E.post(ie(t,"/story-tags"),{...I===void 0?{}:{pov:I},...G?{names:G}:{},...ue===void 0?{}:{loose:ue}})},void 0,["info"])||!Se)return;let Ve=Se;B(Ve),V(Ve.result??null),re(!1),ee(null),Q(null),le(null),i(),await H(o)},R=()=>{a(()=>E.post(ie(t,"/speakers/recheck"),{}),"\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uB97C AI\uC5D0\uAC8C \uBB3B\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uB05D\uB098\uBA74 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uC694.",["info"])},U=async I=>{let G=`\uC544\uC9C1 \uBB3B\uC9C0 \uC54A\uC740 ${he(I)}\uC904\uB9CC \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uAC00\uB824 \uB2EC\uB77C\uACE0 \uAE30\uC5B5 \uBAA8\uB378\uC744 ${he(Math.ceil(I/16))}\uBC88\uCBE4 \uBD88\uB7EC\uC694(\uB2F5\uC774 \uBAA8\uC790\uB780 \uC904\uC740 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uC11C, \uB9CE\uC73C\uBA74 \uADF8 \uB450 \uBC30). \uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC740 '\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C' \uADF8\uB300\uB85C\uC608\uC694. ${Ot}`;await ae("\uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB97C AI\uB85C \uCC44\uC6B8\uAE4C\uC694?",{body:G,ok:"\uCC44\uC6B0\uAE30"})&&await a(()=>E.post(ie(t,"/speakers/recheck"),{once:!0}),"\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uB97C AI\uC5D0\uAC8C \uBB3B\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uB05D\uB098\uBA74 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uC694.",["info"])},xe=async()=>{let I=null;if(!await a(async()=>{I=await E.post(ie(t,"/speakers/turns"),{})},void 0,["info"])||!I)return;let ue=I,Se=[ue.filled?`${he(ue.filled)}\uC904\uC744 \uCC44\uC6E0\uC5B4\uC694`:"",ue.changed?`${he(ue.changed)}\uC904\uC744 \uACE0\uCCE4\uC5B4\uC694`:"",ue.cleared?`${he(ue.cleared)}\uC904\uC740 \uB3C4\uB85C \uBE44\uC6E0\uC5B4\uC694`:""].filter(Boolean);oe(Se.length?`\uB0B4\uC7A5 \uC9C0\uCE68\uC73C\uB85C ${Se.join(" \xB7 ")}.`:"\uB0B4\uC7A5 \uC9C0\uCE68\uC73C\uB85C \uC0C8\uB85C \uCC44\uC6B8 \uC904\uC774 \uC5C6\uC5C8\uC5B4\uC694. \uB0A8\uC740 \uC904\uC740 \uC55E\uB4A4\uAC00 \uB9DE\uC9C0 \uC54A\uAC70\uB098, \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uB358 \uC790\uB9AC\uC608\uC694."),i(),await H(o)};if(!l)return c?e("p",{class:"mem-note warn",children:["\uB300\uC0AC\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",c,e("button",{class:"btn small",onClick:()=>{H(o)},children:"\uB2E4\uC2DC \uC77D\uAE30"})]}):e("div",{class:"loading",children:"\uB300\uC0AC\uB97C \uBAA8\uC73C\uB294 \uC911\u2026"});let X=n?.speakerGaps,Ce=l.counts,Te=(I,G=null)=>l.filter===I&&(I!=="name"||l.by===G),Oe=(I,G,ue,Se=null)=>G>0||Te(ue,Se)?e("button",{class:"chip","aria-pressed":Te(ue,Se),onClick:()=>ce({filter:ue,by:Se,from:0}),children:[I," ",e("b",{children:he(G)})]},`${ue}:${Se??""}`):null,Le=l.names.filter(I=>I.side!=="other"),mt=[...new Set([...l.cast,...l.personas,...l.names.map(I=>I.name)])].slice(0,10),it=Math.max(1,Math.ceil(l.total/l.limit)),_e=Math.floor(l.from/l.limit),Ne=l.total>l.limit&&e("div",{class:"mem-q-pager",children:[e("button",{class:"btn small",disabled:d||l.from===0,onClick:()=>ce({from:Math.max(0,l.from-l.limit)}),children:[e(j,{name:"back"}),"\uC774\uC804"]}),e("select",{class:"select","aria-label":"\uCABD \uACE0\uB974\uAE30",value:String(_e),onChange:I=>ce({from:Number(I.target.value)*l.limit}),children:Array.from({length:it},(I,G)=>e("option",{value:String(G),children:[he(G*l.limit+1),"\u2013",he(Math.min(l.total,(G+1)*l.limit))]},G))}),e("button",{class:"btn small",disabled:d||l.from+l.items.length>=l.total,onClick:()=>ce({from:l.from+l.limit}),children:["\uB2E4\uC74C",e(j,{name:"next"})]})]}),pt=I=>{let G=I.filled+I.changed,ue=`\uB0A8\uC740 \uBE48\uCE78\uC740 ${he(I.blank)}\uC904\uC774\uC5D0\uC694${I.held?` (\uC9C1\uC811 \uACE0\uCE5C \uC7A5\uBA74\uC758 ${he(I.held)}\uC904\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC558\uC5B4\uC694)`:""}.`,Se=I.renamed?`\uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uD45C\uAE30\uB85C \uC801\uD600 \uC788\uB358 ${he(I.renamed)}\uC904\uC740 \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDC4\uC5B4\uC694.`:"";if(!G&&!I.emptied)return`${Se?`${Se} `:""}\uC0C8\uB85C \uCC44\uC6B8 \uC904\uC774 \uC5C6\uC5C8\uC5B4\uC694. ${ue}`;let Me=[I.by.i?`I said ${he(I.by.i)}\uC904`:"",I.by.name?`\uC774\uB984 \uB9D0\uAF2C\uB9AC ${he(I.by.name)}\uC904`:"",I.by.pronoun?`he\xB7she ${he(I.by.pronoun)}\uC904`:"",I.by.paragraph?`\uAC19\uC740 \uBB38\uB2E8 ${he(I.by.paragraph)}\uC904`:"",I.by.other?`\uADF8 \uBC16\uC758 \uADDC\uCE59 ${he(I.by.other)}\uC904`:""].filter(Boolean);return[G?`${Me.join(" \xB7 ")}, \uBAA8\uB450 ${he(G)}\uC904\uC758 \uD654\uC790\uB97C \uCC44\uC6E0\uC5B4\uC694${I.changed?` (${he(I.changed)}\uC904\uC740 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uC801\uD600 \uC788\uB358 \uAC83\uC744 \uBC14\uB85C\uC7A1\uC558\uC5B4\uC694)`:""}.`:"",I.emptied?`\uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6E0\uB358 ${he(I.emptied)}\uC904\uC740 \uBE44\uC6E0\uC5B4\uC694.`:"",Se,ue].filter(Boolean).join(" ")},L=s||T||l.busy||p.size>0,te=(()=>{if(!P||!(P.pov!==null||Object.keys(P.names??{}).length>0)&&(M?P.found===0:!((P.found??0)>0)))return null;let G=P.guess,ue=P.pov===null||me,Se=G?.name?G.named.find(de=>de.name===G.name):null,Me=(P.tagNames??[]).filter(de=>!de.to||de.name===q),Ve=(P.tagNames??[]).filter(de=>de.to&&de.name!==q),Ke=P.linkable??[],je=(N??"").trim().slice(0,40),Be=P.held??null,It=Be?[Be.why.stranger?`\uB458\uB808\uC5D0 \uC774\uB984 \uC5C6\uB294 \uC0AC\uB78C ${he(Be.why.stranger)}\uC904`:"",Be.why.name?`\uB458\uB808\uC5D0 \uB2E4\uB978 \uC774\uB984 ${he(Be.why.name)}\uC904`:"",Be.why.cand?`\uADF8 \uC790\uB9AC\uC5D0 \uC0AC\uB78C\uC774 \uC5EC\uB7FF ${he(Be.why.cand)}\uC904`:""].filter(Boolean).join(" \xB7 "):"";return e("div",{class:"mem-note mem-q-tags",role:"group","aria-label":"\uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30",children:[e("b",{children:"\uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30"}),ue?e(z,{children:[e("span",{children:b(`\uC601\uC5B4\uB85C \uC4F0\uC778 \uAE00\uC5D0\uC11C "\u2026," I said \xB7 "\u2026," \uC774\uB984 said \uCC98\uB7FC \uB9D0\uAF2C\uB9AC\uAC00 \uC801\uD78C \uB300\uC0AC\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uACE0 \uBC14\uB85C \uCC44\uC6CC\uC694. \uBA3C\uC800 \uC774 \uBC29\uC758 '\uB098'(I)\uAC00 \uB204\uAD6C\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694. \uAE00\uC5D0 \uC601\uC5B4 \uC774\uB984\uC73C\uB85C \uC801\uD600 \uC788\uC5B4\uB3C4 \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDB0 \uC801\uC5B4\uC694. \uC9C1\uC811 \uACE0\uCE5C \uC904\uC758 \uD654\uC790\uB294 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694(\uC774\uB984\uC758 \uD45C\uAE30\uB9CC \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDB0\uC694).`)}),G?.name?e("span",{class:"field-hint",children:G.from==="lines"?`\uC9D0\uC791: ${G.name} (\uC774\uBBF8 \uC801\uD78C \uD654\uC790\uB97C \uBCF4\uBA74 I \uB9D0\uAF2C\uB9AC ${he(G.lines??0)}\uC904\uC774 \uC774 \uC774\uB984\uC774\uC5D0\uC694)`:`\uC9D0\uC791: ${G.name} (I \uB9D0\uAF2C\uB9AC ${he(G.i)}\uAC1C \xB7 \uC774 \uC774\uB984\uC774 \uC8FC\uC5B4\uC778 \uB9D0\uAF2C\uB9AC ${he(Se?.n??0)}\uAC1C)`}):G?.third?e("span",{class:"field-hint",children:"I \uB9D0\uAF2C\uB9AC\uAC00 \uAC70\uC758 \uC5C6\uC5B4\uC694. '\uB098'\uAC00 \uC5C6\uB294 3\uC778\uCE6D \uAE00\uC774\uBA74 ''\uB098' \uC5C6\uC74C'\uC744 \uACE8\uB77C\uC694."}):null,e("div",{class:"chips",role:"group","aria-label":b("\uC774 \uBC29\uC758 '\uB098' \uACE0\uB974\uAE30"),children:[P.people.map(de=>e("button",{class:"chip","aria-pressed":P.pov===de,disabled:L,onClick:()=>{C(de)},children:[de,G?.name===de?" \xB7 \uC9D0\uC791":""]},de)),e("button",{class:"chip","aria-expanded":Y!==null,disabled:L,onClick:()=>ee(Y===null?"":null),children:"\uB2E4\uB978 \uC774\uB984\u2026"}),e("button",{class:"chip","aria-pressed":P.pov==="",disabled:L,onClick:()=>{C("")},children:"'\uB098' \uC5C6\uC74C (3\uC778\uCE6D)"})]}),Y!==null&&e("div",{class:"mem-q-type",children:[e(K,{label:"'\uB098'\uC758 \uC774\uB984",value:Y,onValue:ee,placeholder:"\uC774\uB984\uC744 \uC801\uC5B4\uC694",maxLength:40}),e("button",{class:"btn small primary",disabled:L||!Y.trim(),onClick:()=>{C(Y.trim().slice(0,40))},children:"\uC774 \uC774\uB984\uC73C\uB85C"})]}),P.pov!==null&&e("button",{class:"btn small ghost",onClick:()=>{re(!1),ee(null)},children:"\uADF8\uB300\uB85C \uB450\uAE30"})]}):e(z,{children:[e("span",{children:[b("\uC774 \uBC29\uC758 '\uB098'(I)"),": ",e("b",{children:P.pov||"\uC5C6\uC74C (3\uC778\uCE6D)"})," \xB7 \uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6CC \uB454 \uB300\uC0AC ",he(P.counts.auto),"\uC904",P.counts.pronoun+P.counts.paragraph>0?` (he\xB7she ${he(P.counts.pronoun)}\uC904 \xB7 \uAC19\uC740 \uBB38\uB2E8 ${he(P.counts.paragraph)}\uC904\uC740 \uB35C \uD655\uC2E4\uD574\uC694)`:""]}),Me.map(de=>e("div",{class:"mem-q-tags-ask",role:"group","aria-label":`${de.name} \uACE0\uB974\uAE30`,children:[e("span",{children:[de.where==="lines"?`\uB300\uC0AC ${he(de.n)}\uC904\uC5D0 \uD654\uC790\uB098 \uC0C1\uB300\uB85C '${de.name}' \uC774\uB984\uC774 \uC801\uD600 \uC788\uC5B4\uC694. \uC774 \uC774\uB984\uC740 \uB204\uAD6C\uC778\uAC00\uC694?`:`\uAE00\uC5D0 '${de.name} said'\uCC98\uB7FC ${de.name} \uB9D0\uAF2C\uB9AC\uAC00 ${he(de.n)}\uBC88 \uB098\uC640\uC694. \uC774 \uC774\uB984\uC740 \uB204\uAD6C\uC778\uAC00\uC694?`,de.suggest?` (\uC9D0\uC791: ${de.suggest})`:""]}),e("div",{class:"chips",children:[[...P.people.filter(Ze=>Ze!==P.pov),...P.people.filter(Ze=>Ze===P.pov)].map(Ze=>e("button",{class:"chip","aria-pressed":de.to===Ze,disabled:L,onClick:()=>{C(void 0,{[de.name]:Ze})},children:[Ze,de.suggest===Ze?" \xB7 \uC9D0\uC791":""]},Ze)),e("button",{class:"chip","aria-pressed":de.to===de.name,disabled:L,onClick:()=>{C(void 0,{[de.name]:de.name})},children:["\uCE74\uB4DC\uC5D0 \uC5C6\uB294 \uC0AC\uB78C (",de.name," \uADF8\uB300\uB85C)"]}),de.name===q&&e("button",{class:"chip",onClick:()=>Q(null),children:"\uADF8\uB300\uB85C \uB450\uAE30"})]})]},de.name)),Ve.length>0&&e("div",{class:"mem-q-tags-links",children:Ve.map(de=>e("span",{class:"mem-q-tags-linked",children:[e("span",{children:["\uAE00\uC758 ",de.name," \u2192 ",e("b",{children:de.to}),de.auto?" (\uBE44\uC2B7\uD55C \uC774\uB984\uC774\uB77C \uC800\uC808\uB85C \uC774\uC5C8\uC5B4\uC694)":""]}),e("button",{class:"btn small ghost",disabled:L,onClick:()=>Q(de.name),children:"\uBC14\uAFB8\uAE30"})]},de.name))}),(P.counts.respell??0)>0&&e("span",{class:"mem-q-tags-respell",role:"status",children:["\uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uD45C\uAE30(\uAE00\uC758 \uC774\uB984 \xB7 \uCE74\uB4DC\uC758 \uC774\uB984)\uB85C \uC801\uD78C \uB300\uC0AC\uAC00 ",he(P.counts.respell??0),"\uC904 \uC788\uC5B4\uC694. '\uC9C0\uAE08 \uB2E4\uC2DC \uCC44\uC6B0\uAE30'\uB97C \uB204\uB974\uBA74 \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCDB0\uC694."]}),P.loose?e("div",{class:"mem-q-tags-held",role:"group","aria-label":"he \xB7 she \uCC44\uC6B0\uB294 \uBC29\uC2DD",children:[e("span",{children:[b("\uC774 \uBC29\uC740")," he \xB7 she \uB9D0\uAF2C\uB9AC\uB97C \uB458\uB808\uC758 \uAE00\uC744 \uBCF4\uC9C0 \uC54A\uACE0 \uCC44\uC6B0\uB294 \uC911\uC774\uC5D0\uC694. \uB2E4\uB978 \uC0AC\uB78C\uC758 he \xB7 she \uAC00 \uC11E\uC5EC \uC788\uC73C\uBA74 'he\xB7she \xB7 \uAC19\uC740 \uBB38\uB2E8' \uCE69\uC5D0\uC11C \uD6D1\uC5B4\uBCF4\uACE0 \uACE0\uCCD0\uC694."]}),e("div",{class:"mem-q-tags-acts",children:e("button",{class:"btn small ghost",disabled:L,onClick:()=>{C(void 0,void 0,!1)},children:"\uC870\uC2EC\uD574\uC11C \uCC44\uC6B0\uAE30\uB85C \uB418\uB3CC\uB9AC\uAE30"})})]}):Be&&Be.lines>0?e("div",{class:"mem-q-tags-held",role:"group","aria-label":"\uBE44\uC6CC \uB454 he \xB7 she \uC904",children:[e("span",{children:["he \xB7 she \uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6B8 \uC218 \uC788\uB294 \uB300\uC0AC ",he(Be.lines),"\uC904\uC744 \uBE44\uC6CC \uB480\uC5B4\uC694. \uB458\uB808\uC5D0 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uC744 \uC218 \uC788\uC5B4\uC11C\uC608\uC694",It?` (${It})`:"","."," ",Be.who?b`이 방의 he · she 가 거의 모두 ${Be.who}의 말이라면 한꺼번에 채울 수 있어요.`:"\uADF8 \uC790\uB9AC\uC5D0 '\uB098' \uB9D0\uACE0 \uC788\uB358 \uD55C \uC0AC\uB78C\uC758 \uB9D0\uB85C \uD55C\uAEBC\uBC88\uC5D0 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694."]}),e("div",{class:"mem-q-tags-acts",children:e("button",{class:"btn small",disabled:L,onClick:()=>{C(void 0,void 0,!0)},children:Be.who?`\uBAA8\uB450 ${Be.who}\uC758 \uB9D0\uB85C \uCC44\uC6B0\uAE30`:"\uB458\uB808\uB97C \uBCF4\uC9C0 \uC54A\uACE0 \uCC44\uC6B0\uAE30"})}),e("span",{class:"field-hint",children:"\uCC44\uC6B4 \uC904\uC740 'he\xB7she \xB7 \uAC19\uC740 \uBB38\uB2E8' \uCE69\uC5D0 \uBAA8\uC5EC\uC694. \uC0C8 \uC7A5\uBA74\uB3C4 \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uCC44\uC6B0\uACE0, \uC5EC\uAE30\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694."})]}):null,e("span",{class:"field-hint",children:"\uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uC758 \uB300\uC0AC\uB294 \uC815\uB9AC\uD560 \uB54C \uC800\uC808\uB85C \uCC44\uC6CC\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC740 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694."}),e("div",{class:"mem-q-tags-acts",children:[e("button",{class:"btn small",disabled:L,onClick:()=>{C()},children:[e(j,{name:"wand"}),"\uC9C0\uAE08 \uB2E4\uC2DC \uCC44\uC6B0\uAE30"]}),e("button",{class:"btn small ghost",disabled:L,onClick:()=>re(!0),children:"'\uB098' \uBC14\uAFB8\uAE30"}),e("button",{class:"btn small ghost","aria-expanded":N!==null,disabled:L,onClick:()=>le(N===null?"":null),children:"\uC774\uB984 \uC787\uAE30"})]}),N!==null&&e("div",{class:"mem-q-tags-link",role:"group","aria-label":"\uC774\uB984 \uC787\uAE30",children:[e("span",{children:"\uAE00\uC5D0 \uC801\uD78C \uC774\uB984\uC774 \uCE74\uB4DC\uC758 \uC0AC\uB78C\uACFC \uAC19\uC740 \uC0AC\uB78C\uC774\uBA74 \uC774\uC5B4 \uC8FC\uC138\uC694. \uC601\uC5B4\uB85C \uC62E\uAE34 \uC774\uB984\uC774\uB098 \uC9C1\uD568\uCC98\uB7FC \uC18C\uB9AC\uAC00 \uB2EC\uB77C\uB3C4 \uB3FC\uC694. \uC774\uC73C\uBA74 \uD654\uC790\uC640 \uC0C1\uB300\uB97C \uCE74\uB4DC\uC758 \uC774\uB984\uC73C\uB85C \uB9DE\uCD94\uACE0, \uC0C8 \uC7A5\uBA74\uB3C4 \uADF8\uB807\uAC8C \uC801\uC5B4\uC694."}),Ke.length>0&&e("div",{class:"chips",role:"group","aria-label":"\uAE00\uC5D0 \uC801\uD78C \uC774\uB984",children:Ke.map(de=>e("button",{class:"chip","aria-pressed":je===de.name,disabled:L,onClick:()=>le(de.name),children:[de.name," ",e("small",{children:he(de.n)})]},de.name))}),e("div",{class:"mem-q-type",children:e(K,{label:"\uAE00\uC5D0 \uC801\uD78C \uC774\uB984",value:N,onValue:le,placeholder:Ke.length>0?"\uC704\uC5D0\uC11C \uACE0\uB974\uAC70\uB098 \uC801\uC5B4\uC694":"\uC774\uB984\uC744 \uC801\uC5B4\uC694",maxLength:40})}),je&&P.people.includes(je)?e("span",{class:"field-hint",children:["'",je,"' \u2014 \uCE74\uB4DC\uC758 \uC774\uB984\uC774\uC5D0\uC694. \uAE00\uC5D0 \uB2E4\uB974\uAC8C \uC801\uD78C \uC774\uB984\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694."]}):je?e(z,{children:[e("span",{children:["'",je,"' \u2014 \uB204\uAD6C\uC640 \uAC19\uC740 \uC0AC\uB78C\uC778\uAC00\uC694?"]}),e("div",{class:"chips",role:"group","aria-label":`${je} \uC774\uB984\uC758 \uC0AC\uB78C`,children:[[...P.people.filter(de=>de!==P.pov),...P.pov?[P.pov]:[]].map(de=>e("button",{class:"chip",disabled:L,onClick:()=>{C(void 0,{[je]:de})},children:de},de)),e("button",{class:"chip",disabled:L,onClick:()=>{C(void 0,{[je]:je})},children:["\uCE74\uB4DC\uC5D0 \uC5C6\uB294 \uC0AC\uB78C (",je," \uADF8\uB300\uB85C)"]})]})]}):null,e("span",{class:"field-hint",children:"\uC774\uC5B4 \uB454 \uC774\uB984\uC740 \uC704\uC5D0 '\uAE00\uC758 \uC774\uB984 \u2192 \uC0AC\uB78C'\uC73C\uB85C \uBCF4\uC774\uACE0, '\uBC14\uAFB8\uAE30'\uB85C \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694. \uC0AC\uC2E4 \u203A \uC778\uBB3C\uAE4C\uC9C0 \uD55C \uC774\uB984\uC73C\uB85C \uD569\uCE58\uB824\uBA74 '\uC774\uB984 \uC815\uB9AC'\uC758 '\uC774\uB984 \uBC14\uAFB8\uAE30\uC640 \uD569\uCE58\uAE30'\uB97C \uC368\uC694."})]})]}),T||l.busy?e("span",{class:"field-hint",children:"\uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB204\uB97C \uC218 \uC788\uC5B4\uC694."}):p.size>0?e("span",{class:"field-hint",children:["\uACE0\uCCD0 \uB454 ",he(p.size),"\uC904\uC744 \uBA3C\uC800 \uC800\uC7A5\uD558\uAC70\uB098 \uB418\uB3CC\uB824 \uC8FC\uC138\uC694."]}):null,$&&e("span",{class:"mem-q-tags-result",role:"status",children:pt($)})]})})(),ze="",we=[];for(let I of l.items){let G=p.get(I.k),ue=G?G.by:I.by,Se=ve(ue),Me=l.scenes[I.sc];I.sc!==ze&&(ze=I.sc,we.push(e("div",{class:"mem-q-scene",children:[e("b",{children:I.sc}),e("span",{children:Me?.title||"\uC81C\uBAA9 \uC5C6\uB294 \uC7A5\uBA74"}),Me?.start!=null&&e("small",{children:[b("\uBA54\uC2DC\uC9C0 "),Me.start,Me.end!=null&&Me.end!==Me.start?`~${Me.end}`:""]}),Me?.edited&&e(ne,{children:"\uC9C1\uC811 \uACE0\uCE5C \uC7A5\uBA74"})]},`scene:${I.k}`)));let Ve=v===I.k,Ke=S[I.k];we.push(e("div",{class:`mem-q-row ${Se}${G?" changed":""}`,children:[e("button",{class:"mem-q-line","aria-expanded":Ve,onClick:()=>{k(Ve?null:I.k),D(null)},children:[e("span",{class:"mem-q-who",children:[ue??"\uB204\uAD70\uC9C0 \uBAA8\uB984",!G&&ue&&I.to?e("small",{children:[" ","\u2192 ",I.to,I.g?"(\uCD94\uC815)":""]}):null]}),e("span",{class:"mem-q-text",children:I.tr?`${I.t} (${I.tr})`:I.t}),!I.tr&&e(Qe,{text:I.t})]}),e("span",{class:"mem-q-meta",children:[I.r&&Es[I.r]?`${qi(I.r)} `:"","#",I.n,G?e(ne,{tone:"warn",children:"\uACE0\uCE68 \xB7 \uC800\uC7A5 \uC804"}):I.m?e(ne,{children:"\uC9C1\uC811 \uACE0\uCE68"}):I.a==="pronoun"?e(ne,{children:"he\xB7she\uB85C \uCC44\uC6C0"}):I.a==="paragraph"?e(ne,{children:"\uAC19\uC740 \uBB38\uB2E8\uC73C\uB85C \uCC44\uC6C0"}):I.u==="vocative"?e(ne,{children:"\uBD80\uB978 \uC774\uB984\uC73C\uB85C \uCC44\uC6C0"}):I.u==="flow"?e(ne,{children:"\uC8FC\uACE0\uBC1B\uAE30\uB85C \uCC44\uC6C0"}):I.u==="named"?e(ne,{children:"\uB098\uC628 \uC774\uB984\uC73C\uB85C \uCC44\uC6C0"}):!ue&&I.w?e(ne,{children:["\uADDC\uCE59: ",Lc(I.w)]}):null]}),Ve&&e("div",{class:"mem-q-pick",children:[e("div",{class:"chips",role:"group","aria-label":"\uB9D0\uD55C \uC0AC\uB78C \uACE0\uB974\uAE30",children:[mt.map(je=>e("button",{class:"chip","aria-pressed":ue===je,onClick:()=>Fe(I,je),children:je},je)),e("button",{class:"chip","aria-expanded":w!==null,onClick:()=>D(w===null?"":null),children:"\uB2E4\uB978 \uC774\uB984\u2026"}),e("button",{class:"chip","aria-pressed":ue===null,onClick:()=>Fe(I,null),children:"\uBE44\uC6B0\uAE30"})]}),w!==null&&e("div",{class:"mem-q-type",children:[e(K,{label:"\uB9D0\uD55C \uC0AC\uB78C",value:w,onValue:D,placeholder:"\uC774\uB984\uC744 \uC801\uC5B4\uC694"}),e("button",{class:"btn small primary",disabled:!w.trim(),onClick:()=>Fe(I,w.trim().slice(0,40)),children:"\uC774 \uC774\uB984\uC73C\uB85C"})]}),G&&e("button",{class:"btn small ghost",onClick:()=>Fe(I,G.was),children:[e(j,{name:"undo"}),"\uCC98\uC74C\uB300\uB85C (",G.was??"\uB204\uAD70\uC9C0 \uBAA8\uB984",")"]}),Ke===void 0?e("button",{class:"btn small ghost",onClick:()=>{be(I)},children:[e(j,{name:"file-text"}),"\uC55E\uB4A4 \uAE00 \uBCF4\uAE30"]}):Ke==="loading"?e("span",{class:"field-hint",children:"\uC55E\uB4A4 \uAE00\uC744 \uC77D\uB294 \uC911\u2026"}):Ke==="failed"?e("span",{class:"field-hint",children:"\uC55E\uB4A4 \uAE00\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694."}):Ke.found?e("div",{class:"mem-q-around",children:[e("small",{children:[Ke.role&&Es[Ke.role]?`${qi(Ke.role)} `:b("\uBA54\uC2DC\uC9C0 "),"#",Ke.number,Ke.located?"":" \xB7 \uB300\uC0AC\uC758 \uC790\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD574 \uC55E\uBD80\uBD84\uC744 \uBCF4\uC5EC \uC918\uC694"]}),e("p",{children:[Ke.cutBefore?"\u2026":"",Ke.before,Ke.located?e("mark",{children:Ke.quote}):Ke.quote,Ke.after,Ke.cutAfter?"\u2026":""]})]}):e("span",{class:"field-hint",children:b("\uC774 \uB300\uC0AC\uAC00 \uB4E0 \uBA54\uC2DC\uC9C0\uAC00 \uC9C0\uAE08\uC740 \uBC29\uC5D0 \uC5C6\uC5B4\uC694.")})]})]},I.k))}return e(z,{children:[e("div",{class:"mem-q-lead",ref:A,children:[e("p",{class:"field-hint",children:b("\uC774 \uBC29\uC758 \uB300\uC0AC\uB9CC \uC774\uC57C\uAE30 \uC21C\uC11C\uB85C \uBAA8\uC558\uC5B4\uC694. \uB204\uAC00 \uD55C \uB9D0\uB85C \uC801\uD600 \uC788\uB294\uC9C0 \uD6D1\uC5B4\uBCF4\uACE0, \uD2C0\uB9B0 \uC904\uC740 \uB20C\uB7EC\uC11C \uACE0\uCCD0\uC694. \uACE0\uCE5C \uC904\uC740 '\uC9C1\uC811 \uACE0\uCE68'\uC73C\uB85C \uC801\uD600\uC11C AI\uAC00 \uB2E4\uC2DC \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694.")}),te,T?e("p",{class:"mem-note",children:b("\uC9C0\uAE08 \uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC815\uB9AC\uD558\uB294 \uC911\uC774\uC5D0\uC694. \uB05D\uB098\uBA74 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uC77D\uC5B4\uC694. \uACE0\uCE60 \uC904\uC740 \uBBF8\uB9AC \uACE8\uB77C \uB458 \uC218 \uC788\uACE0, \uC800\uC7A5\uC740 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB3FC\uC694.")}):X?.pair&&n?.attributionCheck?.mode==="rules"&&X.open+X.asked>0?e("div",{class:"mem-note",role:"status",children:[e("span",{children:b(`\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uAC00 ${he(X.open+X.asked)}\uC904 \uC788\uC5B4\uC694. \uC774 \uBC29\uC740 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC774 '\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C'\uB77C\uC11C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC544\uC694. \uC544\uB798\uC5D0\uC11C '\uBE48\uCE78'\uC744 \uB20C\uB7EC \uC9C1\uC811 \uCC44\uC6B0\uAC70\uB098, 'AI\uB85C \uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)'\uB97C \uB20C\uB7EC \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.`)}),!M&&e("span",{children:"\uB450 \uC0AC\uB78C\uC774 \uC8FC\uACE0\uBC1B\uB294 \uB300\uC0AC\uB294 \uADDC\uCE59\uC774 \uCC44\uC6CC\uC694. \uC7A5\uBA74\uC744 \uC815\uB9AC\uD560 \uB54C\uB9C8\uB2E4 \uB3CC\uACE0, \uC9C0\uAE08 \uBC14\uB85C \uB3CC\uB9B4 \uC218\uB3C4 \uC788\uC5B4\uC694."}),!M&&l.why&&Object.keys(l.why).length>0&&e("span",{children:["\uADDC\uCE59\uC774 \uCC44\uC6B0\uC9C0 \uBABB\uD55C \uAE4C\uB2ED:"," ",Object.entries(l.why).sort((I,G)=>G[1]-I[1]).map(([I,G])=>`${Bi[I]??I} ${he(G)}`).join(" \xB7 ")]}),e("div",{class:"mem-fill-pair",children:[!M&&e("button",{class:"btn small",disabled:s||T||l.busy||p.size>0,onClick:()=>{xe()},children:[e(j,{name:"wand"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"\uB0B4\uC7A5 \uC9C0\uCE68\uC73C\uB85C"}),e("span",{children:"\uB300\uC0AC \uCC44\uC6B0\uAE30(\uBB34\uB8CC)"})]})]}),e("button",{class:"btn small",disabled:s||T||l.busy||p.size>0||X.open===0,onClick:()=>{U(X.open)},children:[e(j,{name:"sparkles"}),e("span",{class:"mem-fill-label",children:[e("span",{children:"AI\uB85C"}),e("span",{children:"\uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)"})]})]})]}),p.size>0&&e("span",{class:"field-hint",children:["\uACE0\uCCD0 \uB454 ",he(p.size),"\uC904\uC744 \uBA3C\uC800 \uC800\uC7A5\uD558\uAC70\uB098 \uB418\uB3CC\uB824 \uC8FC\uC138\uC694."]}),X.open===0&&e("span",{class:"field-hint",children:["\uB0A8\uC740 ",he(X.asked),"\uC904\uC740 AI\uC5D0\uAC8C\uB3C4 \uBB3C\uC5B4\uBD24\uC9C0\uB9CC \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uAC00\uB9AC\uC9C0 \uBABB\uD55C \uC904\uC774\uC5D0\uC694. \uAC19\uC740 \uC904\uC740 \uB2E4\uC2DC \uBB3B\uC9C0 \uC54A\uC544\uC694."]})]}):X?.pair&&X.open>0&&n?.attributionCheck?.mode==="off"?e("div",{class:"mem-note",role:"status",children:e("span",{children:b(`\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC\uAC00 ${he(X.open)}\uC904 \uC788\uC5B4\uC694. \uC774 \uBC29\uC740 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC774 '\uB044\uAE30'\uB77C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uBB3B\uC9C0 \uC54A\uC544\uC694. \uC544\uB798\uC5D0\uC11C \uD654\uC790\uAC00 \uBE48 \uC904\uB9CC \uBAA8\uC544 \uC9C1\uC811 \uCC44\uC6B0\uAC70\uB098, \uC124\uC815 \u203A \uC774 \uBC29\uC5D0\uC11C 'AI\uC5D0\uAC8C \uBB3B\uAE30'\uB85C \uBC14\uAFBC \uB4A4 AI\uB85C \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694.`)})}):X?.pair&&X.open>0?e("div",{class:"mem-note",role:"status",children:[e("span",{children:["\uD654\uC790\uAC00 \uBE44\uC5B4 \uC788\uB294 \uB300\uC0AC \uAC00\uC6B4\uB370 AI\uC5D0\uAC8C \uC544\uC9C1 \uBB3B\uC9C0 \uC54A\uC740 \uAC83\uC774 ",he(X.open),"\uC904 \uC788\uC5B4\uC694. \uB204\uB974\uBA74 \uAE30\uC5B5 \uBAA8\uB378\uC744 ",he(Math.ceil(X.open/16)),"\uBC88\uCBE4 \uBD88\uB7EC\uC11C \uC55E\uB4A4 \uD750\uB984\uC73C\uB85C \uCC44\uC6CC\uC694(\uC9C1\uC811 \uACE0\uCE5C \uC904\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC544\uC694)."]}),e("button",{class:"btn small primary",disabled:s,onClick:R,children:[e(j,{name:"wand"}),"AI\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30"]})]}):Ce.blank>0?e("p",{class:"field-hint",children:["\uBE48\uCE78 ",he(Ce.blank),"\uC904\uC740 AI\uAC00 \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uAC00\uB9AC\uC9C0 \uBABB\uD588\uAC70\uB098 \uC9C1\uC811 \uBE44\uC6B4 \uC904\uC774\uC5D0\uC694. '\uBE48\uCE78'\uC744 \uB20C\uB7EC \uBAA8\uC544 \uBCF4\uACE0 \uCC44\uC6B8 \uC218 \uC788\uC5B4\uC694."]}):null]}),e("div",{class:"mem-chips",role:"group","aria-label":"\uAC70\uB974\uAE30",children:[Oe("\uC804\uCCB4",Ce.total,"all"),Oe("\uBE48\uCE78",Ce.blank,"blank"),Le.map(I=>Oe(I.name,I.n,"name",I.name)),Oe("\uADF8 \uBC16\uC758 \uC0AC\uB78C",Ce.other,"other"),l.senders&&Oe("\uAE00\uC4F4\uC774\uC640 \uB2E4\uB978 \uD654\uC790",Ce.cross,"cross"),Oe("\uC9C1\uC811 \uACE0\uCE5C \uC904",Ce.manual,"manual"),Oe("he\xB7she \xB7 \uAC19\uC740 \uBB38\uB2E8",Ce.soft??0,"soft"),!M&&Oe("\uBD80\uB978 \uC774\uB984 \xB7 \uC8FC\uACE0\uBC1B\uAE30",Ce.turn??0,"turn")]}),l.filter==="soft"&&e("p",{class:"field-hint",children:"\uB9D0\uAF2C\uB9AC\uC758 he \xB7 she, \uB610\uB294 \uAC19\uC740 \uBB38\uB2E8\uC5D0 \uC788\uB294 \uB2E4\uB978 \uB300\uC0AC\uC758 \uB9D0\uAF2C\uB9AC\uB85C \uCC44\uC6B4 \uC904\uC774\uC5D0\uC694. I said \xB7 \uC774\uB984 \uB9D0\uAF2C\uB9AC\uBCF4\uB2E4 \uB35C \uD655\uC2E4\uD574\uC11C \uBAA8\uC544 \uBD24\uC5B4\uC694. \uD2C0\uB9B0 \uC904\uC740 \uB20C\uB7EC\uC11C \uACE0\uCCD0\uC694."}),l.filter==="blank"&&!M&&l.why&&Object.keys(l.why).length>0&&e("p",{class:"field-hint",children:"\uC904\uB9C8\uB2E4 \uADDC\uCE59\uC774 \uCC44\uC6B0\uC9C0 \uBABB\uD55C \uAE4C\uB2ED\uC744 \uBD99\uC5EC \uB450\uC5C8\uC5B4\uC694. \uAE30\uC900 \uC5C6\uC74C: \uC774\uC5B4\uC9C0\uB294 \uB300\uC0AC\uC5D0 \uB204\uAC00 \uD55C \uB9D0\uC778\uC9C0 \uC54C \uC218 \uC788\uB294 \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694(\uC774\uB984\uC774\uB098 \uD638\uCE6D\uC73C\uB85C \uBD80\uB974\uAC70\uB098 \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uC774 \uB098\uC628 \uB300\uC0AC, '\u2026\uAC00 \uB9D0\uD588\uB2E4'\uAC00 \uBD99\uC740 \uB300\uC0AC, \uD654\uC790\uAC00 \uC801\uD78C \uC904. \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC904\uB85C \uB0A8\uAE30\uC9C0 \uC54A\uC740 \uB300\uC0AC\uAE4C\uC9C0 \uBD10\uC694). \uC55E\uB4A4\uAC00 \uC5C7\uAC08\uB9BC: \uC55E\uACFC \uB4A4\uC758 \uAE30\uC900\uC774 \uB2E4\uB978 \uC0AC\uB78C\uC744 \uAC00\uB9AC\uCF1C\uC694(\uAC19\uC740 \uC0AC\uB78C\uC774 \uBB38\uB2E8\uC744 \uB098\uB220 \uB9D0\uD588\uC744 \uC218 \uC788\uC5B4\uC694). \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC788\uC74C: \uADF8 \uB2F5\uC7A5\uC5D0\uC11C \uB458 \uB9D0\uACE0 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uB9D0\uD558\uAC70\uB098 \uB4E3\uAC70\uB098 \uBD88\uB838\uC5B4\uC694. \uC11C\uC220\uC774 \uC11E\uC778 \uBB38\uB2E8: \uADF8 \uC904\uC774 \uD55C \uC0AC\uB78C\uC744 \uBD80\uB974\uAC70\uB098 \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uB9CC \uB9D0\uD560 \uB54C\uB9CC \uCC44\uC6CC\uC694. \uB0B4 \uAE00: \uC774\uB984\uC744 \uBD80\uB978 \uC904\uB9CC \uCC44\uC6CC\uC694."}),l.filter==="turn"&&e("p",{class:"field-hint",children:"\uB450 \uC0AC\uB78C\uC774 \uC8FC\uACE0\uBC1B\uB294 \uB300\uC0AC\uC5D0\uC11C \uADDC\uCE59\uC73C\uB85C \uCC44\uC6B4 \uC904\uC774\uC5D0\uC694. \uC774\uB984\uC744 \uBD80\uB978 \uC904\uC740 \uBD80\uB974\uC9C0 \uC54A\uC740 \uCABD\uC774 \uD55C \uB9D0\uB85C, \uD55C \uC0AC\uB78C\uC758 \uC774\uB984\uB9CC \uB098\uC628 \uC904\uC740 \uB2E4\uB978 \uCABD\uC774 \uD55C \uB9D0\uB85C, \uB300\uC0AC\uB9CC \uC788\uB294 \uBB38\uB2E8\uC774 \uC774\uC5B4\uC9C0\uBA74 \uBC88\uAC08\uC544 \uD55C \uB9D0\uB85C \uBD24\uC5B4\uC694. \uD2C0\uB9B0 \uC904\uC740 \uB20C\uB7EC\uC11C \uACE0\uCE58\uBA74 '\uC9C1\uC811 \uACE0\uCE68'\uC774 \uB418\uC5B4 \uADDC\uCE59\uC774 \uB2E4\uC2DC \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694."}),l.filter==="cross"&&e("p",{class:"field-hint",children:b("\uB0B4 \uAE00 \uC548\uC758 \uB300\uC0AC\uB97C \uCE90\uB9AD\uD130\uAC00 \uD588\uB2E4\uACE0 \uC801\uC740 \uC904, \uB2F5\uC7A5 \uC548\uC758 \uB300\uC0AC\uB97C \uB0B4 \uCE90\uB9AD\uD130\uAC00 \uD588\uB2E4\uACE0 \uC801\uC740 \uC904\uC774\uC5D0\uC694. \uD2C0\uB838\uB2E4\uB294 \uB73B\uC740 \uC544\uB2C8\uACE0, \uC798\uBABB \uBD99\uAE30 \uC26C\uC6B4 \uC790\uB9AC\uB77C \uBAA8\uC544 \uBD24\uC5B4\uC694.")}),l.filter==="other"&&e("p",{class:"field-hint",children:"\uBC29\uC758 \uCE90\uB9AD\uD130\uB3C4 \uB0B4 \uCE90\uB9AD\uD130\uB3C4 \uC544\uB2CC \uC774\uB984\uC73C\uB85C \uC801\uD78C \uC904\uC774\uC5D0\uC694 (\uC8FC\uBCC0 \uC778\uBB3C)."}),c&&e("p",{class:"mem-note warn",children:["\uC0C8\uB85C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",c]}),Ne,l.total===0?e("p",{class:"mem-note",children:Ce.total===0?"\uC544\uC9C1 \uC815\uB9AC\uD55C \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694. \uD55C\uB208\uC5D0 \uD654\uBA74\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB204\uB974\uBA74 \uC7A5\uBA74\uACFC \uB300\uC0AC\uAC00 \uC313\uC5EC\uC694.":"\uC5EC\uAE30\uC5D0 \uB9DE\uB294 \uB300\uC0AC\uAC00 \uC5C6\uC5B4\uC694."}):e("div",{class:`mem-q-list${d?" is-loading":""}`,children:we}),Ne,p.size>0&&e("div",{class:"mem-bulk",children:[e("span",{children:[he(p.size),"\uC904 \uACE0\uCE68",T||l.busy?" \xB7 \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uC800\uC7A5\uD560 \uC218 \uC788\uC5B4\uC694":""]}),e("button",{class:"btn small ghost",disabled:s,onClick:()=>g(new Map),children:"\uB418\uB3CC\uB9AC\uAE30"}),e("button",{class:"btn primary small",disabled:s||T||l.busy,onClick:()=>{qe()},children:[e(j,{name:"check"}),"\uC800\uC7A5"]})]})]})}var Fc=[["\uD55C\uB208\uC5D0","\uAE30\uC5B5\uACFC \uCC44\uD305 \uB9DE\uCDB0 \uBCF4\uAE30, \uC784\uBCA0\uB529 \uC9C0\uAE08 \uB9CC\uB4E4\uAE30"],["\uC774\uC57C\uAE30","\uC7A5\uBA74\xB7\uCC55\uD130\xB7\uD070 \uD750\uB984\xB7\uC904\uAE30 \uC9C0\uC6B0\uAE30, \uB0A0\uC9DC \uC9C1\uC811 \uC815\uD558\uAE30"],["\uC0AC\uC2E4","\uC18C\uD488, \uC0AC\uC2E4 \uC8FC\uC81C \uB098\uB204\uAE30, \uC7A5\uC18C \uAC19\uC740 \uACF3 \uCC3E\uAE30, \uC778\uBB3C \uCC3E\uC544 \uCC44\uC6B0\uAE30"],["\uD560 \uC77C","\uD56D\uBAA9 \uC9C0\uC6B0\uAE30"],["\uC190\uBCF4\uAE30","\uB300\uC0AC \uAC80\uC218(\uC601\uC5B4 \uB9D0\uAF2C\uB9AC\uB85C \uD654\uC790 \uCC44\uC6B0\uAE30 \uD3EC\uD568), AI \uC815\uB9AC"],["\uBC31\uC5C5","\uC0AC\uBCF8, \uC784\uBCA0\uB529 \uBC31\uC5C5"],["\uC124\uC815","\uC815\uB9AC\uD560 \uB54C \uC0DD\uAC01, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uC77D\uB294 \uB54C, \uD68C\uC0C1 \uBAA9\uCC28, \uBC29\uB9C8\uB2E4 \uD68C\uC0C1 \uBC29\uC2DD\xB7\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0, \uAE30\uC900 \uC5F0\uB3C4, \uAE30\uC5B5 \uCD08\uAE30\uD654 \uBBF8\uB9AC \uBCF4\uAE30"]];function Ki(t){let n=/^(\d+)\.(\d+)\.(\d+)/.exec(t)??[],a=/-lite\.(\d+)/.exec(t);return[Number(n[1]??0),Number(n[2]??0),Number(n[3]??0),a?Number(a[1]):-1]}function Wi(t,n){let a=Ki(t),s=Ki(n);for(let i=0;i<4;i++)if(a[i]!==s[i])return a[i]<s[i]?-1:1;return 0}var Ji="memory-module-lite-notice";function Nc(t,n){try{return localStorage.getItem(`${Ji}:${t}`)===n}catch{return!1}}function Pc(t,n){try{localStorage.setItem(`${Ji}:${t}`,n)}catch{}}function Oc(){return"curl -fsSL https://raw.githubusercontent.com/doraneee/marinara-memory-module-lite/main/install.sh | sh"}async function jc(t,n){try{await navigator.clipboard.writeText(t),oe("\uBA85\uB839\uC5B4\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694.");return}catch{}if(n){n.focus(),n.select(),n.setSelectionRange(0,t.length);try{if(document.execCommand("copy")){oe("\uBA85\uB839\uC5B4\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694.");return}}catch{}}oe("\uBCF5\uC0AC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uCE78\uC758 \uAE00\uC744 \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694.","error")}function Ui(){let t=Oc(),[n,a]=_(null);return e(z,{children:[e("span",{children:["\uC11C\uBC84 \uD130\uBBF8\uB110\uC5D0\uC11C \uC544\uB798 \uD55C \uC904\uC744 \uC2E4\uD589\uD558\uBA74 \uC11C\uBC84 \uBAA8\uB4C8\uC774 \uC774 \uD654\uBA74\uACFC \uAC19\uC740 \uD310\uC73C\uB85C \uBC14\uB00C\uC5B4\uC694. \uB3C4\uCEE4\uB294 \uC5B4\uB514\uC11C\uB4E0, \uADF8\uB0E5 \uC2E4\uD589\xB7Termux\uB294 \uB9C8\uB9AC\uB098\uB77C \uD3F4\uB354\uC5D0\uC11C \uC2E4\uD589\uD574\uC694."," ","\uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB0A8\uC544\uC694."]}),e("div",{class:"mm-cmd",children:[e("input",{class:"input",readOnly:!0,value:t,ref:a,"aria-label":"\uC11C\uBC84 \uBAA8\uB4C8\uC744 \uB9DE\uCD94\uB294 \uBA85\uB839",onFocus:s=>s.currentTarget.select()}),e("button",{class:"btn small",onClick:()=>{jc(t,n)},children:[e(j,{name:"copy"}),"\uBCF5\uC0AC"]})]})]})}function _a({kind:t,id:n,title:a,children:s}){let[i,o]=_(()=>Nc(t,n));return i?null:e("div",{class:"mem-note warn mm-notice",role:"status",children:[e("button",{class:"icon-btn mm-notice-x","aria-label":"\uC548\uB0B4 \uB2EB\uAE30",title:"\uB2EB\uAE30",onClick:()=>{Pc(t,n),o(!0)},children:e(j,{name:"close"})}),e("b",{children:a}),s]})}function Gi({server:t,screen:n}){if(!t)return null;let a=`${t}|${n}`;if(!/-lite\.\d/.test(t)){let i=Wi(t,"0.39.10")<0;return e(_a,{kind:"server",id:a,title:`\uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC6D0\uC791 \uD310(v${t})\uC774\uC5D0\uC694`,children:[e("span",{children:"\uC6D0\uC791\uC5D0 \uC788\uB358 \uAE30\uB2A5\uC740 \uADF8\uB300\uB85C \uC4F8 \uC218 \uC788\uACE0, \uC544\uB798 \uAE30\uB2A5\uB9CC \uC11C\uBC84\uC5D0 \uB77C\uC774\uD2B8\uD310 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC788\uC5B4\uC57C \uC368\uC694."}),e("div",{class:"mm-needs",children:Fc.map(([o,r])=>e("div",{children:[e("b",{children:o})," ",r]},o))}),i&&e("span",{children:"\uC11C\uBC84 \uBAA8\uB4C8\uC774 \uC6D0\uC791 0.39.10\uBCF4\uB2E4 \uC624\uB798\uB3FC\uC11C, \uC6D0\uC791\uC5D0 \uC788\uB358 \uAE30\uB2A5 \uAC00\uC6B4\uB370\uC11C\uB3C4 \uC548 \uB418\uB294 \uAC83\uC774 \uC788\uC744 \uC218 \uC788\uC5B4\uC694."}),e(Ui,{})]})}let s=Wi(t,n);return s===0?null:s<0?e(_a,{kind:"server",id:a,title:`\uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8(v${t})\uC774 \uC774 \uD654\uBA74(v${n})\uBCF4\uB2E4 \uC608\uC804 \uD310\uC774\uC5D0\uC694`,children:[e("span",{children:"\uC774 \uD654\uBA74\uC5D0 \uC0C8\uB85C \uC0DD\uAE34 \uAE30\uB2A5\uC774 \uC11C\uBC84\uC5D0\uC11C \uC548 \uB420 \uC218 \uC788\uC5B4\uC694."}),e(Ui,{})]}):e(_a,{kind:"server",id:a,title:`\uC774 \uD654\uBA74(v${n})\uC774 \uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8(v${t})\uBCF4\uB2E4 \uC608\uC804 \uD310\uC774\uC5D0\uC694`,children:e("span",{children:"\uC11C\uBC84\uC5D0 \uC0C8\uB85C \uC0DD\uAE34 \uAE30\uB2A5\uC774 \uD654\uBA74\uC5D0 \uC5C6\uC744 \uC218 \uC788\uC5B4\uC694. \uB9C8\uB9AC\uB098\uB77C \uD655\uC7A5 \uAD00\uB9AC\uC5D0\uC11C \uAE30\uC5B5 \uC11C\uC7AC \uD655\uC7A5\uC744 \uC0C8\uB85C \uAC00\uC838\uC640 \uC8FC\uC138\uC694."})})}function Yi({on:t}){return t?e(_a,{kind:"twin",id:"on",title:"\uC6D0\uB798\uC758 \uAE30\uC5B5 \uC11C\uC7AC \uD655\uC7A5\uB3C4 \uCF1C\uC838 \uC788\uC5B4\uC694",children:e("span",{children:"\uB9C8\uB9AC\uB098\uB77C \uD655\uC7A5 \uAD00\uB9AC\uC5D0\uC11C \uB458 \uC911 \uD558\uB098\uB9CC \uCF1C \uB450\uC138\uC694. \uAE30\uC5B5\uC740 \uC11C\uBC84\uC758 \uAC19\uC740 \uACF3\uC5D0 \uC788\uC5B4\uC11C \uC5B4\uB290 \uCABD\uC73C\uB85C \uBCF4\uB4E0 \uAC19\uC544\uC694."})}):null}var As=[["characterState","\uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC"],["keepsakes","\uC18C\uC911\uD55C \uBB3C\uAC74"],["notebook","\uC778\uBB3C\uC758 \uC218\uCCA9"],["trackers","\uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4"],["petNotebook","\uBC18\uB824\uB3D9\uBB3C \uC218\uCCA9"]],Sa=As.map(([t])=>t),$a=t=>!!t&&t.rpTrim===void 0;function Ma(t,n){if(t?.liteFull)return t.liteFull;if(!$a(n))return null;let a=n?.features??[],s=Sa.filter(i=>a.some(o=>o.key===i));return s.length?{on:s.every(i=>a.find(o=>o.key===i)?.global===!0),by:null,keys:s}:null}var Ds="\uCF1C\uBA74 \uB77C\uC774\uD2B8\uD310\uC5D0\uC11C \uBE80 \uC6D0\uC791 \uAE30\uB2A5\uC744 \uBAA8\uB450 \uC368\uC694. \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC \xB7 \uC18C\uC911\uD55C \uBB3C\uAC74 \xB7 \uC778\uBB3C\uC758 \uC218\uCCA9 \xB7 \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4 \xB7 \uBC18\uB824\uB3D9\uBB3C \uC218\uCCA9\uC774 \uCF1C\uC9C0\uACE0, \uB2F5\uC7A5\uC758 \uC791\uAC00 \uACC4\uD68D\uACFC [\uD638\uCE6D] \uC904\uB3C4 \uB3CC\uC544\uC640\uC694. \uB044\uBA74(\uAE30\uBCF8) \uB2E4\uC2DC \uAC10\uCDB0\uC694. \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694.",Ls="\uCF1C\uBA74 \uC778\uBB3C \uD604\uC7AC \uC0C1\uD0DC \xB7 \uC18C\uC911\uD55C \uBB3C\uAC74 \xB7 \uC778\uBB3C\uC758 \uC218\uCCA9 \xB7 \uB0A0\uC9DC\xB7\uC8FC\uAE30 \uD2B8\uB798\uCEE4 \xB7 \uBC18\uB824\uB3D9\uBB3C \uC218\uCCA9\uC744 \uBAA8\uB4E0 \uBC29\uC5D0\uC11C \uC368\uC694(\uC11C\uBC84 \uD310\uC5D0 \uC788\uB294 \uAC83\uB9CC). \uB044\uBA74 \uB2E4\uC2DC \uAEBC\uC694. \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694.";async function zc(t,n){if(n.keys){for(let a of n.keys)await E.post("/settings/features",{key:a,on:t});return}if(await E.post("/settings/lite-full",{on:t}),t)for(let a of Sa)await E.post("/settings/features",{key:a,on:!0})}var qc=t=>{let n=t.charCodeAt(t.length-1)-44032;return n>=0&&n<11172&&n%28!==0?"\uC740":"\uB294"};function Is({full:t,onChanged:n,hint:a}){let{act:s}=W();return t.by==="server"?e("div",{class:"toggle-row",children:e("div",{class:"toggle-text",children:[e("div",{children:"\uC6D0\uC791 \uAE30\uB2A5 \uBAA8\uB450 \uC4F0\uAE30 \xB7 \uCF1C\uC9D0"}),e("div",{class:"toggle-hint",children:"\uC11C\uBC84\uC5D0\uC11C MEMORY_MODULE_FULL=1 \uB85C \uCF1C \uB450\uC5B4\uC11C \uC5EC\uAE30\uC11C\uB294 \uBC14\uAFC0 \uC218 \uC5C6\uC5B4\uC694. \uB044\uB824\uBA74 \uC11C\uBC84\uC5D0\uC11C \uADF8 \uAC12\uC744 \uBE7C\uACE0 \uB9C8\uB9AC\uB098\uB77C\uB97C \uB2E4\uC2DC \uCF1C\uC694."})]})}):e(ct,{label:"\uC6D0\uC791 \uAE30\uB2A5 \uBAA8\uB450 \uC4F0\uAE30",hint:a??(t.keys?Ls:Ds),checked:t.on,onChange:i=>{s(async()=>{await zc(i,t),await n()},i?`\uC6D0\uC791 \uAE30\uB2A5\uC744 \uCF30\uC5B4\uC694. \uC0AC\uC2E4\uC5D0 ${!t.keys||t.keys.includes("notebook")?"\uC218\uCCA9\uACFC ":""}\uC0C1\uD0DC\xB7\uC7A5\uC18C\xB7\uBB3C\uAC74\uC774 \uC0DD\uACA8\uC694.`:t.keys?"\uC6D0\uC791 \uAE30\uB2A5\uC744 \uAED0\uC5B4\uC694. \uAE30\uB85D\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.":"\uC6D0\uC791 \uAE30\uB2A5\uC744 \uAC10\uCDC4\uC5B4\uC694. \uAE30\uB85D\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.",["info","world"])}})}function Qi({full:t,onClose:n,onChanged:a}){let s=t.keys?As.filter(([i])=>!t.keys.includes(i)):[];return e($e,{title:"\uC6D0\uC791 \uAE30\uB2A5 \uB354\uD558\uAE30",onClose:n,children:[e("p",{class:"mem-lead",children:"\uB77C\uC774\uD2B8\uD310\uC5D0 \uC5C6\uB294 \uC6D0\uC791 \uAE30\uB2A5\uC744 \uCF24\uAE4C\uC694?"}),e("div",{class:"mm-needs",children:As.filter(([i])=>!s.some(([o])=>o===i)).map(([i,o])=>e("div",{children:["\xB7 ",o]},i))}),t.keys?e("p",{class:"field-hint",children:["\uBAA8\uB4E0 \uBC29\uC5D0\uC11C \uCF1C\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC870\uAE08 \uB354 \uC77C\uD574\uC11C \uD1A0\uD070\uC774 \uB298 \uC218 \uC788\uC5B4\uC694. \uBC29\uB9C8\uB2E4 \uB530\uB85C \uB044\uB824\uBA74 \uC124\uC815 \u203A \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C \uACE8\uB77C\uC694. \uB044\uBA74 \uB2E4\uC2DC \uAEBC\uC9C0\uACE0, \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694.",s.length>0&&` ${s.map(([,i])=>i).join(" \xB7 ")}${qc(s.at(-1)[1])} \uC9C0\uAE08 \uC11C\uBC84 \uD310\uC5D0 \uC5C6\uC5B4\uC694.`," \uC11C\uBC84 \uAE30\uC5B5 \uBAA8\uB4C8\uC774 \uC6D0\uC791 \uD310\uC774\uB77C \uB2F5\uC7A5\uC758 \uC791\uAC00 \uACC4\uD68D\uACFC [\uD638\uCE6D] \uC904\uC740 \uC774 \uC2A4\uC704\uCE58\uC640 \uC0C1\uAD00\uC5C6\uC774 \uC6D0\uC791\uCC98\uB7FC \uB298 \uB4E4\uC5B4\uAC00\uC694."]}):e("p",{class:"field-hint",children:"\uCF1C\uBA74 \uB2F5\uC7A5\uC758 \uC791\uAC00 \uACC4\uD68D\uACFC [\uD638\uCE6D] \uC904\uB3C4 \uC6D0\uC791\uCC98\uB7FC \uB3CC\uC544\uC640\uC694. \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC870\uAE08 \uB354 \uC77C\uD574\uC11C \uD1A0\uD070\uC774 \uB298 \uC218 \uC788\uC5B4\uC694. \uBC29\uB9C8\uB2E4 \uB530\uB85C \uB044\uB824\uBA74 \uC124\uC815 \u203A \uCD94\uAC00 \uAE30\uB2A5\uC5D0\uC11C \uACE8\uB77C\uC694. \uB044\uBA74 \uB2E4\uC2DC \uAC10\uCD94\uACE0, \uC5B4\uB290 \uCABD\uC774\uB4E0 \uAE30\uB85D\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694."}),e(Is,{full:t,onChanged:a,hint:"\uC124\uC815 \u203A \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5\uC758 \uAC19\uC740 \uC2A4\uC704\uCE58\uC608\uC694."})]})}var Bc=Object.fromEntries(_t.map(t=>[t.key,t.label])),dt=t=>t.toLocaleString("en-US"),Rs=6;function Xi({onClose:t,onDone:n}){let{act:a,chatId:s,store:i,info:o,busy:r}=W(),l=Pe(),[m,c]=_(""),[u,d]=_(""),[f,p]=_(null),[g,v]=_(null),[k,w]=_([]),[D,S]=_(!1),[y,x]=_([]),[A,T]=_(null),[M,P]=_([]),[B,$]=_(0),[V,me]=_(null),[re,Y]=_(null),ee=We(o),q=tt(()=>{let C=new Map,R=(U,xe=1)=>{let X=(U??"").trim();X&&X.length<=40&&C.set(X,(C.get(X)??0)+xe)};for(let U of[...o?.cast??i?.cast??[],...o?.personas??i?.personas??[]])R(U,1e3);for(let U of i?.facts??[])R(U.about);for(let U of i?.scenes??[])for(let xe of[...U.present??[],...U.extras??[]])R(xe);return[...C].sort((U,xe)=>xe[1]-U[1]).map(([U])=>U).slice(0,60)},[i,o]),Q=new Map((g?.scenes??[]).map(C=>[C.id,C])),N=k.filter(C=>Q.has(C)),le=N.reduce((C,R)=>C+(Q.get(R)?.chars??0),0),H=g&&le?Math.max(1,Math.ceil(le/g.budget)):0,fe=y.filter(C=>C.on),F=async()=>{let C=m.trim();if(!C||y.length&&!await ae("\uC0C8\uB85C \uCC3E\uC744\uAE4C\uC694?",{body:"AI\uAC00 \uC4F4 \uC0AC\uC2E4\uC774 \uC544\uC9C1 \uB123\uC9C0 \uC54A\uC740 \uCC44\uB85C \uC788\uC5B4\uC694. \uC0C8\uB85C \uCC3E\uC73C\uBA74 \uC0AC\uB77C\uC838\uC694.",ok:"\uC0C8\uB85C \uCC3E\uAE30"}))return;Y("find");let R={data:null},U=await a(async()=>{R.data=await E.post(ie(s,"/person-fill/find"),{name:C,also:u})},void 0,[]);Y(null),!(!U||!R.data)&&(p({name:C,also:u}),v(R.data),w(R.data.scenes.map(xe=>xe.id)),S(!1),x([]),T(null),P([]),$(0),me(null))},ce=async(C,R)=>{if(!f||!g||!C.length)return;let U=C.reduce((Le,mt)=>Le+(Q.get(mt)?.chars??0),0),xe=R?"\uB0A8\uC740 \uC7A5\uBA74\uC73C\uB85C \uC774\uC5B4\uC11C \uC4F8\uAE4C\uC694?":"AI\uB85C \uC0AC\uC2E4\uC744 \uC4F8\uAE4C\uC694?",X=b(`\uC774 \uBC29\uC758 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694 (\uC7A5\uBA74 ${dt(C.length)}\uAC1C \uAC00\uC6B4\uB370 \uD55C \uBC88\uC5D0 \uC57D ${dt(Math.min(U,g.budget))}\uC790\uAE4C\uC9C0). \uC4F0\uAE30\uB9CC \uD558\uACE0, \uB123\uB294 \uAC83\uC740 \uACE0\uB978 \uB4A4\uC5D0 \uD574\uC694.`);if(!await ae(xe,{body:X,ok:"\uC4F0\uAE30"}))return;Y("draft");let Ce={data:null},Te=await a(async()=>{Ce.data=await E.post(ie(s,"/person-fill/draft"),{name:f.name,also:f.also,sceneIds:C,skip:R?y.map(Le=>Le.text):[]})},void 0,[]);Y(null);let Oe=Ce.data;!Te||!Oe||(x([...R?y:[],...Oe.facts.map(Le=>({...Le,on:!0}))]),T([...R?A??[]:[],...Oe.sent]),P(Oe.left),$((R?B:0)+Oe.dropped),me(Oe.cut))},ve=async()=>{if(!f||!fe.length)return;Y("save");let C={data:null},R=await a(async()=>{C.data=await E.post(ie(s,"/person-fill/save"),{name:f.name,also:f.also,facts:fe.map(({text:X,topic:Ce,sceneId:Te})=>({text:X,topic:Ce,sceneId:Te}))})},void 0,["store","info"]);Y(null);let U=C.data;if(!R||!U)return;let xe=U.skipped?` \uC774\uBBF8 \uC788\uB294 \uC0AC\uC2E4\uACFC \uAC19\uC740 ${dt(U.skipped)}\uAC1C\uB294 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694.`:"";oe(U.added.length?`${U.about}\uC758 \uC0AC\uC2E4 ${dt(U.added.length)}\uAC1C\uB97C \uB123\uC5C8\uC5B4\uC694.${xe}`:`\uB123\uC744 \uC0C8 \uC0AC\uC2E4\uC774 \uC5C6\uC5C8\uC5B4\uC694.${xe}`),n(U.about)},Fe=C=>w(k.includes(C)?k.filter(R=>R!==C):[...k,C]),be=C=>x(y.map((R,U)=>U===C?{...R,on:!R.on}:R)),qe=g?D?g.scenes:g.scenes.slice(0,Rs):[];return e($e,{title:"\uC778\uBB3C \uCC3E\uC544 \uCC44\uC6B0\uAE30",onClose:t,full:!0,dirty:y.length>0,footer:y.length>0?e("div",{class:"mem-foot",children:[e("span",{class:"mem-foot-text",children:ee?"\uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB123\uC744 \uC218 \uC788\uC5B4\uC694.":`${dt(fe.length)}\uAC1C \uACE0\uB984`}),e("button",{class:"btn primary",disabled:!fe.length||re!==null||r||ee,onClick:()=>{ve()},children:re==="save"?"\uB123\uB294 \uC911\u2026":`\uACE0\uB978 ${dt(fe.length)}\uAC1C \uB123\uAE30`})]}):void 0,children:[e("p",{class:"field-hint",children:b("\uC11C\uC7AC\uC5D0 \uC815\uB9AC\uB41C \uC7A5\uBA74\uACFC \uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC5D0\uC11C \uADF8 \uC0AC\uB78C\uC774 \uB098\uC628 \uACF3\uC744 \uCC3E\uC544\uC694. \uBA54\uC2DC\uC9C0 \uC6D0\uBB38\uC740 \uC77D\uC9C0 \uC54A\uC544\uC694.")}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uC774\uB984"}),e("input",{class:"input",list:"mem-pf-people",value:m,maxLength:40,placeholder:"\uCC3E\uC744 \uC0AC\uB78C",onInput:C=>c(C.target.value)}),e("datalist",{id:"mem-pf-people",children:q.map(C=>e("option",{value:C},C))})]}),e(K,{label:"\uB2E4\uB978 \uC774\uB984",value:u,onValue:d,placeholder:"\uC788\uC73C\uBA74 \uC27C\uD45C\uB85C \uB098\uB220\uC694",hint:"\uC774\uB984 \uC815\uB9AC\uC5D0 \uC801\uD78C \uB2E4\uB978 \uC774\uB984\uC740 \uC800\uC808\uB85C \uAC19\uC774 \uCC3E\uC544\uC694."}),e("button",{class:"btn small mem-pf-find",disabled:!m.trim()||re!==null,onClick:()=>{F()},children:[e(j,{name:"search"}),re==="find"?"\uCC3E\uB294 \uC911\u2026":"\uC11C\uC7AC\uC5D0\uC11C \uCC3E\uAE30"]}),g&&e("section",{class:"mem-pf-block mem-pf-found","aria-label":"\uCC3E\uC740 \uC7A5\uBA74",children:g.scenes.length?e(z,{children:[e("div",{class:"mem-pf-head",children:e("b",{children:[g.about," \xB7 \uC7A5\uBA74 ",dt(g.scenes.length),"\uAC1C"]})}),g.aliases.length>0&&e("span",{class:"field-hint",children:["\uC774\uB984 \uC815\uB9AC\uC758 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C\uB3C4 \uCC3E\uC558\uC5B4\uC694: ",g.aliases.join(", ")]}),g.known>0&&e("span",{class:"field-hint",children:["\uC774 \uC0AC\uB78C\uC758 \uC0AC\uC2E4\uC774 \uC774\uBBF8 ",dt(g.known),"\uAC1C \uC788\uC5B4\uC694. \uAC19\uC740 \uB0B4\uC6A9\uC740 \uBE7C\uACE0 \uC368\uC694."]}),g.others>0&&e("span",{class:"field-hint",children:["\uB2E4\uB978 \uC0AC\uB78C\uC758 \uC0AC\uC2E4\uC5D0\uB3C4 ",dt(g.others),"\uBC88 \uB098\uC640\uC694. \uAC19\uC774 \uBCF4\uB0B4\uC694."]}),A?e("span",{class:"field-hint mem-pf-sent",children:["\uBCF4\uB0B8 \uC7A5\uBA74 ",dt(A.length),"\uAC1C: ",A.join(", ")]}):e(z,{children:[e("div",{class:"mem-pf-go",children:[e("button",{class:"btn small",disabled:!N.length||re!==null,onClick:()=>{ce(N,!1)},children:[e(j,{name:"sparkle"}),re==="draft"?"\uC4F0\uB294 \uC911\u2026":"AI\uB85C \uC0AC\uC2E4 \uC4F0\uAE30 (\uC720\uB8CC)"]}),e("span",{class:"field-hint",children:N.length?`\uACE0\uB978 \uC7A5\uBA74 ${dt(N.length)}\uAC1C \xB7 \uC57D ${dt(le)}\uC790${H>1?` \xB7 \uD55C \uBC88\uC5D0 \uC57D ${dt(g.budget)}\uC790\uC529, \uC57D ${dt(H)}\uBC88\uC5D0 \uB098\uB220 \uC368\uC694`:""}`:"\uBCF4\uB0BC \uC7A5\uBA74\uC744 \uACE8\uB77C \uC8FC\uC138\uC694."})]}),e("div",{class:"mem-pf-head",children:[e("span",{class:"field-label",children:"\uBCF4\uB0BC \uC7A5\uBA74"}),e("button",{class:"btn small ghost",onClick:()=>w(N.length===g.scenes.length?[]:g.scenes.map(C=>C.id)),children:N.length===g.scenes.length?"\uBAA8\uB450 \uD480\uAE30":"\uBAA8\uB450 \uACE0\uB974\uAE30"})]}),e("div",{class:"mem-pf-list",children:qe.map(C=>{let R=k.includes(C.id);return e("button",{class:"mem-pf-row",role:"checkbox","aria-checked":R,"aria-label":`${C.id} \uBCF4\uB0B4\uAE30`,"data-scene":C.id,onClick:()=>Fe(C.id),children:[e(Lt,{on:R}),e("span",{class:"mem-pf-text",children:[e("span",{children:[e("b",{class:"mem-pf-id",children:C.id})," ",l(C.title)]}),(C.time||C.place)&&e("small",{children:[C.time,C.place?l(C.place):null].filter(Boolean).join(" \xB7 ")})]})]},C.id)})}),g.scenes.length>Rs&&e("button",{class:"btn small ghost",onClick:()=>S(!D),children:D?"\uC811\uAE30":`\uC7A5\uBA74 ${dt(g.scenes.length-Rs)}\uAC1C \uB354 \uBCF4\uAE30`})]})]}):e("p",{class:"mem-note",children:`\uC11C\uC7AC\uC5D0\uC11C ${kt(f?.name??"","\uC774/\uAC00")} \uB098\uC628 \uC7A5\uBA74\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uB978 \uC774\uB984\uC774 \uC788\uC73C\uBA74 \uC801\uC5B4 \uBCF4\uC138\uC694.`})}),A&&e("section",{class:"mem-pf-block mem-pf-drafts","aria-label":"AI\uAC00 \uC4F4 \uC0AC\uC2E4",children:[e("div",{class:"mem-pf-head",children:[e("b",{children:["AI\uAC00 \uC4F4 \uC0AC\uC2E4 ",dt(y.length),"\uAC1C"]}),y.length>0&&e("button",{class:"btn small ghost",onClick:()=>x(y.map(C=>({...C,on:fe.length!==y.length}))),children:fe.length===y.length?"\uBAA8\uB450 \uD480\uAE30":"\uBAA8\uB450 \uACE0\uB974\uAE30"})]}),!y.length&&e("p",{class:"mem-note",children:"\uC0C8\uB85C \uC4F8 \uC0AC\uC2E4\uC774 \uC5C6\uC5C8\uC5B4\uC694."}),B>0&&e("span",{class:"field-hint",children:["\uC774\uBBF8 \uC788\uB294 \uC0AC\uC2E4\uACFC \uAC19\uC740 ",dt(B),"\uAC1C\uB294 \uBE90\uC5B4\uC694."]}),V&&e("span",{class:"field-hint",children:["\uB2F5\uC774 \uAE38\uC5B4\uC11C \uC911\uAC04\uC5D0 \uC798\uB838\uC5B4\uC694 (",V,"). \uBC1B\uC740 \uB370\uAE4C\uC9C0\uB9CC \uBCF4\uC5EC\uC694."]}),e("div",{class:"mem-pf-list",children:y.map((C,R)=>e("button",{class:"mem-pf-row",role:"checkbox","aria-checked":C.on,"aria-label":`${R+1}\uBC88\uC9F8 \uC0AC\uC2E4 \uB123\uAE30`,"data-draft":R,onClick:()=>be(R),children:[e(Lt,{on:C.on}),e("span",{class:"mem-pf-text",children:[e("span",{children:C.text}),e("small",{children:[C.topic&&Bc[C.topic]||At,C.sceneId?` \xB7 ${C.sceneId}${C.sceneTitle?` ${l(C.sceneTitle)}`:""}`:""]})]})]},`${R}:${C.text}`))}),M.length>0&&e("div",{class:"mem-pf-go",children:[e("button",{class:"btn small",disabled:re!==null,onClick:()=>{ce(M,!0)},children:[e(j,{name:"sparkle"}),re==="draft"?"\uC4F0\uB294 \uC911\u2026":"\uC774\uC5B4\uC11C \uC4F0\uAE30 (\uC720\uB8CC)"]}),e("span",{class:"field-hint",children:["\uB0A8\uC740 \uC7A5\uBA74 ",dt(M.length),"\uAC1C\uB294 \uC544\uC9C1 \uBCF4\uB0B4\uC9C0 \uC54A\uC558\uC5B4\uC694. \uC55E\uC5D0\uC11C \uC4F4 \uAC83\uC740 \uB2E4\uC2DC \uC4F0\uC9C0 \uC54A\uAC8C \uAC19\uC774 \uBCF4\uB0B4\uC694."]})]}),e("span",{class:"field-hint",children:"\uB123\uC740 \uC0AC\uC2E4\uC740 \uC190\uC73C\uB85C \uB354\uD55C \uC0AC\uC2E4\uCC98\uB7FC \uB2E4\uC2DC \uC815\uB9AC\uD574\uB3C4 \uADF8\uB300\uB85C\uC608\uC694. \uB123\uC740 \uB4A4\uC5D0 \uC0AC\uC2E4\uC744 \uB20C\uB7EC \uACE0\uCE58\uAC70\uB098 \uC8FC\uC81C\uB97C \uC62E\uAE38 \uC218 \uC788\uC5B4\uC694."})]})]})}function nl(t,n){let a=new Set,s=l=>{let m=a.has(l)?null:t.find(c=>c.id===l);if(m){a.add(l);for(let c of m.sources??[])t.some(u=>u.id===c&&u.replacedBy===l)&&s(c)}};for(let l of n)s(l);let i=[...a].filter(l=>!n.includes(l)),o=t.filter(l=>l.replacedBy&&a.has(l.replacedBy)&&!a.has(l.id)).map(l=>l.id),r=l=>`${l.slice(0,5).join(" \xB7 ")}${l.length>5?` \uC678 ${l.length-5}\uAC1C`:""}`;return[i.length?`\uD569\uCCD0\uC9C0\uAE30 \uC804\uC758 \uC0AC\uC2E4(${r(i)})\uB3C4 \uD568\uAED8 \uC9C0\uC6CC\uC694.`:"",o.length?`\uB300\uC2E0\uD558\uB358 \uC608\uC804 \uC0AC\uC2E4(${r(o)})\uC740 \uB2E4\uC2DC \uAE30\uC5B5\uC5D0 \uB4E4\uC5B4\uAC00\uC694.`:"","\uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694."].filter(Boolean).join(" ")}var Hc={keepA:"\uC55E\uC758 \uAC83\uC744 \uB0A8\uAE40",keepB:"\uB4A4\uC758 \uAC83\uC744 \uB0A8\uAE40",both:"\uB458 \uB2E4 \uB9DE\uC74C",dismissed:"\uBB34\uC2DC\uD568"},al=Object.fromEntries(_t.map(t=>[t.key,t.label])),bn="none",Ns=t=>t?al[t]??At:At,Fs=t=>`'${Ns(t)}'${_t.find(n=>n.key===t)?.to??"\uC73C\uB85C"}`,Zi=[["all","\uC804\uCCB4"],["guess","\uCD94\uC815\uB9CC"],["state","\uC9C0\uAE08 \uC0C1\uD0DC\uB9CC"],["edited","\uC9C1\uC811 \uACE0\uCE5C \uAC83\uB9CC"]],Vc=/\(추정\)|추정된다|\((?:presumed|likely|guess(?:ed)?|assumed|inferred|speculated)\)/i,sl=t=>!!(t.edited||(t.knowSet?.length??0)>0||t.knownLock),el=(t,n)=>n==="all"||(n==="guess"?Vc.test(t.text):n==="state"?t.state===!0:sl(t)),Kc=[["left","\uB2F5\uBCC0\uC5D0\uC11C \uBE80 \uAC83"],["behind","\uCDA9\uB3CC\uC5D0\uC11C \uB4A4\uB85C \uBB3C\uB9B0 \uAC83"],["merged","\uD569\uCCD0\uC9C4 \uAC83"]],Dn=new Map,lt=t=>t.toLocaleString("en-US");function Ln({focus:t,conflicts:n}){let{store:a,info:s,act:i,chatId:o,busy:r,log:l}=W(),[m,c]=_(null),[u,d]=_(!1),[f,p]=_(!1),[g,v]=_(!1),[k,w]=_(new Set),[D,S]=_(!1),[y,x]=_("all"),[A,T]=_(null),[M,P]=_(0),[B,$]=_(null),V=Ae(null);Z(()=>{t&&c(t)},[t]),Z(()=>{let C=!0;return E.get(ie(o,"/fact-topics")).then(R=>C&&T(R)).catch(()=>C&&T(null)),()=>{C=!1}},[o,a]);let me=A?.job.state==="running";Z(()=>{if(!me)return;let C=!0,R=window.setTimeout(()=>{E.get(ie(o,"/fact-topics")).then(U=>C&&T(U)).catch(()=>C&&P(U=>U+1))},1500);return()=>{C=!1,window.clearTimeout(R)}},[me,A,M,o]);let re=tt(()=>{let C=a?.facts??[],R=new Set(C.map(_e=>_e.id)),U=new Set;for(let _e of n?.conflicts??[])_e.status==="keepA"?U.add(_e.b):_e.status==="keepB"&&U.add(_e.a);let xe=new Set(s?.recallPrefs?.excluded??[]),X=new Set(s?.recallPrefs?.pinned??[]),Ce=new Set(A?.hand??[]),Te=_e=>{let Ne=A?A.topics[_e.id]:_e.liteTopic;return Ne&&al[Ne]?Ne:null},Oe=_e=>_e.replacedBy&&R.has(_e.replacedBy)?"merged":U.has(_e.id)?"behind":xe.has(_e.id)?"left":null,Le=new Map,mt=new Map,it={all:0,guess:0,state:0,edited:0};for(let _e of C){let Ne=Oe(_e);for(let[ze]of Zi)el(_e,ze)&&it[ze]++;if(!el(_e,y))continue;if(Ne){mt.set(Ne,[...mt.get(Ne)??[],_e]);continue}let pt=_e.about||"\uADF8 \uBC16",L=Te(_e)??bn,te=Le.get(pt)??new Map;te.set(L,[...te.get(L)??[],_e]),Le.set(pt,te)}return{ids:R,pinned:X,hand:Ce,topicOf:Te,offOf:Oe,people:Le,off:mt,counts:it,offCount:[...mt.values()].reduce((_e,Ne)=>_e+Ne.length,0)}},[a,n,s,A,y]);if(!a)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let Y=We(s)||A?.busy===!0,ee=m?a.facts.find(C=>C.id===m):null,q=C=>{let R=new Set(k);R.has(C)?R.delete(C):R.add(C),w(R)},Q=C=>{let R=new Set(k),U=C.every(xe=>R.has(xe.id));for(let xe of C)U?R.delete(xe.id):R.add(xe.id);w(R)},N=()=>{w(new Set),v(!1),S(!1)},le=async()=>{let C=new Set(s?.recallPrefs?.excluded??[]),R=[...k].filter(xe=>!C.has(xe));await i(async()=>{for(let xe of R)await E.post(O(o,"/recall-prefs"),{id:xe,action:"exclude"})},`\uC0AC\uC2E4 ${R.length}\uAC1C\uB97C \uB2F5\uBCC0\uC5D0\uC11C \uBE90\uC5B4\uC694. \uB9E8 \uC544\uB798 '\uAE30\uC5B5\uC5D0 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uB294 \uC0AC\uC2E4'\uC5D0 \uBAA8\uC5EC \uC788\uACE0, \uC0AC\uC2E4\uB9C8\uB2E4 '\uBE7C\uAE30'\uB97C \uB2E4\uC2DC \uB204\uB974\uBA74 \uB3CC\uC544\uC640\uC694.`,["info"])&&N()},H=async()=>{if(!await ae(`\uC0AC\uC2E4 ${k.size}\uAC1C\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:nl(a?.facts??[],[...k]),ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;let C=[...k];await i(async()=>{let U=new Set;for(let xe of C)if(!U.has(xe))for(let X of(await E.del(O(o,`/facts/${ye(xe)}`))).ids??[xe])U.add(X)},`\uC0AC\uC2E4 ${C.length}\uAC1C\uB97C \uC9C0\uC6E0\uC5B4\uC694.`,["store","info"])&&N()},fe=async(C,R)=>{let U=null,xe=await i(async()=>{U=await E.post(ie(o,"/fact-topics/move"),{ids:C,topic:R})},void 0,[]),X=U;if(!xe||!X)return!1;T(X);let Ce=X.before??[],Te=Ce.length?C.length===1?`${C[0]}\uC758 \uC8FC\uC81C\uB97C ${Fs(R)} \uC62E\uACBC\uC5B4\uC694.`:`\uC0AC\uC2E4 ${lt(Ce.length)}\uAC1C\uC758 \uC8FC\uC81C\uB97C ${Fs(R)} \uC62E\uACBC\uC5B4\uC694.`:"\uC774\uBBF8 \uADF8 \uC8FC\uC81C\uC5D0 \uC788\uC5B4\uC694.";return $({text:Te,...Ce.length?{undo:Ce}:{}}),Ce.length&&l(`\uC0AC\uC2E4 ${lt(Ce.length)}\uAC1C\uC758 \uC8FC\uC81C\uB97C ${Fs(R)} \uC62E\uAE40`,()=>E.post(ie(o,"/fact-topics/move"),{set:Ce})),!0},F=async C=>{let R=null;await i(async()=>{R=await E.post(ie(o,"/fact-topics/move"),{set:C})},void 0,[])&&R&&(T(R),$({text:"\uC62E\uAE30\uAE30 \uC804\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694."}))},ce=async C=>{if(C&&!await ae("\uC8FC\uC81C\uB97C \uC804\uBD80 \uB2E4\uC2DC \uB098\uB20C\uAE4C\uC694?",{body:`\uC9C1\uC811 \uC62E\uAE34 \uC0AC\uC2E4\uC740 \uADF8\uB300\uB85C \uB450\uACE0, \uB098\uBA38\uC9C0 ${lt(A?.ask.againFacts??0)}\uAC1C\uB97C \uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uB2E4\uC2DC \uBB3C\uC5B4\uC694 (${lt(A?.ask.againCalls??0)}\uBC88). \uC0AC\uC2E4\uC758 \uAE00\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694.`,ok:"\uB2E4\uC2DC \uB098\uB204\uAE30"}))return;let R=null;await i(async()=>{R=await E.post(ie(o,"/fact-topics/sort"),C?{again:!0}:{})},void 0,[])&&R&&($(null),T(R))},ve=async()=>{let C=null;await i(async()=>{C=await E.post(ie(o,"/fact-topics/stop"),{})},void 0,[])&&C&&T(C)},Fe=(C,R={})=>e(Jc,{fact:C,off:re.offOf(C),pinned:re.pinned.has(C.id),who:R.who,picking:g,picked:k.has(C.id),onOpen:()=>g?q(C.id):c(C.id)},C.id),be=A?.job,qe=y!=="all";return e(z,{children:[e("p",{class:"field-hint mem-lead",ref:V,children:"\uC0AC\uB78C\uB9C8\uB2E4 \uC55E\uC73C\uB85C\uB3C4 \uACC4\uC18D \uB9DE\uB294 \uC124\uC815 \xB7 \uC131\uACA9 \xB7 \uACFC\uAC70 \xB7 \uAD00\uACC4\uC608\uC694. \uC0AC\uB78C\uACFC \uC8FC\uC81C\uB9C8\uB2E4 \uC811\uC5B4 \uB450\uC5C8\uACE0, \uD55C \uC904\uC744 \uB204\uB974\uBA74 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694."}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>d(!0),disabled:!a.scenes.length,children:[e(j,{name:"plus"}),"\uC0AC\uC2E4 \uB354\uD558\uAE30"]}),e("button",{class:"btn small",onClick:()=>p(!0),disabled:!a.scenes.length,children:[e(j,{name:"search"}),"\uC778\uBB3C \uCC3E\uC544 \uCC44\uC6B0\uAE30"]}),a.facts.length>0&&e("button",{class:"btn small","aria-pressed":g,onClick:()=>g?N():v(!0),children:[e(j,{name:"check"}),g?"\uACE0\uB974\uAE30 \uB05D":"\uC5EC\uB7FF \uACE0\uB974\uAE30"]})]}),A&&a.facts.length>0&&e("div",{class:"mem-panel mem-ft-card","data-topic-job":be?.state??"idle",children:[me?e(z,{children:[e("span",{role:"status",children:[e("b",{children:"\uC8FC\uC81C\uB97C \uB098\uB204\uB294 \uC911"})," \xB7 \uBB36\uC74C ",lt(be?.done??0),"/",lt(be?.total??0)," \xB7 ",lt(be?.sorted??0),"\uAC1C \uB098\uB214"]}),e("div",{class:"mem-ft-acts",children:e("button",{class:"btn small",disabled:r,onClick:()=>{ve()},children:"\uBA48\uCD94\uAE30"})})]}):e(z,{children:[e("span",{children:[A.ask.facts>0?e(z,{children:["\uC8FC\uC81C\uAC00 \uC5C6\uB294 \uC0AC\uC2E4 ",e("b",{children:[lt(A.ask.facts),"\uAC1C"]})]}):e(z,{children:"\uC0AC\uC2E4\uC744 \uBAA8\uB450 \uC8FC\uC81C\uB85C \uB098\uB220 \uB450\uC5C8\uC5B4\uC694."}),A.counts.hand>0?` \xB7 \uC9C1\uC811 \uC62E\uAE34 \uAC83 ${lt(A.counts.hand)}\uAC1C`:""]}),e("div",{class:"mem-ft-acts",children:[A.ask.facts>0&&e("button",{class:"btn small",disabled:r||Y,onClick:()=>{ce(!1)},children:[e(j,{name:"wand"}),"\uC8FC\uC81C \uB098\uB204\uAE30"]}),A.counts.sorted>0&&A.ask.againFacts>0&&e("button",{class:"btn small ghost",disabled:r||Y,onClick:()=>{ce(!0)},children:"\uC804\uBD80 \uB2E4\uC2DC \uB098\uB204\uAE30"})]}),A.ask.facts>0&&e("span",{class:"field-hint",children:Y?"\uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB204\uB97C \uC218 \uC788\uC5B4\uC694.":A.counts.sorted>0?`\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C ${lt(A.ask.calls)}\uBC88 \uBB3C\uC5B4\uC694.`:`\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C ${lt(A.ask.calls)}\uBC88 \uBB3C\uC5B4\uC694. \uBC88\uD638\uC640 \uC8FC\uC81C\uB9CC \uBC1B\uC544\uC11C \uC0AC\uC2E4\uC758 \uAE00\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694. \uC0C8\uB85C \uC0DD\uAE30\uB294 \uC0AC\uC2E4\uC740 \uC815\uB9AC\uD560 \uB54C \uC800\uC808\uB85C \uB098\uB258\uC5B4\uC694.`}),!B&&be&&be.state!=="idle"&&e("span",{class:`mem-ft-result${be.state==="error"?" warn":""}`,role:"status",children:Wc(be)})]}),B&&e("div",{class:"mem-ft-note",role:"status",children:[e("span",{class:"mem-ft-result",children:B.text}),B.undo&&e("button",{class:"btn small ghost",disabled:r,onClick:()=>{F(B.undo)},children:"\uB418\uB3CC\uB9AC\uAE30"})]})]}),a.facts.length>0&&e("div",{class:"chips mem-ft-filters",role:"group","aria-label":"\uAC78\uB7EC \uBCF4\uAE30",children:Zi.map(([C,R])=>e("button",{class:"chip","aria-pressed":y===C,onClick:()=>x(C),children:[R,C!=="all"&&e("small",{children:lt(re.counts[C])})]},C))}),n&&n.conflicts.length>0&&e(Yc,{data:n}),!a.facts.length&&e(at,{title:"\uC544\uC9C1 \uC54C\uAC8C \uB41C \uC0AC\uC2E4\uC774 \uC5C6\uC5B4\uC694."}),a.facts.length>0&&!re.people.size&&!re.offCount&&e(at,{title:"\uC5EC\uAE30\uC5D0 \uB9DE\uB294 \uC0AC\uC2E4\uC774 \uC5C6\uC5B4\uC694.",children:"'\uC804\uCCB4'\uB97C \uB204\uB974\uBA74 \uBAA8\uB450 \uBCF4\uC5EC\uC694."}),[...re.people].map(([C,R])=>{let U=[...R.values()].reduce((X,Ce)=>X+Ce.length,0),xe=[..._t.map(X=>X.key),bn].filter(X=>R.has(X));return e(Uc,{id:`${o}|person|${C}|${y}`,title:C,count:lt(U),open:qe,children:xe.map(X=>{let Ce=R.get(X);return e(tl,{id:`${o}|${C}|${X}|${y}`,title:Ns(X===bn?null:X),count:Ce.length,open:qe||U<=12||xe.length===1,topic:X,tools:g?e("button",{class:"btn small ghost mem-ft-all",onClick:Te=>{Te.preventDefault(),Q(Ce)},children:Ce.every(Te=>k.has(Te.id))?"\uBAA8\uB450 \uD480\uAE30":"\uBAA8\uB450 \uACE0\uB974\uAE30"}):null,children:Ce.map(Te=>Fe(Te))},`${X}:${y}`)})},`${C}:${y}`)}),re.offCount>0&&e("section",{class:"mem-panel mem-ft-off",children:e(tl,{id:`${o}|off|${y}`,title:"\uAE30\uC5B5\uC5D0 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uB294 \uC0AC\uC2E4",count:re.offCount,open:!1,topic:"off",hint:"\uB2F5\uBCC0\uC5D0\uC11C \uBE90\uAC70\uB098, \uCDA9\uB3CC\uC5D0\uC11C \uB4A4\uB85C \uBB3C\uB838\uAC70\uB098, \uB2E4\uB978 \uC0AC\uC2E4\uB85C \uD569\uCCD0\uC9C4 \uAC83\uC774\uC5D0\uC694. \uC9C0\uC6B0\uC9C0 \uC54A\uACE0 \uC5EC\uAE30 \uBAA8\uC544 \uB46C\uC694.",children:Kc.filter(([C])=>re.off.has(C)).map(([C,R])=>e("div",{class:"mem-ft-why","data-off":C,children:[e("small",{children:[R," ",lt(re.off.get(C).length)]}),re.off.get(C).map(U=>Fe(U,{who:!0}))]},C))},`off:${y}`)}),g&&k.size>0&&e("div",{class:"mem-bulk mem-ft-bulk",role:"region","aria-label":"\uACE0\uB978 \uC0AC\uC2E4",children:[e("span",{children:[lt(k.size),"\uAC1C \uACE0\uB984"]}),e("button",{class:"btn small",disabled:r||Y,onClick:()=>S(!0),children:"\uC8FC\uC81C \uC62E\uAE30\uAE30"}),e("button",{class:"btn small",disabled:r,onClick:()=>{le()},children:"\uB2F5\uBCC0\uC5D0\uC11C \uBE7C\uAE30"}),e("button",{class:"btn small danger",disabled:r,onClick:()=>{H()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]})]}),D&&e($e,{title:`\uC8FC\uC81C \uC62E\uAE30\uAE30 \xB7 ${lt(k.size)}\uAC1C`,onClose:()=>S(!1),children:[e("p",{class:"field-hint",children:"\uC9C1\uC811 \uC62E\uAE34 \uC0AC\uC2E4\uC740 \uB098\uC911\uC5D0 \uC8FC\uC81C\uB97C \uB2E4\uC2DC \uB098\uB220\uB3C4 \uADF8 \uC790\uB9AC\uC5D0 \uC788\uC5B4\uC694."}),e("div",{class:"mem-ft-moves",children:[..._t.map(C=>C.key),bn].map(C=>e("button",{class:"btn",disabled:r,"data-move":C,onClick:async()=>{await fe([...k],C===bn?null:C)&&N()},children:Ns(C===bn?null:C)},C))})]}),ee&&e(Gc,{fact:ee,replaced:!!(ee.replacedBy&&re.ids.has(ee.replacedBy)),topic:A?re.topicOf(ee):void 0,byHand:re.hand.has(ee.id),locked:Y,onMove:C=>fe([ee.id],C),onClose:()=>c(null)},ee.id),u&&e(ks,{onClose:()=>d(!1)}),f&&e(Xi,{onClose:()=>p(!1),onDone:C=>{Dn.set(`${o}|person|${C}|all`,!0),x("all"),p(!1),window.setTimeout(()=>{V.current?.getRootNode()?.querySelector(`[data-fact-person="${CSS.escape(C)}"]`)?.scrollIntoView({block:"start"})},60)}})]})}function Wc(t){let n=lt(t.sorted??0),a=t.left??0;return t.state==="done"?a?t.again?`\uBC29\uAE08 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694. ${lt(a)}\uAC1C\uB294 \uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD574 \uADF8\uB300\uB85C \uB450\uC5C8\uC5B4\uC694.`:`\uBC29\uAE08 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694. ${lt(a)}\uAC1C\uB294 \uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD574 '${At}'\uC5D0 \uC788\uC5B4\uC694 (\uC9C1\uC811 \uC62E\uAE30\uAC70\uB098 \uD55C \uBC88 \uB354 \uB20C\uB7EC \uBCF4\uC138\uC694).`:`\uBC29\uAE08 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694.`:t.state==="stopped"?t.note==="organizing"?`\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC\uAC00 \uC2DC\uC791\uB418\uC5B4 \uBA48\uCDC4\uC5B4\uC694. \uADF8\uB54C\uAE4C\uC9C0 ${n}\uAC1C\uB97C \uB098\uB234\uACE0, \uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uB2E4\uC2DC \uB204\uB974\uBA74 \uC774\uC5B4\uC11C \uD574\uC694.`:`\uBA48\uCDC4\uC5B4\uC694. \uADF8\uB54C\uAE4C\uC9C0 ${n}\uAC1C\uB97C \uB098\uB234\uC5B4\uC694.`:t.state==="error"?`\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694: ${t.error||"\uAE4C\uB2ED\uC744 \uC54C \uC218 \uC5C6\uC5B4\uC694"} ${(t.sorted??0)>0?`\uADF8\uB54C\uAE4C\uC9C0 \uB098\uB208 ${n}\uAC1C\uB294 \uADF8\uB300\uB85C \uC788\uC5B4\uC694.`:""}`.trim():""}function Uc(t){let[,n]=_(0),a=Dn.get(t.id)??t.open;return e("details",{class:"mem-panel mem-fold mem-ft-person","data-fact-person":t.title,open:a,onToggle:s=>{let i=s.currentTarget.open;i!==a&&(Dn.set(t.id,i),n(o=>o+1))},children:[e("summary",{class:"mem-panel-h",children:[e("b",{children:t.title}),e("span",{class:"mem-count",children:t.count}),e(j,{name:"down"})]}),a&&t.children]})}function tl(t){let[,n]=_(0),a=Dn.get(t.id)??t.open;return e("details",{class:"mem-ft-topic","data-topic":t.topic,open:a,onToggle:s=>{let i=s.currentTarget.open;i!==a&&(Dn.set(t.id,i),n(o=>o+1))},children:[e("summary",{children:[e("b",{children:t.title}),t.tools,e("span",{class:"mem-count",children:lt(t.count)}),e(j,{name:"down"})]}),a&&t.hint&&e("p",{class:"field-hint",children:t.hint}),a&&t.children]})}function Jc(t){let n=Pe(),a=t.fact;return e("div",{class:`mem-fact mem-fact-c${t.off?" is-off":""}`,"data-fact":a.id,children:[t.picking&&e("span",{class:"mem-pick","aria-hidden":"true",children:e(Lt,{on:t.picked})}),e("button",{class:"mem-fact-open","aria-label":t.picking?`${a.id} \uACE0\uB974\uAE30`:`${a.id} \uC0AC\uC2E4 \uACE0\uCE58\uAE30`,"aria-pressed":t.picking?t.picked:void 0,onClick:t.onOpen,children:[e("span",{class:"mem-fact-text",children:n(a.text)}),e("span",{class:"mem-fact-meta",children:[e("span",{class:"mem-fact-id",children:a.id}),t.who&&e(ne,{children:a.about||"\uADF8 \uBC16"}),a.state===!0&&e(ne,{children:"\uC9C0\uAE08 \uC0C1\uD0DC"}),sl(a)&&e(ne,{tone:"ok",children:"\uC9C1\uC811 \uACE0\uCE68"}),t.pinned&&e(ne,{tone:"ok",children:"\uC911\uC694"}),(a.unaware?.length??0)+(a.guess?.length??0)>0&&e(ne,{tone:"warn",children:"\uBAA8\uB974\uB294 \uC0AC\uB78C \uC788\uC74C"}),t.off==="merged"&&e(ne,{tone:"warn",children:[a.replacedBy,"\uB85C \uD569\uCCD0\uC9D0"]})]})]})]})}function Gc({fact:t,replaced:n,topic:a,byHand:s,locked:i,onMove:o,onClose:r}){let{act:l,chatId:m,info:c,store:u,busy:d}=W(),f=en(c,u),[p,g]=_(t.text),[v,k]=_(Dt(t.knownBy)),[w,D]=_(Dt(t.unaware)),[S,y]=_(Dt(t.guess)),x=t.sceneId?u?.scenes.find(M=>M.id===t.sceneId):null,A=async()=>{await l(()=>E.patch(O(m,`/facts/${ye(t.id)}`),{text:p,...f?{knownBy:v,unaware:w,guess:S}:{}}),"\uC0AC\uC2E4\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["store","info"])&&r()},T=async()=>{await ae(`${t.id} \uC0AC\uC2E4\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:nl(u?.facts??[],[t.id]),ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await l(()=>E.del(O(m,`/facts/${ye(t.id)}`)),"\uC0AC\uC2E4\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["store","info"])&&r()};return e($e,{title:e(z,{children:[t.id,e("span",{class:"mem-sub",children:t.about||"\uADF8 \uBC16"})]}),onClose:r,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{T()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",onClick:()=>{A()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:[!n&&e($t,{id:t.id}),x&&e(Ge,{scene:x,label:"\uC5D0\uC11C \uC54C\uAC8C \uB428"})]}),n&&e("p",{class:"mem-note",children:[t.replacedBy,"\uB85C \uD569\uCCD0\uC838\uC11C \uAE30\uC5B5\uC5D0\uB294 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC544\uC694. \uACE0\uCE58\uB824\uBA74 ",t.replacedBy," \uB97C \uACE0\uCCD0 \uC8FC\uC138\uC694."]}),e(K,{label:"\uC0AC\uC2E4",value:p,onValue:g,long:!0,rows:4}),e(Qe,{text:t.text}),a!==void 0&&e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC8FC\uC81C"}),e("div",{class:"chips mem-ft-chips",role:"group","aria-label":"\uC8FC\uC81C \uACE0\uB974\uAE30",children:[_t.map(M=>e("button",{class:"chip","aria-pressed":a===M.key,disabled:d||i,onClick:()=>{a===M.key?null:o(M.key)},children:M.label},M.key)),e("button",{class:"chip","aria-pressed":a===null,disabled:d||i,onClick:()=>{a===null?null:o(null)},children:At})]}),e("span",{class:"field-hint",children:i?"\uC815\uB9AC\uAC00 \uB05D\uB09C \uB4A4\uC5D0 \uC62E\uAE38 \uC218 \uC788\uC5B4\uC694.":s?"\uC9C1\uC811 \uC62E\uAE34 \uC0AC\uC2E4\uC774\uC5D0\uC694. \uC8FC\uC81C\uB97C \uB2E4\uC2DC \uB098\uB220\uB3C4 \uC774 \uC790\uB9AC\uC5D0 \uC788\uC5B4\uC694.":"\uB204\uB974\uBA74 \uBC14\uB85C \uC62E\uACA8\uC694. \uD654\uBA74\uC5D0\uC11C \uB098\uB220 \uBCF4\uB294 \uB370\uB9CC \uC4F0\uACE0, \uB2F5\uBCC0\uC5D0 \uB123\uB294 \uAE30\uC5B5 \uAE00\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694."})]}),f?e(z,{children:[e(K,{label:"\uC544\uB294 \uC0AC\uB78C",value:v,onValue:k,placeholder:"\uBE44\uC6CC \uB450\uBA74 \uB530\uB85C \uC815\uD558\uC9C0 \uC54A\uC544\uC694",hint:"\uC27C\uD45C\uB85C \uB098\uB220\uC694."}),e(K,{label:"\uC544\uC9C1 \uBAA8\uB974\uB294 \uC778\uBB3C",value:w,onValue:D,placeholder:"\uBAA8\uB450 \uC54C\uBA74 \uBE44\uC6CC\uC694"}),e(K,{label:"\uC9D0\uC791\uB9CC \uD558\uB294 \uC778\uBB3C",value:S,onValue:y,placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}):e(z,{children:[e(tn,{label:"\uC544\uB294 \uC0AC\uB78C",list:t.knownBy,tone:"ok"}),e(tn,{label:"\uBAA8\uB974\uB294 \uC0AC\uB78C",list:t.unaware,tone:"warn"}),e(tn,{label:"\uC9D0\uC791\uB9CC",list:t.guess})]})]})}function Yc({data:t}){let{act:n,chatId:a,store:s}=W(),i=r=>r?s?.scenes.find(l=>l.id===r)??null:null,o=(r,l,m)=>{n(()=>E.post(O(a,`/conflicts/${ye(r)}`),{action:l}),m,["conflicts","info"])};return e(se,{title:t.open?`\uC11C\uB85C \uB2E4\uB978 \uAE30\uB85D ${t.open}\uAC74`:"\uC11C\uB85C \uB2E4\uB978 \uAE30\uB85D (\uBAA8\uB450 \uB2F5\uD568)",open:t.open>0,hint:"\uAC19\uC740 \uC0AC\uB78C \xB7 \uB300\uC0C1\uC758 \uAE30\uB85D \uC911 \uC5B4\uAE0B\uB098 \uBCF4\uC774\uB294 \uAC70\uC608\uC694. \uBAA8\uB378 \uC5C6\uC774 \uAE00\uB9CC \uACAC\uC900 \uAC70\uB77C \uD2C0\uB9B4 \uC218 \uC788\uC5B4\uC694. '\uC55E\uC758 \uAC83 \uB0A8\uAE30\uAE30' \xB7 '\uB4A4\uC758 \uAC83 \uB0A8\uAE30\uAE30'\uB294 \uB0A8\uAE30\uC9C0 \uC54A\uC740 \uCABD\uC744 \uAE30\uC5B5 \uCE78\uC5D0\uC11C\uB9CC \uBE7C\uACE0(\uC9C0\uC6B0\uC9C0 \uC54A\uC544\uC694), '\uB458 \uB2E4 \uB9DE\uC74C' \xB7 '\uBB34\uC2DC'\uB294 \uC544\uBB34\uAC83\uB3C4 \uBC14\uAFB8\uC9C0 \uC54A\uC544\uC694.",children:t.conflicts.map(r=>e("div",{class:"mem-conflict",children:[e("b",{children:[r.about,": ",r.reason]}),e("div",{class:"mem-pair",children:[["\uC55E",r.a,r.aText,r.aScene],["\uB4A4",r.b,r.bText,r.bScene]].map(([l,m,c,u])=>e("div",{class:"mem-pair-side",children:[e("small",{children:[l," ",m]}),e("p",{children:c}),e(Ge,{scene:i(u)})]},l))}),r.status==="open"?e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>o(r.id,"keepA","\uC55E\uC758 \uAC83\uC744 \uB0A8\uAE30\uACE0 \uB4A4\uC758 \uAC83\uC740 \uAE30\uC5B5 \uCE78\uC5D0\uC11C \uBE90\uC5B4\uC694."),children:"\uC55E\uC758 \uAC83 \uB0A8\uAE30\uAE30"}),e("button",{class:"btn small",onClick:()=>o(r.id,"keepB","\uB4A4\uC758 \uAC83\uC744 \uB0A8\uAE30\uACE0 \uC55E\uC758 \uAC83\uC740 \uAE30\uC5B5 \uCE78\uC5D0\uC11C \uBE90\uC5B4\uC694."),children:"\uB4A4\uC758 \uAC83 \uB0A8\uAE30\uAE30"}),e("button",{class:"btn small",onClick:()=>o(r.id,"both","\uB458 \uB2E4 \uB9DE\uB294 \uAC83\uC73C\uB85C \uD588\uC5B4\uC694."),children:"\uB458 \uB2E4 \uB9DE\uC74C"}),e("button",{class:"btn small ghost",onClick:()=>o(r.id,"dismiss","\uC774 \uCDA9\uB3CC\uC744 \uBB34\uC2DC\uD588\uC5B4\uC694."),children:"\uBB34\uC2DC"})]}):e("p",{class:"field-hint",children:["\uB0B4 \uB2F5: ",Hc[r.status]??r.status," ",e("button",{class:"btn small ghost",onClick:()=>o(r.id,"reopen","\uB2E4\uC2DC \uC5F4\uC5C8\uC5B4\uC694."),children:"\uB2E4\uC2DC \uC5F4\uAE30"})]})]},r.id))})}var ol=40,Qc=400,il=30,ll=10,rl=8,Ps=8,Xc=10,ht=t=>t.replace(/\s+/g,"").toLowerCase(),Os=t=>t.filter((n,a)=>n&&t.findIndex(s=>ht(s)===ht(n))===a),cl=t=>t instanceof Error?t.message:String(t);function js(t){let{chatId:n,item:a=null}=t,s=t.messageId??a?.source?.messageId??null,[i,o]=_(a?.name??""),[r,l]=_(a?.details??""),[m,c]=_(a?.people??[]),[u,d]=_(a?.scenes??[]),[f,p]=_(a?.place??""),[g,v]=_(a?.keywords??[]),[k,w]=_(a?.pinned??!1),[D,S]=_(null),[y,x]=_(null),[A,T]=_(!1),[M,P]=_(!1),[B,$]=_(""),[V,me]=_(""),[re,Y]=_(!1);Z(()=>{if(!s)return;let C=!0;return E.get(`${ie(n,"/props/source")}?message=${ye(s)}`).then(R=>{if(!C)return;S(R);let U=R.scene?.id;!a&&U&&d(xe=>xe.length?xe:[U])}).catch(R=>C&&x(cl(R))),()=>{C=!1}},[n,s]);let ee=D?.source??a?.source??null,q={...a?.sceneTitles??{},...D?.scene?{[D.scene.id]:D.scene.title}:{}},Q=Os([...m,...D?.rule.people??[],...D?.people??[]]),N=re?Q:Q.slice(0,Math.max(Xc,m.length)),le=D?.places??t.places??[],H=D?.scene?.place??null,fe=H?le.find(C=>ht(C)===ht(H))??(le.length?null:H):null,F=C=>{if(m.some(R=>ht(R)===ht(C)))return c(m.filter(R=>ht(R)!==ht(C)));if(m.length>=rl)return oe(`\uC778\uBB3C\uC740 ${rl}\uBA85\uAE4C\uC9C0 \uC774\uC744 \uC218 \uC788\uC5B4\uC694.`,"error");c([...m,C])},ce=()=>{let C=B.trim().slice(0,il);if(ht(C).length<2)return oe("\uD0A4\uC6CC\uB4DC\uB294 \uB450 \uAE00\uC790 \uC774\uC0C1\uC774\uC5B4\uC57C \uD574\uC694.","error");if(g.some(R=>ht(R)===ht(C)))return $("");if(g.length>=ll)return oe(`\uD0A4\uC6CC\uB4DC\uB294 ${ll}\uAC1C\uAE4C\uC9C0\uC608\uC694.`,"error");v([...g,C]),$("")},ve=()=>{let C=V.trim().match(/^s?\s*(\d+)$/i);if(!C)return oe("\uC7A5\uBA74 \uBC88\uD638\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694. \uC608: S12","error");let R=`S${Number(C[1])}`;if(!u.includes(R)){if(u.length>=Ps)return oe(`\uC7A5\uBA74\uC740 ${Ps}\uAC1C\uAE4C\uC9C0 \uC774\uC744 \uC218 \uC788\uC5B4\uC694.`,"error");d([...u,R])}me("")},Fe=async()=>{if(!(!s||!i.trim()||(r.trim()||m.length||f||g.length)&&!await ae("AI \uCD08\uC548\uC73C\uB85C \uBC14\uAFC0\uAE4C\uC694?",{body:"\uC801\uC5B4 \uB454 \uC138\uBD80\uC0AC\uD56D \xB7 \uC778\uBB3C \xB7 \uC7A5\uC18C \xB7 \uD0A4\uC6CC\uB4DC\uB97C AI \uCD08\uC548\uC73C\uB85C \uBC14\uAFD4\uC694. \uC774\uC5B4 \uB454 \uC7A5\uBA74\uC740 \uADF8\uB300\uB85C\uC608\uC694.",ok:"\uBC14\uAFB8\uAE30"}))){T(!0);try{let R=await E.post(ie(n,"/props/draft"),{messageId:s,name:i});l(R.details),c(R.people),p(R.place??""),v(R.keywords),R.scenes.length&&d(U=>Os([...U,...R.scenes]).slice(0,Ps))}catch(R){vt(R)}finally{T(!1)}}},be=async()=>{P(!0);try{let C={name:i,details:r,people:m,scenes:u,place:f.trim()||null,keywords:g,pinned:k},R=a?await E.post(ie(n,`/prop/${ye(a.id)}`),{item:C}):await E.post(ie(n,"/props"),{messageId:s,item:C});oe(a?"\uC18C\uD488\uC744 \uACE0\uCCE4\uC5B4\uC694.":"\uC18C\uD488\uC73C\uB85C \uB0A8\uACBC\uC5B4\uC694.","info",!a&&t.onShow?{label:"\uBCF4\uAE30",run:t.onShow}:void 0),t.onSaved?.(R),t.onClose()}catch(C){vt(C),P(!1)}},qe=async()=>{if(!(!a||!await ae("\uC774 \uC18C\uD488\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{body:"\uB2F5\uC7A5\uC5D0\uB3C4 \uB354\uB294 \uB123\uC9C0 \uC54A\uC544\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})))try{let C=await E.del(ie(n,`/prop/${ye(a.id)}`));oe("\uC18C\uD488\uC744 \uC9C0\uC6E0\uC5B4\uC694."),t.onSaved?.(C),t.onClose()}catch(C){vt(C)}};return!a&&y===es?e($e,{title:t.title??"\uC18C\uD488\uC73C\uB85C \uB0A8\uAE30\uAE30",onClose:t.onClose,children:e("p",{class:"mem-note",children:y})}):e($e,{title:t.title??(a?"\uC18C\uD488 \uACE0\uCE58\uAE30":"\uC18C\uD488\uC73C\uB85C \uB0A8\uAE30\uAE30"),onClose:t.onClose,dirty:"auto",footer:e("div",{class:"mem-foot",children:[a&&e("button",{class:"btn small danger",onClick:()=>{qe()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("span",{class:"mem-foot-text"}),e("button",{class:"btn primary",disabled:!i.trim()||M||A,onClick:()=>{be()},children:M?"\uC800\uC7A5\uD558\uB294 \uC911\u2026":"\uC800\uC7A5"})]}),children:[e("div",{class:"field",children:[e("span",{class:"field-label",children:["\uC6D0\uBB38",ee?.number?` #${ee.number}`:""]}),ee?e("blockquote",{class:"mem-quote-text prop-source",children:ee.text}):!y&&s?e("span",{class:"field-hint",children:"\uC6D0\uBB38\uC744 \uC77D\uB294 \uC911\u2026"}):null,y&&e("span",{class:"field-hint",children:a?"\uC6D0\uBB38 \uBA54\uC2DC\uC9C0\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB0A8\uAE38 \uB54C \uC801\uC5B4 \uB454 \uC6D0\uBB38\uC774\uC5D0\uC694. AI\uB85C \uCC44\uC6B0\uAE30\uB294 \uC6D0\uBB38\uC774 \uC788\uC5B4\uC57C \uD574\uC694.":y})]}),e(K,{label:"\uC774\uB984",value:i,onValue:o,maxLength:ol,placeholder:"\uC608: \uD30C\uB780 \uBAA9\uB3C4\uB9AC"}),e("div",{class:"field",children:[e("button",{class:"btn small",disabled:!i.trim()||!s||!D||A||M,onClick:()=>{Fe()},children:[e(j,{name:"sparkle"}),A?"\uCC44\uC6B0\uB294 \uC911\u2026":"AI\uB85C \uCC44\uC6B0\uAE30 (\uC720\uB8CC)"]}),e("span",{class:"field-hint",children:"\uAE30\uC5B5 \uBAA8\uB378\uC5D0\uAC8C \uD55C \uBC88 \uBB3C\uC5B4 \uC138\uBD80\uC0AC\uD56D \xB7 \uC778\uBB3C \xB7 \uC7A5\uC18C \xB7 \uD0A4\uC6CC\uB4DC\uB97C \uCC44\uC6CC\uC694. \uACE0\uCCD0\uC11C \uC800\uC7A5\uD558\uBA74 \uB3FC\uC694."})]}),e(K,{label:"\uC138\uBD80\uC0AC\uD56D",value:r,onValue:l,long:!0,rows:6,maxLength:Qc,placeholder:"\uC0DD\uAE40\uC0C8 \xB7 \uB204\uAC00 \uB204\uAD6C\uC5D0\uAC8C \uC8FC\uC5C8\uB294\uC9C0 \xB7 \uC5BD\uD78C \uC77C \xB7 \uC5B4\uB514\uC5D0 \uC788\uB294\uC9C0"}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC778\uBB3C"}),Q.length?e("div",{class:"mem-chips prop-people",children:[N.map(C=>{let R=m.some(U=>ht(U)===ht(C));return e("button",{class:"chip","aria-pressed":R,onClick:()=>F(C),children:C},C)}),Q.length>N.length&&e("button",{class:"chip",onClick:()=>Y(!0),children:["\uB354 \uBCF4\uAE30 (",Q.length-N.length,")"]})]}):e("span",{class:"field-hint",children:D||y?"\uACE0\uB97C \uC218 \uC788\uB294 \uC0AC\uB78C\uC774 \uC544\uC9C1 \uC5C6\uC5B4\uC694.":"\uC0AC\uB78C \uBAA9\uB85D\uC744 \uC77D\uB294 \uC911\u2026"}),e("span",{class:"field-hint",children:"\uACE0\uB974\uBA74 \uD0A4\uC6CC\uB4DC\uAC00 \uB098\uC640\uB3C4 \uC774 \uC0AC\uB78C\uC774 \uC9C0\uAE08 \uC7A5\uBA74\uC774\uB098 \uB300\uD654\uC5D0 \uC788\uC744 \uB54C\uB9CC \uB123\uC5B4\uC694."})]}),e("div",{class:"field",children:[le.length?e(pe,{label:"\uC7A5\uC18C",value:f,options:[["","\uC774\uC5B4 \uB454 \uC7A5\uC18C \uC5C6\uC74C"],...Os(f?[f,...le]:le).map(C=>[C,C])],onChange:p}):e(K,{label:"\uC7A5\uC18C",value:f,onValue:p,maxLength:ol,placeholder:"\uC7A5\uBA74\uC758 \uC7A5\uC18C \uC774\uB984"}),fe&&ht(fe)!==ht(f)&&e("div",{class:"mem-chips",children:e("button",{class:"chip",onClick:()=>p(fe),children:["\uC6D0\uBB38 \uC7A5\uBA74\uC758 \uC7A5\uC18C: ",fe]})}),e("span",{class:"field-hint",children:"\uC9C0\uAE08 \uC7A5\uBA74\uC774 \uC774 \uC7A5\uC18C\uBA74 \uD0A4\uC6CC\uB4DC \uC5C6\uC774\uB3C4 \uB123\uC5B4\uC694. \uB298 \uADF8 \uC790\uB9AC\uC5D0 \uC788\uB294 \uAC83\uC5D0\uB9CC \uC774\uC5B4 \uC8FC\uC138\uC694."})]}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uC7A5\uBA74"}),u.length>0&&e("div",{class:"mem-chips",children:u.map(C=>e("button",{class:"chip","aria-label":`${C} \uBE7C\uAE30`,onClick:()=>d(u.filter(R=>R!==C)),children:[C,q[C]?` ${q[C]}`:"",e(j,{name:"close"})]},C))}),e("div",{class:"prop-add",children:[e("input",{class:"input",value:V,placeholder:"\uC7A5\uBA74 \uBC88\uD638 (\uC608: S12)",inputMode:"text",onInput:C=>me(C.target.value),onKeyDown:C=>cs(C)&&ve()}),e("button",{class:"btn small",disabled:!V.trim(),onClick:ve,children:"\uC787\uAE30"})]}),e("span",{class:"field-hint",children:"\uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uC774 \uC18C\uD488\uC774 \uB098\uC628 \uC7A5\uBA74\uC73C\uB85C \uAC08 \uC218 \uC788\uAC8C \uC774\uC5B4 \uB46C\uC694."})]}),e("div",{class:"field",children:[e("span",{class:"field-label",children:"\uD0A4\uC6CC\uB4DC"}),g.length>0&&e("div",{class:"mem-chips",children:g.map(C=>e("button",{class:"chip","aria-label":`${C} \uBE7C\uAE30`,onClick:()=>v(g.filter(R=>R!==C)),children:[C,e(j,{name:"close"})]},C))}),e("div",{class:"prop-add",children:[e("input",{class:"input",value:B,maxLength:il,placeholder:"\uB300\uD654\uC5D0\uC11C \uC774 \uC18C\uD488\uC744 \uBD80\uB974\uB294 \uB9D0",onInput:C=>$(C.target.value),onKeyDown:C=>cs(C)&&ce()}),e("button",{class:"btn small",disabled:!B.trim(),onClick:ce,children:"\uB354\uD558\uAE30"})]}),e("span",{class:"field-hint",children:"\uB0B4 \uC0C8 \uBA54\uC2DC\uC9C0\uB098 \uBC14\uB85C \uC55E \uB2F5\uC7A5\uC5D0 \uC774 \uB9D0\uC774 \uB098\uC624\uBA74 \uB123\uC5B4\uC694. \uBE44\uC6B0\uBA74 \uC774\uB984\uC73C\uB85C \uCC3E\uC544\uC694."})]}),e(ct,{label:"\uB298 \uB123\uAE30",hint:"\uD0A4\uC6CC\uB4DC\uAC00 \uB098\uC624\uC9C0 \uC54A\uC544\uB3C4 \uB2F5\uC7A5\uB9C8\uB2E4 \uB123\uC5B4\uC694.",checked:k,onChange:w}),e("p",{class:"field-hint",children:"\uB2F5\uC7A5\uB9C8\uB2E4 \uC18C\uD488\uC740 \uC138 \uAC1C \xB7 600\uC790\uAE4C\uC9C0 \uB4E4\uC5B4\uAC00\uC694 (\uB298 \uB123\uAE30 \u2192 \uD0A4\uC6CC\uB4DC \u2192 \uC7A5\uC18C \uCC28\uB840)."})]})}function dl(){let{chatId:t}=W(),[n,a]=_(null),[s,i]=_(null),[o,r]=_(null);return Z(()=>{let l=!0;return a(null),i(null),E.get(ie(t,"/props")).then(m=>l&&a(m)).catch(m=>l&&i(cl(m))),()=>{l=!1}},[t]),s?e("p",{class:"mem-note warn",children:["\uC18C\uD488\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. ",s]}):n?e(z,{children:[e(se,{title:"\uC18C\uD488",count:n.count,hint:`\uCC44\uD305\uC5D0\uC11C \uC9C1\uC811 \uACE0\uB978 \uBB3C\uAC74 \xB7 \uADF8\uB9BC \xB7 \uD3B8\uC9C0 \uAC19\uC740 \uAC83\uC774\uC5D0\uC694. \uB298 \uB123\uAE30 \xB7 \uD0A4\uC6CC\uB4DC \xB7 \uC7A5\uC18C\uAC00 \uB9DE\uC73C\uBA74 \uB2F5\uC7A5\uC5D0 \uB123\uC5B4\uC694 (${n.inject.items}\uAC1C \xB7 ${n.inject.chars}\uC790\uAE4C\uC9C0).`,children:[!n.items.length&&e(at,{title:"\uC544\uC9C1 \uB0A8\uAE34 \uC18C\uD488\uC774 \uC5C6\uC5B4\uC694",children:"\uCC44\uD305\uC5D0\uC11C \uAE00\uC744 \uB4DC\uB798\uADF8\uD574 '\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC'\uB97C \uB204\uB974\uACE0, \uB098\uC628 \uCC3D\uC5D0\uC11C '\uC18C\uD488 \uC815\uB9AC'\uB85C \uBC14\uAFD4 \uB0A8\uACA8\uC694."}),n.items.length>0&&e("div",{class:"mem-rows",children:n.items.map(l=>e(ca,{id:`${t}|prop|${l.id}`,class:"prop-card",attrs:{"data-prop":l.id},title:e("b",{class:"mem-title",children:[l.pinned&&e(j,{name:"pin"}),l.name]}),children:e("div",{class:"mem-wcard mem-wfold-body",children:[e("div",{class:"mem-wcard-main",children:[l.details&&e("span",{class:"mem-sum open",children:l.details}),e(tn,{label:"\uC778\uBB3C",list:l.people}),e(tn,{label:"\uC7A5\uC18C",list:l.place?[l.place]:[]}),e("span",{class:"mem-meta",children:[e("span",{children:["\uD0A4\uC6CC\uB4DC ",l.keywords.join(", ")]}),l.source?.number?e("span",{children:["\uC6D0\uBB38 #",l.source.number]}):null,l.pinned&&e("span",{children:"\uB298 \uB123\uAE30"})]}),l.scenes.length>0&&e("span",{class:"mem-links",children:l.scenes.map(m=>e(Ge,{scene:{id:m,title:l.sceneTitles?.[m]??""}},m))})]}),e(nt,{label:`${l.name} \uACE0\uCE58\uAE30`,onClick:()=>r(l)})]})},l.id))})]}),o&&e(js,{chatId:t,item:o,places:n.places,onClose:()=>r(null),onSaved:a},o.id)]}):e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"})}function hn({t,onOpen:n,pick:a,picked:s,onPick:i,badge:o}){let{info:r}=W(),l=Pe(),m=t.status!=="open",c=[t.who,t.toward].filter(Boolean).join(" \u2192 "),u=t.due?`\uC57D\uC18D\uD55C \uB54C ${[t.due.date,t.due.time].filter(Boolean).join(" ")}`:t.period?`\uAE30\uAC04 ${t.period.from.slice(2,10)}~${t.period.to.slice(2,10)}`:"";return e("div",{class:`mem-thread${m?" is-off":""}`,"data-tid":t.id,children:[a&&e("button",{class:"mem-pick","aria-label":`${t.id} \uACE0\uB974\uAE30`,"aria-pressed":s,onClick:i,children:e(Lt,{on:!!s})}),e("button",{class:"mem-card-main",onClick:n,children:[e("span",{class:"mem-tags",children:[o&&e("span",{class:"mem-badge",children:o}),e(ne,{tone:m?void 0:"ink",children:t.plan?"\uC791\uAC00 \uACC4\uD68D":St[t.kind]??t.kind}),r?.recallPrefs?.pinned.includes(t.id)&&e(ne,{tone:"ok",children:"\uC911\uC694"}),r?.recallPrefs?.excluded.includes(t.id)&&e(ne,{tone:"warn",children:"\uBE8C"})]}),e("b",{class:"mem-title",children:l(t.title)}),t.latest&&!m&&e("span",{class:"mem-now",children:["\uC9C0\uAE08: ",l(t.latest.text)]}),e("span",{class:"mem-meta",children:[e("span",{children:t.id}),c&&e("span",{children:c}),u&&e("span",{children:u}),(t.unaware?.length??0)>0&&e("span",{children:["\uBAA8\uB984: ",t.unaware.join(", ")]}),(t.guess?.length??0)>0&&e("span",{children:["\uC9D0\uC791\uB9CC: ",t.guess.join(", ")]}),m&&e("span",{children:["\uB2EB\uD798: ",l(t.closed?.how)]})]})]}),!a&&e(nt,{label:`${t.id} \uD56D\uBAA9 \uACE0\uCE58\uAE30`,onClick:n})]})}function ml({focus:t}){let{info:n,threads:a,act:s,chatId:i,actions:o,log:r,trim:l,jump:m}=W(),[c,u]=_("all"),[d,f]=_("all"),[p,g]=_(null),[v,k]=_(!1),[w,D]=_(new Set);if(Z(()=>{t&&g(t)},[t]),!a||!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let S=oa(n,a),y=N=>S-sa(N)>=pn,x=a.filter(N=>N.status==="open"),A=a.filter(N=>N.status!=="open"),T=x.filter(N=>N.plan),M=[...new Set(x.flatMap(N=>[N.who,N.toward]).filter(Boolean).flatMap(N=>String(N).split(/\s*[·,]\s*/)))],P=N=>d!=="all"&&![N.who,N.toward].some(le=>le&&String(le).includes(d))?!1:c==="all"?!0:c==="old"?y(N):N.kind===c,B=N=>N.due?.date||N.period?.to||"",$=(N,le)=>(B(N)?0:1)-(B(le)?0:1)||B(N).localeCompare(B(le)),V=ns.map(N=>[N,x.filter(le=>le.kind===N&&!le.plan&&P(le)).sort(N==="promise"?$:()=>0)]).filter(([,N])=>N.length),me=x.filter(N=>!N.plan&&P(N)),re=p?a.find(N=>N.id===p):null,Y=o[0]?.undo?o[0]:null,ee=N=>{let le=new Set(w);le.has(N)?le.delete(N):le.add(N),D(le)},q=async()=>{let N=[...w],le=[];await s(async()=>{try{for(let fe of N)await E.post(O(i,`/threads/${ye(fe)}/close`),{how:"\uC9C1\uC811 \uB2EB\uC74C"}),le.push(fe)}finally{le.length&&r(`${le.join(", ")} \uB2EB\uC74C`,async()=>{for(let fe of le)await E.post(O(i,`/threads/${ye(fe)}/reopen`))})}},`${N.length}\uAC1C\uB97C \uB2EB\uC558\uC5B4\uC694. \uC704\uC758 '\uB418\uB3CC\uB9AC\uAE30'\uB85C \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694.`,["threads","info"])&&(D(new Set),k(!1))},Q=async()=>{let N=[...w];if(!await ae(`\uD56D\uBAA9 ${N.length}\uAC1C\uB97C \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uAE30\uC5B5\uC5D0\uC11C \uC544\uC608 \uC9C0\uC6CC\uC694. \uB2E4\uC2DC \uC815\uB9AC\uD574\uB3C4 \uB418\uC0B4\uC544\uB098\uC9C0 \uC54A\uACE0, \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB05D\uB09C \uC77C\uC774\uBA74 '\uB2EB\uAE30'\uAC00 \uB098\uC544\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0}))return;await s(async()=>{for(let H of N)await E.del(ie(i,`/threads/${ye(H)}`))},`\uD56D\uBAA9 ${N.length}\uAC1C\uB97C \uC9C0\uC6E0\uC5B4\uC694.`,["threads","info"])&&(D(new Set),k(!1))};return e(z,{children:[e("p",{class:"field-hint mem-lead",children:["\uC57D\uC18D \xB7 \uAC10\uC815 \xB7 \uC0C1\uD0DC \xB7 \uBE44\uBC00 \xB7 \uBBF8\uD574\uACB0 \uC77C\uC774\uC5D0\uC694. \u22EE \uB97C \uB204\uB974\uBA74 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6B0\uACE0, \uC798\uBABB \uB2EB\uD78C \uAC83\uC740 \uB2E4\uC2DC \uC5F4\uACE0, \uB05D\uB09C \uC77C\uC740 \uB2EB\uC544\uC694. \uC9C1\uC811 \uACE0\uCE5C \uAC83\uC740 \uB2E4\uC2DC \uC368\uB3C4 \uB0A8\uC544\uC694. \uC5EC\uB7EC \uAC1C\uB97C \uB9D0\uB85C \uD55C\uAEBC\uBC88\uC5D0 \uB2EB\uAC70\uB098 \uACE0\uCE58\uB824\uBA74"," ",e("button",{class:"mem-inline",onClick:()=>m({tab:"curate"}),children:"AI \uC815\uB9AC"}),"\uC5D0 \uBD80\uD0C1\uD560 \uC218 \uC788\uC5B4\uC694."]}),Y&&e("div",{class:"mem-note",role:"status",children:[e("span",{children:Y.text}),e("button",{class:"btn small",onClick:()=>{s(async()=>{await Y.undo(),Y.undo=null,Y.text+=" (\uB418\uB3CC\uB9BC)"},"\uB418\uB3CC\uB838\uC5B4\uC694.",["threads","info"])},children:[e(j,{name:"undo"}),"\uB418\uB3CC\uB9AC\uAE30"]})]}),T.length>0&&e(se,{title:"\uC791\uAC00 \uACC4\uD68D",count:T.length,hint:l?b("\uC791\uAC00 \uACC4\uD68D\uC740 \uC4F0\uC9C0 \uC54A\uAE30\uB85C \uD574\uC11C, \uB2F5\uC7A5\uC5D0 \uB123\uC9C0 \uC54A\uACE0 \uC0C8\uB85C \uB9CC\uB4E4\uC9C0\uB3C4 \uC54A\uC544\uC694. \uC608\uC804\uC5D0 \uB0A8\uC740 \uAC83\uC740 \uC5EC\uAE30\uC11C \uB2EB\uAC70\uB098 \uC9C0\uC6B8 \uC218 \uC788\uC5B4\uC694."):b("OOC(\uC774\uC57C\uAE30 \uBC16 \uB300\uD654)\uC5D0\uC11C \uC815\uD55C \uC55E\uC73C\uB85C\uC758 \uC804\uAC1C\uC608\uC694. \uB2F5\uC7A5\uC5D0\uB294 \uAE30\uBCF8\uC73C\uB85C '\uAC10\uCD94\uB294 \uAC83'(\uB2F5 \uC5C6\uB294 \uD55C \uC904)\uB9CC '\uC544\uC9C1 \uBC1D\uD788\uC9C0 \uB9D0 \uAC83'\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC11C, \uC778\uBB3C\uC774 \uBBF8\uB9AC \uC54C\uC544\uCC44\uC9C0 \uC54A\uC544\uC694. \uC774\uC57C\uAE30\uC5D0\uC11C \uB2E4 \uB4DC\uB7EC\uB098\uBA74 \uB2EB\uD600\uC694."),children:[!l&&e("button",{class:`chip${n.planAnswers?" on":""}`,"aria-pressed":!!n.planAnswers,onClick:()=>{s(()=>E.post(O(i,"/plan-answers"),{on:!n.planAnswers}),n.planAnswers?b("\uC791\uAC00 \uACC4\uD68D\uC740 \uAC10\uCD94\uB294 \uAC83\uB9CC \uB2F5\uC7A5\uC5D0 \uB123\uC5B4\uC694."):b("\uC791\uAC00 \uACC4\uD68D\uC758 \uB2F5\uAE4C\uC9C0 \uB2F5\uC7A5\uC5D0 \uB123\uC5B4\uC694."),["info"])},children:n.planAnswers?"\uB2F5\uAE4C\uC9C0 \uB123\uB294 \uC911":"\uB2F5\uC740 \uB123\uC9C0 \uC54A\uB294 \uC911"}),!l&&n.planAnswers&&e("p",{class:"field-hint",children:"\uB2F5\uAE4C\uC9C0 \uB123\uC73C\uBA74 \uBCF5\uC120\uC744 \uB9DE\uCDB0 \uAE54\uAE30\uB294 \uC26C\uC6CC\uC9C0\uC9C0\uB9CC, AI \uAC00 \uC778\uBB3C \uC0DD\uAC01\uC774\uB098 \uC11C\uC220\uC5D0 \uB2F5\uC744 \uD758\uB9B4 \uC218 \uC788\uC5B4\uC694."}),T.map(N=>e(hn,{t:N,onOpen:()=>g(N.id)},N.id))]}),e("div",{class:"mem-chips",role:"group","aria-label":"\uAC70\uB974\uAE30",children:[[["all","\uC804\uCCB4"],["old",`\uC624\uB798\uB428 ${x.filter(N=>!N.plan&&y(N)).length}`],...ns.map(N=>[N,St[N]])].map(([N,le])=>e("button",{class:"chip","aria-pressed":c===N,onClick:()=>u(N),children:le},N)),M.length>0&&e("select",{class:"select mem-who","aria-label":"\uC0AC\uB78C\uC73C\uB85C \uAC70\uB974\uAE30",value:d,onChange:N=>f(N.target.value),children:[e("option",{value:"all",children:"\uBAA8\uB4E0 \uC0AC\uB78C"}),M.map(N=>e("option",{value:N,children:N},N))]})]}),c==="old"&&e("p",{class:"field-hint",children:[b("\uBA54\uC2DC\uC9C0\uAC00 "),pn,"\uAC1C \uB118\uAC8C \uC313\uC774\uB3C4\uB85D \uB9D0\uC774 \uC5C6\uB294 \uC77C\uC774\uC5D0\uC694. \uB05D\uB0AC\uB294\uC9C0 \uBCF4\uACE0 \uC5EC\uB7FF \uACE8\uB77C \uB2EB\uC744 \uC218 \uC788\uC5B4\uC694."]}),me.length>0&&e("div",{class:"btn-row",children:[e("button",{class:"btn small","aria-pressed":v,onClick:()=>{k(!v),D(new Set)},children:[e(j,{name:"check"}),v?"\uACE0\uB974\uAE30 \uB05D":"\uC5EC\uB7FF \uACE8\uB77C \uB2EB\uAC70\uB098 \uC9C0\uC6B0\uAE30"]}),v&&e("button",{class:"btn small ghost",onClick:()=>D(new Set(me.map(N=>N.id))),children:["\uBCF4\uC774\uB294 ",me.length,"\uAC1C \uBAA8\uB450"]})]}),!V.length&&!T.length&&e(at,{title:"\uC5F4\uB9B0 \uD56D\uBAA9\uC774 \uC5C6\uC5B4\uC694."}),V.map(([N,le])=>e(se,{title:St[N],count:le.length,children:le.map(H=>e(hn,{t:H,onOpen:()=>g(H.id),pick:v,picked:w.has(H.id),onPick:()=>ee(H.id)},H.id))},N)),A.length>0&&e(se,{title:"\uB2EB\uD78C \uD56D\uBAA9",count:A.length,open:!1,children:A.map(N=>e(hn,{t:N,onOpen:()=>g(N.id)},N.id))}),e(Zc,{}),v&&w.size>0&&e("div",{class:"mem-bulk",role:"region","aria-label":"\uACE0\uB978 \uD56D\uBAA9",children:[e("span",{children:[w.size,"\uAC1C \uACE0\uB984"]}),e("button",{class:"btn small danger",onClick:()=>{Q()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn small primary",onClick:()=>{q()},children:"\uACE0\uB978 \uAC83 \uB2EB\uAE30"})]}),re&&e(ul,{t:re,onClose:()=>g(null)},re.id)]})}function pl({focus:t}){let{info:n,threads:a,clock:s}=W(),[i,o]=_(null);if(Z(()=>{t&&o(t)},[t]),!a||!n)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let r=a.filter(v=>v.kind==="promise"&&!v.mergedInto),l=new Map((n.deadlines??[]).map(v=>[v.id,v])),m=v=>v.due?.date||v.period?.to||"",c=r.filter(v=>v.status==="open"),u=c.filter(v=>l.get(v.id)?.state==="overdue").sort((v,k)=>m(v).localeCompare(m(k))),d=c.filter(v=>!u.includes(v)).sort((v,k)=>(m(v)?0:1)-(m(k)?0:1)||m(v).localeCompare(m(k))||(k.latest?.number??k.openedAt?.number??0)-(v.latest?.number??v.openedAt?.number??0)),f=r.filter(v=>v.status!=="open").sort((v,k)=>(k.closed?.at?.number??0)-(v.closed?.at?.number??0)),p=v=>{let k=l.get(v.id);return k?k.state==="shelved"?"\uAE30\uD55C \uC9C0\uB098\uACE0 \uD55C\uB3D9\uC548 \uB9D0 \uC5C6\uC74C":k.state==="unknown"?null:ia(k):null},g=i?a.find(v=>v.id===i):null;return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uC57D\uC18D\uB9CC \uBAA8\uC544 \uBD10\uC694. \uC9C0\uD0AC \uC57D\uC18D\uC740 \uAE30\uD55C\uC774 \uAC00\uAE4C\uC6B4 \uAC83\uBD80\uD130, \uB05D\uB09C \uC57D\uC18D\uC740 \uC5B4\uB5BB\uAC8C \uB05D\uB0AC\uB294\uC9C0\uC640 \uD568\uAED8 \uB0A8\uC544\uC694. '\uC911\uC694'\uB85C \uB450\uBA74 \uAE30\uC5B5 \uCE78\uC774 \uBAA8\uC790\uB77C\uB3C4 \uB298 \uBA3C\uC800 \uB4E4\uC5B4\uAC00\uC694.")}),!c.length&&!f.length&&e(at,{title:"\uC544\uC9C1 \uC57D\uC18D\uC774 \uC5C6\uC5B4\uC694.",children:"\uC815\uB9AC\uAC00 \uB05D\uB098\uBA74 \uC774\uC57C\uAE30 \uC18D \uC57D\uC18D\uC774 \uC5EC\uAE30\uC5D0 \uBAA8\uC5EC\uC694."}),u.length>0&&e(se,{title:"\uAE30\uD55C \uC9C0\uB09C \uC57D\uC18D",count:u.length,hint:`${s==="real"?"\uC624\uB298 \uB0A0\uC9DC\uB85C":"\uC791\uC911 \uB0A0\uC9DC\uB85C"} \uAE30\uD55C\uC774 \uC9C0\uB0AC\uB294\uB370 \uC544\uC9C1 \uC9C0\uCF30\uB2E4\uB294 \uB9D0\uC774 \uC5C6\uB294 \uC57D\uC18D\uC774\uC5D0\uC694. \uC9C0\uCF30\uAC70\uB098 \uAE68\uC84C\uC73C\uBA74 \uB2EB\uC544 \uC8FC\uC138\uC694.`,children:u.map(v=>e(hn,{t:v,badge:p(v),onOpen:()=>o(v.id)},v.id))}),d.length>0&&e(se,{title:"\uC9C0\uCF1C\uC57C \uD560 \uC57D\uC18D",count:d.length,children:d.map(v=>e(hn,{t:v,badge:p(v),onOpen:()=>o(v.id)},v.id))}),f.length>0&&e(se,{title:"\uB05D\uB09C \uC57D\uC18D",count:f.length,open:!1,hint:"\uC9C0\uD0A8 \uAC83 \xB7 \uAE68\uC9C4 \uAC83 \xB7 \uCDE8\uC18C\uB41C \uAC83",children:f.map(v=>e(hn,{t:v,onOpen:()=>o(v.id)},v.id))}),g&&e(ul,{t:g,onClose:()=>o(null)},g.id)]})}function ul({t,onClose:n}){let{act:a,chatId:s,info:i,store:o}=W(),r=Pe(),l=en(i,o),m=t.status!=="open",[c,u]=_({title:t.title,who:String(t.who??"").split("\xB7").join(", "),toward:String(t.toward??"").split("\xB7").join(", "),detail:t.detail??"",latest:t.latest?.text??"",mystery:t.mystery??"",need:t.need??"",dueDate:t.due?.date??"",dueTime:t.due?.time??"",unaware:Dt(t.unaware),guess:Dt(t.guess)}),d=S=>u(y=>({...y,...S})),f=dn(o,t.openedAt?.number),p=dn(o,t.latest?.number),g=dn(o,t.closed?.evidence?.[0]?.number),v=async()=>{let S={title:c.title,detail:c.detail};t.plan||Object.assign(S,{who:c.who,toward:c.toward,latest:c.latest}),t.plan&&(S.mystery=c.mystery),t.kind==="emotion"&&(S.need=c.need),(t.kind==="promise"||t.kind==="pending")&&Object.assign(S,{dueDate:c.dueDate,dueTime:c.dueTime}),l&&Object.assign(S,{unaware:c.unaware,guess:c.guess}),await a(()=>E.post(O(s,`/threads/${ye(t.id)}/edit`),S),`${t.id} \uD56D\uBAA9\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.`,["threads","info"])&&n()},k=async()=>{await ae(`${t.id} \uC744(\uB97C) \uB05D\uB09C \uC77C\uB85C \uB2EB\uC744\uAE4C\uC694?`,{body:"\uB2EB\uC740 \uC77C\uC740 \uAE30\uC5B5 \uCE78\uC5D0 '\uB05D\uB09C \uC77C'\uB85C\uB9CC \uB0A8\uC544\uC694. \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694.",ok:"\uB2EB\uAE30"})&&await a(()=>E.post(O(s,`/threads/${ye(t.id)}/close`),{how:"\uC9C1\uC811 \uB2EB\uC74C"}),`${t.id} \uD56D\uBAA9\uC744 \uB2EB\uC558\uC5B4\uC694.`,["threads","info"])&&n()},w=async()=>{await a(()=>E.post(O(s,`/threads/${ye(t.id)}/reopen`)),`${t.id} \uD56D\uBAA9\uC744 \uB2E4\uC2DC \uC5F4\uC5C8\uC5B4\uC694.`,["threads","info"])&&n()},D=async()=>{await ae(`${t.id} \uD56D\uBAA9\uC744 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uAE30\uC5B5\uC5D0\uC11C \uC544\uC608 \uC9C0\uC6CC\uC694. \uB2E4\uC2DC \uC815\uB9AC\uD574\uB3C4 \uB418\uC0B4\uC544\uB098\uC9C0 \uC54A\uACE0, \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await a(()=>E.del(ie(s,`/threads/${ye(t.id)}`)),`${t.id} \uD56D\uBAA9\uC744 \uC9C0\uC6E0\uC5B4\uC694.`,["threads","info"])&&n()};return e($e,{title:e(z,{children:[t.id,e("span",{class:"mem-sub",children:[t.plan?"\uC791\uAC00 \uACC4\uD68D":St[t.kind],m?", \uB2EB\uD798":""]})]}),onClose:n,full:!0,footer:e("div",{class:"mem-foot",children:[e("button",{class:"btn small danger",onClick:()=>{D()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),m?e("button",{class:"btn small",onClick:()=>{w()},children:"\uB2E4\uC2DC \uC5F4\uAE30"}):e("button",{class:"btn small",onClick:()=>{k()},children:"\uB05D\uB09C \uC77C\uB85C \uB2EB\uAE30"}),e("button",{class:"btn primary",onClick:()=>{v()},children:"\uC800\uC7A5"})]}),children:[e("div",{class:"mem-sheet-tools",children:!m&&e($t,{id:t.id})}),t.latest&&e("p",{class:"mem-note",children:e("span",{children:["\uC9C0\uAE08",t.latest.at?` (${t.latest.at})`:"",": ",e("b",{children:r(t.latest.text)})]})}),m&&t.closed?.how&&e("p",{class:"field-hint",children:["\uC5B4\uB5BB\uAC8C \uB05D\uB0AC\uB098: ",r(t.closed.how)]}),e(K,{label:"\uC81C\uBAA9",value:c.title,onValue:S=>d({title:S})}),e(Qe,{text:t.title}),!t.plan&&e("div",{class:"mem-grid",children:[e(K,{label:"\uB204\uAD6C\uC758 \uC77C",value:c.who,onValue:S=>d({who:S}),placeholder:"\uC5EC\uB7FF\uC774\uBA74 \uC27C\uD45C"}),e(K,{label:"\uB204\uAD6C\uC5D0\uAC8C",value:c.toward,onValue:S=>d({toward:S}),placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}),e(K,{label:"\uC124\uBA85",value:c.detail,onValue:S=>d({detail:S}),long:!0,rows:3}),e(Qe,{text:t.detail}),!t.plan&&e(K,{label:"\uC9C0\uAE08 \uC0C1\uD0DC (\uBE44\uC6B0\uBA74 \uADF8\uB300\uB85C)",value:c.latest,onValue:S=>d({latest:S})}),t.plan&&e(K,{label:b("\uAC10\uCD94\uB294 \uAC83 (\uB2F5 \uC5C6\uC774, \uB2F5\uC7A5\uC5D0 \uAE30\uBCF8\uC73C\uB85C \uB4E4\uC5B4\uAC00\uB294 \uC904)"),value:c.mystery,onValue:S=>d({mystery:S}),placeholder:"\uB2E4\uC74C \uC7A5\uBD80 \uC815\uB9AC \uB54C \uC800\uC808\uB85C \uC801\uD600\uC694"}),t.kind==="emotion"&&e(K,{label:"\uD480\uB9AC\uB824\uBA74",value:c.need,onValue:S=>d({need:S})}),(t.kind==="promise"||t.kind==="pending")&&e("div",{class:"mem-grid",children:[e(K,{label:"\uAE30\uD55C \uB0A0\uC9DC (\uC791\uC911)",value:c.dueDate,onValue:S=>d({dueDate:S}),placeholder:"\uC608: 24-10-20 (\uBE44\uC6B0\uBA74 \uAE30\uD55C \uC5C6\uC74C)"}),e(K,{label:"\uAE30\uD55C \uC2DC\uAC01",value:c.dueTime,onValue:S=>d({dueTime:S}),placeholder:"\uC608: 17:00"})]}),l&&e("div",{class:"mem-grid",children:[e(K,{label:"\uC544\uC9C1 \uBAA8\uB974\uB294 \uC778\uBB3C",value:c.unaware,onValue:S=>d({unaware:S}),placeholder:"\uBAA8\uB450 \uC54C\uBA74 \uBE44\uC6CC\uC694"}),e(K,{label:"\uC9D0\uC791\uB9CC \uD558\uB294 \uC778\uBB3C",value:c.guess,onValue:S=>d({guess:S}),placeholder:"\uC5C6\uC73C\uBA74 \uBE44\uC6CC\uC694"})]}),(f||p||g)&&e("div",{class:"mem-links",children:[f&&e(Ge,{scene:f,label:"\uC5D0\uC11C \uC2DC\uC791"}),p&&p!==f&&e(Ge,{scene:p,label:"\uC5D0\uC11C \uBC14\uB01C"}),g&&e(Ge,{scene:g,label:"\uC5D0\uC11C \uB05D\uB0A8"})]}),t.cause&&e("p",{class:"field-hint",children:["\uC6D0\uC778: ",r(t.cause)]}),t.evidence?.[0]&&e("div",{class:"mem-quote",children:[e("small",{children:["\uCC98\uC74C \uC6D0\uBB38 #",t.evidence[0].number]}),e("blockquote",{children:Nt(t.evidence[0]).text})]})]})}function Zc(){let{act:t,chatId:n,trim:a}=W(),[s,i]=_(null),[o,r]=_(""),l={user:"\uB0B4 \uB9D0",assistant:"AI",narrator:"\uD574\uC124"},m=c=>{t(async()=>{i(await E.post(O(n,"/ooc"),c))},"\uC800\uC7A5\uD588\uC5B4\uC694. \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAE30\uC5B5\uBD80\uD130 \uB9DE\uCDB0\uC694.",[])};return e(se,{title:b("OOC \uB85C \uBCF8 \uBA54\uC2DC\uC9C0"),count:s?s.items.filter(c=>c.ooc).length:void 0,open:!1,hint:a?b("'OOC', '(OOC', '((' \uB85C \uC2DC\uC791\uD558\uB294 \uB0B4 \uBA54\uC2DC\uC9C0\uC640 \uAC70\uAE30\uC5D0 \uC774\uC57C\uAE30 \uBC16\uC73C\uB85C \uB2F5\uD55C AI \uBA54\uC2DC\uC9C0\uB294 \uC7A5\uBA74 \xB7 \uC0AC\uC2E4\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694. \uC798\uBABB \uBCF8 \uBA54\uC2DC\uC9C0\uB294 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694."):b("'OOC', '(OOC', '((' \uB85C \uC2DC\uC791\uD558\uB294 \uB0B4 \uBA54\uC2DC\uC9C0\uC640 \uAC70\uAE30\uC5D0 \uC774\uC57C\uAE30 \uBC16\uC73C\uB85C \uB2F5\uD55C AI \uBA54\uC2DC\uC9C0\uB294 \uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC218\uCCA9\uC5D0 \uB123\uC9C0 \uC54A\uC544\uC694. \uAC70\uAE30\uC11C \uC815\uD55C \uC55E\uC73C\uB85C\uC758 \uC804\uAC1C\uB9CC \uC791\uAC00 \uACC4\uD68D\uC73C\uB85C \uB0A8\uACA8\uC694. \uC798\uBABB \uBCF8 \uBA54\uC2DC\uC9C0\uB294 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694."),children:[s?s.items.length?s.items.map(c=>e("div",{class:"mem-sub-card",children:[e("span",{class:"mem-meta",children:[e("span",{children:["#",c.number]}),e("span",{children:l[c.role]??c.role}),e("span",{children:c.ooc?"OOC \uB85C \uBD04":"\uC774\uC57C\uAE30\uB85C \uBD04"}),c.set!=null&&e("span",{children:"\uC9C1\uC811 \uC815\uD568"})]}),e("span",{class:"field-hint",children:c.preview}),e("div",{class:"btn-row",children:[c.ooc?e("button",{class:"btn small ghost",onClick:()=>m({id:c.id,ooc:!1}),children:"\uC774\uC57C\uAE30\uB85C \uBCF4\uAE30"}):e("button",{class:"btn small ghost",onClick:()=>m({id:c.id,ooc:!0}),children:"OOC \uB85C \uBCF4\uAE30"}),c.set!=null&&e("button",{class:"btn small ghost",onClick:()=>m({id:c.id,ooc:null}),children:"\uC800\uC808\uB85C \uC815\uD558\uAC8C \uB418\uB3CC\uB9AC\uAE30"})]})]},c.id)):e("p",{class:"field-hint",children:b("OOC \uB85C \uBCF8 \uBA54\uC2DC\uC9C0\uAC00 \uC5C6\uC5B4\uC694.")}):e("button",{class:"btn small",onClick:()=>{t(async()=>i(await E.get(O(n,"/ooc"))),void 0,[])},children:"\uBD88\uB7EC\uC624\uAE30"}),e("div",{class:"inline-add",children:[e("input",{class:"input",type:"number",min:1,inputMode:"numeric",placeholder:b("\uBA54\uC2DC\uC9C0 \uBC88\uD638"),"aria-label":b("OOC \uB85C \uBCFC \uBA54\uC2DC\uC9C0 \uBC88\uD638"),value:o,onInput:c=>r(c.target.value)}),e("button",{class:"btn small",disabled:!Number(o),onClick:()=>m({number:Number(o),ooc:!0}),children:"\uC774 \uBC88\uD638\uB97C OOC \uB85C"})]})]})}var ed=Object.entries(na),fl=(t,n)=>(Date.parse(`${t}:00Z`)-Date.parse(`${n}:00Z`))/6e4;function bl(){let{info:t,act:n,chatId:a,jump:s}=W(),[i,o]=_(null),[r,l]=_(!1),[m,c]=_(null);if(Z(()=>{E.get(O(a,"/names")).then(c).catch(()=>c(null))},[a]),!t)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let u=t.routineItems??[],d=[...new Set([...t.personas??[],...t.cast??[]].filter(k=>k&&k!=="User"))],f=[...new Set([...u.map(k=>k.who),...d])].filter(Boolean),p=t.routineSetting,g=t.routineGaps??[],v=(m?.duplicates?.length??0)+(m?.suggestions?.length??0);return e(z,{children:[e("p",{class:"field-hint mem-lead",children:"\uC0AC\uB78C\uB9C8\uB2E4 \uB9C8\uC9C0\uB9C9 \uC2DD\uC0AC \xB7 \uC53B\uAE30 \xB7 \uAFB8\uBC08 \xB7 \uC7A0 \xB7 \uC57D\uC774\uC5D0\uC694. \uBA87 \uB07C\uC9F8\uC778\uC9C0, \uBA87 \uC2DC\uAC04 \uC7A4\uB294\uC9C0\uB294 \uC9C0\uBB38\uC758 \uC791\uC911 \uC2DC\uAC01\uC73C\uB85C \uACC4\uC0B0\uD574\uC694."}),p&&!p.enabled&&e("div",{class:"mem-note",role:"status",children:[e("span",{children:[b("\uC774 \uBC29\uC5D0\uC11C\uB294 \uCD5C\uADFC \uC0DD\uD65C \uAE30\uB85D\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694("),p.room==="off"?b("\uC774 \uBC29 \uC124\uC815\uC5D0\uC11C \uAEBC \uB460"):b("\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12\uC774 \uAEBC\uC9D0\uC774\uACE0 \uC774 \uBC29\uC740 \uAE30\uBCF8\uAC12\uC744 \uB530\uB984"),b("). \uC0C8 \uBA54\uC2DC\uC9C0\uC5D0\uC11C \uC0DD\uD65C\uC744 \uC77D\uC9C0 \uC54A\uACE0 \uAE30\uC5B5 \uCE78\uC5D0\uB3C4 \uB123\uC9C0 \uC54A\uC544\uC694. \uC788\uB294 \uAE30\uB85D\uC740 \uADF8\uB300\uB85C\uC608\uC694.")]}),e("button",{class:"btn small primary",onClick:()=>{n(()=>E.post(O(a,"/routine-mode"),{mode:p.global===!1?"on":"default"}),b("\uC774 \uBC29\uC5D0\uC11C \uCD5C\uADFC \uC0DD\uD65C \uAE30\uB85D\uC744 \uCF30\uC5B4\uC694. \uC0C8 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uC774\uC5B4\uC11C \uC801\uC5B4\uC694."),["info"])},children:b("\uC774 \uBC29\uC5D0\uC11C \uCF1C\uAE30")})]}),p?.enabled!==!1&&g.length>0&&e("p",{class:"field-hint",children:[b("\uBA54\uC2DC\uC9C0 "),g.map(k=>k.from===k.to?`${k.from}\uBC88`:`${k.from}~${k.to}\uBC88`).join(", "),"\uC740(\uB294) \uC0DD\uD65C \uAE30\uB85D\uC774 \uAEBC\uC838 \uC788\uB358 \uB3D9\uC548 \uC815\uB9AC\uD574\uC11C \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694. \uADF8 \uAD6C\uAC04\uB3C4 \uCC44\uC6B0\uB824\uBA74 \uD55C\uB208\uC5D0\uC758 \uC7A5\uBA74 \uC815\uB9AC \uC904\uC744 \uD3BC\uCCD0 '\uAE30\uC5B5 \uCD08\uAE30\uD654'\uB97C \uB20C\uB7EC\uC694(\uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uC804\uCCB4\uB97C \uB2E4\uC2DC \uC77D\uC5B4 \uAC12\uC774 \uB4E4\uC5B4\uC694)."]}),v>0&&e("div",{class:"mem-note",role:"status",children:[e("span",{children:["\uAC19\uC740 \uC0AC\uB78C\uC774 \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uB530\uB85C \uC800\uC7A5\uB418\uC5C8\uC744 \uC218 \uC788\uC5B4\uC694 (",v,"\uAC74). \uC190\uBCF4\uAE30 \u203A \uC774\uB984 \uC815\uB9AC\uC5D0\uC11C \uD55C \uC0AC\uB78C\uC73C\uB85C \uBAA8\uC744 \uC218 \uC788\uC5B4\uC694."]}),e("button",{class:"btn small",onClick:()=>s({tab:"names"}),children:"\uC774\uB984 \uC815\uB9AC \uC5F4\uAE30"})]}),d.length>=2&&e(td,{people:d}),e(se,{title:"\uC9C0\uAE08 \uB4E4\uC5B4\uAC00\uB294 \uC0DD\uD65C \uAE30\uB85D",children:t.routine?e("pre",{class:"mem-pre",children:t.routine}):e(at,{title:"\uC544\uC9C1 \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694."})}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>l(!0),children:[e(j,{name:"plus"}),"\uBE60\uC9C4 \uAE30\uB85D \uB354\uD558\uAE30"]}),e("button",{class:"btn small ghost",onClick:()=>s({tab:"settings"}),children:"\uC124\uC815\uC5D0\uC11C \uBCF4\uAE30"})]}),e("p",{class:"field-hint",children:["\uD2C0\uB9B0 \uAE30\uB85D\uC740 \u22EE \uC5D0\uC11C \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6CC\uC694. \uC9C1\uC811 \uACE0\uCE5C \uAE30\uB85D\uC740 \uB2E4\uC2DC \uC368\uB3C4 \uB0A8\uC544\uC694. \uC2DC\uAC01\uC740 \uC791\uC911 \uC2DC\uAC01\uC774\uC5D0\uC694",t.storyNow?` (\uC791\uC911 \uC9C0\uAE08 ${t.storyNow.replace("T"," ")})`:"","."]}),f.map(k=>{let w=u.filter(x=>x.who===k).slice().reverse();if(!w.length)return null;let D=(x,A)=>{let T=w.slice(A+1).find(M=>M.what==="meal"&&!M.substitute);return x.what==="meal"&&!x.substitute&&!!(T?.at&&x.at)&&fl(x.at,T.at)>=0&&fl(x.at,T.at)<120},S=w.filter(x=>x.what==="meal"&&!x.substitute).length,y=S-w.filter((x,A)=>D(x,A)).length;return e(se,{title:k,count:w.length,open:!1,hint:S>y?`\uC2DD\uC0AC ${S}\uAC1C\uB294 ${y}\uB07C\uB85C \uC138\uC694 (\uB450 \uC2DC\uAC04 \uC548\uC5D0 \uC774\uC5B4 \uBA39\uC740 \uAC83\uC740 \uD55C \uB07C).`:void 0,children:w.map((x,A)=>e("div",{class:"mem-thread",children:[e("div",{class:"mem-card-main",children:[e("span",{class:"mem-tags",children:[e(ne,{tone:"ink",children:na[x.displayWhat??x.what]??x.what}),x.substitute&&e(ne,{children:"\uB54C\uC6C0"}),x.claimed&&e(ne,{children:"\uBCF8\uC778 \uC8FC\uC7A5"}),D(x,A)&&e(ne,{children:"\uC544\uB798 \uC2DD\uC0AC\uC640 \uD55C \uB07C"}),t.storyNow&&x.at&&x.at>t.storyNow&&e(ne,{tone:"warn",children:"\uC791\uC911 \uC9C0\uAE08\uBCF4\uB2E4 \uB4A4"})]}),e("span",{children:x.text||"\uB0B4\uC6A9 \uC5C6\uC74C"}),e("span",{class:"mem-meta",children:x.at?e("span",{children:x.at.replace("T"," ")}):e("span",{children:"\uC2DC\uAC01 \uBAA8\uB984"})})]}),e(nt,{label:`${k}\uC758 ${na[x.what]??x.what} \uAE30\uB85D \uACE0\uCE58\uAE30`,onClick:()=>o(x)})]},x.key))},k)}),i&&e(gl,{item:i,people:f,onClose:()=>o(null)}),r&&e(gl,{item:null,people:f,onClose:()=>l(!1)})]})}function td({people:t}){let{info:n,act:a,chatId:s}=W(),[i,o]=_(new Set(n?.routinePeople??[]));return e(se,{title:"\uAE30\uB85D\uD560 \uC0AC\uB78C",count:n?.routinePeople?.length?n.routinePeople.join(", "):"\uBAA8\uB450",open:!1,hint:b("\uACE0\uB978 \uC0AC\uB78C\uB9CC \uC774 \uD654\uBA74\uACFC \uB2F5\uC7A5 \uAE30\uC5B5\uC5D0 \uB098\uC640\uC694. \uACE0\uB978 \uC0AC\uB78C\uC774 \uC544\uC9C1 \uBA39\uAC70\uB098 \uC53B\uAC70\uB098 \uC794 \uC801\uC774 \uC5C6\uC73C\uBA74 '\uAE30\uB85D \uC5C6\uC74C'\uC73C\uB85C \uBCF4\uC5EC\uC694. \uC544\uBB34\uB3C4 \uACE0\uB974\uC9C0 \uC54A\uC73C\uBA74 \uAE30\uB85D\uC774 \uC788\uB294 \uBAA8\uB4E0 \uC0AC\uB78C\uC774 \uB098\uC640\uC694."),children:[e("div",{class:"mem-chips",children:t.map(r=>e("button",{class:"chip","aria-pressed":i.has(r),onClick:()=>{let l=new Set(i);l.has(r)?l.delete(r):l.add(r),o(l)},children:r},r))}),e("button",{class:"btn small",onClick:()=>{a(()=>E.post(O(s,"/routine-people"),{people:[...i]}),i.size?`\uAE30\uB85D\uD560 \uC0AC\uB78C\uC744 ${i.size}\uBA85\uC73C\uB85C \uC815\uD588\uC5B4\uC694.`:"\uAE30\uB85D\uC774 \uC788\uB294 \uBAA8\uB4E0 \uC0AC\uB78C\uC744 \uBCF4\uC5EC \uC918\uC694.",["info"])},children:"\uC800\uC7A5"})]})}function gl({item:t,people:n,onClose:a}){let{act:s,chatId:i,info:o}=W(),r=o?.storyNow||(o?.routineItems??[]).map(A=>A.at).filter(Boolean).sort().at(-1)||"",[l,m]=_(t?.who??""),[c,u]=_(t?.displayWhat??t?.what??"wash"),[d,f]=_((t?t.at:r)??""),[p,g]=_(t?.text??""),[v,k]=_(!!t?.substitute),[w,D]=_(!!t?.claimed),S={what:c,at:d,text:p,substitute:v,claimed:w},y=async()=>{(t?await s(()=>E.post(O(i,"/routine"),{action:"edit",key:t.key,item:{...S,who:t.who}}),"\uC0DD\uD65C \uAE30\uB85D\uC744 \uACE0\uCCE4\uC5B4\uC694.",["info"]):await s(()=>E.post(O(i,"/routine"),{action:"add",item:{...S,who:l}}),"\uC0DD\uD65C \uAE30\uB85D\uC744 \uB354\uD588\uC5B4\uC694.",["info"]))&&a()},x=async()=>{!t||!await ae("\uC774 \uC0DD\uD65C \uAE30\uB85D\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0})||await s(()=>E.post(O(i,"/routine"),{action:"delete",key:t.key}),"\uC0DD\uD65C \uAE30\uB85D\uC744 \uC9C0\uC6E0\uC5B4\uC694.",["info"])&&a()};return e($e,{title:t?`${t.who}\uC758 \uC0DD\uD65C \uAE30\uB85D`:"\uC0DD\uD65C \uAE30\uB85D \uB354\uD558\uAE30",onClose:a,footer:e("div",{class:"mem-foot",children:[t&&e("button",{class:"btn small danger",onClick:()=>{x()},children:[e(j,{name:"trash"}),"\uC9C0\uC6B0\uAE30"]}),e("button",{class:"btn primary",disabled:!t&&!l.trim(),onClick:()=>{y()},children:t?"\uC800\uC7A5":"\uB354\uD558\uAE30"})]}),children:[!t&&e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uB204\uAC00"}),e("input",{class:"input",list:"mem-routine-people",value:l,onInput:A=>m(A.target.value)}),e("datalist",{id:"mem-routine-people",children:n.map(A=>e("option",{value:A},A))})]}),e(pe,{label:"\uBB34\uC5C7",value:c,options:ed,onChange:u}),e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uC791\uC911 \uC2DC\uAC01"}),e("input",{class:"input",type:"datetime-local",value:d,onInput:A=>f(A.target.value)})]}),e(K,{label:"\uB0B4\uC6A9",value:p,onValue:g,placeholder:"\uC608: \uC678\uCD9C \uC900\uBE44"}),e("div",{class:"mem-chips",children:[e("button",{class:"chip","aria-pressed":v,onClick:()=>k(!v),children:"\uB54C\uC6C0"}),e("button",{class:"chip","aria-pressed":w,onClick:()=>D(!w),children:"\uBCF8\uC778 \uC8FC\uC7A5"})]})]})}var nd={daily:"\uD558\uB8E8\uC5D0 \uD55C \uBC88",manual:"\uC9C1\uC811 \uB0A8\uAE40",reread:"\uBC14\uB010 \uACF3\uBD80\uD130 \uB2E4\uC2DC \uC77D\uAE30 \uC9C1\uC804",rebuild:"\uAE30\uC5B5 \uCD08\uAE30\uD654 \uC9C1\uC804",chapters:"\uCC55\uD130 \uB2E4\uC2DC \uBB36\uAE30 \uC9C1\uC804",restore:"\uBC31\uC5C5 \uB123\uAE30 \uC9C1\uC804",accept:"\uC9C0\uAE08 \uAE30\uC5B5\uB300\uB85C \uC774\uC5B4 \uAC00\uAE30 \uC9C1\uC804",fill:"\uBE48 \uC790\uB9AC\uB85C \uB450\uAE30 \uC9C1\uC804","before-restore":"\uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30 \uC9C1\uC804",texting:"\uBB38\uC790 \uBC29\uC758 \uB300\uC0AC\uB97C \uBCF4\uB0B8 \uC0AC\uB78C\uC758 \uB9D0\uB85C \uACE0\uCE58\uAE30 \uC9C1\uC804",speakers:"\uD654\uC790 \uBE48\uCE78 \uB2E4\uC2DC \uD655\uC778 \uC9C1\uC804",curate:"AI \uC815\uB9AC \uC9C1\uC804"},ad=[["scenes","\uC7A5\uBA74"],["chapters","\uCC55\uD130"],["facts","\uC54C\uAC8C \uB41C \uC0AC\uC2E4"],["threads","\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C"],["routine","\uCD5C\uADFC \uC0DD\uD65C \uAE30\uB85D"],["people","\uC774\uB984 \uD45C\uC758 \uC0AC\uB78C"],["selected","\uC9C1\uC811 \uACE0\uB978 \uAE30\uC5B5"],["props","\uC18C\uD488"],["vectors","\uAC80\uC0C9 \uC0C9\uC778"]],hl=19.5*1024*1024,sd=t=>{try{return t?new Date(t).toLocaleString("ko-KR"):""}catch{return String(t??"")}},In=t=>{try{if(!t)return"";let n=new Date(t),a=n.getFullYear()===new Date().getFullYear();return n.toLocaleString("ko-KR",{...a?{}:{year:"numeric"},month:"long",day:"numeric",hour:"numeric",minute:"2-digit"})}catch{return String(t??"")}};function kl(){let{info:t,act:n,chatId:a}=W(),[s,i]=_(!1),[o,r]=_(null),[l,m]=_(null),[c,u]=_(!1),[d,f]=_(!1),[p,g]=_(!1),[v,k]=_(null),[w,D]=_("backup"),[S,y]=_(null),x=()=>E.get(O(a,"/lite/snapshots")).then(y).catch(()=>y({kept:0,days:0,items:[]}));Z(()=>{x()},[a,t?.scenes?.count,t?.restoreUndo?.at]);let A=t?.job?.state==="running"||t?.sceneJob?.state==="running",T=()=>{n(async()=>{let q=await E.get(O(a,`/backup${s?"?vectors=1":""}`));la(q.fileName,JSON.stringify(q.backup)),q.backup.header.jobRunning&&oe("\uC815\uB9AC\uD558\uB294 \uC911\uC5D0 \uBC1B\uC544\uC11C \uD30C\uC77C\uB07C\uB9AC \uC2DC\uC810\uC774 \uC870\uAE08 \uB2E4\uB97C \uC218 \uC788\uC5B4\uC694."),oe(q.vectorsLeftOut?`\uBC31\uC5C5\uC744 \uB0B4\uB824\uBC1B\uC558\uC5B4\uC694. \uAC80\uC0C9 \uC0C9\uC778\uC740 \uCEE4\uC11C(${ka(q.vectorsLeftOut.bytes)}) \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694. \uAE30\uC5B5\uC740 \uBAA8\uB450 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uC0C9\uC778\uC740 \uC544\uB798 '\uC784\uBCA0\uB529 \uBC31\uC5C5'\uC5D0\uC11C \uB530\uB85C \uBC1B\uC544 \uB450\uC138\uC694.`:"\uBC31\uC5C5\uC744 \uB0B4\uB824\uBC1B\uC558\uC5B4\uC694.")},void 0,[])},M=async()=>{let q=await ba("");if(q){if(!/\.json$/i.test(q.name)&&q.type!=="application/json"){oe("\uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uB0B4\uB824\uBC1B\uC740 \uBC31\uC5C5 \uD30C\uC77C(.json)\uC744 \uACE8\uB77C \uC8FC\uC138\uC694.","error");return}if(q.size>60*1024*1024){oe("\uBC31\uC5C5 \uD30C\uC77C\uC774 \uB108\uBB34 \uCEE4\uC694 (60MB \uAE4C\uC9C0).","error");return}g(!0),m(null),r(null),f(!1),k(null);try{let Q;try{Q=JSON.parse(await q.text())}catch{throw new Error("\uBC31\uC5C5 \uD30C\uC77C\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uB0B4\uB824\uBC1B\uC740 .json \uD30C\uC77C\uC778\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}let N=fe=>new Blob([JSON.stringify({backup:fe,crossRoom:!0})]).size,le=!1;if(Q?.files?.vectors&&N(Q)>hl&&(delete Q.files.vectors,Q.header?.fileHashes&&delete Q.header.fileHashes.vectors,le=!0),N(Q)>hl)throw new Error("\uBC31\uC5C5\uC774 \uB108\uBB34 \uCEE4\uC11C \uB123\uC9C0 \uBABB\uD574\uC694 (\uAC80\uC0C9 \uC0C9\uC778\uC744 \uBE7C\uACE0\uB3C4 20MB \uAC00 \uB118\uC5B4\uC694).");let H=await E.post(O(a,"/restore/preview"),{backup:Q});r(Q),u(le),m(H)}catch(Q){oe(Q instanceof Error?Q.message:String(Q),"error")}finally{g(!1)}}},P=async()=>{if(!o||!l)return;let q=l.lite?.report?.state==="broken";if(!await ae("\uC774 \uBC31\uC5C5\uC744 \uB123\uC744\uAE4C\uC694?",{body:b`이 방의 기억이 백업 내용으로 통째로 바뀌어요(백업에 없는 기록은 지워져요). 넣기 전에 지금 모습을 따로 남겨 두니 '넣기 되돌리기'로 돌릴 수 있어요.${q?b(" \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uC5B4\uAE0B\uB09C \uACF3\uC774 \uC788\uC5B4\uC11C, \uB123\uC740 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB450\uACE0 \uC815\uB9AC\uB97C \uBA48\uCDB0 \uB46C\uC694. \uC5B4\uB5BB\uAC8C \uD560\uC9C0\uB294 \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C \uACE8\uB77C\uC694."):""}`,ok:"\uB123\uAE30",danger:!0}))return;let N=null;await n(async()=>{N=await E.post(O(a,"/restore/apply"),{backup:o,crossRoom:d})},"\uBC31\uC5C5\uC744 \uB123\uC5C8\uC5B4\uC694. \uBB38\uC81C\uAC00 \uC788\uC73C\uBA74 \uC544\uB798 '\uB123\uAE30 \uB418\uB3CC\uB9AC\uAE30'\uB85C \uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694.",["info","store","threads","conflicts","world"])&&(r(null),m(null),D("backup"),k(N?.lite??null),x())},B=async()=>{await ae("\uB123\uAE30\uB97C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:`${In(t?.restoreUndo?.at)}\uC5D0 \uBC14\uAFB8\uAE30 \uC9C1\uC804\uC758 \uBAA8\uC2B5\uC73C\uB85C \uB3CC\uC544\uAC00\uC694.`,ok:"\uB418\uB3CC\uB9AC\uAE30"})&&(await n(()=>E.post(O(a,"/restore/undo")),"\uB123\uAE30\uB97C \uB418\uB3CC\uB838\uC5B4\uC694.",["info","store","threads","conflicts","world"]),k(null))},$=async()=>{try{let q=await E.post(O(a,"/lite/snapshots"));y(Q=>({kept:Q?.kept??10,days:Q?.days??7,items:q.items})),oe(q.made?"\uC9C0\uAE08 \uAE30\uC5B5\uC744 \uC0AC\uBCF8\uC73C\uB85C \uB0A8\uACBC\uC5B4\uC694.":"\uC9C0\uB09C \uC0AC\uBCF8\uACFC \uB2EC\uB77C\uC9C4 \uAC83\uC774 \uC5C6\uC5B4\uC11C \uC0C8\uB85C \uB0A8\uAE30\uC9C0 \uC54A\uC558\uC5B4\uC694.")}catch(q){oe(q instanceof Error?q.message:String(q),"error")}},V=async q=>{if(!await ae("\uC774 \uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694?",{body:b`${In(q.at)}의 기억(장면 ${q.counts.scenes??0}개, 알게 된 사실 ${q.counts.facts??0}개)으로 이 방의 기억이 통째로 바뀌어요. 지금 모습으로는 위의 '넣기 되돌리기'로 한 번 돌아올 수 있어요. 검색 색인은 그대로 두고, 달라진 장면만 다음 정리 때 다시 만들어요.`,ok:"\uB418\uB3CC\uB9AC\uAE30",danger:!0}))return;let N=null;await n(async()=>{N=await E.post(O(a,`/lite/snapshots/${ye(q.name)}/restore`))},"\uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",["info","store","threads","conflicts","world"])&&(D("snapshot"),k(N?.lite??null)),x()},me=q=>{n(async()=>{let Q=await E.get(O(a,`/lite/snapshots/${ye(q.name)}/download`));la(Q.fileName,JSON.stringify(Q.backup))},"\uC0AC\uBCF8\uC744 \uBC31\uC5C5 \uD30C\uC77C\uB85C \uB0B4\uB824\uBC1B\uC558\uC5B4\uC694.",[])},re=async q=>{if(await ae("\uC774 \uC0AC\uBCF8\uC744 \uC9C0\uC6B8\uAE4C\uC694?",{body:`${In(q.at)}\uC758 \uC0AC\uBCF8\uC774\uC5D0\uC694. \uC9C0\uC6B0\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.`,ok:"\uC9C0\uC6B0\uAE30",danger:!0}))try{await E.del(O(a,`/lite/snapshots/${ye(q.name)}`)),x()}catch(Q){oe(Q instanceof Error?Q.message:String(Q),"error")}},Y=l?.lite??null,ee=Y?.report?Y.report.state==="same"?b("\uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uADF8\uB300\uB85C \uB9DE\uC544\uC694. \uB123\uC740 \uB4A4 \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uB3C4 \uB123\uC740 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC608\uC694."):Y.report.state==="fixable"?b("\uB123\uC73C\uBA74\uC11C \uC774 \uBC29\uC758 \uCC44\uD305\uC5D0 \uB9DE\uCDB0\uC694. \uBC84\uB9AC\uB294 \uAC83\uC740 \uC5C6\uACE0, \uB123\uC740 \uB4A4 \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uB3C4 \uB123\uC740 \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC608\uC694."):Y.report.safe?Y.fill?b("\uCC3E\uC740 \uBA54\uC2DC\uC9C0\uB294 \uC774 \uBC29\uC5D0 \uB9DE\uCDB0\uC11C \uB123\uC5B4\uC694. \uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uAC00 \uC788\uC5B4\uC11C \uC815\uB9AC\uB294 \uBA48\uCDB0 \uB450\uACE0, \uB123\uC740 \uB4A4 \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C '\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uBC84\uB9AC\uB294 \uAC83 \uC5C6\uC774 \uC774\uC5B4 \uAC08 \uC218 \uC788\uC5B4\uC694."):b("\uCC3E\uC740 \uBA54\uC2DC\uC9C0\uB294 \uC774 \uBC29\uC5D0 \uB9DE\uCDB0\uC11C \uB123\uC5B4\uC694. \uB123\uB294 \uAC83\uB9CC\uC73C\uB85C \uC0AC\uB77C\uC9C0\uB294 \uAC83\uC740 \uC5C6\uACE0, \uC5B4\uAE0B\uB09C \uACF3\uC774 \uC788\uC5B4\uC11C \uC815\uB9AC\uB294 \uBA48\uCDB0 \uB46C\uC694. \uC5B4\uB5BB\uAC8C \uD560\uC9C0\uB294 \uB123\uC740 \uB4A4 \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C \uACE8\uB77C\uC694."):b("\uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uC9C0 \uC54A\uC544\uC694. \uB123\uC744 \uC218\uB294 \uC788\uC9C0\uB9CC \uC774\uC5B4\uC11C \uC815\uB9AC\uD558\uBA74 \uBA48\uCDB0\uC694."):"";return e(z,{children:[e("p",{class:"field-hint mem-lead",children:b("\uC774 \uBC29\uC758 \uC7A5\uBA74 \xB7 \uC0AC\uC2E4 \xB7 \uC7A5\uBD80 \xB7 \uC774\uB984 \uD45C \xB7 \uBC88\uC5ED \uAC19\uC740 \uAE30\uC5B5 \uC11C\uC7AC\uC758 \uBAA8\uB4E0 \uAE30\uB85D(\uACFC \uC774 \uBC29\uC758 \uAE30\uC5B5 \uC124\uC815)\uC744 \uD30C\uC77C \uD558\uB098\uB85C \uC8FC\uACE0\uBC1B\uC544\uC694. \uCC44\uD305 \uBA54\uC2DC\uC9C0\uB294 \uB4E4\uC5B4 \uC788\uC9C0 \uC54A\uC544\uC694.")}),e(se,{title:"\uBC31\uC5C5 \uB0B4\uB824\uBC1B\uAE30",children:[e(ct,{label:"\uAC80\uC0C9 \uC0C9\uC778\uB3C4 \uB123\uAE30",hint:"\uB73B\uC73C\uB85C \uCC3E\uAE30\uC6A9 \uC0C9\uC778(\uC784\uBCA0\uB529)\uC774\uB77C \uCEE4\uC694. 8MB\uAC00 \uB118\uB294 \uC0C9\uC778\uC740 \uB123\uC9C0 \uC54A\uC544\uC694. \uD070 \uC0C9\uC778\uC740 \uC544\uB798 '\uC784\uBCA0\uB529 \uBC31\uC5C5'\uC5D0\uC11C \uB530\uB85C \uBC1B\uC544\uC694.",checked:s,onChange:i}),e("button",{class:"btn primary block",onClick:T,children:[e(j,{name:"download"}),"\uBC31\uC5C5 \uB0B4\uB824\uBC1B\uAE30"]})]}),e(se,{title:"\uBC31\uC5C5 \uB123\uAE30",hint:"\uAE30\uC5B5 \uC11C\uC7AC\uC5D0\uC11C \uB0B4\uB824\uBC1B\uC740 \uBC31\uC5C5 \uD30C\uC77C\uC744 \uACE8\uB77C\uC694(\uC6D0\uB798\uC758 \uAE30\uC5B5 \uC11C\uC7AC \xB7 \uB77C\uC774\uD2B8\uD310 \uBAA8\uB450 \uB3FC\uC694). \uBA3C\uC800 \uB0B4\uC6A9\uC744 \uBCF4\uC5EC \uC8FC\uACE0, \uD655\uC778\uD574\uC57C \uBC14\uB00C\uC5B4\uC694. \uC815\uB9AC\uD558\uB294 \uC911\uC5D0\uB294 \uB123\uC744 \uC218 \uC5C6\uC5B4\uC694.",children:[e("button",{class:"btn primary block",disabled:A||p,onClick:()=>{M()},children:[e(j,{name:"upload"}),p?"\uC77D\uB294 \uC911\u2026":"\uBC31\uC5C5 \uD30C\uC77C \uACE0\uB974\uAE30"]}),l&&e("div",{class:"mem-restore",children:[e("b",{children:"\uB123\uC744 \uBC31\uC5C5"}),e("span",{class:"field-hint",children:[l.source.chatName||"(\uC774\uB984 \uC5C6\uC74C)",", ",sd(l.source.createdAt),l.source.moduleVersion?`, \uAE30\uC5B5 \uC11C\uC7AC ${l.source.moduleVersion}`:""]}),e("table",{class:"mem-table",children:[e("thead",{children:e("tr",{children:[e("th",{}),e("th",{children:"\uBC31\uC5C5"}),e("th",{children:"\uC9C0\uAE08"})]})}),e("tbody",{children:ad.map(([q,Q])=>e("tr",{children:[e("th",{children:b(Q)}),e("td",{children:l.backup[q]??0}),e("td",{children:l.current[q]??0})]},q))})]}),c&&e("p",{class:"mem-note",children:"\uBC31\uC5C5\uC774 \uCEE4\uC11C \uAC80\uC0C9 \uC0C9\uC778\uC740 \uBE7C\uACE0 \uB123\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uB9CC\uB4E4\uC5B4\uC694."}),!l.vectors.inBackup&&l.vectors.willClear&&e("p",{class:"field-hint",children:"\uBC31\uC5C5\uC5D0 \uAC80\uC0C9 \uC0C9\uC778\uC774 \uC5C6\uC5B4\uC11C \uC9C0\uAE08 \uC0C9\uC778\uC740 \uC9C0\uC6CC\uC838\uC694. \uB530\uB85C \uBC1B\uC544 \uB454 \uC784\uBCA0\uB529 \uBC31\uC5C5\uC774 \uC788\uC73C\uBA74 \uB123\uC740 \uB4A4\uC5D0 \uC544\uB798 '\uC784\uBCA0\uB529 \uBC31\uC5C5'\uC5D0\uC11C \uC62C\uB9AC\uACE0, \uC5C6\uC73C\uBA74 \uB2E4\uC74C \uC815\uB9AC \uB54C \uB2E4\uC2DC \uB9CC\uB4E4\uC5B4\uC694."}),l.source.jobRunning&&e("p",{class:"field-hint",children:"\uC815\uB9AC\uD558\uB294 \uC911\uC5D0 \uBC1B\uC740 \uBC31\uC5C5\uC774\uB77C \uD30C\uC77C\uB07C\uB9AC \uC2DC\uC810\uC774 \uC870\uAE08 \uB2E4\uB97C \uC218 \uC788\uC5B4\uC694."}),Y?.report&&e(En,{compare:Y,backup:!0,lead:b("\uC774 \uBC31\uC5C5\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uCDB0 \uBD24\uC5B4\uC694."),children:e("span",{children:ee})}),l.crossRoomRequired&&e("div",{class:"mem-note",children:[e("span",{children:b("\uB2E4\uB978 \uBC29(\uB9C8\uB9AC\uB098\uB77C\uC5D0\uC11C \uC4F0\uB358 \uBC29 \uAC19\uC740)\uC758 \uBC31\uC5C5\uC774\uC5D0\uC694. \uB123\uC744 \uB54C \uC774 \uBC29\uC758 \uBA54\uC2DC\uC9C0\uC640 \uAE00\uB85C \uB9DE\uCDB0 \uBD10\uC694. \uAC19\uC740 \uCC44\uD305\uC744 \uAC00\uC838\uC628 \uBC29\uC774\uBA74 \uB9DE\uACE0, \uB2E4\uB978 \uCC44\uD305\uC774\uBA74 \uB9DE\uC9C0 \uC54A\uC544\uC694.")}),e(ct,{label:b("\uB2E4\uB978 \uBC29\uC758 \uBC31\uC5C5\uC744 \uC774 \uBC29\uC5D0 \uB123\uAE30"),checked:d,onChange:f})]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small ghost",onClick:()=>(m(null),r(null)),children:"\uADF8\uB9CC\uB450\uAE30"}),e("button",{class:"btn small primary",disabled:A||l.busy||l.crossRoomRequired&&!d,onClick:()=>{P()},children:"\uC774 \uBC31\uC5C5 \uB123\uAE30"})]})]}),v?.report&&e(En,{compare:v,lead:w==="snapshot"?b("\uB418\uB3CC\uB9B0 \uC0AC\uBCF8\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uCDB0 \uBD24\uC5B4\uC694."):b("\uB123\uC740 \uBC31\uC5C5\uC744 \uC774 \uBC29\uC758 \uCC44\uD305\uACFC \uB9DE\uCDB0 \uBD24\uC5B4\uC694."),children:e("span",{children:v.report.state==="same"?`\uADF8\uB300\uB85C \uB9DE\uC544\uC694. \uC774\uC5B4\uC11C \uC815\uB9AC\uD574\uB3C4 ${w==="snapshot"?"\uB418\uB3CC\uB9B0":"\uB123\uC740"} \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C\uC608\uC694.`:v.fill?b("\uC774 \uBC29\uC5D0 \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uAC00 \uC788\uC5B4\uC11C \uC815\uB9AC\uB97C \uBA48\uCDB0 \uB480\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uACE0, \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C '\uBE48 \uC790\uB9AC\uB85C \uB450\uACE0 \uC774\uC5B4 \uAC00\uAE30'\uB97C \uB204\uB974\uBA74 \uADF8\uB300\uB85C \uC774\uC5B4 \uAC08 \uC218 \uC788\uC5B4\uC694."):"\uC5B4\uAE0B\uB09C \uACF3\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694. \uBC84\uB9B0 \uAC83\uC740 \uC5C6\uACE0, \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C \uC5B4\uB5BB\uAC8C \uD560\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694."})}),t?.restoreUndo&&e("div",{class:"mem-undo",children:[e("button",{class:"btn small",disabled:A,onClick:()=>{B()},children:[e(j,{name:"undo"}),"\uB123\uAE30 \uB418\uB3CC\uB9AC\uAE30"]}),e("span",{class:"field-hint",children:[In(t.restoreUndo.at),"\uC5D0 \uBC14\uAFB8\uAE30 \uC9C1\uC804\uC758 \uAE30\uC5B5\uC73C\uB85C \uB3CC\uC544\uAC00\uC694."]})]})]}),e(hs,{}),e(se,{title:"\uC0AC\uBCF8",count:S?.items.length||void 0,hint:b`'지금 사본 남기기'를 누를 때만 이 방의 기억을 서버에 사본으로 남겨요. 저절로 남기지는 않아요. 기억 초기화와 AI 정리에는 하기 전에 사본을 남길지 고르는 칸이 따로 있어요. 최근 ${S?.kept||10}개를 두고, 그보다 오래된 것은 날마다 그날 처음 남긴 것 하나씩 ${S?.days||7}일치를 둬요. 오래 간직할 것은 내려받아 두세요.`,children:[S&&S.items.length===0&&e("p",{class:"field-hint",children:"\uC544\uC9C1 \uB0A8\uAE34 \uC0AC\uBCF8\uC774 \uC5C6\uC5B4\uC694."}),(S?.items??[]).map(q=>e("div",{class:"mem-snap",children:[e("div",{class:"mem-snap-head",children:[e("b",{children:In(q.at)}),e("span",{class:"field-hint",children:b(nd[q.why]??"\uC0AC\uBCF8")})]}),e("span",{class:"field-hint",children:["\uC7A5\uBA74 ",q.counts.scenes??0,b("\uAC1C, \uCC55\uD130 "),q.counts.chapters??0,"\uAC1C, \uC54C\uAC8C \uB41C \uC0AC\uC2E4 ",q.counts.facts??0,"\uAC1C, \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C ",q.counts.threads??0,"\uAC1C"]}),e("div",{class:"btn-row",children:[e("button",{class:"btn small",disabled:A,onClick:()=>{V(q)},children:[e(j,{name:"undo"}),"\uC774 \uC0AC\uBCF8\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30"]}),e("button",{class:"btn small ghost",onClick:()=>me(q),children:"\uB0B4\uB824\uBC1B\uAE30"}),e("button",{class:"btn small ghost",onClick:()=>{re(q)},children:"\uC9C0\uC6B0\uAE30"})]})]},q.name)),e("button",{class:"btn small",onClick:()=>{$()},children:"\uC9C0\uAE08 \uC0AC\uBCF8 \uB0A8\uAE30\uAE30"})]})]})}var zs=[["off","\uB044\uAE30 (\uBAA8\uB378 \uD638\uCD9C \uC5C6\uC74C, \uC815\uB9AC \uBAA8\uB378\uC774 \uC801\uC740 \uAC12 \uADF8\uB300\uB85C)"],["rules","\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C (\uBAA8\uB378 \uD638\uCD9C \uC5C6\uC74C, \uC774\uB984 \uBD80\uB984 \xB7 \uC55E \uB300\uC0AC \xB7 \uD638\uCE6D\uC73C\uB85C \uACE0\uCE68, \uAE30\uBCF8)"],["default","AI\uC5D0\uAC8C \uBB3B\uAE30 (\uC7A5\uBA74\uB9C8\uB2E4 1~2\uBC88, \uADDC\uCE59\uC73C\uB85C \uBABB \uAC00\uB9B0 \uB300\uC0AC\uB97C \uBB3C\uC5B4\uBD04)"],["thorough","\uAF3C\uAF3C\uD788 (\uC7A5\uBA74\uB9C8\uB2E4 2~4\uBC88, \uD55C \uBC88 \uB354 \uD655\uC778)"]],xl="\uB300\uC0AC\uB97C \uB204\uAC00 \uB204\uAD6C\uC5D0\uAC8C \uB9D0\uD588\uB294\uC9C0 \uC800\uC7A5\uB41C \uAC12\uC744 \uD655\uC778\uD558\uB294 \uBC29\uC2DD\uC774\uC5D0\uC694. '\uB0B4\uC7A5 \uC9C0\uCE68\uB300\uB85C'\uB294 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uBD80\uB974\uC9C0 \uC54A\uC544\uC694. \uD654\uC790\uAC00 \uBE48 \uB300\uC0AC\uB9CC \uD55C \uBC88 \uCC44\uC6B0\uB824\uBA74 \uC190\uBCF4\uAE30 \u203A \uB300\uC0AC \uAC80\uC218\uC758 'AI\uB85C \uB300\uC0AC \uCC44\uC6B0\uAE30(\uC720\uB8CC)'\uB97C \uB204\uB974\uBA74 \uB3FC\uC694. \uD654\uC790\uAC00 \uBE44\uAC70\uB098 \uD2C0\uB9AC\uAC8C \uC801\uD78C \uB300\uC0AC\uAC00 \uACC4\uC18D \uB9CE\uC73C\uBA74 'AI\uC5D0\uAC8C \uBB3B\uAE30'\uB85C \uBC14\uAFD4 \uBCF4\uC138\uC694. \uBC14\uAFD4\uB3C4 \uC800\uC7A5\uB41C \uAC12\uC740 \uC9C0\uC6B0\uC9C0 \uC54A\uACE0, \uB354 \uAF3C\uAF3C\uD55C \uBC29\uC2DD\uC73C\uB85C \uBC14\uAFB8\uBA74 \uC544\uC9C1 \uD655\uC778\uD558\uC9C0 \uC54A\uC740 \uB300\uC0AC\uB9CC \uC0C8\uB85C \uD655\uC778\uD574\uC694.",wl="rules",qs=[["model","\uAE30\uC5B5 \uBAA8\uB378\uC774 \uBAA9\uCC28\uB97C \uBCF4\uACE0 \uACE0\uB974\uAE30 (\uB2F5\uC7A5\uB9C8\uB2E4 \uD638\uCD9C 1\uBC88)"],["fast","\uBE60\uB978 \uBC29\uC2DD (\uB0B1\uB9D0\uACFC \uC7A5\uBD80, \uD638\uCD9C \uC5C6\uC74C, \uAE30\uBCF8)"],["off","\uD68C\uC0C1 \uC548 \uD568"]],Cl="fast",_l="'\uBE60\uB978 \uBC29\uC2DD'\uC740 \uAE30\uC5B5 \uBAA8\uB378\uC744 \uBD80\uB974\uC9C0 \uC54A\uACE0 \uB0B1\uB9D0 \xB7 \uC7A5\uBD80 \xB7 \uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uB85C \uC9C0\uB09C \uC7A5\uBA74\uC744 \uACE8\uB77C\uC694. '\uAE30\uC5B5 \uBAA8\uB378\uC774 \uACE0\uB974\uAE30'\uB294 \uB2F5\uC7A5\uB9C8\uB2E4 \uD55C \uBC88 \uB354 \uBD88\uB7EC\uC11C \uAC12\uC774 \uB4E4\uC9C0\uB9CC, \uBAA9\uCC28\uB97C \uC77D\uACE0 \uACE8\uB77C\uC11C \uB0B1\uB9D0\uC774 \uACB9\uCE58\uC9C0 \uC54A\uB294 \uC61B\uC77C\uB3C4 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694.",vl=(t,n)=>t.find(([a])=>a===n)?.[1].split(" (")[0]??n,od=Object.entries({en:"\uC601\uC5B4",it:"\uC774\uD0C8\uB9AC\uC544\uC5B4",el:"\uADF8\uB9AC\uC2A4\uC5B4",fr:"\uD504\uB791\uC2A4\uC5B4",de:"\uB3C5\uC77C\uC5B4",es:"\uC2A4\uD398\uC778\uC5B4",pt:"\uD3EC\uB974\uD22C\uAC08\uC5B4",ru:"\uB7EC\uC2DC\uC544\uC5B4",la:"\uB77C\uD2F4\uC5B4",ja:"\uC77C\uBCF8\uC5B4",zh:"\uC911\uAD6D\uC5B4",ko:"\uD55C\uAD6D\uC5B4",grc:"\uACE0\uB300 \uADF8\uB9AC\uC2A4\uC5B4"}),id=[['"','"\u2026"'],["[","[\u2026]"],["{","{\u2026}"],["<","<\u2026>"],["\u300C","\u300C\u2026\u300D"],["\u300E","\u300E\u2026\u300F"],["\xAB","\xAB\u2026\xBB"]];function Sl({status:t,onStatus:n}){let{info:a,act:s,chatId:i}=W(),[o,r]=_([]),[l,m]=_(!1),[c,u]=_(null);if(Z(()=>{mn().then(g=>{r(g),m(!0)}).catch(()=>r([])),E.get("/orphans").then(g=>u(g.orphans)).catch(()=>u(null))},[]),!a)return e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});let d=t?.settings??{},f=(g,v,k,w=["info"])=>s(()=>E.post(g,v),k,w),p=(g,v,k)=>{s(async()=>{await E.post(g,v),await n()},k,["info"])};return e(z,{children:[e(rd,{info:a,post:f,chatId:i,conns:o,connsReady:l}),e(dd,{info:a,post:f,chatId:i}),(a.features?.length??0)>0&&e(se,{title:"\uCD94\uAC00 \uAE30\uB2A5",count:`${a.features.filter(g=>g.room==="on"?!0:g.room==="off"?!1:g.global).length}/${a.features.length}`,open:!1,hint:"\uAE30\uB2A5\uB9C8\uB2E4 \uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12\uC744 \uC815\uD558\uACE0, \uBC29\uB9C8\uB2E4 \uB530\uB85C \uCF1C\uACE0 \uB04C \uC218 \uC788\uC5B4\uC694. \uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694.",children:a.features.map(g=>{let v=g.room==="on"?!0:g.room==="off"?!1:g.global;return e("div",{class:"mem-sub-card",children:[e("span",{class:"mem-tags",children:[e("b",{children:g.label}),e(ne,{tone:v?"ok":void 0,children:v?"\uCF1C\uC9D0":"\uAEBC\uC9D0"})]}),e(ct,{label:"\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12",hint:g.description,checked:g.global,onChange:k=>p("/settings/features",{key:g.key,on:k},`${g.label} \uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12\uC744 ${k?"\uCF30\uC5B4\uC694":"\uAED0\uC5B4\uC694"}.`)}),e(pe,{label:b`이 방의 ${g.label}`,value:g.room,options:[["default",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${g.global?"\uCF1C\uAE30":"\uB044\uAE30"})`],["on","\uCF1C\uAE30"],["off","\uB044\uAE30"]],onChange:k=>{f(O(i,"/feature-mode"),{key:g.key,mode:k},b`이 방의 ${g.label} 설정을 저장했어요.`)}})]},g.key)})}),e(md,{s:d,conns:o,onStatus:n,info:a,full:Ma(t,a)}),e(pd,{s:d,conns:o,onStatus:n,info:a}),e(ud,{s:d,status:t,onStatus:n,info:a}),c&&e(se,{title:"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5",count:c.length,open:!1,hint:"\uBC29\uC744 \uC9C0\uC6B0\uBA74 \uADF8 \uBC29\uC758 \uAE30\uC5B5\uB3C4 \uAC19\uC774 \uC9C0\uC6CC\uC838\uC694. \uC774 \uAE30\uB2A5\uC774 \uC0DD\uAE30\uAE30 \uC804\uC5D0 \uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC740 \uC800\uC808\uB85C \uC9C0\uC6B0\uC9C0 \uC54A\uACE0 \uC5EC\uAE30 \uB0A8\uACA8 \uB450\uC5C8\uC5B4\uC694. \uC9C0\uC6B0\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",children:c.length?e(z,{children:[c.map(g=>e("div",{class:"mem-recent",children:[e("span",{children:[e("b",{children:g.name||g.hint||g.id}),e("small",{class:"field-hint",children:[" ",g.settingsOnly?"\uBC29 \uC124\uC815\uB9CC \uB0A8\uC544 \uC788\uC74C":[g.files?`\uC7A5\uBA74 ${g.scenes}\uAC1C, \uD30C\uC77C ${g.files}\uAC1C`:"",g.copies?`\uC0AC\uBCF8 ${g.copies}\uAC1C`:"",`${Math.max(1,Math.round((g.bytes??0)/1024))}KB`].filter(Boolean).join(", ")]})]}),e("button",{class:"btn small danger",onClick:async()=>{await ae("\uC774 \uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC544\uC8FC \uC9C0\uC6B8\uAE4C\uC694?",{ok:"\uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>E.del(`/orphans/${ye(g.id)}`),"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC744 \uC9C0\uC6E0\uC5B4\uC694.",[])&&u(c.filter(v=>v.id!==g.id))},children:"\uC9C0\uC6B0\uAE30"})]},g.id)),e("button",{class:"btn small danger",onClick:async()=>{await ae(`\uC9C0\uC6B4 \uBC29 ${c.length}\uAC1C\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694?`,{body:"\uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.",ok:"\uBAA8\uB450 \uC9C0\uC6B0\uAE30",danger:!0})&&await s(()=>E.post("/orphans/delete-all"),"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6E0\uC5B4\uC694.",[])&&u([])},children:"\uBAA8\uB450 \uC9C0\uC6B0\uAE30"})]}):e("p",{class:"field-hint",children:"\uC9C0\uC6B4 \uBC29\uC758 \uAE30\uC5B5\uC774 \uC5C6\uC5B4\uC694."})})]})}var ld="\uBB38\uC790 \uBC29\uC774\uB77C \uC5ED\uD560\uADF9\uC5D0\uB9CC \uC4F0\uB294 \uC124\uC815\uC740 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694. \uB0A0\uC9DC\uB294 \uBA54\uC2DC\uC9C0\uB97C \uC8FC\uACE0\uBC1B\uC740 \uC2E4\uC81C \uB0A0\uC9DC\uC640 \uC2DC\uAC01\uC744 \uC4F0\uACE0, \uC800\uC7A5\uD558\uB294 \uB300\uC0AC\uB294 \uBCF4\uB0B8 \uC0AC\uB78C\uC758 \uB9D0\uB85C \uC801\uC5B4\uC694.";function rd({info:t,post:n,chatId:a,conns:s,connsReady:i}){let{convo:o,story:r}=W(),l=T=>T.model?`${T.name} (${T.model})`:T.name,m=t.liteConnection?.global??"",c=t.liteConnection?.room??"follow",u=m?s.find(T=>T.id===m)?.name??(i?"\uC5C6\uC5B4\uC9C4 \uC5F0\uACB0":"\u2026"):"\uACE0\uB974\uC9C0 \uC54A\uC74C",d=c!=="follow"&&i&&!s.some(T=>T.id===c),f=[["follow",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${u})`],...c!=="follow"&&!s.some(T=>T.id===c)?[[c,i?"\uC5C6\uC5B4\uC9C4 \uC5F0\uACB0 (\uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694)":"\u2026"]]:[],...s.map(T=>[T.id,l(T)])],[p,g]=_(!1),[v,k]=_({detailLevel:t.organize?.detailLevel??"standard",npcCoverage:t.organize?.npcCoverage??"standard",quoteMode:t.organize?.quoteMode??"dialogue"}),w=!r&&(!o||t.mode==="simulator"),D=!o||(t.organize?.quoteMode??"dialogue")!=="dialogue",S=o||r,y=(t.setup?.lore??"").trim(),x=S?"":(t.setup?.rules??"").trim(),A=async()=>{await ae("\uC608\uC804 \uBC30\uACBD \uC124\uC815\uC744 \uBE44\uC6B8\uAE4C\uC694?",{body:"\uBE44\uC6B4 \uAE00\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB0A8\uAE38 \uAE00\uC740 \uBA3C\uC800 \uB2E4\uB978 \uACF3\uC5D0 \uC62E\uACA8 \uC801\uC5B4 \uB450\uC138\uC694.",ok:"\uBE44\uC6B0\uAE30",danger:!0})&&await n(O(a,"/setup"),S?{lore:""}:{lore:"",rules:""},"\uC608\uC804 \uBC30\uACBD \uC124\uC815\uC744 \uBE44\uC6E0\uC5B4\uC694.")};return e(se,{title:b("\uC774 \uBC29"),hint:o?ld:void 0,children:[e(ct,{label:"\uAE30\uC5B5 \uC4F0\uAE30",hint:b("\uCF1C\uBA74 \uB2F5\uC7A5\uB9C8\uB2E4 \uC7A5\uBD80\uC640 \uC7A5\uBA74\uC744 \uC800\uC808\uB85C \uC815\uB9AC\uD574\uC694."),checked:t.enabled,onChange:T=>{n(O(a,T?"/enable":"/disable"),{},T?b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uC368\uC694."):b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694."))}}),w&&e(pe,{label:"\uAE30\uC5B5 \uAD00\uB9AC \uBC29\uC2DD",value:t.mode==="simulator"?"simulator":"character",options:[["character","\uCE90\uB9AD\uD130 \uC5ED\uD560\uADF9"],["simulator","\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130"]],onChange:T=>{n(O(a,"/mode"),{mode:T},T==="simulator"?"\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130\uB85C \uBC14\uAFE8\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uB9DE\uCDB0\uC694.":"\uCE90\uB9AD\uD130 \uC5ED\uD560\uADF9\uC73C\uB85C \uBC14\uAFE8\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uB9DE\uCDB0\uC694.")},hint:o?"\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130\uB294 \uC5ED\uD560\uADF9 \uBC29\uC5D0 \uC4F0\uB294 \uBC29\uC2DD\uC774\uC5D0\uC694. '\uCE90\uB9AD\uD130 \uC5ED\uD560\uADF9'\uC73C\uB85C \uBC14\uAFB8\uBA74 \uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uC774 \uACE0\uB974\uAE30\uAC00 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694. \uBC14\uAFD4\uB3C4 \uC9C0\uC6B0\uB294 \uAE30\uC5B5\uC740 \uC5C6\uC5B4\uC694.":"\uC138\uACC4 \uC2DC\uBBAC\uB808\uC774\uD130\uB294 \uCE90\uB9AD\uD130 \uCE74\uB4DC\uB97C \uC774\uC57C\uAE30\uB97C \uC9C4\uD589\uD558\uB294 \uD574\uC124\uC790\uB85C \uBCF4\uACE0, \uCE74\uB4DC\uAC00 \uC5F0\uAE30\uD558\uB294 \uC0AC\uB78C\uB4E4\uC744 \uD55C \uBA85\uC529 \uAE30\uC5B5\uD574\uC694. \uBC14\uAFD4\uB3C4 \uC9C0\uC6B0\uB294 \uAE30\uC5B5\uC740 \uC5C6\uC5B4\uC694."}),!o&&!r&&e(z,{children:[e(ct,{label:"\uB9D0\uD48D\uC120 \uD0DC\uADF8 \uB418\uC0B4\uB9AC\uAE30",hint:"\uC5EC\uB7EC \uCE90\uB9AD\uD130 \uBC29\uC5D0\uC11C AI \uAC00 \uC228\uC740 \uD654\uC790 \uD0DC\uADF8\uB97C \uB0B4\uB3C4\uB85D \uC9C0\uC2DC\uB97C \uBCF4\uD0DC\uC694.",checked:!!t.speakerTags,onChange:T=>{n(O(a,"/speaker-tags"),{on:T},T?"\uB9D0\uD48D\uC120 \uD0DC\uADF8 \uB418\uC0B4\uB9AC\uAE30\uB97C \uCF30\uC5B4\uC694.":"\uB9D0\uD48D\uC120 \uD0DC\uADF8 \uB418\uC0B4\uB9AC\uAE30\uB97C \uAED0\uC5B4\uC694.")}}),e(ct,{label:"\uB300\uC0AC \uC55E\uC5D0 \uC774\uB984 \uD45C\uC2DC",hint:"\uCE90\uB9AD\uD130 \uB300\uC0AC\uC5D0 '\uC774\uB984 | \uB300\uC0AC'\uB97C \uC4F0\uB3C4\uB85D \uBD80\uD0C1\uD574\uC694.",checked:!!t.speakerNames,onChange:T=>{n(O(a,"/speaker-names"),{on:T},T?"\uB300\uC0AC \uC55E\uC5D0 \uC774\uB984 \uD45C\uC2DC\uB97C \uCF30\uC5B4\uC694.":"\uB300\uC0AC \uC55E\uC5D0 \uC774\uB984 \uD45C\uC2DC\uB97C \uAED0\uC5B4\uC694.")}})]}),e(pe,{label:"\uC7A5\uBA74\uC758 \uB514\uD14C\uC77C",value:v.detailLevel,options:[["standard","\uBCF4\uD1B5"],["detailed","\uC790\uC138\uD788"],["very_detailed","\uC544\uC8FC \uC790\uC138\uD788"]],onChange:T=>k({...v,detailLevel:T}),hint:"\uC790\uC138\uD560\uC218\uB85D \uD589\uB3D9\uACFC \uBC18\uC751, \uC0AC\uAC74\uC758 \uC55E\uB4A4\uB97C \uB354 \uC138\uBC00\uD558\uAC8C \uC801\uC5B4\uC694. \uC815\uB9AC\uC640 \uD68C\uC0C1\uC5D0 \uB4DC\uB294 \uD1A0\uD070\uC774 \uB298 \uC218 \uC788\uC5B4\uC694."}),e(pe,{label:"\uC8FC\uBCC0 \uC778\uBB3C \uC815\uB9AC",value:v.npcCoverage,options:[["standard","\uAE30\uBCF8"],["expanded","\uC8FC\uBCC0 \uC778\uBB3C\uAE4C\uC9C0 \uC790\uC138\uD788"]],onChange:T=>k({...v,npcCoverage:T})}),D&&e(pe,{label:"\uC6D0\uBB38 \uC778\uC6A9 \uBC29\uC2DD",value:v.quoteMode,options:[["dialogue","\uB300\uC0AC \uC704\uC8FC"],["narration","\uC11C\uC220 \uC704\uC8FC"],["both","\uB300\uC0AC\uC640 \uC11C\uC220 \uB458 \uB2E4 (\uD1A0\uD070\uC774 \uB9CE\uC774 \uB4E4\uC5B4\uC694)"]],onChange:T=>k({...v,quoteMode:T}),hint:o?"\uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uBB34\uC5C7\uC744 \uACE8\uB77C\uB3C4 \uC904\uB9C8\uB2E4 \uBCF4\uB0B8 \uC0AC\uB78C\uC758 \uB9D0\uB85C \uC801\uC5B4\uC694. '\uB458 \uB2E4'\uB294 \uC0AC\uAC74\uB9C8\uB2E4 \uB0A8\uAE30\uB294 \uC904\uC774 \uB354 \uB9CE\uACE0 \uD1A0\uD070\uC774 \uB354 \uB4E4\uC5B4\uC694. '\uB300\uC0AC \uC704\uC8FC'\uB85C \uC800\uC7A5\uD558\uBA74 \uBB38\uC790 \uBC29\uC5D0\uC11C\uB294 \uC774 \uACE0\uB974\uAE30\uAC00 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694.":b("\uC774 \uBC29\uC5D0\uB9CC, \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uC7A5\uBA74\uBD80\uD130 \uB9DE\uCDB0\uC694. \uC774\uBBF8 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC744 \uBC14\uAFB8\uB824\uBA74 \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC57C \uD574\uC694.")}),e("button",{class:"btn small",onClick:()=>{n(O(a,"/organize-preferences"),v,"\uC815\uB9AC \uBC29\uC2DD\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAC83\uBD80\uD130 \uB9DE\uCDB0\uC694.")},children:"\uC815\uB9AC \uBC29\uC2DD \uC800\uC7A5"}),!o&&e(pe,{label:b("\uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD"),value:t.attributionCheck?.room??"follow",options:[["follow",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${vl(zs,t.attributionCheck?.global??wl)})`],...zs.map(([T,M])=>[T,M.replace(", \uAE30\uBCF8)",")")])],onChange:T=>{n(O(a,"/attribution-check"),{mode:T},b("\uC774 \uBC29\uC758 \uB300\uC0AC \uD655\uC778 \uBC29\uC2DD\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uB9DE\uCDB0\uC694."))},hint:xl}),e(pe,{label:b("\uC774 \uBC29\uC758 \uD68C\uC0C1 \uBC29\uC2DD"),value:t.liteRecall?.room??"follow",options:[["follow",`\uAE30\uBCF8\uAC12 \uB530\uB984 (\uC9C0\uAE08 ${b(vl(qs,t.liteRecall?.global??Cl))})`],...qs.map(([T,M])=>[T,b(M.replace(", \uAE30\uBCF8)",")"))])],onChange:T=>{n(O(a,"/lite-recall"),{mode:T},b("\uC774 \uBC29\uC758 \uD68C\uC0C1 \uBC29\uC2DD\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uB2E4\uC74C \uB2F5\uC7A5\uBD80\uD130 \uB9DE\uCDB0\uC694."))},hint:b(_l)}),e(pe,{label:b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0"),value:c,options:f,onChange:T=>{n(O(a,"/lite-connection"),{connection:T},T==="follow"?b("\uC774 \uBC29\uC740 \uBAA8\uB4E0 \uBC29 \uACF5\uD1B5\uC758 \uC5F0\uACB0\uC744 \uB530\uB77C\uC694."):b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC744 \uC800\uC7A5\uD588\uC5B4\uC694. \uB2E4\uC74C \uC815\uB9AC\uBD80\uD130 \uC774 \uC5F0\uACB0\uC744 \uC368\uC694."))},hint:b(`\uC774 \uBC29\uC758 ${o?"\uC7A5\uBA74 \uC815\uB9AC \xB7 \uC7A5\uBD80 \xB7 \uD68C\uC0C1":"\uC7A5\uBA74 \uC815\uB9AC \xB7 \uC7A5\uBD80 \xB7 \uB300\uC0AC \uD655\uC778 \xB7 \uD68C\uC0C1"}\uC774 \uC4F0\uB294 \uC5F0\uACB0\uC774\uC5D0\uC694. \uAC12\uC774 \uC2FC \uC5F0\uACB0\uC744 \uB530\uB85C \uACE8\uB77C \uB458 \uC218 \uC788\uC5B4\uC694. \uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uB294 \uBAA8\uB4E0 \uBC29\uC774 \uAC19\uC740 \uAC83\uC744 \uC4F0\uACE0, \uBC88\uC5ED\uC5D0 \uC4F8 \uC5F0\uACB0\uC744 \uB530\uB85C \uACE8\uB77C \uB450\uC5C8\uC73C\uBA74 \uBC88\uC5ED\uC740 \uADF8 \uC5F0\uACB0\uC774 \uD574\uC694.`)}),d&&e("p",{class:"mem-note warn",children:b("\uC774 \uBC29\uC774 \uACE8\uB77C \uB454 \uC5F0\uACB0\uC774 \uC5C6\uC5B4\uC84C\uC5B4\uC694. \uB2E4\uC2DC \uACE0\uB974\uAE30 \uC804\uC5D0\uB294 \uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC\uAC00 \uBA48\uCDB0\uC694.")}),c!=="follow"&&!m&&e("p",{class:"mem-note warn",children:b("'\uBAA8\uB4E0 \uBC29 \uACF5\uD1B5'\uC758 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0'\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694. \uC774 \uBC29\uC740 \uC704\uC5D0\uC11C \uACE0\uB978 \uC5F0\uACB0\uB85C \uC815\uB9AC\uD558\uC9C0\uB9CC, \uB530\uB85C \uACE0\uB974\uC9C0 \uC54A\uC740 \uBC29\uC740 \uC815\uB9AC\uD558\uC9C0 \uBABB\uD558\uACE0 \uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uB294 \uBAA8\uB4E0 \uBC29\uC5D0\uC11C \uC26C\uC5B4\uC694.")}),(y||x)&&e("div",{class:"mem-block mem-old-setup",children:[e("span",{class:"field-label",children:"\uC608\uC804\uC5D0 \uC801\uC5B4 \uB454 \uBC30\uACBD \uC124\uC815"}),e("span",{class:"field-hint",children:b("\uBC30\uACBD \uC124\uC815\uC744 \uC801\uB294 \uD654\uBA74\uC740 \uC5C6\uC5B4\uC84C\uC9C0\uB9CC, \uC774 \uBC29\uC5D0 \uC801\uC5B4 \uB454 \uAE00\uC774 \uB0A8\uC544 \uC788\uC5B4\uC11C \uC9C0\uAE08\uB3C4 \uB2F5\uC7A5\uC5D0 \uB4E4\uC5B4\uAC00\uC694. \uD544\uC694 \uC5C6\uC73C\uBA74 \uBE44\uC6CC \uC8FC\uC138\uC694.")}),y&&e("pre",{class:"mem-pre",children:y}),x&&e(z,{children:[e("span",{class:"field-hint",children:"\uC9C4\uD589 \uADDC\uCE59"}),e("pre",{class:"mem-pre",children:x})]}),e("button",{class:"btn small danger",onClick:()=>{A()},children:"\uBE44\uC6B0\uAE30"})]}),e("div",{class:"mem-block",children:[e("span",{class:"field-label",children:"\uAE30\uC5B5 \uCD08\uAE30\uD654"}),e("span",{class:"field-hint",children:b("\uC774 \uBC29\uC758 \uAE30\uC5B5\uC744 \uBAA8\uB450 \uC9C0\uC6B0\uACE0 \uBA54\uC2DC\uC9C0 1\uBC88\uBD80\uD130 \uB2E4\uC2DC \uC815\uB9AC\uD574\uC694. \uB204\uB974\uBA74 \uBB34\uC5C7\uC774 \uC9C0\uC6CC\uC9C0\uB294\uC9C0 \uBA3C\uC800 \uBCF4\uC5EC \uC8FC\uACE0, \uC9C0\uC6B0\uAE30 \uC804\uC5D0 \uC0AC\uBCF8\uC744 \uB0A8\uAE38\uC9C0 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694.")}),e("button",{class:"btn small danger",disabled:We(t),onClick:()=>g(!0),children:"\uAE30\uC5B5 \uCD08\uAE30\uD654"})]}),p&&e(ya,{onClose:()=>g(!1)})]})}var yl={real:"\uBB38\uC790 \uBC29\uC740 \uBA54\uC2DC\uC9C0\uB97C \uC8FC\uACE0\uBC1B\uC740 \uC2E4\uC81C \uB0A0\uC9DC\uC640 \uC2DC\uAC01\uC744 \uC368\uC694. \uC57D\uC18D\uC774\uB098 \uAE30\uD55C\uC774 \uBA70\uCE60 \uB0A8\uC558\uB294\uC9C0\uB3C4 \uADF8 \uB0A0\uC9DC\uB85C \uC138\uC694.",watch:"\uC6CC\uCE58\uAC00 \uB2F5\uC7A5\uB9C8\uB2E4 \uC801\uC5B4 \uB454 \uB0A0\uC9DC \xB7 \uC2DC\uAC01 \xB7 \uB0A0\uC528\uB97C \uC77D\uC5B4\uC694. \uBA54\uC2DC\uC9C0 \uAE00\uC5D0 \uB0A0\uC9DC \uC904\uC774 \uC788\uC73C\uBA74 \uADF8\uCABD\uC774 \uBA3C\uC800\uC608\uC694. \uC798\uBABB \uC77D\uC5C8\uC73C\uBA74 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694. \uC815\uD55C \uB0A0\uC9DC\uB294 \uADF8 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uB2E4\uC74C \uB0A0\uC9DC\uAC00 \uB098\uC62C \uB54C\uAE4C\uC9C0 \uC774\uC5B4\uC838\uC694.",text:"\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC \uC904\uACFC \uB9C8\uB9AC\uB098\uB77C \uD2B8\uB798\uCEE4\uC758 \uB0A0\uC9DC\uC5D0\uC11C \uC800\uC808\uB85C \uC77D\uC5B4\uC694. \uC798\uBABB \uC77D\uC5C8\uC73C\uBA74 \uC5EC\uAE30\uC11C \uBC14\uB85C\uC7A1\uC544\uC694. \uC815\uD55C \uB0A0\uC9DC\uB294 \uADF8 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uB2E4\uC74C \uB0A0\uC9DC\uAC00 \uB098\uC62C \uB54C\uAE4C\uC9C0 \uC774\uC5B4\uC838\uC694."};function cd({d:t,post:n,chatId:a}){let{store:s,clock:i}=W(),[o,r]=_(""),l=tt(()=>{let d=[...ra((s?.scenes??[]).filter(f=>!f.ooc),null).values()];return d.some(f=>f&&!f.yearless)?null:d.find(f=>f?.yearless)?.y??null},[s]),m=i==="watch"?"\uC6CC\uCE58 \uB0A0\uC9DC\uC5D0":"\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC \uC904\uC5D0",c=`/lite/chats/${ye(a)}/dates/year`,u=t.baseYear??null;return e("div",{class:"mem-year",children:[u?e("div",{class:"mem-recent",children:[e("span",{children:["\uAE30\uC900 \uC5F0\uB3C4 ",e("b",{children:[u,"\uB144"]})]}),e("button",{class:"btn small ghost",onClick:()=>{n(c,{year:null},"\uAE30\uC900 \uC5F0\uB3C4\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["info","store"])},children:"\uC9C0\uC6B0\uAE30"})]}):e("div",{class:"mem-grid",children:[e(K,{label:"\uAE30\uC900 \uC5F0\uB3C4",value:o,onValue:d=>r(d.replace(/[^\d]/g,"").slice(0,4)),placeholder:`\uC608: ${l??new Date().getFullYear()}`}),e("button",{class:"btn small primary",disabled:!o.trim(),onClick:()=>{n(c,{year:Number(o)},`${Number(o)}\uB144\uBD80\uD130 \uC138\uC694.`,["info","store"]).then(d=>d&&r(""))},children:"\uC774 \uD574\uBD80\uD130 \uC138\uAE30"})]}),e("p",{class:"field-hint",children:u?`\uC5F0\uB3C4\uAC00 \uC801\uD788\uC9C0 \uC54A\uC740 \uB0A0\uC9DC\uB97C ${u}\uB144\uBD80\uD130 \uC138\uACE0, 12\uC6D4 \uB2E4\uC74C\uC5D0 1\uC6D4\uC774 \uC624\uBA74 \uB2E4\uC74C \uD574\uB85C \uB118\uACA8 \uC138\uC694. \uC5F0\uB3C4\uAC00 \uB4E0 \uB0A0\uC9DC(\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC \uC904 \xB7 \uC544\uB798\uC5D0\uC11C \uC815\uD55C \uB0A0\uC9DC)\uAC00 \uB098\uC624\uBA74 \uADF8\uCABD\uC774 \uBA3C\uC800\uC608\uC694.`:`${m} \uC5F0\uB3C4\uAC00 \uC5C6\uC744 \uB54C \uC774 \uD574\uBD80\uD130 \uC138\uC694. 12\uC6D4 \uB2E4\uC74C\uC5D0 1\uC6D4\uC774 \uC624\uBA74 \uB2E4\uC74C \uD574\uB85C \uB118\uACA8 \uC138\uC694.${l?` \uC7A5\uBA74\uC5D0 \uC801\uD78C \uC694\uC77C\uC774 \uB9DE\uB294 \uD574\uB294 ${l}\uB144\uC774\uC5D0\uC694.`:""}`})]})}function dd({info:t,post:n,chatId:a}){let{clock:s}=W(),[i,o]=_(""),[r,l]=_(""),[m,c]=_(""),u=t.dates;if(!u)return null;let d=[];for(let p of u.fixes??[])d.push({at:p.number,key:p.id,node:e("div",{class:"mem-recent",children:[e("span",{children:[b("\uBA54\uC2DC\uC9C0 "),p.number,"\uBC88\uBD80\uD130 ",e("b",{children:[p.date,p.time?` ${p.time}`:""]})]}),e("button",{class:"btn small ghost",onClick:()=>{n(O(a,"/dates"),{action:"remove",id:p.id},"\uC9C1\uC811 \uC815\uD55C \uB0A0\uC9DC\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["info","store"])},children:"\uC9C0\uC6B0\uAE30"})]},p.id)});for(let p of u.pins??[])d.push({at:p.from,key:p.pin,node:e("div",{class:"mem-recent",children:[e("span",{children:[b("\uBA54\uC2DC\uC9C0 "),p.from===p.to?`${p.from}\uBC88`:`${p.from}~${p.to}\uBC88`," (",p.count.toLocaleString(),"\uAC1C) ",e("b",{children:p.date})]}),e("button",{class:"btn small ghost",onClick:()=>{n(`/lite/chats/${ye(a)}/dates/pin`,{pin:p.pin,date:null},"\uBB36\uC74C\uC73C\uB85C \uC815\uD55C \uB0A0\uC9DC\uB97C \uAC70\uB480\uC5B4\uC694.",["info","store"])},children:"\uC9C0\uC6B0\uAE30"})]},p.pin)});let f=d.sort((p,g)=>p.at-g.at).map(p=>p.node);return s==="real"?f.length?e(se,{title:"\uC791\uC911 \uB0A0\uC9DC",tools:e(ne,{children:u.today??"\uBAA8\uB984"}),open:!1,hint:yl.real,children:f}):null:e(se,{title:"\uC791\uC911 \uB0A0\uC9DC",tools:e(ne,{children:u.today??"\uBAA8\uB984"}),open:!1,hint:b(yl[s]),children:[s==="watch"&&!u.today&&e("p",{class:"field-hint",children:"\uC6CC\uCE58\uC758 \uB0A0\uC9DC\uC5D0 \uC5F0\uB3C4\uAC00 \uC5C6\uC73C\uBA74 \uADF8 \uB0A0\uC9DC \uC774\uB984\uB9CC \uAE30\uC5B5\uC5D0 \uC804\uD558\uACE0, \uBA70\uCE60\uC774 \uC9C0\uB0AC\uB294\uC9C0\uB294 \uC138\uC9C0 \uBABB\uD574\uC694. \uC138\uAC8C \uD558\uB824\uBA74 \uC544\uB798\uC5D0 \uAE30\uC900 \uC5F0\uB3C4\uB97C \uC815\uD558\uAC70\uB098, \uC5F0\uB3C4\uAC00 \uB4E0 \uB0A0\uC9DC\uB97C \uC5EC\uAE30\uC11C \uD55C \uBC88 \uC815\uD574 \uC8FC\uC138\uC694."}),e(cd,{d:u,post:n,chatId:a}),e("div",{class:"mem-grid",children:[e(K,{label:b("\uBA54\uC2DC\uC9C0 \uBC88\uD638"),value:i,onValue:o,placeholder:b("\uBE44\uC6B0\uBA74 \uB9C8\uC9C0\uB9C9 \uBA54\uC2DC\uC9C0")}),e(K,{label:"\uB0A0\uC9DC (\uC5F0\uB3C4-\uC6D4-\uC77C)",value:r,onValue:l,placeholder:"\uC608: 2024-03-01"}),e(K,{label:"\uC2DC\uAC01 (\uC5C6\uC5B4\uB3C4 \uB3FC\uC694)",value:m,onValue:c,placeholder:"\uC608: 14:30"})]}),e("button",{class:"btn small primary",disabled:!r.trim(),onClick:()=>{n(O(a,"/dates"),{action:"add",number:i.trim()?Number(i):null,date:r,time:m},"\uC791\uC911 \uB0A0\uC9DC\uB97C \uC815\uD588\uC5B4\uC694.",["info","store"]).then(p=>p&&(o(""),l(""),c("")))},children:b("\uC774 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uC774 \uB0A0\uC9DC\uB85C")}),f,e(ct,{label:b("\uBA54\uC2DC\uC9C0 \uAE00\uC5D0\uC11C\uB3C4 \uB0A0\uC9DC \uC77D\uAE30"),hint:b("\uB044\uBA74 \uBA54\uC2DC\uC9C0 \uAE00(\uC0C1\uD0DC\uCC3D \uAC19\uC740 \uAC83)\uC758 \uB0A0\uC9DC\uB294 \uC77D\uC9C0 \uC54A\uACE0 \uD2B8\uB798\uCEE4\uC640 \uC5EC\uAE30\uC11C \uC815\uD55C \uB0A0\uC9DC\uB9CC \uC368\uC694. \uC0C1\uD0DC\uCC3D\uC758 \uC22B\uC790\uB97C \uB0A0\uC9DC\uB85C \uC798\uBABB \uC77D\uC744 \uB54C \uAEBC\uC694."),checked:u.fromText!==!1,onChange:p=>{n(O(a,"/dates"),{fromText:p},p?b("\uBA54\uC2DC\uC9C0 \uAE00\uC5D0\uC11C\uB3C4 \uB0A0\uC9DC\uB97C \uC77D\uC5B4\uC694."):b("\uBA54\uC2DC\uC9C0 \uAE00\uC758 \uB0A0\uC9DC\uB294 \uC77D\uC9C0 \uC54A\uC544\uC694."),["info","store"])}})]})}function md({s:t,conns:n,onStatus:a,info:s,full:i}){let{act:o}=W(),r=String(t.recall??s.liteRecall?.global??Cl),l=String(t.attributionCheck??s.attributionCheck?.global??wl),[m,c]=_({connection:String(t.connection??""),thinking:String(t.liteThinking??"auto"),pace:String(t.liteLedgerPace??"volume"),recall:r,toc:String(t.liteRecallToc??"short"),amount:String(t.recallAmount??"normal"),length:String(t.chapterLength??"normal"),style:String(t.recallStyle??"natural"),attribution:l});Z(()=>{c({connection:String(t.connection??""),thinking:String(t.liteThinking??"auto"),pace:String(t.liteLedgerPace??"volume"),recall:r,toc:String(t.liteRecallToc??"short"),amount:String(t.recallAmount??"normal"),length:String(t.chapterLength??"normal"),style:String(t.recallStyle??"natural"),attribution:l})},[JSON.stringify(t),r,l]);let u=()=>{let d=[];if(m.connection&&m.connection!==(t.connection??"")&&d.push(["/settings",{connection:m.connection}]),m.thinking!==(t.liteThinking??"auto")&&d.push(["/settings/lite-thinking",{thinking:m.thinking}]),m.pace!==(t.liteLedgerPace??"volume")&&d.push(["/settings/lite-ledger-pace",{pace:m.pace}]),m.recall!==r&&d.push(["/settings/recall",{mode:m.recall}]),m.toc!==(t.liteRecallToc??"short")&&d.push(["/settings/lite-recall-toc",{toc:m.toc}]),m.amount!==(t.recallAmount??"normal")&&d.push(["/settings/recall-amount",{amount:m.amount}]),m.length!==(t.chapterLength??"normal")&&d.push(["/settings/chapter-length",{length:m.length}]),m.style!==(t.recallStyle??"natural")&&d.push(["/settings/recall-style",{style:m.style}]),m.attribution!==l&&d.push(["/settings/attribution-check",{mode:m.attribution}]),!d.length)return oe("\uBC14\uB010 \uC124\uC815\uC774 \uC5C6\uC5B4\uC694.");o(async()=>{for(let[f,p]of d)await E.post(f,p);await a()},"\uC124\uC815\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",["info"])};return e(se,{title:"\uBAA8\uB4E0 \uBC29 \uACF5\uD1B5",children:[i&&e(Is,{full:i,onChanged:a,hint:`${i.keys?Ls:Ds} \uC0AC\uC2E4 \uD0ED\uC758 +\uC5D0\uC11C\uB3C4 \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694.`}),e(pe,{label:"\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0",value:m.connection,options:[...m.connection?[]:[["","\uACE0\uB974\uC9C0 \uC54A\uC74C"]],...n.map(d=>[d.id,d.model?`${d.name} (${d.model})`:d.name])],onChange:d=>c({...m,connection:d})}),e(pe,{label:"\uC815\uB9AC\uD560 \uB54C \uC0DD\uAC01",value:m.thinking,options:[["auto","\uC790\uB3D9 (\uCD94\uCC9C): \uB04C \uC218 \uC788\uC73C\uBA74 \uB044\uACE0, \uBABB \uB044\uB294 \uBAA8\uB378\uC740 \uAC00\uBCCD\uAC8C"],["low","\uAC00\uBCCD\uAC8C"],["medium","\uBCF4\uD1B5"],["high","\uAE4A\uAC8C"]],onChange:d=>c({...m,thinking:d}),hint:b("\uAE30\uC5B5 \uC815\uB9AC\uC640 \uBC88\uC5ED, \uD68C\uC0C1\uC5D0 \uC4F0\uB294 \uC0DD\uAC01(\uCD94\uB860)\uC774\uC5D0\uC694. \uB2F5\uC7A5\uC758 \uC0DD\uAC01\uC740 \uB9C8\uB9AC\uB098\uB77C\uC758 Reasoning Effort\uC5D0\uC11C \uB530\uB85C \uC815\uD574\uC694. \uAE4A\uAC8C \uD560\uC218\uB85D \uB290\uB9AC\uACE0 \uD1A0\uD070\uC744 \uB354 \uC368\uC694. \uC0DD\uAC01\uD558\uB290\uB77C \uB2F5 \uC4F8 \uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uB2F5\uC774 \uBE44\uAC70\uB098 \uC798\uB9AC\uBA74 \uC790\uB9AC\uB97C \uB298\uB824 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uC694. Gemini 4(Neon \uAC19\uC740 \uAC83)\uCC98\uB7FC \uC0DD\uAC01\uC744 \uB04C \uC218 \uC5C6\uB294 \uBAA8\uB378\uC740 \uC815\uB9AC \uD55C \uBC88\uB9C8\uB2E4 \uC0DD\uAC01\uD55C \uB9CC\uD07C \uC2DC\uAC04\uACFC \uAC12\uC774 \uB354 \uB4E4\uC5B4\uC694.")}),e(pe,{label:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uC744 \uC77D\uB294 \uB54C",value:m.pace,options:[["volume","\uBD84\uB7C9\uC774 \uC313\uC600\uC744 \uB54C (\uCD94\uCC9C)"],["reply","\uB2F5\uBCC0\uB9C8\uB2E4 (\uC608\uC804 \uBC29\uC2DD)"]],onChange:d=>c({...m,pace:d}),hint:"\uB2F5\uBCC0 \uB4A4\uC5D0 '\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C'\uACFC '\uCD5C\uADFC \uC0DD\uD65C'\uC744 \uACE0\uCCD0 \uC801\uB294 \uD638\uCD9C\uC774\uC5D0\uC694. \uBD80\uB97C \uB54C\uB9C8\uB2E4 \uAE34 \uC9C0\uCE68\uACFC \uC5F4\uB9B0 \uD56D\uBAA9 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uBCF4\uB0B4\uC11C, '\uBD84\uB7C9\uC774 \uC313\uC600\uC744 \uB54C'\uB294 \uB2F5\uBCC0 \uB450\uC138 \uAC1C\uB97C \uBAA8\uC544 \uD55C \uBC88\uC5D0 \uC77D\uC5B4\uC694(\uAE00\uC774 \uAE38\uBA74 \uB450 \uAC1C\uC529). \uADF8 \uC0AC\uC774\uC758 \uB300\uD654\uB294 \uB2F5\uBCC0 \uBAA8\uB378\uC774 \uC6D0\uBB38\uC73C\uB85C \uBCF4\uACE0 \uC788\uC5B4\uC694. \uB300\uC2E0 \uBC29\uAE08 \uC9C0\uD0A8 \uC57D\uC18D\uC774 \uD55C\uB450 \uBC88 \uB354 \uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C\uB85C \uB0A8\uC544 \uC788\uC744 \uC218 \uC788\uC5B4\uC694. \uBC14\uB85C \uC77D\uD788\uB824\uBA74 \uD55C\uB208\uC5D0 \uD0ED\uC758 '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC\uC694."}),e(pe,{label:"\uD68C\uC0C1 \uBC29\uC2DD",value:m.recall,options:qs.map(([d,f])=>[d,b(f)]),onChange:d=>c({...m,recall:d}),hint:b(`${_l} '\uC774 \uBC29'\uC5D0\uC11C \uB530\uB85C \uACE0\uB97C \uC218\uB3C4 \uC788\uC5B4\uC694.`)}),m.recall==="model"&&e(pe,{label:"\uAE30\uC5B5 \uBAA8\uB378\uC774 \uC77D\uB294 \uBAA9\uCC28",value:m.toc,options:[["short","\uAC00\uAE4C\uC6B4 \uD6C4\uBCF4\uB9CC (\uCD94\uCC9C)"],["full","\uC804\uCCB4 \uBAA9\uCC28 (\uC608\uC804 \uBC29\uC2DD, 50,000\uC790\uAE4C\uC9C0)"]],onChange:d=>c({...m,toc:d}),hint:b("\uB2F5\uC7A5\uB9C8\uB2E4 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC9C0\uB09C \uC7A5\uBA74\uC744 \uACE0\uB97C \uB54C \uC77D\uB294 \uAE00\uC774\uC5D0\uC694. '\uAC00\uAE4C\uC6B4 \uD6C4\uBCF4\uB9CC'\uC740 \uB73B\uC73C\uB85C \uCC3E\uAE30(\uC784\uBCA0\uB529)\uC640 \uB0B1\uB9D0\uB85C \uCD94\uB9B0 \uC7A5\uBA74\uC744 20,000\uC790 \uC548\uC5D0\uC11C \uAC00\uAE4C\uC6B4 \uAC83\uBD80\uD130 \uB0B4\uC6A9\uAE4C\uC9C0, \uADF8\uB2E4\uC74C\uC740 \uC81C\uBAA9\uB9CC \uC77D\uC5B4\uC694. \uB098\uBA38\uC9C0\uB294 \uCC55\uD130 \uC81C\uBAA9\uB9CC \uC77D\uC5B4\uC11C \uD638\uCD9C\uC774 \uAC00\uBCBC\uC6CC\uC694. \uC804\uCCB4 \uBAA9\uCC28\uAC00 20,000\uC790\uB97C \uB118\uC9C0 \uC54A\uB294 \uBC29\uACFC \uB73B\uC73C\uB85C \uCC3E\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC744 \uB54C\uB294 \uC800\uC808\uB85C \uC804\uCCB4 \uBAA9\uCC28\uB97C \uC77D\uC5B4\uC694.")}),e(pe,{label:"\uD68C\uC0C1 \uC591",value:m.amount,options:[["less","\uC801\uAC8C (\uC7A5\uBA74 2\uAC1C, \uC6D0\uBB38 1\uACF3)"],["normal","\uBCF4\uD1B5 (\uC7A5\uBA74 4\uAC1C, \uAC00\uAE4C\uC6B4 \uC0AC\uAC74 3\uAC1C, \uC6D0\uBB38 2\uACF3)"],["more","\uB9CE\uC774 (\uC7A5\uBA74 6\uAC1C, \uAC00\uAE4C\uC6B4 \uC0AC\uAC74 6\uAC1C, \uC6D0\uBB38 2\uACF3)"]],onChange:d=>c({...m,amount:d})}),e(pe,{label:"\uC9C0\uB09C \uC774\uC57C\uAE30 \uD750\uB984 \uAE38\uC774",value:m.length,options:[["short","\uC9E7\uAC8C (2,000\uC790, \uC57D 1,000\uD1A0\uD070)"],["normal","\uBCF4\uD1B5 (4,000\uC790, \uC57D 2,000\uD1A0\uD070, \uAE30\uBCF8)"],["long","\uAE38\uAC8C (8,000\uC790, \uC57D 4,000\uD1A0\uD070)"],["full","\uC544\uC8FC \uAE38\uAC8C (16,000\uC790, \uC57D 8,000\uD1A0\uD070)"]],onChange:d=>c({...m,length:d}),hint:b("\uAE38\uC218\uB85D \uC624\uB798\uB41C \uCC55\uD130\uC758 \uC694\uC57D\uACFC \uC138\uBD80 \uC0AC\uD56D\uC774 \uB354 \uB9CE\uC774 \uB4E4\uC5B4\uAC00\uC9C0\uB9CC \uB2F5\uC7A5\uB9C8\uB2E4 \uADF8\uB9CC\uD07C \uC785\uB825\uC774 \uB298\uC5B4\uC694. \uAE30\uC5B5 \uC804\uCCB4 \uD55C\uB3C4(40,000\uC790) \uC548\uC5D0\uC11C \uB098\uB220 \uC368\uC694.")}),e(pe,{label:"\uCE90\uB9AD\uD130\uAC00 \uC9C0\uB09C \uC77C\uC744 \uBA3C\uC800 \uAEBC\uB0B4\uB294 \uC815\uB3C4",value:m.style,options:[["quiet","\uC740\uC740\uD558\uAC8C (\uAF2D \uD544\uC694\uD560 \uB54C\uB9CC \uC0B4\uC9DD)"],["natural","\uC790\uC5F0\uC2A4\uB7FD\uAC8C (\uC0C1\uD669\uC5D0 \uB9DE\uC73C\uBA74 \uBA3C\uC800 \uAEBC\uB0C4)"],["active","\uC801\uADF9\uC801\uC73C\uB85C (\uC9C0\uB09C \uC57D\uC18D \xB7 \uD588\uB358 \uB9D0\uC744 \uC790\uC8FC \uB04C\uC5B4\uC634)"]],onChange:d=>c({...m,style:d}),hint:"\uC5B4\uB290 \uCABD\uC774\uB4E0 \uC9C0\uB09C \uC77C\uC744 \uC904\uC904\uC774 \uC124\uBA85\uD558\uC9C0\uB294 \uC54A\uAC8C \uD574\uC694."}),e(pe,{label:"\uB300\uC0AC \uD655\uC778 \uBC29\uC2DD (\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12)",value:m.attribution,options:zs,onChange:d=>c({...m,attribution:d}),hint:xl}),e("button",{class:"btn small primary",onClick:u,children:"\uC800\uC7A5"}),!s.enabled&&e("p",{class:"field-hint",children:b("\uC774 \uBC29\uC740 \uC544\uC9C1 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. '\uC774 \uBC29'\uC758 \uAE30\uC5B5 \uC4F0\uAE30\uB97C \uCF1C\uBA74 \uC815\uB9AC\uB97C \uC2DC\uC791\uD574\uC694.")})]})}function pd({s:t,conns:n,onStatus:a,info:s}){let{act:i,chatId:o,convo:r,story:l}=W(),m=()=>({write:["ko","en","zh"].includes(t.writeLanguage)?String(t.writeLanguage):"auto",memory:String(t.memoryLanguage??"auto"),trConn:String(t.translateConnection??""),autoTr:t.autoTranslate!==!1,trQuotes:!!t.translateQuotes}),[c,u]=_(m);Z(()=>u(m()),[JSON.stringify(t)]);let[d,f]=_(()=>(s.speechMarks??[]).flatMap(v=>Object.entries(v.marks??{}).map(([k,w])=>({from:v.from,mark:k,lang:w})))),p=()=>{let v=new Map;for(let k of d){let w=Math.max(1,Math.floor(Number(k.from)||1));v.set(w,{...v.get(w)??{},[k.mark]:k.lang})}i(()=>E.post(O(o,"/speech-marks"),{rules:[...v].map(([k,w])=>({from:k,marks:w}))}),v.size?"\uD398\uB974\uC18C\uB098 \uB9D0 \uD45C\uC2DC\uB97C \uC800\uC7A5\uD588\uC5B4\uC694. \uC800\uC7A5\uB41C \uB300\uC0AC\uB3C4 \uB2E4\uC74C \uC815\uB9AC \uB54C \uC5B8\uC5B4\uB97C \uBD99\uC5EC\uC694.":"\uD398\uB974\uC18C\uB098 \uB9D0 \uD45C\uC2DC\uB97C \uC9C0\uC6E0\uC5B4\uC694.",["info"])},g=s.translationPrep;return e(se,{title:"\uAE30\uC5B5 \uC5B8\uC5B4",open:!1,hint:b("\uC815\uB9AC\uD560 \uC5B8\uC5B4\uB294 \uAE30\uC5B5 \uC11C\uC7AC\uC5D0 \uC800\uC7A5\uB418\uB294 \uC5B8\uC5B4, \uB123\uC744 \uC5B8\uC5B4\uB294 \uB2F5\uC7A5\uC744 \uB9CC\uB4E4 \uB54C \uC9C0\uC2DC\uBB38\uC5D0 \uB123\uB294 \uC5B8\uC5B4\uC608\uC694. \uB123\uC744 \uC5B8\uC5B4\uB9CC \uBC14\uAFB8\uBA74 \uC800\uC7A5\uB41C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uB450\uACE0 \uB123\uC744 \uB54C\uB9CC \uBC88\uC5ED\uD574\uC11C \uB2E4\uC2DC \uC815\uB9AC\uD560 \uD544\uC694\uAC00 \uC5C6\uC5B4\uC694."),children:[s.chatLang&&e("p",{class:"field-hint",children:[b("\uC774 \uBC29\uC740 "),{en:"\uC601\uC5B4",zh:"\uC911\uAD6D\uC5B4"}[s.chatLang]??"\uD55C\uAD6D\uC5B4",b("\uB85C \uC9C4\uD589\uB418\uB294 \uAC83 \uAC19\uC544\uC694(\uCD5C\uADFC \uBA54\uC2DC\uC9C0 \uAE30\uC900).")]}),g&&g.total>0&&e("p",{class:"field-hint",children:g.working?b`이 방 기억을 옮기는 중이에요 (${g.total-g.left}/${g.total}줄).`:g.error?`\uBC88\uC5ED\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB0A8\uC740 ${g.left}\uC904\uC740 \uC6D0\uB798 \uC5B8\uC5B4\uB85C \uB4E4\uC5B4\uAC00\uC694. (${g.error})`:g.left?`\uAE30\uC5B5 ${g.total}\uC904 \uC911 ${g.left}\uC904\uC774 \uC544\uC9C1 \uBC88\uC5ED\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694.`:b`이 방 기억은 넣을 준비가 끝났어요 (${g.total}줄).`}),e(pe,{label:"\uAE30\uC5B5\uC744 \uC815\uB9AC\uD560 \uC5B8\uC5B4 (\uBAA8\uB4E0 \uBC29 \uAE30\uBCF8\uAC12)",value:c.write,options:[["auto",b("\uCC44\uD305 \uC5B8\uC5B4\uB85C (\uAE30\uBCF8)")],["ko","\uD55C\uAD6D\uC5B4\uB85C"],["en","\uC601\uC5B4\uB85C"],["zh","\uC911\uAD6D\uC5B4\uB85C (\uAC04\uCCB4)"]],onChange:v=>u({...c,write:v}),hint:"\uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAE30\uC5B5\uBD80\uD130 \uADF8 \uC5B8\uC5B4\uB85C \uC800\uC7A5\uD574\uC694. \uC774\uBBF8 \uC815\uB9AC\uB41C \uAE30\uC5B5\uC740 \uB123\uC744 \uB54C \uBC88\uC5ED\uD574\uC694. \uB300\uC0AC \uC778\uC6A9\uACFC \uC774\uB984\uC740 \uB298 \uC6D0\uBB38 \uADF8\uB300\uB85C\uC608\uC694."}),e(pe,{label:b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5B8\uC5B4"),value:s.roomWriteLanguage??"follow",options:[["follow","\uBAA8\uB4E0 \uBC29 \uC124\uC815 \uB530\uB984"],["chat",b("\uCC44\uD305 \uC5B8\uC5B4\uB85C")],["ko","\uD55C\uAD6D\uC5B4\uB85C"],["en","\uC601\uC5B4\uB85C"],["zh","\uC911\uAD6D\uC5B4\uB85C (\uAC04\uCCB4)"]],onChange:v=>{i(()=>E.post(O(o,"/write-language"),{lang:v}),v==="follow"?b("\uC774 \uBC29\uC740 \uBAA8\uB4E0 \uBC29 \uC124\uC815\uC744 \uB530\uB77C\uC694."):b("\uC774 \uBC29\uC758 \uAE30\uC5B5 \uC815\uB9AC \uC5B8\uC5B4\uB97C \uC800\uC7A5\uD588\uC5B4\uC694. \uC0C8\uB85C \uC815\uB9AC\uD558\uB294 \uAE30\uC5B5\uBD80\uD130 \uB9DE\uCDB0\uC694."),["info"])},hint:l?"\uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694. \uC18C\uC124\uC740 \uCC98\uC74C\uC5D0 '\uAE00 \uC5B8\uC5B4\uB85C'\uB85C \uB9DE\uCDB0 \uB46C\uC694: \uC601\uC5B4 \uC18C\uC124\uC758 \uAE30\uC5B5\uC740 \uC601\uC5B4\uB85C \uC800\uC7A5\uB418\uACE0, \uC11C\uC7AC \uD654\uBA74\uC5D0\uB294 \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC774 \uAC19\uC774 \uBCF4\uC5EC\uC694. \uC77C\uBCF8\uC5B4 \uAE00\uC740 \uC544\uC9C1 \uC77C\uBCF8\uC5B4\uB85C \uC815\uB9AC\uD558\uC9C0 \uBABB\uD574\uC11C \uD55C\uAD6D\uC5B4\uB85C \uC815\uB9AC\uD574\uC694.":"\uBC14\uAFB8\uBA74 \uBC14\uB85C \uC800\uC7A5\uB3FC\uC694."}),(!r&&!l||(s.speechMarks??[]).length>0)&&e("div",{class:"mem-sub-card",children:[e("b",{children:"\uD398\uB974\uC18C\uB098 \uB9D0 \uD45C\uC2DC"}),e("p",{class:"field-hint",children:b('\uB0B4 \uCE90\uB9AD\uD130\uAC00 \uD45C\uC2DC\uB9C8\uB2E4 \uB2E4\uB978 \uC5B8\uC5B4\uB85C \uB9D0\uD560 \uB54C \uC368\uC694. \uC608\uB97C \uB4E4\uC5B4 "\u2026"\uB294 \uC601\uC5B4, [\u2026]\uB294 \uC774\uD0C8\uB9AC\uC544\uC5B4\uB85C \uC815\uD574 \uB450\uBA74 \uAE30\uC5B5\uC5D0 "(\uC774\uD0C8\uB9AC\uC544\uC5B4\uB85C)"\uCC98\uB7FC \uBB34\uC2A8 \uC5B8\uC5B4\uB85C \uD55C \uB9D0\uC778\uC9C0 \uAC19\uC774 \uB0A8\uC544\uC694. \uB73B\uC744 \uBC14\uAFC0 \uB54C\uB294 \uC9C0\uC6B0\uC9C0 \uB9D0\uACE0 \uADF8\uB54C \uBA54\uC2DC\uC9C0 \uBC88\uD638\uB85C \uC2DC\uC791\uD558\uB294 \uC904\uC744 \uC0C8\uB85C \uB354\uD574\uC694.')}),d.map((v,k)=>e("div",{class:"mem-grid",children:[e(K,{label:b("\uC2DC\uC791 \uBA54\uC2DC\uC9C0"),value:String(v.from),onValue:w=>f(d.map((D,S)=>S===k?{...D,from:Number(w)||1}:D))}),e(pe,{label:"\uD45C\uC2DC",value:v.mark,options:id,onChange:w=>f(d.map((D,S)=>S===k?{...D,mark:w}:D))}),e(pe,{label:"\uC5B8\uC5B4",value:v.lang,options:od,onChange:w=>f(d.map((D,S)=>S===k?{...D,lang:w}:D))}),e("button",{class:"btn small ghost",onClick:()=>f(d.filter((w,D)=>D!==k)),children:"\uBE7C\uAE30"})]},k)),e("div",{class:"btn-row",children:[e("button",{class:"btn small",onClick:()=>f([...d,{from:d.at(-1)?.from??1,mark:d.length?"[":'"',lang:d.at(-1)?.lang==="en"?"it":"en"}]),children:[e(j,{name:"plus"}),"\uC904 \uB354\uD558\uAE30"]}),e("button",{class:"btn small",onClick:p,children:"\uB9D0 \uD45C\uC2DC \uC800\uC7A5"})]})]}),e(pe,{label:"\uAE30\uC5B5\uC744 \uB123\uC744 \uC5B8\uC5B4",value:c.memory,options:[["auto","\uC815\uB9AC\uD55C \uC5B8\uC5B4 \uADF8\uB300\uB85C (\uAE30\uBCF8, \uBC88\uC5ED \uC5C6\uC74C)"],["ko","\uD55C\uAD6D\uC5B4"],["en","\uC601\uC5B4 (\uBC88\uC5ED\uD574\uC11C \uB123\uC74C)"],["zh","\uC911\uAD6D\uC5B4 (\uAC04\uCCB4\uB85C \uBC88\uC5ED\uD574\uC11C \uB123\uC74C)"]],onChange:v=>u({...c,memory:v})}),e(pe,{label:"\uBC88\uC5ED\uC5D0 \uC4F8 \uC5F0\uACB0",value:c.trConn,options:[["","\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0 \uADF8\uB300\uB85C"],...n.map(v=>[v.id,v.model?`${v.name} (${v.model})`:v.name])],onChange:v=>u({...c,trConn:v})}),e(ct,{label:"\uC601\uC5B4 \xB7 \uC911\uAD6D\uC5B4 \uAE30\uC5B5\uC744 \uD55C\uAD6D\uC5B4\uB85C \uC800\uC808\uB85C \uBC88\uC5ED",hint:"\uC774 \uD654\uBA74\uC5D0\uC11C \uBCFC \uB54C \uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC744 \uB9CC\uB4E4\uC5B4\uC694. \uB044\uBA74 \uBC88\uC5ED \uC5C6\uB294 \uAC83\uC740 \uC6D0\uB798 \uC5B8\uC5B4\uB85C \uBCF4\uC5EC\uC694.",checked:c.autoTr,onChange:v=>u({...c,autoTr:v})}),e(ct,{label:"\uC601\uC5B4 \uB300\uC0AC\uB3C4 \uD55C\uAD6D\uC5B4\uB85C \uBCF4\uAE30",hint:"\uC774 \uD654\uBA74\uC5D0\uC11C \uC601\uC5B4 \uB300\uC0AC \uC544\uB798\uC5D0 \uBC88\uC5ED\uC744 \uAC19\uC774 \uBCF4\uC5EC \uC918\uC694. \uAE30\uC5B5 \uCE78\uC758 \uB300\uC0AC\uB294 \uB298 \uC6D0\uBB38 \uADF8\uB300\uB85C\uC608\uC694.",checked:c.trQuotes,onChange:v=>u({...c,trQuotes:v})}),e("button",{class:"btn small primary",onClick:()=>{i(async()=>{await E.post("/settings/language",{memoryLanguage:c.memory,writeLanguage:c.write,translateConnection:c.trConn,translateQuotes:c.trQuotes,autoTranslate:c.autoTr}),await a()},"\uAE30\uC5B5 \uC5B8\uC5B4\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.",["info"])},children:"\uC800\uC7A5"})]})}function ud({s:t,status:n,onStatus:a,info:s}){let{act:i,chatId:o}=W(),r=()=>t.embedding===null?"off":t.embedding?.model?"manual":"connection",[l,m]=_(r),[c,u]=_(String(t.embedding?.model??""));Z(()=>{m(r()),u(String(t.embedding?.model??""))},[JSON.stringify(t.embedding??null)]);let d=n?.embedding,f=()=>{i(async()=>{let p=await E.post("/settings/embedding",{mode:l,model:c});await a(),l!=="off"&&s.enabled&&await E.post(O(o,"/start"),{}).catch(()=>{}),oe(l==="off"?"\uB73B\uC73C\uB85C \uCC3E\uAE30\uB97C \uAED0\uC5B4\uC694.":`\uC784\uBCA0\uB529\uC744 \uC774\uC5C8\uC5B4\uC694: ${p.model} (${p.dimensions}\uCC28\uC6D0${(p.dimensions??0)>1024?", \uC0C9\uC778\uC5D0\uB294 \uC55E\uC758 1,024\uAC1C\uB9CC \uAC04\uC9C1\uD574\uC694":""}). \uC784\uBCA0\uB529\uC774 \uC5C6\uB294 \uC870\uAC01\uC740 \uC544\uB798 '\uC784\uBCA0\uB529\uD558\uAE30'\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694.`)},void 0,["info"])};return e(se,{title:"\uB73B\uC73C\uB85C \uCC3E\uAE30 (\uC784\uBCA0\uB529)",hint:"\uB9D0\uC744 \uBC14\uAFD4 \uBB3C\uC5B4\uB3C4 \uBE44\uC2B7\uD55C \uC9C0\uB09C \uC7A5\uBA74\uC744 \uCC3E\uC544\uC694. \uD55C\uAD6D\uC5B4\uB77C\uBA74 Qwen3-Embedding \uC774\uB098 bge-m3 \uAC19\uC740 \uB2E4\uAD6D\uC5B4 \uC784\uBCA0\uB529 \uBAA8\uB378\uC774 \uC88B\uC544\uC694.",children:[e(pe,{label:"\uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uC5B4\uB514\uC11C \uAC00\uC838\uC62C\uAE4C\uC694",value:l,options:[["connection","\uAE30\uC5B5 \uC815\uB9AC \uC5F0\uACB0\uC758 \uC784\uBCA0\uB529 \uC124\uC815 \uADF8\uB300\uB85C (\uCD94\uCC9C)"],["manual","\uC5EC\uAE30\uC11C \uC9C1\uC811 \uC801\uAE30"],["off","\uB044\uAE30"]],onChange:m,hint:"'\uADF8\uB300\uB85C'\uB294 \uC704 '\uAE30\uC5B5 \uC815\uB9AC\uC5D0 \uC4F8 \uC5F0\uACB0' \uACC4\uC815\uC758 \uB73B \uCC3E\uAE30 \uC784\uBCA0\uB529(\uC5F0\uACB0 \uD654\uBA74\uC758 \uACC4\uC815 \uACE0\uCE58\uAE30\uC5D0\uC11C \uC815\uD568)\uC744 \uC368\uC694. '\uC9C1\uC811 \uC801\uAE30'\uB294 \uBAA8\uB378 \uC774\uB984\uB9CC \uBC14\uAFB8\uACE0, \uADF8 \uACC4\uC815\uC5D0 \uC784\uBCA0\uB529 \uC5F0\uACB0\uC774 \uC788\uC73C\uBA74 \uADF8 \uC8FC\uC18C\uC640 \uD0A4\uB85C \uBD88\uB7EC\uC694."}),l==="manual"&&e("label",{class:"field",children:[e("span",{class:"field-label",children:"\uC9C1\uC811 \uC801\uC744 \uC784\uBCA0\uB529 \uBAA8\uB378"}),e("input",{class:"input",list:"mem-embed-models",value:c,placeholder:"\uC608: qwen/qwen3-embedding-8b",spellcheck:!1,onInput:p=>u(p.target.value)}),e("datalist",{id:"mem-embed-models",children:[e("option",{value:"qwen/qwen3-embedding-8b"}),e("option",{value:"Qwen/Qwen3-Embedding-8B"}),e("option",{value:"BAAI/bge-m3"}),e("option",{value:"Qwen/Qwen3-Embedding-0.6B"})]})]}),e("p",{class:"field-hint",children:["\uC9C0\uAE08: ",d?.model?`${d.model} (${d.label??""})`:d?.error?d.error:l==="off"?"\uAEBC\uC838 \uC788\uC5B4\uC694.":"\uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0 \uD654\uBA74\uC758 \uACC4\uC815\uC5D0 \uC784\uBCA0\uB529 \uBAA8\uB378\uC744 \uB123\uAC70\uB098 \uC5EC\uAE30\uC11C \uC9C1\uC811 \uC801\uC5B4 \uC8FC\uC138\uC694."]}),e("p",{class:"field-hint",children:"\uC22B\uC790\uAC00 1,024\uAC1C\uBCF4\uB2E4 \uB9CE\uC740 \uBAA8\uB378(Qwen3-Embedding-8B \uB294 4,096\uAC1C)\uC740 \uC870\uAC01\uB9C8\uB2E4 \uC55E\uC758 1,024\uAC1C\uB9CC \uAC04\uC9C1\uD574\uC694. \uC11C\uBC84 \uBA54\uBAA8\uB9AC\uB97C \uC544\uB07C\uB824\uB294 \uAC83\uC774\uC5D0\uC694. Qwen3-Embedding \uC740 \uC55E\uCABD \uC22B\uC790\uC5D0 \uB73B\uC744 \uBAA8\uC544 \uB450\uB294 \uBAA8\uB378\uC774\uB77C \uCC3E\uB294 \uD798\uC774 \uAC70\uC758 \uAC19\uC544\uC694."}),s.vectors&&e("p",{class:"field-hint",children:[b("\uC774 \uBC29: \uC7A5\uBA74 "),s.vectors.total,"\uAC1C \uC911 ",s.vectors.indexed,"\uAC1C \uC0C9\uC778",s.vectors.error?`, \uCD5C\uADFC \uC0C9\uC778 \uC2E4\uD328: ${s.vectors.error}`:""]}),e("button",{class:"btn small primary",disabled:l==="manual"&&!c.trim(),onClick:f,children:"\uC784\uBCA0\uB529 \uC800\uC7A5 \xB7 \uC5F0\uACB0 \uD655\uC778"}),e(li,{full:!0}),e(hs,{bare:!0})]})}var Bs={home:"\uC0C1\uD0DC",timeline:"\uC2DC\uAC04\uC21C",lines:"\uC904\uAE30",scenes:"\uC7A5\uBA74\xB7\uCC55\uD130",quotes:"\uB300\uC0AC \uAC80\uC218",person:"\uC778\uBB3C\uBCC4",facts:"\uC778\uBB3C",notebook:"\uC218\uCCA9",world:"\uC0C1\uD0DC\xB7\uC7A5\uC18C\xB7\uBB3C\uAC74",props:"\uC18C\uD488",names:"\uC774\uB984 \uC815\uB9AC",ledger:"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",promises:"\uC57D\uC18D",life:"\uCD5C\uADFC \uC0DD\uD65C",search:"\uAC80\uC0C9",curate:"AI \uC815\uB9AC",inject:"\uC8FC\uC785 \uD655\uC778",backup:"\uBC31\uC5C5",settings:"\uC124\uC815"},fd={world:"\uBB3C\uAC74\xB7\uD2B8\uB798\uCEE4"},gd={world:"\uC7A5\uC18C"},bd=["notebook"],hd=["notebook","world"],vd={home:"archive",story:"folder",people:"person",todo:"note",fix:"wand",backup:"download",settings:"settings"},Hs=[{key:"home",label:"\uD55C\uB208\uC5D0",tabs:["home","inject"]},{key:"story",label:"\uC774\uC57C\uAE30",tabs:["timeline","lines","scenes"]},{key:"people",label:"\uC0AC\uC2E4",tabs:["facts","world","props","notebook"]},{key:"todo",label:"\uD560 \uC77C",tabs:["ledger","promises","life"]},{key:"fix",label:"\uC190\uBCF4\uAE30",tabs:["quotes","names","curate"]},{key:"backup",label:"\uBC31\uC5C5",tabs:["backup"]},{key:"settings",label:"\uC124\uC815",tabs:["settings"]}],yd=[...Hs.flatMap(t=>t.tabs),"search"],$l=t=>Hs.find(n=>n.tabs.includes(t))??null,Ml=["scenes","facts","ledger","promises","timeline","lines","person","search"];var Tl="lite-memory-tab";function kd(){try{let t=localStorage.getItem(Tl);return t==="person"?"facts":t&&t!=="search"&&yd.includes(t)?t:"home"}catch{return"home"}}function Vs({chatId:t,roomName:n,clock:a="text",story:s=!1,startTab:i,onClose:o,host:r}){ps(s),Z(()=>()=>ps(!1),[]);let[l,m]=_(()=>i??kd()),[c,u]=_(null),[d,f]=_(null),p=Ae(l);p.current=l;let[g,v]=_(null),[k,w]=_(null),[D,S]=_(null),[y,x]=_(null),[A,T]=_(null),[M,P]=_(null),[B,$]=_(null),[V,me]=_(null),[re,Y]=_(!1),[ee,q]=_(null),[Q,N]=_(!1),[le,H]=_([]),fe=Ae(!1),F=Ae({}),ce=Ae(!1),ve=Ae(null),Fe=Ae({}),be=Ae(t);be.current=t;let qe=Ae("home"),C=h=>{let J=$l(h);if(J){Fe.current[J.key]=h;try{localStorage.setItem(Tl,h)}catch{}}},R=h=>{m(h),u(null),C(h)};Z(()=>{i&&C(i)},[]);let U=h=>a==="real"?Oo(h,Bo()):h,xe=Ae({}),X=h=>{var Ie;let J=(Ie=xe.current)[h]??(Ie[h]={asked:0,shown:0}),ge=++J.asked;return()=>be.current!==t||ge<J.shown?!1:(J.shown=ge,!0)},Ce=async()=>{let h=X("info"),J=U(await E.get(O(t)));return h()&&(v(J),w(null)),be.current===t?J:null},Te=async()=>{ce.current=!1;let h=X("store"),J=await E.get(O(t,"/scenes"));h()&&S(J)},Oe=async h=>{let J=X("threads"),ge=await E.get(O(t,"/threads"));J()&&(x(ge.threads??[]),F.current.threads=h)},Le=async()=>{let h=X("conflicts"),J=await E.get(O(t,"/conflicts")).catch(()=>null);h()&&T(J)},mt=async()=>{let h=X("world"),J=await E.get(O(t,"/world")).catch(()=>null);h()&&P(J)},it=async()=>{let h=X("names"),J=await E.get(O(t,"/names")).catch(()=>null);h()&&$(J)},_e=async()=>{let h=X("status"),J=await E.get("/status").catch(()=>null);h()&&me(J)},Ne=async h=>{let J=X("tr"),ge=await E.get(O(t,"/translations")).catch(Ie=>({error:Ie instanceof Error?Ie.message:String(Ie)}));J()&&(q(ge),F.current.tr=h)},pt=async(h=["info","store","threads"])=>{let J=[],ge=null;h.includes("info")&&J.push(Ce().then(Ie=>ge=Ie)),h.includes("store")&&J.push(Te()),h.includes("conflicts")&&J.push(Le()),h.includes("world")&&J.push(mt()),h.includes("names")&&J.push(it()),await Promise.all(J),h.includes("threads")&&await Oe(ge?.threadsStamp??g?.threadsStamp)};Z(()=>{f(null),v(null),S(null),x(null),P(null),$(null),(async()=>{try{let h=await Ce();Ne(h?.translationStamp),_e(),it(),await Promise.all([Te(),Oe(h?.threadsStamp)])}catch(h){w(h instanceof Error?h.message:String(h))}})()},[t]),Z(()=>{!d||D&&!ce.current||Te().catch(h=>{vt(h),f(null)})},[d]),Z(()=>{g&&(ce.current&&Ml.includes(l)&&(ce.current=!1,Te()),(l==="facts"||l==="home")&&Le(),(l==="home"||l==="person"||l==="notebook"||l==="world"||l==="search")&&mt(),(l==="person"||l==="names"||l==="home")&&it(),(l==="settings"||l==="home"||l==="inject")&&_e())},[l,g===null]),Z(()=>{for(let h of ve.current?.querySelectorAll('[role="tablist"]')??[])h.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"})},[l]),Z(()=>{if(!g)return;let h=We(g),J=h||g.translationPrep?.working||g.displayTranslating,ge=window.setTimeout(async()=>{if(fe.current||document.visibilityState!=="visible"){v({...g});return}try{let Ie=X("info"),Re=U(await E.get(O(t)));if(!Ie())return;let wt=`${Re.scenes?.count}:${Re.scenes?.coveredThrough}:${Re.scenes?.chapters}:${Re.scenes?.facts}`,ut=h&&!We(Re);if((ut||We(Re)&&wt!==F.current.scenes)&&(ut||Ml.includes(l)?Te():ce.current=!0),F.current.scenes=wt,(ut||Re.threadsStamp!==F.current.threads)&&Oe(Re.threadsStamp),((ee?.missing??0)>0||Re.translationStamp!=null&&Re.translationStamp!==F.current.tr)&&Ne(Re.translationStamp),ut){l==="home"&&mt(),(l==="facts"||l==="home")&&Le(),it();let yt=Re.job?.state==="error"||Re.sceneJob?.state==="error",Kt=Rt=>g[Rt]?.state==="running"&&(Re[Rt]?.state??"idle")==="idle",Aa=["job","sceneJob"].some(Rt=>Kt(Rt)&&!Re[Rt]?.finishedAt),Gl=["job","sceneJob"].some(Rt=>Kt(Rt)&&!!Re[Rt]?.finishedAt);Aa?oe("\uC11C\uBC84\uAC00 \uB2E4\uC2DC \uCF1C\uC838\uC11C \uC815\uB9AC\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uC815\uB9AC\uD55C \uB370\uAE4C\uC9C0\uB294 \uADF8\uB300\uB85C \uC788\uACE0, \uD55C\uB208\uC5D0 \uD0ED\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB204\uB974\uBA74 \uC774\uC5B4 \uAC00\uC694.","error"):Gl&&!yt?oe("\uC815\uB9AC\uB97C \uBA48\uCDC4\uC5B4\uC694. \uC815\uB9AC\uD55C \uB370\uAE4C\uC9C0\uB294 \uADF8\uB300\uB85C \uC788\uACE0, '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB204\uB974\uBA74 \uC774\uC5B4 \uAC00\uC694.","info"):oe(yt?"\uC815\uB9AC\uAC00 \uBA48\uCDC4\uC5B4\uC694. \uC704\uC5D0 \uB72C \uC624\uB958\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.":"\uC815\uB9AC\uAC00 \uB05D\uB0AC\uC5B4\uC694.",yt?"error":"info")}v(Re)}catch{v({...g})}},J?3e3:1e4);return()=>window.clearTimeout(ge)},[g,t,l]);let L=ee?.items??{},te=a==="real",ze=g?.rpTrim===!0,we=g?.features??[],I=h=>we.some(J=>J.key===h&&J.enabled===!0),G=ze||$a(g)&&!Sa.some(I)&&!(te&&I("places")),ue=g?G:!0,Se=Ma(V,g),Me=te?hd:bd,Ve=$a(g)&&!we.some(h=>h.key==="notebook"),Ke=h=>b(te?fd[h]??Bs[h]:ue?gd[h]??Bs[h]:Bs[h]),je=h=>!(te&&h==="quotes")&&!(ue&&Me.includes(h))&&!(h==="notebook"&&Ve)&&!(h==="props"&&(te||s));Z(()=>{G&&Me.includes(l)||Ve&&l==="notebook"?R("facts"):te&&l==="quotes"?R("names"):l==="props"&&(te||s)&&R("facts")},[G,Ve,l,Me,te,s]);let Be=tt(()=>({chatId:t,clock:a,convo:te,story:s,trim:ze,lean:G,info:g,store:D,threads:y,busy:Q,async act(h,J,ge=["info","store","threads"]){N(!0),fe.current=!0;try{return await h(),J&&oe(J),ge.length&&await pt(ge),!0}catch(Ie){return vt(Ie),pt(ge.length?ge:["info"]).catch(()=>{}),!1}finally{N(!1),fe.current=!1}},reload:pt,staleStore(){ce.current=!0},jump(h){let J=h.tab==="person"?"facts":h.tab;f(null),m(J),u(h),C(J)},openScene(h){if(p.current!=="scenes")return f(h);m("scenes"),u({tab:"scenes",scene:h}),C("scenes")},ko(h){let J=L[String(h??"").trim()];return J&&J!==h?J:null},log(h,J){H(ge=>[{at:new Date,text:h,undo:J??null},...ge].slice(0,8))},actions:le}),[t,a,te,s,ze,G,g,D,y,Q,ee,le]),It=We(g),de=g?.job?.error||g?.sceneJob?.error,Ze=g?.sceneJob?.state==="running"?g.sceneJob:g?.job,Ht=g?e("div",{class:"mem-foot",children:It?e(z,{children:[e("span",{class:"field-hint mem-foot-text",children:["\uC815\uB9AC\uD558\uB294 \uC911",Ze?.stage?`: ${b(Ze.stage)}`:"",Ze?.total?` ${Ze.done??0}/${Ze.total}`:"",e("span",{class:"typing mem-typing","aria-hidden":"true",children:[e("span",{}),e("span",{}),e("span",{})]})]}),e("button",{class:"btn small",disabled:Q,onClick:()=>{Be.act(()=>E.post(O(t,"/stop")),"\uBA48\uCD94\uB294 \uC911\uC774\uC5D0\uC694.",["info"])},children:[e(j,{name:"stop"}),"\uBA48\uCD94\uAE30"]})]}):e(z,{children:[e("span",{class:"field-hint mem-foot-text",children:g.scenes?.coveredThrough?b`장면은 메시지 ${g.scenes.coveredThrough}번까지 정리했어요`:g.enabled?"\uC544\uC9C1 \uC815\uB9AC\uD55C \uC7A5\uBA74\uC774 \uC5C6\uC5B4\uC694":b("\uC774 \uBC29\uC740 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694")}),e("button",{class:"btn primary small",disabled:Q||!g.enabled,onClick:()=>{Be.act(()=>E.post(O(t,"/start"),{fresh:!1}),"\uC815\uB9AC\uB97C \uC2DC\uC791\uD588\uC5B4\uC694.",["info"])},children:[e(j,{name:"repeat"}),"\uC774\uC5B4\uC11C \uC815\uB9AC"]})]})}):void 0,vn=ze&&M?{...M,characterState:!1,keepsakes:!1,notebook:!1,cards:[],notes:{},keepList:[],trackers:void 0}:M,yn=ze&&B?.address?{...B,address:{...B.address,addressBook:!1,entries:[],blocked:[],suggestions:(B.address.suggestions??[]).filter(h=>h.kind==="alias"),applied:(B.address.applied??[]).filter(h=>h.kind==="alias")}}:B,nn=(B?.duplicates?.length??0)+(B?.suggestions?.length??0),Rn=!te&&g?.speakerGaps?.pair?g.speakerGaps.open+g.speakerGaps.asked:0,Vt=h=>h==="quotes"?Rn:h==="names"?nn:0,an=(Rn>0?1:0)+(nn>0?1:0),Ye=h=>{let J=h.tabs.find(je)??h.tabs[0];R(h.key==="home"?J:Fe.current[h.key]??J)},xt=()=>{if(l==="search")return R(qe.current);qe.current=l,R("search")},Mt=$l(l),et;if(!g)et=k?e("p",{class:"mem-note warn",children:["\uAE30\uC5B5 \uC11C\uC7AC\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. ",k]}):e("div",{class:"loading",children:"\uD3BC\uCE58\uB294 \uC911\u2026"});else{let h=c;l==="home"?et=e(di,{status:V,world:vn,conflicts:A,dupes:nn,onBackup:()=>R("backup")}):l==="timeline"?et=e(bi,{}):l==="lines"?et=e(hi,{focus:h&&"line"in h?h.line:null}):l==="quotes"?et=e(Vi,{},t):l==="scenes"?et=e(pi,{focus:h?.tab==="scenes"&&"scene"in h||h?.tab==="scenes"&&("chapter"in h||"arc"in h)?h:null}):l==="search"?et=e(Ci,{world:vn}):l==="notebook"?et=je("notebook")?e(Ti,{world:M}):e(Ln,{focus:null,conflicts:A}):l==="world"?et=je("world")?e(Ei,{world:vn}):e(Ln,{focus:null,conflicts:A}):l==="props"?et=je("props")?e(dl,{},t):e(Ln,{focus:null,conflicts:A}):l==="names"?et=e(ki,{names:yn}):l==="curate"?et=e(zi,{},t):l==="inject"?et=e(Fi,{status:V}):l==="facts"||l==="person"?et=e(Ln,{focus:h&&"fact"in h?h.fact:null,conflicts:A}):l==="ledger"?et=e(ml,{focus:h&&"thread"in h&&h.tab==="ledger"?h.thread:null}):l==="promises"?et=e(pl,{focus:h&&"thread"in h&&h.tab==="promises"?h.thread:null}):l==="life"?et=e(bl,{}):l==="backup"?et=e(kl,{}):et=e(Sl,{status:V,onStatus:_e})}let kn=ee&&((ee.missing??0)>0||ee.error)?e("div",{class:"mem-note",children:[e("span",{children:[ee.error?`\uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC744 \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694. ${ee.error}`:ee.working?"\uD55C\uAD6D\uC5B4\uB85C \uBC88\uC5ED\uD558\uB294 \uC911\uC774\uC5D0\uC694.":ee.auto!==!1?"\uD55C\uAD6D\uC5B4 \uBC88\uC5ED\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694.":"\uC800\uC808\uB85C \uBC88\uC5ED\uD558\uAE30\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC11C \uC77C\uBD80\uAC00 \uC6D0\uB798 \uC5B8\uC5B4\uB85C \uBCF4\uC5EC\uC694.",ee.missing?` \uB0A8\uC740 \uAC83: ${ee.missing}\uAC1C.`:""]}),e("button",{class:"btn small",disabled:Q,onClick:()=>{Be.act(async()=>{let h=await E.post(O(t,"/translations/retry"));oe(h.alreadyWorking?"\uC774\uBBF8 \uBC88\uC5ED\uD558\uB294 \uC911\uC774\uC5D0\uC694.":h.missing===0?"\uB0A8\uC740 \uBC88\uC5ED\uC774 \uC5C6\uC5B4\uC694.":"\uB0A8\uC740 \uAC83\uC744 \uBC88\uC5ED\uD558\uACE0 \uC788\uC5B4\uC694."),await Ne(g?.translationStamp)},void 0,["info"])},children:ee.auto!==!1||ee.error?"\uB0A8\uC740 \uAC83 \uB2E4\uC2DC \uBC88\uC5ED":"\uC9C0\uAE08 \uBC88\uC5ED"})]}):null,Fn=h=>(h.branch?`${h.name} \xB7 \uAC08\uB798${h.branch.name?` ${h.branch.name}`:""}`:h.name)||h.id,xn=It,sn=g?.enabled===!0,Nn=()=>{Be.act(()=>E.post(O(t,sn?"/disable":"/enable")),sn?b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uADF8\uB300\uB85C \uC788\uC5B4\uC694."):b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uCF30\uC5B4\uC694. \uCC98\uC74C \uCF30\uB2E4\uBA74 \uD55C\uB208\uC5D0\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."),["info"])};return e(rs.Provider,{value:Be,children:[e("div",{class:`mm-shell${xn?" is-running":""}`,children:[e("aside",{class:"mm-side",children:[e("div",{class:"brand",children:[e("span",{class:"logo","aria-hidden":"true",children:[e("i",{class:"disc"}),e("i",{class:"sleeve"})]}),e("div",{children:["\uAE30\uC5B5 \uC11C\uC7AC",e("small",{children:"MEMORY MODULE"})]})]}),e("button",{class:"mm-close-mobile icon-btn","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC \uB2EB\uAE30",onClick:o,children:e(j,{name:"close"})}),e("div",{class:"nav-label",children:"YOUR MEMORIES"}),e("nav",{class:"mm-nav",role:"tablist","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC",ref:ve,children:Hs.map(h=>e("button",{role:"tab","aria-selected":Mt===h,"aria-description":h.key==="fix"&&an>0?`\uC190\uBCFC \uD654\uBA74 ${an}`:void 0,onClick:()=>Ye(h),children:[e(j,{name:vd[h.key]??"note"}),e("span",{children:h.label}),h.key==="fix"&&an>0&&e("span",{class:"tab-count","aria-hidden":"true",children:an})]},h.key))}),e("div",{class:"side-bottom",children:[e("label",{class:"room-switch",children:[e("span",{children:sn?"\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5 \uC0AC\uC6A9 \uC911":"\uC774 \uBC29\uC5D0\uC11C \uC0AC\uC6A9 \uC548 \uD568"}),e("button",{class:"switch",role:"switch","aria-checked":sn,"aria-label":"\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5 \uC0AC\uC6A9",disabled:!g||Q,onClick:Nn})]}),e("button",{class:"side-refresh",disabled:Q,onClick:()=>{Be.act(async()=>{},"\uC11C\uBC84\uC5D0\uC11C \uC0C8\uB85C \uC77D\uC5C8\uC5B4\uC694.",["info","store","threads"])},children:[e(j,{name:"refresh"}),"\uC11C\uBC84\uC5D0\uC11C \uC0C8\uB85C\uACE0\uCE68"]}),e("small",{children:["\uAE30\uC5B5 \uC11C\uC7AC \xB7 \uB77C\uC774\uD2B8\uD310 v",r.version]})]})]}),e("div",{class:"mm-work",children:[e("header",{class:"mm-top",children:[e("select",{class:"mm-room","aria-label":"\uCC44\uD305\uBC29",value:t,onChange:h=>r.onRoom(h.currentTarget.value),children:[!r.rooms.some(h=>h.id===t)&&e("option",{value:t,children:n||t}),r.rooms.map(h=>e("option",{value:h.id,children:[Fn(h),h.enabled?" \u25CF":""]},h.id))]}),e("button",{class:"icon-btn round mem-search-btn","aria-label":"\uAC80\uC0C9","aria-pressed":l==="search",onClick:xt,children:e(j,{name:"search"})}),e("button",{class:"icon-btn round","aria-label":"\uD654\uBA74 \uBC1D\uAE30 \uBC14\uAFB8\uAE30",onClick:r.onTheme,children:e(j,{name:r.theme==="dark"?"sun":"moon"})}),e("button",{class:"icon-btn round mm-close","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC \uB2EB\uAE30",title:"\uB2EB\uAE30",onClick:o,children:e(j,{name:"close"})})]}),Mt&&Mt.tabs.filter(je).length>1&&e("div",{class:"mem-subtabs",role:"tablist","aria-label":`${Mt.label}\uC758 \uD654\uBA74`,children:[Mt.tabs.filter(je).map(h=>e("button",{role:"tab","aria-selected":l===h,"aria-description":Vt(h)>0?`\uC190\uBCFC \uAC83 ${Vt(h).toLocaleString("ko-KR")}`:void 0,onClick:()=>R(h),children:[Ke(h),Vt(h)>0&&e("span",{class:"tab-count","aria-hidden":"true",children:Vt(h).toLocaleString("ko-KR")})]},h)),Mt.key==="people"&&Se&&e("button",{class:"mm-plus","aria-label":"\uC6D0\uC791 \uAE30\uB2A5 \uB354\uD558\uAE30",title:"\uC6D0\uC791 \uAE30\uB2A5 \uB354\uD558\uAE30","aria-pressed":Se.on,onClick:()=>Y(!0),children:e(j,{name:"plus"})})]}),e("main",{class:"mm-content",children:e("div",{class:"mm-page",children:[e("div",{class:"eyebrow",children:["MEMORY MODULE \xB7 ",(Mt?.label??"\uAC80\uC0C9").toUpperCase()]}),l==="home"&&e(z,{children:[e(Gi,{server:g?.version,screen:r.version}),e(Yi,{on:!!r.twin})]}),g&&!g.enabled&&l!=="settings"&&l!=="backup"&&l!=="home"&&e("div",{class:"mem-note",children:[e("span",{children:b("\uC774 \uBC29\uC740 \uC544\uC9C1 \uAE30\uC5B5\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uCF1C\uBA74 \uB2F5\uC7A5\uB9C8\uB2E4 \uC7A5\uBA74\uACFC \uC7A5\uBD80\uB97C \uC800\uC808\uB85C \uC815\uB9AC\uD574\uC694. \uC815\uB9AC\uD55C \uAE30\uC5B5\uC740 \uB044\uB354\uB77C\uB3C4 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.")}),e("button",{class:"btn small primary",disabled:Q,onClick:()=>{Be.act(()=>E.post(O(t,"/enable")),b("\uC774 \uBC29\uC5D0\uC11C \uAE30\uC5B5\uC744 \uCF30\uC5B4\uC694. \uCC98\uC74C \uCF30\uB2E4\uBA74 \uD55C\uB208\uC5D0\uC5D0\uC11C '\uC774\uC5B4\uC11C \uC815\uB9AC'\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."),["info"])},children:"\uAE30\uC5B5 \uC4F0\uAE30 \uCF1C\uAE30"})]}),de&&l!=="home"&&e("p",{class:"mem-note warn",role:"alert",children:["\uAE30\uC5B5 \uC815\uB9AC\uB97C \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694. ",de]}),kn,et]})}),(l==="scenes"||It&&l!=="home")&&Ht&&e("div",{class:"mm-foot",children:Ht})]}),e("aside",{class:"mm-rail","aria-label":"\uC774 \uBC29\uC758 \uAE30\uC5B5",children:[e("div",{class:"rail-title",children:"\uC774 \uBC29\uC758 \uAE30\uC5B5"}),[["scenes",g?.scenes?.count,"\uC7A5\uBA74",g?.scenes?.coveredThrough?b`메시지 ${g.scenes.coveredThrough}번까지`:null],["facts",g?.scenes?.facts,"\uC54C\uAC8C \uB41C \uAC83",null],["ledger",g?.threadStats?.open,"\uB05D\uB098\uC9C0 \uC54A\uC740 \uC77C",null]].map(([h,J,ge,Ie])=>{let Re=(J??0).toLocaleString("ko-KR");return e("button",{class:"rail-stat",disabled:!g,onClick:()=>Be.jump({tab:h}),children:[e("b",{class:Re.length>3?"long":void 0,children:Re}),e("small",{children:[ge,Ie&&e("span",{children:Ie})]})]},h)}),e("div",{class:"rail-divider"}),e("div",{class:"rail-note",children:[e(j,{name:"sparkle"}),e("b",{children:"\uAE30\uC5B5\uC740 \uC11C\uBC84\uC5D0 \uC788\uC5B4\uC694"}),e("p",{children:"\uC5EC\uAE30\uC11C \uACE0\uCE5C \uB0B4\uC6A9\uC740 \uC11C\uBC84\uC758 \uAE30\uC5B5 \uBAA8\uB4C8\uC5D0 \uBC14\uB85C \uC800\uC7A5\uB418\uACE0, \uB2E4\uC74C \uB2F5\uC7A5\uBD80\uD130 \uC4F0\uC5EC\uC694."})]}),e("small",{class:"rail-footer",children:["\uAE30\uC5B5 \uC11C\uC7AC \xB7 \uB77C\uC774\uD2B8\uD310 v",r.version]})]})]}),d&&e(ui,{id:d,onClose:()=>f(null)}),re&&Se&&e(Qi,{full:Se,onClose:()=>Y(!1),onChanged:_e})]})}function El({picked:t,onClose:n,onShow:a}){let[s,i]=_("memory"),[o,r]=_(!1),l=e(ga,{label:"\uC815\uB9AC\uD560 \uAC83",value:s,options:[["memory","\uAE30\uC5B5 \uC815\uB9AC"],["prop","\uC18C\uD488 \uC815\uB9AC"]],onChange:i});return s==="memory"?o?e(oi,{chatId:t.chatId,parts:t.parts.map(m=>({id:m.sourceId,text:m.text,plain:m.text})),onClose:n}):e($e,{title:l,onClose:n,footer:e("div",{class:"mem-foot",children:[e("span",{class:"field-hint mem-foot-text",children:"\uAE30\uC5B5 \uBAA8\uB378\uC744 \uD55C \uBC88 \uBD88\uB7EC\uC694"}),e("button",{class:"btn primary",onClick:()=>r(!0),children:"\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC"})]}),children:[e("p",{class:"mem-lead",children:"\uACE0\uB978 \uAE00\uC744 \uAE30\uC5B5 \uBAA8\uB378\uC774 \uC81C\uBAA9\uACFC \uB0B4\uC6A9\uC73C\uB85C \uC815\uB9AC\uD574 \uB0A8\uACA8\uC694. \uAD00\uB828\uB41C \uC774\uC57C\uAE30\uAC00 \uB098\uC624\uBA74 \uC6D0\uBB38\uACFC \uD568\uAED8 \uB2F5\uC7A5\uC5D0 \uCC38\uACE0\uD574\uC694."}),t.parts.map((m,c)=>e("blockquote",{class:"mem-quote-text",children:m.text},c))]}):t.parts.length!==1?e($e,{title:l,onClose:n,children:e("p",{class:"mem-note",children:"\uC18C\uD488\uC740 \uBA54\uC2DC\uC9C0 \uD558\uB098\uC5D0\uC11C\uB9CC \uB0A8\uAE38 \uC218 \uC788\uC5B4\uC694. \uBA54\uC2DC\uC9C0 \uD558\uB098 \uC548\uC758 \uAE00\uC744 \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694."})}):e(js,{title:l,chatId:t.chatId,messageId:t.parts[0].sourceId,onClose:n,onShow:()=>a("props")})}var Al=`<svg class="launch-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 11L4.75 11A2.05 2.05 0 0 0 8.85 11L10.35 11A2.05 2.05 0 0 0 14.45 11L15.95 11A2.05 2.05 0 0 0 20.05 11L21.55 11A2.05 2.05 0 0 0 25.65 11L27.15 11A2.05 2.05 0 0 0 31.25 11L32.75 11A2.05 2.05 0 0 0 36.85 11L38.35 11A2.05 2.05 0 0 0 42.45 11L43.95 11A2.05 2.05 0 0 0 48.05 11L49.55 11A2.05 2.05 0 0 0 53.65 11L55.15 11A2.05 2.05 0 0 0 59.25 11L60 11L60 11.57A2.05 2.05 0 0 0 60 15.68L60 16.82A2.05 2.05 0 0 0 60 20.93L60 22.07A2.05 2.05 0 0 0 60 26.18L60 27.32A2.05 2.05 0 0 0 60 31.43L60 32.58A2.05 2.05 0 0 0 60 36.67L60 37.83A2.05 2.05 0 0 0 60 41.92L60 43.08A2.05 2.05 0 0 0 60 47.17L60 48.33A2.05 2.05 0 0 0 60 52.42L60 53L59.25 53A2.05 2.05 0 0 0 55.15 53L53.65 53A2.05 2.05 0 0 0 49.55 53L48.05 53A2.05 2.05 0 0 0 43.95 53L42.45 53A2.05 2.05 0 0 0 38.35 53L36.85 53A2.05 2.05 0 0 0 32.75 53L31.25 53A2.05 2.05 0 0 0 27.15 53L25.65 53A2.05 2.05 0 0 0 21.55 53L20.05 53A2.05 2.05 0 0 0 15.95 53L14.45 53A2.05 2.05 0 0 0 10.35 53L8.85 53A2.05 2.05 0 0 0 4.75 53L4 53L4 52.42A2.05 2.05 0 0 0 4 48.33L4 47.17A2.05 2.05 0 0 0 4 43.08L4 41.92A2.05 2.05 0 0 0 4 37.83L4 36.67A2.05 2.05 0 0 0 4 32.58L4 31.43A2.05 2.05 0 0 0 4 27.32L4 26.18A2.05 2.05 0 0 0 4 22.07L4 20.93A2.05 2.05 0 0 0 4 16.82L4 15.68A2.05 2.05 0 0 0 4 11.57Z" fill="#f1eee7" stroke="#0000002e" stroke-width=".5"/><rect x="9" y="15.5" width="46" height="33" fill="none" stroke="#141414" stroke-width=".9"/><line x1="43.5" y1="16.5" x2="43.5" y2="47.5" stroke="#141414" stroke-width=".9" stroke-dasharray="1.6 1.6"/><text x="26.2" y="30.3" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="6" text-anchor="middle" fill="#141414" letter-spacing=".25">MEMORY</text><text x="26.2" y="38.6" font-family="ui-monospace,Menlo,monospace" font-size="3.4" text-anchor="middle" fill="#141414" letter-spacing=".2">ADMIT ONE</text><path d="M49.3 27.7C49.815999999999995 31.484 49.815999999999995 31.484 53.599999999999994 32C49.815999999999995 32.516 49.815999999999995 32.516 49.3 36.3C48.784 32.516 48.784 32.516 45 32C48.784 31.484 48.784 31.484 49.3 27.7Z" fill="#141414"/></svg>`,Dl=`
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
`;var Ks="memory-module-launch-pos",Us="memory-module-panel-geometry",Rl="memory-module-theme",Fl="memory-module-lite-room";function Ta(){try{let t=new URLSearchParams(location.search).get("chat")?.trim();return t&&/^[\w-]{1,128}$/.test(t)?t:localStorage.getItem("marinara-active-chat-id")||""}catch{return""}}function Js(){try{return localStorage.getItem(Fl)||""}catch{return""}}function Nl(t){try{localStorage.setItem(Fl,t)}catch{}}function Pl(){try{let t=localStorage.getItem(Rl);if(t==="light"||t==="dark")return t}catch{}return window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}function Ol(t){try{localStorage.setItem(Rl,t)}catch{}}function Ws(t,n){if(!n||t.dataset.exdHidden!==void 0)return;let a=t.offsetWidth||50,s=t.offsetHeight||50,i=Math.min(Math.max(n.x*innerWidth-a/2,6),innerWidth-a-6),o=Math.min(Math.max(n.y*innerHeight-s/2,6),innerHeight-s-6);t.style.left=`${Math.round(i)}px`,t.style.top=`${Math.round(o)}px`,t.style.right="auto",t.style.bottom="auto"}function xd(t){let n=null;try{n=JSON.parse(localStorage.getItem(Ks)||"null")}catch{n=null}n&&!(n.x>=0&&n.x<=1&&n.y>=0&&n.y<=1)&&(n=null),Ws(t,n);let a=null,s=!1;t.addEventListener("pointerdown",r=>{if(r.button!==0||!r.isTrusted)return;let l=t.getBoundingClientRect();a={id:r.pointerId,sx:r.clientX,sy:r.clientY,dx:r.clientX-l.left,dy:r.clientY-l.top},s=!1;try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{!a||r.pointerId!==a.id||!s&&Math.hypot(r.clientX-a.sx,r.clientY-a.sy)<6||(s||(s=!0,t.classList.add("dragging")),n={x:(r.clientX-a.dx+t.offsetWidth/2)/innerWidth,y:(r.clientY-a.dy+t.offsetHeight/2)/innerHeight},Ws(t,n))});let i=r=>{if(!(!a||r.pointerId!==a.id)&&(a=null,t.classList.remove("dragging"),s))try{localStorage.setItem(Ks,JSON.stringify(n))}catch{}};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("click",r=>{s&&(s=!1,r.stopImmediatePropagation(),r.preventDefault())},!0);let o=()=>Ws(t,n);return addEventListener("resize",o),t.addEventListener("dblclick",()=>{n=null;try{localStorage.removeItem(Ks)}catch{}for(let r of["left","top","right","bottom"])t.style.removeProperty(r)}),()=>removeEventListener("resize",o)}function jl(t){if(!document.getElementById("memory-module-launcher-style")){let s=document.createElement("style");s.id="memory-module-launcher-style",s.textContent=Dl,(document.head||document.documentElement).append(s)}let n=document.createElement("button");n.type="button",n.id="memory-module-launcher",n.dataset.edition="lite",n.setAttribute("data-drawer-launcher",""),n.setAttribute("aria-label","\uAE30\uC5B5 \uC11C\uC7AC \uC5F4\uAE30"),n.setAttribute("aria-haspopup","dialog"),n.setAttribute("aria-expanded","false"),n.title="\uAE30\uC5B5 \uC11C\uC7AC (\uB04C\uC5B4\uC11C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4 \xB7 \uB450 \uBC88 \uB204\uB974\uBA74 \uC81C\uC790\uB9AC)",n.innerHTML=Al,n.addEventListener("click",t),(document.body||document.documentElement).append(n);let a=xd(n);return{button:n,dispose:()=>{a(),n.remove()}}}function Gs(){for(let t of document.querySelectorAll("#memory-module-launcher"))if(t.dataset.edition!=="lite")return t;return null}function zl(){let t=Ta(),n=window.getSelection?.();if(!t||!n||n.isCollapsed||n.rangeCount!==1)return null;let a=n.getRangeAt(0),s=c=>c?.nodeType===1?c:c?.parentElement??null,i=s(a.startContainer)?.closest?.("[data-message-id]"),o=s(a.endContainer)?.closest?.("[data-message-id]");if(!i||!o)return null;let r=[];for(let c of document.querySelectorAll("[data-message-id]")){if(!c.dataset.messageId||!a.intersectsNode(c))continue;let u=a.cloneRange();u.selectNodeContents(c),c===i&&u.setStart(a.startContainer,a.startOffset),c===o&&u.setEnd(a.endContainer,a.endOffset);let d=u.toString().trim();d&&r.push({sourceId:c.dataset.messageId,text:d})}let l=a.getClientRects(),m=l[l.length-1];return!m||!r.length||r.length>30||r.reduce((c,u)=>c+u.text.length,0)>5e4?null:{picked:{chatId:t,parts:r},rect:m}}var Ll=520,Il=360,Ys=720;function Qs(t,n,a){if(!t||![t.x,t.y,t.w,t.h].every(Number.isFinite)||!(t.w>0)||!(t.h>0)||!Number.isFinite(n)||!Number.isFinite(a)||n<Ll||a<Il)return null;let s=Math.round(Math.min(n,Math.max(Ll,t.w))),i=Math.round(Math.min(a,Math.max(Il,t.h)));return{x:Math.round(Math.min(Math.max(0,t.x),n-s)),y:Math.round(Math.min(Math.max(0,t.y),a-i)),w:s,h:i}}function ql(){try{let t=JSON.parse(localStorage.getItem(Us)||"null");return t&&typeof t=="object"?{x:Number(t.x),y:Number(t.y),w:Number(t.w),h:Number(t.h)}:null}catch{return null}}function Bl(t){try{t?localStorage.setItem(Us,JSON.stringify(t)):localStorage.removeItem(Us)}catch{}}var Hl=`/* Art from the original \uAE30\uC5B5 \uC11C\uC7AC (tlsiddl/marinara-memory-module, MIT): record, label, paper grain, logo record and sleeve */
:host{
  --vinyl:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cg%20transform%3D%22translate(9%200)%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2239%22%20fill%3D%22%23111%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2214%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2217%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2220%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2223%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2226%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2229%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2232%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2235%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Cpolygon%20points%3D%2268.07%2C16.57%2069.91%2C17.63%2065.91%2C22.45%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2270.95%2C18.30%2073.11%2C19.83%2067.38%2C25.59%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2273.66%2C20.26%2076.07%2C22.35%2068.25%2C28.94%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2276.19%2C22.46%2078.75%2C25.15%2067.71%2C33.11%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2278.51%2C24.88%2081.13%2C28.21%2066.40%2C37.10%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2280.61%2C27.49%2083.19%2C31.50%2065.90%2C39.78%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2282.62%2C30.50%2084.80%2C34.74%2062.65%2C43.48%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2284.43%2C33.93%2086.01%2C37.87%2068.63%2C42.54%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2285.89%2C37.53%2086.94%2C41.09%2071.35%2C43.73%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2286.98%2C41.25%2087.58%2C44.38%2074.46%2C45.29%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.68%2C45.07%2087.93%2C47.71%2080.65%2C47.07%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.99%2C48.94%2087.99%2C51.06%2082.92%2C50.00%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2210%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%221.8%22%20fill%3D%22%23111%22%2F%3E%3C%2Fg%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%224%22%20y%3D%2210%22%20width%3D%2258%22%20height%3D%2280%22%20rx%3D%222%22%20fill%3D%22%23f2efe8%22%20stroke%3D%22%23111%22%20stroke-width%3D%222.4%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2024h28M12%2030h18%22%20stroke%3D%22%23111%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%2233%22%20y%3D%2278%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%229%22%20font-weight%3D%22700%22%20fill%3D%22%23111%22%3EMEMORY%3C%2Ftext%3E%3C%2Fsvg%3E");
  --vinyl-label:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2249%22%20fill%3D%22%23111%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2225.0%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2227.4%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2229.8%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2232.2%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2234.6%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2237.0%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2239.4%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2241.8%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2244.2%22%20fill%3D%22none%22%20stroke%3D%22%232c2c2c%22%20stroke-width%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M50%204.5A45.5%2045.5%200%200%201%2092.5%2034%22%20fill%3D%22none%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.85%22%2F%3E%3Cpath%20d%3D%22M50%2012A38%2038%200%200%201%2084%2032%22%20fill%3D%22none%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M50%2095.5A45.5%2045.5%200%200%201%207.5%2066%22%20fill%3D%22none%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.85%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2222%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2219.5%22%20fill%3D%22none%22%20stroke%3D%22%23111%22%20stroke-width%3D%22.5%22%20opacity%3D%22.35%22%2F%3E%3C%2Fsvg%3E");
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --logo-disc:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cg%20transform%3D%22translate(9%200)%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2239%22%20fill%3D%22%23111%22%20stroke%3D%22%23f2efe8%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2214%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2217%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2220%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2223%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2226%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2229%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2232%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2235%22%20fill%3D%22none%22%20stroke%3D%22%233a3a3a%22%20stroke-width%3D%22.7%22%2F%3E%3Cpolygon%20points%3D%2268.07%2C16.57%2069.91%2C17.63%2065.91%2C22.45%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2270.95%2C18.30%2073.11%2C19.83%2067.38%2C25.59%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2273.66%2C20.26%2076.07%2C22.35%2068.25%2C28.94%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2276.19%2C22.46%2078.75%2C25.15%2067.71%2C33.11%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2278.51%2C24.88%2081.13%2C28.21%2066.40%2C37.10%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2280.61%2C27.49%2083.19%2C31.50%2065.90%2C39.78%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2282.62%2C30.50%2084.80%2C34.74%2062.65%2C43.48%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2284.43%2C33.93%2086.01%2C37.87%2068.63%2C42.54%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2285.89%2C37.53%2086.94%2C41.09%2071.35%2C43.73%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2286.98%2C41.25%2087.58%2C44.38%2074.46%2C45.29%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.68%2C45.07%2087.93%2C47.71%2080.65%2C47.07%22%20fill%3D%22%23f2efe8%22%2F%3E%3Cpolygon%20points%3D%2287.99%2C48.94%2087.99%2C51.06%2082.92%2C50.00%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2210%22%20fill%3D%22%23f2efe8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%221.8%22%20fill%3D%22%23111%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");
  --logo-sleeve:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%224%22%20y%3D%2210%22%20width%3D%2258%22%20height%3D%2280%22%20rx%3D%222%22%20fill%3D%22%23f2efe8%22%20stroke%3D%22%23111%22%20stroke-width%3D%222.4%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M12%2024h28M12%2030h18%22%20stroke%3D%22%23111%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%2233%22%20y%3D%2278%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%229%22%20font-weight%3D%22700%22%20fill%3D%22%23111%22%3EMEMORY%3C%2Ftext%3E%3C%2Fsvg%3E");
}
`;var Vl=`/* Inside the library's shadow root: resets, and the colour names the screens use, set to the original library's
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
`;var Kl=`/* Sheets, buttons, fields and small controls (layout and shapes; colours and the paper look are in theme.css) */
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
}`;var Wl=`/* The memory library screens (layout and shapes; colours and the paper-ticket look are in theme.css) */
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
.mem-pf-find {
  align-self: flex-start;
}
.mem-pf-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 2px solid var(--line-soft);
}
.mem-pf-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mem-pf-go {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
}
.mem-pf-go .field-hint {
  flex: 1 1 12em;
  min-width: 0;
}
.mem-pf-list {
  display: flex;
  flex-direction: column;
}
.mem-pf-row {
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
.mem-pf-row .selbox {
  flex: none;
  margin-top: 2px;
}
.mem-pf-row[aria-checked="false"] .mem-pf-text > span {
  color: var(--ink-2);
}
.mem-pf-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mem-pf-text small {
  font-size: calc(12px * var(--ui));
  line-height: calc(16px * var(--ui));
  color: var(--ink-2);
}
.mem-pf-id {
  font-family: var(--font-meta);
  font-weight: 700;
  margin-right: 2px;
}
.mem-pf-sent {
  overflow-wrap: anywhere;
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
`;var Ul=`/* The original library's look ("paper tickets and LP records"): a dark ticket-stub sidebar with a record in its sleeve,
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
`;var De={open:ft(!1),chatId:ft(""),rooms:ft([]),theme:ft(Pl()),startTab:ft(void 0),pick:ft(null),twin:ft(!1)},Bt=null;async function Md(){try{let t=await Ct.get("/memory-module/chats"),n=Array.isArray(t)?t:[];return De.rooms.value=n,n}catch(t){return vt(t),De.rooms.value}}async function Td(){let t=await Md(),n=i=>!!i&&t.some(o=>o.id===i),s=Ta()||(n(Js())?Js():"")||t[0]?.id||"";De.chatId.value=s}function Jl(t){Bt&&(Bt.setAttribute("aria-expanded",String(t)),Bt.style.visibility=t?"hidden":"")}function Ea(t){De.startTab.value=t,De.twin.value=!!Gs(),De.open.value=!0,Jl(!0),Td()}function qt(){De.open.value=!1,De.startTab.value=void 0,Jl(!1)}function Ed(){let t=Ae(null),[n,a]=_(()=>ql()),[s,i]=_(()=>innerWidth>Ys);Z(()=>{let d=()=>i(innerWidth>Ys);return addEventListener("resize",d),()=>removeEventListener("resize",d)},[]);let o=s?Qs(n,innerWidth,innerHeight):null,r=o?{left:`${o.x}px`,top:`${o.y}px`,width:`${o.w}px`,height:`${o.h}px`,transform:"none"}:void 0,l=d=>f=>{if(f.button!==0||!s||d==="move"&&f.target?.closest?.("button,select,input,textarea,a,label,summary"))return;let p=t.current;if(!p)return;let g=p.getBoundingClientRect(),v={x:f.clientX,y:f.clientY,g:{x:g.left,y:g.top,w:g.width,h:g.height}},k=f.currentTarget;try{k.setPointerCapture(f.pointerId)}catch{}let w=null,D=y=>{let x={...v.g},A=y.clientX-v.x,T=y.clientY-v.y;d==="move"?(x.x+=A,x.y+=T):(d!=="b"&&(x.w=Math.min(x.w+A,innerWidth-x.x)),d!=="r"&&(x.h=Math.min(x.h+T,innerHeight-x.y))),w=Qs(x,innerWidth,innerHeight),w&&a(w)},S=()=>{k.removeEventListener("pointermove",D),k.removeEventListener("pointerup",S),k.removeEventListener("pointercancel",S),w&&Bl(w)};k.addEventListener("pointermove",D),k.addEventListener("pointerup",S),k.addEventListener("pointercancel",S),d==="move"&&f.preventDefault()};Z(()=>{let d=t.current?.querySelector(".mm-top");if(!d)return;let f=l("move");return d.addEventListener("pointerdown",f),()=>d.removeEventListener("pointerdown",f)});let m=De.chatId.value,c=De.rooms.value,u={rooms:c,onRoom:d=>{De.startTab.value=void 0,De.chatId.value=d,Nl(d)},theme:De.theme.value,onTheme:()=>{De.theme.value=De.theme.value==="dark"?"light":"dark",Ol(De.theme.value)},version:"0.39.10-lite.4",twin:De.twin.value};return e(z,{children:[e("div",{id:"backdrop",onClick:qt}),e("section",{id:"panel",ref:t,role:"dialog","aria-label":"\uAE30\uC5B5 \uC11C\uC7AC","aria-modal":"true",style:r,"data-placed":o?"true":void 0,children:[m?e(Vs,{chatId:m,roomName:c.find(d=>d.id===m)?.name,startTab:De.startTab.value,onClose:qt,host:u},m):e("div",{class:"mm-none",children:[e("p",{children:"\uAE30\uC5B5\uC744 \uBCFC \uCC44\uD305\uBC29\uC774 \uC5C6\uC5B4\uC694. \uB9C8\uB9AC\uB098\uB77C\uC5D0\uC11C \uCC44\uD305\uBC29\uC744 \uC5F0 \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694."}),e("button",{class:"btn",onClick:qt,children:"\uB2EB\uAE30"})]}),o&&e(z,{children:[e("div",{class:"resize-edge resize-r","aria-hidden":"true",onPointerDown:l("r")}),e("div",{class:"resize-edge resize-b","aria-hidden":"true",onPointerDown:l("b")}),e("div",{class:"resize-grip",title:"\uB04C\uC5B4\uC11C \uD06C\uAE30 \uBC14\uAFB8\uAE30","aria-hidden":"true",onPointerDown:l("rb")})]})]})]})}function Ad({root:t}){let[n,a]=_(null);if(Z(()=>{let o=0,r=()=>{clearTimeout(o),o=window.setTimeout(()=>{if(De.open.value||De.pick.value)return a(null);let m=window.getSelection?.();if(m?.anchorNode&&t.host.contains(m.anchorNode))return a(null);let c=zl();if(!c)return a(null);let u=c.rect,d=u.top-52>=8?u.top-52:u.bottom+8;a({picked:c.picked,x:Math.max(8,Math.min(innerWidth-260,u.right-240)),y:Math.max(8,Math.min(innerHeight-60,d))})},120)},l=()=>a(null);return document.addEventListener("selectionchange",r),addEventListener("scroll",l,!0),()=>{document.removeEventListener("selectionchange",r),removeEventListener("scroll",l,!0),clearTimeout(o)}},[]),!n||De.open.value)return null;let s=o=>o.preventDefault(),i=()=>{let o=n.picked;if(a(null),Ta()!==o.chatId)return oe("\uCC44\uD305\uBC29\uC774 \uBC14\uB00C\uC5C8\uC5B4\uC694. \uB2E4\uC2DC \uACE8\uB77C \uC8FC\uC138\uC694.","error");De.pick.value=o};return e("div",{class:"mm-pick",style:{left:`${n.x}px`,top:`${n.y}px`},onMouseDown:s,onTouchStart:s,children:e("button",{class:"btn small primary",onClick:i,children:"\uAE30\uC5B5\uC73C\uB85C \uC815\uB9AC"})})}function Dd({root:t}){let n=De.theme.value;Z(()=>{t.host.setAttribute("data-theme",n),Bt?.setAttribute("data-theme",n)},[n]);let a=De.pick.value;return e(z,{children:[De.open.value&&e(Ed,{}),a&&e(El,{picked:a,onClose:()=>De.pick.value=null,onShow:s=>{De.pick.value=null,De.chatId.value=a.chatId,Ea(s)}}),e(Ad,{root:t}),e(Zo,{}),e(ei,{})]})}function Ld(){let t=document.createElement("div");t.id="memory-library-lite",t.setAttribute("style","position:fixed!important;inset:0!important;z-index:2147483646!important;pointer-events:none!important;display:block!important;");let n=t.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=`${Hl}
${Vl}
${Kl}
${Wl}
${Ul}`;let s=document.createElement("div");s.id="mm-root",n.append(a,s),(document.body||document.documentElement).append(t);let i=u=>{let d=u;d.type==="keydown"&&d.key==="Escape"&&!d.isComposing&&(d.preventDefault(),!ds(d)&&De.open.value&&qt()),u.stopPropagation()};for(let u of["keydown","keypress","keyup"])n.addEventListener(u,i);let o=u=>{u.key!=="Escape"||u.isComposing||u.defaultPrevented||ds(u)||De.open.value&&qt()};document.addEventListener("keydown",o);let r=jl(()=>De.open.value?qt():Ea());Bt=r.button;let l={open:()=>Ea(),close:qt,toggle:()=>De.open.value?qt():Ea(),isOpen:()=>De.open.value,launcher:r.button,edition:"lite",version:"0.39.10-lite.4"},m=()=>{let u=Gs();u&&u.style.display!=="none"&&(u.style.display="none"),Bt&&!Bt.isConnected&&(document.body||document.documentElement).append(Bt),u&&window.memoryModuleLibrary!==l&&(window.memoryModuleLibrary=l)};window.memoryModuleLibrary=l,m();let c=new MutationObserver(m);return c.observe(document.body||document.documentElement,{childList:!0}),qa(e(Dd,{root:n}),s),window.dispatchEvent(new CustomEvent("memory-module:ready",{detail:{launcher:r.button}})),()=>{c.disconnect(),document.removeEventListener("keydown",o),qa(null,s),r.dispose(),t.remove(),window.memoryModuleLibrary===l&&delete window.memoryModuleLibrary}}(()=>{window.memoryModuleLibrary?.dispose?.();let t=Ld();window.memoryModuleLibrary&&(window.memoryModuleLibrary.dispose=t);try{typeof marinara=="object"&&typeof marinara?.onCleanup=="function"&&marinara.onCleanup(t)}catch{}})();})();
