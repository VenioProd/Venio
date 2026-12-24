var Ax=Object.defineProperty;var He=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var _d=(n,e)=>{for(var t in e)Ax(n,t,{get:e[t],enumerable:!0})};function Ls(n,e){for(var t in e)n[t]=e[t];return n}function Rp(n){var e=n.parentNode;e&&e.removeChild(n)}function Cp(n,e,t){var i,s,r,a={};for(r in e)r=="key"?i=e[r]:r=="ref"?s=e[r]:a[r]=e[r];if(arguments.length>2&&(a.children=arguments.length>3?Sl.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(r in n.defaultProps)a[r]===void 0&&(a[r]=n.defaultProps[r]);return vl(n,a,i,s,null)}function vl(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:s??++Ap};return ht.vnode!=null&&ht.vnode(r),r}function Tl(n){return n.children}function _l(n,e){this.props=n,this.context=e}function zr(n,e){if(e==null)return n.__?zr(n.__,n.__.__k.indexOf(n)+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?zr(n):null}function $p(n){var e,t;if((n=n.__)!=null&&n.__c!=null){for(n.__e=n.__c.base=null,e=0;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null){n.__e=n.__c.base=t.__e;break}return $p(n)}}function fp(n){(!n.__d&&(n.__d=!0)&&Ya.push(n)&&!bl.__r++||hp!==ht.debounceRendering)&&((hp=ht.debounceRendering)||wp)(bl)}function bl(){for(var n;bl.__r=Ya.length;)n=Ya.sort(function(e,t){return e.__v.__b-t.__v.__b}),Ya=[],n.some(function(e){var t,i,s,r,a,l;e.__d&&(a=(r=(t=e).__v).__e,(l=t.__P)&&(i=[],(s=Ls({},r)).__v=r.__v+1,Md(l,r,s,t.__n,l.ownerSVGElement!==void 0,r.__h!=null?[a]:null,i,a??zr(r),r.__h),Lp(i,r),r.__e!=a&&$p(r)))})}function Ip(n,e,t,i,s,r,a,l,c,o){var u,f,d,h,p,g,v,m=i&&i.__k||Ep,_=m.length;for(t.__k=[],u=0;u<e.length;u++)if((h=t.__k[u]=(h=e[u])==null||typeof h=="boolean"?null:typeof h=="string"||typeof h=="number"||typeof h=="bigint"?vl(null,h,null,null,h):Array.isArray(h)?vl(Tl,{children:h},null,null,null):h.__b>0?vl(h.type,h.props,h.key,null,h.__v):h)!=null){if(h.__=t,h.__b=t.__b+1,(d=m[u])===null||d&&h.key==d.key&&h.type===d.type)m[u]=void 0;else for(f=0;f<_;f++){if((d=m[f])&&h.key==d.key&&h.type===d.type){m[f]=void 0;break}d=null}Md(n,h,d=d||yl,s,r,a,l,c,o),p=h.__e,(f=h.ref)&&d.ref!=f&&(v||(v=[]),d.ref&&v.push(d.ref,null,h),v.push(f,h.__c||p,h)),p!=null?(g==null&&(g=p),typeof h.type=="function"&&h.__k!=null&&h.__k===d.__k?h.__d=c=Pp(h,c,n):c=Dp(n,h,d,m,p,c),o||t.type!=="option"?typeof t.type=="function"&&(t.__d=c):n.value=""):c&&d.__e==c&&c.parentNode!=n&&(c=zr(d))}for(t.__e=g,u=_;u--;)m[u]!=null&&(typeof t.type=="function"&&m[u].__e!=null&&m[u].__e==t.__d&&(t.__d=zr(i,u+1)),Fp(m[u],m[u]));if(v)for(u=0;u<v.length;u++)Np(v[u],v[++u],v[++u])}function Pp(n,e,t){var i,s;for(i=0;i<n.__k.length;i++)(s=n.__k[i])&&(s.__=n,e=typeof s.type=="function"?Pp(s,e,t):Dp(t,s,s,n.__k,s.__e,e));return e}function Dp(n,e,t,i,s,r){var a,l,c;if(e.__d!==void 0)a=e.__d,e.__d=void 0;else if(t==null||s!=r||s.parentNode==null)e:if(r==null||r.parentNode!==n)n.appendChild(s),a=null;else{for(l=r,c=0;(l=l.nextSibling)&&c<i.length;c+=2)if(l==s)break e;n.insertBefore(s,r),a=r}return a!==void 0?a:s.nextSibling}function pp(n,e,t){e[0]==="-"?n.setProperty(e,t):n[e]=t==null?"":typeof t!="number"||Rx.test(e)?t:t+"px"}function gl(n,e,t,i,s){var r;e:if(e==="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||pp(n.style,e,"");if(t)for(e in t)i&&t[e]===i[e]||pp(n.style,e,t[e])}else if(e[0]==="o"&&e[1]==="n")r=e!==(e=e.replace(/Capture$/,"")),e=e.toLowerCase()in n?e.toLowerCase().slice(2):e.slice(2),n.l||(n.l={}),n.l[e+r]=t,t?i||n.addEventListener(e,r?gp:mp,r):n.removeEventListener(e,r?gp:mp,r);else if(e!=="dangerouslySetInnerHTML"){if(s)e=e.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(e!=="href"&&e!=="list"&&e!=="form"&&e!=="tabIndex"&&e!=="download"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t!=null&&(t!==!1||e[0]==="a"&&e[1]==="r")?n.setAttribute(e,t):n.removeAttribute(e))}}function mp(n){this.l[n.type+!1](ht.event?ht.event(n):n)}function gp(n){this.l[n.type+!0](ht.event?ht.event(n):n)}function Md(n,e,t,i,s,r,a,l,c){var o,u,f,d,h,p,g,v,m,_,M,b=e.type;if(e.constructor!==void 0)return null;t.__h!=null&&(c=t.__h,l=e.__e=t.__e,e.__h=null,r=[l]),(o=ht.__b)&&o(e);try{e:if(typeof b=="function"){if(v=e.props,m=(o=b.contextType)&&i[o.__c],_=o?m?m.props.value:o.__:i,t.__c?g=(u=e.__c=t.__c).__=u.__E:("prototype"in b&&b.prototype.render?e.__c=u=new b(v,_):(e.__c=u=new _l(v,_),u.constructor=b,u.render=$x),m&&m.sub(u),u.props=v,u.state||(u.state={}),u.context=_,u.__n=i,f=u.__d=!0,u.__h=[]),u.__s==null&&(u.__s=u.state),b.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Ls({},u.__s)),Ls(u.__s,b.getDerivedStateFromProps(v,u.__s))),d=u.props,h=u.state,f)b.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(b.getDerivedStateFromProps==null&&v!==d&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(v,_),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(v,u.__s,_)===!1||e.__v===t.__v){u.props=v,u.state=u.__s,e.__v!==t.__v&&(u.__d=!1),u.__v=e,e.__e=t.__e,e.__k=t.__k,e.__k.forEach(function(A){A&&(A.__=e)}),u.__h.length&&a.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(v,u.__s,_),u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(d,h,p)})}u.context=_,u.props=v,u.state=u.__s,(o=ht.__r)&&o(e),u.__d=!1,u.__v=e,u.__P=n,o=u.render(u.props,u.state,u.context),u.state=u.__s,u.getChildContext!=null&&(i=Ls(Ls({},i),u.getChildContext())),f||u.getSnapshotBeforeUpdate==null||(p=u.getSnapshotBeforeUpdate(d,h)),M=o!=null&&o.type===Tl&&o.key==null?o.props.children:o,Ip(n,Array.isArray(M)?M:[M],e,t,i,s,r,a,l,c),u.base=e.__e,e.__h=null,u.__h.length&&a.push(u),g&&(u.__E=u.__=null),u.__e=!1}else r==null&&e.__v===t.__v?(e.__k=t.__k,e.__e=t.__e):e.__e=Cx(t.__e,e,t,i,s,r,a,c);(o=ht.diffed)&&o(e)}catch(A){e.__v=null,(c||r!=null)&&(e.__e=l,e.__h=!!c,r[r.indexOf(l)]=null),ht.__e(A,e,t)}}function Lp(n,e){ht.__c&&ht.__c(e,n),n.some(function(t){try{n=t.__h,t.__h=[],n.some(function(i){i.call(t)})}catch(i){ht.__e(i,t.__v)}})}function Cx(n,e,t,i,s,r,a,l){var c,o,u,f=t.props,d=e.props,h=e.type,p=0;if(h==="svg"&&(s=!0),r!=null){for(;p<r.length;p++)if((c=r[p])&&(c===n||(h?c.localName==h:c.nodeType==3))){n=c,r[p]=null;break}}if(n==null){if(h===null)return document.createTextNode(d);n=s?document.createElementNS("http://www.w3.org/2000/svg",h):document.createElement(h,d.is&&d),r=null,l=!1}if(h===null)f===d||l&&n.data===d||(n.data=d);else{if(r=r&&Sl.call(n.childNodes),o=(f=t.props||yl).dangerouslySetInnerHTML,u=d.dangerouslySetInnerHTML,!l){if(r!=null)for(f={},p=0;p<n.attributes.length;p++)f[n.attributes[p].name]=n.attributes[p].value;(u||o)&&(u&&(o&&u.__html==o.__html||u.__html===n.innerHTML)||(n.innerHTML=u&&u.__html||""))}if((function(g,v,m,_,M){var b;for(b in m)b==="children"||b==="key"||b in v||gl(g,b,null,m[b],_);for(b in v)M&&typeof v[b]!="function"||b==="children"||b==="key"||b==="value"||b==="checked"||m[b]===v[b]||gl(g,b,v[b],m[b],_)})(n,d,f,s,l),u)e.__k=[];else if(p=e.props.children,Ip(n,Array.isArray(p)?p:[p],e,t,i,s&&h!=="foreignObject",r,a,r?r[0]:t.__k&&zr(t,0),l),r!=null)for(p=r.length;p--;)r[p]!=null&&Rp(r[p]);l||("value"in d&&(p=d.value)!==void 0&&(p!==n.value||h==="progress"&&!p)&&gl(n,"value",p,f.value,!1),"checked"in d&&(p=d.checked)!==void 0&&p!==n.checked&&gl(n,"checked",p,f.checked,!1))}return n}function Np(n,e,t){try{typeof n=="function"?n(e):n.current=e}catch(i){ht.__e(i,t)}}function Fp(n,e,t){var i,s;if(ht.unmount&&ht.unmount(n),(i=n.ref)&&(i.current&&i.current!==n.__e||Np(i,null,e)),(i=n.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(r){ht.__e(r,e)}i.base=i.__P=null}if(i=n.__k)for(s=0;s<i.length;s++)i[s]&&Fp(i[s],e,typeof n.type!="function");t||n.__e==null||Rp(n.__e),n.__e=n.__d=void 0}function $x(n,e,t){return this.constructor(n,t)}function Sd(n,e,t){var i,s,r;ht.__&&ht.__(n,e),s=(i=typeof t=="function")?null:t&&t.__k||e.__k,r=[],Md(e,n=(!i&&t||e).__k=Cp(Tl,null,[n]),s||yl,yl,e.ownerSVGElement!==void 0,!i&&t?[t]:s?null:e.firstChild?Sl.call(e.childNodes):null,r,!i&&t?t:s?s.__e:e.firstChild,i),Lp(r,n)}function Al(n,e){ht.__h&&ht.__h(ui,n,Ml||e),Ml=0;var t=ui.__H||(ui.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function V(n){return Ml=1,Ix(Up,n)}function Ix(n,e,t){var i=Al(Ja++,2);return i.t=n,i.__c||(i.__=[t?t(e):Up(void 0,e),function(s){var r=i.t(i.__[0],s);i.__[0]!==r&&(i.__=[r,i.__[1]],i.__c.setState({}))}],i.__c=ui),i.__}function vt(n,e){var t=Al(Ja++,3);!ht.__s&&Td(t.__H,e)&&(t.__=n,t.__H=e,ui.__H.__h.push(t))}function wl(n,e){var t=Al(Ja++,4);!ht.__s&&Td(t.__H,e)&&(t.__=n,t.__H=e,ui.__h.push(t))}function en(n){return Ml=5,Px(function(){return{current:n}},[])}function Px(n,e){var t=Al(Ja++,7);return Td(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function Dx(){yd.forEach(function(n){if(n.__P)try{n.__H.__h.forEach(xl),n.__H.__h.forEach(bd),n.__H.__h=[]}catch(e){n.__H.__h=[],ht.__e(e,n.__v)}}),yd=[]}function xl(n){var e=ui;typeof n.__c=="function"&&n.__c(),ui=e}function bd(n){var e=ui;n.__c=n.__(),ui=e}function Td(n,e){return!n||n.length!==e.length||e.some(function(t,i){return t!==n[i]})}function Up(n,e){return typeof e=="function"?e(n):e}var Sl,ht,Ap,Ya,wp,hp,Ex,yl,Ep,Rx,Ja,ui,vp,Ml,yd,_p,xp,yp,bp,Mp,Sp,kp,Tp,x,Op=He(()=>{yl={},Ep=[],Rx=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;Sl=Ep.slice,ht={__e:function(n,e){for(var t,i,s;e=e.__;)if((t=e.__c)&&!t.__)try{if((i=t.constructor)&&i.getDerivedStateFromError!=null&&(t.setState(i.getDerivedStateFromError(n)),s=t.__d),t.componentDidCatch!=null&&(t.componentDidCatch(n),s=t.__d),s)return t.__E=t}catch(r){n=r}throw n}},Ap=0,_l.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=Ls({},this.state),typeof n=="function"&&(n=n(Ls({},t),this.props)),n&&Ls(t,n),n!=null&&this.__v&&(e&&this.__h.push(e),fp(this))},_l.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),fp(this))},_l.prototype.render=Tl,Ya=[],wp=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,bl.__r=0,Ex=0;Ml=0,yd=[],_p=ht.__b,xp=ht.__r,yp=ht.diffed,bp=ht.__c,Mp=ht.unmount;ht.__b=function(n){ui=null,_p&&_p(n)},ht.__r=function(n){xp&&xp(n),Ja=0;var e=(ui=n.__c).__H;e&&(e.__h.forEach(xl),e.__h.forEach(bd),e.__h=[])},ht.diffed=function(n){yp&&yp(n);var e=n.__c;e&&e.__H&&e.__H.__h.length&&(yd.push(e)!==1&&vp===ht.requestAnimationFrame||((vp=ht.requestAnimationFrame)||function(t){var i,s=function(){clearTimeout(r),Sp&&cancelAnimationFrame(i),setTimeout(t)},r=setTimeout(s,100);Sp&&(i=requestAnimationFrame(s))})(Dx)),ui=void 0},ht.__c=function(n,e){e.some(function(t){try{t.__h.forEach(xl),t.__h=t.__h.filter(function(i){return!i.__||bd(i)})}catch(i){e.some(function(s){s.__h&&(s.__h=[])}),e=[],ht.__e(i,t.__v)}}),bp&&bp(n,e)},ht.unmount=function(n){Mp&&Mp(n);var e=n.__c;if(e&&e.__H)try{e.__H.__.forEach(xl)}catch(t){ht.__e(t,e.__v)}};Sp=typeof requestAnimationFrame=="function";kp=function(n,e,t,i){var s;e[0]=0;for(var r=1;r<e.length;r++){var a=e[r++],l=e[r]?(e[0]|=a?1:2,t[e[r++]]):e[++r];a===3?i[0]=l:a===4?i[1]=Object.assign(i[1]||{},l):a===5?(i[1]=i[1]||{})[e[++r]]=l:a===6?i[1][e[++r]]+=l+"":a?(s=n.apply(l,kp(n,l,t,["",null])),i.push(s),l[0]?e[0]|=2:(e[r-2]=0,e[r]=s)):i.push(l)}return i},Tp=new Map,x=function(n){var e=Tp.get(this);return e||(e=new Map,Tp.set(this,e)),(e=kp(this,e.get(n)||(e.set(n,e=(function(t){for(var i,s,r=1,a="",l="",c=[0],o=function(d){r===1&&(d||(a=a.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,d,a):r===3&&(d||a)?(c.push(3,d,a),r=2):r===2&&a==="..."&&d?c.push(4,d,0):r===2&&a&&!d?c.push(5,0,!0,a):r>=5&&((a||!d&&r===5)&&(c.push(r,0,a,s),r=6),d&&(c.push(r,d,0,s),r=6)),a=""},u=0;u<t.length;u++){u&&(r===1&&o(),o(u));for(var f=0;f<t[u].length;f++)i=t[u][f],r===1?i==="<"?(o(),c=[c],r=3):a+=i:r===4?a==="--"&&i===">"?(r=1,a=""):a=i+a[0]:l?i===l?l="":a+=i:i==='"'||i==="'"?l=i:i===">"?(o(),r=1):r&&(i==="="?(r=5,s=a,a=""):i==="/"&&(r<5||t[u][f+1]===">")?(o(),r===3&&(c=c[0]),r=c,(c=c[0]).push(2,0,r),r=0):i===" "||i==="	"||i===`
`||i==="\r"?(o(),r=2):a+=i),r===3&&a==="!--"&&(r=4,c=c[0])}return o(),c})(n)),e),arguments,[])).length>1?e:e[0]}.bind(Cp)});var Lx,Hp,ie,Yt,xe,El,Bp,Ad,hn,J,zp,Ee,Vp,bn,_t,Gp,Nx,Fx,Rl,qe,Ux,oi,Be,Tt,Ot,di,Ke,Pt,Fn,xt,Wp,ft=He(()=>{Lx=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),Hp=new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1}),ie=n=>Lx.format(n/100),Yt=n=>Hp.format(n),xe=n=>Math.abs(n)>=1e3?`${Hp.format(n/1e3)} kg`:`${Math.round(n)} g`,El=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Bp=new Map,Ad=n=>{let e=Bp.get(n);return e===void 0&&Bp.set(n,e=new Date(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10),12).getTime()),e},hn=n=>new Date(Ad(n)),J=()=>El(new Date),zp=new Map,Ee=(n,e)=>{let t=n+e,i=zp.get(t);if(i===void 0){let s=hn(n);s.setDate(s.getDate()+e),zp.set(t,i=El(s))}return i},Vp=new Map,bn=n=>{let e=Vp.get(n);return e===void 0&&Vp.set(n,e=hn(n).getDay()),e},_t=(n,e)=>Math.round((Ad(n)-Ad(e))/864e5),Gp=new Intl.DateTimeFormat("fr-FR",{weekday:"long",day:"numeric",month:"long"}),Nx=new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"short"}),Fx=new Intl.DateTimeFormat("fr-FR",{weekday:"short",day:"numeric",month:"short"}),Rl=n=>n.replace(/(^|\s)1(?=\s\p{L})/u,"$11er"),qe=n=>Rl(Gp.format(hn(n))),Ux=new Intl.DateTimeFormat("fr-FR",{month:"long",year:"numeric"}),oi=n=>Ux.format(hn(n)),Be=n=>Rl(Nx.format(hn(n))),Tt=n=>Rl(Fx.format(hn(n))),Ot=n=>{let e=_t(n,J());return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":Tt(n)},di=n=>{let e=_t(n,J());return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":`le ${Rl(Gp.format(hn(n)))}`},Ke=n=>n.charAt(0).toUpperCase()+n.slice(1),Pt=n=>`${String(Math.floor(n/60)).padStart(2,"0")}:${String(Math.round(n%60)).padStart(2,"0")}`,Fn=n=>`${String(Math.floor(n/60)).padStart(2,"0")}:${String(Math.floor(n%60)).padStart(2,"0")}`,xt=(n,e,t=e+"s")=>`${n} ${n>1?t:e}`,Wp=n=>n.split(/[\s&’'-]+/).filter(Boolean).slice(0,2).map(e=>e[0].toUpperCase()).join("")});var qp,$l,Xp,kx,Si,jp,Yp,Ns,Ox,wd,Vr,Cl,Ed,Fs,Us,Bx,Xi,Jp,Zp,Kp,Qp,hr,Li,Za,Rn=He(()=>{qp=(n,e,t)=>n+(e-n)*t,$l=(n,e)=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++){let[i,s]=n[t];if(e<=i){let[r,a]=n[t-1];return qp(a,s,(e-r)/(i-r))}}return n[n.length-1][1]},Xp=[[0,20],[.08,130],[.2,152],[.38,170],[.56,196],[.66,205],[.8,216],[.9,224],[1,232]],kx=[[0,0],[.08,90],[.2,240],[.38,360],[.56,490],[.66,560],[.8,650],[.9,710],[1,790]],Si=n=>$l(Xp,n),jp=n=>$l(kx,n),Yp=n=>$l(Xp.map(([e,t])=>[t,e]),n),Ns=.56,Ox=[[.06,"Café vert"],[.28,"Séchage"],[.44,"Jaunissement"],[.55,"Brunissement"],[.62,"Premier craquement"],[.7,"Torréfaction claire"],[.78,"Torréfaction moyenne"],[.88,"Torréfaction soutenue"],[.93,"Second craquement"],[2,"Très foncée"]],wd=n=>Ox.find(([e])=>n<e)[1],Vr=[[0,"#8e9a68"],[.2,"#a8a060"],[.38,"#b8954e"],[.5,"#94622f"],[.58,"#754220"],[.68,"#552d17"],[.8,"#3c1e10"],[.9,"#2a140b"],[1,"#1b0d08"]],Cl=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Ed=n=>{let e=Vr;if(n<=0)return Cl(e[0][1]);for(let t=1;t<e.length;t++)if(n<=e[t][0]){let i=Cl(e[t-1][1]),s=Cl(e[t][1]),r=(n-e[t-1][0])/(e[t][0]-e[t-1][0]);return i.map((a,l)=>Math.round(qp(a,s[l],r)))}return Cl(e[e.length-1][1])},Fs=(n,e=1)=>`rgb(${Ed(n).map(t=>Math.min(255,Math.round(t*e))).join(",")})`,Us=["Acidité","Fruité","Caramel","Chocolat","Corps","Amertume"],Bx=[[0,.12,.06,.02,.02,.06,.1],[.3,.4,.2,.06,.04,.12,.1],[.5,.92,.72,.3,.12,.3,.14],[.6,.86,.95,.56,.3,.46,.22],[.68,.62,.72,.92,.56,.62,.34],[.77,.4,.44,.82,.86,.8,.5],[.88,.22,.22,.52,.82,.94,.76],[1,.08,.08,.22,.5,.72,.98]],Xi=n=>Us.map((e,t)=>$l(Bx.map(i=>[i[0],i[t+1]]),n)),Jp=200,Zp=()=>({s:0,t:22,tp:Jp,et:232,fcAt:null,turn:null}),Kp=(n,e,t=1)=>{let i={...n};i.s=n.s+t,i.et=n.et+(168+e*1.32-n.et)/22*t;let s=.0029+.006*Math.max(0,(120-n.t)/100);return i.t=n.t+s*(i.et-n.t)*t*(n.t>196&&n.t<205?.85:1),i.tp=n.tp+(i.t-n.tp)/30*t,n.turn===null&&i.s>30&&i.tp>n.tp&&(i.turn={s:n.s,tp:n.tp}),n.fcAt===null&&i.turn!==null&&i.tp>=196&&(i.fcAt=i.s),i},Qp=(n,e)=>{let t=n[0][1];for(let[i,s]of n)e>=i&&(t=s);return t},hr=(n,e)=>{let t=22,i=Jp,s=232,r=0,a=null,l=!1,c=[[0,i,s]],o=0;for(;r<1100;){for(;o+1<n.length&&r>=n[o+1][0];)o++;let u=.0029+.006*Math.max(0,(120-t)/100),f=i,d=t>196&&t<205?.85:1;if(r+=1,s+=(168+n[o][1]*1.32-s)/22,t+=u*(s-t)*d,i+=(t-i)/30,!l&&r>30&&i>f&&(l=!0),a===null&&l&&i>=196&&(a=r),r%5===0&&c.push([r,+i.toFixed(1),+s.toFixed(1)]),l&&i>=e)break}return c[c.length-1][0]!==r&&c.push([r,+i.toFixed(1),+s.toFixed(1)]),{curve:c,fcAt:a,duration:r,dropTemp:e}},Li=(n,e)=>+Math.min(20,Math.max(9,11.6+(n-196)*.19+Math.max(0,e-90)/150)).toFixed(1),Za=n=>n.map(([e,t],i)=>{let s=i;for(;s>0&&e-n[s][0]<30;)s--;return e-n[s][0]>0?(t-n[s][1])/(e-n[s][0])*60:0})});var zx,Vx,Hx,kn,Hr,Rd,em,Gr,ni,Ka=He(()=>{ft();zx=n=>{let e=n%19,t=Math.floor(n/100),i=n%100,s=Math.floor(t/4),r=t%4,a=Math.floor((8*t+13)/25),l=(19*e+t-s-a+15)%30,c=Math.floor(i/4),o=i%4,u=(32+2*r+2*c-l-o)%7,f=Math.floor((e+11*l+22*u)/451),d=l+u-7*f+114;return El(new Date(n,Math.floor(d/31)-1,d%31+1,12))},Vx={},Hx=n=>Vx[n]||=(()=>{let e=zx(n);return{[`${n}-01-01`]:"Jour de l’an",[Ee(e,1)]:"Lundi de Pâques",[`${n}-05-01`]:"Fête du travail",[`${n}-05-08`]:"Victoire 1945",[Ee(e,39)]:"Ascension",[Ee(e,50)]:"Lundi de Pentecôte",[`${n}-07-14`]:"Fête nationale",[`${n}-08-15`]:"Assomption",[`${n}-11-01`]:"Toussaint",[`${n}-11-11`]:"Armistice",[`${n}-12-25`]:"Noël"}})(),kn=n=>Hx(+n.slice(0,4))[n]||null,Hr=[1,3,5],Rd=[2,4,6],em=(n,e)=>{let t=n;for(;!e.includes(bn(t))||kn(t);)t=Ee(t,1);return t},Gr=n=>em(n,Hr),ni=n=>em(n,Rd)});var tm,Cd,fr,qn,Cn,ii=He(()=>{tm=[{id:"guji",name:"Guji, Éthiopie",short:"Guji",country:"Éthiopie",region:"Guji, station de Shakiso",farm:"Station de lavage de Shakiso",producer:"Tesfaye Alemu et 214 petits producteurs",altitude:2050,variety:"Heirloom locales",process:"Nature",processNote:"Cerises séchées entières 18 jours sur lits surélevés.",harvest:"novembre à janvier",roast:.6,price250:1180,pro:3400,status:"carte",notes:"fraise mûre, jasmin, miel",tags:["fraise","jasmin","miel"],methods:["v60","aeropress","froid"],blurb:"Des cerises séchées entières, au soleil. Très parfumé, à boire filtre.",story:"Shakiso se trouve au bout d’une piste rouge, à cinq heures d’Addis en bus puis deux en moto. Les familles apportent leurs cerises le soir même de la cueillette ; Tesfaye les retourne à la main toutes les heures les premiers jours, pour que rien ne fermente de travers.",cup:"La fraise arrive tout de suite, puis le jasmin quand la tasse tiédit. Laissez-la refroidir cinq minutes : c’est là qu’elle est la meilleure."},{id:"nyeri",name:"Nyeri, Kenya",short:"Nyeri",country:"Kenya",region:"Nyeri, pentes du mont Kenya",farm:"Coopérative de Kiandu",producer:"Grace Wanjiru, présidente de la coopérative",altitude:1800,variety:"SL28 et SL34",process:"Lavé",processNote:"Double fermentation puis trempage d’une nuit, séchage lent sur claies.",harvest:"octobre à décembre",roast:.58,price250:1290,pro:3700,status:"carte",notes:"cassis, pamplemousse, sucre roux",tags:["cassis","agrume","sucre roux"],methods:["v60","aeropress"],blurb:"Vif et juteux. Le plus clair de la maison.",story:"Kiandu lave son café à l’eau de la rivière qui descend de la montagne, puis la laisse décanter avant de la rendre. Grace Wanjiru tient les comptes de la coopérative depuis neuf ans et publie ce que touche chaque membre.",cup:"Une acidité franche, de groseille et de cassis. Il n’aime pas l’eau bouillante : restez à 92 °C."},{id:"huila",name:"Huila, Colombie",short:"Huila",country:"Colombie",region:"Sud du Huila, San Agustín",farm:"Finca El Mirador",producer:"Famille Ordóñez",altitude:1700,variety:"Caturra et Colombia",process:"Lavé",processNote:"Fermentation de 20 heures en cuve, séchage sous serre.",harvest:"avril à juin",roast:.67,price250:980,pro:2800,status:"carte",notes:"caramel, prune, noisette",tags:["caramel","prune","noisette"],methods:["v60","piston","aeropress"],blurb:"Rond et sucré. Le café de tous les matins.",story:"Quatre hectares en pente raide, repris par Yamile Ordóñez à la mort de son père. Elle replante un quart de la parcelle tous les trois ans, ce qui lui évite les années blanches.",cup:"Sucré sans être lourd, avec une prune cuite très nette en filtre. Il supporte tout, même un matin pressé."},{id:"cerrado",name:"Cerrado, Brésil",short:"Cerrado",country:"Brésil",region:"Cerrado Mineiro, Patrocínio",farm:"Fazenda Alta Vista",producer:"Marcelo et Ana Ribeiro",altitude:1100,variety:"Mundo Novo",process:"Pulpé nature",processNote:"Peau retirée, mucilage conservé, séchage sur patio.",harvest:"juin à août",roast:.74,price250:840,pro:2200,status:"carte",notes:"chocolat au lait, praline, peu d’acidité",tags:["chocolat au lait","praline","noisette"],methods:["piston","moka","espresso"],blurb:"Doux et épais, parfait en piston ou au lait.",story:"Alta Vista récolte à la machine sur un plateau où la saison sèche est nette, ce qui permet de cueillir des cerises toutes mûres en même temps. Les Ribeiro nous envoient chaque année trois échantillons avant de choisir ensemble le lot.",cup:"Chocolat au lait et praline, presque pas d’acidité. C’est celui que nous servons à ceux qui disent ne pas aimer le café noir."},{id:"chiapas",name:"Chiapas décaféiné, Mexique",short:"Déca Chiapas",country:"Mexique",region:"Sierra Madre de Chiapas",farm:"Union de producteurs de Jaltenango",producer:"38 familles",altitude:1400,variety:"Typica et Bourbon",process:"Décaféiné à l’eau",processNote:"Caféine retirée à l’eau et au charbon actif, sans solvant.",harvest:"janvier à mars",roast:.7,price250:1040,pro:3e3,status:"carte",notes:"cacao, amande, pomme cuite",tags:["cacao","amande","pomme"],methods:["piston","moka","v60"],blurb:"Décaféiné sans solvant. On ne le devine pas.",story:"Jaltenango vend une partie de sa récolte directement à l’atelier de décaféination de Veracruz, à une nuit de camion. Le grain y perd sa caféine en huit heures de bain et garde ses huiles.",cup:"Cacao et amande, avec une pomme cuite en finale. En aveugle, personne à la boutique ne l’a jamais reconnu comme un déca."},{id:"marsac",name:"Mélange Marsac",short:"Mélange Marsac",country:"Brésil et Colombie",region:"Assemblage maison",farm:"Alta Vista et El Mirador",producer:"Assemblé à la brûlerie : 60 % Brésil, 40 % Colombie",altitude:1300,variety:"Mundo Novo, Caturra",process:"Espresso",processNote:"Les deux cafés sont torréfiés séparément puis assemblés.",harvest:"toute l’année",roast:.82,price250:920,pro:2400,status:"carte",notes:"chocolat noir, noix grillée, longue finale",tags:["chocolat noir","noix","caramel"],methods:["espresso","moka"],blurb:"Notre espresso, pensé pour tenir avec du lait.",story:"La recette n’a changé que deux fois depuis l’ouverture. Nadia Marsac torréfie le Brésil un peu plus loin que le Colombien, puis les assemble le lendemain, quand ils ont fini de dégazer.",cup:"Crème dense, chocolat noir et noix grillée. Au lait, il reste lisible jusqu’à un grand cappuccino."},{id:"kayanza",name:"Kayanza, Burundi",short:"Kayanza",country:"Burundi",region:"Province de Kayanza",farm:"Station de Gackowe",producer:"Jeanne Niyonzima et 600 caféiculteurs",altitude:1950,variety:"Bourbon rouge",process:"Lavé",processNote:"Trempage long à l’eau de source.",harvest:"mars à juin",roast:.6,price250:1220,pro:3500,status:"saison",notes:"thé noir, orange, cannelle",tags:["thé","agrume","cannelle"],methods:["v60","froid"],blurb:"Café de saison : droit, épicé, très désaltérant froid.",story:"Gackowe paie un second versement à ses caféiculteurs après la vente, selon la qualité livrée. Le nôtre a été de retour chaque année depuis trois saisons.",cup:"Thé noir et écorce d’orange, une pointe de cannelle. Superbe en infusion à froid."},{id:"copan",name:"Copán, Honduras",short:"Copán",country:"Honduras",region:"Copán, Santa Rita",farm:"Finca La Ceiba",producer:"Osman Cruz",altitude:1450,variety:"Pacas",process:"Miel",processNote:"Une partie du fruit reste sur le grain pendant le séchage.",harvest:"décembre à février",roast:.66,price250:990,pro:2850,status:"archive",notes:"miel, pomme, chocolat au lait",tags:["miel","pomme","chocolat au lait"],methods:["piston","v60"],blurb:"Lot du printemps dernier, épuisé.",story:"Osman Cruz faisait son premier « miel » ; nous avons pris les douze sacs.",cup:"Rond, mielleux, facile."},{id:"sidama",name:"Sidama, Éthiopie",short:"Sidama",country:"Éthiopie",region:"Sidama, Bensa",farm:"Station de Bensa",producer:"Collectif de Bensa",altitude:2100,variety:"Heirloom locales",process:"Lavé",processNote:"Fermentation de 36 heures, séchage sur lits.",harvest:"novembre à janvier",roast:.57,price250:1190,pro:3450,status:"archive",notes:"citron, jasmin, thé",tags:["agrume","jasmin","thé"],methods:["v60"],blurb:"Récolte précédente, épuisée.",story:"Le lot qui précédait le Guji sur notre carte.",cup:"Très floral, presque un thé."},{id:"tarrazu",name:"Tarrazú, Costa Rica",short:"Tarrazú",country:"Costa Rica",region:"Tarrazú, Santa María",farm:"Micro-moulin Don Eli",producer:"Carlos Montero",altitude:1900,variety:"Catuaí",process:"Miel noir",processNote:"Presque tout le fruit conservé, séchage lent à l’ombre.",harvest:"janvier à mars",roast:.64,price250:1350,pro:3900,status:"archive",notes:"cerise, sucre roux, cacao",tags:["cerise","sucre roux","cacao"],methods:["v60","aeropress"],blurb:"Petit lot d’été, épuisé.",story:"Quatre sacs seulement, réservés d’une année sur l’autre.",cup:"Gourmand, presque confit."}],Cd=[["Fruité",["fraise","cassis","prune","cerise","pomme","agrume"]],["Floral",["jasmin","thé"]],["Sucré",["miel","sucre roux","caramel","praline"]],["Chocolat",["cacao","chocolat au lait","chocolat noir"]],["Fruits secs",["noisette","amande","noix"]],["Épices",["cannelle"]]],fr=["Arôme","Saveur","Acidité","Corps","Finale","Équilibre"],qn=[{id:"v60",name:"Filtre à la main",tool:"Cône et filtre papier",ratio:16,dose:15,temp:93,grind:"Filtre, comme du sucre cristal",click:6,steps:[{s:30,t:"Rincez le filtre, versez le café, creusez un puits.",w:0},{s:45,t:"Versez de quoi mouiller tout le café et laissez gonfler.",w:.15},{s:45,t:"Versez en spirale, sans toucher le papier.",w:.5},{s:45,t:"Complétez par le centre.",w:.35},{s:45,t:"Laissez couler. Remuez la carafe avant de servir.",w:0}]},{id:"piston",name:"Piston",tool:"Cafetière à piston",ratio:15,dose:18,temp:94,grind:"Grosse, comme du gros sel",click:9,steps:[{s:20,t:"Ébouillantez la cafetière, versez le café.",w:0},{s:30,t:"Versez toute l’eau d’un geste.",w:1},{s:210,t:"Couvrez sans enfoncer. Patientez.",w:0},{s:30,t:"Cassez la croûte à la cuillère, écumez.",w:0},{s:20,t:"Enfoncez doucement et servez tout.",w:0}]},{id:"aeropress",name:"AeroPress",tool:"Seringue et microfiltre",ratio:13,dose:16,temp:88,grind:"Moyenne fine",click:4,steps:[{s:15,t:"Filtre rincé, café dans la chambre.",w:0},{s:15,t:"Versez l’eau jusqu’au repère.",w:1},{s:60,t:"Remuez trois tours, posez le piston.",w:0},{s:30,t:"Pressez lentement jusqu’au souffle.",w:0}]},{id:"moka",name:"Moka",tool:"Cafetière italienne",ratio:9,dose:16,temp:100,grind:"Fine, un peu plus grosse qu’un espresso",click:3,steps:[{s:30,t:"Eau chaude dans la base, jusqu’à la soupape.",w:1},{s:30,t:"Panier rempli à ras, sans tasser.",w:0},{s:150,t:"Feu doux, couvercle ouvert.",w:0},{s:30,t:"Au premier glouglou, retirez et passez la base sous l’eau froide.",w:0}]},{id:"espresso",name:"Espresso",tool:"Machine à levier ou à pompe",ratio:2.2,dose:18,temp:93,grind:"Très fine",click:1,steps:[{s:20,t:"Dosez, répartissez, tassez bien à plat.",w:0},{s:8,t:"Pré-infusion : la première goutte se fait attendre.",w:.1},{s:22,t:"Laissez couler en filet régulier.",w:.9},{s:10,t:"Arrêtez au poids, pas au volume.",w:0}]},{id:"froid",name:"Infusion à froid",tool:"Carafe et patience",ratio:8,dose:60,temp:8,grind:"Très grosse",click:10,steps:[{s:30,t:"Café et eau froide dans la carafe.",w:1},{s:30,t:"Remuez pour tout mouiller.",w:0},{s:43200,t:"Douze heures au réfrigérateur.",w:0},{s:120,t:"Filtrez. Allongez à votre goût.",w:0}]}],Cn=[{id:"nadia",name:"Nadia Marsac",role:"Torréfactrice, fondatrice",days:[1,2,3,4,5],hours:"7 h à 17 h",phone:"01 99 00 42 81"},{id:"theo",name:"Théo Ribes",role:"Apprenti torréfacteur",days:[1,3,5],hours:"8 h à 16 h",phone:"01 99 00 42 84"},{id:"yanis",name:"Yanis Belkacem",role:"Préparation et tournées",days:[2,3,4,6],hours:"8 h à 16 h",phone:"01 99 00 42 82"},{id:"lou",name:"Lou Ferrand",role:"Boutique et abonnés",days:[2,3,4,5,6],hours:"9 h à 19 h",phone:"01 99 00 42 83"}]});var nm,im,sm,rm,am,om,lm,cm,um,dm,hm=He(()=>{nm=[{id:"lumen",name:"Café Lumen",contact:"Inès Faradji",role:"Gérante",email:"bonjour@cafelumen.example",address:"54 rue de la Roquette",zip:"75011",since:-640,activity:"Café de quartier, 40 couverts",delay:30,day:4,every:1,standing:[["marsac",4],["huila",2]],machine:"Machine deux groupes à eux, moulin prêté",hours:"Livrer avant 8 h 30, par la porte cochère."},{id:"sabine",name:"Le Comptoir Sabine",contact:"Sabine Le Goff",role:"Propriétaire",email:"sabine@comptoirsabine.example",address:"9 rue Lamarck",zip:"75018",since:-510,activity:"Bar à vins et brunch",delay:30,day:2,every:2,standing:[["cerrado",3],["chiapas",1]],machine:"Cafetières à piston, service à table",hours:"Fermé le lundi. Sonner à la réserve."},{id:"orvet",name:"Maison Orvet",contact:"Paul Orvet",role:"Gérant",email:"commandes@maisonorvet.example",address:"30 rue de Bretagne",zip:"75003",since:-470,activity:"Salon de thé et pâtisserie",delay:30,day:6,every:2,standing:[["guji",1],["huila",3]],machine:"Espresso un groupe, moulin prêté",hours:"Déposer au comptoir pâtisserie, faire signer."},{id:"halles",name:"Cantine des Halles Vertes",contact:"Aminata Sow",role:"Cheffe de cantine",email:"cuisine@hallesvertes.example",address:"15 rue Montorgueil",zip:"75002",since:-430,activity:"Cantine d’entreprise, 180 cafés par jour",delay:45,day:4,every:1,standing:[["marsac",6]],machine:"Deux machines à filtre grand volume",hours:"Entrée des marchandises, avant 10 h."},{id:"lauriers",name:"Hôtel des Lauriers",contact:"Marc Duvernet",role:"Économe",email:"economat@hoteldeslauriers.example",address:"22 rue de Trévise",zip:"75009",since:-400,activity:"Hôtel 28 chambres, petit-déjeuner",delay:45,day:2,every:1,standing:[["cerrado",4],["chiapas",1]],machine:"Une machine et un moulin prêtés",hours:"Réception, demander l’économat."},{id:"pepin",name:"Atelier Pépin",contact:"Rosa Ventura",role:"Responsable du lieu",email:"accueil@atelierpepin.example",address:"7 rue de Marseille",zip:"75010",since:-330,activity:"Espace de travail partagé",delay:30,day:6,every:2,standing:[["huila",2],["chiapas",1]],machine:"Machine à grain prêtée",hours:"Code de la porte dans la fiche du livreur."},{id:"ostrea",name:"Restaurant Ostréa",contact:"Hugo Lantier",role:"Chef propriétaire",email:"hugo@ostrea.example",address:"41 rue Faidherbe",zip:"75011",since:-295,activity:"Table de la mer, service du soir",delay:30,day:4,every:2,standing:[["nyeri",1],["marsac",2]],machine:"Espresso un groupe à eux",hours:"Après 15 h seulement."},{id:"ciel",name:"Librairie Ciel Ouvert",contact:"Manon Petit",role:"Libraire",email:"manon@cielouvert.example",address:"18 rue des Pyrénées",zip:"75020",since:-240,activity:"Librairie avec coin café",delay:30,day:6,every:3,standing:[["huila",2]],machine:"Cafetière à filtre",hours:"Laisser derrière la caisse."},{id:"vertige",name:"Salle Vertige",contact:"Sam Ortega",role:"Responsable du bar",email:"bar@vertige.example",address:"105 rue de Belleville",zip:"75019",since:-190,activity:"Salle d’escalade et bar",delay:30,day:4,every:2,standing:[["marsac",3]],machine:"Espresso deux groupes, moulin prêté",hours:"Ouvre à 11 h, livrer après."},{id:"marelle",name:"Boulangerie La Marelle",contact:"Karim Hadj",role:"Artisan boulanger",email:"karim@lamarelle.example",address:"63 avenue Philippe-Auguste",zip:"75011",since:-52,activity:"Boulangerie, café à emporter",delay:30,day:2,every:1,standing:[["marsac",3],["cerrado",1]],machine:"Machine et moulin prêtés pour le lancement",hours:"Avant 6 h 30 : laisser dans le sas."},{id:"gambette",name:"Bistrot Gambette",contact:"Julie Roussel",role:"Gérante",email:"julie@bistrotgambette.example",address:"6 place Martin-Nadaud",zip:"75020",since:-380,activity:"Bistrot, en travaux",delay:30,day:4,every:1,standing:[["marsac",3]],machine:"Moulin repris pendant les travaux",hours:"Réouverture annoncée début février.",pausedFrom:-34},{id:"pivot",name:"Studio Pivot",contact:"Léa Dumont",role:"Office manager",email:"lea@studiopivot.example",address:"12 passage du Chantier",zip:"75012",since:-360,activity:"Agence, 25 personnes",delay:30,day:2,every:2,standing:[["huila",2]],machine:"Machine à grain, rendue",hours:"",lostFrom:-118,lostReason:"Passage en télétravail, bureaux rendus."}],im=[["camille","Camille Vasseur","8 rue des Trois-Tonneliers","75011",-548,["huila",500,"Filtre",2,"velo"]],["adrien","Adrien Pellier","41 rue de la Folie-Regnault","75011",-455,["marsac",250,"Espresso",1,"velo"]],["lina","Lina Morel","23 rue Sedaine","75011",-5,["guji",250,"Filtre",2,"velo"]],["nour","Nour Benhamou","3 passage des Taillandiers","75011",-300,["marsac",500,"En grains",4,"velo"]],["julien","Julien Marchetti","19 rue Saint-Maur","75011",-268,["chiapas",500,"Moka",2,"velo"]],["elise","Élise Ravaud","112 avenue Parmentier","75011",-322,["nyeri",250,"Filtre",3,"colis"]],["thomas","Thomas Kerdraon","6 rue Oberkampf","75011",-390,["cerrado",1e3,"Piston",4,"retrait"]],["maia","Maïa Dorsel","27 rue de Charonne","75011",-415,["guji",250,"En grains",2,"colis"]],["sarah","Sarah Colineau","14 rue Jean-Pierre Timbaud","75011",-210,["huila",250,"Filtre",1,"velo"]],["bastien","Bastien Aubry","5 rue Keller","75011",-185,["marsac",1e3,"En grains",4,"velo"]],["clemence","Clémence Hardouin","37 rue des Boulets","75011",-520,["cerrado",500,"Piston",2,"retrait"]],["idris","Idris Benali","61 rue de Montreuil","75011",-150,["nyeri",250,"En grains",2,"velo"]],["pauline","Pauline Ferrec","2 cité Voltaire","75011",-340,["guji",500,"Filtre",3,"colis"]],["marius","Marius Delmas","88 rue Amelot","75011",-95,["chiapas",250,"Moka",2,"velo"]],["anouk","Anouk Serrat","16 rue Basfroi","75011",-275,["huila",500,"En grains",2,"retrait"]],["victor","Victor Lemaître","44 rue Popincourt","75011",-60,["marsac",500,"Espresso",3,"velo"]],["ines","Inès Kowalczyk","9 rue Pache","75011",-130,["cerrado",250,"Filtre",1,"velo"]],["hector","Hector Saillant","71 rue de la Fontaine-au-Roi","75011",-225,null],["jade","Jade Peyrat","30 rue Trousseau","75011",-405,null],["malik","Malik Cherif","4 rue Godefroy-Cavaignac","75011",-172,null],["oriane","Oriane Vidal","55 rue Léon-Frot","75011",-88,null],["remi","Rémi Costes","22 rue des Immeubles-Industriels","75011",-360,null],["solene","Solène Arnaud","13 rue Titon","75011",-44,null],["gaspard","Gaspard Imbert","50 rue Alexandre-Dumas","75020",-250,null],["noemie","Noémie Brossard","8 rue des Haies","75020",-133,null],["yasmine","Yasmine Ould","19 rue de Picpus","75012",-290,null],["florian","Florian Guérin","33 rue Crozatier","75012",-77,null],["lucie","Lucie Marchand","10 rue Saintonge","75003",-198,null]],sm=[["hector",-220,-96,"huila",250,"Déménagement à Nantes."],["jade",-400,-58,"guji",500,"Boit moins de café ; repassera à la boutique."],["remi",-350,-205,"cerrado",500,"A acheté une machine à capsules au bureau."],["gaspard",-245,-150,"marsac",250,"Trouvait le rythme trop rapproché."],["yasmine",-280,-21,"nyeri",250,"Pause pour un long voyage, reviendra au printemps."]],rm=[["e1","Moulin à meules plates 64 mm","ML-64-0182",129e3,"lumen",-600,-20,160],["e2","Moulin à meules plates 64 mm","ML-64-0207",129e3,"orvet",-455,-110,70],["e3","Machine à filtre double 2 × 1,8 L","MF-18-0031",184e3,"lauriers",-390,-44,138],["e4","Moulin à la demande 58 mm","MD-58-0094",74e3,"lauriers",-390,-44,138],["e5","Machine à grain professionnelle","MG-PR-0012",236e3,"pepin",-320,-170,12],["e6","Moulin à meules coniques 68 mm","MC-68-0056",148e3,"vertige",-182,-30,152],["e7","Machine espresso un groupe","ES-1G-0023",295e3,"marelle",-50,-8,82],["e8","Moulin à la demande 58 mm","MD-58-0121",74e3,"marelle",-50,-8,82],["e9","Moulin à meules plates 64 mm","ML-64-0165",129e3,null,-700,-30,150],["e10","Machine à grain professionnelle","MG-PR-0007",236e3,null,-700,-112,68],["o1","Tambour de torréfaction 12 kg","TB-12-2019",215e4,"maison",-2400,-16,14],["o2","Bac de refroidissement et cyclone","CY-12-2019",42e4,"maison",-2400,-5,9],["o3","Vélo cargo à assistance","VC-03-0448",56e4,"maison",-800,-40,50],["o4","Balance de conditionnement 15 kg","BA-15-0871",38e3,"maison",-900,-190,-6]],am=[["camille","Mouture pour mon nouveau cône","clos",null,[["client",-64,"21:14","Bonsoir, j’ai changé de cône pour un modèle à fond plat et le café coule en deux minutes, c’est fade. Je règle quoi ?"],["nadia",-63,"08:02","Bonjour Camille. Avec un fond plat il faut moudre un peu plus fin. Je note « filtre fin » sur votre abonnement, et essayez 15 g pour 240 g d’eau."],["client",-59,"20:40","Trois minutes dix, et la prune est revenue. Merci !"]]],["camille","Nouvelle récolte du Huila","ouvert","lot",[["nadia",-9,"17:30","La nouvelle récolte de la famille Ordóñez est arrivée. Elle sera dans votre prochain colis, un peu plus sur la prune que la précédente."],["client",-8,"08:12","Hâte. Vous pourrez me dire la date de torréfaction ?"],["lou",-8,"10:05","Elle est inscrite sur le paquet, et dans « Mes cafés » avec la courbe de la fournée."]]],["camille","Absente pendant les fêtes","clos",null,[["client",-371,"12:00","Je ne serai pas là entre le 24 et le 2, pouvez-vous sauter la livraison ?"],["lou",-371,"14:22","C’est fait, reprise le 7 janvier. Bonnes fêtes !"]]],["adrien","Paquet arrivé ouvert","clos","facture",[["client",-41,"18:47","Bonjour, le paquet de ce matin était décousu sur le côté, une bonne partie des grains était dans le carton."],["yanis",-41,"19:10","Désolé Adrien, la sangle du vélo l’a sans doute accroché. Je vous en repasse un demain et on vous rembourse celui-ci."],["lou",-40,"09:15","L’avoir est dans vos règlements. Le nouveau paquet part avec la tournée de 10 h."],["client",-39,"08:30","Reçu, nickel. Merci pour la réactivité."]]],["adrien","Réglage espresso","ouvert",null,[["client",-3,"07:55","Depuis la dernière fournée je tire en 19 secondes au lieu de 28. Même réglage de moulin."],["nadia",-2,"08:20","La fournée est plus fraîche que d’habitude, elle dégaze encore. Serrez d’un cran et laissez le paquet ouvert une nuit."]]],["lina","Bienvenue","ouvert",null,[["lou",-5,"16:05","Bienvenue Lina ! Votre premier Guji part à la prochaine tournée. Vous buvez plutôt le matin ou toute la journée ? Ça m’aide à régler le rythme."],["client",-4,"19:30","Merci ! Deux tasses le matin, parfois une l’après-midi le week-end. J’ai un cône en céramique."],["lou",-3,"09:40","Alors 250 g toutes les deux semaines, c’est juste ce qu’il faut. Le guide « Filtre à la main » dans Recettes est fait pour votre cône."]]],["lumen","Un kilo de déca en plus","ouvert",null,[["client",-1,"22:10","On peut ajouter un kilo de déca à la livraison de cette semaine ?"]]],["lumen","Carte filtre de janvier","ouvert","devis",[["nadia",-3,"15:00","Inès, voici de quoi faire deux cafés d’invité en janvier : le Guji et le Nyeri. Devis joint."],["client",-2,"11:20","J’adore l’idée. Je le signe après l’inventaire."]]],["lumen","Moulin qui chauffe","clos","materiel",[["client",-26,"10:14","Le moulin chauffe beaucoup pendant le coup de feu et la mouture part dans tous les sens."],["nadia",-25,"08:00","Les meules ont 600 kg au compteur. Je passe les changer mardi à 15 h."],["nadia",-20,"16:40","Meules neuves posées, réglage refait sur le Marsac : 18 g, 36 g en tasse, 27 secondes."]]],["sabine","Cerrado éventé","clos","facture",[["client",-48,"12:30","Le dernier Cerrado n’a aucun parfum, on dirait qu’il a pris l’air."],["nadia",-47,"09:00","La valve d’un sac était mal soudée. Je reprends les trois kilos et je vous fais un avoir."],["client",-45,"17:05","Merci Nadia, le remplacement est parfait."]]],["orvet","Factures en attente","ouvert","facture",[["lou",-2,"10:00","Bonjour M. Orvet, deux factures sont passées leur échéance. Un virement cette semaine nous arrangerait bien."],["client",-1,"18:20","Changement de banque chez nous, tout part avant la fin du mois."]]],["halles","Fermeture de fin d’année","ouvert",null,[["client",-6,"09:30","La cantine ferme du 28 au 1er. Pas de livraison cette semaine-là, et doublez celle d’avant ?"],["yanis",-6,"14:00","Noté : 12 kg de Marsac jeudi, rien la semaine suivante."]]],["lauriers","Petit-déjeuner de Noël","clos",null,[["client",-16,"16:45","Nous serons complets du 23 au 27. Pouvez-vous prévoir plus large ?"],["nadia",-15,"08:30","J’ajoute 2 kg de Cerrado mardi et je passe détartrer la machine à filtre avant."]]],["marelle","Formation de l’équipe","ouvert","rdv",[["client",-13,"05:50","Mes deux vendeuses font mousser le lait n’importe comment, vous auriez un créneau ?"],["nadia",-12,"07:15","Oui, chez vous après la fermeture. Je réserve mardi 29 à 15 h, deux heures."]]],["vertige","Affluence du samedi","clos",null,[["client",-33,"23:40","On a manqué de café samedi soir, la compétition a rempli la salle."],["yanis",-32,"09:10","Je passe la commande à 3 kg tous les quinze jours, au lieu de 2."]]],["elise","Colis en retard","clos",null,[["client",-88,"19:00","Le suivi du colis n’a pas bougé depuis mardi."],["lou",-87,"09:30","Il était bloqué au centre de tri. Livré ce matin d’après le transporteur ; dites-moi s’il manque quelque chose."]]],["julien","Passer en grains","ouvert",null,[["client",-5,"13:12","On m’offre un moulin à Noël, je pourrai recevoir en grains à partir de janvier ?"]]]],om=[["lumen",-20,"nadia","Meules changées. Inès veut tester un café d’invité chaque trimestre : proposer le Kayanza en mars."],["lumen",-190,"yanis","La porte cochère est fermée le jeudi matin depuis les travaux de la voisine : passer par la salle."],["sabine",-45,"nadia","Avoir fait pour la valve défectueuse. Vérifier le lot de sacs 1 kg reçu le mois dernier."],["orvet",-1,"lou","Promesse de virement avant la fin du mois. Ne pas bloquer la livraison, mais relancer le 2."],["halles",-60,"lou","La comptabilité paie à 45 jours fin de mois : ne pas s’inquiéter avant le 15."],["lauriers",-44,"nadia","Détartrage fait. Le réservoir de la machine à filtre a un joint qui fatigue, pièce commandée."],["marelle",-50,"nadia","Très motivé. Moulin et machine prêtés six mois, à revoir en mai selon le volume (objectif 4 kg par semaine)."],["gambette",-34,"yanis","Travaux de cuisine : moulin repris et rangé à l’atelier. Rappeler Julie mi-janvier."],["pivot",-118,"lou","Bureaux rendus. Garder le contact : Léa cherche des cadeaux d’entreprise pour juin."],["camille",-400,"lou","Passe à la boutique le samedi. Aime qu’on lui raconte l’origine."],["adrien",-40,"yanis","Code de l’immeuble changé. Laisser au gardien si absent."],["thomas",-90,"lou","Retire le premier samedi du mois, souvent avec ses enfants."]],lm=[["Relancer Maison Orvet pour les deux factures","orvet","lou",0],["Rappeler Julie pour la réouverture du bistrot","gambette","yanis",22],["Commander un joint pour la machine à filtre","lauriers","nadia",-2],["Étalonner la balance de conditionnement",null,"theo",-6],["Ramoner la cheminée du tambour",null,"nadia",14],["Préparer le devis de la Librairie Les Marges",null,"nadia",1],["Proposer le Kayanza à Café Lumen","lumen","nadia",75],["Passer la commande de sacs kraft 250 g",null,"lou",3],["Confirmer l’arrivée du Sidama avec l’importateur",null,"nadia",5],["Refaire l’ardoise des cafés en boutique",null,"lou",-1],["Relever les compteurs des moulins prêtés",null,"yanis",9]],cm=[["rappel","Rappel de facture","Votre facture {numero}",`Bonjour {prenom},

La facture {numero} de {montant} arrivait à échéance le {echeance}. Pouvez-vous me confirmer la date du virement ?

Merci, et à très vite.`],["fournee","Fournée du jour","Votre café sort du tambour",`Bonjour {prenom},

Votre {cafe} a été torréfié ce matin. Il part à la prochaine tournée.

Bonne dégustation.`],["bienvenue","Bienvenue","Bienvenue à la brûlerie",`Bonjour {prenom},

Merci et bienvenue. Dites-moi comment vous préparez votre café, je réglerai la mouture au plus juste.`],["fermeture","Fermeture annuelle","Fermeture de la brûlerie",`Bonjour {prenom},

La brûlerie sera fermée du 3 au 17 août. Votre dernière livraison partira le 1er ; nous doublons la quantité si vous le souhaitez.`],["visite","Visite d’entretien","Entretien de votre matériel",`Bonjour {prenom},

L’entretien de votre matériel approche. Quel créneau vous arrange la semaine prochaine ?`]],um=[["camille",-4,"huila","v60",5,["prune","caramel"],"Le meilleur Huila depuis longtemps. Prune très nette en refroidissant."],["camille",-19,"huila","v60",4,["caramel","noisette"],"15 g pour 240 g, 3 min 10."],["camille",-47,"kayanza","froid",5,["thé","agrume"],"En infusion à froid avec une rondelle d’orange."],["camille",-75,"huila","piston",3,["chocolat au lait"],"Trop lourd au piston pour moi."],["camille",-131,"copan","v60",4,["miel","pomme"],"Doux, facile. Je le reprendrais."],["camille",-188,"guji","v60",5,["fraise","jasmin"],"On dirait de la confiture de fraise. Incroyable."],["camille",-262,"tarrazu","aeropress",4,["cerise","cacao"],"Petit lot offert pour mes un an."],["camille",-340,"cerrado","v60",2,["noisette"],"Un peu plat en filtre."],["camille",-421,"sidama","v60",4,["jasmin","agrume"],"Très floral."],["adrien",-6,"marsac","espresso",4,["chocolat noir","noix"],"Crème épaisse, mais coule vite cette semaine."],["adrien",-55,"marsac","espresso",5,["chocolat noir","caramel"],"18 g, 38 g, 28 s. Parfait."],["adrien",-120,"cerrado","moka",4,["praline","noisette"],"En moka le dimanche."],["adrien",-210,"chiapas","espresso",3,["cacao"],"Bien pour le soir, un peu court."],["adrien",-300,"marsac","moka",4,["chocolat noir"],"Fiable."],["maia",-23,"guji","aeropress",5,["fraise","miel"],"Recette inversée, 90 secondes."],["clemence",-31,"cerrado","piston",4,["praline","chocolat au lait"],"Avec un peu de lait le matin."],["nour",-16,"marsac","moka",4,["noix"],"Toute la famille en boit."]],dm={guji:[[8.6,8.4,8.2,7.4,8.1,8.3],"Fraise mûre et fleurs blanches à froid. Deux défauts mineurs sur 300 g, sans effet en tasse."],nyeri:[[8.4,8.6,8.8,7.6,8.3,8],"Cassis très net, acidité longue. Surveiller le séchage : un sac plus herbacé."],huila:[[7.8,8,7.6,8,7.7,8.2],"Caramel et fruit à noyau, tasse propre et régulière d’un bol à l’autre."],cerrado:[[7.4,7.6,6.4,8.4,7.3,7.9],"Corps ample, noisette grillée. Acidité faible, comme attendu."],chiapas:[[7.3,7.4,6.6,7.8,7,7.6],"Cacao franc. Légère note de carton à chaud, disparaît en refroidissant."],marsac:[[7.6,7.8,6,8.6,8.1,7.8],"Base brésilienne très stable, finale longue après assemblage."],kayanza:[[8.2,8.3,8,7.5,8,8.1],"Thé noir et agrume, sucre présent."],copan:[[7.8,7.9,7,7.8,7.5,8],"Miel et pomme cuite."],sidama:[[8.5,8.3,8.4,7,8,8.1],"Jasmin, citron, corps léger."],tarrazu:[[8.4,8.6,7.9,8.2,8.4,8.2],"Cerise confite, très sucré."]}});function $d(n){let e=J(),t=D=>Ee(e,D),i=4211,s=()=>(i=i*48271%2147483647)/2147483647,r=D=>D[Math.floor(s()*D.length)],a=(D,$)=>D*(1-$+s()*2*$),l=0,c=D=>`${D}${++l}`,o=D=>{let $=D.slice(5);return $>="08-03"&&$<="08-16"},u={version:n,seedDay:e,seq:{order:0,invoice:0,quote:310,id:1,credit:0,roast:0},settings:{freeShipping:4e3,shipping:490,subDiscount:10,proDelay:30,roastCapacity:12},coffees:structuredClone(tm),clients:[],greenLots:[],profiles:[],roasts:[],batches:[],orders:[],subscriptions:[],ended:[],quotes:[],requests:[],invoices:[],credits:[],tours:[],threads:[],notes:[],tasks:[],templates:[],equipment:[],appointments:[],journal:[],planned:[],archive:[],log:[],cart:[],currentClientId:"camille"},f=new Map(u.coffees.map(D=>[D.id,D])),d=new Map,h=D=>f.get(D),p=D=>d.get(D)||(u.clients.forEach($=>d.set($.id,$)),d.get(D)),g=D=>`01 99 00 ${String((D*7+11)%100).padStart(2,"0")} ${String((D*13+29)%100).padStart(2,"0")}`;nm.forEach((D,$)=>u.clients.push({id:D.id,type:"pro",name:D.name,contact:D.contact,email:D.email,phone:g($),address:D.address,zip:D.zip,city:"Paris",since:t(D.since),pro:{role:D.role,activity:D.activity,delay:D.delay,discount:0,day:D.day,every:D.every,standing:D.standing.map(([se,j])=>({coffeeId:se,kg:j})),machine:D.machine,hours:D.hours,status:D.lostFrom?"perdu":D.pausedFrom?"pause":"actif",until:D.lostFrom?t(D.lostFrom):D.pausedFrom?t(D.pausedFrom):null,lostReason:D.lostReason||""}}));let v=["Moulin manuel à meules coniques","Moulin électrique à meules plates","Pas de moulin, café moulu à la brûlerie"],m={Filtre:"v60",Espresso:"espresso",Moka:"moka",Piston:"piston","En grains":"aeropress"};im.forEach(([D,$,se,j,_e,ne],re)=>{let ee=D==="camille"?"camille@vasseur.example":`${$.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]+/g,".")}@courriel.example`;if(u.clients.push({id:D,type:"particulier",name:$,contact:$,email:ee,phone:g(re+20),address:se,zip:j,city:"Paris",since:t(_e),prefs:{method:m[ne?.[2]]||r(["v60","piston","moka","espresso"]),grinder:D==="camille"?v[0]:r(v),cups:D==="lina"?2:2+re%3,note:D==="camille"?"Sonner deux fois, l’interphone est capricieux.":D==="lina"?"Boîte aux lettres assez large pour 250 g.":"",notify:{roast:!0,delivery:!0,news:D!=="adrien"}}}),ne){let[he,P,w,H,de]=ne;u.subscriptions.push({id:`s-${D}`,clientId:D,coffeeId:he,format:P,grind:w,every:H,mode:de,plan:D==="maia"?"rotation":D==="pauline"?"surprise":"fixe",rotation:D==="maia"?["guji","nyeri","kayanza"]:[],overrides:{},nextDate:null,paused:D==="clemence",since:t(_e)})}}),sm.forEach(([D,$,se,j,_e,ne])=>u.ended.push({clientId:D,since:t($),until:t(se),coffeeId:j,format:_e,reason:ne}));let _=t(-Wx),M=[],b=(D,$)=>{let se=Xx[D];if(!se)return D;let j=_t($,e);return j>=se[0]&&j<=se[1]?D:jx[D]},A=(D,$)=>{let se=D;for(;bn(se)!==$;)se=Ee(se,1);return se},S=D=>kn(D)?ni(Ee(D,1)):D;u.clients.filter(D=>D.type==="pro").forEach(D=>{let $=D.pro;for(let se=A(D.since>_?D.since:_,$.day);se<e&&!($.until&&se>=$.until);se=Ee(se,7*$.every)){let j=S(se);if(o(j)||j>=e)continue;let _e=$.standing.map(({coffeeId:ne,kg:re})=>({coffeeId:b(ne,j),format:1e3,qty:Math.max(1,re+(s()<.14?1:s()<.1?-1:0)),grind:"En grains"}));M.push({date:j,clientId:D.id,lines:_e,channel:"pro",mode:"velo",order:Ee(j,-3)})}});let y=(D,$,se,j,_e,ne,re,ee)=>{let he=0;for(let P=re>_?re:_;P<ee&&P<e;P=Ee(P,7*_e),he++){let w=ni(P);w>=e||w>=ee||o(w)||he>2&&s()<.04||M.push({date:w,clientId:D,lines:[{coffeeId:b($(he),w),format:se,qty:1,grind:j}],channel:"abonnement",mode:ne,order:Ee(w,-1)})}};u.subscriptions.forEach(D=>{let $=p(D.clientId);if(D.clientId==="lina")return;let se=["huila","cerrado","guji","nyeri","chiapas","kayanza"];y($.id,j=>D.plan==="rotation"?D.rotation[j%D.rotation.length]:D.plan==="surprise"?se[j%se.length]:D.coffeeId,D.format,D.grind,D.every,D.mode,$.since,D.paused?t(-40):e)}),u.ended.forEach(D=>y(D.clientId,()=>D.coffeeId,D.format,"En grains",2,"velo",D.since,D.until));for(let[D,$,se]of[[-425,"sidama",250],[-345,"cerrado",250],[-266,"tarrazu",250],[-134,"copan",250],[-192,"guji",250],[-79,"huila",250],[-50,"kayanza",250]]){let j=ni(t(D));M.push({date:j,clientId:"camille",lines:[{coffeeId:$,format:se,qty:1,grind:"Filtre"}],channel:"site",mode:"retrait",order:j})}let T=u.clients.filter(D=>D.type==="particulier"&&D.id!=="lina");for(let D=_;D<e;D=Ee(D,1)){if(bn(D)===0||bn(D)===1||kn(D)||o(D))continue;let $=s()<.36?1:s()<.08?2:0;for(let se=0;se<$;se++){let j=r(T.filter(re=>re.since<=D));if(!j)continue;let _e=["guji","nyeri","huila","cerrado","chiapas","marsac","kayanza"],ne=[{coffeeId:b(r(_e),D),format:r([250,250,250,500,500,1e3]),qty:1,grind:r(["En grains","Filtre","Piston","Moka","Espresso"])}];s()<.22&&ne.push({coffeeId:b(r(_e),D),format:250,qty:1,grind:ne[0].grind}),M.push({date:D,clientId:j.id,lines:ne,channel:"site",mode:s()<.72?"retrait":"velo",order:D})}}let U={};u.coffees.forEach(D=>{let $=Math.round(202+(D.roast-.56)*54),se=Math.max(0,$-204),j=[[0,62],[75,72],[270,62],[390,48+se*1.6],[480,41+se*2.2]];U[D.id]=j,u.profiles.push({id:`p-${D.id}`,coffeeId:D.id,name:`${D.short}, référence`,schedule:j,dropTemp:$,version:1,...hr(j,$)})});let R={},N=(D,$,se)=>R[`${D}${$}${se}`]||=hr(U[D].map(([j,_e])=>[j,_e+$]),se),I=(D,$,se)=>{let j=u.greenLots.find(_e=>_e.coffeeId===D&&_e.gramsLeft>=se&&_e.receivedAt<=$);return j||E(D,Ee($,-4))},E=(D,$,se={})=>{let[j,_e,ne]=Yx[D],[re,ee]=dm[D],he=u.greenLots.length,P={id:`lot${he+1}`,ref:`${D.slice(0,3).toUpperCase()}-${240+he*3}`,coffeeId:D,supplier:ne,kgReceived:j*1e3,gramsLeft:j*1e3,costPerKg:Math.round(a(_e,.05)),transport:Math.round(a(62,.25)),orderedAt:Ee($,-52),receivedAt:$,bags:j>=90?`${Math.round(j/30)} sacs de 30 kg`:`${Math.ceil(j/15)} cartons sous vide de 15 kg`,moisture:+a(10.9,.06).toFixed(1),density:Math.round(a(720,.04)),screen:r(["15 à 17","16 à 18","14 à 16"]),defects:Math.floor(s()*5),harvest:hn($).getFullYear()-(hn($).getMonth()<4?1:0),status:"en stock",cupping:{scores:re.map(w=>+Math.min(9.4,a(w,.025)).toFixed(1)),notes:ee,by:s()<.7?"nadia":"theo",date:Ee($,1)},...se};return u.greenLots.push(P),P},L={},B=D=>(L[D]||[]).reduce(($,se)=>$+se.remaining,0),X={},z=(D,$,se)=>{let j=(X[$]=(X[$]||0)+1)-1,_e=I(D,$,se),ne=u.profiles.find(Se=>Se.coffeeId===D),re=Math.round(s()*4-2),ee=ne.dropTemp+Math.round(s()*4-2),he=N(D,re,ee),P=Li(ee,he.duration-he.fcAt),w=Math.round(se*(1-P/100)/10)*10;_e.gramsLeft-=se;let H=c("r"),de=420+j*30,te={id:H,code:`T${1e3+ ++u.seq.roast}`,coffeeId:D,greenLotId:_e.id,date:$,at:de,by:r(Jx),charge:se,out:w,loss:P,duration:he.duration,fcAt:he.fcAt,dropTemp:ee,offset:re};s()<.14&&(te.cupping={score:+a(8.1,.05).toFixed(1),by:"nadia",note:r(["Conforme au profil.","Plus sucré que la précédente, à garder.","Un peu court en finale : vider dix secondes plus tôt.","Très propre, fruit bien présent.","Légèrement boisé, surveiller le sac."])}),u.roasts.push(te);let ye={id:`b${H}`,roastId:H,coffeeId:D,date:$,grams:w,remaining:w};return u.batches.push(ye),(L[D]||=[]).push(ye),ye},Q={};M.forEach(D=>(Q[D.date]||=[]).push(D));let F=(D,$,se)=>{let j=0;for(let _e=0;_e<=se;_e++)for(let ne of Q[Ee($,_e)]||[])for(let re of ne.lines)re.coffeeId===D&&(j+=re.format*re.qty);return j},Y=(D,$,se)=>{B(D)<$&&z(D,se,Math.min(12e3,Math.max(6e3,Math.ceil(($-B(D))/850)*1e3)));let j=[],_e=$;for(let ne of L[D]){if(!ne.remaining)continue;let re=Math.min(_e,ne.remaining);if(ne.remaining-=re,_e-=re,j.push({batchId:ne.id,grams:re}),!_e)break}return j},fe=(D,$)=>{let se=p(D.clientId),j=D.lines.map(re=>({...re,unit:se.type==="pro"?Math.round(h(re.coffeeId).pro*re.format/1e3):Math.round(h(re.coffeeId).price250*qx[re.format]*(D.channel==="abonnement"?.9:1)/10)*10})),_e=j.reduce((re,ee)=>re+ee.unit*ee.qty,0),ne={id:c("o"),number:"",clientId:se.id,date:D.order<_?_:D.order,deliveryDate:D.date,status:$,lines:j,shipping:se.type==="pro"||D.mode==="retrait"||_e>=4e3?0:490,channel:D.channel,mode:D.mode,allocations:[],invoiceId:null,tourId:null};return u.orders.push(ne),ne};for(let D=Ee(_,-12);D<e;D=Ee(D,1)){if(Hr.includes(bn(D))&&!kn(D)&&!o(D))for(let $ of u.coffees){let se=F($.id,Ee(D,1),4),j=se+(se?700:0)-B($.id);for(let _e=j;_e>300;_e-=1e4)z($.id,D,Math.min(12e3,Math.max(6e3,Math.ceil(_e/850)*1e3)))}for(let $ of Q[D]||[]){let se=fe($,"livree");for(let j of se.lines)se.allocations.push(...Y(j.coffeeId,j.format*j.qty,D))}for(let $ of Object.values(L)){let se=Ee(D,-30);for(let j of $)j.remaining&&j.date<se&&(j.remaining=0,j.note="Passé en dégustation à la boutique");for(;$.length&&!$[0].remaining;)$.shift()}}let me=ni(Ee(e,1)),Le=(D,$,se=1,j="En grains")=>({coffeeId:D,format:$,qty:se,grind:j}),ue=[["lumen","prete","pro","velo",-2,me,[Le("marsac",1e3,4),Le("huila",1e3,2)]],["halles","prete","pro","velo",-6,me,[Le("marsac",1e3,12)]],["sabine","prete","pro","velo",-2,me,[Le("cerrado",1e3,3)]],["julien","prete","abonnement","velo",-1,me,[Le("chiapas",500,1,"Moka")]],["lauriers","a_preparer","pro","velo",-1,me,[Le("cerrado",1e3,6),Le("chiapas",1e3,1)]],["nour","a_preparer","site","velo",-1,me,[Le("guji",250,2,"Filtre"),Le("marsac",250,1,"Espresso")]],["orvet","a_preparer","pro","velo",-1,me,[Le("guji",1e3,2),Le("huila",1e3,3)]],["lina","a_preparer","abonnement","velo",-1,me,[Le("guji",250,1,"Filtre")]],["elise","a_preparer","site","retrait",0,ni(Ee(Gr(e),1)),[Le("nyeri",250,1,"Filtre"),Le("huila",500)]],["pepin","a_preparer","pro","velo",0,ni(Ee(me,1)),[Le("nyeri",1e3,2),Le("chiapas",1e3,1)]],["marelle","a_preparer","pro","velo",0,ni(Ee(me,1)),[Le("marsac",1e3,3),Le("cerrado",1e3,1)]]],Te={guji:750,nyeri:500,huila:9500,cerrado:11800,chiapas:4200,marsac:14200,kayanza:3200},Fe=ue.map(([D,$,se,j,_e,ne,re])=>({o:fe({clientId:D,lines:re,channel:se,mode:j,order:t(_e),date:ne},$),status:$})),je=(()=>{let D=t(-1);for(;!Hr.includes(bn(D))||kn(D);)D=Ee(D,-1);return D})();Object.entries(Te).forEach(([D,$])=>{let se=Fe.filter(j=>j.status==="prete").flatMap(j=>j.o.lines).filter(j=>j.coffeeId===D).reduce((j,_e)=>j+_e.format*_e.qty,0);for(;B(D)<$+se;)z(D,je,Math.min(12e3,Math.max(6e3,Math.ceil(($+se-B(D))/850)*1e3)))}),Fe.filter(D=>D.status==="prete").forEach(({o:D})=>D.lines.forEach($=>D.allocations.push(...Y($.coffeeId,$.format*$.qty,e)))),Object.entries(L).forEach(([D,$])=>{let se=B(D)-(Te[D]||0);for(let j of $){if(se<=0)break;let _e=Math.min(j.remaining,se);j.remaining-=_e,se-=_e,_e&&(j.note="Dégustations et boutique")}}),E("huila",t(-10),{supplier:"Coopérative Los Andes",remarks:"Nouvelle récolte de la famille Ordóñez."}),E("guji",t(-4)),E("nyeri",t(-6)),E("sidama",t(12),{status:"en route",gramsLeft:45e3,cupping:null,remarks:"Sur l’eau, dédouanement prévu au Havre."}),E("cerrado",t(33),{status:"en route",cupping:null,remarks:"Contrat signé sur échantillon."}),u.greenLots.forEach(D=>{D.status!=="en route"&&(D.status=D.gramsLeft<6e3?"épuisé":"en stock")}),u.roasts.sort((D,$)=>D.date.localeCompare($.date)||D.at-$.at).forEach((D,$)=>D.code=`T${1e3+$+1}`),u.orders.sort((D,$)=>D.date.localeCompare($.date)).forEach(D=>D.number=`BM-${++u.seq.order+400}`),u.orders.filter(D=>p(D.clientId).type==="particulier"||D.status==="livree").map(D=>({o:D,date:p(D.clientId).type==="pro"?D.deliveryDate:D.date})).sort((D,$)=>D.date.localeCompare($.date)).forEach(({o:D,date:$})=>{let se=p(D.clientId),j=se.type==="pro",_e=D.lines.reduce((P,w)=>P+w.unit*w.qty,0)+D.shipping,ne=j?Math.round(_e*.055):_e-Math.round(_e/1.055),re={id:c("f"),number:`FA-${1200+ ++u.seq.invoice}`,clientId:se.id,orderId:D.id,date:$,dueDate:j?Ee($,se.pro.delay):$,lines:D.lines,shipping:D.shipping,mode:j?"ht":"ttc",ht:j?_e:_e-ne,tva:ne,ttc:j?_e+ne:_e,payments:[],paidAt:null},ee=$;j&&(ee=Ee(re.dueDate,Math.round(s()*12)-10),ee<$&&(ee=$)),se.id==="orvet"&&re.dueDate>t(-20)||ee>e||(re.payments.push({date:ee,amount:re.ttc,method:j?r(["virement","virement","virement","chèque"]):D.channel==="abonnement"?"prélèvement":"carte"}),re.paidAt=ee),se.id==="orvet"&&!re.paidAt&&re.dueDate<e&&(re.reminders=[t(-2)]),u.invoices.push(re),D.invoiceId=re.id});let Qe=[...u.invoices].reverse().find(D=>D.clientId==="lauriers"&&!D.paidAt);Qe&&Qe.payments.push({date:t(-3),amount:Math.round(Qe.ttc/2),method:"virement"});let qt=(D,$,se,j)=>{let _e=[...u.invoices].reverse().find(ee=>ee.clientId===D&&ee.date<=t($));if(!_e)return;let ne=Math.round(_e.ttc*se),re=ne-Math.round(ne/1.055);u.credits.push({id:c("av"),number:`AV-${++u.seq.credit+40}`,invoiceId:_e.id,clientId:D,date:t($+1),ttc:ne,ht:ne-re,tva:re,reason:j}),_e.paidAt&&_e.payments.push({date:t($+2),amount:-ne,method:"remboursement"})};qt("adrien",-41,1,"Paquet arrivé ouvert, remplacé le lendemain."),qt("sabine",-47,.75,"Trois kilos repris : valve de sac mal soudée.");let Ye=fe({clientId:"gambette",lines:[Le("marsac",1e3,3)],channel:"pro",mode:"velo",order:t(-37),date:t(-33)},"annulee");Ye.number=`BM-${++u.seq.order+400}`,Ye.note="Annulée par le bistrot : début des travaux.";let bt={camille:3,adrien:1,maia:3};u.subscriptions.forEach(D=>{if(bt[D.clientId])D.nextDate=ni(t(bt[D.clientId]));else if(D.clientId==="lina")D.nextDate=ni(Ee(me,13));else if(D.clientId==="julien")D.nextDate=ni(Ee(me,13));else{let $=[...u.orders].reverse().find(j=>j.clientId===D.clientId&&j.channel==="abonnement"),se=ni(Ee($?.deliveryDate||t(-3),7*D.every));for(;se<=t(3);)se=ni(Ee(se,7));D.nextDate=se}});let Rt={};u.orders.filter(D=>D.mode==="velo"&&D.status==="livree"&&D.deliveryDate>t(-70)).forEach(D=>(Rt[D.deliveryDate]||=[]).push(D)),Object.keys(Rt).sort().forEach(D=>{let $={id:c("t"),date:D,driver:"yanis",start:540,stops:Rt[D].map(se=>se.id),status:"terminee",km:+(6+Rt[D].length*1.7).toFixed(1)};Rt[D].forEach(se=>se.tourId=$.id),u.tours.push($)});let ut=u.orders.filter(D=>D.deliveryDate===me&&D.mode==="velo"&&D.status!=="livree"&&D.status!=="annulee");u.tours.push({id:"t-next",date:me,driver:"yanis",start:540,stops:ut.map(D=>D.id),status:"prevue"}),ut.forEach(D=>D.tourId="t-next");let Ht=(D,$)=>({coffeeId:D,format:1e3,qty:$,grind:"En grains",unit:h(D).pro});u.requests.push({id:"q1",date:t(-1),name:"Librairie-café Les Marges",contact:"Clara Vinet",email:"clara@lesmarges.example",phone:"01 99 00 58 12",kg:4,coffees:"Huila et un filtre",message:"Nous ouvrons un coin café en janvier, machine à filtre et espresso une tête. Que conseillez-vous ?",status:"nouvelle",clientId:null},{id:"q2",date:t(-6),name:"Traiteur Oustau",contact:"Bastien Oustau",email:"contact@traiteuroustau.example",phone:"01 99 00 71 40",kg:8,coffees:"Espresso",message:"Pour nos buffets d’entreprise, livraison le jeudi.",status:"devis",clientId:null},{id:"q3",date:t(-60),name:"Coiffeur Les Ciseaux",contact:"Théa Morin",email:"bonjour@lesciseaux.example",phone:"01 99 00 33 08",kg:1,coffees:"Filtre",message:"Du café pour les clientes pendant la pose.",status:"perdue",clientId:null,lost:"A pris des dosettes, moins de vaisselle."},{id:"q4",date:t(-55),name:"Boulangerie La Marelle",contact:"Karim Hadj",email:"karim@lamarelle.example",phone:"01 99 00 74 16",kg:4,coffees:"Espresso",message:"Je lance le café à emporter le mois prochain.",status:"gagnee",clientId:"marelle"});let Ut=D=>u.quotes.push({id:c("d"),number:`DV-${++u.seq.quote}`,requestId:null,clientId:null,note:"",...D});Ut({requestId:"q4",clientId:"marelle",date:t(-54),validUntil:t(-24),lines:[Ht("marsac",3),Ht("cerrado",1)],status:"accepte",note:"Machine et deux moulins prêtés six mois. Formation de l’équipe offerte."}),Ut({requestId:"q3",date:t(-58),validUntil:t(-28),lines:[Ht("huila",1)],status:"refuse"}),Ut({clientId:"vertige",date:t(-31),validUntil:t(-1),lines:[Ht("marsac",3)],status:"accepte",note:"Passage à 3 kg tous les quinze jours."}),Ut({requestId:"q2",date:t(-4),validUntil:t(26),lines:[Ht("marsac",8)],status:"envoye",note:"Livraison à vélo offerte à partir de 5 kg. Moulin prêté la première année."}),Ut({clientId:"lumen",date:t(-3),validUntil:t(27),lines:[Ht("guji",2),Ht("nyeri",2)],status:"envoye",note:"Deux cafés d’invité pour votre carte filtre de janvier."}),am.forEach(([D,$,se,j,_e])=>{let ne={id:c("th"),clientId:D,subject:$,status:se,messages:[]};if(_e.forEach(([re,ee,he,P],w)=>{let H=re==="client"?"client":"marsac",te=w===_e.length-1&&se==="ouvert"&&(H==="client"&&["lumen","julien"].includes(D)||H==="marsac"&&D==="adrien");ne.messages.push({id:c("m"),from:H,by:H==="client"?null:re,date:t(ee),time:he,text:P,readAt:te?null:t(Math.min(0,ee+1)),attach:null})}),j){let re=ne.messages.find(he=>he.from==="marsac")||ne.messages[0],ee=j==="facture"?u.invoices.filter(he=>he.clientId===D&&he.date<=re.date).at(-1):j==="devis"?u.quotes.find(he=>he.clientId===D&&he.status==="envoye"):j==="lot"?u.greenLots.find(he=>he.coffeeId==="huila"&&he.receivedAt===t(-10)):null;ee&&(re.attach={kind:j,id:ee.id})}u.threads.push(ne)}),om.forEach(([D,$,se,j])=>u.notes.push({id:c("n"),clientId:D,date:t($),by:se,text:j})),lm.forEach(([D,$,se,j])=>u.tasks.push({id:c("k"),title:D,clientId:$,assignee:se,due:t(j),done:!1})),[["Envoyer les nouveaux tarifs aux professionnels",null,"lou",-20],["Changer les meules du moulin de Café Lumen","lumen","nadia",-20],["Détartrer la machine à filtre de l’hôtel","lauriers","nadia",-44]].forEach(([D,$,se,j])=>u.tasks.push({id:c("k"),title:D,clientId:$,assignee:se,due:t(j),done:!0,doneAt:t(j)})),cm.forEach(([D,$,se,j])=>u.templates.push({id:D,name:$,subject:se,text:j})),rm.forEach(([D,$,se,j,_e,ne,re,ee])=>{let he=_e==="maison",P=[{date:t(ne),by:"nadia",text:he?"Mise en service.":_e?"Installé et réglé sur place.":"Acheté, en réserve à l’atelier."}];re>ne&&P.push({date:t(re),by:D.startsWith("o")&&D!=="o1"?"yanis":"nadia",text:{o1:"Cheminée ramonée, sonde vérifiée.",o2:"Cyclone vidé, grille brossée.",o3:"Plaquettes de frein changées.",o4:"Étalonnage avec masse de 5 kg.",e1:"Meules neuves, réglage refait.",e7:"Réglage après la première semaine.",e3:"Détartrage complet."}[D]||"Nettoyage des meules et contrôle."}),u.equipment.push({id:D,label:$,serial:se,value:j,clientId:he?null:_e,own:he,since:t(ne),status:he?"à la brûlerie":_e?"chez le client":"en réserve",nextService:t(ee),log:P})}),u.equipment.find(D=>D.id==="e2").status="chez le client";let Xt=(D,$,se,j,_e,ne,re={})=>u.appointments.push({id:c("a"),date:t(D),at:$,duration:se,kind:j,name:_e,clientId:ne,requestId:null,by:"nadia",place:"À la brûlerie",prep:"",report:"",...re});Xt(-55,900,60,"degustation","Boulangerie La Marelle","marelle",{report:"Karim retient le Mélange Marsac. Devis demandé."}),Xt(-50,840,120,"installation","Boulangerie La Marelle","marelle",{place:"Chez eux",report:"Machine et moulin installés, 18 g pour 36 g réglés."}),Xt(-44,600,60,"entretien","Hôtel des Lauriers","lauriers",{place:"Chez eux",report:"Détartrage fait, joint du réservoir à remplacer."}),Xt(-30,660,60,"visite","Salle Vertige","vertige",{place:"Chez eux",report:"Volume revu à la hausse : 3 kg par quinzaine."}),Xt(-20,900,60,"entretien","Café Lumen","lumen",{place:"Chez eux",report:"Meules changées, extraction réglée à 27 secondes."}),Xt(-12,960,60,"degustation","Camille Vasseur","camille",{report:"Atelier filtre : repart avec du Huila et un nouveau réglage."});let Nt=D=>{let $=t(D);for(;![2,4].includes(bn($))||kn($);)$=Ee($,1);return Math.round((hn($)-hn(e))/864e5)};Xt(Nt(1),600,60,"degustation","Librairie-café Les Marges",null,{requestId:"q1",prep:"Sortir Huila, Guji et Kayanza. Prévoir la machine à filtre."}),Xt(Nt(5),900,120,"formation","Boulangerie La Marelle","marelle",{place:"Chez eux",prep:"Lait entier, pichets, fiche mousse. Deux personnes."}),Xt(Nt(6),900,60,"degustation","Traiteur Oustau",null,{requestId:"q2",prep:"Espresso Marsac et Cerrado, comparer au lait."}),Xt(Nt(13),660,60,"entretien","Atelier Pépin","pepin",{place:"Chez eux",prep:"Kit de joints et brosse de groupe."});let xn=t(2);for(;bn(xn)!==6;)xn=Ee(xn,1);Xt(Math.round((hn(Ee(xn,14))-hn(e))/864e5),960,90,"atelier","Atelier filtre du samedi","camille",{prep:"Venez avec votre moulin, on règle ensemble."}),um.forEach(([D,$,se,j,_e,ne,re])=>{let ee=[...u.orders].reverse().find(he=>he.clientId===D&&he.date<=t($)&&he.lines.some(P=>P.coffeeId===se));u.journal.push({id:c("j"),clientId:D,coffeeId:se,date:t($),method:j,rating:_e,tags:ne,note:re,orderId:ee?.id||null})});let Kt=Gr(e);[[["guji",10],["huila",12]],[["marsac",12],["nyeri",8],["cerrado",12]],[["marsac",12],["huila",10],["chiapas",8]],[["guji",8],["cerrado",12]]].forEach(D=>{D.forEach(([$,se],j)=>u.planned.push({id:c("pl"),date:Kt,at:480+j*30,coffeeId:$,charge:se*1e3,by:j%2?"theo":"nadia"})),Kt=Gr(Ee(Kt,1))});let Un=hn(e);for(let D=25;D>=14;D--){let $=new Date(Un.getFullYear(),Un.getMonth()-D,15),se=[1.08,1.02,1,.97,.94,.9,.82,.62,.96,1.05,1.1,1.22][$.getMonth()],j=.62+(25-D)*.022;u.archive.push({month:`${$.getFullYear()}-${String($.getMonth()+1).padStart(2,"0")}`,pro:Math.round(a(33e4,.08)*se*j),boutique:Math.round(a(62e3,.15)*se*j),abo:Math.round(a(56e3,.1)*se*j),kg:Math.round(a(15e4,.08)*se*j),gained:1+Math.floor(s()*4),lost:Math.floor(s()*2)})}return u.seq.id=l,u}var Wx,qx,Xx,jx,Yx,Jx,fm=He(()=>{ft();Rn();Ka();ii();hm();Wx=430,qx={250:1,500:1.9,1e3:3.6},Xx={guji:[-250,999],sidama:[-500,-251],kayanza:[-270,999],copan:[-240,-100],tarrazu:[-290,-225]},jx={guji:"sidama",sidama:"guji",kayanza:"nyeri",copan:"huila",tarrazu:"huila"},Yx={guji:[60,1190,"Comptoir Abyssin"],nyeri:[40,1370,"Équateur Négoce"],huila:[90,870,"Coopérative Los Andes"],cerrado:[110,645,"Fazenda Alta Vista"],chiapas:[40,995,"Sierra Verde Import"],marsac:[150,725,"Assemblage Brésil et Colombie"],kayanza:[30,1260,"Grands Lacs Café"],copan:[30,905,"Sierra Verde Import"],sidama:[45,1210,"Comptoir Abyssin"],tarrazu:[15,1580,"Équateur Négoce"]},Jx=["nadia","nadia","theo"]});var Ld,Id,Pd,pm,ji,Qa,Nd,Dd,Il,mm,gm,ke,vm,Fd=He(()=>{fm();ft();Ld="venio-demo-13-torrefacteur",Id=12,Pd=new Set,pm=()=>{try{let n=JSON.parse(localStorage.getItem(Ld));if(n&&n.version===Id&&_t(J(),n.seedDay)<7)return n}catch{}return $d(Id)},ji=pm(),Qa=0,Nd=()=>{Qa=0;try{localStorage.setItem(Ld,JSON.stringify(ji))}catch{}},Dd=()=>{Qa||(Qa=setTimeout(Nd,30))};Dd();Il=()=>Pd.forEach(n=>n(ji)),mm=()=>ji,gm=n=>(Pd.add(n),()=>Pd.delete(n)),ke=n=>{let e=ji,t=structuredClone(ji),i=n(t);return ji=t,Dd(),Il(),{result:i,undo:()=>ji!==t?!1:(ji=e,Dd(),Il(),!0)}},vm=()=>{ji=$d(Id),Nd(),Il()};try{window.addEventListener("pagehide",()=>{Qa&&(clearTimeout(Qa),Nd())}),window.addEventListener("storage",n=>{n.key===Ld&&(ji=pm(),Il())})}catch{}});function ct({title:n,onClose:e,children:t,wide:i,side:s}){let r=en(null),a=en(e);return a.current=e,vt(()=>{let l=document.activeElement,c=r.current;(c.querySelector("[data-autofocus]")||c.querySelector("input,select,textarea")||c).focus({preventScroll:!0});let o=u=>{let f=[...document.querySelectorAll(".veil")];if(f[f.length-1]!==c.parentNode||(u.key==="Escape"&&(u.stopPropagation(),a.current()),u.key!=="Tab"))return;let d=[...c.querySelectorAll(Kx)].filter(p=>p.offsetParent!==null);if(!d.length)return;let h=d.indexOf(document.activeElement);u.shiftKey&&h<=0?(u.preventDefault(),d[d.length-1].focus()):!u.shiftKey&&h===d.length-1&&(u.preventDefault(),d[0].focus())};return document.addEventListener("keydown",o),document.documentElement.classList.add("locked"),()=>{document.removeEventListener("keydown",o),document.querySelectorAll(".veil").length<1&&document.documentElement.classList.remove("locked"),l?.focus?.({preventScroll:!0})}},[]),x`<div class=${"veil"+(s?" veil-side":"")} onPointerDown=${l=>l.target===l.currentTarget&&e()}>
    <div class=${"modal"+(i?" wide":"")+(s?" drawer":"")} role="dialog" aria-modal="true" aria-label=${n} tabindex="-1" ref=${r}>
      <header><h2>${n}</h2><button class="icon-btn" aria-label="Fermer" onClick=${e}>×</button></header>
      <div class="modal-body" data-lenis-prevent>${t}</div>
    </div></div>`}var st,rt,Wr,Zx,Ud,_m,kd,ks,xm,ce,Kx,Od,fn,ym,Z,qr,bm,Xr,yt=He(()=>{Op();Fd();st=()=>{let[,n]=V(0);return wl(()=>gm(()=>n(e=>e+1)),[]),mm()},rt=n=>{location.hash===n?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=n},Wr=[],Zx=0,Ud=new Set,_m=()=>Ud.forEach(n=>n(Wr)),kd=n=>{Wr=Wr.filter(e=>e.id!==n),_m()},ks=(n,{undo:e,error:t}={})=>{let i=++Zx;Wr=[...Wr.slice(-2),{id:i,text:n,undo:e,error:t}],_m(),setTimeout(()=>kd(i),e||t?7e3:3500)},xm=()=>{let[n,e]=V(Wr);return vt(()=>(Ud.add(e),()=>Ud.delete(e)),[]),x`<div class="toasts" role="status" aria-live="polite">${n.map(t=>x`
    <div key=${t.id} class=${"toast"+(t.error?" bad":"")}><span>${t.text}</span>
      ${t.undo&&x`<button onClick=${()=>{kd(t.id),t.undo()===!1&&ks("Trop tard pour annuler : d’autres changements ont suivi.",{error:!0})}}>Annuler</button>`}
      <button aria-label="Fermer" onClick=${()=>kd(t.id)}>×</button></div>`)}</div>`},ce=(n,e,{undoable:t}={})=>{try{let i=n();return e&&ks(typeof e=="function"?e(i):e,{undo:t?i?.undo:null}),i??!0}catch(i){return i.name!=="Error"&&console.error(i),ks(i.message,{error:!0}),!1}},Kx='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';Od=null,fn=n=>new Promise(e=>Od?.({...n,resolve:e})),ym=()=>{let[n,e]=V(null);if(vt(()=>(Od=e,()=>Od=null),[]),!n)return null;let t=i=>{e(null),n.resolve(i)};return x`<${ct} title=${n.title} onClose=${()=>t(!1)}>
    <p class="muted">${n.body}</p>
    <div class="row end"><button class="btn ghost" data-autofocus onClick=${()=>t(!1)}>Garder</button>
      <button class="btn danger" onClick=${()=>t(!0)}>${n.ok||"Supprimer"}</button></div></${ct}>`},Z=({label:n,children:e,hint:t})=>x`<label class="field"><span>${n}</span>${e}${t&&x`<small>${t}</small>`}</label>`,qr=({face:n})=>x`<nav class="faces" aria-label="Faces de la démonstration">
  ${[["site","#/","Site"],["client","#/client","Espace client"],["gestion","#/gestion","Gestion"]].map(([e,t,i])=>x`
    <a key=${e} href=${t} aria-current=${n===e?"page":null}>${i}</a>`)}
</nav>`,bm=async()=>{if(await fn({title:"Réinitialiser la démonstration ?",body:"Vos commandes, demandes et torréfactions de démonstration seront effacées et les données d’exemple reviendront.",ok:"Réinitialiser"}))return vm(),ks("Données d’exemple rétablies."),!0},Xr=()=>x`<svg class="mark" viewBox="0 0 32 32" aria-hidden="true">
  <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <g transform="rotate(38 16 16)"><ellipse cx="16" cy="16" rx="6.2" ry="9.2" fill="currentColor"/>
  <path d="M16.6 7.2c-4 4.200 2.800 8.800-1.200 17.600" fill="none" stroke="var(--bg)" stroke-width="1.7"/></g></svg>`});function Bd(n,e,t,i,s,r,a=1){let l=Ed(r);n.save(),n.translate(e,t),n.rotate(s),n.fillStyle="rgba(0,0,0,.34)",n.beginPath(),n.ellipse(i*.08,i*.16,i,i*.72,0,0,7),n.fill();let c=n.createRadialGradient(-i*.35,-i*.34,i*.05,0,0,i*1.1);c.addColorStop(0,eo(l,a*(1.42+Math.max(0,r-.75)))),c.addColorStop(.45,eo(l,a)),c.addColorStop(1,eo(l,a*.45)),n.fillStyle=c,n.beginPath(),n.ellipse(0,0,i,i*.72,0,0,7),n.fill(),n.strokeStyle=eo(l,a*.34),n.lineWidth=i*.15,n.lineCap="round",n.beginPath(),n.moveTo(-i*.8,i*.02),n.bezierCurveTo(-i*.3,-i*.2,i*.25,i*.22,i*.8,0),n.stroke(),n.strokeStyle=eo(l,a*(r<.7?1.5:1.15)),n.lineWidth=i*.045,n.stroke(),n.restore()}function Mm(n,e,{count:t=40,size:i=.12,seed:s=7}={}){let r=Math.min(2,window.devicePixelRatio||1),a=n.clientWidth||200,l=n.clientHeight||120;n.width=a*r,n.height=l*r;let c=n.getContext("2d");c.scale(r,r);let o=Qx(s),u=Math.min(a,l*1.6)*i;Array.from({length:t},()=>{let d=o()*6.283,h=Math.sqrt(o());return{x:a/2+Math.cos(d)*h*(a/2-u*1.2),y:l/2+Math.sin(d)*h*(l/2-u),a:o()*6.283,shade:.8+o()*.35}}).sort((d,h)=>d.y-h.y).forEach(d=>Bd(c,d.x,d.y,u,d.a,Math.max(0,e+(d.shade-.98)*.1),d.shade))}var eo,Qx,zd=He(()=>{Rn();eo=(n,e)=>`rgb(${n.map(t=>Math.max(0,Math.min(255,Math.round(t*e)))).join(",")})`;Qx=n=>()=>(n=n*16807%2147483647)/2147483647});function ey(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ny(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lg(){let n=uo("canvas");return n.style.display="block",n}function zh(...n){let e="THREE."+n.shift();da?da("log",e,...n):console.log(e,...n)}function Ng(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Ng(n);let e="THREE."+n.shift();if(da)da("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=Ng(n);let e="THREE."+n.shift();if(da)da("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wi(...n){let e=n.join(" ");e in Sm||(Sm[e]=!0,it(...n))}function Fg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Go(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function At(n,e,t){return Math.max(e,Math.min(t,n))}function iy(n,e){return(n%e+e)%e}function Hd(n,e,t){return(1-t)*n+t*e}function yu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Vh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sy(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ry(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function ay(){let n={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lo]:{primaries:e,whitePoint:i,transfer:co,toXYZ:Am,fromXYZ:wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Am,fromXYZ:wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function la(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function qd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}function Zd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function rh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gr.fromArray(n,r);let l=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),c=e.dot(gr),o=t.dot(gr),u=i.dot(gr);if(Math.max(-Math.max(c,o,u),Math.min(c,o,u))>l)return!1}return!0}function Sy(n,e,t,i,s,r,a,l){let c;if(e.side===On?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===Zs,l),c===null)return null;Jl.copy(l),Jl.applyMatrix4(n.matrixWorld);let o=t.ray.origin.distanceTo(Jl);return o<t.near||o>t.far?null:{distance:o,point:Jl.clone(),object:n}}function Zl(n,e,t,i,s,r,a,l,c,o){n.getVertexAttribute("position",l,Hl),n.getVertexAttribute("position",c,Gl),n.getVertexAttribute("position",o,Wl);let u=Sy(n,e,t,i,Hl,Gl,Wl,Bm);if(u){let f=new G;fo.getBarycoord(Bm,Hl,Gl,Wl,f),s&&(n.getVertexAttribute("uv",l,ql),n.getVertexAttribute("uv",c,Xl),n.getVertexAttribute("uv",o,jl),u.uv=new Xe().addScaledVector(ql,f.x).addScaledVector(Xl,f.y).addScaledVector(jl,f.z)),r&&(n.getVertexAttribute("uv1",l,ql),n.getVertexAttribute("uv1",c,Xl),n.getVertexAttribute("uv1",o,jl),u.uv1=new Xe().addScaledVector(ql,f.x).addScaledVector(Xl,f.y).addScaledVector(jl,f.z)),a&&(n.getVertexAttribute("normal",l,Um),n.getVertexAttribute("normal",c,km),n.getVertexAttribute("normal",o,Om),u.normal=new G().addScaledVector(Um,f.x).addScaledVector(km,f.y).addScaledVector(Om,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:c,c:o,normal:new G,materialIndex:0};fo.getNormal(Hl,Gl,Wl,d.normal),u.face=d,u.barycoord=f}return u}function Wm(n,e,t,i,s,r,a){let l=gh.distanceSqToPoint(n);if(l<t){let c=new G;gh.closestPointToPoint(n,c),c.applyMatrix4(i);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qm(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qm(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=Cr(n[t]);for(let s in i)e[s]=i[s]}return e}function qm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}function ra(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Og(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Cy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function $y(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=Og(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let c=Cy(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}function Xm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Iy(){this._document.hidden===!1&&this.reset()}function eg(n,e){return n.distance-e.distance}function yh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,l=r.length;a<l;a++)yh(r[a],e,t,!0)}}function qh(n,e,t,i){let s=By(i);switch(t){case Lh:return n*e;case Oc:return n*e/s.components*s.byteLength;case Bc:return n*e/s.components*s.byteLength;case Qs:return n*e*2/s.components*s.byteLength;case zc:return n*e*2/s.components*s.byteLength;case Nh:return n*e*3/s.components*s.byteLength;case zi:return n*e*4/s.components*s.byteLength;case Vc:return n*e*4/s.components*s.byteLength;case ko:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Hc:case Wc:return Math.max(n,8)*Math.max(e,8)/2;case Xc:case jc:case Jc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yc:case Vo:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fu:case pu:case mu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gu:case vu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ho:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function By(n){switch(n){case li:case $h:return{byteLength:1,components:1};case wa:case Ih:case In:return{byteLength:2,components:1};case Uc:case kc:return{byteLength:2,components:4};case Bi:case Fc:case vi:return{byteLength:4,components:1};case Ph:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var tg,Mh,ng,Sr,ig,Ta,Zs,On,Jn,As,Aa,Tr,Sh,Th,sg,Ar,rg,ag,og,lg,cg,ug,dg,hg,Ah,wh,fg,pg,mg,gg,vg,_g,xg,yg,bg,lc,cc,uc,ca,dc,hc,fc,pc,Eh,Mg,Sg,is,$o,Io,Po,wr,Do,Lo,No,Rh,ws,Ks,Fo,Uo,xr,Zi,mc,cn,Nc,Ch,ri,Tg,Er,li,$h,Ih,wa,Fc,Bi,vi,In,Uc,kc,Rr,Ph,Dh,Lh,Nh,zi,Ki,ss,Oc,Bc,Qs,zc,Vc,ko,Oo,Bo,zo,Hc,Gc,Wc,qc,Xc,jc,Yc,Jc,Zc,Vo,Kc,Qc,eu,tu,nu,iu,su,ru,au,ou,lu,cu,uu,du,hu,fu,pu,mu,gu,vu,Ho,_u,oo,gc,ac,hh,fh,ph,mh,Ag,xu,wg,Es,si,lo,co,Ft,oc,Eg,Rg,Cg,$g,Fh,Ig,Pg,Uh,kh,Dg,Oh,Bh,Ai,ua,ty,Sm,da,Ug,Qi,Xn,Vd,vc,Xe,es,G,Gd,Tm,at,Wd,Am,wm,St,jr,_c,oy,ha,ly,Xd,ai,tn,xc,gn,ho,yc,Gt,Yr,Ni,cy,uy,Os,Pl,hi,Em,Rm,ys,fa,dy,Cm,Jr,ps,Dl,to,hy,fy,$m,Im,Pm,Dm,py,Zr,jd,Yd,Jd,$n,Ei,my,pa,kg,Fi,pr,Je,jn,ma,Ui,ms,Kd,gs,Kr,Qr,Lm,Qd,eh,th,nh,ih,sh,fo,ts,vs,ki,Ll,ea,ta,na,Bs,zs,mr,no,Nl,Fl,gr,gy,Mn,Ul,vy,mi,po,mo,Lt,_y,io,ah,bs,xy,Ti,oh,ia,fi,so,Yi,kl,Ol,Sn,lh,yy,by,pi,My,Ms,_s,ch,Bl,zl,ga,Hs,Nm,vr,Vl,Fm,Hl,Gl,Wl,Um,km,Om,ql,Xl,jl,uh,Yl,Bm,Jl,wt,go,yr,sa,zm,Kl,Vm,Ty,ro,ao,br,_r,Ay,Ql,Gs,Hm,bc,va,Gm,gh,ec,tc,vo,_o,Ws,Ss,xo,yo,Oi,_a,Ts,ns,bo,xa,qs,Rs,Ey,Ry,pn,ya,Xs,Mo,Mc,Sc,js,Tc,Ac,wc,Ec,gi,Ys,Rc,Cc,$c,So,Js,Ic,Pc,Bg,Dc,ba,To,dh,Ym,Jm,Ao,ic,sc,Ji,wo,Vs,Zm,Km,Yn,vh,Eo,Mr,_h,Ma,aa,oa,Sa,Lc,Ro,Gh,Py,Wh,Dy,Ly,Ny,Fy,Uy,ky,Oy,rc,xh,an,Mw,Qm,Co,bh,Xh=He(()=>{tg=0,Mh=1,ng=2,Sr=1,ig=2,Ta=3,Zs=0,On=1,Jn=2,As=0,Aa=1,Tr=2,Sh=3,Th=4,sg=5,Ar=100,rg=101,ag=102,og=103,lg=104,cg=200,ug=201,dg=202,hg=203,Ah=204,wh=205,fg=206,pg=207,mg=208,gg=209,vg=210,_g=211,xg=212,yg=213,bg=214,lc=0,cc=1,uc=2,ca=3,dc=4,hc=5,fc=6,pc=7,Eh=0,Mg=1,Sg=2,is=0,$o=1,Io=2,Po=3,wr=4,Do=5,Lo=6,No=7,Rh=300,ws=301,Ks=302,Fo=303,Uo=304,xr=1e3,Zi=1001,mc=1002,cn=1003,Nc=1004,Ch=1005,ri=1006,Tg=1007,Er=1008,li=1009,$h=1010,Ih=1011,wa=1012,Fc=1013,Bi=1014,vi=1015,In=1016,Uc=1017,kc=1018,Rr=1020,Ph=35902,Dh=35899,Lh=1021,Nh=1022,zi=1023,Ki=1026,ss=1027,Oc=1028,Bc=1029,Qs=1030,zc=1031,Vc=1033,ko=33776,Oo=33777,Bo=33778,zo=33779,Hc=35840,Gc=35841,Wc=35842,qc=35843,Xc=36196,jc=37492,Yc=37496,Jc=37488,Zc=37489,Vo=37490,Kc=37491,Qc=37808,eu=37809,tu=37810,nu=37811,iu=37812,su=37813,ru=37814,au=37815,ou=37816,lu=37817,cu=37818,uu=37819,du=37820,hu=37821,fu=36492,pu=36494,mu=36495,gu=36283,vu=36284,Ho=36285,_u=36286,oo=2300,gc=2301,ac=2302,hh=2303,fh=2400,ph=2401,mh=2402,Ag=3200,xu=0,wg=1,Es="",si="srgb",lo="srgb-linear",co="linear",Ft="srgb",oc=7680,Eg=519,Rg=512,Cg=513,$g=514,Fh=515,Ig=516,Pg=517,Uh=518,kh=519,Dg=35044,Oh=35048,Bh="300 es",Ai=2e3,ua=2001;ty={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ty.Float16Array=Float16Array);Sm={},da=null;Ug={[lc]:lc,[uc]:fc,[dc]:dc,[ca]:hc,[cc]:cc,[fc]:uc,[pc]:pc,[hc]:ca},Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=Math.PI/180,vc=180/Math.PI;Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},es=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let c=i[s+0],o=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],h=r[a+1],p=r[a+2],g=r[a+3];if(f!==g||c!==d||o!==h||u!==p){let v=c*d+o*h+u*p+f*g;v<0&&(d=-d,h=-h,p=-p,g=-g,v=-v);let m=1-l;if(v<.9995){let _=Math.acos(v),M=Math.sin(_);m=Math.sin(m*_)/M,l=Math.sin(l*_)/M,c=c*m+d*l,o=o*m+h*l,u=u*m+p*l,f=f*m+g*l}else{c=c*m+d*l,o=o*m+h*l,u=u*m+p*l,f=f*m+g*l;let _=1/Math.sqrt(c*c+o*o+u*u+f*f);c*=_,o*=_,u*=_,f*=_}}e[t]=c,e[t+1]=o,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],c=i[s+1],o=i[s+2],u=i[s+3],f=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return e[t]=l*p+u*f+c*h-o*d,e[t+1]=c*p+u*d+o*f-l*h,e[t+2]=o*p+u*h+l*d-c*f,e[t+3]=u*p-l*f-c*d-o*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(i/2),u=l(s/2),f=l(r/2),d=c(i/2),h=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*f+o*h*p,this._y=o*h*f-d*u*p,this._z=o*u*p+d*h*f,this._w=o*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+o*h*p,this._y=o*h*f-d*u*p,this._z=o*u*p-d*h*f,this._w=o*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-o*h*p,this._y=o*h*f+d*u*p,this._z=o*u*p+d*h*f,this._w=o*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-o*h*p,this._y=o*h*f+d*u*p,this._z=o*u*p-d*h*f,this._w=o*u*f+d*h*p;break;case"YZX":this._x=d*u*f+o*h*p,this._y=o*h*f+d*u*p,this._z=o*u*p-d*h*f,this._w=o*u*f-d*h*p;break;case"XZY":this._x=d*u*f-o*h*p,this._y=o*h*f-d*u*p,this._z=o*u*p+d*h*f,this._w=o*u*f+d*h*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],u=t[6],f=t[10],d=i+l+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-o)*h,this._z=(a-s)*h}else if(i>l&&i>f){let h=2*Math.sqrt(1+i-l-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+o)/h}else if(l>f){let h=2*Math.sqrt(1+l-i-f);this._w=(r-o)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-l);this._w=(a-s)/h,this._x=(r+o)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,u=t._w;return this._x=i*u+a*l+s*o-r*c,this._y=s*u+a*c+r*l-i*o,this._z=r*u+a*o+i*c-s*l,this._w=a*u-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),u=Math.sin(o);c=Math.sin(c*o)/u,t=Math.sin(t*o)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*i),u=2*(l*t-r*s),f=2*(r*i-a*t);return this.x=t+c*o+a*f-l*u,this.y=i+c*u+l*o-r*f,this.z=s+c*f+r*u-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gd.copy(this).projectOnVector(e),this.sub(Gd)}reflect(e){return this.sub(Gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gd=new G,Tm=new es,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o)}set(e,t,i,s,r,a,l,c,o){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],u=i[4],f=i[7],d=i[2],h=i[5],p=i[8],g=s[0],v=s[3],m=s[6],_=s[1],M=s[4],b=s[7],A=s[2],S=s[5],y=s[8];return r[0]=a*g+l*_+c*A,r[3]=a*v+l*M+c*S,r[6]=a*m+l*b+c*y,r[1]=o*g+u*_+f*A,r[4]=o*v+u*M+f*S,r[7]=o*m+u*b+f*y,r[2]=d*g+h*_+p*A,r[5]=d*v+h*M+p*S,r[8]=d*m+h*b+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],u=e[8];return t*a*u-t*l*o-i*r*u+i*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],u=e[8],f=u*a-l*o,d=l*c-u*r,h=o*r-a*c,p=t*f+i*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*o-u*i)*g,e[2]=(l*i-s*a)*g,e[3]=d*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-l*t)*g,e[6]=h*g,e[7]=(i*c-o*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wd.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wd.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wd=new at,Am=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);St=ay();_c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{jr===void 0&&(jr=uo("canvas")),jr.width=e.width,jr.height=e.height;let s=jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=jr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oy=0,ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(qd(s[a].image)):r.push(qd(s[a]))}else r=qd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};ly=0,Xd=new G,ai=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=ri,a=Er,l=zi,c=li,o=n.DEFAULT_ANISOTROPY,u=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=Go(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Rh;ai.DEFAULT_ANISOTROPY=1;tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,o=c[0],u=c[4],f=c[8],d=c[1],h=c[5],p=c[9],g=c[2],v=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+v)<.1&&Math.abs(o+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(o+1)/2,b=(h+1)/2,A=(m+1)/2,S=(u+d)/4,y=(f+g)/4,T=(p+v)/4;return M>b&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=y/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=T/r),this.set(i,s,r,t),this}let _=Math.sqrt((v-p)*(v-p)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(v-p)/_,this.y=(f-g)/_,this.z=(d-u)/_,this.w=Math.acos((o+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ho=class extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yc=class extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Gt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,c,o,u,f,d,h,p,g,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o,u,f,d,h,p,g,v)}set(e,t,i,s,r,a,l,c,o,u,f,d,h,p,g,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=p,m[11]=g,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*f,p=l*u,g=l*f;t[0]=c*u,t[4]=-c*f,t[8]=o,t[1]=h+p*o,t[5]=d-g*o,t[9]=-l*c,t[2]=g-d*o,t[6]=p+h*o,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,p=o*u,g=o*f;t[0]=d+g*l,t[4]=p*l-h,t[8]=a*o,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=h*l-p,t[6]=g+d*l,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,p=o*u,g=o*f;t[0]=d-g*l,t[4]=-a*f,t[8]=p+h*l,t[1]=h+p*l,t[5]=a*u,t[9]=g-d*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,h=a*f,p=l*u,g=l*f;t[0]=c*u,t[4]=p*o-h,t[8]=d*o+g,t[1]=c*f,t[5]=g*o+d,t[9]=h*o-p,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,h=a*o,p=l*c,g=l*o;t[0]=c*u,t[4]=g-d*f,t[8]=p*f+h,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-o*u,t[6]=h*f+p,t[10]=d-g*f}else if(e.order==="XZY"){let d=a*c,h=a*o,p=l*c,g=l*o;t[0]=c*u,t[4]=-f,t[8]=o*u,t[1]=d*f+g,t[5]=a*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=l*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cy,e,uy)}lookAt(e,t,i){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Os.crossVectors(i,hi),Os.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Os.crossVectors(i,hi)),Os.normalize(),Pl.crossVectors(hi,Os),s[0]=Os.x,s[4]=Pl.x,s[8]=hi.x,s[1]=Os.y,s[5]=Pl.y,s[9]=hi.y,s[2]=Os.z,s[6]=Pl.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],u=i[1],f=i[5],d=i[9],h=i[13],p=i[2],g=i[6],v=i[10],m=i[14],_=i[3],M=i[7],b=i[11],A=i[15],S=s[0],y=s[4],T=s[8],U=s[12],R=s[1],N=s[5],I=s[9],E=s[13],L=s[2],B=s[6],X=s[10],z=s[14],Q=s[3],F=s[7],Y=s[11],fe=s[15];return r[0]=a*S+l*R+c*L+o*Q,r[4]=a*y+l*N+c*B+o*F,r[8]=a*T+l*I+c*X+o*Y,r[12]=a*U+l*E+c*z+o*fe,r[1]=u*S+f*R+d*L+h*Q,r[5]=u*y+f*N+d*B+h*F,r[9]=u*T+f*I+d*X+h*Y,r[13]=u*U+f*E+d*z+h*fe,r[2]=p*S+g*R+v*L+m*Q,r[6]=p*y+g*N+v*B+m*F,r[10]=p*T+g*I+v*X+m*Y,r[14]=p*U+g*E+v*z+m*fe,r[3]=_*S+M*R+b*L+A*Q,r[7]=_*y+M*N+b*B+A*F,r[11]=_*T+M*I+b*X+A*Y,r[15]=_*U+M*E+b*z+A*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],g=e[7],v=e[11],m=e[15],_=c*h-o*d,M=l*h-o*f,b=l*d-c*f,A=a*h-o*u,S=a*d-c*u,y=a*f-l*u;return t*(g*_-v*M+m*b)-i*(p*_-v*A+m*S)+s*(p*M-g*A+m*y)-r*(p*b-g*S+v*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],u=e[10];return t*(a*u-l*o)-i*(r*u-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],g=e[13],v=e[14],m=e[15],_=t*l-i*a,M=t*c-s*a,b=t*o-r*a,A=i*c-s*l,S=i*o-r*l,y=s*o-r*c,T=u*g-f*p,U=u*v-d*p,R=u*m-h*p,N=f*v-d*g,I=f*m-h*g,E=d*m-h*v,L=_*E-M*I+b*N+A*R-S*U+y*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(l*E-c*I+o*N)*B,e[1]=(s*I-i*E-r*N)*B,e[2]=(g*y-v*S+m*A)*B,e[3]=(d*S-f*y-h*A)*B,e[4]=(c*R-a*E-o*U)*B,e[5]=(t*E-s*R+r*U)*B,e[6]=(v*b-p*y-m*M)*B,e[7]=(u*y-d*b+h*M)*B,e[8]=(a*I-l*R+o*T)*B,e[9]=(i*R-t*I-r*T)*B,e[10]=(p*S-g*b+m*_)*B,e[11]=(f*b-u*S-h*_)*B,e[12]=(l*U-a*N-c*T)*B,e[13]=(t*N-i*U+s*T)*B,e[14]=(g*M-p*A-v*_)*B,e[15]=(u*A-f*M+d*_)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,c=e.z,o=r*a,u=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,u*l+i,u*c-s*a,0,o*c-s*l,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,u=a+a,f=l+l,d=r*o,h=r*u,p=r*f,g=a*u,v=a*f,m=l*f,_=c*o,M=c*u,b=c*f,A=i.x,S=i.y,y=i.z;return s[0]=(1-(g+m))*A,s[1]=(h+b)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(h-b)*S,s[5]=(1-(d+m))*S,s[6]=(v+_)*S,s[7]=0,s[8]=(p+M)*y,s[9]=(v-_)*y,s[10]=(1-(d+g))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Yr.set(s[0],s[1],s[2]).length(),l=Yr.set(s[4],s[5],s[6]).length(),c=Yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let o=1/a,u=1/l,f=1/c;return Ni.elements[0]*=o,Ni.elements[1]*=o,Ni.elements[2]*=o,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,t.setFromRotationMatrix(Ni),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,s,r,a,l=Ai,c=!1){let o=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),p,g;if(c)p=r/(a-r),g=a*r/(a-r);else if(l===Ai)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(l===ua)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=f,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=g,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Ai,c=!1){let o=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),p,g;if(c)p=1/(a-r),g=a/(a-r);else if(l===Ai)p=-2/(a-r),g=-(a+r)/(a-r);else if(l===ua)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=f,o[9]=0,o[13]=h,o[2]=0,o[6]=0,o[10]=p,o[14]=g,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yr=new G,Ni=new Gt,cy=new G(0,0,0),uy=new G(1,1,1),Os=new G,Pl=new G,hi=new G,Em=new Gt,Rm=new es,ys=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,o),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dy=0,Cm=new G,Jr=new es,ps=new Gt,Dl=new G,to=new G,hy=new G,fy=new es,$m=new G(1,0,0),Im=new G(0,1,0),Pm=new G(0,0,1),Dm={type:"added"},py={type:"removed"},Zr={type:"childadded",child:null},jd={type:"childremoved",child:null},Yd=!0,Jd=!0,$n=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new ys,i=new es,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new at}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Yd,this.matrixWorldAutoUpdate=Jd,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(Im,e)}rotateZ(e){return this.rotateOnAxis(Pm,e)}translateOnAxis(e,t){return Cm.copy(e).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(Im,e)}translateZ(e){return this.translateOnAxis(Pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dl.copy(e):Dl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(to,Dl,this.up):ps.lookAt(Dl,to,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(ps),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(py),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,hy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,fy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,u=c.length;o<u;o++){let f=c[o];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),p=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let c=[];for(let o in l){let u=l[o];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jd=e}};$n.DEFAULT_UP=new G(0,1,0);Ei=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},my={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),m=this._getHandJoint(o,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=o.joints["index-finger-tip"],f=o.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;o.inputState.pinching&&d>h+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=h-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(my)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},pr={h:0,s:0,l:0};Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=iy(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Zd(a,r,e+1/3),this.g=Zd(a,r,e),this.b=Zd(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=si){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let i=kg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return St.workingToColorSpace(jn.copy(this),e),Math.round(At(jn.r*255,0,255))*65536+Math.round(At(jn.g*255,0,255))*256+Math.round(At(jn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(jn.copy(this),t);let i=jn.r,s=jn.g,r=jn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),c,o,u=(l+a)/2;if(l===a)c=0,o=0;else{let f=a-l;switch(o=u<=.5?f/(a+l):f/(2-a-l),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=o,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=si){St.workingToColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,s=jn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(pr),Fi.s===0&&(Fi.h=pr.h),pr.s===0&&(pr.h=Fi.h);let i=Hd(Fi.h,pr.h,t),s=Hd(Fi.s,pr.s,t),r=Hd(Fi.l,pr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Je;Je.NAMES=kg;ma=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new G,ms=new G,Kd=new G,gs=new G,Kr=new G,Qr=new G,Lm=new G,Qd=new G,eh=new G,th=new G,nh=new tn,ih=new tn,sh=new tn,fo=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ui.subVectors(s,t),ms.subVectors(i,t),Kd.subVectors(e,t);let a=Ui.dot(Ui),l=Ui.dot(ms),c=Ui.dot(Kd),o=ms.dot(ms),u=ms.dot(Kd),f=a*o-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(o*c-l*u)*d,p=(a*u-l*c)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,i,s,r,a,l,c){return this.getBarycoord(e,t,i,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gs.x),c.addScaledVector(a,gs.y),c.addScaledVector(l,gs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,i),sh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(e,t,i,s){return Ui.subVectors(i,t),ms.subVectors(e,t),Ui.cross(ms).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ui.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;Kr.subVectors(s,i),Qr.subVectors(r,i),Qd.subVectors(e,i);let c=Kr.dot(Qd),o=Qr.dot(Qd);if(c<=0&&o<=0)return t.copy(i);eh.subVectors(e,s);let u=Kr.dot(eh),f=Qr.dot(eh);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*o;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Kr,a);th.subVectors(e,r);let h=Kr.dot(th),p=Qr.dot(th);if(p>=0&&h<=p)return t.copy(r);let g=h*o-c*p;if(g<=0&&o>=0&&p<=0)return l=o/(o-p),t.copy(i).addScaledVector(Qr,l);let v=u*p-h*f;if(v<=0&&f-u>=0&&h-p>=0)return Lm.subVectors(r,s),l=(f-u)/(f-u+(h-p)),t.copy(s).addScaledVector(Lm,l);let m=1/(v+g+d);return a=g*m,l=d*m,t.copy(i).addScaledVector(Kr,a).addScaledVector(Qr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ts=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(no),Nl.subVectors(this.max,no),ea.subVectors(e.a,no),ta.subVectors(e.b,no),na.subVectors(e.c,no),!rh(gy,ea,ta,na,Nl)))return!1;Bs.subVectors(ta,ea),zs.subVectors(na,ta),mr.subVectors(ea,na);let t=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-mr.z,mr.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,mr.z,0,-mr.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-mr.y,mr.x,0];return rh(t,ea,ta,na,Nl)?(Fl.crossVectors(Bs,zs),t=[Fl.x,Fl.y,Fl.z],rh(t,ea,ta,na,Nl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new G,new G,new G,new G,new G,new G,new G,new G],ki=new G,Ll=new ts,ea=new G,ta=new G,na=new G,Bs=new G,zs=new G,mr=new G,no=new G,Nl=new G,Fl=new G,gr=new G,gy=[1,0,0,0,1,0,0,0,1];Mn=new G,Ul=new Xe,vy=0,mi=class extends Qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dg,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?Vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ry(e,this.array)}},po=class extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},mo=class extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Lt=class extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},_y=new ts,io=new G,ah=new G,bs=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_y.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ah)),this.expandByPoint(io.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xy=0,Ti=new Gt,oh=new $n,ia=new G,fi=new ts,so=new ts,Yi=new G,kl=new G,Ol=new G,Sn=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ey(e)?mo:po)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(kl.addVectors(this.boundingBox.min,fi.min),Ol.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(kl),this.boundingBox.expandByPoint(Ol)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];so.setFromBufferAttribute(l),this.morphTargetsRelative?(kl.addVectors(fi.min,so.min),Ol.addVectors(fi.max,so.max),fi.expandByPoint(kl),fi.expandByPoint(Ol)):(fi.expandByPoint(so.min),fi.expandByPoint(so.max))}fi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,u=l.count;o<u;o++)Yi.fromBufferAttribute(l,o),c&&(ia.fromBufferAttribute(e,o),Yi.add(ia)),s=Math.max(s,i.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(i.count);for(let U=0;U<i.count;U++)l[U]=new G,c[U]=new G;let u=new G,f=new G,d=new G,h=new Xe,p=new Xe,g=new Xe,v=new G,m=new G;function _(U,R,N){o[U]=o[R]=o[N]=1,u.fromBufferAttribute(i,U),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),h.fromBufferAttribute(r,U),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,N),f.sub(u),d.sub(u),p.sub(h),g.sub(h);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(I),l[U].add(v),l[R].add(v),l[N].add(v),c[U].add(m),c[R].add(m),c[N].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,R=M.length;U<R;++U){let N=M[U],I=N.start,E=N.count;for(let L=I,B=Math.min(e.count,I+E);L<B;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new G,A=new G,S=new G,y=new G;function T(U){S.fromBufferAttribute(s,U),y.copy(S);let R=l[U];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),A.crossVectors(y,R);let I=A.dot(c[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,I)}for(let U=0,R=i.count;U<R;++U)o[U]&&T(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,l=new G,c=new G,o=new G,u=new G,f=new G;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),g=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),o.fromBufferAttribute(i,v),l.add(u),c.add(u),o.add(u),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(v,o.x,o.y,o.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(l,c){let o=l.array,u=l.itemSize,f=l.normalized,d=new o.constructor(c.length*u),h=0,p=0;for(let g=0,v=c.length;g<v;g++){l.isInterleavedBufferAttribute?h=c[g]*l.data.stride+l.offset:h=c[g]*u;for(let m=0;m<u;m++)d[p++]=o[h++]}return new mi(d,u,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,i);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let u=0,f=o.length;u<f;u++){let d=o[u],h=e(d,i);c.push(h)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let o=i[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],u=[];for(let f=0,d=o.length;f<d;f++){let h=o[f];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let o in s){let u=s[o];this.setAttribute(o,u.clone(t))}let r=e.morphAttributes;for(let o in r){let u=[],f=r[o];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[o]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,u=a.length;o<u;o++){let f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lh=new G,yy=new G,by=new at,pi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lh.subVectors(i,t).cross(yy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||by.getNormalMatrix(e),s=this.coplanarPoint(lh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},My=0,Ms=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Go(),this.name="",this.type="Material",this.blending=Aa,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=wh,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_s=new G,ch=new G,Bl=new G,zl=new G,ga=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ch.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),zl.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bl),l=zl.dot(this.direction),c=-zl.dot(Bl),o=zl.lengthSq(),u=Math.abs(1-a*a),f,d,h,p;if(u>0)if(f=a*c-l,d=a*l-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let g=1/u;f*=g,d*=g,h=f*(f+a*d+2*l)+d*(a*f+d+2*c)+o}else d=r,f=Math.max(0,-(a*d+l)),h=-f*f+d*(d+2*c)+o;else d=-r,f=Math.max(0,-(a*d+l)),h=-f*f+d*(d+2*c)+o;else d<=-p?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+o):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+o):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+o);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),h=-f*f+d*(d+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ch).addScaledVector(Bl,d),h}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let i=_s.dot(this.direction),s=_s.dot(_s)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,c,o=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return o>=0?(i=(e.min.x-d.x)*o,s=(e.max.x-d.x)*o):(i=(e.max.x-d.x)*o,s=(e.min.x-d.x)*o),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(l=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,u=l.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,p=t.x-a.x,g=t.y-a.y,v=t.z-a.z,m=i.x-a.x,_=i.y-a.y,M=i.z-a.z,b=Math.abs(c),A=Math.abs(o),S=Math.abs(u),y,T,U,R,N,I,E,L,B,X,z,Q;if(b>=A&&b>=S?(U=c,I=f,B=p,Q=m,c>=0?(y=o,T=u,R=d,N=h,E=g,L=v,X=_,z=M):(y=u,T=o,R=h,N=d,E=v,L=g,X=M,z=_)):A>=S?(U=o,I=d,B=g,Q=_,o>=0?(y=u,T=c,R=h,N=f,E=v,L=p,X=M,z=m):(y=c,T=u,R=f,N=h,E=p,L=v,X=m,z=M)):(U=u,I=h,B=v,Q=M,u>=0?(y=c,T=o,R=f,N=d,E=p,L=g,X=m,z=_):(y=o,T=c,R=d,N=f,E=g,L=p,X=_,z=m)),U===0)return null;let F=y/U,Y=T/U,fe=1/U,me=R-F*I,Le=N-Y*I,ue=E-F*B,Te=L-Y*B,Fe=X-F*Q,je=z-Y*Q,Re=Fe*Te-je*ue,Qe=me*je-Le*Fe,qt=ue*Le-Te*me;if(s){if(Re<0||Qe<0||qt<0)return null}else if((Re<0||Qe<0||qt<0)&&(Re>0||Qe>0||qt>0))return null;let Ye=Re+Qe+qt;if(Ye===0)return null;let bt=fe*(Re*I+Qe*B+qt*Q);return(Ye>0?bt<0:bt>0)?null:this.at(bt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hs=class extends Ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nm=new Gt,vr=new ga,Vl=new bs,Fm=new G,Hl=new G,Gl=new G,Wl=new G,Um=new G,km=new G,Om=new G,ql=new Xe,Xl=new Xe,jl=new Xe,uh=new tn,Yl=new tn,Bm=new G,Jl=new G,wt=class extends $n{constructor(e=new Sn,t=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Yl.setScalar(0);for(let o=0,u=a.length;o<u;o++){let f=c[o];f!==0&&(uh.fromBufferAttribute(a[o],t),l?Yl.addScaledVector(uh,f):Yl.addScaledVector(uh.sub(i),f))}i.add(Yl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(r),vr.copy(e.ray).recast(e.near),!(Vl.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Vl,Fm)===null||vr.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Nm.copy(r).invert(),vr.copy(e.ray).applyMatrix4(Nm),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let v=d[p],m=a[v.materialIndex],_=Math.max(v.start,h.start),M=Math.min(l.count,Math.min(v.start+v.count,h.start+h.count));for(let b=_,A=M;b<A;b+=3){let S=l.getX(b),y=l.getX(b+1),T=l.getX(b+2);s=Zl(this,m,e,i,o,u,f,S,y,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let v=p,m=g;v<m;v+=3){let _=l.getX(v),M=l.getX(v+1),b=l.getX(v+2);s=Zl(this,a,e,i,o,u,f,_,M,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let v=d[p],m=a[v.materialIndex],_=Math.max(v.start,h.start),M=Math.min(c.count,Math.min(v.start+v.count,h.start+h.count));for(let b=_,A=M;b<A;b+=3){let S=b,y=b+1,T=b+2;s=Zl(this,m,e,i,o,u,f,S,y,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let v=p,m=g;v<m;v+=3){let _=v,M=v+1,b=v+2;s=Zl(this,a,e,i,o,u,f,_,M,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};go=class extends ai{constructor(e=null,t=1,i=1,s,r,a,l,c,o=cn,u=cn,f,d){super(null,a,l,c,o,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yr=class extends mi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new Gt,zm=new Gt,Kl=[],Vm=new ts,Ty=new Gt,ro=new wt,ao=new bs,br=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ty)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),Vm.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(Vm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),ao.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),zm.multiplyMatrices(i,sa),ro.matrixWorld=zm,ro.raycast(e,Kl);for(let a=0,l=Kl.length;a<l;a++){let c=Kl[a];c.instanceId=r,c.object=this,t.push(c)}Kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new go(new Float32Array(s*this.count),s,this.count,Oc,vi));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<i.length;o++)a+=i[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_r=new bs,Ay=new Xe(.5,.5),Ql=new G,Gs=class{constructor(e=new pi,t=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],g=r[9],v=r[10],m=r[11],_=r[12],M=r[13],b=r[14],A=r[15];if(s[0].setComponents(o-a,h-u,m-p,A-_).normalize(),s[1].setComponents(o+a,h+u,m+p,A+_).normalize(),s[2].setComponents(o+l,h+f,m+g,A+M).normalize(),s[3].setComponents(o-l,h-f,m-g,A-M).normalize(),i)s[4].setComponents(c,d,v,b).normalize(),s[5].setComponents(o-c,h-d,m-v,A-b).normalize();else if(s[4].setComponents(o-c,h-d,m-v,A-b).normalize(),t===Ai)s[5].setComponents(o+c,h+d,m+v,A+b).normalize();else if(t===ua)s[5].setComponents(c,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=Ay.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hm=new Gt,bc=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gs),i[s].setFromProjectionMatrix(Hm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},va=class extends Ms{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gm=new Gt,gh=new ga,ec=new bs,tc=new G,vo=class extends $n{constructor(e=new Sn,t=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;Gm.copy(s).invert(),gh.copy(e.ray).applyMatrix4(Gm);let l=r/s.getMaxScaleOnAxis(),c=l*l,o=i.index,f=i.attributes.position;if(o!==null){let d=Math.max(0,a.start),h=Math.min(o.count,a.start+a.count);for(let p=d,g=h;p<g;p++){let v=o.getX(p);tc.fromBufferAttribute(f,v),Wm(tc,v,c,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let p=d,g=h;p<g;p++)tc.fromBufferAttribute(f,p),Wm(tc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};_o=class extends ai{constructor(e=[],t=ws,i,s,r,a,l,c,o,u){super(e,t,i,s,r,a,l,c,o,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ws=class extends ai{constructor(e,t,i,s,r,a,l,c,o){super(e,t,i,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends ai{constructor(e,t,i=Bi,s,r,a,l=cn,c=cn,o,u=Ki,f=1){if(u!==Ki&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,l,c,u,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xo=class extends Ss{constructor(e,t=Bi,i=ws,s,r,a=cn,l=cn,c,o=Ki){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,l,c,o),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yo=class extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oi=class n extends Sn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function p(g,v,m,_,M,b,A,S,y,T,U){let R=b/y,N=A/T,I=b/2,E=A/2,L=S/2,B=y+1,X=T+1,z=0,Q=0,F=new G;for(let Y=0;Y<X;Y++){let fe=Y*N-E;for(let me=0;me<B;me++){let Le=me*R-I;F[g]=Le*_,F[v]=fe*M,F[m]=L,o.push(F.x,F.y,F.z),F[g]=0,F[v]=0,F[m]=S>0?1:-1,u.push(F.x,F.y,F.z),f.push(me/y),f.push(1-Y/T),z+=1}}for(let Y=0;Y<T;Y++)for(let fe=0;fe<y;fe++){let me=d+fe+B*Y,Le=d+fe+B*(Y+1),ue=d+(fe+1)+B*(Y+1),Te=d+(fe+1)+B*Y;c.push(me,Le,Te),c.push(Le,ue,Te),Q+=6}l.addGroup(h,Q,U),h+=Q,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_a=class n extends Sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],o=new G,u=new Xe;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=i+f/t*s;o.x=e*Math.cos(h),o.y=e*Math.sin(h),a.push(o.x,o.y,o.z),l.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ts=class n extends Sn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,g=[],v=i/2,m=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(h,2));function _(){let b=new G,A=new G,S=0,y=(t-e)/i;for(let T=0;T<=r;T++){let U=[],R=T/r,N=R*(t-e)+e;for(let I=0;I<=s;I++){let E=I/s,L=E*c+l,B=Math.sin(L),X=Math.cos(L);A.x=N*B,A.y=-R*i+v,A.z=N*X,f.push(A.x,A.y,A.z),b.set(B,y,X).normalize(),d.push(b.x,b.y,b.z),h.push(E,1-R),U.push(p++)}g.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){let R=g[U][T],N=g[U+1][T],I=g[U+1][T+1],E=g[U][T+1];(e>0||U!==0)&&(u.push(R,N,E),S+=3),(t>0||U!==r-1)&&(u.push(N,I,E),S+=3)}o.addGroup(m,S,0),m+=S}function M(b){let A=p,S=new Xe,y=new G,T=0,U=b===!0?e:t,R=b===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,v*R,0),d.push(0,R,0),h.push(.5,.5),p++;let N=p;for(let I=0;I<=s;I++){let L=I/s*c+l,B=Math.cos(L),X=Math.sin(L);y.x=U*X,y.y=v*R,y.z=U*B,f.push(y.x,y.y,y.z),d.push(0,R,0),S.x=B*.5+.5,S.y=X*.5*R+.5,h.push(S.x,S.y),p++}for(let I=0;I<s;I++){let E=A+I,L=N+I;b===!0?u.push(L,L+1,E):u.push(L+1,L,E),T+=3}o.addGroup(m,T,b===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class n extends Sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),c=Math.floor(s),o=l+1,u=c+1,f=e/l,d=t/c,h=[],p=[],g=[],v=[];for(let m=0;m<u;m++){let _=m*d-a;for(let M=0;M<o;M++){let b=M*f-r;p.push(b,-_,0),g.push(0,0,1),v.push(M/l),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<l;_++){let M=_+o*m,b=_+o*(m+1),A=_+1+o*(m+1),S=_+1+o*m;h.push(M,b,S),h.push(b,A,S)}this.setIndex(h),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(g,3)),this.setAttribute("uv",new Lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},bo=class n extends Sn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let l=[],c=[],o=[],u=[],f=e,d=(t-e)/s,h=new G,p=new Xe;for(let g=0;g<=s;g++){for(let v=0;v<=i;v++){let m=r+v/i*a;h.x=f*Math.cos(m),h.y=f*Math.sin(m),c.push(h.x,h.y,h.z),o.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}f+=d}for(let g=0;g<s;g++){let v=g*(i+1);for(let m=0;m<i;m++){let _=m+v,M=_,b=_+i+1,A=_+i+2,S=_+1;l.push(M,b,S),l.push(b,A,S)}}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xa=class n extends Sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+l,Math.PI),o=0,u=[],f=new G,d=new G,h=[],p=[],g=[],v=[];for(let m=0;m<=i;m++){let _=[],M=m/i,b=a+M*l,A=e*Math.cos(b),S=Math.sqrt(e*e-A*A),y=0;m===0&&a===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let U=T/t,R=s+U*r;f.x=-S*Math.cos(R),f.y=A,f.z=S*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),v.push(U+y,1-M),_.push(o++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let M=u[m][_+1],b=u[m][_],A=u[m+1][_],S=u[m+1][_+1];(m!==0||a>0)&&h.push(M,b,S),(m!==i-1||c<Math.PI)&&h.push(b,A,S)}this.setIndex(h),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(g,3)),this.setAttribute("uv",new Lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qs=class n extends Sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let c=[],o=[],u=[],f=[],d=new G,h=new G,p=new G;for(let g=0;g<=i;g++){let v=a+g/i*l;for(let m=0;m<=s;m++){let _=m/s*r;h.x=(e+t*Math.cos(v))*Math.cos(_),h.y=(e+t*Math.cos(v))*Math.sin(_),h.z=t*Math.sin(v),o.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(g/i)}}for(let g=1;g<=i;g++)for(let v=1;v<=s;v++){let m=(s+1)*g+v-1,_=(s+1)*(g-1)+v-1,M=(s+1)*(g-1)+v,b=(s+1)*g+v;c.push(m,_,b),c.push(_,M,b)}this.setIndex(c),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Rs={clone:Cr,merge:Zn},Ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ey,this.fragmentShader=Ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=wy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ya=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xs=class extends Ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends Xs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Mc=class extends Ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends Ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ph:r=e,l=2*t-i;break;case mh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ph:a=e,c=2*i-t;break;case mh:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let o=(i-t)*.5,u=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(i-t)/(s-t),g=p*p,v=g*p,m=-d*v+2*d*g-d*p,_=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*p+1,M=(-1-h)*v+(1.5+h)*g+.5*p,b=h*v-h*g;for(let A=0;A!==l;++A)r[A]=m*a[u+A]+_*a[o+A]+M*a[c+A]+b*a[f+A];return r}},Ac=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==l;++d)r[d]=a[o+d]*f+a[c+d]*u;return r}},wc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends js{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(s-t),g=1-p;for(let v=0;v!==l;++v)r[v]=a[o+v]*g+a[c+v]*p;return r}let d=l*2,h=e-1;for(let p=0;p!==l;++p){let g=a[o+p],v=a[c+p],m=h*d+p*2,_=f[m],M=f[m+1],b=e*d+p*2,A=u[b],S=u[b+1],y=$y(i,t,_,A,s);r[p]=Og(y,g,M,S,v)}return r}};gi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),nc(e.settings)&&(i.settings={inTangents:ra(e.settings.inTangents,Array),outTangents:ra(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case gc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;nc(this.settings)&&(Xm(this.settings.inTangents,e),Xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;nc(this.settings)&&(jm(this.settings.inTangents,e),jm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){et("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&ny(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){et("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ac,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],u=e[l+1];if(o!==u&&(l!==1||o!==e[0]))if(s)c=!0;else{let f=l*i,d=f-i,h=f+i;for(let p=0;p!==i;++p){let g=t[f+p];if(g!==t[d+p]||g!==t[h+p]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let f=l*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,c=a*i,o=0;o!==i;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=gc;Ys=class extends gi{constructor(e,t,i){super(e,t,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=oo;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;Rc=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Rc.prototype.ValueTypeName="color";Cc=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Cc.prototype.ValueTypeName="number";$c=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-t)/(s-t),o=e*l;for(let u=o+l;o!==u;o+=4)es.slerpFlat(r,0,a,o-l,a,o,c);return r}},So=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;Js=class extends gi{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=oo;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;Ic=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="vector";Pc=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return o.push(u,f),this},this.removeHandler=function(u){let f=o.indexOf(u);return f!==-1&&o.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=o.length;f<d;f+=2){let h=o[f],p=o[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bg=new Pc,Dc=class{constructor(e){this.manager=e!==void 0?e:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";ba=class extends $n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},To=class extends ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dh=new Gt,Ym=new G,Jm=new G,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ym),Jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(dh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===ua||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ic=new G,sc=new es,Ji=new G,wo=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,sc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ic,sc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new G,Zm=new Xe,Km=new Xe,Yn=class extends wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(Vd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,Zm,Km),t.subVectors(Km,Zm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vh=class extends Ao{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}},Eo=class extends ba{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mr=class extends wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends Ao{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},aa=-90,oa=1,Sa=class extends $n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(aa,oa,e,t);s.layers=this.layers,this.add(s);let r=new Yn(aa,oa,e,t);r.layers=this.layers,this.add(r);let a=new Yn(aa,oa,e,t);a.layers=this.layers,this.add(a);let l=new Yn(aa,oa,e,t);l.layers=this.layers,this.add(l);let c=new Yn(aa,oa,e,t);c.layers=this.layers,this.add(c);let o=new Yn(aa,oa,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Lc=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ro=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Iy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Gh="\\[\\]\\.:\\/",Py=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",Dy="[^"+Gh.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Ny=/(WCOD+)?/.source.replace("WCOD",Dy),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),ky=new RegExp("^"+Ly+Ny+Fy+Uy+"$"),Oy=["material","materials","bones","map"],rc=["__proto__","constructor","prototype"],xh=class{constructor(e,t,i){let s=i||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},an=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Py,"")}static parseTrackName(e){let t=ky.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Oy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(rc.includes(i)||rc.includes(t.objectIndex)||rc.includes(s)||rc.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let o=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===o){o=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(o!==void 0){if(e[o]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;et("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=xh;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Mw=new Float32Array(1),Qm=new Gt,Co=class{constructor(e,t,i=0,s=1/0){this.ray=new ga(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qm),this}intersectObject(e,t=!0,i=[]){return yh(e,this,i,t),i.sort(eg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)yh(e[s],this,i,t);return i.sort(eg),i}};bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function l0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vy(n){let e=new WeakMap;function t(c,o){let u=c.array,f=c.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(o,h),n.bufferData(o,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,o,u){let f=o.array,d=o.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,f);else{d.sort(s);let h=0;for(let p=1;p<d.length;p++){let g=d[h],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];n.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(n.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,o));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,o),u.version=c.version}}return{get:r,remove:a,update:l}}function Tu(n,e,t){return new Xo(n,{minFilter:Er,generateMipmaps:e,type:In,colorSpace:lo,depthBuffer:t})}function Ca(n,e,t){return new pn({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:On,blending:As,depthTest:!1,depthWrite:!1})}function zg(n){return Ca(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vg(n){return Ca(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function TS(){return Ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function wS(n,e,t,i,s,r){let a=new Je(0),l=s===!0?0:1,c,o,u=null,f=0,d=null,h=new WeakMap,p=null;function g(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let y=S.mapping;(y===ws||y===Ks||y===Fo||y===Uo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(A):S=e.get(S)}return S}function v(A){let S=A.background,y=h.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},h.set(A,y));let T=A.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==T){let U=S.image;if(!(U&&(S.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Jh(n)),y.renderTarget=p.fromTexture(S,T,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function m(A){let S=!1,y=g(A);y===null?M(a,l):y&&y.isColor&&(M(y,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,S){let y=g(S);y&&y.isCubeTexture?(o===void 0&&(o=new wt(new Oi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Cr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(T,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=y,o.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(AS.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(c0),o.material.toneMapped=St.getTransfer(y.colorSpace)!==Ft,(u!==y||f!==y.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new wt(new ns(2,2),new pn({name:"BackgroundMaterial",uniforms:Cr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=St.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function M(A,S){A.getRGB(bu,Hh(n)),t.buffers.color.setClear(bu.r,bu.g,bu.b,S,r)}function b(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,M(a,l)},render:m,addToRenderList:_,dispose:b}}function ES(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function l(N,I,E,L,B){let X=!1,z=f(N,L,E,I);r!==z&&(r=z,o(r.object)),X=h(N,L,E,B),X&&p(N,L,E,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(N,I,E,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function o(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function f(N,I,E,L){let B=L.wireframe===!0,X=i[I.id];X===void 0&&(X={},i[I.id]=X);let z=N.isInstancedMesh===!0?N.id:0,Q=X[z];Q===void 0&&(Q={},X[z]=Q);let F=Q[E.id];F===void 0&&(F={},Q[E.id]=F);let Y=F[B];return Y===void 0&&(Y=d(c()),F[B]=Y),Y}function d(N){let I=[],E=[],L=[];for(let B=0;B<t;B++)I[B]=0,E[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:E,attributeDivisors:L,object:N,attributes:{},index:null}}function h(N,I,E,L){let B=r.attributes,X=I.attributes,z=0,Q=E.getAttributes();for(let F in Q)if(Q[F].location>=0){let fe=B[F],me=X[F];if(me===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(me=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(me=N.instanceColor)),fe===void 0||fe.attribute!==me||me&&fe.data!==me.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function p(N,I,E,L){let B={},X=I.attributes,z=0,Q=E.getAttributes();for(let F in Q)if(Q[F].location>=0){let fe=X[F];fe===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(fe=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(fe=N.instanceColor));let me={};me.attribute=fe,fe&&fe.data&&(me.data=fe.data),B[F]=me,z++}r.attributes=B,r.attributesNum=z,r.index=L}function g(){let N=r.newAttributes;for(let I=0,E=N.length;I<E;I++)N[I]=0}function v(N){m(N,0)}function m(N,I){let E=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;E[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),B[N]!==I&&(n.vertexAttribDivisor(N,I),B[N]=I)}function _(){let N=r.newAttributes,I=r.enabledAttributes;for(let E=0,L=I.length;E<L;E++)I[E]!==N[E]&&(n.disableVertexAttribArray(E),I[E]=0)}function M(N,I,E,L,B,X,z){z===!0?n.vertexAttribIPointer(N,I,E,B,X):n.vertexAttribPointer(N,I,E,L,B,X)}function b(N,I,E,L){g();let B=L.attributes,X=E.getAttributes(),z=I.defaultAttributeValues;for(let Q in X){let F=X[Q];if(F.location>=0){let Y=B[Q];if(Y===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let fe=Y.normalized,me=Y.itemSize,Le=e.get(Y);if(Le===void 0)continue;let ue=Le.buffer,Te=Le.type,Fe=Le.bytesPerElement,je=Te===n.INT||Te===n.UNSIGNED_INT||Y.gpuType===Fc;if(Y.isInterleavedBufferAttribute){let Re=Y.data,Qe=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,qt=Y.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ye=0;Ye<F.locationSize;Ye++)m(F.location+Ye,Re.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ye=0;Ye<F.locationSize;Ye++)v(F.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Ye=0;Ye<F.locationSize;Ye++)M(F.location+Ye,me/F.locationSize,Te,fe,Qe*Fe,(qt+me/F.locationSize*Ye)*Fe,je)}else{if(Y.isInstancedBufferAttribute){for(let Re=0;Re<F.locationSize;Re++)m(F.location+Re,Y.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Re=0;Re<F.locationSize;Re++)v(F.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Re=0;Re<F.locationSize;Re++)M(F.location+Re,me/F.locationSize,Te,fe,me*Fe,me/F.locationSize*Re*Fe,je)}}else if(z!==void 0){let fe=z[Q];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(F.location,fe);break;case 3:n.vertexAttrib3fv(F.location,fe);break;case 4:n.vertexAttrib4fv(F.location,fe);break;default:n.vertexAttrib1fv(F.location,fe)}}}}_()}function A(){U();for(let N in i){let I=i[N];for(let E in I){let L=I[E];for(let B in L){let X=L[B];for(let z in X)u(X[z].object),delete X[z];delete L[B]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let I=i[N.id];for(let E in I){let L=I[E];for(let B in L){let X=L[B];for(let z in X)u(X[z].object),delete X[z];delete L[B]}}delete i[N.id]}function y(N){for(let I in i){let E=i[I];for(let L in E){let B=E[L];if(B[N.id]===void 0)continue;let X=B[N.id];for(let z in X)u(X[z].object),delete X[z];delete B[N.id]}}}function T(N){for(let I in i){let E=i[I],L=N.isInstancedMesh===!0?N.id:0,B=E[L];if(B!==void 0){for(let X in B){let z=B[X];for(let Q in z)u(z[Q].object),delete z[Q];delete B[X]}delete E[L],Object.keys(E).length===0&&delete i[I]}}}function U(){R(),a=!0,r!==s&&(r=s,o(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:v,disableUnusedAttributes:_}}function RS(n,e,t){let i;function s(c){i=c}function r(c,o){n.drawArrays(i,c,o),t.update(o,i,1)}function a(c,o,u){u!==0&&(n.drawArraysInstanced(i,c,o,u),t.update(o,i,u))}function l(c,o,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,u);let d=0;for(let h=0;h<u;h++)d+=o[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function CS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==zi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let T=y===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==li&&y!==vi&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",u=c(o);u!==o&&(it("WebGLRenderer:",o,"not supported, using",u,"instead."),o=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:A,samples:S}}function $S(n){let e=this,t=null,i=0,s=!1,r=!1,a=new pi,l=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,g=f.clipIntersection,v=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!v)r?u(null):o();else{let _=r?0:i,M=_*4,b=m.clippingState||null;c.value=b,b=u(p,d,M,h);for(let A=0;A!==M;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,p){let g=f!==null?f.length:0,v=null;if(g!==0){if(v=c.value,p!==!0||v===null){let m=h+g*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,b=h;M!==g;++M,b+=4)a.copy(f[M]).applyMatrix4(_,l),a.normal.toArray(v,b),v[b+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function FS(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function US(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kS(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${PS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function OS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Fo||h===Uo)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Xo(p.height);return g.fromEquirectangularTexture(n,d),e.set(d,g),d.addEventListener("dispose",o),l(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Fo||h===Uo,g=h===ws||h===Ks;if(p||g){let v=t.get(d),m=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ra(n)),v=p?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{let _=d.image;return p&&_&&_.height>0||g&&_&&c(_)?(i===null&&(i=new Ra(n)),v=p?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function l(d,h){return h===Fo?d.mapping=ws:h===Uo&&(d.mapping=Ks),d}function c(d){let h=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&h++;return h===p}function o(d){let h=d.target;h.removeEventListener("dispose",o);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function BS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wi("WebGLRenderer: "+i+" extension not supported."),s}}}function zS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",l),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let v in g)e.update(g[v],n.ARRAY_BUFFER)}function f(p){let g=p.index,v=p.attributes.position,m=0;if(v===void 0)return;let _=g!==null?g.count:v.count-1,M=v.count>=65535?mo:po,b=new M(Math.ceil(_/3)*6,1),A=b.array;if(g!==null){let y=g.array;m=g.version;for(let T=0,U=0;T<_;T+=3){let R=y[T+0],N=y[T+1],I=y[T+2];A[U++]=R,A[U++]=N,A[U++]=N,A[U++]=I,A[U++]=I,A[U++]=R}}else{m=v.version;for(let y=0,T=0;y<_;y+=3){let U=y+0,R=y+1,N=y+2;A[T++]=U,A[T++]=R,A[T++]=R,A[T++]=N,A[T++]=N,A[T++]=U}}b.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,b)}function d(p){let g=r.get(p);if(g){let v=p.index;v!==null&&g.version<v.version&&f(p)}else f(p);return r.get(p)}function h(){for(let p in s){let g=s[p].deref();g!==void 0&&c(g)}}return{get:o,update:u,getWireframeAttribute:d,dispose:h}}function VS(n,e,t){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function o(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,f*a,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v];t.update(g,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=u}function HS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function GS(n,e,t){let i=new WeakMap,s=new tn;function r(a,l,c){let o=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(l);if(d===void 0||d.count!==f){let U=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let h=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;h===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let b=l.attributes.position.count*M,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*A*4*f),y=new ho(S,b,A,f);y.type=vi,y.needsUpdate=!0;let T=M*4;for(let R=0;R<f;R++){let N=v[R],I=m[R],E=_[R],L=b*A*4*R;for(let B=0;B<N.count;B++){let X=B*T;h===!0&&(s.fromBufferAttribute(N,B),S[L+X+0]=s.x,S[L+X+1]=s.y,S[L+X+2]=s.z,S[L+X+3]=0),p===!0&&(s.fromBufferAttribute(I,B),S[L+X+4]=s.x,S[L+X+5]=s.y,S[L+X+6]=s.z,S[L+X+7]=0),g===!0&&(s.fromBufferAttribute(E,B),S[L+X+8]=s.x,S[L+X+9]=s.y,S[L+X+10]=s.z,S[L+X+11]=E.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new Xe(b,A)},i.set(l,d),l.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let g=0;g<o.length;g++)h+=o[g];let p=l.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function WS(n,e,t,i,s){let r=new WeakMap;function a(o){let u=s.render.frame,f=o.geometry,d=e.get(o,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==u&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,u))),o.isSkinnedMesh){let h=o.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function l(){r=new WeakMap}function c(o){let u=o.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}function XS(n,e,t,i,s,r){let a=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,u=new Sn;u.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let f=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new wt(u,f),h=new Mr(-1,1,1,-1,0,1),p=null,g=null,v=!1,m,_=null,M=[],b=!1,A=performance.now();this.setSize=function(S,y){a.setSize(S,y),l!==null&&l.setSize(S,y),c!==null&&c.setSize(S,y);for(let T=0;T<M.length;T++){let U=M[T];U.setSize&&U.setSize(S,y)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;let y=a.width,T=a.height;M.length>0&&l===null&&(l=new gn(y,T,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new gn(y,T,{type:In,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&M.some(R=>R.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&o===null&&(o=new Ss(y,T),r===!0&&(o.format=ss,o.type=Rr)),a.dispose(),a.depthTexture=U?o:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let R=0;R<M.length;R++){let N=M[R];N.setSize&&N.setSize(y,T),U&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(o)}},this.begin=function(S,y){if(v||S.toneMapping===is&&M.length===0)return!1;if(_=y,y!==null){let T=y.width,U=y.height;(a.width!==T||a.height!==U)&&this.setSize(T,U)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=is,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,v=!0;let y=performance.now(),T=(y-A)/1e3;A=y;let U=a,R=l;for(let N=0;N<M.length;N++){let I=M[N];I.enabled!==!1&&(I.render(S,R,U,T),I.needsSwap!==!1&&(U=R,R=R===l?c:l))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,f.defines={},St.getTransfer(p)===Ft&&(f.defines.SRGB_TRANSFER="");let N=qS[g];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,S.setRenderTarget(_),S.render(d,h),_=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),u.dispose(),f.dispose()}}function $a(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wg[s];if(r===void 0&&(r=new Float32Array(s),Wg[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wu(n,e){let t=qg[e];t===void 0&&(t=new Int32Array(e),qg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function YS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function JS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function ZS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function KS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,i))return;Yg.set(i),n.uniformMatrix2fv(this.addr,!1,Yg),Dn(t,i)}}function QS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,i))return;jg.set(i),n.uniformMatrix3fv(this.addr,!1,jg),Dn(t,i)}}function e1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,i))return;Xg.set(i),n.uniformMatrix4fv(this.addr,!1,Xg),Dn(t,i)}}function t1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function r1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function Eu(n){return n.version===0&&(n.compareFunction=kh,n.needsUpdate=!0),n}function c1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Eu(f0):r=h0,t.setTexture2D(e||r,s)}function u1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||g0,s)}function d1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Eu(p0):r=v0,t.setTextureCube(e||r,s)}function h1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||m0,s)}function f1(n){switch(n){case 5126:return jS;case 35664:return YS;case 35665:return JS;case 35666:return ZS;case 35674:return KS;case 35675:return QS;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return h1}}function p1(n,e){n.uniform1fv(this.addr,e)}function m1(n,e){let t=$a(e,this.size,2);n.uniform2fv(this.addr,t)}function g1(n,e){let t=$a(e,this.size,3);n.uniform3fv(this.addr,t)}function v1(n,e){let t=$a(e,this.size,4);n.uniform4fv(this.addr,t)}function _1(n,e){let t=$a(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function x1(n,e){let t=$a(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function y1(n,e){let t=$a(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b1(n,e){n.uniform1iv(this.addr,e)}function M1(n,e){n.uniform2iv(this.addr,e)}function S1(n,e){n.uniform3iv(this.addr,e)}function T1(n,e){n.uniform4iv(this.addr,e)}function A1(n,e){n.uniform1uiv(this.addr,e)}function w1(n,e){n.uniform2uiv(this.addr,e)}function E1(n,e){n.uniform3uiv(this.addr,e)}function R1(n,e){n.uniform4uiv(this.addr,e)}function C1(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Eu(f0):a=h0;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function $1(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||g0,r[a])}function I1(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Eu(p0):a=v0;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function P1(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||m0,r[a])}function D1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return _1;case 35675:return x1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return w1;case 36295:return E1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}function Jg(n,e){n.seq.push(e),n.map[e.id]=e}function L1(n,e,t){let i=n.name,s=i.length;for(jh.lastIndex=0;;){let r=jh.exec(i),a=jh.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Jg(t,o===void 0?new Zh(l,n,e):new Kh(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new Qh(l),Jg(t,f)),t=f}}}function Zg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function U1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}function k1(n){St._getMatrix(Kg,St.workingColorSpace,n);let e=`mat3( ${Kg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case co:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U1(n.getShaderSource(e),l)}else return r}function O1(n,e){let t=k1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function z1(n,e){let t=B1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function V1(){St.getLuminanceCoefficients(Mu);let n=Mu.x.toFixed(4),e=Mu.y.toFixed(4),t=Mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function G1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function W1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function qo(n){return n!==""}function e0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function t0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ef(n){return n.replace(q1,X1)}function X1(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ef(t)}function n0(n){return n.replace(j1,Y1)}function Y1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Z1(n){return J1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Q1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function tT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eT[n.combine]||"ENVMAP_BLENDING_NONE"}function nT(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=Z1(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Q1(t),f=tT(t),d=H1(t),h=G1(r),p=s.createProgram(),g,v,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(qo).join(`
`),g.length>0&&(g+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(qo).join(`
`),v.length>0&&(v+=`
`)):(g=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),v=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?mt.tonemapping_pars_fragment:"",t.toneMapping!==is?z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,O1("linearToOutputTexel",t.outputColorSpace),V1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),a=ef(a),a=e0(a,t),a=t0(a,t),l=ef(l),l=e0(l,t),l=t0(l,t),a=n0(a),l=n0(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=m+g+a,M=m+v+l,b=Zg(s,s.VERTEX_SHADER,_),A=Zg(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(A)||"",L=N.trim(),B=I.trim(),X=E.trim(),z=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,A);else{let F=Qg(s,b,"vertex"),Y=Qg(s,A,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+F+`
`+Y)}else L!==""?it("WebGLProgram: Program Info Log:",L):(B===""||X==="")&&(Q=!1);Q&&(R.diagnostics={runnable:z,programLog:L,vertexShader:{log:B,prefix:g},fragmentShader:{log:X,prefix:v}})}s.deleteShader(b),s.deleteShader(A),y=new Ea(s,p),T=W1(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,N1)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}function sT(n){return n===Qs||n===Vo||n===Ho}function rT(n,e,t,i,s,r){let a=new fa,l=new tf,c=new Set,o=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,T,U,R,N,I){let E=R.fog,L=N.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||B,X),Q=d[y.type],F=i.precision;y.precision!==null&&(F=i.getMaxPrecision(y.precision),F!==y.precision&&it("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,fe=Y!==void 0?Y.length:0,me=0;L.morphAttributes.position!==void 0&&(me=1),L.morphAttributes.normal!==void 0&&(me=2),L.morphAttributes.color!==void 0&&(me=3);let Le,ue,Te,Fe;if(Q){let De=as[Q];Le=De.vertexShader,ue=De.fragmentShader}else{Le=y.vertexShader,ue=y.fragmentShader;let De=l.getVertexShaderStage(y),pt=l.getFragmentShaderStage(y);l.update(y,De,pt),Te=De.id,Fe=pt.id}let je=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),Qe=N.isInstancedMesh===!0,qt=N.isBatchedMesh===!0,Ye=!!y.map,bt=!!y.matcap,Rt=!!z,ut=Rt&&z.isPMREMTexture===!0,Ht=!!y.aoMap,Ut=!!y.lightMap,Xt=!!y.bumpMap&&y.wireframe===!1,Nt=!!y.normalMap,xn=!!y.displacementMap,Kt=!!y.emissiveMap,Hn=!!y.metalnessMap,Un=!!y.roughnessMap,D=y.anisotropy>0,$=y.clearcoat>0,se=y.diffuseRoughness>0,j=y.dispersion>0,_e=y.retroreflectivity>0,ne=y.iridescence>0,re=y.sheen>0,ee=y.transmission>0,he=D&&!!y.anisotropyMap,P=$&&!!y.clearcoatMap,w=$&&!!y.clearcoatNormalMap,H=$&&!!y.clearcoatRoughnessMap,de=se&&!!y.diffuseRoughnessMap,te=ne&&!!y.iridescenceMap,ye=ne&&!!y.iridescenceThicknessMap,Se=re&&!!y.sheenColorMap,oe=re&&!!y.sheenRoughnessMap,le=!!y.specularMap,Me=!!y.specularColorMap,Oe=!!y.specularIntensityMap,k=ee&&!!y.transmissionMap,ae=ee&&!!y.thicknessMap,ge=!!y.gradientMap,be=!!y.alphaMap,Ce=y.alphaTest>0,Pe=!!y.alphaHash,tt=!!y.extensions,ve=is;y.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(ve=n.toneMapping);let dt=ut?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,We={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Le,fragmentShader:ue,defines:y.defines,customVertexShaderID:Te,customFragmentShaderID:Fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:qt,batchingColor:qt&&N._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&N.instanceColor!==null,instancingMorph:Qe&&N.morphTexture!==null,outputColorSpace:je===null?n.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:bt,envMap:Rt,envMapMode:Rt&&z.mapping,envMapPMREM:ut,envMapMaxLod:ut?dt.length-1:null,envMapSize:ut?dt[0].width:null,aoMap:Ht,lightMap:Ut,bumpMap:Xt,normalMap:Nt,displacementMap:xn,emissiveMap:Kt,normalMapObjectSpace:Nt&&y.normalMapType===wg,normalMapTangentSpace:Nt&&y.normalMapType===xu,packedNormalMap:Nt&&y.normalMapType===xu&&sT(y.normalMap.format),metalnessMap:Hn,roughnessMap:Un,anisotropy:D,anisotropyMap:he,clearcoat:$,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:se,diffuseRoughnessMap:de,dispersion:j,retroreflection:_e,iridescence:ne,iridescenceMap:te,iridescenceThicknessMap:ye,sheen:re,sheenColorMap:Se,sheenRoughnessMap:oe,specularMap:le,specularColorMap:Me,specularIntensityMap:Oe,transmission:ee,transmissionMap:k,thicknessMap:ae,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Aa&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:Ce,alphaHash:Pe,combine:y.combine,mapUv:Ye&&h(y.map.channel),aoMapUv:Ht&&h(y.aoMap.channel),lightMapUv:Ut&&h(y.lightMap.channel),bumpMapUv:Xt&&h(y.bumpMap.channel),normalMapUv:Nt&&h(y.normalMap.channel),displacementMapUv:xn&&h(y.displacementMap.channel),emissiveMapUv:Kt&&h(y.emissiveMap.channel),metalnessMapUv:Hn&&h(y.metalnessMap.channel),roughnessMapUv:Un&&h(y.roughnessMap.channel),anisotropyMapUv:he&&h(y.anisotropyMap.channel),clearcoatMapUv:P&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:oe&&h(y.sheenRoughnessMap.channel),specularMapUv:le&&h(y.specularMap.channel),specularColorMapUv:Me&&h(y.specularColorMap.channel),specularIntensityMapUv:Oe&&h(y.specularIntensityMap.channel),transmissionMapUv:k&&h(y.transmissionMap.channel),thicknessMapUv:ae&&h(y.thicknessMap.channel),alphaMapUv:be&&h(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Nt||D),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ye||be),fog:!!E,useFog:y.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Nt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&St.getTransfer(y.map.colorSpace)===Ft,decodeVideoTextureEmissive:Kt&&y.emissiveMap.isVideoTexture===!0&&St.getTransfer(y.emissiveMap.colorSpace)===Ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jn,flipSided:y.side===On,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function g(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)T.push(U),T.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(v(T,y),m(T,y)),T.push(y.customProgramCacheKey),T.join()}function v(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let T=d[y.type],U;if(T){let R=as[T];U=Rs.clone(R.uniforms)}else U=y.uniforms;return U}function M(y,T){let U=u.get(T);return U!==void 0?++U.usedTimes:(U=new nT(n,T,y,s),o.push(U),u.set(T,U)),U}function b(y){if(--y.usedTimes===0){let T=o.indexOf(y);o[T]=o[o.length-1],o.pop(),u.delete(y.cacheKey),y.destroy()}}function A(y){l.remove(y)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:A,programs:o,dispose:S}}function aT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function oT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function s0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function r0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function l(d,h,p,g,v,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=p,_.materialVariant=a(d),_.groupOrder=g,_.renderOrder=d.renderOrder,_.z=v,_.group=m),e++,_}function c(d,h,p,g,v,m,_){_.reversedDepth===!0&&(v=-v);let M=l(d,h,p,g,v,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function o(d,h,p,g,v,m){let _=l(d,h,p,g,v,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,h){t.length>1&&t.sort(d||oT),i.length>1&&i.sort(h||s0),s.length>1&&s.sort(h||s0)}function f(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:f,sort:u}}function lT(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new r0,n.set(i,[a])):s>=r.length?(a=new r0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function cT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Je};break;case"SpotLight":t={position:new G,direction:new G,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function uT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function hT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fT(n){let e=new cT,t=uT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Gt,a=new Gt;function l(o){let u=0,f=0,d=0,h=0,p=0,g=0,v=0,m=0,_=0,M=0,b=0,A=0,S=0,y=0,T=0,U=0;o.sort(hT);for(let N=0,I=o.length;N<I;N++){let E=o[N],L=E.color,B=E.intensity,X=E.distance,z=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Qs?z=E.shadow.map.texture:z=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=L.r*B,f+=L.g*B,d+=L.b*B;else if(E.isSunLight){let Q=e.get(E);if(Q.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,Y=t.get(E);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=z;let fe=F.getViewportCount();for(let me=0;me<fe;me++)i.sunShadowMatrix[g+me]=F.getMatrix(me),i.sunShadowCascade[g+me]=F._cascadeData[me];g+=fe,p++}i.sun[h]=Q,h++}else if(E.isDirectionalLight){let Q=e.get(E);if(Q.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,Y=t.get(E);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,i.directionalShadow[v]=Y,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=E.shadow.matrix,A++}i.directional[v]=Q,v++}else if(E.isSpotLight){let Q=e.get(E);Q.position.setFromMatrixPosition(E.matrixWorld),Q.color.copy(L).multiplyScalar(B),Q.distance=X,Q.coneCos=Math.cos(E.angle),Q.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),Q.decay=E.decay,i.spot[_]=Q;let F=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,F.updateMatrices(E),E.castShadow&&U++),i.spotLightMatrix[_]=F.matrix,E.castShadow){let Y=t.get(E);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=z,y++}_++}else if(E.isRectAreaLight){let Q=e.get(E);Q.color.copy(L).multiplyScalar(B),Q.halfWidth.set(E.width*.5,0,0),Q.halfHeight.set(0,E.height*.5,0),i.rectArea[M]=Q,M++}else if(E.isPointLight){let Q=e.get(E);if(Q.color.copy(E.color).multiplyScalar(E.intensity),Q.distance=E.distance,Q.decay=E.decay,E.castShadow){let F=E.shadow,Y=t.get(E);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,Y.shadowCameraNear=F.camera.near,Y.shadowCameraFar=F.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=E.shadow.matrix,S++}i.point[m]=Q,m++}else if(E.isHemisphereLight){let Q=e.get(E);Q.skyColor.copy(E.color).multiplyScalar(B),Q.groundColor.copy(E.groundColor).multiplyScalar(B),i.hemi[b]=Q,b++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.sunLength!==h||R.directionalLength!==v||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==b||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==T)&&(i.sun.length=h,i.directional.length=v,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-U,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=U,R.sunLength=h,R.directionalLength=v,R.pointLength=m,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=b,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=T,i.version=dT++)}function c(o,u){let f=0,d=0,h=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let _=0,M=o.length;_<M;_++){let b=o[_];if(b.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(b.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let A=i.rectArea[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let A=i.point[h];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let A=i.hemi[v];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),v++}}}return{setup:l,setupView:c,state:i}}function a0(n){let e=new fT(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){i.push(f)}function c(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function o(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function pT(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new a0(n),e.set(s,[l])):r>=a.length?(l=new a0(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}function xT(n,e,t){let i=new Gs,s=new Xe,r=new Xe,a=new tn,l=new Mc,c=new Sc,o={},u=t.maxTextureSize,f={[Zs]:On,[On]:Zs,[Jn]:Jn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:mT,fragmentShader:gT}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Sn;p.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new wt(p,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let m=this.type;this.render=function(S,y,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===ig&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let U=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),I=n.state;I.setBlending(As),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=m!==this.type;E&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=S.length;L<B;L++){let X=S[L],z=X.shadow;if(z===void 0){it("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=F,z.map===null||E===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ta){if(X.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(s.x,s.y,{format:Qs,type:In,minFilter:ri,magFilter:ri,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new Ss(s.x,s.y,vi),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Ki,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn}else X.isPointLight?(z.map=new Xo(s.x),z.map.depthTexture=new xo(s.x,Bi)):(z.map=new gn(s.x,s.y),z.map.depthTexture=new Ss(s.x,s.y,Bi)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Ki,this.type===Sr?(z.map.depthTexture.compareFunction=F?Uh:Fh,z.map.depthTexture.minFilter=ri,z.map.depthTexture.magFilter=ri):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,T);let fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let me=0;me<Y;me++){let Le=z.getCamera(me);if(X.isPointLight){let ue=z.camera,Te=z.matrix,Fe=X.distance||ue.far;Fe!==ue.far&&(ue.far=Fe,ue.updateProjectionMatrix()),Wo.setFromMatrixPosition(X.matrixWorld),ue.position.copy(Wo),Yh.copy(ue.position),Yh.add(vT[me]),ue.up.copy(_T[me]),ue.lookAt(Yh),ue.updateMatrixWorld(),Te.makeTranslation(-Wo.x,-Wo.y,-Wo.z),o0.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),z._frustum.setFromProjectionMatrix(o0,ue.coordinateSystem,ue.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,me),n.clear();else{me===0&&(n.setRenderTarget(z.map),n.clear());let ue=z.getViewport(me);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),I.viewport(a)}i=z.getFrustum(me),b(y,T,Le,X,fe,this.type)}z.isPointLightShadow!==!0&&this.type===Ta&&_(z,T),z.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(U,R,N)};function _(S,y){let T=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(s.x,s.y,{format:Qs,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,T,d,g,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,T,h,g,null)}function M(S,y,T,U){let R=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?c:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=R.uuid,E=y.uuid,L=o[I];L===void 0&&(L={},o[I]=L);let B=L[E];B===void 0&&(B=R.clone(),L[E]=B,y.addEventListener("dispose",A)),R=B}if(R.visible=y.visible,R.wireframe=y.wireframe,U===Ta?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=n.properties.get(R);I.light=T}return R}function b(S,y,T,U,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ta)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let L=e.update(S),B=S.material;if(Array.isArray(B)){let X=L.groups;for(let z=0,Q=X.length;z<Q;z++){let F=X[z],Y=B[F.materialIndex];if(Y&&Y.visible){let fe=M(S,Y,U,N);S.onBeforeShadow(n,S,y,T,L,fe,F),n.renderBufferDirect(T,null,L,fe,S,F),S.onAfterShadow(n,S,y,T,L,fe,F)}}}else if(B.visible){let X=M(S,B,U,N);S.onBeforeShadow(n,S,y,T,L,X,null),n.renderBufferDirect(T,null,L,X,S,null),S.onAfterShadow(n,S,y,T,L,X,null)}}let E=S.children;for(let L=0,B=E.length;L<B;L++)b(E[L],y,T,U,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(let T in o){let U=o[T],R=S.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function yT(n,e){function t(){let k=!1,ae=new tn,ge=null,be=new tn(0,0,0,0);return{setMask:function(Ce){ge!==Ce&&!k&&(n.colorMask(Ce,Ce,Ce,Ce),ge=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,Pe,tt,ve,dt){dt===!0&&(Ce*=ve,Pe*=ve,tt*=ve),ae.set(Ce,Pe,tt,ve),be.equals(ae)===!1&&(n.clearColor(Ce,Pe,tt,ve),be.copy(ae))},reset:function(){k=!1,ge=null,be.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,ge=null,be=null,Ce=null;return{setReversed:function(Pe){if(ae!==Pe){let tt=e.get("EXT_clip_control");Pe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ae=Pe;let ve=Ce;Ce=null,this.setClear(ve)}},getReversed:function(){return ae},setTest:function(Pe){Pe?Re(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(Pe){ge!==Pe&&!k&&(n.depthMask(Pe),ge=Pe)},setFunc:function(Pe){if(ae&&(Pe=Ug[Pe]),be!==Pe){switch(Pe){case lc:n.depthFunc(n.NEVER);break;case cc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case ca:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case hc:n.depthFunc(n.GEQUAL);break;case fc:n.depthFunc(n.GREATER);break;case pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Pe}},setLocked:function(Pe){k=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,ae&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){k=!1,ge=null,be=null,Ce=null,ae=!1}}}function s(){let k=!1,ae=null,ge=null,be=null,Ce=null,Pe=null,tt=null,ve=null,dt=null;return{setTest:function(We){k||(We?Re(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(We){ae!==We&&!k&&(n.stencilMask(We),ae=We)},setFunc:function(We,De,pt){(ge!==We||be!==De||Ce!==pt)&&(n.stencilFunc(We,De,pt),ge=We,be=De,Ce=pt)},setOp:function(We,De,pt){(Pe!==We||tt!==De||ve!==pt)&&(n.stencilOp(We,De,pt),Pe=We,tt=De,ve=pt)},setLocked:function(We){k=We},setClear:function(We){dt!==We&&(n.clearStencil(We),dt=We)},reset:function(){k=!1,ae=null,ge=null,be=null,Ce=null,Pe=null,tt=null,ve=null,dt=null}}}let r=new t,a=new i,l=new s,c={},o=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],g=null,v=!1,m=null,_=null,M=null,b=null,A=null,S=null,y=null,T=new Je(0,0,0),U=0,R=!1,N=null,I=null,E=null,L=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=Q>=1):F.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=Q>=2);let Y=null,fe={},me=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),ue=new tn().fromArray(me),Te=new tn().fromArray(Le);function Fe(k,ae,ge,be){let Ce=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(k,Pe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<ge;tt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(ae+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Pe}let je={};je[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),je[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),je[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Re(n.DEPTH_TEST),a.setFunc(ca),Nt(!1),xn(Mh),Re(n.CULL_FACE),Ut(As);function Re(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Qe(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function qt(k,ae){return k===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ae&&d[n.READ_FRAMEBUFFER]===ae?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ae),d[n.DRAW_FRAMEBUFFER]=ae,d[n.READ_FRAMEBUFFER]=ae,!0):d[k]===ae?!1:(n.bindFramebuffer(k,ae),d[k]=ae,!0)}function Ye(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),d[k]||null}function bt(k,ae){let ge=p,be=!1;if(k){ge=h.get(ae),ge===void 0&&(ge=[],h.set(ae,ge));let Ce=k.textures;if(ge.length!==Ce.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,tt=Ce.length;Pe<tt;Pe++)ge[Pe]=n.COLOR_ATTACHMENT0+Pe;ge.length=Ce.length,be=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,be=!0);be&&n.drawBuffers(ge)}function Rt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let ut={[Ar]:n.FUNC_ADD,[rg]:n.FUNC_SUBTRACT,[ag]:n.FUNC_REVERSE_SUBTRACT};ut[og]=n.MIN,ut[lg]=n.MAX;let Ht={[cg]:n.ZERO,[ug]:n.ONE,[dg]:n.SRC_COLOR,[Ah]:n.SRC_ALPHA,[vg]:n.SRC_ALPHA_SATURATE,[mg]:n.DST_COLOR,[fg]:n.DST_ALPHA,[hg]:n.ONE_MINUS_SRC_COLOR,[wh]:n.ONE_MINUS_SRC_ALPHA,[gg]:n.ONE_MINUS_DST_COLOR,[pg]:n.ONE_MINUS_DST_ALPHA,[_g]:n.CONSTANT_COLOR,[xg]:n.ONE_MINUS_CONSTANT_COLOR,[yg]:n.CONSTANT_ALPHA,[bg]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(k,ae,ge,be,Ce,Pe,tt,ve,dt,We){if(k===As){v===!0&&(Qe(n.BLEND),v=!1);return}if(v===!1&&(Re(n.BLEND),v=!0),k!==sg){if(k!==m||We!==R){if((_!==Ar||A!==Ar)&&(n.blendEquation(n.FUNC_ADD),_=Ar,A=Ar),We)switch(k){case Aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",k);break}else switch(k){case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",k);break}M=null,b=null,S=null,y=null,T.set(0,0,0),U=0,m=k,R=We}return}Ce=Ce||ae,Pe=Pe||ge,tt=tt||be,(ae!==_||Ce!==A)&&(n.blendEquationSeparate(ut[ae],ut[Ce]),_=ae,A=Ce),(ge!==M||be!==b||Pe!==S||tt!==y)&&(n.blendFuncSeparate(Ht[ge],Ht[be],Ht[Pe],Ht[tt]),M=ge,b=be,S=Pe,y=tt),(ve.equals(T)===!1||dt!==U)&&(n.blendColor(ve.r,ve.g,ve.b,dt),T.copy(ve),U=dt),m=k,R=!1}function Xt(k,ae){k.side===Jn?Qe(n.CULL_FACE):Re(n.CULL_FACE);let ge=k.side===On;ae&&(ge=!ge),Nt(ge),k.blending===Aa&&k.transparent===!1?Ut(As):Ut(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let be=k.stencilWrite;l.setTest(be),be&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Hn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(k){N!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),N=k)}function xn(k){k!==tg?(Re(n.CULL_FACE),k!==I&&(k===Mh?n.cullFace(n.BACK):k===ng?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),I=k}function Kt(k){k!==E&&(z&&n.lineWidth(k),E=k)}function Hn(k,ae,ge){k?(Re(n.POLYGON_OFFSET_FILL),(L!==ae||B!==ge)&&(L=ae,B=ge,a.getReversed()&&(ae=-ae,ge=-ge),n.polygonOffset(ae,ge))):Qe(n.POLYGON_OFFSET_FILL)}function Un(k){k?Re(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function D(k){k===void 0&&(k=n.TEXTURE0+X-1),Y!==k&&(n.activeTexture(k),Y=k)}function $(k,ae,ge){ge===void 0&&(Y===null?ge=n.TEXTURE0+X-1:ge=Y);let be=fe[ge];be===void 0&&(be={type:void 0,texture:void 0},fe[ge]=be),(be.type!==k||be.texture!==ae)&&(Y!==ge&&(n.activeTexture(ge),Y=ge),n.bindTexture(k,ae||je[k]),be.type=k,be.texture=ae)}function se(){let k=fe[Y];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function j(){try{n.compressedTexImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function ne(){try{n.texSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function re(){try{n.texSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function P(){try{n.texStorage2D(...arguments)}catch(k){et("WebGLState:",k)}}function w(){try{n.texStorage3D(...arguments)}catch(k){et("WebGLState:",k)}}function H(){try{n.texImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function de(){try{n.texImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function te(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function ye(k,ae){f[k]!==ae&&(n.pixelStorei(k,ae),f[k]=ae)}function Se(k){ue.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ue.copy(k))}function oe(k){Te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Te.copy(k))}function le(k,ae){let ge=o.get(ae);ge===void 0&&(ge=new WeakMap,o.set(ae,ge));let be=ge.get(k);be===void 0&&(be=n.getUniformBlockIndex(ae,k.name),n.uniformBlockBinding(ae,be,be),ge.set(k,be))}function Me(k,ae,ge){let Ce=o.get(ae).get(k);c[Ce]!==ge&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,ge),c[Ce]=ge)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,fe={},d={},c={},h=new WeakMap,p=[],g=null,v=!1,m=null,_=null,M=null,b=null,A=null,S=null,y=null,T=new Je(0,0,0),U=0,R=!1,N=null,I=null,E=null,L=null,B=null,ue.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Re,disable:Qe,bindFramebuffer:qt,getBoundFramebuffer:Ye,drawBuffers:bt,useProgram:Rt,setBlending:Ut,setMaterial:Xt,setFlipSided:Nt,setCullFace:xn,setLineWidth:Kt,setPolygonOffset:Hn,setScissorTest:Un,activeTexture:D,bindTexture:$,unbindTexture:se,compressedTexImage2D:j,compressedTexImage3D:_e,texImage2D:H,texImage3D:de,pixelStorei:ye,getParameter:te,updateUBOMapping:le,uniformBlockBinding:Me,texStorage2D:P,texStorage3D:w,texSubImage2D:ne,texSubImage3D:re,compressedTexSubImage2D:ee,compressedTexSubImage3D:he,scissor:Se,viewport:oe,reset:Oe}}function bT(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Xe,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,g=new FinalizationRegistry(P=>p.delete(P)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return v?new OffscreenCanvas(P,w):uo("canvas")}function _(P,w,H){let de=1,te=he(P);if((te.width>H||te.height>H)&&(de=H/Math.max(te.width,te.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ye=Math.floor(de*te.width),Se=Math.floor(de*te.height);d===void 0&&(d=m(ye,Se));let oe=w?m(ye,Se):d;return oe.width=ye,oe.height=Se,oe.getContext("2d").drawImage(P,0,0,ye,Se),it("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ye+"x"+Se+")."),oe}else return"data"in P&&it("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function M(P){return P.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,w,H,de,te,ye=!1){if(P!==null){if(n[P]!==void 0)return n[P];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;de&&(Se=e.get("EXT_texture_norm16"),Se||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=w;if(w===n.RED&&(H===n.FLOAT&&(oe=n.R32F),H===n.HALF_FLOAT&&(oe=n.R16F),H===n.UNSIGNED_BYTE&&(oe=n.R8),H===n.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),H===n.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.R8UI),H===n.UNSIGNED_SHORT&&(oe=n.R16UI),H===n.UNSIGNED_INT&&(oe=n.R32UI),H===n.BYTE&&(oe=n.R8I),H===n.SHORT&&(oe=n.R16I),H===n.INT&&(oe=n.R32I)),w===n.RG&&(H===n.FLOAT&&(oe=n.RG32F),H===n.HALF_FLOAT&&(oe=n.RG16F),H===n.UNSIGNED_BYTE&&(oe=n.RG8),H===n.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),H===n.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RG8UI),H===n.UNSIGNED_SHORT&&(oe=n.RG16UI),H===n.UNSIGNED_INT&&(oe=n.RG32UI),H===n.BYTE&&(oe=n.RG8I),H===n.SHORT&&(oe=n.RG16I),H===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),H===n.UNSIGNED_INT&&(oe=n.RGB32UI),H===n.BYTE&&(oe=n.RGB8I),H===n.SHORT&&(oe=n.RGB16I),H===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),H===n.UNSIGNED_INT&&(oe=n.RGBA32UI),H===n.BYTE&&(oe=n.RGBA8I),H===n.SHORT&&(oe=n.RGBA16I),H===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),H===n.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),w===n.RGBA){let le=ye?co:St.getTransfer(te);H===n.FLOAT&&(oe=n.RGBA32F),H===n.HALF_FLOAT&&(oe=n.RGBA16F),H===n.UNSIGNED_BYTE&&(oe=le===Ft?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),H===n.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function y(P,w){let H;return P?w===null||w===Bi||w===Rr?H=n.DEPTH24_STENCIL8:w===vi?H=n.DEPTH32F_STENCIL8:w===wa&&(H=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===Rr?H=n.DEPTH_COMPONENT24:w===vi?H=n.DEPTH_COMPONENT32F:w===wa&&(H=n.DEPTH_COMPONENT16),H}function T(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function U(P){let w=new WeakRef(P);i.get(P).__ref=w,p.add(w),g.register(P,w,w)}function R(P){let w=i.get(P).__ref;w!==void 0&&(p.delete(w),g.unregister(w))}function N(P){E(P.target)}function I(P){L(P.target)}function E(P){P.removeEventListener("dispose",N),R(P),X(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function L(P){P.removeEventListener("dispose",I),R(P),Q(P)}function B(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):E(w))}p.clear(),f.clear()}function X(P){let w=i.get(P);if(w.__webglInit===void 0)return;let H=P.source,de=h.get(H);if(de){let te=de[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&z(P),Object.keys(de).length===0&&h.delete(H)}i.remove(P)}function z(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let H=P.source,de=h.get(H);delete de[w.__cacheKey],a.memory.textures--}function Q(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&E(H),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ye=0;ye<w.__webglFramebuffer[te].length;ye++)n.deleteFramebuffer(w.__webglFramebuffer[te][ye]);else n.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)n.deleteFramebuffer(w.__webglFramebuffer[te]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=P.textures;for(let te=0,ye=de.length;te<ye;te++){let Se=i.get(de[te]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(de[te])}i.remove(P)}let F=0;function Y(){F=0}function fe(){return F}function me(P){F=P}function Le(){let P=F;return P>=s.maxTextures&&it("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function ue(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Te(P,w){let H=i.get(P);if(P.isVideoTexture&&re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let de=P.image;if(de===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function Fe(P,w){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ut(H,P,w);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function je(P,w){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ut(H,P,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function Re(P,w){let H=i.get(P);if(P.version>0&&H.__version!==P.version){Xt(H,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let Qe={[xr]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},qt={[cn]:n.NEAREST,[Nc]:n.NEAREST_MIPMAP_NEAREST,[Ch]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Tg]:n.LINEAR_MIPMAP_NEAREST,[Er]:n.LINEAR_MIPMAP_LINEAR},Ye={[Rg]:n.NEVER,[kh]:n.ALWAYS,[Cg]:n.LESS,[Fh]:n.LEQUAL,[$g]:n.EQUAL,[Uh]:n.GEQUAL,[Ig]:n.GREATER,[Pg]:n.NOTEQUAL};function bt(P,w){let H=w.magFilter,de=w.minFilter;if(w.type===vi&&w.format!==Ki&&w.format!==ss&&e.has("OES_texture_float_linear")===!1&&((H!==cn||de!==cn&&de!==Nc)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=cn,de=de!==cn&&de!==ri&&w.mipmaps.length>0?Nc:cn),n.texParameteri(P,n.TEXTURE_WRAP_S,Qe[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Qe[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Qe[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,qt[H]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,qt[de]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Ch&&w.minFilter!==Er||w.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",N),U(w));let de=w.source,te=h.get(de);te===void 0&&(te={},h.set(de,te));let ye=ue(w);if(ye!==P.__cacheKey){te[ye]===void 0&&(te[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[ye].usedTimes++;let Se=te[P.__cacheKey];Se!==void 0&&(te[P.__cacheKey].usedTimes--,Se.usedTimes===0&&z(w)),P.__cacheKey=ye,P.__webglTexture=te[ye].texture}return H}function ut(P,w,H){return Math.floor(Math.floor(P/H)/w)}function Ht(P,w,H,de){let ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,de,w.data);else{ye.sort((Oe,k)=>Oe.start-k.start);let Se=0;for(let Oe=1;Oe<ye.length;Oe++){let k=ye[Se],ae=ye[Oe],ge=k.start+k.count,be=ut(ae.start,w.width,4),Ce=ut(k.start,w.width,4);ae.start<=ge+1&&be===Ce&&ut(ae.start+ae.count-1,w.width,4)===be?k.count=Math.max(k.count,ae.start+ae.count-k.start):(++Se,ye[Se]=ae)}ye.length=Se+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Oe=0,k=ye.length;Oe<k;Oe++){let ae=ye[Oe],ge=Math.floor(ae.start/4),be=Math.ceil(ae.count/4),Ce=ge%w.width,Pe=Math.floor(ge/w.width),tt=be,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,Ce,Pe,tt,ve,H,de,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Ut(P,w,H){let de=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=n.TEXTURE_3D);let te=Rt(P,w),ye=w.source;t.bindTexture(de,P.__webglTexture,n.TEXTURE0+H);let Se=i.get(ye);if(ye.version!==Se.__version||te===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ve=St.getPrimaries(St.workingColorSpace),dt=w.colorSpace===Es?null:St.getPrimaries(w.colorSpace),We=w.colorSpace===Es||ve===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let le=_(w.image,!1,s.maxTextureSize);le=ee(w,le);let Me=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),k=S(w.internalFormat,Me,Oe,w.normalized,w.colorSpace,w.isVideoTexture);bt(de,w);let ae,ge=w.mipmaps,be=w.isVideoTexture!==!0,Ce=Se.__version===void 0||te===!0,Pe=ye.dataReady,tt=T(w,le);if(w.isDepthTexture)k=y(w.format===ss,w.type),Ce&&(be?t.texStorage2D(n.TEXTURE_2D,1,k,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,k,le.width,le.height,0,Me,Oe,null));else if(w.isDataTexture)if(ge.length>0){be&&Ce&&t.texStorage2D(n.TEXTURE_2D,tt,k,ge[0].width,ge[0].height);for(let ve=0,dt=ge.length;ve<dt;ve++)ae=ge[ve],be?Pe&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ae.width,ae.height,Me,Oe,ae.data):t.texImage2D(n.TEXTURE_2D,ve,k,ae.width,ae.height,0,Me,Oe,ae.data);w.generateMipmaps=!1}else be?(Ce&&t.texStorage2D(n.TEXTURE_2D,tt,k,le.width,le.height),Pe&&Ht(w,le,Me,Oe)):t.texImage2D(n.TEXTURE_2D,0,k,le.width,le.height,0,Me,Oe,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,k,ge[0].width,ge[0].height,le.depth);for(let ve=0,dt=ge.length;ve<dt;ve++)if(ae=ge[ve],w.format!==zi)if(Me!==null)if(be){if(Pe)if(w.layerUpdates.size>0){let We=qh(ae.width,ae.height,w.format,w.type);for(let De of w.layerUpdates){let pt=ae.data.subarray(De*We/ae.data.BYTES_PER_ELEMENT,(De+1)*We/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,De,ae.width,ae.height,1,Me,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Me,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,k,ae.width,ae.height,le.depth,0,ae.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Me,Oe,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,k,ae.width,ae.height,le.depth,0,Me,Oe,ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&Ce&&t.texStorage2D(n.TEXTURE_2D,tt,k,ge[0].width,ge[0].height);for(let ve=0,dt=ge.length;ve<dt;ve++)ae=ge[ve],w.format!==zi?Me!==null?be?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,ae.width,ae.height,Me,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,k,ae.width,ae.height,0,ae.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Pe&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ae.width,ae.height,Me,Oe,ae.data):t.texImage2D(n.TEXTURE_2D,ve,k,ae.width,ae.height,0,Me,Oe,ae.data)}else if(w.isDataArrayTexture)if(be){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,k,le.width,le.height,le.depth),Pe)if(w.layerUpdates.size>0){let ve=qh(le.width,le.height,w.format,w.type);for(let dt of w.layerUpdates){let We=le.data.subarray(dt*ve/le.data.BYTES_PER_ELEMENT,(dt+1)*ve/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,le.width,le.height,1,Me,Oe,We)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,Oe,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,le.width,le.height,le.depth,0,Me,Oe,le.data);else if(w.isData3DTexture)be?(Ce&&t.texStorage3D(n.TEXTURE_3D,tt,k,le.width,le.height,le.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,Oe,le.data)):t.texImage3D(n.TEXTURE_3D,0,k,le.width,le.height,le.depth,0,Me,Oe,le.data);else if(w.isFramebufferTexture){if(Ce)if(be)t.texStorage2D(n.TEXTURE_2D,tt,k,le.width,le.height);else{let ve=le.width,dt=le.height;for(let We=0;We<tt;We++)t.texImage2D(n.TEXTURE_2D,We,k,ve,dt,0,Me,Oe,null),ve>>=1,dt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ve=n.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==ve){ve.appendChild(le),f.add(w),ve.onpaint=pt=>{let yn=pt.changedElements;for(let Pi of f)yn.includes(Pi.image)&&(Pi.needsUpdate=!0)},ve.requestPaint();return}let dt;try{dt=ve.getElementImageDefaultSize(le)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;ve.requestPaint();return}let We=Math.ceil(dt.width),De=Math.ceil(dt.height);if(We===0||De===0)return;(Ce||P.__width!==We||P.__height!==De)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,We,De,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=We,P.__height=De),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,le,{width:We,height:De}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(be&&Ce){let ve=he(ge[0]);t.texStorage2D(n.TEXTURE_2D,tt,k,ve.width,ve.height)}for(let ve=0,dt=ge.length;ve<dt;ve++)ae=ge[ve],be?Pe&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Me,Oe,ae):t.texImage2D(n.TEXTURE_2D,ve,k,Me,Oe,ae);w.generateMipmaps=!1}else if(be){if(Ce){let ve=he(le);t.texStorage2D(n.TEXTURE_2D,tt,k,ve.width,ve.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Oe,le)}else t.texImage2D(n.TEXTURE_2D,0,k,Me,Oe,le);M(w)&&w.mipmapsAutoUpdate===!0&&b(de),Se.__version=ye.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Xt(P,w,H){if(w.image.length!==6)return;let de=Rt(P,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);let ye=i.get(te);if(te.version!==ye.__version||de===!0){t.activeTexture(n.TEXTURE0+H);let Se=St.getPrimaries(St.workingColorSpace),oe=w.colorSpace===Es?null:St.getPrimaries(w.colorSpace),le=w.colorSpace===Es||Se===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,Oe=w.image[0]&&w.image[0].isDataTexture,k=[];for(let De=0;De<6;De++)!Me&&!Oe?k[De]=_(w.image[De],!0,s.maxCubemapSize):k[De]=Oe?w.image[De].image:w.image[De],k[De]=ee(w,k[De]);let ae=k[0],ge=r.convert(w.format,w.colorSpace),be=r.convert(w.type),Ce=S(w.internalFormat,ge,be,w.normalized,w.colorSpace),Pe=w.isVideoTexture!==!0,tt=ye.__version===void 0||de===!0,ve=te.dataReady,dt=T(w,ae);bt(n.TEXTURE_CUBE_MAP,w);let We;if(w.isDepthTexture){if(Ce=y(w.format===ss,w.type),tt)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,ae.width,ae.height);else for(let De=0;De<6;De++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,ae.width,ae.height,0,ge,be,null)}else if(Me){Pe&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Ce,ae.width,ae.height);for(let De=0;De<6;De++){We=k[De].mipmaps;for(let pt=0;pt<We.length;pt++){let yn=We[pt];w.format!==zi?ge!==null?Pe?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,0,0,yn.width,yn.height,ge,yn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,Ce,yn.width,yn.height,0,yn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,0,0,yn.width,yn.height,ge,be,yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,Ce,yn.width,yn.height,0,ge,be,yn.data)}}}else{if(We=w.mipmaps,Pe&&tt){We.length>0&&dt++;let De=he(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Ce,De.width,De.height)}for(let De=0;De<6;De++)if(Oe){Pe?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,k[De].width,k[De].height,ge,be,k[De].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,k[De].width,k[De].height,0,ge,be,k[De].data);for(let pt=0;pt<We.length;pt++){let Pi=We[pt].image[De].image;Pe?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,0,0,Pi.width,Pi.height,ge,be,Pi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,Ce,Pi.width,Pi.height,0,ge,be,Pi.data)}}else{Pe?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ge,be,k[De]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,ge,be,k[De]);for(let pt=0;pt<We.length;pt++){let yn=We[pt];Pe?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,0,0,ge,be,yn.image[De]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,Ce,ge,be,yn.image[De])}}}M(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ye.__version=te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Nt(P,w,H,de,te,ye){let Se=r.convert(H.format,H.colorSpace),oe=r.convert(H.type),le=S(H.internalFormat,Se,oe,H.normalized,H.colorSpace),Me=i.get(w),Oe=i.get(H);if(Oe.__renderTarget=w,!Me.__hasExternalTextures){let k=Math.max(1,w.width>>ye),ae=Math.max(1,w.height>>ye);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ye,le,k,ae,w.depth,0,Se,oe,null):t.texImage2D(te,ye,le,k,ae,0,Se,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ne(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,Oe.__webglTexture,0,_e(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,te,Oe.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(P,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let de=w.depthTexture,te=de&&de.isDepthTexture?de.type:null,ye=y(w.stencilBuffer,te),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ne(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(w),ye,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(w),ye,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ye,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{let de=w.textures;for(let te=0;te<de.length;te++){let ye=de[te],Se=r.convert(ye.format,ye.colorSpace),oe=r.convert(ye.type),le=S(ye.internalFormat,Se,oe,ye.normalized,ye.colorSpace);ne(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(w),le,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(P,w,H){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(w.depthTexture);te.__renderTarget=w;let ye=de?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ye.width!==w.width||ye.height!==w.height)&&(ye.width=w.width,ye.height=w.height,w.depthTexture.needsUpdate=!0),de?Re(w.depthTexture,0):Te(w.depthTexture,0);let Se=te.__webglTexture,oe=_e(w),le=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,Me=w.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ki)ne(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Me,le,Se,0);else if(w.depthTexture.format===ss)ne(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Me,le,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Hn(P){let w=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",te)};de.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=de}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let de=0;de<6;de++)Kt(w.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?Kt(w.__webglFramebuffer[0],P,0):Kt(w.__webglFramebuffer,P,0);else if(H){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=n.createRenderbuffer(),xn(w.__webglDepthbuffer[de],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),xn(w.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(P,w,H){let de=i.get(P);w!==void 0&&Nt(de.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Hn(P)}function D(P){let w=P.texture,H=i.get(P),de=i.get(w);P.addEventListener("dispose",I),U(P);let te=P.textures,ye=P.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=w.version,a.memory.textures++),ye){H.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0){H.__webglFramebuffer[oe]=[];for(let le=0;le<w.mipmaps.length;le++)H.__webglFramebuffer[oe][le]=n.createFramebuffer()}else H.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let oe=0;oe<w.mipmaps.length;oe++)H.__webglFramebuffer[oe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Se)for(let oe=0,le=te.length;oe<le;oe++){let Me=i.get(te[oe]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ne(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let oe=0;oe<te.length;oe++){let le=te[oe];H.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[oe]);let Me=r.convert(le.format,le.colorSpace),Oe=r.convert(le.type),k=S(le.internalFormat,Me,Oe,le.normalized,le.colorSpace,P.isXRRenderTarget===!0),ae=_e(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,k,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,H.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),xn(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),bt(n.TEXTURE_CUBE_MAP,w);for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Nt(H.__webglFramebuffer[oe][le],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else Nt(H.__webglFramebuffer[oe],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);M(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let oe=0,le=te.length;oe<le;oe++){let Me=te[oe],Oe=i.get(Me),k=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),bt(k,Me),Nt(H.__webglFramebuffer,P,Me,n.COLOR_ATTACHMENT0+oe,k,0),M(Me)&&b(k)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,de.__webglTexture),bt(oe,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Nt(H.__webglFramebuffer[le],P,w,n.COLOR_ATTACHMENT0,oe,le);else Nt(H.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,oe,0);M(w)?b(oe):w.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Hn(P)}function $(P){let w=P.textures;for(let H=0,de=w.length;H<de;H++){let te=w[H];if(M(te)&&te.mipmapsAutoUpdate===!0){let ye=A(P),Se=i.get(te).__webglTexture;t.bindTexture(ye,Se),b(ye),t.unbindTexture()}}}let se=[];function j(P){if(P.samples>0){if(ne(P)===!1){let w=P.textures,H=P.width,de=P.height,te=n.COLOR_BUFFER_BIT,ye=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),oe=w.length>1;if(oe)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Oe=i.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,H,de,0,0,H,de,te,n.NEAREST),c===!0&&(se.length=0,se.push(n.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&se.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Oe=i.get(w[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function _e(P){return Math.min(s.maxSamples,P.samples)}function ne(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function re(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ee(P,w){let H=P.colorSpace,de=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==lo&&H!==Es&&(St.getTransfer(H)===Ft?(de!==zi||te!==li)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",H)),w}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(o.width=P.naturalWidth||P.width,o.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(o.width=P.displayWidth,o.height=P.displayHeight):(o.width=P.width,o.height=P.height),o}this.allocateTextureUnit=Le,this.resetTextureUnits=Y,this.getTextureUnits=fe,this.setTextureUnits=me,this.setTexture2D=Te,this.setTexture2DArray=Fe,this.setTexture3D=je,this.setTextureCube=Re,this.rebindTextures=Un,this.setupRenderTarget=D,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Hn,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=ne,this.dispose=B}function MT(n,e){function t(i,s=Es){let r,a=St.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return n.BYTE;if(i===Ih)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===zi)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===Oc)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===zc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===ko||i===Oo||i===Bo||i===zo)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Gc||i===Wc||i===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===jc||i===Yc||i===Jc||i===Zc||i===Vo||i===Kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xc||i===jc)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jc)return r.COMPRESSED_R11_EAC;if(i===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qc||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===uu||i===du||i===hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===iu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===su)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ru)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===au)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ou)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===du)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fu||i===pu||i===mu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fu)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gu||i===vu||i===Ho||i===_u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function wT(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Hh(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,_,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(v,m):m.isMeshLambertMaterial?(r(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(v,m),f(v,m)):m.isMeshPhongMaterial?(r(v,m),u(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(v,m),d(v,m),m.isMeshPhysicalMaterial&&h(v,m,b)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),g(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&l(v,m)):m.isPointsMaterial?c(v,m,_,M):m.isSpriteMaterial?o(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===On&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===On&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,b=_.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(AT.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(_0),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function l(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,_,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*_,v.scale.value=M*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function h(v,m,_){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function g(v,m){let _=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ET(n,e,t,i){let s={},r={};function a(_,M){let b=M.program;i.uniformBlockBinding(_,b,s[_.id])}function l(_,M){let b=s[_.id];b===void 0&&(p(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",v));let A=M.program;i.updateUBOMapping(_,A);let S=e.render.frame;r[_.id]!==S&&(o(_),r[_.id]=S)}function c(_){let M=n.createBuffer(),b=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function o(_){let M=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,y=b.length;S<y;S++){let T=b[S];if(Array.isArray(T))for(let U=0,R=T.length;U<R;U++)u(T[U],S,U,A);else u(T,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,b,A){if(d(_,M,b,A)===!0){let S=_.__offset,y=_.value;if(Array.isArray(y)){let T=0;for(let U=0;U<y.length;U++){let R=y[U],N=g(R,!0);f(R,_.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function f(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function d(_,M,b,A){let S=_.value,y=M+"_"+b;if(Array.isArray(S)){A[y]===void 0&&(A[y]=[]);let T=A[y],U=!1;for(let R=0;R<S.length;R++)h(S[R],T,R)===!0&&(U=!0);return U}return h(S,A,y)}function h(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let A=M[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let M=_.uniforms,b=0,A=16;for(let y=0,T=M.length;y<T;y++){let U=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,N=U.length;R<N;R++){let I=U[R],E=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[y])||Array.isArray(I.value),B=b;for(let z=0,Q=E.length;z<Q;z++){let F=E[z],Y=g(F,L),fe=b%A,me=fe%Y.boundary,Le=fe+me;b+=me,Le!==0&&A-Le<Y.storage&&(b+=A-Le),z===0&&(B=b),b+=Y.storage}let X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((b-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let S=b%A;return S>0&&(b+=A-S),_.__size=b,_.__cache={},this}function g(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):it("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function v(_){let M=_.target;M.removeEventListener("dispose",v),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:m}}function CT(){return rs===null&&(rs=new go(RT,16,16,Qs,In),rs.name="DFG_LUT",rs.minFilter=ri,rs.magFilter=ri,rs.wrapS=Zi,rs.wrapT=Zi,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Hy,Gy,Wy,qy,Xy,jy,Yy,Jy,Zy,Ky,Qy,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,ub,db,hb,fb,pb,mb,gb,vb,_b,xb,yb,bb,Mb,Sb,Tb,Ab,wb,Eb,Rb,Cb,$b,Ib,Pb,Db,Lb,Nb,Fb,Ub,kb,Ob,Bb,zb,Vb,Hb,Gb,Wb,qb,Xb,jb,Yb,Jb,Zb,Kb,Qb,eM,tM,nM,iM,sM,rM,aM,oM,lM,cM,uM,dM,hM,fM,pM,mM,gM,vM,_M,xM,yM,bM,MM,SM,TM,AM,wM,EM,RM,CM,$M,IM,PM,DM,LM,NM,FM,UM,kM,OM,BM,zM,VM,HM,GM,WM,qM,XM,jM,YM,JM,ZM,KM,QM,eS,tS,nS,iS,sS,rS,aS,oS,lS,cS,uS,dS,hS,fS,pS,mS,gS,vS,_S,xS,yS,bS,mt,Xo,Su,MS,Hg,SS,Jh,Ne,as,bu,AS,c0,Gg,IS,PS,u0,d0,DS,LS,NS,Ra,qS,h0,f0,p0,m0,g0,v0,Wg,qg,Xg,jg,Yg,Zh,Kh,Qh,jh,Ea,N1,F1,Kg,B1,Mu,q1,j1,J1,K1,eT,iT,tf,nf,dT,mT,gT,vT,_T,o0,Wo,Yh,ST,TT,sf,rf,AT,_0,RT,rs,Au,Ri=He(()=>{Xh();Xh();Hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Jy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ib=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,pb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_b="gl_FragColor = linearToOutputTexel( gl_FragColor );",xb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ab=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Db=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ub=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ob=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,zb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,oM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_M=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,EM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,RM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,PM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,FM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,UM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,BM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,VM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,YM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,JM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ZM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,iS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,oS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,uS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_S=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mt={alphahash_fragment:Hy,alphahash_pars_fragment:Gy,alphamap_fragment:Wy,alphamap_pars_fragment:qy,alphatest_fragment:Xy,alphatest_pars_fragment:jy,aomap_fragment:Yy,aomap_pars_fragment:Jy,batching_pars_vertex:Zy,batching_vertex:Ky,begin_vertex:Qy,beginnormal_vertex:eb,bsdfs:tb,iridescence_fragment:nb,bumpmap_pars_fragment:ib,clipping_planes_fragment:sb,clipping_planes_pars_fragment:rb,clipping_planes_pars_vertex:ab,clipping_planes_vertex:ob,color_fragment:lb,color_pars_fragment:cb,color_pars_vertex:ub,color_vertex:db,common:hb,defaultnormal_vertex:fb,displacementmap_pars_vertex:pb,displacementmap_vertex:mb,emissivemap_fragment:gb,emissivemap_pars_fragment:vb,colorspace_fragment:_b,colorspace_pars_fragment:xb,envmap_fragment:yb,envmap_common_pars_fragment:bb,envmap_pars_fragment:Mb,envmap_pars_vertex:Sb,envmap_physical_pars_fragment:Lb,envmap_vertex:Tb,fog_vertex:Ab,fog_pars_vertex:wb,fog_fragment:Eb,fog_pars_fragment:Rb,gradientmap_pars_fragment:Cb,lightmap_pars_fragment:$b,lights_lambert_fragment:Ib,lights_lambert_pars_fragment:Pb,lights_pars_begin:Db,lights_toon_fragment:Nb,lights_toon_pars_fragment:Fb,lights_phong_fragment:Ub,lights_phong_pars_fragment:kb,lights_physical_fragment:Ob,lights_physical_pars_fragment:Bb,lights_fragment_begin:zb,lights_fragment_maps:Vb,lights_fragment_end:Hb,lightprobes_pars_fragment:Gb,logdepthbuf_fragment:Wb,logdepthbuf_pars_fragment:qb,logdepthbuf_pars_vertex:Xb,logdepthbuf_vertex:jb,map_fragment:Yb,map_pars_fragment:Jb,map_particle_fragment:Zb,map_particle_pars_fragment:Kb,metalnessmap_fragment:Qb,metalnessmap_pars_fragment:eM,morphinstance_vertex:tM,morphcolor_vertex:nM,morphnormal_vertex:iM,morphtarget_pars_vertex:sM,morphtarget_vertex:rM,normal_fragment_begin:aM,normal_fragment_maps:oM,normal_pars_fragment:lM,normal_pars_vertex:cM,normal_vertex:uM,normalmap_pars_fragment:dM,clearcoat_normal_fragment_begin:hM,clearcoat_normal_fragment_maps:fM,clearcoat_pars_fragment:pM,iridescence_pars_fragment:mM,opaque_fragment:gM,packing:vM,premultiplied_alpha_fragment:_M,project_vertex:xM,dithering_fragment:yM,dithering_pars_fragment:bM,roughnessmap_fragment:MM,roughnessmap_pars_fragment:SM,shadowmap_pars_fragment:TM,shadowmap_pars_vertex:AM,shadowmap_vertex:wM,shadowmask_pars_fragment:EM,skinbase_vertex:RM,skinning_pars_vertex:CM,skinning_vertex:$M,skinnormal_vertex:IM,specularmap_fragment:PM,specularmap_pars_fragment:DM,tonemapping_fragment:LM,tonemapping_pars_fragment:NM,transmission_fragment:FM,transmission_pars_fragment:UM,uv_pars_fragment:kM,uv_pars_vertex:OM,uv_vertex:BM,worldpos_vertex:zM,background_vert:VM,background_frag:HM,backgroundCube_vert:GM,backgroundCube_frag:WM,cube_vert:qM,cube_frag:XM,depth_vert:jM,depth_frag:YM,distance_vert:JM,distance_frag:ZM,equirect_vert:KM,equirect_frag:QM,linedashed_vert:eS,linedashed_frag:tS,meshbasic_vert:nS,meshbasic_frag:iS,meshlambert_vert:sS,meshlambert_frag:rS,meshmatcap_vert:aS,meshmatcap_frag:oS,meshnormal_vert:lS,meshnormal_frag:cS,meshphong_vert:uS,meshphong_frag:dS,meshphysical_vert:hS,meshphysical_frag:fS,meshtoon_vert:pS,meshtoon_frag:mS,points_vert:gS,points_frag:vS,shadow_vert:_S,shadow_frag:xS,sprite_vert:yS,sprite_frag:bS},Xo=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Oi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:As});r.uniforms.tEquirect.value=t;let a=new wt(s,r),l=t.minFilter;return t.minFilter===Er&&(t.minFilter=ri),new Sa(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Su=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new wt(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ws||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};MS=256,Hg=256,SS=512,Jh=class{constructor(e){this._cubeMapGenerator=new Su(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yu(6/r),16),MS),l=Math.min(2*a,Hg),c=2/l,o=2/a,u=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Tu(a,!1,!1),i.texture.minFilter=ri);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=TS());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ws||e.mapping===Ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yu(s),Hg),SS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ne={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},as={basic:{uniforms:Zn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Zn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Zn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Zn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Zn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Zn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Zn([Ne.points,Ne.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Zn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Zn([Ne.common,Ne.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Zn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Zn([Ne.sprite,Ne.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Zn([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Zn([Ne.lights,Ne.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};as.physical={uniforms:Zn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};bu={r:0,b:0,g:0},AS=new Gt,c0=new at;c0.set(-1,0,0,0,1,0,0,0,1);Gg=256,IS=3,PS=20,u0=256,d0=16,DS=3,LS=new G,NS=new Je,Ra=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Su(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=LS}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,g=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(e.background=c.getClearColor(NS));let v=new Sa(i,s,u);return v.position.copy(l),v.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=h,c.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gg,yu(e))}_fromTexture(e,t){e.mapping===ws||e.mapping===Ks?this._setSize(e.image.length===0?Gg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Tu(e,!1,!1),i=Math.log2(e)-IS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FS(),this._integrationMaterial=US());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/d0);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-DS)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(u0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};qS={[$o]:"LINEAR_TONE_MAPPING",[Io]:"REINHARD_TONE_MAPPING",[Po]:"CINEON_TONE_MAPPING",[wr]:"ACES_FILMIC_TONE_MAPPING",[Lo]:"AGX_TONE_MAPPING",[No]:"NEUTRAL_TONE_MAPPING",[Do]:"CUSTOM_TONE_MAPPING"};h0=new ai,f0=new Ss(1,1),p0=new xo(1),m0=new ho,g0=new yc,v0=new _o,Wg=[],qg=[],Xg=new Float32Array(16),jg=new Float32Array(9),Yg=new Float32Array(4);Zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=f1(t.type)}},Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;Ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);L1(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};N1=37297,F1=0;Kg=new at;B1={[$o]:"Linear",[Io]:"Reinhard",[Po]:"Cineon",[wr]:"ACESFilmic",[Lo]:"AgX",[No]:"Neutral",[Do]:"Custom"};Mu=new G;q1=/^[ \t]*#include +<([\w\d./]+)>/gm;j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;J1={[Sr]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};K1={[Ks]:"ENVMAP_MODE_REFRACTION"};eT={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[Mg]:"ENVMAP_BLENDING_MIX",[Sg]:"ENVMAP_BLENDING_ADD"};iT=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nf(e),t.set(e,i)),i}},nf=class{constructor(e){this.id=iT++,this.code=e,this.usedTimes=0}};dT=0;mT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vT=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],_T=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],o0=new Gt,Wo=new G,Yh=new G;ST=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pn({vertexShader:ST,fragmentShader:TT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,u=null,f=null,d=null,h=null,p=null,g=typeof XRWebGLBinding<"u",v=new sf,m={},_=t.getContextAttributes(),M=null,b=null,A=[],S=[],y=new Xe,T=null,U=null,R=new Yn;R.viewport=new tn;let N=new Yn;N.viewport=new tn;let I=[R,N],E=new Lc,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Te=A[ue];return Te===void 0&&(Te=new pa,A[ue]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ue){let Te=A[ue];return Te===void 0&&(Te=new pa,A[ue]=Te),Te.getGripSpace()},this.getHand=function(ue){let Te=A[ue];return Te===void 0&&(Te=new pa,A[ue]=Te),Te.getHandSpace()};function X(ue){let Te=S.indexOf(ue.inputSource);if(Te===-1)return;let Fe=A[Te];Fe!==void 0&&(Fe.update(ue.inputSource,ue.frame,o||a),Fe.dispatchEvent({type:ue.type,data:ue.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let ue=0;ue<A.length;ue++){let Te=S[ue];Te!==null&&(S[ue]=null,A[ue].disconnect(Te))}L=null,B=null,v.reset();for(let ue in m)delete m[ue];if(e.setRenderTarget(M),h=null,d=null,f=null,s=null,b=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),U!==null){let ue=U.camera;ue.fov=U.fov,ue.zoom=U.zoom,ue.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){l=ue,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(ue){o=ue},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,je=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=_.stencil?ss:Ki,je=_.stencil?Rr:Bi);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gn(d.textureWidth,d.textureHeight,{format:zi,type:li,depthTexture:new Ss(d.textureWidth,d.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new gn(h.framebufferWidth,h.framebufferHeight,{format:zi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(ue){for(let Te=0;Te<ue.removed.length;Te++){let Fe=ue.removed[Te],je=S.indexOf(Fe);je>=0&&(S[je]=null,A[je].disconnect(Fe))}for(let Te=0;Te<ue.added.length;Te++){let Fe=ue.added[Te],je=S.indexOf(Fe);if(je===-1){for(let Qe=0;Qe<A.length;Qe++)if(Qe>=S.length){S.push(Fe),je=Qe;break}else if(S[Qe]===null){S[Qe]=Fe,je=Qe;break}if(je===-1)break}let Re=A[je];Re&&Re.connect(Fe)}}function F(ue,Te){Te===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Te.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let Te=ue.near,Fe=ue.far;v.texture!==null&&(v.depthNear>0&&(Te=v.depthNear),v.depthFar>0&&(Fe=v.depthFar)),E.near=N.near=R.near=Te,E.far=N.far=R.far=Fe,(L!==E.near||B!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,B=E.far),E.layers.mask=ue.layers.mask|6,R.layers.mask=E.layers.mask&-5,N.layers.mask=E.layers.mask&-3;let je=ue.parent,Re=E.cameras;F(E,je);for(let Qe=0;Qe<Re.length;Qe++)F(Re[Qe],je);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&ue.isPerspectiveCamera&&(U={camera:ue,fov:ue.fov,zoom:ue.zoom}),Y(ue,E,je)};function Y(ue,Te,Fe){Fe===null?ue.matrix.copy(Te.matrixWorld):(ue.matrix.copy(Fe.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Te.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Te.projectionMatrix),ue.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=vc*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(ue){c=ue,d!==null&&(d.fixedFoveation=ue),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ue)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)},this.getCameraTexture=function(ue){return m[ue]};let fe=null;function me(ue,Te){if(u=Te.getViewerPose(o||a),p=Te,u!==null){let Fe=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let je=!1;Fe.length!==E.cameras.length&&(E.cameras.length=0,je=!0);for(let Ye=0;Ye<Fe.length;Ye++){let bt=Fe[Ye],Rt=null;if(h!==null)Rt=h.getViewport(bt);else{let Ht=f.getViewSubImage(d,bt);Rt=Ht.viewport,Ye===0&&(e.setRenderTargetTextures(b,Ht.colorTexture,Ht.depthStencilTexture),e.setRenderTarget(b))}let ut=I[Ye];ut===void 0&&(ut=new Yn,ut.layers.enable(Ye),ut.viewport=new tn,I[Ye]=ut),ut.matrix.fromArray(bt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(bt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ye===0&&(E.matrix.copy(ut.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),je===!0&&E.cameras.push(ut)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let Ye=f.getDepthInformation(Fe[0]);Ye&&Ye.isValid&&Ye.texture&&v.init(Ye,s.renderState)}if(Re&&Re.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let Ye=0;Ye<Fe.length;Ye++){let bt=Fe[Ye].camera;if(bt){let Rt=m[bt];Rt||(Rt=new yo,m[bt]=Rt);let ut=f.getCameraImage(bt);Rt.sourceTexture=ut}}}}for(let Fe=0;Fe<A.length;Fe++){let je=S[Fe],Re=A[Fe];je!==null&&Re!==void 0&&Re.update(je,Te,o||a)}fe&&fe(ue,Te),Te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Te}),p=null}let Le=new l0;Le.setAnimationLoop(me),this.setAnimationLoop=function(ue){fe=ue},this.dispose=function(){}}},AT=new Gt,_0=new at;_0.set(-1,0,0,0,1,0,0,0,1);RT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;Au=class{constructor(e={}){let{canvas:t=Lg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=li}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=h,v=new Set([Vc,zc,Bc]),m=new Set([li,Bi,wa,Rr,Uc,kc]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,y=[],T=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,I=null,E=null,L=null,B=null;this._outputColorSpace=si;let X=0,z=0,Q=null,F=-1,Y=null,fe=new tn,me=new tn,Le=null,ue=new Je(0),Te=0,Fe=t.width,je=t.height,Re=1,Qe=null,qt=null,Ye=new tn(0,0,Fe,je),bt=new tn(0,0,Fe,je),Rt=!1,ut=new Gs,Ht=new bc,Ut=!1,Xt=!1,Nt=new Gt,xn=new G,Kt=new tn,Hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function D(){return Q===null?Re:1}let $=i;function se(C,O){return t.getContext(C,O)}let j,_e,ne,re,ee,he,P,w,H,de,te,ye,Se,oe,le,Me,Oe,k,ae,ge,be,Ce,Pe;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",De,!1),$===null){let O="webgl2";if($=se(O,C),$===null)throw se(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(C){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",De,!1),et("WebGLRenderer: "+C.message),C}function tt(){j=new BS($),j.init(),be=new MT($,j),_e=new CS($,j,e,be),ne=new yT($,j),_e.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),E=$.createFramebuffer(),L=$.createFramebuffer(),B=$.createFramebuffer(),re=new HS($),ee=new aT,he=new bT($,j,ne,ee,_e,be,re),P=new OS(R),w=new Vy($),Ce=new ES($,w),H=new zS($,w,re,Ce),de=new WS($,H,w,Ce,re),k=new GS($,_e,he),le=new $S(ee),te=new rT(R,P,j,_e,Ce,le),ye=new wT(R,ee),Se=new lT,oe=new pT(j),Oe=new wS(R,P,ne,de,p,c),Me=new xT(R,de,_e),Pe=new ET($,re,_e,ne),ae=new RS($,j,re),ge=new VS($,j,re),re.programs=te.programs,R.capabilities=_e,R.extensions=j,R.properties=ee,R.renderLists=Se,R.shadowMap=Me,R.state=ne,R.info=re}g!==li&&(U=new XS(g,t.width,t.height,l,s,r));let ve=new rf(R,$);this.xr=ve,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=j.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=j.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(C){C===void 0||C===Re||(Re=C,this.setSize(Fe,je,!1))},this.getSize=function(C){return C.set(Fe,je)},this.setSize=function(C,O,K=!0){if(ve.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=C,je=O,t.width=Math.floor(C*Re),t.height=Math.floor(O*Re),K===!0&&(t.style.width=C+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(Fe*Re,je*Re).floor()},this.setDrawingBufferSize=function(C,O,K){Fe=C,je=O,Re=K,t.width=Math.floor(C*K),t.height=Math.floor(O*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(g===li){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(fe)},this.getViewport=function(C){return C.copy(Ye)},this.setViewport=function(C,O,K,W){C.isVector4?Ye.set(C.x,C.y,C.z,C.w):Ye.set(C,O,K,W),ne.viewport(fe.copy(Ye).multiplyScalar(D()).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,O,K,W){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,O,K,W),ne.scissor(me.copy(bt).multiplyScalar(D()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(C){ne.setScissorTest(Rt=C)},this.setOpaqueSort=function(C){Qe=C},this.setTransparentSort=function(C){qt=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,K=!0){let W=0;if(C){let q=!1;if(Q!==null){let Ae=Q.texture.format;q=v.has(Ae)}if(q){let Ae=Q.texture.type,ze=m.has(Ae),we=Oe.getClearColor(),Ue=Oe.getClearAlpha(),Ze=we.r,nt=we.g,Ct=we.b;ze?(_[0]=Ze,_[1]=nt,_[2]=Ct,_[3]=Ue,$.clearBufferuiv($.COLOR,0,_)):(M[0]=Ze,M[1]=nt,M[2]=Ct,M[3]=Ue,$.clearBufferiv($.COLOR,0,M))}else W|=$.COLOR_BUFFER_BIT}O&&(W|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&$.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",De,!1),U!==null&&U.dispose(),Oe.dispose(),Se.dispose(),oe.dispose(),he.dispose(),ee.dispose(),P.dispose(),de.dispose(),H.dispose(),Ce.dispose(),Pe.dispose(),te.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Kf),ve.removeEventListener("sessionend",Qf),cr.stop()};function dt(C){C.preventDefault(),zh("WebGLRenderer: Context Lost."),N=!0}function We(){zh("WebGLRenderer: Context Restored."),N=!1;let C=re.autoReset,O=Me.enabled,K=Me.autoUpdate,W=Me.needsUpdate,q=Me.type;tt(),re.autoReset=C,Me.enabled=O,Me.autoUpdate=K,Me.needsUpdate=W,Me.type=q}function De(C){et("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pt(C){let O=C.target;O.removeEventListener("dispose",pt),yn(O)}function yn(C){Pi(C),ee.remove(C)}function Pi(C){let O=ee.get(C).programs;O!==void 0&&(O.forEach(function(K){te.releaseProgram(K)}),(C.isShaderMaterial||C.isNodeMaterial)&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,K,W,q,Ae){O===null&&(O=Hn);let ze=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=Mx(C,O,K,W,q);ne.setMaterial(W,ze);let Ue=K.index,Ze=1;if(W.wireframe===!0){if(Ue=H.getWireframeAttribute(K),Ue===void 0)return;Ze=2}let nt=K.drawRange,Ct=K.attributes.position,Ge=nt.start*Ze,Mt=(nt.start+nt.count)*Ze;Ae!==null&&(Ge=Math.max(Ge,Ae.start*Ze),Mt=Math.min(Mt,(Ae.start+Ae.count)*Ze)),Ue!==null?(Ge=Math.max(Ge,0),Mt=Math.min(Mt,Ue.count)):Ct!=null&&(Ge=Math.max(Ge,0),Mt=Math.min(Mt,Ct.count));let dn=Mt-Ge;if(dn<0||dn===1/0)return;Ce.setup(q,W,we,K,Ue);let Qt,jt=ae;if(Ue!==null&&(Qt=w.get(Ue),jt=ge,jt.setIndex(Qt)),q.isMesh)W.wireframe===!0?(ne.setLineWidth(W.wireframeLinewidth*D()),jt.setMode($.LINES)):jt.setMode($.TRIANGLES);else if(q.isLine){let Gn=W.linewidth;Gn===void 0&&(Gn=1),ne.setLineWidth(Gn*D()),q.isLineSegments?jt.setMode($.LINES):q.isLineLoop?jt.setMode($.LINE_LOOP):jt.setMode($.LINE_STRIP)}else q.isPoints?jt.setMode($.POINTS):q.isSprite&&jt.setMode($.TRIANGLES);if(q.isBatchedMesh)if(j.get("WEBGL_multi_draw"))jt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Gn=q._multiDrawStarts,Ve=q._multiDrawCounts,ti=q._multiDrawCount,kt=Ue?w.get(Ue).bytesPerElement:1,ur=ee.get(W).currentProgram.getUniforms();for(let Wn=0;Wn<ti;Wn++)ur.setValue($,"_gl_DrawID",Wn),jt.render(Gn[Wn]/kt,Ve[Wn])}else if(q.isInstancedMesh)jt.renderInstances(Ge,dn,q.count);else if(K.isInstancedBufferGeometry){let Gn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ve=Math.min(K.instanceCount,Gn);jt.renderInstances(Ge,dn,Ve)}else jt.render(Ge,dn)};function Zf(C,O,K,W){I!==null&&C.isNodeMaterial&&I.setObject(W,C),Ut===!0&&le.setState(C,K,!1),C.transparent===!0&&C.side===Jn&&C.forceSinglePass===!1?(C.side=On,C.needsUpdate=!0,ja(C,O,W),C.side=Zs,C.needsUpdate=!0,ja(C,O,W),C.side=Jn):ja(C,O,W)}this.compile=function(C,O,K=null){K===null&&(K=C),I!==null&&I.renderStart(C,O,K),S=oe.get(K),S.init(O),T.push(S),K.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),C!==K&&C.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Xt=this.localClippingEnabled,Ut=le.init(this.clippingPlanes,Xt),Ut===!0&&le.setGlobalState(this.clippingPlanes,O),I!==null&&Me.render(S.state.shadowsArray,K,O);let W=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){let we=Ae[ze];Zf(we,K,O,q),W.add(we)}else Zf(Ae,K,O,q),W.add(Ae)}),S=T.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(C,O,K=null){let W=this.compile(C,O,K);return new Promise(q=>{function Ae(){if(W.forEach(function(ze){let Ue=ee.get(ze).currentProgram;(Ue===void 0||Ue.isReady())&&W.delete(ze)}),W.size===0){q(C);return}setTimeout(Ae,10)}j.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let gd=null;function yx(C){gd&&gd(C)}function Kf(){cr.stop()}function Qf(){cr.start()}let cr=new l0;cr.setAnimationLoop(yx),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(C){gd=C,ve.setAnimationLoop(C),C===null?cr.stop():cr.start()},ve.addEventListener("sessionstart",Kf),ve.addEventListener("sessionend",Qf),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(C,O);let K=ve.enabled===!0&&ve.isPresenting===!0,W=U!==null&&(Q===null||K)&&U.begin(R,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(O),O=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,O,Q),S=oe.get(C,T.length),S.init(O),S.state.textureUnits=he.getTextureUnits(),T.push(S),Nt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ht.setFromArrayCamera(O):ut.setFromProjectionMatrix(Nt,Ai,O.reversedDepth),Xt=this.localClippingEnabled,Ut=le.init(this.clippingPlanes,Xt),A=Se.get(C,y.length),A.init(),y.push(A),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let ze=R.xr.getDepthSensingMesh();ze!==null&&vd(ze,O,-1/0,R.sortObjects)}vd(C,O,0,R.sortObjects),A.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Qe,qt),Un=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Un&&Oe.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&le.beginShadows();let q=S.state.shadowsArray;if(Me.render(q,C,O),Ut===!0&&le.endShadows(),(W&&U.hasRenderPass())===!1){let ze=A.opaque,we=A.transmissive;if(S.setupLights(),O.isArrayCamera){let Ue=O.cameras;if(we.length>0)for(let Ze=0,nt=Ue.length;Ze<nt;Ze++){let Ct=Ue[Ze];tp(ze,we,C,Ct)}Un&&Oe.render(C);for(let Ze=0,nt=Ue.length;Ze<nt;Ze++){let Ct=Ue[Ze];ep(A,C,Ct,Ct.viewport)}}else we.length>0&&tp(ze,we,C,O),Un&&Oe.render(C),ep(A,C,O)}Q!==null&&z===0&&(he.updateMultisampleRenderTarget(Q),he.updateRenderTargetMipmap(Q)),W&&U.end(R),C.isScene===!0&&C.onAfterRender(R,C,O),Ce.resetDefaultState(),F=-1,Y=null,T.pop(),T.length>0?(S=T[T.length-1],he.setTextureUnits(S.state.textureUnits),Ut===!0&&le.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,I!==null&&I.renderEnd()};function vd(C,O,K,W){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let ze=O.isArrayCamera?Ht:ut;if(!C.frustumCulled||C.intersectsFrustum(ze)){W&&Kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Nt);let we=de.update(C),Ue=C.material;Ue.visible&&A.push(C,we,Ue,K,Kt.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let ze=O.isArrayCamera?Ht:ut;if(!C.frustumCulled||C.intersectsFrustum(ze)){let we=de.update(C),Ue=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Kt.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Kt.copy(we.boundingSphere.center)),Kt.applyMatrix4(C.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ue)){let Ze=we.groups;for(let nt=0,Ct=Ze.length;nt<Ct;nt++){let Ge=Ze[nt],Mt=Ue[Ge.materialIndex];Mt&&Mt.visible&&A.push(C,we,Mt,K,Kt.z,Ge,O)}}else Ue.visible&&A.push(C,we,Ue,K,Kt.z,null,O)}}}let Ae=C.children;for(let ze=0,we=Ae.length;ze<we;ze++)vd(Ae[ze],O,K,W)}function ep(C,O,K,W){let{opaque:q,transmissive:Ae,transparent:ze}=C;S.setupLightsView(K),Ut===!0&&le.setGlobalState(R.clippingPlanes,K),W&&ne.viewport(fe.copy(W)),q.length>0&&fl(q,O,K),Ae.length>0&&fl(Ae,O,K),ze.length>0&&fl(ze,O,K),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function tp(C,O,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ge=j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new gn(1,1,{generateMipmaps:!0,type:Ge?In:li,minFilter:Er,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[W.id],ze=W.viewport||fe;Ae.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),Ue=R.getActiveCubeFace(),Ze=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(ue),Te=R.getClearAlpha(),Te<1&&R.setClearColor(16777215,.5),R.clear(),Un&&Oe.render(K);let nt=R.toneMapping;R.toneMapping=is;let Ct=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Ut===!0&&le.setGlobalState(R.clippingPlanes,W),fl(C,K,W),he.updateMultisampleRenderTarget(Ae),he.updateRenderTargetMipmap(Ae),j.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Mt=0,dn=O.length;Mt<dn;Mt++){let Qt=O[Mt],{object:jt,geometry:Gn,material:Ve,group:ti}=Qt;if(Ve.side===Jn&&jt.layers.test(W.layers)){let kt=Ve.side;Ve.side=On,Ve.needsUpdate=!0,np(jt,K,W,Gn,Ve,ti),Ve.side=kt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(he.updateMultisampleRenderTarget(Ae),he.updateRenderTargetMipmap(Ae))}R.setRenderTarget(we,Ue,Ze),R.setClearColor(ue,Te),Ct!==void 0&&(W.viewport=Ct),R.toneMapping=nt}function fl(C,O,K){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Ae=C.length;q<Ae;q++){let ze=C[q],{object:we,geometry:Ue,group:Ze}=ze,nt=ze.material;nt.allowOverride===!0&&W!==null&&(nt=W),we.layers.test(K.layers)&&np(we,O,K,Ue,nt,Ze)}}function np(C,O,K,W,q,Ae){I!==null&&q.isNodeMaterial&&I.setObject(C,q),C.onBeforeRender(R,O,K,W,q,Ae),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(R,O,K,W,C,Ae),q.transparent===!0&&q.side===Jn&&q.forceSinglePass===!1?(q.side=On,q.needsUpdate=!0,R.renderBufferDirect(K,O,W,q,C,Ae),q.side=Zs,q.needsUpdate=!0,R.renderBufferDirect(K,O,W,q,C,Ae),q.side=Jn):R.renderBufferDirect(K,O,W,q,C,Ae),C.onAfterRender(R,O,K,W,q,Ae)}function ip(C){let O=0;for(let K of C)K.texture!==null&&O++;return O}function ja(C,O,K){O.isScene!==!0&&(O=Hn);let W=ee.get(C),q=S.state.lights,Ae=S.state.shadowsArray,ze=q.state.version,we=te.getParameters(C,q.state,Ae,O,K,S.state.lightProbeGridArray),Ue=te.getProgramCacheKey(we),Ze=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=P.get(C.envMap||W.environment,nt),W.envMapRotation=W.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",pt),Ze=new Map,W.programs=Ze,W.programVariants=new Map);let Ct=Ze.get(Ue);if(Ct!==void 0){if(W.currentProgram===Ct&&W.lightsStateVersion===ze)return rp(C,we),Ct}else we.uniforms=te.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,K,we),C.onBeforeCompile(we,R),Ct=te.acquireProgram(we,Ue),Ze.set(Ue,Ct),W.uniforms=we.uniforms;let Ge=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=le.uniform),rp(C,we),W.needsLights=Tx(C),W.lightsStateVersion=ze,W.needsLights&&(Ge.ambientLightColor.value=q.state.ambient,Ge.sunLights.value=q.state.sun,Ge.sunLightShadows.value=q.state.sunShadow,Ge.directionalLights.value=q.state.directional,Ge.directionalLightShadows.value=q.state.directionalShadow,Ge.spotLights.value=q.state.spot,Ge.spotLightShadows.value=q.state.spotShadow,Ge.rectAreaLights.value=q.state.rectArea,Ge.ltc_1.value=q.state.rectAreaLTC1,Ge.ltc_2.value=q.state.rectAreaLTC2,Ge.pointLights.value=q.state.point,Ge.pointLightShadows.value=q.state.pointShadow,Ge.hemisphereLights.value=q.state.hemi,Ge.sunShadowMatrix.value=q.state.sunShadowMatrix,Ge.sunShadowCascade.value=q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=q.state.spotLightMatrix,Ge.spotLightMap.value=q.state.spotLightMap,Ge.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=ip(S.state.lightProbeGridArray),W.currentProgram=Ct,W.uniformsList=null,Ct}function bx(C,O,K,W,q){let Ae=ee.get(C),ze=Ae.currentProgram.id+","+W+","+q,we=Ae.programVariants.get(ze);return we===void 0?(we=ja(C,O,K),Ae.programVariants.set(ze,we)):(Ae.currentProgram=we,Ae.uniformsList=null,Ae.outputColorSpace=W,Ae.toneMapping=q),we}function sp(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Ea.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function rp(C,O){let K=ee.get(C);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Mx(C,O,K,W,q){O.isScene!==!0&&(O=Hn),he.resetTextureUnits();let Ae=O.fog,ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,we=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:St.workingColorSpace,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ze=P.get(W.envMap||ze,Ue),nt=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ct=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ge=!!K.morphAttributes.position,Mt=!!K.morphAttributes.normal,dn=!!K.morphAttributes.color,Qt=is;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Qt=R.toneMapping);let jt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Gn=jt!==void 0?jt.length:0,Ve=ee.get(W),ti=S.state.lights;if(Ut===!0&&(Xt===!0||C!==Y)){let rn=C===Y&&W.id===F;le.setState(W,C,rn)}let kt=!1,ur=!1;W.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==ti.state.version||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Ze||W.fog===!0&&Ve.fog!==Ae||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==le.numPlanes||Ve.numIntersection!==le.numIntersection)||Ve.vertexAlphas!==nt||Ve.vertexTangents!==Ct||Ve.morphTargets!==Ge||Ve.morphNormals!==Mt||Ve.morphColors!==dn||Ve.morphTargetsCount!==Gn||Ve.numLightProbeGrids!==ip(S.state.lightProbeGridArray)?kt=!0:(Ve.outputColorSpace!==we||Ve.toneMapping!==Qt)&&(ur=!0):(kt=!0,Ve.__version=W.version);let Wn=Ve.currentProgram;(kt===!0||ur===!0)&&(Wn=ur===!0?bx(W,O,q,we,Qt):ja(W,O,q),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Wn,Ve));let pl=!1,Ds=!1,dr=!1,Dt=Wn.getUniforms(),Nn=Ve.uniforms;if(ne.useProgram(Wn.program)&&(pl=!0,Ds=!0,dr=!0),W.id!==F&&(F=W.id,Ds=!0),pl||Y!==C){ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Dt.setValue($,"projectionMatrix",C.projectionMatrix),Dt.setValue($,"viewMatrix",C.matrixWorldInverse);let En=Dt.map.cameraPosition;En!==void 0&&En.setValue($,xn.setFromMatrixPosition(C.matrixWorld)),_e.logarithmicDepthBuffer&&Dt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Dt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,Ds=!0,dr=!0)}if(Ve.needsLights&&(ti.state.sunShadowMap.length>0&&Dt.setValue($,"sunShadowMap",ti.state.sunShadowMap,he),ti.state.directionalShadowMap.length>0&&Dt.setValue($,"directionalShadowMap",ti.state.directionalShadowMap,he),ti.state.spotShadowMap.length>0&&Dt.setValue($,"spotShadowMap",ti.state.spotShadowMap,he),ti.state.pointShadowMap.length>0&&Dt.setValue($,"pointShadowMap",ti.state.pointShadowMap,he)),q.isSkinnedMesh){Dt.setOptional($,q,"bindMatrix"),Dt.setOptional($,q,"bindMatrixInverse");let rn=q.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Dt.setValue($,"boneTexture",rn.boneTexture,he))}q.isBatchedMesh&&(Dt.setOptional($,q,"batchingTexture"),Dt.setValue($,"batchingTexture",q._matricesTexture,he),Dt.setOptional($,q,"batchingIdTexture"),Dt.setValue($,"batchingIdTexture",q._indirectTexture,he),Dt.setOptional($,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue($,"batchingColorTexture",q._colorsTexture,he));let Di=K.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&k.update(q,K,Wn),(Ds||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,Dt.setValue($,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Nn.envMapIntensity.value=O.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=CT()),Ds){if(Dt.setValue($,"toneMappingExposure",R.toneMappingExposure),Ve.needsLights&&Sx(Nn,dr),Ae&&W.fog===!0&&ye.refreshFogUniforms(Nn,Ae),ye.refreshMaterialUniforms(Nn,W,Re,je,S.state.transmissionRenderTarget[C.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let rn=b,En=0;for(let qi of S.state.lightProbeGridArray)qi.texture!==null&&(rn.textures[En]=qi.texture,rn.min[En]=qi.boundingBox.min,rn.max[En]=qi.boundingBox.max,rn.resolution[En]=qi.resolution,rn.intensity[En]=qi.intensity,En++);for(let qi in rn)rn[qi].length=En;Nn.probesSH.value=rn.textures,Nn.probesMin.value=rn.min,Nn.probesMax.value=rn.max,Nn.probesResolution.value=rn.resolution,Nn.probesIntensity.value=rn.intensity}Ea.upload($,sp(Ve),Nn,he)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ea.upload($,sp(Ve),Nn,he),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Dt.setValue($,"center",q.center),Dt.setValue($,"modelViewMatrix",q.modelViewMatrix),Dt.setValue($,"normalMatrix",q.normalMatrix),Dt.setValue($,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let rn=W.uniformsGroups;for(let En=0,qi=rn.length;En<qi;En++){let op=rn[En];Pe.update(op,Wn),Pe.bind(op,Wn)}}return Wn}function Sx(C,O){C.ambientLightColor.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Tx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,O,K){let W=ee.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ee.get(C.texture).__webglTexture=O,ee.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let K=ee.get(C);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,K=0){Q=C,X=O,z=K;let W=null,q=!1,Ae=!1;if(C){let we=ee.get(C);if(we.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer($.FRAMEBUFFER,we.__webglFramebuffer),fe.copy(C.viewport),me.copy(C.scissor),Le=C.scissorTest,ne.viewport(fe),ne.scissor(me),ne.setScissorTest(Le),F=-1;return}else if(we.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(we.__hasExternalTextures)he.rebindTextures(C,ee.get(C.texture).__webglTexture,ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let nt=C.depthTexture;if(we.__boundDepthTexture!==nt){if(nt!==null&&ee.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let Ze=ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[O])?W=Ze[O][K]:W=Ze[O],q=!0):C.samples>0&&he.useMultisampledRTT(C)===!1?W=ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?W=Ze[K]:W=Ze,fe.copy(C.viewport),me.copy(C.scissor),Le=C.scissorTest}else fe.copy(Ye).multiplyScalar(Re).round(),me.copy(bt).multiplyScalar(Re).round(),Le=Rt;if(K!==0&&(W=E),ne.bindFramebuffer($.FRAMEBUFFER,W)&&ne.drawBuffers(C,W),ne.viewport(fe),ne.scissor(me),ne.setScissorTest(Le),q){let we=ee.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,K)}else if(Ae){let we=O;for(let Ue=0;Ue<C.textures.length;Ue++){let Ze=ee.get(C.textures[Ue]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ue,Ze.__webglTexture,K,we)}}else if(C!==null&&K!==0){let we=ee.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,we.__webglTexture,K)}F=-1};function ap(C){let O=ee.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=_e.textureFormatReadable(C.format),O.__typeReadable=_e.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,K,W,q,Ae,ze,we=0){if(!(C&&C.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ue=Ue[ze]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ze=ne.getBoundFramebuffer($.READ_FRAMEBUFFER);ne.bindFramebuffer($.READ_FRAMEBUFFER,Ue);try{let nt=C.textures[we],Ct=nt.format,Ge=nt.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Mt=ap(nt);if(Mt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-W&&K>=0&&K<=C.height-q&&$.readPixels(O,K,W,q,be.convert(Ct),be.convert(Ge),Ae)}finally{ne.bindFramebuffer($.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,O,K,W,q,Ae,ze,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ue=Ue[ze]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(O>=0&&O<=C.width-W&&K>=0&&K<=C.height-q){let Ze=ne.getBoundFramebuffer($.READ_FRAMEBUFFER);ne.bindFramebuffer($.READ_FRAMEBUFFER,Ue);let nt=C.textures[we],Ct=nt.format,Ge=nt.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Mt=ap(nt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,dn),$.bufferData($.PIXEL_PACK_BUFFER,Ae.byteLength,$.STREAM_READ),$.readPixels(O,K,W,q,be.convert(Ct),be.convert(Ge),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer($.READ_FRAMEBUFFER,Ze);let Qt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Fg($,Qt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,dn),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ae),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(dn),$.deleteSync(Qt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,K=0){let W=Math.pow(2,-K),q=Math.floor(C.image.width*W),Ae=Math.floor(C.image.height*W),ze=O!==null?O.x:0,we=O!==null?O.y:0;he.setTexture2D(C,0),ne.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,K,0,0,ze,we,q,Ae),ne.unbindTexture()},this.copyTextureToTexture=function(C,O,K=null,W=null,q=0,Ae=0){let ze,we,Ue,Ze,nt,Ct,Ge,Mt,dn,Qt=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(K!==null)ze=K.max.x-K.min.x,we=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,nt=K.min.y,Ct=K.isBox3?K.min.z:0;else{let Dt=Math.pow(2,-q);ze=Math.floor(C.width*Dt),we=Math.floor(C.height*Dt),C.isDataArrayTexture?Ue=Qt.depth:C.isData3DTexture?Ue=Math.floor(Qt.depth*Dt):Ue=1,Ze=0,nt=0,Ct=0}W!==null?(Ge=W.x,Mt=W.y,dn=W.z):(Ge=0,Mt=0,dn=0);let jt=be.convert(O.format),Gn=be.convert(O.type),Ve;O.isData3DTexture?(he.setTexture3D(O,0),Ve=$.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(he.setTexture2DArray(O,0),Ve=$.TEXTURE_2D_ARRAY):(he.setTexture2D(O,0),Ve=$.TEXTURE_2D),ne.activeTexture($.TEXTURE0),ne.pixelStorei($.UNPACK_FLIP_Y_WEBGL,O.flipY),ne.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ne.pixelStorei($.UNPACK_ALIGNMENT,O.unpackAlignment);let ti=ne.getParameter($.UNPACK_ROW_LENGTH),kt=ne.getParameter($.UNPACK_IMAGE_HEIGHT),ur=ne.getParameter($.UNPACK_SKIP_PIXELS),Wn=ne.getParameter($.UNPACK_SKIP_ROWS),pl=ne.getParameter($.UNPACK_SKIP_IMAGES);ne.pixelStorei($.UNPACK_ROW_LENGTH,Qt.width),ne.pixelStorei($.UNPACK_IMAGE_HEIGHT,Qt.height),ne.pixelStorei($.UNPACK_SKIP_PIXELS,Ze),ne.pixelStorei($.UNPACK_SKIP_ROWS,nt),ne.pixelStorei($.UNPACK_SKIP_IMAGES,Ct);let Ds=C.isDataArrayTexture||C.isData3DTexture,dr=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let Dt=ee.get(C),Nn=ee.get(O),Di=ee.get(Dt.__renderTarget),rn=ee.get(Nn.__renderTarget);ne.bindFramebuffer($.READ_FRAMEBUFFER,Di.__webglFramebuffer),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let En=0;En<Ue;En++)Ds&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(C).__webglTexture,q,Ct+En),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(O).__webglTexture,Ae,dn+En)),$.blitFramebuffer(Ze,nt,Ze+ze,nt+we,Ge,Mt,Ge+ze,Mt+we,$.DEPTH_BUFFER_BIT,$.NEAREST);ne.bindFramebuffer($.READ_FRAMEBUFFER,null),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||ee.has(C)){let Dt=ee.get(C),Nn=ee.get(O);ne.bindFramebuffer($.READ_FRAMEBUFFER,L),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,B);for(let Di=0;Di<Ue;Di++)Ds?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Dt.__webglTexture,q,Ct+Di):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Dt.__webglTexture,q),dr?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Nn.__webglTexture,Ae,dn+Di):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Nn.__webglTexture,Ae),q!==0?$.blitFramebuffer(Ze,nt,Ze+ze,nt+we,Ge,Mt,Ge+ze,Mt+we,$.COLOR_BUFFER_BIT,$.NEAREST):dr?$.copyTexSubImage3D(Ve,Ae,Ge,Mt,dn+Di,Ze,nt,ze,we):$.copyTexSubImage2D(Ve,Ae,Ge,Mt,Ze,nt,ze,we);ne.bindFramebuffer($.READ_FRAMEBUFFER,null),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else dr?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(Ve,Ae,Ge,Mt,dn,ze,we,Ue,jt,Gn,Qt.data):O.isCompressedArrayTexture?$.compressedTexSubImage3D(Ve,Ae,Ge,Mt,dn,Qt.width,Qt.height,Ue,jt,Qt.data):$.texSubImage3D(Ve,Ae,Ge,Mt,dn,ze,we,Ue,jt,Gn,Qt):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ae,Ge,Mt,ze,we,jt,Gn,Qt.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ae,Ge,Mt,Qt.width,Qt.height,jt,Qt.data):$.texSubImage2D($.TEXTURE_2D,Ae,Ge,Mt,ze,we,jt,Gn,Qt);ne.pixelStorei($.UNPACK_ROW_LENGTH,ti),ne.pixelStorei($.UNPACK_IMAGE_HEIGHT,kt),ne.pixelStorei($.UNPACK_SKIP_PIXELS,ur),ne.pixelStorei($.UNPACK_SKIP_ROWS,Wn),ne.pixelStorei($.UNPACK_SKIP_IMAGES,pl),Ae===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&$.generateMipmap(Ve),ne.unbindTexture()},this.initRenderTarget=function(C){ee.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),ne.unbindTexture()},this.resetState=function(){X=0,z=0,Q=null,ne.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}});var Ia,af=He(()=>{Ia={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var _i,$T,of,IT,er,Pa=He(()=>{Ri();_i=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$T=new Mr(-1,1,1,-1,0,1),of=class extends Sn{constructor(){super(),this.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Lt([0,2,0,0,2,0],2))}},IT=new of,er=class{constructor(e){this._mesh=new wt(IT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$T)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Cu,x0=He(()=>{Ri();Pa();Cu=class extends _i{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rs.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new er(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var jo,$u,y0=He(()=>{Pa();jo=class extends _i{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$u=class extends _i{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Iu,b0=He(()=>{Ri();af();x0();y0();Iu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Xe);this._width=i.width,this._height=i.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cu(Ia),this.copyPass.material.blending=As,this.timer=new Ro}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}jo!==void 0&&(a instanceof jo?i=!0:a instanceof $u&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Pu,M0=He(()=>{Ri();Pa();Pu=class extends _i{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var S0,T0=He(()=>{Ri();S0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var Da,A0=He(()=>{Ri();Pa();af();T0();Da=class n extends _i{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new gn(r,a,{type:In,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new gn(r,a,{type:In,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let l=S0;this.highPassUniforms=Rs.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let o=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rs.clone(Ia.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader,premultipliedAlpha:!0,blending:Tr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new Hs,this._fsQuad=new er(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let l=t[a],c=a+1<e?t[a+1]:0,o=l+c;s.push((a*l+(a+1)*c)/o),r.push(o)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Da.BlurDirectionX=new Xe(1,0);Da.BlurDirectionY=new Xe(0,1)});var Yo,w0=He(()=>{Yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var Du,E0=He(()=>{Ri();Pa();w0();Du=class extends _i{constructor(){super(),this.isOutputPass=!0,this.uniforms=Rs.clone(Yo.uniforms),this.material=new ya({name:Yo.name,uniforms:this.uniforms,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader}),this._fsQuad=new er(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$o?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===No?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Do&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function C0(n=22,e=44){let t=[],i=[],s=[],r=(f,d,h)=>{let p=Math.min(1,Math.max(0,(h-f)/(d-f)));return p*p*(3-2*p)};for(let f=1;f<n;f++){let d=Math.PI*f/n,h=-Math.cos(d),p=Math.pow(Math.sin(d),.82);for(let g=0;g<e;g++){let v=g/e*2-1,m=Math.PI*Math.sign(v)*Math.pow(Math.abs(v),1.7),_=Math.cos(m)*p,M=Math.sin(m)*p*.74*(1-.07*h*h);_*=_>0?.36:.64;let b=0;if(_>0){let A=.085*Math.sin(h*3.1),S=1-r(.7,.96,Math.abs(h)),y=M-A;b=Math.exp(-((y/.075)**2))*S,_+=Math.exp(-(((Math.abs(y)-.17)/.1)**2))*.045*S-b*.25}t.push(h,_,M),i.push(b)}}let a=t.length/3;t.push(-1,0,0),i.push(0);let l=a+1;t.push(1,0,0),i.push(0);let c=(f,d)=>(f-1)*e+d%e;for(let f=1;f<n-1;f++)for(let d=0;d<e;d++)s.push(c(f,d),c(f,d+1),c(f+1,d),c(f,d+1),c(f+1,d+1),c(f+1,d));for(let f=0;f<e;f++)s.push(a,c(1,f+1),c(1,f),l,c(n-1,f),c(n-1,f+1));let o=new Sn;return o.setAttribute("position",new Lt(t,3)),o.setAttribute("crease",new Lt(i,1)),o.setIndex(s),o.computeVertexNormals(),o.attributes.normal.getX(l)<0&&(s.reverse(),o.setIndex(s),o.computeVertexNormals()),o}function $0(n){let e=new Mo({roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.3}),t=Vr.map(([,i])=>new Je(i));return n.uStops={value:t},n.uAt={value:Vr.map(([i])=>i)},e.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float crease; attribute float seed; varying float vCrease; varying float vSeed; varying vec3 vLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrease = crease; vSeed = seed; vLocal = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uRoast; uniform vec3 uStops[${t.length}]; uniform float uAt[${t.length}];
        varying float vCrease; varying float vSeed; varying vec3 vLocal;
        ${Jo}
        vec3 roastColor(float d){ vec3 c = uStops[0];
          for(int i=1;i<${t.length};i++){ c = mix(c, uStops[i], clamp((d-uAt[i-1])/(uAt[i]-uAt[i-1]),0.0,1.0)); }
          return c; }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 q = vLocal*3.2 + vSeed*31.0;
        float blot = noise3(q) - 0.5, fine = noise3(q*4.1) - 0.5;
        float uneven = 0.1 + 0.3*smoothstep(0.12,0.4,uRoast)*(1.0-smoothstep(0.5,0.72,uRoast));
        float d = clamp(uRoast + (fract(vSeed*7.31)-0.5)*0.11 + blot*uneven, 0.0, 1.0);
        vec3 base = roastColor(d) * (1.0 + fine*0.34);
        // La pellicule argentée reste logée dans le sillon.
        vec3 skin = mix(vec3(0.66,0.62,0.40), vec3(0.62,0.40,0.18), smoothstep(0.1,0.62,uRoast));
        skin = mix(skin, base*0.45, smoothstep(0.66,0.9,uRoast));
        base = mix(base, skin, smoothstep(0.35,0.95,vCrease)*0.85);
        base *= 1.0 - 0.45*smoothstep(0.05,0.5,vCrease)*(1.0-smoothstep(0.5,0.95,vCrease));
        diffuseColor.rgb = base;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float oil = smoothstep(0.7,0.95,uRoast) * smoothstep(0.28,0.72, noise3(vLocal*2.2 + vSeed*13.0));
        roughnessFactor = clamp(mix(0.66, 0.44, smoothstep(0.3,0.7,uRoast)) + fine*0.3 - oil*0.3, 0.12, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 bq = vLocal*9.0 + vSeed*17.0;
          float h = noise3(bq)*0.65 + noise3(bq*2.7)*0.35;
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
          float amp = mix(0.03, 0.012, smoothstep(0.55,0.95,uRoast));
          float hx = dFdx(h)*amp, hy = dFdy(h)*amp;
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          normal = normalize(abs(det)*normal - sign(det)*(hx*r1 + hy*r2)); }`)},e}var R0,Jo,Lu=He(()=>{Ri();Rn();R0=.43;Jo=`
float hash3(vec3 p){ p = fract(p*0.3183099 + vec3(0.1,0.2,0.3)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x), mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x), mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y), f.z); }
`});function P0(n,e){let t={n,pos:new Float32Array(n*3),prev:new Float32Array(n*3),rad:new Float32Array(n),quat:new Float32Array(n*4),axis:new Float32Array(n*3),seed:new Float32Array(n),wait:new Float32Array(n)};for(let i=0;i<n;i++){t.rad[i]=.27*(.9+e()*.2),t.seed[i]=e();let s=e()-.5,r=e()-.5,a=e()-.5,l=e()-.5,c=Math.hypot(s,r,a,l)||1;t.quat.set([s/c,r/c,a/c,l/c],i*4);let o=e()*6.283;t.axis.set([Math.cos(o),Math.sin(o)*.5,Math.sin(o)],i*3)}return t}function La(n,e,t,i,s,r=0,a=0,l=0,c=1/120){n.pos[e*3]=t,n.pos[e*3+1]=i,n.pos[e*3+2]=s,n.prev[e*3]=t-r*c,n.prev[e*3+1]=i-a*c,n.prev[e*3+2]=s-l*c}function cf(n,e){let i=0;for(let s=-It.R+.4;s<It.R&&i<n.n;s+=.5*.84)for(let r=-It.R;r<It.R&&i<n.n;r+=.5)for(let a=It.z0+.3;a<It.z1-.2&&i<n.n;a+=.5){let l=r+(e()-.5)*.2+(s>-3?.5:0),c=s+(l>0?l*.12:0);Math.hypot(l,c)>It.R-.35||La(n,i++,l,c,a+(e()-.5)*.15)}}function PT(n,e){let{pos:t,rad:i,n:s,wait:r}=n,a=.62*e;Fu.length<s&&(Fu=new Int32Array(s)),Nu.fill(-1);for(let l=0;l<s;l++){if(r[l]>0)continue;let c=I0(Math.floor(t[l*3]/a),Math.floor(t[l*3+1]/a),Math.floor(t[l*3+2]/a));Fu[l]=Nu[c],Nu[c]=l}for(let l=0;l<s;l++){if(r[l]>0)continue;let c=l*3,o=Math.floor(t[c]/a),u=Math.floor(t[c+1]/a),f=Math.floor(t[c+2]/a);for(let d=-1;d<=1;d++)for(let h=-1;h<=1;h++)for(let p=-1;p<=1;p++)for(let g=Nu[I0(o+d,u+h,f+p)];g>=0;g=Fu[g]){if(g<=l)continue;let v=g*3,m=t[v]-t[c],_=t[v+1]-t[c+1],M=t[v+2]-t[c+2],b=(i[l]+i[g])*e,A=m*m+_*_+M*M;if(A>=b*b||A<1e-8)continue;let S=Math.sqrt(A),y=(b-S)/S*.42;t[c]-=m*y,t[c+1]-=_*y,t[c+2]-=M*y,t[v]+=m*y,t[v+1]+=_*y,t[v+2]+=M*y}}}function lf(n,e,t,i,s,r,a){let{pos:l,prev:c}=n;c[e]+=(l[e]-t*a-c[e])*r,c[e+1]+=(l[e+1]-s*a-c[e+1])*r,c[e+2]+=(l[e+2]-i*a-c[e+2])*r}function DT(n,e,t,i,s){let{pos:r,rad:a,n:l,wait:c}=n;for(let o=0;o<l;o++){if(c[o]>0)continue;let u=o*3,f=a[o]*s,d=r[u],h=r[u+1],p=r[u+2];if(e==="drum"&&h>-It.R-3){let g=Math.hypot(d,h),v=It.R-f*.8;if(g>v&&(d*=v/g,h*=v/g,r[u]=d,r[u+1]=h,lf(n,u,-h*It.omega,0,d*It.omega,.05,i)),g>It.R-It.paddleH-f){let m=6.283185/It.paddles,M=(((Math.atan2(h,d)-t)%m+m*1.5)%m-m/2)*g,b=f*.75+.07;if(Math.abs(M)<b){let A=(M>=0?b-M:-b-M)/g,S=Math.cos(A),y=Math.sin(A);r[u]=d*S-h*y,r[u+1]=d*y+h*S,lf(n,u,-h*It.omega,0,d*It.omega,.32,i)}}p<It.z0+f?r[u+2]=It.z0+f:p>It.z1-f&&(r[u+2]=It.z1-f)}else if(e==="tray"){let g=vn.y+f*.7;if(h>vn.y+7)continue;if(h<g){r[u+1]=g;let _=Math.hypot(d,p);lf(n,u,-p*vn.omega*.35,d*vn.omega*.35,0,.12,i);let b=(((Math.atan2(p,d)-t*.9)%3.14159+4.71239)%3.14159-1.5708)*_;if(_>.5&&Math.abs(b)<f+.16){let A=(b>=0?f+.16-b:-f-.16-b)/_*.5,S=Math.cos(A),y=Math.sin(A);r[u]=d*S-p*y,r[u+2]=d*y+p*S,r[u+1]+=.01}}let v=Math.hypot(r[u],r[u+2]),m=vn.R-f;if(v>m&&h<vn.y+2&&(r[u]*=m/v,r[u+2]*=m/v),v<.55&&h<vn.y+1.2){let _=.55/(v||.01);r[u]*=_,r[u+2]*=_}}}}function L0(n,e,t,i,s){let{pos:r,prev:a,n:l,wait:c,quat:o,axis:u}=n,f=-15*i*i;for(let d=0;d<l;d++){if(c[d]>0){c[d]-=i;continue}let h=d*3,p=e==="drum"?-It.R-1:vn.y-1.5;if(!(r[h]*r[h]+r[h+1]*r[h+1]+r[h+2]*r[h+2]<900)||r[h+1]<p){let b=d%17*.2-1.6,A=d%7*.2-.6;La(n,d,b,e==="drum"?2.5:vn.y+3,A)}let g=(r[h]-a[h])*.995,v=(r[h+1]-a[h+1])*.995,m=(r[h+2]-a[h+2])*.99,_=Math.hypot(g,v,m);if(_>.16){let b=.16/_;g*=b,v*=b,m*=b}a[h]=r[h],a[h+1]=r[h+1],a[h+2]=r[h+2],r[h]+=g,r[h+1]+=v+f,r[h+2]+=m;let M=Math.min(.1,_);if(M>.008){let b=M*1.2,A=Math.sin(b),S=Math.cos(b),y=u[h]*A,T=u[h+1]*A,U=u[h+2]*A,R=Math.hypot(u[h],u[h+1],u[h+2])||1,N=d*4,I=o[N],E=o[N+1],L=o[N+2],B=o[N+3],X=y/R,z=T/R,Q=U/R;o[N]=S*I+X*B+z*L-Q*E,o[N+1]=S*E-X*L+z*B+Q*I,o[N+2]=S*L+X*E-z*I+Q*B,o[N+3]=S*B-X*I-z*E-Q*L;let F=Math.hypot(o[N],o[N+1],o[N+2],o[N+3])||1;o[N]/=F,o[N+1]/=F,o[N+2]/=F,o[N+3]/=F}}PT(n,s),DT(n,e,t,i,s)}var It,vn,D0,Nu,Fu,I0,Uu=He(()=>{It={R:5,z0:-1.15,z1:1.25,omega:.62,paddles:9,paddleH:.52},vn={y:-17,R:5.6,omega:.7};D0=4096,Nu=new Int32Array(D0),Fu=new Int32Array(0),I0=(n,e,t)=>((n*73856093^e*19349663^t*83492791)>>>0)%D0});function N0(n){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#9a9a9a",t.fillRect(0,0,512,512);for(let s=0;s<14e3;s++){let r=Math.floor(n()*255);t.fillStyle=`rgba(${r},${r},${r},${.12+n()*.2})`,t.beginPath(),t.arc(n()*512,n()*512,.6+n()*n()*4,0,7),t.fill()}let i=new Ws(e);return i.wrapS=i.wrapT=xr,i}function F0(n,e){let t=new Ei,i=N0(e),s=It.R,r=new wt(new _a(s+.35,96),new pn({uniforms:n,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uTime, uHeat, uAngle; varying vec2 vP; ${Jo}
      void main(){
        float r = length(vP);
        float a = atan(vP.y, vP.x) - uAngle;
        vec2 p = vec2(cos(a), sin(a))*r;
        float brush = noise3(vec3(r*26.0, a*3.0, 1.0))*0.6 + noise3(vec3(p*1.3, 4.0))*0.4;
        float low = smoothstep(2.6, -4.6, vP.y);
        vec3 col = vec3(0.020,0.016,0.014)*(0.55+brush*0.9);
        col += vec3(0.30,0.075,0.012)*uHeat*low*low*(0.35+brush*0.45);
        // trous en quinconce
        vec2 s = vec2(0.56, 0.485);
        vec2 q = p; float row = floor(q.y/s.y+0.5); q.x += mod(row,2.0)*s.x*0.5;
        vec2 cell = vec2(q.x - s.x*floor(q.x/s.x+0.5), q.y - s.y*row);
        float hole = length(cell);
        float zone = smoothstep(1.35,1.5,r)*(1.0-smoothstep(4.35,4.5,r));
        float fire = noise3(vec3(vP*1.5 - vec2(0.0, uTime*2.3), uTime*0.9))*0.65 + noise3(vec3(vP*3.7 - vec2(0.0,uTime*4.0), uTime*1.7))*0.35;
        float heat = uHeat*(0.05 + low*low*1.25);
        vec3 flame = mix(vec3(0.12,0.008,0.0), vec3(1.0,0.19,0.01), smoothstep(0.38,0.66,fire));
        flame = mix(flame, vec3(1.6,0.72,0.16), smoothstep(0.62,0.82,fire)*low);
        vec3 inside = vec3(0.004,0.002,0.002) + flame*heat;
        float m = (1.0-smoothstep(0.115,0.135,hole))*zone;
        col += vec3(0.07,0.05,0.035)*smoothstep(0.2,0.14,hole)*(1.0-m)*zone*smoothstep(-0.02,0.1,cell.y*-1.0+0.04);
        col = mix(col, inside, m);
        col *= 1.0 - 0.5*smoothstep(3.9, 5.2, r);
        gl_FragColor = vec4(col,1.0);
      }`}));r.position.z=It.z0-.35,t.add(r);let a=new wt(new Ts(s+.22,s+.22,3.4,96,1,!0),Kn("#4a3c32",.46,.85,{side:On,roughnessMap:i}));a.rotation.x=Math.PI/2,a.position.z=.15,a.receiveShadow=!0,t.add(a);let l=new Ei,c=Kn("#6b5a4c",.34,.9,{roughnessMap:i}),o=new Oi(It.paddleH,.13,2.7);for(let m=0;m<It.paddles;m++){let _=m/It.paddles*Math.PI*2,M=new wt(o,c);M.position.set(Math.cos(_)*(s+.2-It.paddleH/2),Math.sin(_)*(s+.2-It.paddleH/2),.05),M.rotation.z=_,M.castShadow=M.receiveShadow=!0,l.add(M)}let u=new wt(new Ts(.62,.8,.45,40),Kn("#8a6a45",.3,1,{roughnessMap:i}));u.rotation.x=Math.PI/2,u.position.z=It.z0-.2,l.add(u);for(let m=0;m<3;m++){let _=new wt(new Oi(2.4,.2,.14),Kn("#3b302a",.45,.85));_.position.z=It.z0-.27,_.rotation.z=m*Math.PI/3,l.add(_)}t.add(l);let f=new wt(new bo(s+.3,40,128,1),Kn("#17120f",.62,.7,{roughnessMap:i,bumpMap:i,bumpScale:1.2}));f.position.z=1.75,t.add(f);let d=new wt(new qs(s+.46,.34,32,160),Kn("#2a211c",.42,.85,{roughnessMap:i}));d.position.z=1.75;let h=new wt(new qs(s+.12,.085,24,160),Kn("#c79a5c",.24,1,{roughnessMap:i}));h.position.z=1.98;let p=new wt(new qs(s+1.45,.05,16,160),Kn("#8d6b42",.3,1));p.position.z=1.78,t.add(d,h,p);let g=new xa(.13,20,12,0,Math.PI*2,0,Math.PI/2),v=Kn("#9c7a50",.3,1);for(let m=0;m<20;m++){let _=m/20*Math.PI*2+.16,M=new wt(g,v);M.position.set(Math.cos(_)*(s+1.05),Math.sin(_)*(s+1.05),1.76),M.rotation.x=Math.PI/2,t.add(M)}return{group:t,spin:l}}function U0(n){let e=new Ei;e.position.y=vn.y;let t=N0(n),i=vn.R,s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.fillStyle="#8b7a6b",r.fillRect(0,0,128,128),r.fillStyle="#0d0907";for(let[g,v]of[[32,32],[96,32],[0,96],[64,96],[128,96]])r.beginPath(),r.arc(g,v,17,0,7),r.fill();let a=new Ws(s);a.wrapS=a.wrapT=xr,a.repeat.set(16,16),a.colorSpace=si;let l=new wt(new _a(i,96),Kn("#ffffff",.45,.8,{map:a}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0;let c=new wt(new Ts(i+.05,i+.05,1.3,128,1,!0),Kn("#5a4a3f",.4,.9,{side:Jn,roughnessMap:t}));c.position.y=.6,c.receiveShadow=!0;let o=new wt(new qs(i+.1,.18,24,180),Kn("#c79a5c",.24,1,{roughnessMap:t}));o.rotation.x=Math.PI/2,o.position.y=1.25;let u=new wt(new Ts(i+.2,i*.7,2.2,96,1,!0),Kn("#221a15",.5,.8));u.position.y=-1.15,e.add(l,c,o,u);let f=new Ei,d=Kn("#a88a66",.28,1,{roughnessMap:t});for(let g of[-1,1]){let v=new wt(new Oi(i-.3,.16,.2),d);v.position.set(g*(i/2),.92,0),v.castShadow=!0,f.add(v);for(let m=1;m<8;m++){let _=new wt(new Oi(.34,.8,.09),d);_.position.set(g*(m*.68),.45,0),_.rotation.y=g*.6,_.castShadow=!0,f.add(_)}}let h=new wt(new Ts(.42,.55,1.35,40),Kn("#c79a5c",.22,1));h.position.y=.68;let p=new wt(new xa(.42,32,16,0,Math.PI*2,0,Math.PI/2),Kn("#c79a5c",.22,1));return p.position.y=1.35,f.add(h,p),e.add(f),{group:e,arms:f}}var Kn,k0=He(()=>{Ri();Uu();Lu();Kn=(n,e,t,i={})=>new Xs({color:n,roughness:e,metalness:t,...i})});function uf(n,e,t){let i=new wt(new ns(10.4,10.4),new pn({uniforms:{...n,uDensity:{value:t},uShift:{value:e*3.7}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uTime, uSmoke, uDensity, uShift, uHeat; varying vec2 vP; ${Jo}
      void main(){
        vec3 q = vec3(vP*0.42 + uShift, uTime*0.11);
        q.y -= uTime*0.34;
        q.x += noise3(q*1.3)*1.4 - 0.7;
        float n = noise3(q)*0.55 + noise3(q*2.2)*0.3 + noise3(q*4.6)*0.15;
        float wisp = smoothstep(0.48,0.86,n);
        float mask = smoothstep(5.0,2.4,length(vP)) * smoothstep(-4.6,-1.0,vP.y);
        vec3 col = mix(vec3(0.42,0.30,0.22), vec3(0.34,0.32,0.31), smoothstep(-2.0,3.0,vP.y));
        gl_FragColor = vec4(col, wisp*mask*uSmoke*uDensity);
      }`}));return i.position.z=e,i.renderOrder=3,i}function O0(n,e=70){let t=new ns(.22,.14,3,1),i=t.attributes.position;for(let l=0;l<i.count;l++)i.setZ(l,Math.abs(i.getX(l))*.35);t.computeVertexNormals();let s=new br(t,new Xs({color:"#d9b77e",roughness:.75,side:Jn,emissive:"#3a2008"}),e),r=Array.from({length:e},()=>({x:(n()-.5)*7,y:n()*8-4,z:n()*2.4-.9,s:.5+n(),v:.5+n()*.9,a:n()*6})),a=new $n;return s.frustumCulled=!1,{mesh:s,update(l,c,o){if(s.visible=o>.03,!!s.visible){s.count=Math.max(1,Math.round(e*o));for(let u=0;u<s.count;u++){let f=r[u];f.y+=f.v*c,f.y>4.6&&(f.y=-3.2-u%5*.2,f.x=(u*137%70/10-3.5)*.9),a.position.set(f.x+Math.sin(l*1.3+f.a)*.35,f.y,f.z),a.rotation.set(l*f.v*2+f.a,l*1.7*f.s,f.a),a.scale.setScalar(f.s),a.updateMatrix(),s.setMatrixAt(u,a.matrix)}s.instanceMatrix.needsUpdate=!0}}}}function B0(n,e=90){let t=new Float32Array(e*3),i=Array.from({length:e},()=>({x:(n()-.5)*7.5,y:n()*6-4.6,z:It.z0-.2+n()*2.2,v:.5+n()*1.6,a:n()*6})),s=new Sn;s.setAttribute("position",new mi(t,3));let r=document.createElement("canvas");r.width=r.height=32;let a=r.getContext("2d"),l=a.createRadialGradient(16,16,0,16,16,16);l.addColorStop(0,"#fff"),l.addColorStop(.35,"#ffb050"),l.addColorStop(1,"rgba(255,90,0,0)"),a.fillStyle=l,a.fillRect(0,0,32,32);let c=new vo(s,new va({map:new Ws(r),size:.09,transparent:!0,depthWrite:!1,blending:Tr,color:new Je(3,1.5,.6)}));return c.frustumCulled=!1,{points:c,update(o,u,f){s.setDrawRange(0,Math.round(e*Math.min(1,f)));for(let d=0;d<e;d++){let h=i[d];h.y+=h.v*u,h.y>1.5+d%9*.3&&(h.y=-4.7),t[d*3]=h.x+Math.sin(o*2+h.a)*.18,t[d*3+1]=h.y,t[d*3+2]=h.z}s.attributes.position.needsUpdate=!0}}}var z0=He(()=>{Ri();Uu();Lu()});var V0={};_d(V0,{createStage:()=>NT});function NT(n,{reduced:e=!1}={}){let t=Math.min(window.innerWidth,window.innerHeight)<600,i=new Au({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=wr,i.toneMappingExposure=1.04,i.shadowMap.enabled=!0,i.shadowMap.type=Sr;let s=Math.min(window.devicePixelRatio||1,t?1.6:1.5);i.setPixelRatio(s);let r=LT(9137),a=new ma;a.background=new Je("#0d0907");let l=new Yn(30,1,.5,120),c=new ma;c.background=new Je("#140d09");let o=(re,ee,he,P,w,H,de)=>{let te=new wt(new ns(he,P),new Hs({color:new Je(re).multiplyScalar(ee),side:Jn}));te.position.set(w,H,de),te.lookAt(0,0,0),c.add(te)};o("#ffe4c4",6,7,5,6,7,8),o("#ff8a3c",2.2,12,2.4,0,-8,3),o("#c9d6e8",1.6,2,8,-10,2,4),o("#fff1dc",2.4,10,1.2,-2,9,1);let u=new Ra(i);a.environment=u.fromScene(c,.04).texture,a.environmentIntensity=.75,u.dispose();let f=new Ma("#fff1de",3.2);f.position.set(5,8,11),f.castShadow=!0,f.shadow.mapSize.set(t?1024:2048,t?1024:2048),Object.assign(f.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:32}),f.shadow.bias=-6e-4,f.shadow.normalBias=.03;let d=new Eo("#ff7c30",24,14,1.6);d.position.set(0,-3.6,-.7);let h=new Ma("#ffb070",1.1);h.position.set(-7,3,2),a.add(f,f.target,d,h,new To("#4a3426","#120806",.7));let p={uTime:{value:0},uHeat:{value:.7},uAngle:{value:0},uRoast:{value:.3},uSmoke:{value:.2}},g=F0(p,r),v=U0(r);a.add(g.group,v.group),v.group.visible=!1;let m=t?290:420,_=P0(m,r);cf(_,r);let M=C0(t?18:22,t?34:44);M.setAttribute("seed",new yr(_.seed,1));let b=new br(M,$0(p),m);b.castShadow=b.receiveShadow=!0,b.frustumCulled=!1,b.instanceMatrix.setUsage(Oh),a.add(b);let A=uf(p,-.3,.8),S=uf(p,1.55,.3),y=O0(r,t?40:70),T=B0(r,t?50:90);a.add(A,S,y.mesh,T.points);let U=new gn(4,4,{samples:4,type:In}),R=new Iu(i,U);R.addPass(new Pu(a,l));let N=new Da(new Xe(256,256),.42,.5,.92);R.addPass(N),R.addPass(new Du);let I=1,E=1,L={pos:new G(0,0,18),look:new G,ox:0,oy:0},B={pos:new G(0,0,18),look:new G,ox:0,oy:0},X=Math.tan(l.fov*Math.PI/360),z=re=>{let ee=I/E,he=ee>.9,P=Math.max(10.3,11.2/ee),w={look:[0,he?-.75:-.35,0],h:P,ox:0,oy:he?0:-.02,lift:0,mode:"drum"};return re==="client"&&Object.assign(w,{look:[0,-2.35,0],h:ee>1.6?6.2:10/ee,ox:ee>1.6?.24:0,oy:0}),re==="cafes"&&Object.assign(w,{look:[0,-1.1,0],h:he?11:P,ox:he?.3:0,oy:he?0:-.2}),re==="abo"&&Object.assign(w,{look:[-.6,-2.7,0],h:he?6.4:12,ox:he?-.22:0,oy:he?0:-.26,lift:.5}),re==="pros"&&Object.assign(w,{look:[0,vn.y,0],h:he?13.5:14/ee,ox:he?.25:0,oy:he?0:-.22,lift:14,mode:"tray"}),re==="maison"&&Object.assign(w,{look:[0,vn.y+.3,0],h:he?9.5:12/ee,ox:he?-.2:0,oy:he?0:-.2,lift:7,mode:"tray"}),w},Q={from:"hero",to:"hero",k:0},F=new Xe(0,0),Y=()=>{let re=z(Q.from),ee=z(Q.to),he=tr(0,1,Q.k),P=(te,ye)=>te+(ye-te)*he;B.look.set(P(re.look[0],ee.look[0]),P(re.look[1],ee.look[1]),0);let w=P(re.h,ee.h)/2/X,H=P(re.lift,ee.lift),de=Math.atan2(H,H>1?11:18);B.pos.set(B.look.x,B.look.y+Math.sin(de)*w,Math.cos(de)*w),B.ox=P(re.ox,ee.ox),B.oy=P(re.oy,ee.oy),me((Q.k<.5?re:ee).mode)},fe="drum";function me(re){if(re!==fe){fe=re,v.group.visible=fe==="tray";for(let ee=0;ee<m;ee++)if(_.wait[ee]=e?0:r()*1.5,fe==="tray"){let he=r()*6.283,P=Math.sqrt(r())*(e?5.2:1.6);e?La(_,ee,Math.cos(he)*P,vn.y+.3+r(),Math.sin(he)*P):La(_,ee,Math.cos(he)*P-2.6,vn.y+6+r()*.6,Math.sin(he)*P,2.2+r(),-2,(r()-.5)*2)}else La(_,ee,(r()-.5)*3,3.2+r()*.9,r()*1.8-.8,-1+r(),-2,0);e&&(fe==="drum"&&cf(_,r),Ut(60))}}let Le=.3,ue=.3,Te=0,Fe=0,je=!1,Re=0,Qe=0,qt=0,Ye=0,bt=0,Rt=new $n,ut=()=>{let re=R0*(1+.17*tr(.25,.75,Le));for(let ee=0;ee<m;ee++)Rt.position.fromArray(_.pos,ee*3),Rt.quaternion.fromArray(_.quat,ee*4),Rt.scale.setScalar(_.wait[ee]>0?0:re*(_.rad[ee]/.27)),Rt.updateMatrix(),b.setMatrixAt(ee,Rt.matrix);b.instanceMatrix.needsUpdate=!0},Ht=re=>{let ee=1+.1*tr(.25,.75,Le);Fe=(Fe+(fe==="drum"?It.omega:vn.omega)*re)%(Math.PI*200),L0(_,fe,Fe,re,ee)},Ut=re=>{for(let ee=0;ee<re;ee++)Ht(1/60)};Ut(t?80:110);let Xt=new Co,Nt=new Xe,xn=new pi(new G(0,0,1),-.5),Kt=new G;function Hn(re,ee,he,P){let w=n.getBoundingClientRect();if(Nt.set((re-w.left)/w.width*2-1,-((ee-w.top)/w.height)*2+1),Xt.setFromCamera(Nt,l),fe==="tray"?xn.set(new G(0,1,0),-(vn.y+.5)):xn.set(new G(0,0,1),-.5),!Xt.ray.intersectPlane(xn,Kt))return;let H=85e-5;for(let de=0;de<m;de++){let te=de*3,ye=_.pos[te]-Kt.x,Se=_.pos[te+1]-Kt.y,oe=fe==="tray"?_.pos[te+2]-Kt.z:0,le=Math.hypot(ye,Se,oe);if(le>1.25)continue;let Me=(1.25-le)*H;_.prev[te]-=ku(he,-60,60)*Me+ye*.008,_.prev[te+1]-=fe==="tray"?.02:ku(-P,-60,60)*Me+.014,fe==="tray"&&(_.prev[te+2]-=ku(P,-60,60)*Me)}}function Un(){bt=1;for(let re=0;re<m;re+=4)_.prev[re*3+1]-=.03+r()*.055,_.prev[re*3]-=(r()-.5)*.06}function D(re){Y();let ee=e?1:1-Math.exp(-re*4);L.pos.lerp(B.pos,ee),L.look.lerp(B.look,ee),L.ox+=(B.ox-L.ox)*ee,L.oy+=(B.oy-L.oy)*ee,l.position.copy(L.pos),l.position.x+=F.x*.55,l.position.y+=F.y*.35,l.lookAt(L.look),l.setViewOffset(I,E,-L.ox*I,-L.oy*E,I,E);let he=Le;Le+=(ue-Le)*(e?1:Math.min(1,re*3)),he<Ns&&Le>=Ns&&fe==="drum"&&!e&&Un(),bt=Math.max(0,bt-re*1.4);let P=fe==="tray"?1:0,w=e?0:Math.sin(Te*11.3)*.06+Math.sin(Te*23.7)*.04,H=(.42+.8*tr(.05,.85,Le)+bt*.7+w)*(1-P*.75);p.uTime.value=Te,p.uRoast.value=Le,p.uHeat.value=H,p.uAngle.value=Fe,p.uSmoke.value=.12+.75*tr(.45,1,Le)+bt*.3,d.intensity=24*H*(1-P),f.target.position.set(0,P?vn.y:0,0),f.position.set(5,(P?vn.y:0)+9,P?5:11),b.material.clearcoat=.04+.75*tr(.68,.95,Le),g.spin.rotation.z=Fe,v.arms.rotation.y=-Fe*.9,A.visible=S.visible=fe==="drum",y.update(Te,re,fe==="drum"?tr(.3,.5,Le)*(1-tr(.7,.85,Le)):0),T.points.visible=fe==="drum",T.update(Te,re,H*.7),ut(),R.render(re)}function $(re){Re=requestAnimationFrame($);let ee=Math.min(.05,Math.max(.001,(re-Qe)/1e3||.016));if(Qe=re,Te+=ee,Ht(ee/2),Ht(ee/2),D(ee),Ye++,qt+=ee,Ye===90){let he=qt/Ye;he>.024&&s>1?(s=1,i.setPixelRatio(1),R.setPixelRatio(1),se()):he>.03&&(N.enabled=!1,f.shadow.mapSize.set(1024,1024),f.shadow.map?.dispose(),f.shadow.map=null),Ye=0,qt=0}}function se(){I=n.clientWidth||window.innerWidth,E=n.clientHeight||window.innerHeight,i.setSize(I,E,!1),R.setSize(I,E),l.aspect=I/E,l.updateProjectionMatrix(),e&&_e()}let j=0,_e=()=>{j||(j=requestAnimationFrame(()=>{j=0,D(.016)}))},ne={setRoast(re,ee){ue=re,ee&&(Le=re),e&&_e()},getRoast:()=>Le,setScene(re,ee,he){Q={from:re,to:ee,k:he},e&&_e()},pointer(re,ee){e||F.set(re,ee)},stir(...re){e||Hn(...re)},resize:se,start(){if(!je){if(je=!0,e){_e();return}Qe=performance.now(),Re=requestAnimationFrame($)}},stop(){je=!1,cancelAnimationFrame(Re)}};return n.addEventListener("webglcontextlost",re=>{re.preventDefault(),ne.stop(),n.dispatchEvent(new CustomEvent("scene-lost"))}),se(),Y(),L.pos.copy(B.pos),L.look.copy(B.look),L.ox=B.ox,L.oy=B.oy,ne}var LT,ku,tr,H0=He(()=>{Ri();b0();M0();A0();E0();Lu();Uu();k0();z0();Rn();LT=n=>()=>(n=n*48271%2147483647)/2147483647,ku=(n,e,t)=>Math.min(t,Math.max(e,n)),tr=(n,e,t)=>{let i=ku((t-n)/(e-n),0,1);return i*i*(3-2*i)}});function Ko(){let n=document.getElementById("scene-flat");if(!n||n.hidden)return;let e=n.clientWidth,t=n.clientHeight,i=Math.min(2,devicePixelRatio||1);n.width=e*i,n.height=t*i;let s=n.getContext("2d");s.scale(i,i);let r=Math.min(e,t)*.46,a=e/2,l=t/2,c=s.createRadialGradient(a,l+r*.7,r*.1,a,l,r);c.addColorStop(0,"#7a2c08"),c.addColorStop(.6,"#1c100a"),c.addColorStop(1,"#0d0907"),s.fillStyle=c,s.beginPath(),s.arc(a,l,r,0,7),s.fill(),s.save(),s.beginPath(),s.arc(a,l,r,0,7),s.clip();let o=5,u=()=>(o=o*16807%2147483647)/2147483647;for(let f=0;f<620;f++){let d=u(),h=a+(u()-.5)*2*r,p=l+r-d*d*r*.9;Bd(s,h,p,r*.055,u()*6,Zo[$r]+(u()-.5)*.08,.55+d*.65)}s.restore(),s.lineWidth=r*.07,s.strokeStyle="#2b211b",s.beginPath(),s.arc(a,l,r,0,7),s.stroke(),s.lineWidth=r*.012,s.strokeStyle="#c79a5c",s.beginPath(),s.arc(a,l,r*.965,0,7),s.stroke()}function q0(){return kT||=OT()}async function OT(){if(!(Jt||df||Ir)){df=!0;try{let{createStage:n}=await Promise.resolve().then(()=>(H0(),V0));Jt=n(Fa(),{reduced:Ou()}),Fa().addEventListener("scene-lost",G0),Jt.setScene(...hf),Jt.setRoast(Zo[$r],!0),Bu&&!document.hidden&&Jt.start(),Fa().classList.add("ready")}catch(n){console.warn("Scène 3D indisponible",n),G0()}df=!1}}function ff(n){if(Bu=n,document.getElementById("stage").hidden=!n,!n)return Jt?.stop();requestAnimationFrame(()=>setTimeout(()=>{q0(),Jt&&(Jt.setScene(...hf),Jt.setRoast(Zo[$r],!0),Jt.resize(),Jt.start()),Ir&&Ko()},30))}function Ua(n,e){Zo[n]=e,n===$r&&(Jt?.setRoast(e),Ir&&Ko())}function X0(n,e,t){hf=[n,e,t],Jt?.setScene(n,e,t);let i=t>.5?e:n;i!==$r&&($r=i,Jt?.setRoast(Zo[$r]),Ir&&Ko())}function Y0(n,e){if(Ir)return()=>{};let t=Na=n,i=()=>{Na!==t||!Jt||(t.appendChild(Fa()),Jt.setScene("client","client",0),Jt.setRoast(e,!0),Jt.resize(),Jt.start())};return requestAnimationFrame(()=>setTimeout(async()=>{await q0(),i()},30)),()=>{if(Na!==t)return;Na=null,Jt?.stop();let s=document.getElementById("stage");s.insertBefore(Fa(),s.firstChild)}}var FT,Ou,Jt,df,Bu,Ir,Zo,$r,hf,UT,Fa,G0,kT,pf,j0,Na,W0,ka=He(()=>{zd();FT=window.matchMedia("(prefers-reduced-motion: reduce)"),Ou=()=>FT.matches,Jt=null,df=!1,Bu=!1,Ir=!1,Zo={hero:.3,cafes:.67,abo:.67,pros:.68,maison:.68},$r="hero",hf=["hero","hero",0],UT=null,Fa=()=>UT||=document.getElementById("scene");G0=()=>{Ir=!0,Jt=null,Fa().hidden=!0,document.getElementById("scene-flat").hidden=!1,Ko()},kT=null;pf=(n,e)=>Jt?.pointer(n,e),j0=(n,e,t,i)=>Jt?.stir(n,e,t,i),Na=null;document.addEventListener("visibilitychange",()=>{Jt&&(document.hidden?Jt.stop():(Bu||Na)&&Jt.start())});W0=0;window.addEventListener("resize",()=>{clearTimeout(W0),W0=setTimeout(()=>{!Bu&&!Na||(Jt?.resize(),Ir&&Ko())},120)})});var gf,Vi,Hi,Pr,Qo,K0,xi,zu,Q0,yi,Vu,el,BT,Gi,Oa,zT,Qn,Tn,J0,Ba,pe,$e,Ci,bi,Ln,nr,VT,$i,gt,Dr,HT,GT,os,Mi,An,ci,ls,Bn,ei,WT,Hu,Lr,ev,Z0,Nr,Gu,Fr,lt,zn,ir,cs,Ur,mf,kr,vf,tv,Wi,za,_f,nv,$t=He(()=>{ft();Ka();Rn();gf=.055,Vi=[250,500,1e3],Hi=["En grains","Espresso","Moka","Filtre","Piston"],Pr=[1,2,3,4],Qo=12e3,K0=Hr,xi={velo:"Livraison à vélo (Paris)",colis:"Colis",retrait:"Retrait à la brûlerie"},zu=n=>xi[n].charAt(0).toLowerCase()+xi[n].slice(1),Q0={fixe:"Toujours le même",rotation:"Une rotation que je choisis",surprise:"Au choix de la torréfactrice"},yi={a_preparer:"À préparer",prete:"Prête",en_livraison:"En livraison",livree:"Livrée",annulee:"Annulée"},Vu=["a_preparer","prete","en_livraison","livree"],el={site:"Boutique",abonnement:"Abonnement",pro:"Professionnel"},BT={250:32,500:41,1e3:58},Gi=(n,e)=>Math.round(n.price250*{250:1,500:1.9,1e3:3.6}[e]/10)*10,Oa=(n,e,t)=>e==="retrait"||t>=n.settings.freeShipping?0:n.settings.shipping,zT=n=>n.reduce((e,t)=>e+t.unit*t.qty,0),Qn=(n,e=0,t="ttc")=>{let i=zT(n)+e;if(t==="ht"){let r=Math.round(i*gf);return{ht:i,tva:r,ttc:i+r,shipping:e}}let s=Math.round(i/(1+gf));return{ht:s,tva:i-s,ttc:i,shipping:e}},Tn=n=>n.reduce((e,t)=>e+t.format*t.qty,0),J0=new WeakMap,Ba=n=>{let e=J0.get(n);return(!e||e.n!==n.length)&&J0.set(n,e={n:n.length,map:new Map(n.map(t=>[t.id,t]))}),e.map},pe=(n,e)=>Ba(n.coffees).get(e),$e=(n,e)=>Ba(n.clients).get(e),Ci=(n,e)=>Ba(n.orders).get(e),bi=(n,e)=>Ba(n.batches).get(e),Ln=(n,e)=>Ba(n.roasts).get(e),nr=(n,e)=>Ba(n.greenLots).get(e),VT=(n,e)=>Qn(e.lines,e.shipping,$e(n,e.clientId).type==="pro"?"ht":"ttc").ttc,$i=VT,gt=n=>n.coffees.filter(e=>e.status!=="archive"),Dr=(n,e)=>n.batches.reduce((t,i)=>i.coffeeId===e?t+i.remaining:t,0),HT=(n,e)=>n.orders.reduce((t,i)=>i.status==="a_preparer"?t+Tn(i.lines.filter(s=>s.coffeeId===e)):t,0),GT=(n,e,t=7)=>n.subscriptions.reduce((i,s)=>!s.paused&&_t(s.nextDate,J())<=t&&Bn(n,s,s.nextDate)===e?i+s.format:i,0),os=n=>gt(n).map(e=>{let t=Dr(n,e.id),i=HT(n,e.id),s=GT(n,e.id),r=Math.max(0,i+s-t),a=Math.ceil(r/.855/100)*100;return{coffee:e,stock:t,reserved:i,subs:s,missing:r,green:a,batches:Math.ceil(a/Qo)}}),Mi=(n=J())=>Gr(n),An=(n=J())=>ni(n),ci=(n=J())=>An(Ee(Mi(n),1)),ls=(n,e=4)=>Array.from({length:e},(t,i)=>An(Ee(n.nextDate,i*7*n.every))),Bn=(n,e,t)=>{if(e.overrides?.[t])return e.overrides[t];let i=Math.max(0,Math.round(_t(t,e.since)/(7*e.every)));if(e.plan==="rotation"&&e.rotation.length)return e.rotation[i%e.rotation.length];if(e.plan==="surprise"){let s=gt(n);return s[i%s.length].id}return e.coffeeId},ei=(n,e,t)=>{let i=pe(n,t?Bn(n,e,t):e.coffeeId),s=Math.round(Gi(i,e.format)*(1-n.settings.subDiscount/100)/10)*10,r=Oa(n,e.mode,s);return{unit:s,shipping:r,total:s+r}},WT=[600,660,900,960],Hu=(n,e,t,i,s,r)=>n.appointments.find(a=>a.id!==r&&a.status!=="annule"&&a.date===e&&a.by===s&&t<a.at+a.duration&&a.at<t+i),Lr=(n,{days:e=[2,4],times:t=WT,duration:i=60,by:s="nadia",count:r=6}={})=>{let a=[];for(let l=Ee(J(),1),c=0;a.length<r&&c<90;l=Ee(l,1),c++)if(!(!e.includes(bn(l))||kn(l)))for(let o of t)Hu(n,l,o,i,s)||a.push({date:l,at:o});return a.slice(0,r)},ev=(n,e=6)=>Lr(n,{count:e}),Z0=25,Nr=(n,e,t,i)=>n.find(s=>s.id!==i&&s.date===e&&t<s.at+Z0&&s.at<t+Z0),Gu=n=>n.payments.reduce((e,t)=>e+t.amount,0),Fr=(n,e)=>n.credits.filter(t=>t.invoiceId===e.id),lt=(n,e)=>e.cancelled?0:e.ttc-Gu(e)-Fr(n,e).reduce((t,i)=>t+i.ttc,0),zn=(n,e)=>!e.paidAt&&!e.cancelled&&e.dueDate<J()&&lt(n,e)>0,ir=(n,e)=>e.cancelled?"Annulée":lt(n,e)<=0?"Payée":zn(n,e)?"En retard":Gu(e)>0?"Partielle":"À payer",cs=n=>Qn(n.lines,0,"ht"),Ur=(n,e)=>`${pe(n,e.coffeeId).short} · ${e.format>=1e3?"1 kg":e.format+" g"}${e.grind?" · "+e.grind.toLowerCase():""}`,mf=new Map,kr=(n,e)=>{if(e.curve)return e.curve;if(!mf.has(e.id+e.offset)){let t=n.profiles.find(i=>i.coffeeId===e.coffeeId);mf.set(e.id+e.offset,hr(t.schedule.map(([i,s])=>[i,s+(e.offset||0)]),e.dropTemp).curve)}return mf.get(e.id+e.offset)},vf=(n,e)=>{let t=n.roasts.filter(s=>s.greenLotId===e.id),i=t.length?t.reduce((s,r)=>s+r.loss,0)/t.length:Li(n.profiles.find(s=>s.coffeeId===e.coffeeId).dropTemp,110);return{loss:i,perKg:Math.round((e.costPerKg+e.transport)/(1-i/100)),roasts:t.length,out:t.reduce((s,r)=>s+r.out,0)}},tv=(n,e,t=J())=>{let i=new Map(n.greenLots.map(a=>[a.id,vf(n,a).perKg])),s=a=>i.get(Ln(n,a.roastId)?.greenLotId)||0,r=new Map(n.coffees.map(a=>[a.id,{coffee:a,grams:0,sales:0,cost:0}]));for(let a of n.orders){if(a.status!=="livree"||a.deliveryDate<e||a.deliveryDate>t)continue;let l=$e(n,a.clientId).type==="pro",c=0,o=a.allocations[0]?.grams||0;for(let u of a.lines){let f=r.get(u.coffeeId),d=u.format*u.qty;f.grams+=d,f.sales+=l?u.unit*u.qty:Math.round(u.unit*u.qty/(1+gf)),f.cost+=u.qty*BT[u.format];let h=d;for(;h>0&&a.allocations[c];){let p=Math.min(h,o);f.cost+=p/1e3*s(bi(n,a.allocations[c].batchId)),h-=p,o-=p,o||(o=a.allocations[++c]?.grams||0)}}}return[...r.values()].filter(a=>a.grams).map(a=>({...a,cost:Math.round(a.cost),margin:a.sales-Math.round(a.cost),rate:a.sales?(a.sales-a.cost)/a.sales:0})).sort((a,l)=>l.margin-a.margin)},Wi=(n=0)=>{let e=hn(J()),t=new Date(e.getFullYear(),e.getMonth()+n,15);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}`},za=(n,e)=>{let t=n.archive.find(r=>r.month===e);if(t)return{month:e,pro:t.pro,boutique:t.boutique,abo:t.abo,total:t.pro+t.boutique+t.abo,kg:t.kg,gained:t.gained,lost:t.lost};let i={month:e,pro:0,boutique:0,abo:0,total:0,kg:0,gained:0,lost:0},s=r=>r.mode==="ht"?"pro":Ci(n,r.orderId)?.channel==="abonnement"?"abo":"boutique";for(let r of n.invoices)!r.cancelled&&r.date.startsWith(e)&&(i[s(r)]+=r.ht);for(let r of n.credits)if(r.date.startsWith(e)){let a=n.invoices.find(l=>l.id===r.invoiceId);i[s(a)]-=r.ht}i.total=i.pro+i.boutique+i.abo;for(let r of n.roasts)r.date.startsWith(e)&&(i.kg+=r.out);return i.gained=n.subscriptions.filter(r=>r.since.startsWith(e)).length+n.ended.filter(r=>r.since.startsWith(e)).length,i.lost=n.ended.filter(r=>r.until.startsWith(e)).length,i},_f=(n,e)=>{let t={};for(let i of n.journal.filter(s=>s.clientId===e))for(let s of i.tags)t[s]=(t[s]||0)+i.rating-2.5;return t},nv=(n,e)=>{let t=_f(n,e),i=new Set(n.journal.filter(s=>s.clientId===e).map(s=>s.coffeeId));return gt(n).map(s=>{let r=s.tags.filter(a=>t[a]>0);return{coffee:s,shared:r,isNew:!i.has(s.id),score:r.reduce((a,l)=>a+t[l],0)+(i.has(s.id)?0:1.5)}}).sort((s,r)=>r.score-s.score)}});var xf,Ie,mn,iv,_n,Wt,Wu,yf,qu,Xu,ju,Yu,bf,sv,Ju,Or,rv,av,Zu,tl,ov,Br,Ku,nl,Qu,qT,XT,ed,Cs,sr,il,td,lv,cv,uv,dv,hv,nd,Va,fv,pv,mv,gv,vv,_v,xv,yv,Mf,bv,Sf,Tf,id,Mv,Af,sd,wf,Sv,Tv,rd,Av,Ha,ad,wv,Ev,Ga,rr,Rv,Cv,od,ld,$v,Iv,Pv,Dv,Lv,Nv,Fv,Ef,Uv,kv,Ov,Bv,zv,Vv,zt=He(()=>{Fd();ft();$t();Rn();xf=class extends Error{},Ie=n=>{throw new xf(n)},mn=(n,e)=>`${e}${++n.seq.id}-${Date.now().toString(36)}`,iv=()=>{let n=new Date;return Pt(n.getHours()*60+n.getMinutes())},_n=(n,e,t,i=null)=>{n.log.push({id:mn(n,"lg"),date:J(),time:iv(),text:e,link:t,clientId:i}),n.log.length>200&&n.log.shift()},Wt=(n,e)=>(String(n??"").trim()||Ie(e),String(n).trim()),Wu=n=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(n).trim()),yf=(n,e,t="particulier")=>{let i=String(e.email).trim().toLowerCase(),s=n.clients.find(r=>r.email.toLowerCase()===i);return s?(e.address&&(s.address=e.address,s.zip=e.zip||s.zip),e.phone&&(s.phone=e.phone)):(s={id:mn(n,"c"),type:t,name:Wt(e.name,"Indiquez votre nom."),contact:e.contact||e.name,email:i,phone:e.phone||"",address:e.address||"",zip:e.zip||"",city:e.city||"Paris",since:J()},t==="pro"?s.pro={role:"",activity:"Nouveau client",delay:n.settings.proDelay,discount:0,day:4,every:1,standing:[],machine:"",hours:"",status:"actif",until:null,lostReason:""}:s.prefs={method:"v60",grinder:"Pas de moulin, café moulu à la brûlerie",cups:2,note:"",notify:{roast:!0,delivery:!0,news:!1}},n.clients.push(s)),s},qu=(n,e,t,i,s="carte")=>{let r=$e(n,e.clientId),a=r.type==="pro"?"ht":"ttc",l=Qn(e.lines,e.shipping,a),c={id:mn(n,"f"),number:`FA-${1200+ ++n.seq.invoice}`,clientId:e.clientId,orderId:e.id,date:t,dueDate:a==="ht"?Ee(t,r.pro.delay):t,lines:e.lines,shipping:e.shipping,mode:a,...l,payments:i?[{date:t,amount:l.ttc,method:s}]:[],paidAt:i?t:null};return n.invoices.push(c),e.invoiceId=c.id,c},Xu=(n,e)=>{let t={id:mn(n,"o"),number:`BM-${++n.seq.order+400}`,date:J(),status:"a_preparer",allocations:[],invoiceId:null,tourId:null,shipping:0,...e};return n.orders.push(t),t},ju=(n,e,t)=>ke(i=>{let s=i.cart.find(r=>r.coffeeId===n&&r.format===e&&r.grind===t);s?s.qty=Math.min(20,s.qty+1):i.cart.push({coffeeId:n,format:e,grind:t,qty:1})}),Yu=(n,e)=>ke(t=>{e<1?t.cart.splice(n,1):t.cart[n].qty=Math.min(20,e)}),bf=n=>n.cart.map(e=>({...e,unit:Gi(pe(n,e.coffeeId),e.format)})),sv=n=>ke(e=>{e.cart.length||Ie("Votre panier est vide."),Wt(n.name,"Indiquez votre nom."),Wu(n.email)||Ie("L’adresse e-mail n’est pas valide."),n.mode!=="retrait"&&(Wt(n.address,"Indiquez l’adresse de livraison."),/^\d{5}$/.test(n.zip||"")||Ie("Le code postal compte cinq chiffres.")),n.mode==="velo"&&!String(n.zip).startsWith("75")&&Ie("La livraison à vélo se limite à Paris. Choisissez le colis.");let t=yf(e,n),i=bf(e),s=Qn(i),r=Xu(e,{clientId:t.id,lines:i,shipping:Oa(e,n.mode,s.ttc),channel:"site",mode:n.mode,deliveryDate:ci()});return qu(e,r,J(),!0),_n(e,`Commande ${r.number} passée sur le site par ${t.name}`,"#/gestion/commandes",t.id),e.cart=[],e.currentClientId=t.id,{number:r.number,date:r.deliveryDate,ttc:Qn(r.lines,r.shipping).ttc}}).result,Ju=(n,e)=>ke(t=>{Wt(n.name,"Indiquez votre nom."),Wu(n.email)||Ie("L’adresse e-mail n’est pas valide."),e.mode!=="retrait"&&(Wt(n.address,"Indiquez l’adresse de livraison."),/^\d{5}$/.test(n.zip||"")||Ie("Le code postal compte cinq chiffres.")),e.mode==="velo"&&!String(n.zip).startsWith("75")&&Ie("La livraison à vélo se limite à Paris. Choisissez le colis.");let i=yf(t,n),s={id:mn(t,"s"),clientId:i.id,plan:"fixe",rotation:[],overrides:{},...e,nextDate:ci(),paused:!1,since:J()};return _n(t,`Nouvel abonnement : ${i.name}`,"#/gestion/abonnements",i.id),t.subscriptions.push(s),t.currentClientId=i.id,s}).result,Or=(n,e)=>n.subscriptions.find(t=>t.id===e)||Ie("Abonnement introuvable."),rv=n=>ke(e=>{let t=Or(e,n);t.nextDate=An(Ee(t.nextDate,7*t.every))}),av=n=>ke(e=>{let t=Or(e,n),i=ci();t.nextDate<=i&&Ie("Cette livraison est déjà la plus proche possible.");let s=An(Ee(t.nextDate,-7));t.nextDate=s<i?i:s}),Zu=(n,e)=>ke(t=>{let i=Or(t,n);e.plan==="rotation"&&!(e.rotation||i.rotation).length&&(e={...e,rotation:[i.coffeeId]}),e.rotation&&!e.rotation.length&&Ie("Gardez au moins un café dans la rotation."),Object.assign(i,e)}),tl=(n,e,t)=>ke(i=>{let s=Or(i,n);t?s.overrides[e]=t:delete s.overrides[e]}),ov=(n,e,t)=>ke(i=>{let s=Or(i,n);Wt(e,"Indiquez le premier jour d’absence."),Wt(t,"Indiquez le dernier jour d’absence."),t<e&&Ie("La fin précède le début."),t<J()&&Ie("Cette période est déjà passée.");let r=0;for(;s.nextDate>=e&&s.nextDate<=t;)s.nextDate=An(Ee(s.nextDate,7*s.every)),r++;return s.away={from:e,to:t},_n(i,`${$e(i,s.clientId).name} sera absent du ${e} au ${t}`,"#/gestion/abonnements",s.clientId),r}).result,Br=(n,e)=>ke(t=>{let i=Or(t,n);i.paused=e,!e&&i.nextDate<ci()&&(i.nextDate=ci())}),Ku=(n,e="Arrêt demandé.")=>ke(t=>{let i=Or(t,n);t.ended.push({clientId:i.clientId,since:i.since,until:J(),coffeeId:i.coffeeId,format:i.format,reason:e}),t.subscriptions=t.subscriptions.filter(s=>s.id!==n),_n(t,`Abonnement arrêté : ${$e(t,i.clientId).name}`,"#/gestion/abonnements",i.clientId)}),nl=n=>n.subscriptions.filter(e=>!e.paused&&e.nextDate<=Ee(J(),3)),Qu=()=>ke(n=>{let e=nl(n);return e.length||Ie("Aucun abonnement à préparer d’ici trois jours."),e.forEach(t=>{let i=ei(n,t,t.nextDate),s=Xu(n,{clientId:t.clientId,lines:[{coffeeId:Bn(n,t,t.nextDate),format:t.format,qty:1,grind:t.grind,unit:i.unit}],shipping:i.shipping,channel:"abonnement",mode:t.mode,deliveryDate:t.nextDate});qu(n,s,J(),!0,"prélèvement"),t.nextDate=An(Ee(t.nextDate,7*t.every))}),_n(n,`${e.length} colis d’abonnement créés`,"#/gestion/commandes"),e.length}).result,qT=(n,e)=>{let t=[],i={};e.lines.forEach(s=>i[s.coffeeId]=(i[s.coffeeId]||0)+s.format*s.qty);for(let[s,r]of Object.entries(i)){let a=Dr(n,s);a<r&&Ie(`Stock insuffisant : ${pe(n,s).short}, ${xe(a)} en rayon pour ${xe(r)} à préparer. Torréfiez d’abord.`);let l=r;for(let c of n.batches.filter(o=>o.coffeeId===s&&o.remaining>0).sort((o,u)=>o.date.localeCompare(u.date))){let o=Math.min(l,c.remaining);if(c.remaining-=o,l-=o,t.push({batchId:c.id,grams:o}),!l)break}}e.allocations=t},XT=(n,e)=>{e.allocations.forEach(t=>{let i=n.batches.find(s=>s.id===t.batchId);i&&(i.remaining+=t.grams)}),e.allocations=[]},ed=(n,e,t)=>{if(e.status===t)return;e.status==="livree"&&Ie("Une commande livrée ne change plus de statut."),e.status==="annulee"&&Ie("Cette commande est annulée.");let i=e.status!=="a_preparer";if(t==="a_preparer"||t==="annulee"?i&&XT(n,e):i||qT(n,e),e.status=t,_n(n,`${e.number} ${yi[t].toLowerCase()} (${$e(n,e.clientId).name})`,"#/gestion/commandes",e.clientId),t==="livree"){e.invoiceId||qu(n,e,J(),!1),e.deliveryDate>J()&&(e.deliveryDate=J());let s=n.tours.find(r=>r.stops.includes(e.id));s&&s.stops.every(r=>n.orders.find(a=>a.id===r).status==="livree")&&(s.status="terminee")}if(t==="annulee"){let s=n.invoices.find(r=>r.id===e.invoiceId);s&&(s.cancelled=!0),n.tours.forEach(r=>r.stops=r.stops.filter(a=>a!==e.id)),e.tourId=null}},Cs=(n,e)=>n.orders.find(t=>t.id===e)||Ie("Commande introuvable."),sr=(n,e)=>ke(t=>ed(t,Cs(t,n),e)),il=n=>ke(e=>{let t=0,i=0;return n.forEach(s=>{let r=Cs(e,s),a=structuredClone(e.batches);try{ed(e,r,"prete"),t++}catch{e.batches=a,r.allocations=[],i++}}),t||Ie("Aucune de ces commandes ne peut être préparée : il manque du café."),{ok:t,ko:i}}).result,td=(n,e)=>ke(t=>{e.clientId||Ie("Choisissez un client."),e.lines.length||Ie("Ajoutez au moins un café."),e.lines.some(l=>!(l.qty>=1))&&Ie("Les quantités doivent être d’au moins 1."),e.deliveryDate||Ie("Indiquez la date de livraison.");let i=$e(t,e.clientId),s=e.lines.map(l=>({...l,unit:i.type==="pro"?Math.round(pe(t,l.coffeeId).pro*l.format/1e3):Gi(pe(t,l.coffeeId),l.format)})),r=i.type==="pro"?0:Oa(t,e.mode,Qn(s).ttc);if(n){let l=Cs(t,n);return l.status!=="a_preparer"&&Ie("Seule une commande à préparer se modifie."),l.invoiceId&&Ie("Cette commande est déjà facturée : annulez-la pour la refaire."),Object.assign(l,{clientId:i.id,lines:s,shipping:r,deliveryDate:e.deliveryDate,mode:e.mode}),l}let a=Xu(t,{clientId:i.id,lines:s,shipping:r,channel:i.type==="pro"?"pro":"site",mode:e.mode,deliveryDate:e.deliveryDate});return i.type==="particulier"&&qu(t,a,J(),!0),a}).result,lv=(n,e)=>ke(t=>{let i=Math.round(e.kg*1e3);i>0||Ie("Le poids reçu doit être positif."),e.cost>0||Ie("Indiquez le prix d’achat au kilo."),Wt(e.supplier,"Indiquez le fournisseur."),Wt(e.receivedAt,"Indiquez la date de réception."),e.receivedAt>J()&&Ie("La réception ne peut pas être dans le futur.");let s={coffeeId:e.coffeeId,supplier:e.supplier.trim(),receivedAt:e.receivedAt,costPerKg:Math.round(e.cost*100),kgReceived:i};if(n){let r=t.greenLots.find(l=>l.id===n),a=r.kgReceived-r.gramsLeft;i<a&&Ie(`Ce lot a déjà fourni ${xe(a)} au tambour.`),Object.assign(r,s,{gramsLeft:i-a})}else{let r=`${e.coffeeId.slice(0,3).toUpperCase()}-${360+t.greenLots.length}`;t.greenLots.push({id:mn(t,"lot"),ref:r,gramsLeft:i,transport:62,orderedAt:e.receivedAt,bags:`${Math.ceil(e.kg/30)} sacs`,moisture:null,density:null,screen:"",defects:null,harvest:new Date().getFullYear(),status:"en stock",cupping:null,...s}),_n(t,`Sac ${r} réceptionné`,"#/gestion/cafe-vert")}}),cv=n=>ke(e=>{e.roasts.some(t=>t.greenLotId===n)&&Ie("Ce lot figure dans vos fournées : il reste dans l’historique."),e.greenLots=e.greenLots.filter(t=>t.id!==n)}),uv=(n,e,t)=>ke(i=>{let s=i.batches.find(r=>r.id===n);e>=0||Ie("Le poids ne peut pas être négatif."),e>s.grams&&Ie(`Cette fournée pesait ${xe(s.grams)} à la sortie.`),Wt(t,"Notez la raison de la correction."),s.remaining=Math.round(e),s.note=t.trim()}),dv=({coffeeId:n,greenLotId:e,charge:t,curve:i,duration:s,fcAt:r,dropTemp:a,planId:l})=>ke(c=>{let o=c.greenLots.find(p=>p.id===e);(!o||o.status==="en route"||o.gramsLeft<t)&&Ie("Ce lot n’a plus assez de café vert.");let u=r?s-r:0,f=Li(a,u),d=Math.round(t*(1-f/100)/10)*10;o.gramsLeft-=t;let h={id:mn(c,"r"),code:`T${1e3+ ++c.seq.roast}`,coffeeId:n,greenLotId:e,date:J(),at:new Date().getHours()*60+new Date().getMinutes(),by:"nadia",charge:t,out:d,loss:f,duration:s,fcAt:r,dropTemp:a,curve:i};return o.gramsLeft<6e3&&(o.status="épuisé"),_n(c,`Fournée ${h.code} : ${xe(d)} de ${pe(c,n).short}`,"#/gestion/torrefaction"),c.roasts.push(h),c.batches.push({id:mn(c,"b"),roastId:h.id,coffeeId:n,date:J(),grams:d,remaining:d}),l&&(c.planned=c.planned.filter(p=>p.id!==l)),h}).result,hv=n=>ke(e=>{Wt(n.date,"Choisissez un jour."),n.date<J()&&Ie("Ce jour est passé."),n.at>=420&&n.at<=1140||Ie("La brûlerie torréfie de 7 h à 19 h."),n.charge>=1e3&&n.charge<=Qo||Ie("Le tambour prend entre 1 et 12 kg.");let t=Nr(e.planned,n.date,n.at);t&&Ie(`Le tambour est déjà pris par ${pe(e,t.coffeeId).short} à ${String(Math.floor(t.at/60)).padStart(2,"0")}:${String(t.at%60).padStart(2,"0")}.`),e.planned.push({id:mn(e,"pl"),by:"nadia",...n})}),nd=n=>ke(e=>{e.planned=e.planned.filter(t=>t.id!==n)}),Va=(n,e,t)=>ke(i=>{let s=Cs(i,n);if(s.mode!=="velo"&&Ie("Cette commande ne part pas à vélo."),i.tours.forEach(a=>a.stops=a.stops.filter(l=>l!==n)),!e){s.tourId=null;return}let r=i.tours.find(a=>a.id===e);r.status==="terminee"&&Ie("Cette tournée est terminée."),r.stops.length>=12&&Ie("Le vélo est plein : douze arrêts au plus."),r.stops.splice(t??r.stops.length,0,n),s.tourId=e,s.deliveryDate=r.date}),fv=(n,e)=>ke(t=>{Wt(n,"Choisissez un jour."),n<J()&&Ie("Ce jour est passé."),t.tours.some(s=>s.date===n)&&Ie("Une tournée existe déjà ce jour-là.");let i={id:mn(t,"t"),date:n,driver:Wt(e,"Qui roule ?"),start:540,stops:[],status:"prevue"};return t.tours.push(i),i.id}).result,pv=n=>ke(e=>{e.tours.find(i=>i.id===n).status!=="prevue"&&Ie("Une tournée partie ne se supprime pas."),e.orders.forEach(i=>{i.tourId===n&&(i.tourId=null)}),e.tours=e.tours.filter(i=>i.id!==n)}),mv=n=>ke(e=>{let t=e.tours.find(r=>r.id===n);t.stops.length||Ie("Ajoutez des arrêts avant de partir.");let i=t.stops.map(r=>Cs(e,r)),s=i.filter(r=>r.status==="a_preparer");s.length&&Ie(`Encore à préparer : ${s.map(r=>r.number).join(", ")}.`),i.forEach(r=>r.status==="prete"&&ed(e,r,"en_livraison")),t.status="en_cours"}),gv=(n,e)=>ke(t=>{t.tours.find(s=>s.id===n).status!=="en_cours"&&Ie("La tournée n’est pas partie."),ed(t,Cs(t,e),"livree")}),vv=n=>ke(e=>{Wt(n.name,"Indiquez le nom de votre établissement."),Wt(n.contact,"Indiquez votre nom."),Wu(n.email)||Ie("L’adresse e-mail n’est pas valide."),n.kg>=1||Ie("Indiquez une quantité d’au moins 1 kg par semaine.");let t={id:mn(e,"q"),date:J(),name:n.name.trim(),contact:n.contact.trim(),email:n.email.trim(),phone:n.phone||"",kg:n.kg,coffees:n.coffees||"",message:n.message||"",status:"nouvelle",clientId:null};return e.requests.push(t),n.slot&&(Hu(e,n.slot.date,n.slot.at,60,"nadia")&&Ie("Ce créneau vient d’être pris. Choisissez-en un autre."),e.appointments.push({id:mn(e,"a"),date:n.slot.date,at:n.slot.at,duration:60,kind:"degustation",name:t.name,clientId:null,requestId:t.id,by:"nadia",place:"À la brûlerie",prep:"",report:""})),_n(e,`Demande de ${t.name} : ${t.kg} kg par semaine`,"#/gestion/clients"),t}).result,_v=(n,e)=>ke(t=>{t.requests.find(i=>i.id===n).status=e}),xv=n=>ke(e=>{e.requests=e.requests.filter(t=>t.id!==n),e.appointments=e.appointments.filter(t=>t.requestId!==n),e.quotes=e.quotes.filter(t=>t.requestId!==n||t.status==="accepte")}),yv=(n,e)=>ke(t=>{if(e.lines.length||Ie("Ajoutez au moins une ligne."),e.lines.some(s=>!(s.qty>=1)||!(s.unit>0))&&Ie("Chaque ligne a besoin d’une quantité et d’un prix."),n)return Object.assign(t.quotes.find(s=>s.id===n),{lines:e.lines,note:e.note}),n;let i={id:mn(t,"d"),number:`DV-${++t.seq.quote}`,requestId:e.requestId||null,clientId:e.clientId||null,date:J(),validUntil:Ee(J(),30),lines:e.lines,note:e.note||"",status:"brouillon"};return t.quotes.push(i),i.id}).result,Mf=n=>ke(e=>{let t=e.quotes.find(s=>s.id===n);if(!t.clientId){let s=e.requests.find(a=>a.id===t.requestId),r=yf(e,{name:s.name,contact:s.contact,email:s.email,phone:s.phone},"pro");t.clientId=r.id,s.clientId=r.id}t.status="envoye",t.date=J(),t.validUntil=Ee(J(),30);let i=e.requests.find(s=>s.id===t.requestId);i&&(i.status="devis"),sd(e,t.clientId,"Votre devis","marsac",`Votre devis ${t.number} vous attend dans votre espace, ${ie(cs(t).ttc)} TTC.`,{kind:"devis",id:t.id}),_n(e,`Devis ${t.number} envoyé`,"#/gestion/clients",t.clientId),e.currentClientId=t.clientId}),bv=n=>ke(e=>{e.quotes=e.quotes.filter(t=>t.id!==n)}),Sf=(n,e)=>ke(t=>{let i=t.quotes.find(r=>r.id===n);i.status!=="envoye"&&Ie("Ce devis n’attend plus de réponse."),i.validUntil<J()&&Ie("Ce devis a expiré."),i.status=e?"accepte":"refuse";let s=t.requests.find(r=>r.id===i.requestId);if(s&&(s.status=e?"gagnee":"perdue"),e)return Xu(t,{clientId:i.clientId,lines:i.lines,channel:"pro",mode:"velo",deliveryDate:ci(),quoteId:i.id}).number}).result,Tf=(n,e)=>n.invoices.find(t=>t.id===e)||Ie("Facture introuvable."),id=(n,e="virement",t)=>ke(i=>{let s=Tf(i,n),r=lt(i,s);r<=0&&Ie("Cette facture est déjà soldée.");let a=t??r;a>0||Ie("Le montant doit être positif."),a>r&&Ie(`Il ne reste que ${ie(r)} à régler.`),s.payments.push({date:J(),amount:a,method:e}),a===r&&(s.paidAt=J()),_n(i,`${ie(a)} reçus pour ${s.number}`,"#/gestion/factures",s.clientId)}),Mv=(n,e,t)=>ke(i=>{let s=Tf(i,n),r=Fr(i,s).reduce((o,u)=>o+u.ttc,0);e>0||Ie("Le montant de l’avoir doit être positif."),e>s.ttc-r&&Ie(`L’avoir ne peut pas dépasser ${ie(s.ttc-r)}.`),Wt(t,"Notez la raison de l’avoir.");let a=e-Math.round(e/1.055),l={id:mn(i,"av"),number:`AV-${++i.seq.credit+40}`,invoiceId:s.id,clientId:s.clientId,date:J(),ttc:e,ht:e-a,tva:a,reason:t.trim()};i.credits.push(l);let c=e-Math.max(0,lt(i,s)+e);c>0&&s.payments.push({date:J(),amount:-c,method:"remboursement"}),lt(i,s)<=0&&(s.paidAt||=J()),_n(i,`Avoir ${l.number} de ${ie(e)} sur ${s.number}`,"#/gestion/factures",s.clientId)}),Af=(n,e)=>ke(t=>{let i=0;for(let s of[].concat(n)){let r=Tf(t,s);!zn(t,r)||r.reminders?.includes(J())||((r.reminders||=[]).push(J()),sd(t,r.clientId,"Factures en attente","marsac",e||`Petit rappel : la facture ${r.number} de ${ie(lt(t,r))} arrivait à échéance. Vous pouvez la régler depuis votre espace. Merci !`,{kind:"facture",id:r.id}),i++)}return i||Ie("Rien à relancer : les rappels du jour sont déjà partis."),i}).result,sd=(n,e,t,i,s,r=null,a="nadia")=>{let l=n.threads.find(c=>c.clientId===e&&c.subject===t);return l||n.threads.push(l={id:mn(n,"th"),clientId:e,subject:t,status:"ouvert",messages:[]}),l.status="ouvert",l.messages.forEach(c=>{c.from!==i&&(c.readAt||=J())}),l.messages.push({id:mn(n,"m"),from:i,by:i==="client"?null:a,date:J(),time:iv(),text:s,readAt:null,attach:r}),l},wf=(n,e,t,i,s)=>ke(r=>{let a=Wt(i,"Écrivez votre message."),l=sd(r,n,Wt(e,"Donnez un sujet."),t,a.slice(0,2e3),s||null);return t==="client"&&_n(r,`Message de ${$e(r,n).name} : ${l.subject}`,"#/gestion/messages",n),l.id}).result,Sv=(n,e)=>ke(t=>t.threads.find(i=>i.id===n)?.messages.forEach(i=>{i.from===e&&(i.readAt||=J())})),Tv=(n,e)=>ke(t=>{t.threads.find(i=>i.id===n).status=e?"clos":"ouvert"}),rd=n=>ke(e=>{e.currentClientId=n}),Av=(n,e)=>ke(t=>{let i=$e(t,n);e.email!==void 0&&!Wu(e.email)&&Ie("L’adresse e-mail n’est pas valide."),e.zip&&!/^\d{5}$/.test(e.zip)&&Ie("Le code postal compte cinq chiffres.");let{prefs:s,...r}=e;Object.assign(i,r),s&&Object.assign(i.prefs,s)}),Ha=(n,e)=>ke(t=>{Wt(e.coffeeId,"Choisissez un café."),e.rating>=1||Ie("Donnez une note, de une à cinq étoiles."),t.journal.push({id:mn(t,"j"),clientId:n,date:J(),orderId:null,tags:[],note:"",...e})}),ad=n=>ke(e=>{e.journal=e.journal.filter(t=>t.id!==n)}),wv=n=>ke(e=>{let t=Cs(e,n),i=$e(e,t.clientId);for(let s of t.lines){pe(e,s.coffeeId).status==="archive"&&Ie(`${pe(e,s.coffeeId).short} n’est plus à la carte.`);let r=e.cart.find(a=>a.coffeeId===s.coffeeId&&a.format===s.format&&a.grind===s.grind);r?r.qty=Math.min(20,r.qty+s.qty):e.cart.push({coffeeId:s.coffeeId,format:s.format,grind:s.grind,qty:s.qty})}return i.id}),Ev=(n,e)=>ke(t=>{let i=Cs(t,n),s=Wt(e,"Décrivez le problème.");sd(t,i.clientId,`Problème sur la commande ${i.number}`,"client",s),t.tasks.push({id:mn(t,"k"),title:`Répondre au problème sur ${i.number}`,clientId:i.clientId,assignee:"lou",due:J(),done:!1}),_n(t,`${$e(t,i.clientId).name} signale un problème sur ${i.number}`,"#/gestion/messages",i.clientId)}),Ga=n=>ke(e=>{let{date:t,at:i,duration:s=60,kind:r,name:a,clientId:l=null,by:c="nadia",place:o="À la brûlerie",prep:u=""}=n;Wt(t,"Choisissez un créneau."),Wt(a,"Indiquez avec qui."),t<J()&&Ie("Ce jour est passé.");let f=Hu(e,t,i,s,c);f&&Ie(`Le créneau est pris : ${f.name} à ${Pt(f.at)}.`),e.appointments.push({id:mn(e,"a"),date:t,at:i,duration:s,kind:r,name:a,clientId:l,requestId:null,by:c,place:o,prep:u,report:""}),_n(e,`Rendez-vous ajouté : ${a}`,"#/gestion/planning",l)}),rr=n=>ke(e=>{e.appointments=e.appointments.filter(t=>t.id!==n)}),Rv=(n,e)=>ke(t=>{t.appointments.find(i=>i.id===n).report=Wt(e,"Écrivez le compte rendu.")}),Cv=(n,e,t,i)=>ke(s=>{let r=$e(s,n),a=e.filter(l=>l.kg>0);e.some(l=>!(l.kg>=0)||l.kg>100)&&Ie("Indiquez des quantités entre 0 et 100 kg."),Object.assign(r.pro,{standing:a,day:t,every:i,status:a.length?"actif":"pause"}),_n(s,`Commande régulière modifiée : ${r.name}`,"#/gestion/clients/"+r.id,r.id)}),od=n=>ke(e=>{e.tasks.push({id:mn(e,"k"),title:Wt(n.title,"Décrivez la tâche."),clientId:n.clientId||null,assignee:n.assignee||"nadia",due:n.due||J(),done:!1})}),ld=n=>ke(e=>{let t=e.tasks.find(i=>i.id===n);t.done=!t.done,t.doneAt=t.done?J():null}),$v=n=>ke(e=>{e.tasks=e.tasks.filter(t=>t.id!==n)}),Iv=(n,e)=>ke(t=>{t.notes.push({id:mn(t,"n"),clientId:n,date:J(),by:"nadia",text:Wt(e,"Écrivez la note.")})}),Pv=n=>ke(e=>{e.notes=e.notes.filter(t=>t.id!==n)}),Dv=(n,e,t)=>ke(i=>{let s=i.greenLots.find(r=>r.id===n);e.some(r=>!(r>=0&&r<=10))&&Ie("Les notes vont de 0 à 10."),s.cupping={scores:e,notes:Wt(t,"Décrivez la tasse."),by:"nadia",date:J()},_n(i,`Dégustation du sac ${s.ref} enregistrée`,"#/gestion/cafe-vert/"+s.id)}),Lv=(n,e,t)=>ke(i=>{e>=0&&e<=10||Ie("La note va de 0 à 10."),i.roasts.find(s=>s.id===n).cupping={score:e,by:"nadia",note:t||""}}),Nv=n=>ke(e=>{let t=e.greenLots.find(i=>i.id===n);t.status="en stock",t.receivedAt=J(),_n(e,`Sac ${t.ref} arrivé`,"#/gestion/cafe-vert/"+t.id)}),Fv=(n,e,t,i)=>ke(s=>{let r=s.profiles.find(a=>a.coffeeId===n);i.fcAt===null&&Ie("Avec ce réglage, le premier craquement n’arrive pas."),i.duration-i.fcAt<40&&Ie("Vidage trop proche du craquement : le café serait cru à cœur."),s.roasts.forEach(a=>{a.coffeeId===n&&!a.curve&&(a.curve=kr(s,a))}),Object.assign(r,i,{schedule:e,dropTemp:t,version:r.version+1}),_n(s,`Profil ${pe(s,n).short} : version ${r.version}`,"#/gestion/profils")}),Ef=(n,e,t)=>ke(i=>{let s=i.planned.find(a=>a.id===n);e<J()&&Ie("Ce jour est passé.");let r=Nr(i.planned,e,t,n);r&&Ie(`Le tambour est déjà pris à ${Pt(r.at)}.`),s.date=e,s.at=t}),Uv=()=>ke(n=>{let e=0,t=Mi();for(let i of os(n)){let s=n.planned.filter(r=>r.coffeeId===i.coffee.id&&r.date<=Ee(J(),4)).reduce((r,a)=>r+a.charge,0);for(let r=i.green-s;r>200;r-=Qo){let a=420;for(;Nr(n.planned,t,a);)a+=30;if(a>1140)break;n.planned.push({id:mn(n,"pl"),date:t,at:a,coffeeId:i.coffee.id,charge:Math.min(Qo,Math.max(4e3,Math.ceil(r/1e3)*1e3)),by:"nadia"}),e++}}return e}).result,kv=(n,e,t)=>ke(i=>{let s=Cs(i,n);s.packed={...s.packed||{},[e]:t}}),Ov=(n,e,t)=>ke(i=>{let s=i.equipment.find(r=>r.id===n);s.log.push({date:J(),by:"nadia",text:Wt(e,"Notez ce qui a été fait.")}),Wt(t,"Indiquez le prochain entretien."),t<=J()&&Ie("Le prochain entretien doit être à venir."),s.nextService=t,_n(i,`Entretien : ${s.label} (${s.serial})`,"#/gestion/materiel/"+s.id,s.clientId)}),Bv=(n,e)=>ke(t=>{let i=t.equipment.find(s=>s.id===n);i.clientId=e||null,i.status=e?"chez le client":"en réserve",i.since=J(),i.log.push({date:J(),by:"nadia",text:e?`Installé chez ${$e(t,e).name}.`:"Retour à l’atelier."})}),zv=(n,e)=>ke(t=>{n.freeShipping>=0&&n.shipping>=0||Ie("Les montants de port doivent être positifs."),n.subDiscount>=0&&n.subDiscount<=40||Ie("La remise abonné va de 0 à 40 %.");for(let i of Object.values(e))i.price250>0&&i.pro>0||Ie("Chaque café a besoin d’un prix.");Object.assign(t.settings,n),t.coffees.forEach(i=>e[i.id]&&Object.assign(i,e[i.id])),_n(t,"Tarifs et réglages mis à jour","#/gestion/reglages")}),Vv=(n,e)=>ke(t=>{Wt(e.text,"Le modèle est vide."),Object.assign(t.templates.find(i=>i.id===n),e)})});function $s({degree:n,count:e=40,size:t=.12,seed:i=7,cls:s=""}){let r=en(null);return vt(()=>{let a=()=>Mm(r.current,n,{count:e,size:t,seed:i});a();let l=new ResizeObserver(a);return l.observe(r.current),()=>l.disconnect()},[n,e,t,i]),x`<canvas class=${"pile "+s} ref=${r} aria-hidden="true"></canvas>`}var Et,JT,sl,ZT,KT,on,Vn,Vt,rl,Is,ar,wn,Zt,nn,sn=He(()=>{yt();zd();Rn();ft();$t();ii();Et=({coffee:n,degree:e=n?.roast??.6,size:t=18})=>x`<i class="bean" aria-hidden="true" style=${`--c:${Fs(e,1.15)};--s:${t}px`}></i>`,JT=`linear-gradient(90deg, ${Vr.map(([n,e])=>`${e} ${n*100}%`).join(", ")})`,sl=({degree:n,label:e})=>x`<div class="scale" role="img" aria-label=${`Torréfaction à ${Math.round(Si(n))} degrés`}>
  <i style=${`background:${JT}`}></i><b style=${`left:${n*100}%`}></b>${e&&x`<span>${e}</span>`}</div>`,ZT={a_preparer:"warn",prete:"info",en_livraison:"flame",livree:"ok",annulee:"off",Payée:"ok","À payer":"warn",Partielle:"info","En retard":"bad",Annulée:"off",nouvelle:"flame",devis:"info",gagnee:"ok",perdue:"off",brouillon:"off",envoye:"info",accepte:"ok",refuse:"bad","en stock":"ok",épuisé:"off","en route":"info",actif:"ok",pause:"warn",perdu:"off",ouvert:"flame",clos:"off"},KT={...yi,nouvelle:"Nouvelle",devis:"Devis envoyé",gagnee:"Gagnée",perdue:"Perdue",brouillon:"Brouillon",envoye:"En attente",accepte:"Accepté",refuse:"Refusé",actif:"Actif",pause:"En pause",perdu:"Parti",ouvert:"Ouvert",clos:"Réglé"},on=({s:n})=>x`<span class=${"badge "+(ZT[n]||"off")}>${KT[n]||n}</span>`,Vn=({name:n,size:e=38,team:t})=>{let i=t&&Cn.find(s=>s.id===t);return x`<span class="avatar" style=${`--a:${e}px`} title=${i?.name||n} aria-hidden="true">${Wp(i?.name||n||"?")}</span>`},Vt=n=>Cn.find(e=>e.id===n)?.name.split(" ")[0]||"La brûlerie",rl=({tabs:n,value:e,onChange:t,label:i="Rubriques"})=>x`<div class="tabs" role="tablist" aria-label=${i}>
  ${n.map(([s,r,a])=>x`<button key=${s} role="tab" aria-selected=${e===s} onClick=${()=>t(s)}>${r}${a>0&&x`<b>${a}</b>`}</button>`)}</div>`,Is=({value:n,onChange:e})=>x`<span class="stars" role=${e?"radiogroup":"img"} aria-label=${`${n||0} sur 5`}>
  ${[1,2,3,4,5].map(t=>e?x`<button type="button" role="radio" aria-checked=${n===t} aria-label=${`${t} sur 5`} class=${n>=t?"on":""} onClick=${()=>e(t)}>★</button>`:x`<i class=${n>=t?"on":""}>★</i>`)}</span>`,ar=(n,e,t,i=1)=>{let[s,r]=V([t,i]),a=e.find(o=>o[0]===s[0])?.[2],l=a?[...n].sort((o,u)=>{let f=a(o),d=a(u);return(typeof f=="number"?f-d:String(f).localeCompare(String(d),"fr"))*s[1]}):n,c=x`<tr>${e.map(([o,u,f,d])=>x`<th key=${o} class=${d||""} aria-sort=${s[0]===o?s[1]>0?"ascending":"descending":null}>
    ${f?x`<button onClick=${()=>r([o,s[0]===o?-s[1]:1])}>${u}${s[0]===o?s[1]>0?" ↑":" ↓":""}</button>`:x`<span class="sr">${u}</span>`}</th>`)}</tr>`;return[l,c]},wn=(n,e)=>{let t=r=>{let a=String(r??"");return/^[=+\-@\t\r]/.test(a)&&typeof r!="number"&&(a="'"+a),/[";\n]/.test(a)?`"${a.replace(/"/g,'""')}"`:a},i=URL.createObjectURL(new Blob(["\uFEFF"+e.map(r=>r.map(t).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"})),s=document.createElement("a");s.href=i,s.download=n,s.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)},Zt=n=>(n/100).toFixed(2).replace(".",","),nn=n=>String(n).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")});function al({degree:n,children:e}){let t=en(null);return vt(()=>Y0(t.current,n),[n]),x`<section class="c-hero">
    <div class="c-hero-scene" aria-hidden="true"><${$s} degree=${n} count=${150} size=${.045} seed=${5}/><div ref=${t} class="c-hero-gl"></div></div>
    <div class="c-hero-text">${e}</div>
  </section>`}function QT(n,e){return n.orders.filter(t=>t.clientId===e&&t.status==="livree").sort((t,i)=>i.deliveryDate.localeCompare(t.deliveryDate))[0]}function Cf(n,e){return n.orders.filter(t=>t.clientId===e&&!["livree","annulee"].includes(t.status)).sort((t,i)=>t.deliveryDate.localeCompare(i.deliveryDate))[0]}function ol(n,e){let t=e.allocations.length?Ln(n,bi(n,e.allocations[0].batchId)?.roastId):null,i=Vu.indexOf(e.status);return[["Commandée",Be(e.date),!0],["Torréfiée",t?`${Be(t.date)}, ${t.code}`:`prévue ${Ot(Mi())}`,!!t],["Préparée",i>=1?"mise en sac":"à venir",i>=1],[e.mode==="retrait"?"À retirer":e.mode==="colis"?"Expédiée":"En tournée",i>=2?"partie":Ot(e.deliveryDate),i>=2],["Reçue",i>=3?Be(e.deliveryDate):Ot(e.deliveryDate),i>=3]]}function tA({st:n,client:e,order:t}){let[i,s]=V(0),r=pe(n,t.lines[0].coffeeId),a=e.prefs?.method||"v60";return x`<li><${Et} coffee=${r} size=${22}/><div><strong>Comment était le ${r.short} ?</strong><span>Reçu ${di(t.deliveryDate)}. Votre note affine nos propositions.</span>
    <${Is} value=${i} onChange=${l=>{s(l),ce(()=>Ha(e.id,{coffeeId:r.id,rating:l,method:a,orderId:t.id}),"Merci, c’est noté dans votre journal.",{})}}/></div></li>`}function Zv({st:n,client:e}){let t=n.subscriptions.find(_=>_.clientId===e.id),i=Cf(n,e.id),s=QT(n,e.id),r=pe(n,i?i.lines[0].coffeeId:t?Bn(n,t,t.nextDate):s?.lines[0].coffeeId||"huila"),a=s?pe(n,s.lines[0].coffeeId):r,l=s&&_t(J(),s.deliveryDate)<25&&!n.journal.some(_=>_.clientId===e.id&&_.orderId===s.id)&&!n.journal.some(_=>_.clientId===e.id&&_.coffeeId===s.lines[0].coffeeId&&_.date>=s.deliveryDate),c=n.invoices.filter(_=>_.clientId===e.id&&lt(n,_)>0&&!_.cancelled),o=n.threads.filter(_=>_.clientId===e.id&&_.messages.some(M=>M.from==="marsac"&&!M.readAt)),u=n.threads.filter(_=>_.clientId===e.id).map(_=>({t:_,m:[..._.messages].reverse().find(M=>M.from==="marsac")})).filter(_=>_.m).sort((_,M)=>M.m.date.localeCompare(_.m.date))[0],f=n.appointments.filter(_=>_.clientId===e.id&&_.date>=J()).sort((_,M)=>_.date.localeCompare(M.date))[0],d=n.orders.filter(_=>_.clientId===e.id&&_.status==="livree"),h=d.reduce((_,M)=>_+Tn(M.lines),0),p=new Set(d.flatMap(_=>_.lines.map(M=>M.coffeeId))),g=t&&!t.paused?ls(t,6):[],v=qn.find(_=>_.id===(e.prefs?.method||"v60"))||qn[0],m=i?_t(i.deliveryDate,J()):t?_t(t.nextDate,J()):null;return x`
    <${al} degree=${r.roast}>
      <p class="hi">Bonjour ${e.name.split(" ")[0]}</p>
      <h1>${i?`Votre ${r.short} arrive ${di(i.deliveryDate)}.`:t&&!t.paused?`Votre ${r.short} part ${di(t.nextDate)}.`:t?"Votre abonnement est en pause.":"Envie d’un nouveau café ?"}</h1>
      <p>${r.name} : ${r.notes}.${m!=null&&m>1&&!t?.paused?` Encore ${m} jours.`:""}</p>
      <div class="row">${i?x`<a class="btn" href=${"#/client/commandes/"+i.id}>Suivre le paquet</a>`:t?.paused?x`<button class="btn" onClick=${()=>ce(()=>Br(t.id,!1),"Abonnement repris.",{undoable:!0})}>Reprendre</button>`:t?x`<a class="btn" href="#/client/cafe">Changer ce café</a>`:x`<a class="btn" href="#/client/cafe">Composer un abonnement</a>`}
      <a class="btn ghost" href=${"#/client/recettes/"+r.id}>Comment le préparer</a></div>
    </${al}>
    ${i&&x`<${eA} steps=${ol(n,i)}/>`}
    <div class="c-split">
      <div class="c-col">
        ${(l||c.length>0||o.length>0)&&x`<section><h2>On attend un mot de vous</h2><ul class="asks">
          ${l&&x`<${tA} st=${n} client=${e} order=${s}/>`}
          ${o.map(_=>x`<li key=${_.id}><${Vn} name="Lou" team=${_.messages.at(-1).by||"lou"} size=${36}/><div><strong>${_.subject}</strong><span>${_.messages.at(-1).text}</span><a class="link" href=${"#/client/messages/"+_.id}>Répondre</a></div></li>`)}
          ${c.length>0&&x`<li><i class="coin">€</i><div><strong>${ie(c.reduce((_,M)=>_+lt(n,M),0))} à régler</strong><span>${xt(c.length,"facture")}</span><a class="link" href="#/client/reglements">Voir et payer</a></div></li>`}
        </ul></section>`}
        <section class="cup"><h2>Dans votre tasse en ce moment</h2>
          <div class="cup-body"><${$s} degree=${a.roast} count=${46} size=${.11} seed=${a.price250}/>
            <div><h3>${a.name}</h3><p>${a.cup}</p><dl class="facts"><div><dt>Producteur</dt><dd>${a.producer}</dd></div><div><dt>Ferme</dt><dd>${a.farm}, ${a.altitude} m</dd></div><div><dt>${v.name}</dt><dd>${v.dose} g pour ${Math.round(v.dose*v.ratio)} g d’eau</dd></div></dl>
            <div class="row"><a class="btn sm" href=${"#/client/recettes/"+a.id}>Lancer le minuteur</a><a class="link" href=${"#/client/mescafes/"+a.id}>L’histoire de ce café</a></div></div></div></section>
      </div>
      <div class="c-col">
        ${t&&x`<section><h2>La suite</h2>${t.paused?x`<p class="muted">Aucune livraison tant que l’abonnement est en pause.</p>`:x`<ol class="next-list">${g.map((_,M)=>{let b=pe(n,Bn(n,t,_));return x`<li key=${_}><time>${Ke(Tt(_))}</time><${Et} coffee=${b}/><span><strong>${b.short}</strong>${xe(t.format)}, ${t.grind.toLowerCase()}</span><em>${ie(ei(n,t,_).total)}</em></li>`})}</ol><a class="link" href="#/client/cafe">Modifier le calendrier</a>`}</section>`}
        ${f&&x`<section class="rdv"><h2>${f.kind==="atelier"?f.name:"Votre rendez-vous"}</h2><p><strong>${Ke(qe(f.date))} à ${Pt(f.at)}</strong>, ${f.place.toLowerCase()}, avec ${Vt(f.by)}.</p><p class="muted">${f.prep}</p>
          <button class="link" onClick=${()=>ce(()=>rr(f.id),"Inscription annulée.",{undoable:!0})}>Me désinscrire</button></section>`}
        ${u&&x`<section><h2>Dernière nouvelle</h2><a class="news" href=${"#/client/messages/"+u.t.id}><${Vn} name=${Vt(u.m.by)} team=${u.m.by}/><span><strong>${u.t.subject}</strong>${u.m.text}<em>${Vt(u.m.by)}, ${Ot(u.m.date)}</em></span></a></section>`}
        <section><h2>Depuis ${_t(J(),e.since)>45?"vos débuts":"votre arrivée"}</h2>
          <p class="tally"><strong>${xe(h)}</strong> de café reçus, soit environ ${Math.round(h/14).toLocaleString("fr-FR")} tasses, de <strong>${xt(p.size,"café")}</strong> différents.</p>
          <div class="shelf-row">${[...p].map(_=>{let M=pe(n,_);return x`<a key=${_} href=${"#/client/mescafes/"+_}><${Et} coffee=${M} size=${26}/><span>${M.short}</span></a>`})}</div></section>
      </div>
    </div>`}var eA,cd=He(()=>{yt();sn();ft();ka();$t();zt();ii();eA=({steps:n})=>x`<ol class="steps">${n.map(([e,t,i])=>x`<li key=${e} class=${i?"done":""}><strong>${e}</strong><span>${t}</span></li>`)}</ol>`});function ll({data:n,series:e,format:t,height:i=220,onPick:s,picked:r,compareLabel:a}){let[l,c]=$f(),[o,u]=V(null),f=nA(Math.max(...n.map(M=>Math.max(e.reduce((b,A)=>b+M[A.key],0),M.compare||0)),1)),d=52,h=22,p=i-h-8,g=(c-d)/n.length,v=Math.min(46,g*.62),m=M=>8+p-M/f*p,_=o??r;return x`<figure class="chart-box" ref=${l}>
    <svg width=${c} height=${i} role="img" aria-label=${n.map(M=>`${M.label} : ${t(e.reduce((b,A)=>b+M[A.key],0))}`).join(", ")}>
      ${[0,.5,1].map(M=>x`<g><line class="grid" x1=${d} x2=${c} y1=${m(f*M)} y2=${m(f*M)}/><text class="tick" x=${d-8} y=${m(f*M)+4} text-anchor="end">${t(f*M,!0)}</text></g>`)}
      ${n.map((M,b)=>{let A=d+b*g+(g-v)/2,S=0;return x`<g key=${M.label} class=${"bar"+(_===b?" on":"")} onPointerEnter=${()=>u(b)} onPointerLeave=${()=>u(null)} onClick=${()=>s?.(b)}>
          <rect class="hit" x=${d+b*g} y="0" width=${g} height=${i}/>
          ${e.map(y=>{let T=M[y.key],U=m(S+T),R=m(S)-U;return S+=T,x`<rect x=${A} y=${U} width=${v} height=${Math.max(0,R-1)} fill=${y.color}/>`})}
          ${M.compare!=null&&x`<line class="compare" x1=${A-4} x2=${A+v+4} y1=${m(M.compare)} y2=${m(M.compare)}/>`}
          <text class="tick" x=${A+v/2} y=${i-6} text-anchor="middle">${M.label}</text>
        </g>`})}
    </svg>
    <figcaption>
      ${_!=null&&n[_]?x`<strong>${n[_].title||n[_].label}</strong>${e.map(M=>x`<span><i style=${`background:${M.color}`}></i>${M.name} <b>${t(n[_][M.key])}</b></span>`)}<span>Total <b>${t(e.reduce((M,b)=>M+n[_][b.key],0))}</b></span>${n[_].compare!=null&&x`<span><i class="dash"></i>${a} <b>${t(n[_].compare)}</b></span>`}`:x`${e.map(M=>x`<span><i style=${`background:${M.color}`}></i>${M.name}</span>`)}${a&&x`<span><i class="dash"></i>${a}</span>`}`}
    </figcaption>
  </figure>`}function Kv({points:n,format:e,height:t=120,color:i="var(--flame)",onPick:s,min:r}){let[a,l]=$f(),[c,o]=V(null),u=n.map(v=>v[1]),f=r??Math.min(...u)*.95,d=Math.max(...u)*1.03||1,h=v=>6+v/Math.max(1,n.length-1)*(l-12),p=v=>8+(1-(v-f)/(d-f||1))*(t-30),g=c??n.length-1;return x`<figure class="chart-box" ref=${a}>
    <svg width=${l} height=${t} role="img" aria-label=${`De ${e(u[0])} à ${e(u.at(-1))}`}
      onPointerMove=${v=>{let m=v.currentTarget.getBoundingClientRect();o(Math.max(0,Math.min(n.length-1,Math.round((v.clientX-m.left-6)/(l-12)*(n.length-1)))))}}
      onPointerLeave=${()=>o(null)} onClick=${()=>s?.(g)}>
      <path class="area" d=${`M${h(0)},${t-20} ${n.map((v,m)=>`L${h(m)},${p(v[1])}`).join(" ")} L${h(n.length-1)},${t-20}Z`} fill=${i}/>
      <polyline points=${n.map((v,m)=>`${h(m)},${p(v[1])}`).join(" ")} fill="none" stroke=${i} stroke-width="2" stroke-linejoin="round"/>
      <line class="grid" x1=${h(g)} x2=${h(g)} y1="4" y2=${t-20}/><circle cx=${h(g)} cy=${p(n[g][1])} r="4" fill=${i}/>
      <text class="tick" x="4" y=${t-4}>${n[0][0]}</text><text class="tick" x=${l-4} y=${t-4} text-anchor="end">${n.at(-1)[0]}</text>
    </svg>
    <figcaption><strong>${n[g][0]}</strong><span><b>${e(n[g][1])}</b></span></figcaption>
  </figure>`}function us({axes:n=Us,values:e,ghost:t,max:i=1,size:s="small",label:r="Profil"}){let a=n.length,l=(o,u)=>{let f=o/a*Math.PI*2-Math.PI/2;return[Math.cos(f)*u*70,Math.sin(f)*u*70]},c=o=>o.map((u,f)=>l(f,Math.max(0,u/i)).map(d=>d.toFixed(1)).join(",")).join(" ");return x`<svg class=${"radar "+s} viewBox="-134 -96 268 192" role="img" aria-label=${r+" : "+n.map((o,u)=>`${o} ${i===1?Math.round(e[u]*10):e[u]} sur 10`).join(", ")}>
    ${[.33,.66,1].map(o=>x`<polygon class="web" points=${n.map((u,f)=>l(f,o).join(",")).join(" ")}/>`)}
    ${t&&x`<polygon class="ghost" points=${c(t)}/>`}
    <polygon class="shape" points=${c(e)}/>
    ${n.map((o,u)=>{let[f,d]=l(u,1.2);return x`<text x=${f} y=${d+4} text-anchor=${Math.abs(f)<5?"middle":f>0?"start":"end"}>${o}</text>`})}
  </svg>`}function Qv({coffees:n,you:e,marked:t=[],picked:i,onPick:s}){let[r,a]=$f(),l=Math.round(Math.min(460,Math.max(300,a*.62))),c=f=>a/2+Math.max(-1,Math.min(1,f))*(a/2-54),o=f=>l/2-Math.max(-1,Math.min(1,f))*(l/2-40),u=n.map(f=>{let[d,h]=If(f);return{id:f.id,x:c(d),y:o(h)}});for(let f=0;f<40;f++)for(let d of u)for(let h of u){if(d===h)continue;let p=h.x-d.x,g=h.y-d.y;if(Math.abs(p)<92&&Math.abs(g)<27){let v=(27-Math.abs(g))/2*(g>=0?1:-1)*.5;d.y=Math.max(30,Math.min(l-26,d.y-v)),h.y=Math.max(30,Math.min(l-26,h.y+v))}}return x`<div class="fmap" ref=${r}>
    <svg width=${a} height=${l} role="group" aria-label="Carte des saveurs">
      ${[60,120,180,240].map(f=>x`<ellipse class="grid" cx=${a/2} cy=${l/2} rx=${f*(a/l)} ry=${f}/>`)}
      <line class="axis" x1="10" x2=${a-10} y1=${l/2} y2=${l/2}/><line class="axis" x1=${a/2} x2=${a/2} y1="10" y2=${l-10}/>
      <text class="tick" x="10" y=${l/2-8}>Fruité, vif</text><text class="tick" x=${a-10} y=${l/2-8} text-anchor="end">Chocolat, rond</text>
      <text class="tick" x=${a/2+8} y="18">Du corps</text><text class="tick" x=${a/2+8} y=${l-10}>Léger</text>
      ${e&&x`<g class="you" transform=${`translate(${c(e[0])},${o(e[1])})`}><circle r="46"/><circle r="6"/><text y="-12" text-anchor="middle">Votre goût</text></g>`}
      ${n.map((f,d)=>{let{x:h,y:p}=u[d],g=h<a-130;return x`<g key=${f.id} class=${"dot"+(i===f.id?" on":"")+(t.includes(f.id)?" marked":"")} transform=${`translate(${h},${p})`} tabindex="0" role="button" aria-pressed=${i===f.id} aria-label=${f.name}
        onClick=${()=>s(f.id)} onKeyDown=${v=>(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),s(f.id))}>
        <circle class="halo" r="22"/><g transform="rotate(34)"><ellipse rx="9" ry="13" fill=${Fs(f.roast,1.3)}/><path d="M1,-11 C-6,-4 7,4 -1,11" fill="none" stroke="#160a04" stroke-width="2"/></g>
        <text x=${g?17:-17} y="5" text-anchor=${g?"start":"end"}>${f.short}</text></g>`})}
    </svg>
  </div>`}var $f,nA,If,or=He(()=>{yt();Rn();$f=()=>{let n=en(null),[e,t]=V(640);return wl(()=>{let i=new ResizeObserver(([s])=>t(Math.max(260,Math.round(s.contentRect.width))));return i.observe(n.current),()=>i.disconnect()},[]),[n,e]},nA=n=>{let e=10**Math.floor(Math.log10(n||1));return Math.ceil(n/e/.5)*.5*e};If=n=>{let[e,t,,i,s,r]=Xi(n.roast),a=n.tags.some(l=>["fraise","cassis","agrume","jasmin","cerise","thé"].includes(l))?.22:0;return[(i+r-e-t)/1.7-a+(n.id.length%3-1)*.05,(s-.6)*2.1+(n.price250%70-35)/260]}});function iA({st:n,client:e}){let[t,i]=V({coffeeId:"huila",format:250,grind:"En grains",every:2,mode:e.address?"velo":"retrait"}),s=ei(n,{...t,plan:"fixe"}),r=()=>ce(()=>Ju({name:e.name,email:e.email,address:e.address,zip:e.zip},t),"Abonnement lancé. La première livraison est au calendrier.");return x`<header class="c-head"><h1>Composer un abonnement</h1><p>Torréfié deux jours avant de partir, ${n.settings.subDiscount} % de moins qu’à la boutique. Vous changez tout quand vous voulez.</p></header>
    <div class="c-split wide"><section class="stack">
      <${ds} label="Café" value=${t.coffeeId} options=${gt(n).map(a=>[a.id,a.short])} onPick=${a=>i({...t,coffeeId:a})}/>
      <${ds} label="Poids" value=${t.format} options=${Vi.map(a=>[a,xe(a)])} onPick=${a=>i({...t,format:a})}/>
      <${ds} label="Mouture" value=${t.grind} options=${Hi.map(a=>[a,a])} onPick=${a=>i({...t,grind:a})}/>
      <${ds} label="Rythme" value=${t.every} options=${Pr.map(a=>[a,a===1?"Chaque semaine":`Toutes les ${a} semaines`])} onPick=${a=>i({...t,every:a})}/>
      <${ds} label="Réception" value=${t.mode} options=${Object.entries(xi)} onPick=${a=>i({...t,mode:a})}/>
      <div class="total-line"><strong>${ie(s.total)}</strong><span>par envoi${s.shipping?`, port ${ie(s.shipping)} compris`:""}</span><button class="btn" onClick=${r}>Commencer</button></div>
    </section><section><${e_} coffee=${pe(n,t.coffeeId)}/></section></div>`}function t_({st:n,client:e}){let t=n.subscriptions.find(g=>g.clientId===e.id),[i,s]=V({from:"",to:""}),[r,a]=V(null);if(!t)return x`<${iA} st=${n} client=${e}/>`;let l=(g,v)=>ce(()=>Zu(t.id,g),v||"Abonnement mis à jour.",{undoable:!0}),c=gt(n),o=t.paused?[]:ls(t,8),u=pe(n,r||(o[0]?Bn(n,t,o[0]):t.coffeeId)),f=t.format/(7*t.every),d=f/14,h=o.filter(g=>g<=Ee(J(),91)).reduce((g,v)=>g+ei(n,t,v).total,0),p=g=>l({rotation:t.rotation.includes(g)?t.rotation.filter(v=>v!==g):[...t.rotation,g]},"Rotation mise à jour.");return x`<header class="c-head"><h1>Mon abonnement</h1><p>${xe(t.format)} ${t.every===1?"chaque semaine":`toutes les ${t.every} semaines`}, soit environ ${Yt(d)} tasses par jour. ${ie(h)} sur les trois prochains mois.</p></header>
    <div class="c-split wide">
      <section class="stack">
        <${ds} label="Ce que je reçois" value=${t.plan} options=${Object.entries(Q0)} onPick=${g=>l({plan:g})}/>
        ${t.plan!=="surprise"&&x`<ul class="picker">${c.map(g=>{let v=t.plan==="rotation"?t.rotation.indexOf(g.id):-1,m=t.plan==="fixe"?t.coffeeId===g.id:v>=0;return x`<li key=${g.id} onPointerEnter=${()=>a(g.id)} onPointerLeave=${()=>a(null)}>
          <button aria-pressed=${m} onClick=${()=>t.plan==="fixe"?l({coffeeId:g.id,overrides:{}},`${g.short} à partir de la prochaine livraison.`):p(g.id)}><${Et} coffee=${g} size=${24}/><span><strong>${g.name}</strong>${g.notes}</span><em>${v>=0?`${v+1}ᵉ`:m?"Choisi":""}</em></button></li>`})}</ul>`}
        ${t.plan==="surprise"&&x`<p class="lead-soft">Nadia choisit à chaque envoi parmi les ${c.length} cafés de la carte, sans vous servir deux fois de suite le même.</p>`}
        <${ds} label="Poids" value=${t.format} options=${Vi.map(g=>[g,xe(g)])} onPick=${g=>l({format:g})}/>
        <${ds} label="Mouture" value=${t.grind} options=${Hi.map(g=>[g,g])} onPick=${g=>l({grind:g})}/>
        <${ds} label="Rythme" value=${t.every} options=${Pr.map(g=>[g,g===1?"Chaque semaine":`${g} semaines`])} onPick=${g=>l({every:g})}/>
        <${ds} label="Réception" value=${t.mode} options=${[["velo","Vélo"],["colis","Colis"],["retrait","Retrait"]]} onPick=${g=>l({mode:g})}/>
      </section>
      <section class="stack">
        <${e_} coffee=${u}/>
        <div class="row between"><h2>Calendrier</h2>${t.paused?x`<button class="btn sm" onClick=${()=>ce(()=>Br(t.id,!1),"Abonnement repris.",{undoable:!0})}>Reprendre</button>`:x`<span class="row"><button class="btn sm ghost" onClick=${()=>ce(()=>av(t.id),"Livraison avancée d’une semaine.",{undoable:!0})}>Avancer d’une semaine</button><button class="btn sm ghost" onClick=${()=>ce(()=>rv(t.id),"La prochaine livraison est sautée.",{undoable:!0})}>Sauter la prochaine</button></span>`}</div>
        ${t.paused?x`<p class="muted">En pause : aucun envoi, aucun prélèvement.</p>`:x`<ol class="calendar">${o.map(g=>{let v=Bn(n,t,g);return x`<li key=${g}><time><b>${+g.slice(8)}</b>${new Date(g+"T12:00").toLocaleDateString("fr-FR",{month:"short"})}</time><${Et} coffee=${pe(n,v)}/>
          <select aria-label=${"Café du "+qe(g)} value=${v} onChange=${m=>ce(()=>tl(t.id,g,m.target.value),`${pe(n,m.target.value).short} pour le ${qe(g)}.`,{undoable:!0})}>${c.map(m=>x`<option value=${m.id}>${m.short}</option>`)}</select>
          <em>${ie(ei(n,t,g).total)}</em>${t.overrides[g]?x`<button class="link" onClick=${()=>ce(()=>tl(t.id,g,null),"Retour au choix habituel.")}>Annuler</button>`:x`<span></span>`}</li>`})}</ol>`}
        <form class="away" onSubmit=${g=>{g.preventDefault(),ce(()=>ov(t.id,i.from,i.to),v=>v?`${v} livraison(s) reportée(s).`:"Aucune livraison ne tombait pendant votre absence.")&&s({from:"",to:""})}}>
          <h3>Je m’absente</h3>${t.away&&t.away.to>=J()&&x`<p class="muted">Absence notée du ${Tt(t.away.from)} au ${qe(t.away.to)}.</p>`}
          <div class="row"><${Z} label="Du"><input type="date" min=${J()} value=${i.from} onInput=${g=>s({...i,from:g.target.value})}/></${Z}><${Z} label="Au"><input type="date" min=${i.from||J()} value=${i.to} onInput=${g=>s({...i,to:g.target.value})}/></${Z}><button class="btn ghost" type="submit">Reporter</button></div></form>
        <div class="row">${!t.paused&&x`<button class="btn ghost sm" onClick=${()=>ce(()=>Br(t.id,!0),"Abonnement en pause.",{undoable:!0})}>Mettre en pause</button>`}
          <button class="link danger-link" onClick=${async()=>{await fn({title:"Arrêter l’abonnement ?",body:"Les livraisons à venir sont annulées. Les commandes déjà préparées partent quand même.",ok:"Arrêter"})&&ce(()=>Ku(t.id),"Abonnement arrêté.",{undoable:!0})}}>Arrêter l’abonnement</button></div>
      </section>
    </div>`}var ds,e_,n_=He(()=>{yt();sn();or();ft();Rn();$t();zt();ds=({label:n,value:e,options:t,onPick:i})=>x`<div class="field"><span>${n}</span><div class="seg wrap" role="group" aria-label=${n}>${t.map(([s,r])=>x`<button key=${s} type="button" aria-pressed=${e===s} onClick=${()=>i(s)}>${r}</button>`)}</div></div>`;e_=({coffee:n})=>x`<div class="portrait"><h2>${n.name}</h2><p>${n.cup}</p><${us} values=${Xi(n.roast)} size="big" label="Arômes"/><${sl} degree=${n.roast} label=${n.process}/></div>`});function i_(n,{curve:e,ref:t,marks:i=[],hover:s=null,extra:r=[]}){let a=Math.min(2,devicePixelRatio||1),l=n.clientWidth,c=n.clientHeight;if(!l||!c)return;n.width=l*a,n.height=c*a;let o=n.getContext("2d");o.scale(a,a);let u=l<500,f={l:u?30:42,r:u?24:36,t:14,b:24},d=Math.max(660,Math.ceil(Math.max(e.at(-1)?.[0]||0,t?.curve.at(-1)?.[0]||0,...r.map(_=>_.curve.at(-1)[0]))/60)*60),h=_=>f.l+_/d*(l-f.l-f.r),p=_=>f.t+(1-(_-60)/230)*(c-f.t-f.b),g=_=>f.t+(1-_/45)*(c-f.t-f.b);o.font=`500 ${u?10:11}px "Rethink Sans", sans-serif`,o.lineWidth=1;for(let _=80;_<=280;_+=40)o.strokeStyle="rgba(245,232,215,.09)",o.beginPath(),o.moveTo(f.l,p(_)),o.lineTo(l-f.r,p(_)),o.stroke(),o.fillStyle="#a89888",o.textAlign="right",o.fillText(`${_}°`,f.l-6,p(_)+4);o.textAlign="left",o.fillStyle=hs.ror;for(let _=0;_<=30;_+=10)o.fillText(String(_),l-f.r+6,g(_)+4);o.textAlign="center",o.fillStyle="#a89888";for(let _=0;_<=d;_+=d>800||u?120:60)o.fillText(`${_/60} min`,Math.max(f.l+14,h(_)),c-6);let v=(_,M,b,A,S,y=[])=>{o.strokeStyle=A,o.lineWidth=S,o.setLineDash(y),o.lineJoin="round",o.beginPath(),_.forEach((T,U)=>U?o.lineTo(M(T),b(T)):o.moveTo(M(T),b(T))),o.stroke(),o.setLineDash([])};o.save(),o.beginPath(),o.rect(f.l,f.t-6,l-f.l-f.r,c-f.t-f.b+6),o.clip(),r.forEach(_=>{o.strokeStyle=_.color,o.lineWidth=2,o.beginPath(),_.curve.forEach((M,b)=>b?o.lineTo(h(M[0]),p(M[1])):o.moveTo(h(M[0]),p(M[1]))),o.stroke()}),t&&v(t.curve,_=>h(_[0]),_=>p(_[1]),hs.ref,1.5,[6,5]);let m=_=>Za(_).map((M,b)=>[_[b][0],M]).filter(M=>M[0]>=90);if(t&&v(m(t.curve),_=>h(_[0]),_=>g(_[1]),"rgba(127,196,232,.35)",1,[3,4]),e.length>1){v(e,A=>h(A[0]),A=>p(A[2]),hs.et,1.2);let _=m(e);_.length>1&&v(_,A=>h(A[0]),A=>g(A[1]),hs.ror,1.6);let M=o.createLinearGradient(0,f.t,0,c);M.addColorStop(0,"rgba(255,122,42,.28)"),M.addColorStop(1,"rgba(255,122,42,0)"),o.beginPath(),e.forEach((A,S)=>S?o.lineTo(h(A[0]),p(A[1])):o.moveTo(h(A[0]),p(A[1]))),o.lineTo(h(e.at(-1)[0]),p(60)),o.lineTo(h(e[0][0]),p(60)),o.fillStyle=M,o.fill(),v(e,A=>h(A[0]),A=>p(A[1]),hs.bt,2.6);let b=e.at(-1);o.fillStyle="#fff1e4",o.beginPath(),o.arc(h(b[0]),p(b[1]),4,0,7),o.fill()}if(o.restore(),i.forEach((_,M)=>{o.strokeStyle="rgba(245,232,215,.35)",o.setLineDash([2,3]),o.beginPath(),o.moveTo(h(_.s),f.t),o.lineTo(h(_.s),c-f.b),o.stroke(),o.setLineDash([]),o.fillStyle="#f6eee3",o.textAlign=h(_.s)>l*.7?"right":"left",o.fillText(`${_.label} ${Fn(_.s)}`,h(_.s)+(o.textAlign==="right"?-5:5),c-f.b-6-M%3*14)}),s!=null){let _=(s-f.l)/(l-f.l-f.r)*d,M=e.length>1&&_<=e.at(-1)[0]?e:t?.curve;if(M&&_>=0&&_<=d){let b=M.reduce((U,R,N)=>Math.abs(R[0]-_)<Math.abs(M[U][0]-_)?N:U,0),A=M[b],S=`${Fn(A[0])}  ${Math.round(A[1])} °C  ${Za(M)[b].toFixed(1)} °C/min${M===e?"":" (profil)"}`;o.strokeStyle="rgba(245,232,215,.6)",o.beginPath(),o.moveTo(h(A[0]),f.t),o.lineTo(h(A[0]),c-f.b),o.stroke();let y=o.measureText(S).width+16,T=Math.min(l-y-4,Math.max(4,h(A[0])-y/2));o.fillStyle="#f6eee3",o.fillRect(T,f.t,y,22),o.fillStyle="#1c0c02",o.textAlign="left",o.fillText(S,T+8,f.t+15)}}}var hs,s_=He(()=>{Rn();ft();hs={bt:"#ff7a2a",et:"#d8ab6c",ror:"#7fc4e8",ref:"rgba(246,238,227,.5)"}});function fs({curve:n,refCurve:e,marks:t,extra:i}){let s=en(null),[r,a]=V(null),l=en(null);return l.current=()=>s.current&&i_(s.current,{curve:n,ref:e,marks:t,hover:r,extra:i}),vt(()=>l.current()),vt(()=>{let c=new ResizeObserver(()=>l.current());return c.observe(s.current),()=>c.disconnect()},[]),x`<canvas class="chart" ref=${s} role="img" aria-label=${n.length>1?`Courbe de torréfaction, ${Math.round(n.at(-1)[1])} degrés à ${Fn(n.at(-1)[0])}`:"Profil de référence"}
    onPointerMove=${c=>a(c.clientX-c.currentTarget.getBoundingClientRect().left)} onPointerLeave=${()=>a(null)}></canvas>`}var Ps,ud,dd=He(()=>{yt();s_();ft();Ps=({items:n})=>x`<ul class="legend">${(n||[["Grain",hs.bt],["Air",hs.et],["Montée °C/min",hs.ror],["Profil de référence",hs.ref]]).map(([e,t])=>x`<li key=${e}><i style=${`background:${t}`}></i>${e}</li>`)}</ul>`,ud=n=>[{s:n.fcAt,label:"1er craquement"},{s:n.duration,label:"Vidage"}]});function rA({st:n,client:e}){let t=n.orders.filter(a=>a.clientId===e.id&&!["livree","annulee"].includes(a.status))[0],i=n.subscriptions.find(a=>a.clientId===e.id),s=pe(n,t?.lines[0].coffeeId||i?.coffeeId||"huila"),r=n.profiles.find(a=>a.coffeeId===s.id);return x`<header class="c-head"><h1>Mes cafés</h1><p>${t?`Votre premier paquet arrive ${di(t.deliveryDate)}. Faites connaissance en l’attendant.`:"Votre premier paquet n’est pas encore parti."}</p></header>
    <article class="detail-pane">
      <header class="fiche-head"><div><h2>${s.name}</h2><p>${s.notes}</p></div><a class="btn sm" href=${"#/client/recettes/"+s.id}>Préparer</a></header>
      <div class="fiche-grid"><div class="stack"><p class="story">${s.story}</p>
        <dl class="facts"><div><dt>Producteur</dt><dd>${s.producer}</dd></div><div><dt>Ferme ou station</dt><dd>${s.farm}</dd></div><div><dt>Altitude</dt><dd>${s.altitude.toLocaleString("fr-FR")} m</dd></div><div><dt>Procédé</dt><dd>${s.process}</dd></div></dl><p class="muted">${s.processNote}</p></div>
        <div class="stack"><${us} values=${Xi(s.roast)} size="big" label="Arômes"/><${sl} degree=${s.roast} label=${`Sortira vers ${Math.round(Si(s.roast))} °C`}/><p class="quote">${s.cup}<em>Nadia</em></p></div></div>
      <section><h3>La fournée que nous visons</h3><p class="muted">La courbe de référence de ce café. La vôtre s’affichera ici dès que le paquet sera parti.</p><div class="curve"><${fs} curve=${[]} refCurve=${r} marks=${[{s:r.fcAt,label:"1er craquement"},{s:r.duration,label:"Vidage"}]}/></div></section>
    </article>`}function r_({st:n,client:e,id:t}){let i=sA(n,e.id),[s,r]=V(""),[a,l]=V(0),[c,o]=V(""),[u,f]=V(0),d=i.find(S=>S.coffee.id===t)||i[0];if(!d)return x`<${rA} st=${n} client=${e}/>`;let{coffee:h,times:p}=d,g=p[Math.min(a,p.length-1)],v=g.roast,m=v&&nr(n,v.greenLotId),_=n.journal.filter(S=>S.clientId===e.id&&S.coffeeId===h.id).sort((S,y)=>y.date.localeCompare(S.date)),M=n.profiles.find(S=>S.coffeeId===h.id),b=S=>{S.preventDefault(),ce(()=>Ha(e.id,{coffeeId:h.id,rating:u,note:c,method:e.prefs?.method||"v60",orderId:g.order.id}),"Ajouté à votre journal.",{})&&(o(""),f(0))},A=i.filter(S=>nn(S.coffee.name+S.coffee.notes).includes(nn(s)));return x`<header class="c-head"><h1>Mes cafés</h1><p>${xt(i.length,"café")} reçus depuis ${oi(e.since)}. Chaque paquet garde sa ferme, son sac et sa fournée.</p></header>
    <div class="master">
      <aside class="list"><input type="search" placeholder="Origine ou saveur" aria-label="Chercher un café" value=${s} onInput=${S=>r(S.target.value)}/>
        <ul>${A.map(S=>{let y=Math.max(0,...n.journal.filter(T=>T.clientId===e.id&&T.coffeeId===S.coffee.id).map(T=>T.rating));return x`<li key=${S.coffee.id}><a href=${"#/client/mescafes/"+S.coffee.id} aria-current=${S.coffee.id===h.id?"true":null} onClick=${()=>l(0)}>
          <${Et} coffee=${S.coffee} size=${26}/><span><strong>${S.coffee.short}</strong>${xt(S.times.length,"paquet")} · ${Be(S.times[0].order.deliveryDate)}</span>${y>0&&x`<${Is} value=${y}/>`}</a></li>`})}</ul></aside>
      <article class="detail-pane" key=${h.id}>
        <header class="fiche-head"><div><h2>${h.name}</h2><p>${h.notes}</p></div><a class="btn sm" href=${"#/client/recettes/"+h.id}>Préparer</a></header>
        <div class="fiche-grid">
          <div class="stack">
            <p class="story">${h.story}</p>
            <dl class="facts"><div><dt>Producteur</dt><dd>${h.producer}</dd></div><div><dt>Ferme ou station</dt><dd>${h.farm}</dd></div><div><dt>Région</dt><dd>${h.region}</dd></div><div><dt>Altitude</dt><dd>${h.altitude.toLocaleString("fr-FR")} m</dd></div><div><dt>Variété</dt><dd>${h.variety}</dd></div><div><dt>Procédé</dt><dd>${h.process}</dd></div><div><dt>Récolte</dt><dd>${h.harvest}</dd></div></dl>
            <p class="muted">${h.processNote}</p>
          </div>
          <div class="stack"><${us} values=${Xi(h.roast)} size="big" label="Arômes"/><${sl} degree=${h.roast} label=${`Sorti vers ${Math.round(Si(h.roast))} °C`}/><p class="quote">${h.cup}<em>Nadia</em></p></div>
        </div>
        <section><div class="row between"><h3>La fournée de votre paquet</h3>
          <select class="mini" aria-label="Choisir le paquet" value=${String(a)} onChange=${S=>l(+S.target.value)}>${p.map((S,y)=>x`<option value=${String(y)}>Reçu le ${Be(S.order.deliveryDate)}</option>`)}</select></div>
          ${v?x`<p class="muted">Fournée ${v.code}, torréfiée le ${qe(v.date)} par ${Cn.find(S=>S.id===v.by)?.name}, ${v.dropTemp} °C au vidage. Sac ${m.ref}, reçu le ${qe(m.receivedAt)}.</p>
            <${Ps} items=${[["Grain","#ff7a2a"],["Air","#d8ab6c"],["Montée °C/min","#7fc4e8"],["Profil visé","rgba(246,238,227,.5)"]]}/>
            <div class="curve"><${fs} curve=${kr(n,v)} refCurve=${M} marks=${ud(v)}/></div>`:x`<p class="empty">Ce paquet venait de la réserve : sa courbe n’a pas été conservée.</p>`}</section>
        <section><h3>Vos notes</h3>
          <ul class="tastings">${_.map(S=>x`<li key=${S.id}><${Is} value=${S.rating}/><span><strong>${qn.find(y=>y.id===S.method)?.name}, ${Ot(S.date)}</strong>${S.note||S.tags.join(", ")||"Sans commentaire"}</span><button class="link" onClick=${()=>ce(()=>ad(S.id),"Note supprimée.",{undoable:!0})}>Supprimer</button></li>`)}${!_.length&&x`<li class="empty">Pas encore de note sur ce café.</li>`}</ul>
          <form class="note-form" onSubmit=${b}><${Is} value=${u} onChange=${f}/><input value=${c} onInput=${S=>o(S.target.value)} placeholder="Ce que vous avez trouvé dans la tasse" aria-label="Votre note"/><button class="btn sm" type="submit">Noter</button></form></section>
      </article>
    </div>`}var sA,a_=He(()=>{yt();sn();or();dd();ft();Rn();$t();zt();ii();sA=(n,e)=>{let t=new Map;for(let i of n.orders)if(!(i.clientId!==e||i.status!=="livree"))for(let s of i.lines){let r=t.get(s.coffeeId)||{coffee:pe(n,s.coffeeId),times:[],grams:0},a=i.allocations.map(l=>bi(n,l.batchId)).find(l=>l?.coffeeId===s.coffeeId);r.times.push({order:i,line:s,roast:a&&Ln(n,a.roastId)}),r.grams+=s.format*s.qty,t.set(s.coffeeId,r)}return[...t.values()].map(i=>({...i,times:i.times.sort((s,r)=>r.order.deliveryDate.localeCompare(s.order.deliveryDate))})).sort((i,s)=>s.times[0].order.deliveryDate.localeCompare(i.times[0].order.deliveryDate))}});function aA(){let[n,e]=V({on:!1,t:0}),t=en(0);return vt(()=>{if(!n.on)return;t.current=performance.now();let i=setInterval(()=>{let s=performance.now(),r=(s-t.current)/1e3;t.current=s,e(a=>({...a,t:a.t+r}))},200);return()=>clearInterval(i)},[n.on]),{t:n.t,on:n.on,toggle:()=>e(i=>({...i,on:!i.on})),reset:()=>e({on:!1,t:0}),jump:i=>e(s=>({...s,t:i})),stop:()=>e(i=>({...i,on:!1}))}}function oA({st:n,client:e}){let t=n.appointments.filter(s=>s.clientId===e.id&&s.kind==="atelier"&&s.date>=J()),i=Lr(n,{days:[6],times:[960],duration:90,by:"nadia",count:3});return x`<div class="workshop"><h3>Atelier filtre du samedi</h3><p class="muted">Une heure et demie à la brûlerie, avec votre moulin. Offert aux abonnés.</p>
    ${t.map(s=>x`<p key=${s.id}>Vous êtes inscrit le ${qe(s.date)} à ${Pt(s.at)}. <button class="link" onClick=${()=>ce(()=>rr(s.id),"Inscription annulée.",{undoable:!0})}>Me désinscrire</button></p>`)}
    <div class="seg wrap">${i.map(s=>x`<button key=${s.date} type="button" onClick=${()=>ce(()=>Ga({date:s.date,at:s.at,duration:90,kind:"atelier",name:"Atelier filtre du samedi",clientId:e.id,prep:"Venez avec votre moulin, on règle ensemble."}),`Inscrit le ${qe(s.date)}.`,{})}>${Ke(Tt(s.date))}, ${Pt(s.at)}</button>`)}</div></div>`}function o_({st:n,client:e,id:t}){let i=gt(n),s=pe(n,t)||i[0],r=e.prefs?.method||"v60",[a,l]=V(qn.some(N=>N.id===r&&s.methods.includes(r))?r:s.methods[0]),c=qn.find(N=>N.id===a),[o,u]=V(1),[f,d]=V(0),h=aA();vt(()=>h.reset(),[a,o]);let p=Math.round(c.dose*(a==="froid"?1:o)*10)/10,g=Math.round(p*c.ratio*(1-f*.08)/5)*5,v=c.steps.reduce((N,I)=>N+I.s,0),m=0,_=0,M=c.steps.map(N=>(_+=N.w,{...N,from:m,to:m+=N.s,water:Math.round(g*_/5)*5})),b=M.findIndex(N=>h.t<N.to),A=b<0;vt(()=>{A&&h.on&&h.stop()},[A]);let S=v>3600,y=A?M.at(-1):M[b],T=A?0:Math.ceil(y.to-h.t),U=92,R=2*Math.PI*U;return x`<header class="c-head"><h1>Recettes</h1><p>Choisissez votre méthode : la dose suit, et le minuteur vous accompagne geste par geste.</p></header>
    <div class="methods" role="tablist" aria-label="Méthode">${qn.map(N=>x`<button key=${N.id} role="tab" aria-selected=${a===N.id} onClick=${()=>l(N.id)}><strong>${N.name}</strong><span>${s.methods.includes(N.id)?"Conseillé pour ce café":N.tool}</span></button>`)}</div>
    <div class="brew">
      <section class="stack">
        <label class="field"><span>Café</span><select value=${s.id} onChange=${N=>rt("#/client/recettes/"+N.target.value)}>${n.coffees.map(N=>x`<option value=${N.id}>${N.name}</option>`)}</select></label>
        ${a!=="froid"&&x`<label class="field"><span>${o} tasse${o>1?"s":""}</span><input type="range" min="1" max="6" value=${o} style=${`--p:${(o-1)/5*100}%`} onInput=${N=>u(+N.target.value)}/></label>`}
        <div class="field"><span>Force</span><div class="seg" role="group" aria-label="Force">${[[-1,"Douce"],[0,"Maison"],[1,"Serrée"]].map(([N,I])=>x`<button aria-pressed=${f===N} onClick=${()=>d(N)}>${I}</button>`)}</div></div>
        <dl class="measure"><div><dt>Café</dt><dd>${p}<small> g</small></dd></div><div><dt>Eau</dt><dd>${g}<small> g</small></dd></div><div><dt>Température</dt><dd>${c.temp}<small> °C</small></dd></div></dl>
        <div class="grind"><span>Mouture : ${c.grind.toLowerCase()}</span><div aria-label=${`Cran ${c.click} sur 10`} role="img">${Array.from({length:10},(N,I)=>x`<i class=${I+1===c.click?"on":""} style=${`--d:${4+I*1.3}px`}></i>`)}</div></div>
        <p class="quote">${s.cup}<em>Nadia</em></p>
        <${oA} st=${n} client=${e}/>
      </section>
      <section class="timer">
        <div class="dial">
          <svg viewBox="-110 -110 220 220" aria-hidden="true"><circle r=${U} class="track"/><circle r=${U} class="run" stroke-dasharray=${R} stroke-dashoffset=${R*(1-Math.min(1,h.t/v))} transform="rotate(-90)"/></svg>
          <div aria-live="polite"><output>${A?"Prêt":S&&y.s>3600?Math.ceil(T/3600)+" h":Fn(T)}</output><span>${A?"Bonne tasse":`Étape ${b+1} sur ${M.length}`}</span></div>
        </div>
        <p class="now">${A?"Servez, et notez-le dans votre journal.":y.t}${!A&&y.water>0&&y.w>0&&x` <b>Jusqu’à ${y.water} g sur la balance.</b>`}</p>
        <div class="row"><button class="btn" onClick=${()=>A?h.reset():h.toggle()}>${A?"Recommencer":h.on?"Pause":h.t?"Reprendre":"Démarrer"}</button>
          <button class="btn ghost" disabled=${A} onClick=${()=>h.jump(y.to)}>Étape suivante</button><button class="btn ghost" onClick=${h.reset}>Remettre à zéro</button></div>
        <ol class="recipe-steps">${M.map((N,I)=>x`<li key=${I} class=${A||I<b?"done":I===b?"on":""}><time>${N.s>=3600?Math.round(N.s/3600)+" h":Fn(N.from)}</time><span>${N.t}</span><em>${N.w>0?`${N.water} g`:""}</em></li>`)}</ol>
      </section>
    </div>`}var l_=He(()=>{yt();sn();ii();ft();$t();zt()});function lA({chosen:n,onToggle:e}){let t=Cd.reduce((r,[,a])=>r+a.length,0),i=Math.PI*2/t,s=-Math.PI/2;return x`<svg class="wheel" viewBox="-200 -200 400 400" role="group" aria-label="Roue des saveurs">
    ${Cd.map(([r,a],l)=>{let c=s,o=a.map((f,d)=>{let h=c+d*i,p=h+i-.012,g=(h+p)/2,v=n.includes(f),m=Math.cos(g)<0;return x`<g key=${f} class=${"leaf"+(v?" on":"")} role="checkbox" aria-checked=${v} aria-label=${f} tabindex="0" onClick=${()=>e(f)} onKeyDown=${_=>(_.key===" "||_.key==="Enter")&&(_.preventDefault(),e(f))}>
        <path d=${u_(78,192,h,p)} style=${`fill:${c_[l]}`}/><text transform=${`rotate(${g*180/Math.PI+(m?180:0)}) translate(${m?-134:134},0)`} text-anchor="middle" y="3.5">${f}</text></g>`});s+=a.length*i;let u=c+a.length*i/2;return x`<g key=${r}>${o}<path class="core" d=${u_(28,76,c,s-.012)} style=${`fill:${c_[l]}`}/>${a.length>1&&x`<text class="fam" transform=${`rotate(${u*180/Math.PI+(Math.cos(u)<0?180:0)}) translate(${Math.cos(u)<0?-52:52},0)`} text-anchor="middle" y="3">${r.split(" ")[0]}</text>`}</g>`})}
  </svg>`}function d_({st:n,client:e}){let[t,i]=V({coffeeId:"",method:e.prefs?.method||"v60",rating:0,tags:[],note:""}),[s,r]=V(null),[a,l]=V(!1),c=n.journal.filter(M=>M.clientId===e.id).sort((M,b)=>b.date.localeCompare(M.date)),o=nv(n,e.id),u=c.filter(M=>M.rating>=4).map(M=>If(pe(n,M.coffeeId))),f=u.length?[u.reduce((M,b)=>M+b[0],0)/u.length,u.reduce((M,b)=>M+b[1],0)/u.length]:null,d=_f(n,e.id),h=Object.entries(d).filter(M=>M[1]>0).sort((M,b)=>b[1]-M[1]).slice(0,3).map(M=>M[0]),p=s?pe(n,s):o[0].coffee,g=o.find(M=>M.coffee.id===p.id),v=n.subscriptions.find(M=>M.clientId===e.id),m=M=>i({...t,tags:t.tags.includes(M)?t.tags.filter(b=>b!==M):[...t.tags,M]}),_=M=>{M.preventDefault(),ce(()=>Ha(e.id,t),"Dégustation ajoutée. La carte se met à jour.",{})&&i({...t,coffeeId:"",rating:0,tags:[],note:""})};return x`<header class="c-head"><h1>Dégustation</h1><p>${h.length?x`Vous revenez souvent vers : <strong>${h.join(", ")}</strong>.`:"Notez vos premières tasses : la carte apprendra votre goût."}</p></header>
    <div class="c-split wide">
      <section><h2>Carte des saveurs</h2>
        <${Qv} coffees=${gt(n)} you=${f} marked=${o.slice(0,2).map(M=>M.coffee.id)} picked=${p.id} onPick=${r}/>
        <div class="suggest"><${Et} coffee=${p} size=${34}/><div><strong>${p.name}</strong><span>${g?.shared.length?`On y retrouve ${g.shared.join(", ")}, que vous aimez.`:`${Ke(p.notes)}.`}${g?.isNew?" Vous ne l’avez pas encore noté.":""}</span></div>
          ${v?x`<button class="btn sm" onClick=${()=>ce(()=>tl(v.id,v.nextDate,p.id),`${p.short} au prochain envoi.`,{undoable:!0})}>Au prochain envoi</button>`:x`<a class="btn sm" href="#/cafes">Le commander</a>`}</div>
      </section>
      <section><h2>Noter une tasse</h2>
        <form class="stack" onSubmit=${_}>
          <div class="two"><${Z} label="Café"><select value=${t.coffeeId} onChange=${M=>i({...t,coffeeId:M.target.value})}><option value="">Choisir…</option>${n.coffees.map(M=>x`<option value=${M.id}>${M.short}</option>`)}</select></${Z}>
          <${Z} label="Méthode"><select value=${t.method} onChange=${M=>i({...t,method:M.target.value})}>${qn.map(M=>x`<option value=${M.id}>${M.name}</option>`)}</select></${Z}></div>
          <${lA} chosen=${t.tags} onToggle=${m}/>
          <p class="chosen" aria-live="polite">${t.tags.length?t.tags.join(", "):"Touchez les saveurs que vous reconnaissez."}</p>
          <div class="row"><${Is} value=${t.rating} onChange=${M=>i({...t,rating:M})}/></div>
          <input value=${t.note} onInput=${M=>i({...t,note:M.target.value})} placeholder="Un mot sur la tasse" aria-label="Commentaire"/>
          <button class="btn" type="submit">Ajouter au journal</button>
        </form>
      </section>
    </div>
    <section><h2>Journal</h2>
      <ul class="journal">${c.slice(0,a?void 0:6).map(M=>{let b=pe(n,M.coffeeId);return x`<li key=${M.id}><${Et} coffee=${b} size=${26}/><div><strong>${b.short}</strong><span>${qn.find(A=>A.id===M.method)?.name}, ${Ot(M.date)}</span></div><${Is} value=${M.rating}/><p>${M.note}${M.tags.length?x`<em>${M.tags.join(", ")}</em>`:""}</p><button class="link" onClick=${()=>ce(()=>ad(M.id),"Entrée supprimée.",{undoable:!0})}>Supprimer</button></li>`})}
        ${!c.length&&x`<li class="empty">Le journal est vide.</li>`}</ul>
      ${c.length>6&&x`<button class="link more" onClick=${()=>l(!a)}>${a?"Réduire":`Voir les ${c.length} dégustations`}</button>`}
    </section>`}var c_,u_,h_=He(()=>{yt();sn();or();ii();ft();Rn();$t();zt();c_=["#d9542f","#c9698a","#e59b2d","#8a4a26","#b98a4a","#a8682c"],u_=(n,e,t,i)=>{let s=(a,l)=>`${(Math.cos(l)*a).toFixed(1)},${(Math.sin(l)*a).toFixed(1)}`,r=i-t>Math.PI?1:0;return`M${s(e,t)} A${e},${e} 0 ${r} 1 ${s(e,i)} L${s(n,i)} A${n},${n} 0 ${r} 0 ${s(n,t)}Z`}});function cl({st:n,f:e}){let t=$e(n,e.clientId),i=Ci(n,e.orderId),s=Fr(n,e),r=lt(n,e);return x`<article class="paper">
    <${Wa} title="Facture" number=${e.number} to=${t}/>
    <p>Émise le ${qe(e.date)}${i?`, commande ${i.number} du ${Be(i.date)}`:""}. ${e.mode==="ht"?`À régler avant le ${qe(e.dueDate)}.`:"Payable à la commande."}${e.cancelled?" Facture annulée.":""}</p>
    <${f_} st=${n} lines=${e.lines} shipping=${e.shipping} ht=${e.mode==="ht"}/>
    <${Pf} t=${e} extra=${x`${s.map(a=>x`<div><dt>Avoir ${a.number}</dt><dd>− ${ie(a.ttc)}</dd></div>`)}${e.payments.map(a=>x`<div><dt>${a.amount<0?"Remboursé":"Réglé"} le ${Be(a.date)}, ${a.method}</dt><dd>${a.amount<0?"+ ":"− "}${ie(Math.abs(a.amount))}</dd></div>`)}<div class="big due"><dt>Reste à payer</dt><dd>${ie(r)}</dd></div>`}/>
    <footer>TVA acquittée sur les débits. Pas d’escompte pour paiement anticipé. Document de démonstration, sans valeur comptable.</footer>
  </article>`}function cA({st:n,a:e}){let t=n.invoices.find(i=>i.id===e.invoiceId);return x`<article class="paper"><${Wa} title="Avoir" number=${e.number} to=${$e(n,e.clientId)}/>
    <p>Établi le ${qe(e.date)} sur la facture ${t.number} du ${qe(t.date)}.</p>
    <table class="p-table"><tbody><tr><td><strong>Motif</strong><span>${e.reason}</span></td><td class="num">${ie(e.ttc)}</td></tr></tbody></table>
    <${Pf} t=${e}/><footer>Document de démonstration, sans valeur comptable.</footer></article>`}function Df({st:n,q:e}){let t=cs(e),i=$e(n,e.clientId)||(()=>{let s=n.requests.find(r=>r.id===e.requestId);return{name:s.name,contact:s.contact,email:s.email,type:"pro",address:""}})();return x`<article class="paper"><${Wa} title="Devis" number=${e.number} to=${i}/>
    <p>Établi le ${qe(e.date)}, valable jusqu’au ${qe(e.validUntil)}. Prix par livraison.</p>
    <${f_} st=${n} lines=${e.lines} shipping=${0} ht/><${Pf} t=${t}/>
    ${e.note&&x`<p class="p-note">${e.note}</p>`}
    <div class="p-sign"><div><span>La brûlerie</span><em>Nadia Marsac</em></div><div><span>${e.status==="accepte"?"Bon pour accord":"Signature du client"}</span><em>${e.status==="accepte"?i.contact:""}</em></div></div></article>`}function uA({st:n,o:e}){let t=$e(n,e.clientId);return x`<article class="paper"><${Wa} title="Bon de livraison" number=${e.number} to=${t}/>
    <p>Livraison prévue le ${qe(e.deliveryDate)}. ${t.pro?.hours||t.prefs?.note||""}</p>
    <table class="p-table"><thead><tr><th>Café</th><th>Lot et torréfaction</th><th class="num">Qté</th></tr></thead><tbody>${e.lines.map(i=>{let s=e.allocations.map(r=>bi(n,r.batchId)).filter(r=>r&&r.coffeeId===i.coffeeId).map(r=>Ln(n,r.roastId)).filter(Boolean);return x`<tr><td><strong>${pe(n,i.coffeeId).name}</strong><span>${i.grind}</span></td><td>${s.length?s.map(r=>`${r.code} du ${Be(r.date)}`).join(", "):"Affecté à la préparation"}</td><td class="num">${i.qty} × ${xe(i.format)}</td></tr>`})}</tbody></table>
    <div class="p-sign"><div><span>Livré par</span><em></em></div><div><span>Reçu par</span><em></em></div></div></article>`}function dA({st:n,lot:e}){let t=pe(n,e.coffeeId),i=e.cupping;return x`<article class="paper"><${Wa} title="Fiche de dégustation" number=${"Lot "+e.ref}/>
    <p><strong>${t.name}</strong>. ${t.farm}, ${t.producer}. ${t.variety}, ${t.altitude} m, récolte ${e.harvest}. ${t.process}.</p>
    <table class="p-table"><tbody>
      <tr><td>Humidité</td><td class="num">${e.moisture?Yt(e.moisture)+" %":"non mesurée"}</td></tr>
      <tr><td>Densité</td><td class="num">${e.density?e.density+" g/L":"non mesurée"}</td></tr>
      <tr><td>Calibre</td><td class="num">${e.screen||"non mesuré"}</td></tr>
      <tr><td>Défauts sur 300 g</td><td class="num">${e.defects??"non comptés"}</td></tr></tbody></table>
    ${i?x`<div class="p-cup"><${us} axes=${fr} values=${i.scores} max=${10}/><table class="p-table"><tbody>${fr.map((s,r)=>x`<tr><td>${s}</td><td class="num">${Yt(i.scores[r])}</td></tr>`)}<tr><td><strong>Moyenne</strong></td><td class="num"><strong>${Yt(i.scores.reduce((s,r)=>s+r,0)/6)}</strong></td></tr></tbody></table></div>
    <p class="p-note">${i.notes}</p><footer>Dégusté le ${qe(i.date)} par ${Cn.find(s=>s.id===i.by)?.name}. Notes internes de la brûlerie.</footer>`:x`<p class="p-note">Ce sac n’a pas encore été dégusté.</p>`}</article>`}function hA({st:n,client:e}){let t=n.equipment.filter(i=>i.clientId===e.id);return x`<article class="paper"><${Wa} title="Convention de prêt" number=${"PR-"+e.id.toUpperCase()} to=${e}/>
    <p>La Brûlerie Marsac confie à ${e.name} le matériel ci-dessous, pour la préparation de ses cafés.</p>
    <table class="p-table"><thead><tr><th>Matériel</th><th>Depuis</th><th class="num">Valeur</th></tr></thead><tbody>${t.map(i=>x`<tr><td><strong>${i.label}</strong><span>N° ${i.serial}</span></td><td>${Be(i.since)}</td><td class="num">${ie(i.value)}</td></tr>`)}</tbody></table>
    <ul class="p-list"><li>L’entretien et le changement des meules sont assurés par la brûlerie.</li><li>Le détartrage quotidien et le nettoyage restent à la charge du client.</li><li>Le matériel est restitué en état à la fin de l’approvisionnement.</li></ul>
    <div class="p-sign"><div><span>La brûlerie</span><em>Nadia Marsac</em></div><div><span>Le client</span><em>${e.contact}</em></div></div></article>`}function fA({st:n,orders:e}){let t=e.flatMap(i=>i.lines.flatMap(s=>Array.from({length:s.qty},()=>({o:i,l:s}))));return x`<article class="paper labels">${t.map(({o:i,l:s},r)=>{let a=pe(n,s.coffeeId),l=i.allocations.map(o=>bi(n,o.batchId)).find(o=>o&&o.coffeeId===s.coffeeId),c=l&&Ln(n,l.roastId);return x`<div class="label" key=${r}><strong>${a.short}</strong><span>${a.notes}</span><b>${xe(s.format)} · ${s.grind.toLowerCase()}</b><span>${c?`Torréfié le ${Be(c.date)} à ${Math.round(c.dropTemp)} °C · ${c.code}`:`Torréfié à ${Math.round(Si(a.roast))} °C`}</span><em>${$e(n,i.clientId).name} · ${i.number}</em></div>`})}</article>`}function un({st:n,doc:e,onClose:t,children:i}){let s,r;if(e.kind==="facture"){let a=n.invoices.find(l=>l.id===e.id);s="Facture "+a.number,r=x`<${cl} st=${n} f=${a}/>`}else if(e.kind==="avoir"){let a=n.credits.find(l=>l.id===e.id);s="Avoir "+a.number,r=x`<${cA} st=${n} a=${a}/>`}else if(e.kind==="devis"){let a=n.quotes.find(l=>l.id===e.id);s="Devis "+a.number,r=x`<${Df} st=${n} q=${a}/>`}else if(e.kind==="bon"){let a=Ci(n,e.id);s="Bon de livraison "+a.number,r=x`<${uA} st=${n} o=${a}/>`}else if(e.kind==="lot"){let a=nr(n,e.id);s="Fiche du lot "+a.ref,r=x`<${dA} st=${n} lot=${a}/>`}else if(e.kind==="pret"){let a=$e(n,e.id);s="Prêt de matériel",r=x`<${hA} st=${n} client=${a}/>`}else if(e.kind==="etiquettes"){let a=e.ids.map(l=>Ci(n,l));s="Étiquettes",r=x`<${fA} st=${n} orders=${a}/>`}return x`<${ct} title=${s} onClose=${t} wide>${r}<div class="row end noprint">${i}<button class="btn ghost" onClick=${()=>window.print()}>Imprimer</button></div></${ct}>`}var Wa,f_,Pf,Ii=He(()=>{yt();or();ft();$t();ii();Rn();Wa=({title:n,number:e,to:t})=>x`<header class="p-head">
  <div><strong class="p-brand">Brûlerie Marsac</strong><span>17 rue des Trois-Tonneliers, 75011 Paris<br/>01 99 00 42 80 · bonjour@brulerie-marsac.example</span></div>
  <div class="p-title"><h3>${n}</h3><span>${e}</span></div>
  ${t&&x`<address><strong>${t.name}</strong><br/>${t.type==="pro"?x`${t.contact}<br/>`:""}${t.address||"Retrait à la brûlerie"}<br/>${t.address?`${t.zip} ${t.city}`:""}<br/>${t.email}</address>`}
</header>`,f_=({st:n,lines:e,shipping:t,ht:i})=>x`<table class="p-table"><thead><tr><th>Désignation</th><th class="num">Qté</th><th class="num">${i?"Prix HT":"Prix TTC"}</th><th class="num">Montant</th></tr></thead>
  <tbody>${e.map(s=>{let r=pe(n,s.coffeeId);return x`<tr><td><strong>${r.name}</strong><span>${xe(s.format)}${s.grind?", "+s.grind.toLowerCase():""} · ${r.process}, ${r.altitude} m</span></td><td class="num">${s.qty}</td><td class="num">${ie(s.unit)}</td><td class="num">${ie(s.unit*s.qty)}</td></tr>`})}
  ${t>0&&x`<tr><td>Port</td><td class="num">1</td><td class="num">${ie(t)}</td><td class="num">${ie(t)}</td></tr>`}</tbody></table>`,Pf=({t:n,extra:e})=>x`<dl class="p-sum"><div><dt>Total HT</dt><dd>${ie(n.ht)}</dd></div><div><dt>TVA 5,5 %</dt><dd>${ie(n.tva)}</dd></div><div class="big"><dt>Total TTC</dt><dd>${ie(n.ttc)}</dd></div>${e}</dl>`});function Lf({st:n,client:e,id:t}){let i=n.orders.filter(h=>h.clientId===e.id).sort((h,p)=>p.date.localeCompare(h.date)||p.number.localeCompare(h.number)),[s,r]=V(12),[a,l]=V(null),[c,o]=V(null);if(!i.length)return x`<header class="c-head"><h1>Commandes</h1></header><p class="empty">Aucune commande pour le moment. <a href="#/cafes">Voir la carte</a></p>`;let u=i.find(h=>h.id===t)||i.find(h=>!["livree","annulee"].includes(h.status))||i[0],f=n.invoices.find(h=>h.id===u.invoiceId),d=h=>{h.preventDefault(),ce(()=>Ev(u.id,a),"Message envoyé : Lou vous répond dans la journée.")&&l(null)};return x`<header class="c-head"><h1>Commandes</h1><p>${xt(i.length,"commande")} depuis ${oi(e.since)}.</p></header>
    <div class="master">
      <aside class="list"><ul>${i.slice(0,s).map(h=>x`<li key=${h.id}><a href=${"#/client/commandes/"+h.id} aria-current=${h.id===u.id?"true":null} onClick=${()=>l(null)}>
        <${Et} coffee=${pe(n,h.lines[0].coffeeId)} size=${22}/><span><strong>${Ke(Tt(h.deliveryDate))}</strong>${h.number}, ${h.lines.map(p=>pe(n,p.coffeeId).short).join(" et ")}</span><em>${h.status==="livree"?ie($i(n,h)):x`<${on} s=${h.status}/>`}</em></a></li>`)}</ul>
        ${i.length>s&&x`<button class="link more" onClick=${()=>r(s+24)}>Voir les précédentes</button>`}</aside>
      <article class="detail-pane" key=${u.id}>
        <header class="fiche-head"><div><h2>Commande ${u.number}</h2><p><${on} s=${u.status}/> ${el[u.channel]}, ${zu(u.mode)}</p></div><strong class="big-money">${ie($i(n,u))}</strong></header>
        ${u.status==="annulee"?x`<p class="muted">${u.note||"Commande annulée."}</p>`:x`<ol class="steps">${ol(n,u).map(([h,p,g])=>x`<li key=${h} class=${g?"done":""}><strong>${h}</strong><span>${p}</span></li>`)}</ol>`}
        <table class="tbl"><thead><tr><th>Café</th><th>Fournée</th><th class="num">Qté</th><th class="num">Montant</th></tr></thead><tbody>${u.lines.map(h=>{let p=u.allocations.map(v=>bi(n,v.batchId)).find(v=>v?.coffeeId===h.coffeeId),g=p&&Ln(n,p.roastId);return x`<tr><td><a href=${"#/client/mescafes/"+h.coffeeId}>${Ur(n,h)}</a></td><td>${g?`${g.code}, ${Be(g.date)}`:"à torréfier"}</td><td class="num">${h.qty}</td><td class="num">${ie(h.unit*h.qty)}</td></tr>`})}
          ${u.shipping>0&&x`<tr><td>Port</td><td></td><td></td><td class="num">${ie(u.shipping)}</td></tr>`}</tbody></table>
        <div class="row">
          <button class="btn sm" onClick=${()=>ce(()=>wv(u.id),"Ajouté au panier.")&&rt("#/cafes")}>Commander à nouveau</button>
          <button class="btn sm ghost" onClick=${()=>o({kind:"bon",id:u.id})}>Bon de livraison</button>
          ${f&&x`<button class="btn sm ghost" onClick=${()=>o({kind:"facture",id:f.id})}>Facture</button>`}
          <button class="link" onClick=${()=>l(a==null?"":null)}>Signaler un problème</button>
        </div>
        <div class="fiche-grid parcel">
          <section><h3>Dans ce paquet</h3>${[...new Set(u.lines.map(h=>h.coffeeId))].map(h=>{let p=pe(n,h),g=u.allocations.map(m=>bi(n,m.batchId)).find(m=>m?.coffeeId===h),v=g&&Ln(n,g.roastId);return x`<div key=${h} class="parcel-coffee">
            <${$s} degree=${p.roast} count=${22} size=${.17} seed=${p.price250}/><div><strong>${p.name}</strong><p>${p.notes}. ${p.blurb}</p><p class="muted">${v?`Torréfié le ${qe(v.date)} à ${v.dropTemp} °C. Au mieux du ${Be(Ee(v.date,5))} au ${Be(Ee(v.date,30))}`:"Sera torréfié avant le départ."}</p><a class="link" href=${"#/client/recettes/"+h}>Comment le préparer</a></div></div>`})}</section>
          <section><h3>${u.mode==="retrait"?"Retrait":"Livraison"}</h3><dl class="facts"><div><dt>Date</dt><dd>${Ke(Tt(u.deliveryDate))}</dd></div><div><dt>Où</dt><dd>${u.mode==="retrait"?"17 rue des Trois-Tonneliers":`${e.address}, ${e.zip}`}</dd></div><div><dt>Par</dt><dd>${u.mode==="velo"?"Yanis, à vélo":u.mode==="colis"?"Transporteur":"Au comptoir, 9 h à 19 h"}</dd></div><div><dt>Consigne</dt><dd>${e.pro?.hours||e.prefs?.note||"Aucune"}</dd></div></dl><a class="link" href="#/client/profil">Modifier l’adresse ou la consigne</a></section>
        </div>
        ${a!=null&&x`<form class="stack" onSubmit=${d}><${Z} label="Que s’est-il passé ?"><textarea rows="3" value=${a} onInput=${h=>l(h.target.value)} placeholder="Paquet abîmé, mouture, café manquant…"></textarea></${Z}><div class="row"><button class="btn sm" type="submit">Envoyer à la brûlerie</button></div></form>`}
      </article>
    </div>
    ${c&&x`<${un} st=${n} doc=${c} onClose=${()=>o(null)}/>`}`}function Nf({st:n,client:e}){let t=n.invoices.filter(_=>_.clientId===e.id&&!_.cancelled).sort((_,M)=>M.date.localeCompare(_.date)||M.number.localeCompare(_.number)),[i,s]=V(null),[r,a]=V(null),[l,c]=V(3),o=t.filter(_=>lt(n,_)>0),u=o.reduce((_,M)=>_+lt(n,M),0),f=n.credits.filter(_=>_.clientId===e.id),d=n.subscriptions.find(_=>_.clientId===e.id&&!_.paused),h=d?ls(d,4).map(_=>({date:_,label:`Abonnement, ${pe(n,Bn(n,d,_)).short}`,amount:ei(n,d,_).total})):e.pro?.status==="actif"?(()=>{let _=e.pro.standing.map(b=>({unit:pe(n,b.coffeeId).pro,qty:b.kg})),M=Qn(_,0,"ht").ttc;return[0,1,2,3].map(b=>({date:An(pA(e.pro.day,b*e.pro.every)),label:"Facture de la commande régulière",amount:M}))})():[],p=[...new Set(t.map(_=>_.date.slice(0,7)))],g=n.invoices.find(_=>_.id===i)||o.at(-1)||t[0],v=_=>ce(()=>id(_.id,"carte"),`${_.number} réglée (paiement simulé).`,{undoable:!0}),m=()=>wn("mes-factures-marsac.csv",[["Facture","Date","HT","TVA","TTC","Reste dû"],...t.map(_=>[_.number,_.date,Zt(_.ht),Zt(_.tva),Zt(_.ttc),Zt(lt(n,_))])]);return g?x`<header class="c-head"><h1>Règlements</h1><p>${u>0?x`<strong>${ie(u)}</strong> à régler sur ${xt(o.length,"facture")}.`:"Tout est réglé, merci."} ${e.pro?`Paiement à ${e.pro.delay} jours.`:d?"Les envois d’abonnement sont prélevés la veille du départ.":""}</p></header>
    <div class="master wide-list">
      <aside class="list">
        ${o.length>0&&x`<section class="due-box"><h3>À payer</h3><ul>${o.map(_=>x`<li key=${_.id}><button onClick=${()=>s(_.id)}>${_.number}<span class=${zn(n,_)?"late":""}>${zn(n,_)?"échue le ":"avant le "}${Be(_.dueDate)}</span></button><em>${ie(lt(n,_))}</em><button class="btn sm" onClick=${()=>v(_)}>Payer (simulé)</button></li>`)}</ul></section>`}
        ${h.length>0&&x`<section><h3>Échéancier à venir</h3><ul class="forecast">${h.map(_=>x`<li key=${_.date}><time>${Ke(Tt(_.date))}</time><span>${_.label}</span><em>${ie(_.amount)}</em></li>`)}</ul></section>`}
        <section><div class="row between"><h3>Historique</h3><button class="link" onClick=${m}>Exporter en CSV</button></div>
          ${p.slice(0,l).map(_=>x`<div key=${_}><h4>${Ke(oi(_+"-15"))}<em>${ie(t.filter(M=>M.date.startsWith(_)).reduce((M,b)=>M+b.ttc,0))}</em></h4>
            <ul class="inv">${t.filter(M=>M.date.startsWith(_)).map(M=>x`<li key=${M.id}><button aria-current=${M.id===g.id?"true":null} onClick=${()=>{s(M.id),innerWidth<1100&&a({kind:"facture",id:M.id})}}><strong>${M.number}</strong><span>${Be(M.date)}</span><${on} s=${ir(n,M)}/><em>${ie(M.ttc)}</em></button></li>`)}
              ${f.filter(M=>M.date.startsWith(_)).map(M=>x`<li key=${M.id}><button onClick=${()=>a({kind:"avoir",id:M.id})}><strong>${M.number}</strong><span>${Be(M.date)}</span><span>Avoir</span><em>− ${ie(M.ttc)}</em></button></li>`)}</ul></div>`)}
          ${p.length>l&&x`<button class="link more" onClick=${()=>c(l+6)}>Voir les mois précédents</button>`}</section>
      </aside>
      <article class="detail-pane preview"><${cl} st=${n} f=${g}/><div class="row">${lt(n,g)>0&&x`<button class="btn" onClick=${()=>v(g)}>Payer ${ie(lt(n,g))} (simulé)</button>`}<button class="btn ghost" onClick=${()=>a({kind:"facture",id:g.id})}>Ouvrir et imprimer</button></div></article>
    </div>
    ${r&&x`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`}`:x`<header class="c-head"><h1>Règlements</h1></header><p class="empty">Pas encore de facture.</p>`}var pA,p_=He(()=>{yt();sn();Ii();ft();cd();$t();zt();pA=(n,e)=>{let t=new Date;for(t.setHours(12),t.setDate(t.getDate()+1);t.getDay()!==n;)t.setDate(t.getDate()+1);return t.setDate(t.getDate()+e*7),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}});function dl({st:n,threads:e,as:t,id:i,base:s,clientId:r}){let[a,l]=V(""),[c,o]=V(!1),[u,f]=V({subject:"",text:"",clientId:r||""}),[d,h]=V(""),[p,g]=V(""),[v,m]=V(""),[_,M]=V(null),b=en(null),A=t==="client"?"marsac":"client",S=[...e].sort((L,B)=>(ul(B).date+ul(B).time).localeCompare(ul(L).date+ul(L).time)),y=S.filter(L=>nn(L.subject+" "+$e(n,L.clientId).name+" "+L.messages.map(B=>B.text).join(" ")).includes(nn(d))),T=e.find(L=>L.id===i)||(innerWidth>860?S[0]:null),U=T?.messages.some(L=>L.from===A&&!L.readAt);vt(()=>{U&&Sv(T.id,A)},[T?.id,U]),vt(()=>{b.current&&(b.current.scrollTop=b.current.scrollHeight)},[T?.id,T?.messages.length]);let R=T?[...n.invoices.filter(L=>L.clientId===T.clientId&&!L.cancelled).slice(-5).reverse().map(L=>["facture",L.id,"Facture "+L.number]),...n.quotes.filter(L=>L.clientId===T.clientId&&L.status!=="brouillon").map(L=>["devis",L.id,"Devis "+L.number])]:[],N=L=>{L.preventDefault();let B=R.find(X=>X[1]===v);ce(()=>wf(T.clientId,T.subject,t,a,B?{kind:B[0],id:B[1]}:null))&&(l(""),g(""),m(""))},I=L=>{L.preventDefault();let B=ce(()=>wf(u.clientId,u.subject,t,u.text));B&&(o(!1),f({subject:"",text:"",clientId:r||""}),rt(s+B))},E=L=>{g(L);let B=n.templates.find(Y=>Y.id===L);if(!B)return;let X=$e(n,T.clientId),z=n.invoices.find(Y=>Y.clientId===X.id&&lt(n,Y)>0),Q=n.subscriptions.find(Y=>Y.clientId===X.id),F={prenom:X.contact.split(" ")[0],numero:z?.number||"…",montant:z?(lt(n,z)/100).toFixed(2).replace(".",",")+" €":"…",echeance:z?Be(z.dueDate):"…",cafe:pe(n,Q?.coffeeId||X.pro?.standing[0]?.coffeeId||"huila").short};l(B.text.replace(/\{(\w+)\}/g,(Y,fe)=>F[fe]??Y))};return x`<div class=${"inbox"+(i?" open":"")}>
    <aside class="list">
      <div class="row"><input type="search" placeholder="Chercher un sujet" aria-label="Chercher dans les messages" value=${d} onInput=${L=>h(L.target.value)}/><button class="btn sm" onClick=${()=>o(!c)}>Nouveau</button></div>
      ${c&&x`<form class="stack new-thread" onSubmit=${I}>
        ${!r&&x`<select aria-label="Destinataire" value=${u.clientId} onChange=${L=>f({...u,clientId:L.target.value})}><option value="">Destinataire…</option>${[...n.clients].sort((L,B)=>L.name.localeCompare(B.name,"fr")).map(L=>x`<option value=${L.id}>${L.name}</option>`)}</select>`}
        <input aria-label="Sujet" placeholder="Sujet" value=${u.subject} onInput=${L=>f({...u,subject:L.target.value})}/>
        <textarea aria-label="Message" rows="3" placeholder="Votre message" value=${u.text} onInput=${L=>f({...u,text:L.target.value})}></textarea>
        <button class="btn sm" type="submit">Envoyer</button></form>`}
      <ul>${y.map(L=>{let B=ul(L),X=L.messages.filter(Q=>Q.from===A&&!Q.readAt).length,z=$e(n,L.clientId);return x`<li key=${L.id}><a href=${s+L.id} aria-current=${T?.id===L.id?"true":null} class=${X?"unread":""}>
        <${Vn} name=${t==="client"?Vt(B.by||"lou"):z.name} team=${t==="client"?B.by||"lou":null} size=${36}/><span><strong>${t==="client"?L.subject:z.name}</strong>${t==="client"?B.text:L.subject}</span><em>${Ke(Ot(B.date))}${X>0&&x`<b>${X}</b>`}</em></a></li>`})}
        ${!y.length&&x`<li class="empty">Aucun échange.</li>`}</ul>
    </aside>
    ${T?x`<article class="detail-pane convo">
      <header class="fiche-head"><a class="btn sm ghost back" href=${s.replace(/\/$/,"")}>Retour</a><div><h2>${T.subject}</h2><p>${t==="client"?xt(T.messages.length,"message"):x`<a href=${"#/gestion/clients/"+T.clientId}>${$e(n,T.clientId).name}</a>`} <${on} s=${T.status}/></p></div>
        <button class="btn sm ghost" onClick=${()=>ce(()=>Tv(T.id,T.status!=="clos"),T.status==="clos"?"Sujet rouvert.":"Sujet marqué comme réglé.",{undoable:!0})}>${T.status==="clos"?"Rouvrir":"C’est réglé"}</button></header>
      <ul class="bubbles" ref=${b}>${T.messages.map(L=>x`<li key=${L.id} class=${L.from===t?"mine":""}>
        <span class="by">${L.from==="client"?$e(n,T.clientId).contact:Vt(L.by)} · ${Ot(L.date)} à ${L.time}</span><p>${L.text}</p>
        ${L.attach&&x`<button class="attach" onClick=${()=>M(L.attach)}>${mA(n,L.attach)}</button>`}
        ${L.from===t&&x`<span class="seen">${L.readAt?`Lu le ${Be(L.readAt)}`:"Envoyé, pas encore lu"}</span>`}</li>`)}</ul>
      <form class="reply" onSubmit=${N}>
        ${t==="marsac"&&x`<select class="mini" aria-label="Modèle de message" value=${p} onChange=${L=>E(L.target.value)}><option value="">Partir d’un modèle…</option>${n.templates.map(L=>x`<option value=${L.id}>${L.name}</option>`)}</select>`}
        ${R.length>0&&x`<select class="mini" aria-label="Joindre une pièce" value=${v} onChange=${L=>m(L.target.value)}><option value="">Joindre une pièce…</option>${R.map(L=>x`<option value=${L[1]}>${L[2]}</option>`)}</select>`}
        <textarea rows="2" value=${a} onInput=${L=>l(L.target.value)} placeholder="Votre réponse" aria-label="Votre réponse"></textarea><button class="btn" type="submit">Envoyer</button></form>
    </article>`:x`<article class="detail-pane convo placeholder"><p class="empty">Choisissez un échange.</p></article>`}
    ${_&&x`<${un} st=${n} doc=${_} onClose=${()=>M(null)}/>`}
  </div>`}var mA,ul,Ff,hd=He(()=>{yt();sn();Ii();ft();$t();zt();mA=(n,e)=>e.kind==="facture"?"Facture "+n.invoices.find(t=>t.id===e.id)?.number:e.kind==="devis"?"Devis "+n.quotes.find(t=>t.id===e.id)?.number:e.kind==="lot"?"Fiche du lot "+nr(n,e.id)?.ref:"Pièce jointe",ul=n=>n.messages.at(-1);Ff=({st:n,client:e,id:t})=>x`<header class="c-head"><h1>Messages</h1><p>Lou répond pour la boutique et les abonnements, Nadia pour tout ce qui touche au café lui-même.</p></header>
  <${dl} st=${n} threads=${n.threads.filter(i=>i.clientId===e.id)} as="client" id=${t} base="#/client/messages/" clientId=${e.id}/>`});function Uf({st:n,client:e}){let[t,i]=V(()=>({name:e.name,contact:e.contact,email:e.email,phone:e.phone,address:e.address,zip:e.zip})),[s,r]=V(()=>({...e.prefs||{}})),[a,l]=V(0),c=(f,d,h={})=>x`<${Z} label=${d}><input value=${t[f]} onInput=${p=>i({...t,[f]:p.target.value})} ...${h}/></${Z}>`,o=f=>{f.preventDefault(),ce(()=>Av(e.id,e.pro?t:{...t,prefs:s}),"Enregistré.",{})},u=n.coffees.find(f=>f.status==="saison");return x`<header class="c-head"><h1>${e.pro?"Profil et conditions":"Profil et aide"}</h1><p>Client depuis ${oi(e.since)}.</p></header>
    <div class="c-split wide">
      <form class="stack" onSubmit=${o}>
        <h2>Coordonnées</h2>
        ${e.pro&&c("name","Établissement")}
        <div class="two">${e.pro?c("contact","Interlocuteur"):c("name","Nom")}${c("phone","Téléphone",{type:"tel"})}</div>
        ${c("email","E-mail",{type:"email"})}
        <div class="two">${c("address","Adresse de livraison")}${c("zip","Code postal",{inputmode:"numeric",maxlength:5})}</div>
        ${!e.pro&&x`
          <${Z} label="Consigne pour le coursier"><textarea rows="2" value=${s.note} onInput=${f=>r({...s,note:f.target.value})}></textarea></${Z}>
          <h2>Ma façon de le préparer</h2>
          <div class="two"><${Z} label="Méthode habituelle"><select value=${s.method} onChange=${f=>r({...s,method:f.target.value})}>${qn.map(f=>x`<option value=${f.id}>${f.name}</option>`)}</select></${Z}>
          <${Z} label="Tasses par jour"><input type="number" min="1" max="12" value=${s.cups} onInput=${f=>r({...s,cups:+f.target.value})}/></${Z}></div>
          <${Z} label="Moulin"><select value=${s.grinder} onChange=${f=>r({...s,grinder:f.target.value})}>${["Moulin manuel à meules coniques","Moulin électrique à meules plates","Pas de moulin, café moulu à la brûlerie"].map(f=>x`<option value=${f}>${f}</option>`)}</select></${Z}>
          <fieldset class="checks"><legend>Me prévenir</legend>${[["roast","Quand mon café est torréfié"],["delivery","Quand le coursier part"],["news","Des nouveaux cafés de saison"]].map(([f,d])=>x`<label><input type="checkbox" checked=${s.notify?.[f]} onChange=${h=>r({...s,notify:{...s.notify,[f]:h.target.checked}})}/>${d}</label>`)}</fieldset>`}
        <div class="row"><button class="btn" type="submit">Enregistrer</button></div>
        ${e.pro&&x`<h2>Vos conditions</h2><dl class="facts"><div><dt>Paiement</dt><dd>${e.pro.delay} jours à réception de facture</dd></div><div><dt>Port</dt><dd>Offert à vélo dans Paris</dd></div><div><dt>Jour de tournée</dt><dd>${["","","Mardi","","Jeudi","","Samedi"][e.pro.day]}</dd></div><div><dt>Consignes</dt><dd>${e.pro.hours||"Aucune"}</dd></div><div><dt>Activité</dt><dd>${e.pro.activity}</dd></div></dl>`}
      </form>
      <section class="stack">
        <h2>Aide</h2>
        <ul class="faq">${gA.map(([f,d],h)=>x`<li key=${h}><button aria-expanded=${a===h} onClick=${()=>l(a===h?-1:h)}>${f}</button>${a===h&&x`<p>${d}</p>`}</li>`)}</ul>
        ${u&&x`<div class="season"><h3>En ce moment</h3><p><strong>${u.name}</strong> : ${u.notes}. ${u.blurb}</p></div>`}
        <h2>L’équipe</h2>
        <ul class="team">${Cn.map(f=>x`<li key=${f.id}><strong>${f.name}</strong><span>${f.role}, ${f.hours}</span><a href=${"tel:"+f.phone.replace(/\s/g,"")}>${f.phone}</a></li>`)}</ul>
      </section>
    </div>`}var gA,m_=He(()=>{yt();Ii();ft();$t();zt();ii();gA=[["Combien de temps garder mon café ?","En grains, dans son sachet refermé, à l’abri de la lumière : il est à son mieux entre cinq et trente jours après la torréfaction. Ne le mettez pas au réfrigérateur, il y prend les odeurs."],["Pourquoi mon café frais mousse-t-il autant ?","Il rejette encore du gaz pendant quelques jours. En espresso, laissez-lui cinq jours ; en filtre, deux suffisent."],["Quelle mouture choisir ?","Grosse pour le piston, comme du sucre cristal pour le filtre, fine pour la moka, très fine pour l’espresso. Dans le doute, prenez-le en grains et passez le samedi : nous réglons votre moulin."],["Puis-je changer un envoi déjà prélevé ?","Tant que la fournée n’a pas tourné, oui : écrivez-nous. Après, nous le ferons partir et changerons le suivant."],["Je ne serai pas chez moi, que se passe-t-il ?","Le coursier laisse le paquet à l’endroit noté dans vos consignes. Sinon il repart et repasse à la tournée suivante, sans frais."],["Comment arrêter ?","Depuis « Mon abonnement », à tout moment, sans préavis."]]});function __({st:n,client:e}){let t=e.pro,i=Cf(n,e.id),s=pe(n,i?.lines[0].coffeeId||t.standing[0]?.coffeeId||"marsac"),r=n.quotes.filter(p=>p.clientId===e.id&&p.status==="envoye"),a=n.invoices.filter(p=>p.clientId===e.id&&lt(n,p)>0&&!p.cancelled),l=n.threads.filter(p=>p.clientId===e.id&&p.messages.some(g=>g.from==="marsac"&&!g.readAt)),c=n.equipment.filter(p=>p.clientId===e.id),o=n.appointments.filter(p=>p.clientId===e.id&&p.date>=J()).sort((p,g)=>p.date.localeCompare(g.date))[0],u=n.orders.filter(p=>p.clientId===e.id&&p.status==="livree"),d=u.filter(p=>_t(J(),p.deliveryDate)<=365).reduce((p,g)=>p+Tn(g.lines),0),h=t.standing.reduce((p,g)=>p+g.kg,0)/t.every;return x`
    <${al} degree=${s.roast}>
      <p class="hi">${e.name}</p>
      <h1>${i?`${xe(Tn(i.lines))} arrivent ${di(i.deliveryDate)}.`:t.status==="actif"?`Prochaine livraison ${di(v_(t.day,t.every,1)[0])}.`:"Vos livraisons sont en pause."}</h1>
      <p>${i?i.lines.map(p=>`${xe(p.format*p.qty)} de ${pe(n,p.coffeeId).short}`).join(", "):t.standing.map(p=>`${p.kg} kg de ${pe(n,p.coffeeId).short}`).join(", ")}. ${t.hours}</p>
      <div class="row"><a class="btn" href=${i?"#/client/commandes/"+i.id:"#/client/commande"}>${i?"Suivre la livraison":"Voir la commande régulière"}</a><a class="btn ghost" href="#/client/commande">Modifier les quantités</a></div>
    </${al}>
    ${i&&x`<ol class="steps">${ol(n,i).map(([p,g,v])=>x`<li key=${p} class=${v?"done":""}><strong>${p}</strong><span>${g}</span></li>`)}</ol>`}
    <div class="c-split">
      <div class="c-col">
        ${(r.length>0||a.length>0||l.length>0)&&x`<section><h2>Ce qui vous attend</h2><ul class="asks">
          ${r.map(p=>x`<li key=${p.id}><i class="coin">§</i><div><strong>Devis ${p.number}, ${ie(cs(p).ttc)} TTC</strong><span>${p.note}</span><a class="link" href="#/client/devis">Lire et répondre</a></div></li>`)}
          ${a.length>0&&x`<li><i class="coin">€</i><div><strong>${ie(a.reduce((p,g)=>p+lt(n,g),0))} à régler</strong><span>${xt(a.length,"facture")}${a.some(p=>zn(n,p))?", dont des échues":""}</span><a class="link" href="#/client/reglements">Voir les échéances</a></div></li>`}
          ${l.map(p=>x`<li key=${p.id}><${Vn} name="Nadia" team=${p.messages.at(-1).by||"nadia"} size=${36}/><div><strong>${p.subject}</strong><span>${p.messages.at(-1).text}</span><a class="link" href=${"#/client/messages/"+p.id}>Répondre</a></div></li>`)}
        </ul></section>`}
        <section><h2>Votre rythme</h2>
          <p class="tally"><strong>${xe(d)}</strong> livrés sur douze mois, soit environ <strong>${Math.round(d/8/300).toLocaleString("fr-FR")}</strong> tasses par jour d’ouverture. Commande régulière : <strong>${String(h).replace(".",",")} kg</strong> par semaine.</p>
          <div class="months-mini">${Array.from({length:12},(p,g)=>{let v=Wi(g-11),m=u.filter(M=>M.deliveryDate.startsWith(v)).reduce((M,b)=>M+Tn(b.lines),0),_=Math.max(1,...Array.from({length:12},(M,b)=>u.filter(A=>A.deliveryDate.startsWith(Wi(b-11))).reduce((A,S)=>A+Tn(S.lines),0)));return x`<div key=${v} title=${`${v} : ${xe(m)}`}><i style=${`height:${m/_*100}%`}></i><span>${new Date(v+"-15").toLocaleDateString("fr-FR",{month:"narrow"})}</span></div>`})}</div>
        </section>
      </div>
      <div class="c-col">
        <section><h2>Votre interlocutrice</h2><div class="contact"><${Vn} name="Nadia" team="nadia" size=${52}/><div><strong>Nadia Marsac</strong><span>Torréfactrice, 01 99 00 42 81</span><a class="link" href="#/client/messages">Lui écrire</a></div></div></section>
        ${o&&x`<section class="rdv"><h2>Prochain rendez-vous</h2><p><strong>${Ke(qe(o.date))} à ${Pt(o.at)}</strong>, ${o.kind==="formation"?"formation de l’équipe":o.kind==="entretien"?"entretien du matériel":"visite"} avec ${Vt(o.by)}.</p><p class="muted">${o.prep}</p></section>`}
        <section><h2>Matériel chez vous</h2>${c.length?x`<ul class="gear">${c.map(p=>x`<li key=${p.id}><a href="#/client/materiel"><strong>${p.label}</strong><span class=${p.nextService<=J()?"late":""}>Entretien ${p.nextService<=J()?"en retard":"le "+Be(p.nextService)}</span></a></li>`)}</ul>`:x`<p class="muted">Aucun matériel prêté. ${t.machine}.</p>`}</section>
      </div>
    </div>`}function x_({st:n,client:e}){let t=e.pro,i=gt(n),s=()=>Object.fromEntries(i.map(m=>[m.id,t.standing.find(_=>_.coffeeId===m.id)?.kg||0])),[r,a]=V(s),[l,c]=V(t.day),[o,u]=V(t.every),f=i.map(m=>({coffeeId:m.id,kg:r[m.id]})).filter(m=>m.kg>0),d=Qn(g_(n,f),0,"ht"),h=f.reduce((m,_)=>m+_.kg,0),p=JSON.stringify(f)!==JSON.stringify(t.standing.filter(m=>m.kg>0).sort((m,_)=>i.findIndex(M=>M.id===m.coffeeId)-i.findIndex(M=>M.id===_.coffeeId)))||l!==t.day||o!==t.every,g=(m,_)=>a({...r,[m]:Math.max(0,Math.min(60,(r[m]||0)+_))}),v=()=>ce(()=>td(null,{clientId:e.id,mode:"velo",deliveryDate:ci(),lines:g_(n,f).map(({unit:m,..._})=>_)}),`Commande exceptionnelle enregistrée pour ${qe(ci())}.`);return x`<header class="c-head"><h1>Commande régulière</h1><p>Ce qui part chaque fois, sans que vous ayez à y penser. Modifiable jusqu’à la veille de la torréfaction.</p></header>
    <div class="c-split wide">
      <section class="stack">
        <ul class="standing">${i.map(m=>x`<li key=${m.id} class=${r[m.id]?"on":""}><${Et} coffee=${m} size=${26}/><span><strong>${m.name}</strong>${m.notes}</span><em>${ie(m.pro)} HT/kg</em>
          <div class="qty"><button aria-label=${"Retirer un kilo de "+m.short} disabled=${!r[m.id]} onClick=${()=>g(m.id,-1)}>−</button><output>${r[m.id]} kg</output><button aria-label=${"Ajouter un kilo de "+m.short} onClick=${()=>g(m.id,1)}>+</button></div></li>`)}</ul>
        <div class="field"><span>Jour de tournée</span><div class="seg" role="group" aria-label="Jour">${vA.map(([m,_])=>x`<button aria-pressed=${l===m} onClick=${()=>c(m)}>${_}</button>`)}</div></div>
        <div class="field"><span>Fréquence</span><div class="seg" role="group" aria-label="Fréquence">${[[1,"Chaque semaine"],[2,"Tous les 15 jours"],[3,"Toutes les 3 semaines"]].map(([m,_])=>x`<button aria-pressed=${o===m} onClick=${()=>u(m)}>${_}</button>`)}</div></div>
      </section>
      <section class="stack">
        <dl class="invoice-preview"><div><dt>${h} kg par livraison</dt><dd>${ie(d.ht)} HT</dd></div><div><dt>TVA 5,5 %</dt><dd>${ie(d.tva)}</dd></div><div class="big"><dt>Par livraison</dt><dd>${ie(d.ttc)}</dd></div><div><dt>Environ par mois</dt><dd>${ie(Math.round(d.ttc*4.33/o))}</dd></div></dl>
        <div class="row"><button class="btn" disabled=${!p} onClick=${()=>ce(()=>Cv(e.id,f,l,o),f.length?"Commande régulière mise à jour.":"Livraisons mises en pause.",{undoable:!0})}>Enregistrer</button>
          ${p&&x`<button class="btn ghost" onClick=${()=>{a(s()),c(t.day),u(t.every)}}>Revenir</button>`}
          <button class="btn ghost" disabled=${!f.length} onClick=${v}>Commander une fois en plus</button></div>
        <h2>Prochaines livraisons</h2>
        ${f.length?x`<ol class="next-list">${v_(l,o,6).map(m=>x`<li key=${m}><time>${Ke(Tt(m))}</time><${Et} coffee=${pe(n,f[0].coffeeId)}/><span><strong>${h} kg</strong>${f.map(_=>pe(n,_.coffeeId).short).join(", ")}</span><em>${ie(d.ttc)}</em></li>`)}</ol>`:x`<p class="muted">Aucune livraison prévue.</p>`}
      </section>
    </div>`}function y_({st:n,client:e}){let t=n.quotes.filter(c=>c.clientId===e.id&&c.status!=="brouillon").sort((c,o)=>o.date.localeCompare(c.date)),[i,s]=V(null),[r,a]=V(null),l=t.find(c=>c.id===i)||t[0];return l?x`<header class="c-head"><h1>Devis</h1><p>${xt(t.length,"devis","devis")}, ${xt(t.filter(c=>c.status==="envoye").length,"en attente de votre réponse","en attente de votre réponse")}.</p></header>
    <div class="master"><aside class="list"><ul>${t.map(c=>x`<li key=${c.id}><button aria-current=${c.id===l.id?"true":null} onClick=${()=>s(c.id)}><span><strong>${c.number}</strong>${Ke(qe(c.date))}</span><em>${ie(cs(c).ttc)}<${on} s=${c.status}/></em></button></li>`)}</ul></aside>
      <article class="detail-pane preview"><${Df} st=${n} q=${l}/>
        <div class="row">${l.status==="envoye"&&x`<button class="btn" onClick=${()=>ce(()=>Sf(l.id,!0),c=>`Devis accepté : commande ${c.result} créée.`)}>Accepter le devis</button>
          <button class="btn ghost" onClick=${async()=>{await fn({title:"Refuser ce devis ?",body:"La brûlerie en sera informée.",ok:"Refuser"})&&ce(()=>Sf(l.id,!1),"Devis refusé.",{undoable:!0})}}>Refuser</button>`}
          <button class="btn ghost" onClick=${()=>a({kind:"devis",id:l.id})}>Ouvrir et imprimer</button></div></article></div>
    ${r&&x`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`}`:x`<header class="c-head"><h1>Devis</h1></header><p class="empty">Aucun devis. Demandez-en un à Nadia depuis vos messages.</p>`}function b_({st:n,client:e}){let t=n.equipment.filter(u=>u.clientId===e.id),[i,s]=V(null),[r,a]=V("Contrôle et nettoyage"),l=Lr(n,{count:8}),c=n.appointments.filter(u=>u.clientId===e.id).sort((u,f)=>f.date.localeCompare(u.date)),o=u=>ce(()=>Ga({date:u.date,at:u.at,kind:"entretien",name:e.name,clientId:e.id,place:"Chez eux",prep:r}),`Rendez-vous pris ${Tt(u.date)} à ${Pt(u.at)}.`,{});return x`<header class="c-head"><h1>Matériel et entretien</h1><p>${t.length?"Le matériel prêté est entretenu par la brûlerie. Vous gardez le nettoyage quotidien.":"Aucun matériel prêté pour le moment."}</p></header>
    <div class="c-split wide">
      <section class="stack">
        ${t.map(u=>x`<article key=${u.id} class="gear-card"><header><h2>${u.label}</h2><span class="muted">N° ${u.serial}, chez vous depuis le ${qe(u.since)}</span></header>
          <p>Prochain entretien : <strong class=${u.nextService<=J()?"late":""}>${qe(u.nextService)}</strong></p>
          <ol class="timeline-v">${[...u.log].reverse().map(f=>x`<li key=${f.date+f.text}><time>${Be(f.date)}</time><span>${f.text} <em>${Vt(f.by)}</em></span></li>`)}</ol></article>`)}
        ${t.length>0&&x`<div class="row"><button class="btn ghost" onClick=${()=>s({kind:"pret",id:e.id})}>Convention de prêt</button></div>`}
      </section>
      <section class="stack">
        <h2>Demander un passage</h2>
        <${Z} label="Pourquoi"><select value=${r} onChange=${u=>a(u.target.value)}>${["Contrôle et nettoyage","Réglage du moulin","Fuite ou panne","Formation de l’équipe"].map(u=>x`<option value=${u}>${u}</option>`)}</select></${Z}>
        <div class="seg wrap">${l.map(u=>x`<button key=${u.date+u.at} type="button" onClick=${()=>o(u)}>${Ke(Tt(u.date))}, ${Pt(u.at)}</button>`)}</div>
        <h2>Vos rendez-vous</h2>
        <ul class="visits">${c.map(u=>x`<li key=${u.id}><time>${Ke(Tt(u.date))} ${Pt(u.at)}</time><p>${u.report||u.prep||"Rendez-vous"}</p>${u.date>=J()&&x`<button class="link" onClick=${()=>ce(()=>rr(u.id),"Rendez-vous annulé.",{undoable:!0})}>Annuler</button>`}</li>`)}${!c.length&&x`<li class="empty">Aucun rendez-vous.</li>`}</ul>
      </section>
    </div>
    ${i&&x`<${un} st=${n} doc=${i} onClose=${()=>s(null)}/>`}`}var vA,g_,v_,kf,_A,M_=He(()=>{yt();sn();Ii();ft();cd();$t();zt();vA=[[2,"Mardi"],[4,"Jeudi"],[6,"Samedi"]],g_=(n,e)=>e.map(t=>({coffeeId:t.coffeeId,format:1e3,qty:t.kg,grind:"En grains",unit:pe(n,t.coffeeId).pro})),v_=(n,e,t)=>{let i=An(_A());for(;new Date(i+"T12:00").getDay()!==n;)i=An(kf(i,1));return Array.from({length:t},(s,r)=>An(kf(i,r*7*e)))},kf=(n,e)=>{let t=new Date(n+"T12:00");return t.setDate(t.getDate()+e),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},_A=()=>kf(J(),1)});var T_={};_d(T_,{Client:()=>bA});function bA({route:n}){let e=st(),t=en(null),i=$e(e,e.currentClientId)||e.clients[0],s=i.pro?yA:xA,[r,,a]=s.find(d=>d[0]===(n[0]||""))||s[0],l=e.threads.filter(d=>d.clientId===i.id&&d.messages.some(h=>h.from==="marsac"&&!h.readAt)).length,c=e.invoices.filter(d=>d.clientId===i.id&&!d.cancelled&&lt(e,d)>0).length,o=e.quotes.filter(d=>d.clientId===i.id&&d.status==="envoye").length,u={messages:l,reglements:c,devis:o},f=[...S_.filter(([d])=>$e(e,d)),...S_.some(([d])=>d===i.id)?[]:[[i.id,"Vous, à l’instant"]]];return vt(()=>{scrollTo(0,0);let d=t.current.querySelector("[aria-current]");d&&(t.current.scrollLeft=d.offsetLeft-t.current.clientWidth/2+d.clientWidth/2)},[r,i.id]),x`<div class="client">
    <header class="bar">
      <a class="brand" href="#/"><${Xr}/><span>Brûlerie <b>Marsac</b></span></a>
      <label class="as"><span class="sr">Démonstration : voir l’espace de</span>
        <select value=${i.id} onChange=${d=>{ce(()=>rd(d.target.value)),rt("#/client")}}>
          ${f.map(([d,h])=>x`<option value=${d}>${$e(e,d).name} · ${h}</option>`)}</select></label>
      <${qr} face="client"/>
    </header>
    <div class="c-frame">
      <aside class="c-rail">
        <div class="me"><${Vn} name=${i.name} size=${46}/><div><strong>${i.name}</strong><span>${i.pro?"Professionnel":"Client"} depuis ${oi(i.since)}</span></div></div>
        <nav ref=${t} aria-label="Mon espace">${s.map(([d,h])=>x`<a key=${d} href=${"#/client"+(d?"/"+d:"")} aria-current=${d===r?"page":null}>${h}${u[d]>0&&x`<b>${u[d]}</b>`}</a>`)}</nav>
        <div class="helper"><span>Une question ?</span><strong>${i.pro?"Nadia":"Lou"} vous répond</strong><a href=${i.pro?"tel:+33199004281":"tel:+33199004283"}>${i.pro?"01 99 00 42 81":"01 99 00 42 83"}</a></div>
      </aside>
      <main class="c-main">
        <${a} key=${r+i.id} st=${e} client=${i} id=${n[1]}/>
        <footer class="foot-static">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
      </main>
    </div>
  </div>`}var xA,yA,S_,A_=He(()=>{yt();sn();ft();$t();zt();cd();n_();a_();l_();h_();p_();hd();m_();M_();xA=[["","Accueil",Zv],["cafe","Mon abonnement",t_],["mescafes","Mes cafés",r_],["recettes","Recettes",o_],["degustation","Dégustation",d_],["commandes","Commandes",Lf],["reglements","Règlements",Nf],["messages","Messages",Ff],["profil","Profil et aide",Uf]],yA=[["","Accueil",__],["commande","Commande régulière",x_],["devis","Devis",y_],["materiel","Matériel",b_],["commandes","Commandes",Lf],["reglements","Règlements",Nf],["messages","Messages",Ff],["profil","Profil",Uf]],S_=[["camille","Fidèle depuis un an et demi"],["lina","Vient de s’abonner"],["adrien","Espresso chaque semaine"],["lumen","Café de quartier"],["marelle","Professionnel récent"]]});function MA(n,e){let t=Cn.filter(a=>a.days.includes(bn(e))&&!kn(e)),i=[];n.planned.filter(a=>a.date===e).forEach(a=>i.push({by:a.by||"nadia",at:a.at,dur:30,title:`${pe(n,a.coffeeId).short} ${xe(a.charge)}`,kind:"roast",link:"#/gestion/torrefaction"})),n.appointments.filter(a=>a.date===e).forEach(a=>i.push({by:a.by,at:a.at,dur:a.duration,title:a.name,kind:"rdv",link:"#/gestion/planning"}));let s=n.tours.find(a=>a.date===e&&a.status!=="terminee");s?.stops.length&&i.push({by:"yanis",at:s.start,dur:s.stops.length*30,title:`Tournée, ${xt(s.stops.length,"arrêt")}`,kind:"tour",link:"#/gestion/tournees"});let r=n.orders.filter(a=>a.status==="a_preparer").length;return t.some(a=>a.id==="yanis")&&r&&i.push({by:"yanis",at:s?s.start+s.stops.length*30+30:540,dur:Math.max(60,r*15),title:`Préparer ${xt(r,"commande")}`,kind:"prep",link:"#/gestion/preparation"}),t.some(a=>a.id==="lou")&&i.push({by:"lou",at:540,dur:240,title:"Boutique",kind:"shop",link:"#/gestion/commandes"},{by:"lou",at:840,dur:300,title:"Boutique",kind:"shop",link:"#/gestion/commandes"}),{present:t,items:i}}function w_(){let n=st(),e=J(),[t,i]=V(e),[s,r]=V(""),[a,l]=V("nadia"),{present:c,items:o}=MA(n,t),u=os(n).filter(I=>I.missing>0),f=n.orders.filter(I=>I.status==="a_preparer"),d=nl(n),h=n.invoices.filter(I=>zn(n,I)),p=n.threads.filter(I=>I.messages.some(E=>E.from==="client"&&!E.readAt)),g=n.requests.filter(I=>I.status==="nouvelle"),v=n.equipment.filter(I=>I.nextService<=Ee(e,7)),m=gt(n).map(I=>({c:I,g:n.greenLots.filter(E=>E.coffeeId===I.id&&E.status==="en stock").reduce((E,L)=>E+L.gramsLeft,0)})).filter(I=>I.g<25e3),_=[u.length&&["hot",u.reduce((I,E)=>I+E.batches,0),"fournées à lancer",u.map(I=>`${I.coffee.short} : il manque ${xe(I.missing)}`).join(", "),"Torréfier",()=>rt("#/gestion/torrefaction")],p.length&&["hot",p.length,p.length>1?"messages sans réponse":"message sans réponse",[...new Set(p.map(I=>$e(n,I.clientId).name))].join(", "),"Lire",()=>rt("#/gestion/messages/"+p[0].id)],g.length&&["hot",g.length,"demande de professionnel",g.map(I=>`${I.name}, ${I.kg} kg par semaine`).join(" ; "),"Répondre",()=>rt("#/gestion/clients/demandes")],f.length&&["",f.length,"commandes à préparer",f.map(I=>$e(n,I.clientId).name).join(", "),"Préparer",()=>rt("#/gestion/preparation")],d.length&&["",d.length,"abonnements à préparer",d.map(I=>$e(n,I.clientId).name).join(", "),"Créer les colis",()=>ce(()=>Qu(),I=>`${xt(I,"colis","colis")} ajoutés aux commandes.`)],h.length&&["",h.length,h.length>1?"factures en retard":"facture en retard",`${ie(h.reduce((I,E)=>I+lt(n,E),0))}, ${[...new Set(h.map(I=>$e(n,I.clientId).name))].join(", ")}`,"Voir",()=>rt("#/gestion/factures")],v.length&&["",v.length,"entretiens à prévoir",v.map(I=>`${I.label}${I.clientId?" chez "+$e(n,I.clientId).name:""}`).join(", "),"Voir",()=>rt("#/gestion/materiel/"+v[0].id)],m.length&&["",m.length,"cafés verts bientôt à court",m.map(I=>`${I.c.short} : ${xe(I.g)}`).join(", "),"Voir les sacs",()=>rt("#/gestion/cafe-vert")]].filter(Boolean),M=za(n,Wi()),b=za(n,Wi(-12)),A=+e.slice(8),S=Math.round(b.total*A/30),y=n.invoices.filter(I=>!I.cancelled).reduce((I,E)=>I+lt(n,E),0),T=n.invoices.reduce((I,E)=>I+E.payments.filter(L=>_t(e,L.date)<7).reduce((L,B)=>L+B.amount,0),0),U=n.tasks.filter(I=>!I.done||I.doneAt===e).sort((I,E)=>I.due.localeCompare(E.due)),R=[...n.log.map(I=>({at:`${I.date} ${I.time}`,date:I.date,text:I.text,link:I.link})),...n.invoices.flatMap(I=>I.payments.filter(E=>_t(e,E.date)<5&&E.amount>0).map(E=>({at:E.date+" 00",date:E.date,text:`${ie(E.amount)} reçus de ${$e(n,I.clientId).name}`,link:"#/gestion/factures/"+I.id}))),...n.roasts.filter(I=>_t(e,I.date)<5).map(I=>({at:I.date+" 0",date:I.date,text:`Fournée ${I.code} : ${xe(I.out)} de ${pe(n,I.coffeeId).short}`,link:"#/gestion/torrefaction/fournees"})),...n.threads.flatMap(I=>I.messages.filter(E=>E.from==="client"&&_t(e,E.date)<8).map(E=>({at:E.date+" "+E.time,date:E.date,text:`${$e(n,I.clientId).name} : ${I.subject}`,link:"#/gestion/messages/"+I.id})))].sort((I,E)=>E.at.localeCompare(I.at)).slice(0,14),N=[0,1,2,3,4].map(I=>Ee(e,I));return x`
    <section class="day">
      <header><div><h2>${Ke(qe(t))}</h2><p class="muted">${kn(t)?`${kn(t)} : la brûlerie est fermée.`:c.length?`${c.map(I=>I.name.split(" ")[0]).join(", ")} à la brûlerie.`:"Fermé ce jour-là."}</p></div>
        <div class="seg" role="group" aria-label="Jour affiché">${N.map(I=>x`<button aria-pressed=${t===I} onClick=${()=>i(I)}>${I===e?"Aujourd’hui":Ke(Be(I))}</button>`)}</div></header>
      ${c.length>0&&x`<div class="day-grid" style=${`--n:${c.length}`}>
        <div class="hours" aria-hidden="true">${Array.from({length:13},(I,E)=>x`<span style=${`top:${E/12*100}%`}>${7+E} h</span>`)}</div>
        ${c.map(I=>x`<div class="lane" key=${I.id}><header><${Vn} name=${I.name} team=${I.id} size=${30}/><strong>${I.name.split(" ")[0]}</strong></header><div class="track">
          ${o.filter(E=>E.by===I.id).map((E,L)=>x`<button key=${L} class=${"slot "+E.kind} style=${`top:${(E.at-Of)/(Bf-Of)*100}%;height:${Math.min(E.dur,Bf-E.at)/(Bf-Of)*100}%`} onClick=${()=>rt(E.link)} title=${`${Pt(E.at)} ${E.title}`}><time>${Pt(E.at)}</time>${E.title}</button>`)}</div></div>`)}
      </div>`}
    </section>
    <div class="cols wide-left">
      <section class="panel">
        <header><h2>Ce qui presse</h2></header>
        <ul class="todo">${_.map(([I,E,L,B,X,z])=>x`<li key=${L} class=${I}><span class="n">${E}</span><div><strong>${L}</strong><span>${B}</span></div><button class=${"btn sm"+(I?"":" ghost")} onClick=${z}>${X}</button></li>`)}${!_.length&&x`<li class="empty">Tout est à jour.</li>`}</ul>
      </section>
      <div class="stack">
        <section class="panel">
          <header><h2>L’argent</h2><button class="link" onClick=${()=>rt("#/gestion/pilotage")}>Pilotage</button></header>
          <p class="money-big">${ie(M.total)}<span>de ventes HT ce mois-ci, ${S?`${M.total>=S?"+":"−"}${Math.abs(Math.round((M.total/S-1)*100))} % sur la même période l’an passé`:""}</span></p>
          <dl class="facts"><div><dt>Encaissé sur sept jours</dt><dd>${ie(T)}</dd></div><div><dt>Reste à encaisser</dt><dd>${ie(y)}</dd></div><div><dt>Dont en retard</dt><dd class=${h.length?"alert":""}>${ie(h.reduce((I,E)=>I+lt(n,E),0))}</dd></div></dl>
        </section>
        <section class="panel">
          <header><h2>Tâches</h2><span class="muted">${n.tasks.filter(I=>!I.done).length} ouvertes</span></header>
          <ul class="tasks">${U.map(I=>x`<li key=${I.id} class=${I.done?"done":""}><label><input type="checkbox" checked=${I.done} onChange=${()=>ce(()=>ld(I.id))}/><span>${I.title}<em class=${!I.done&&I.due<e?"late":""}>${Vt(I.assignee)}, ${Ot(I.due)}</em></span></label>
            <button class="icon-btn" aria-label=${"Supprimer la tâche "+I.title} onClick=${()=>ce(()=>$v(I.id),"Tâche supprimée.",{undoable:!0})}>×</button></li>`)}</ul>
          <form class="inline-form" onSubmit=${I=>{I.preventDefault(),ce(()=>od({title:s,assignee:a}),"Tâche ajoutée.")&&r("")}}><input value=${s} onInput=${I=>r(I.target.value)} placeholder="Nouvelle tâche pour aujourd’hui" aria-label="Nouvelle tâche"/><select class="mini" aria-label="Confiée à" value=${a} onChange=${I=>l(I.target.value)}>${Cn.map(I=>x`<option value=${I.id}>${I.name.split(" ")[0]}</option>`)}</select><button class="btn sm ghost" type="submit">Ajouter</button></form>
        </section>
      </div>
    </div>
    <section class="panel"><header><h2>Ce qui vient d’arriver</h2></header>
      <ul class="feed">${R.map((I,E)=>x`<li key=${E}><time>${Ke(Ot(I.date))}</time><a href=${I.link}>${I.text}</a></li>`)}</ul></section>`}var Of,Bf,E_=He(()=>{yt();sn();ft();Ka();$t();zt();ii();Of=420,Bf=1140});function R_(){let n=st(),[e,t]=V(11),[i,s]=V(90),[r,a]=V(""),c=Array.from({length:12},(R,N)=>Wi(N-11)).map((R,N)=>({...za(n,R),label:SA(R),title:TA(R),compare:za(n,Wi(N-23)).total})),o=(R,N)=>R.reduce((I,E)=>I+E[N],0),u=o(c.slice(0,11),"total"),f=o(c.slice(0,11),"compare"),d=o(c,"kg"),h=c[e],p=tv(n,Ee(J(),-i)),[g,v]=ar(p,[["name","Café",R=>R.coffee.short],["grams","Vendu",R=>R.grams,"num"],["sales","Ventes HT",R=>R.sales,"num"],["cost","Coût",R=>R.cost,"num"],["margin","Marge brute",R=>R.margin,"num"],["rate","Taux",R=>R.rate,"num"]],"margin",-1),m=n.roasts.filter(R=>!r||R.coffeeId===r).slice(-60),_=new Map;n.invoices.filter(R=>!R.cancelled&&R.date.startsWith(h.month)).forEach(R=>_.set(R.clientId,(_.get(R.clientId)||0)+R.ht));let M=[..._].sort((R,N)=>N[1]-R[1]).slice(0,6),b=(R,N,I)=>n.orders.filter(E=>E.clientId===R&&E.status==="livree"&&_t(J(),E.deliveryDate)>=N&&_t(J(),E.deliveryDate)<I).reduce((E,L)=>E+Tn(L.lines),0),A=[];n.clients.filter(R=>R.pro?.status==="actif"&&_t(J(),R.since)>130).forEach(R=>{let N=b(R.id,0,60),I=b(R.id,60,120);I&&N<I*.85&&A.push([`${R.name} commande moins`,`${xe(N)} sur 60 jours contre ${xe(I)} avant`,"#/gestion/clients/"+R.id])});let S=n.roasts.filter(R=>_t(J(),R.date)<21&&Math.abs(R.dropTemp-n.profiles.find(N=>N.coffeeId===R.coffeeId).dropTemp)>=2);S.length&&A.push([`${xt(S.length,"fournée")} hors profil sur trois semaines`,`Écart de 2 °C ou plus : ${S.slice(-3).map(R=>R.code).join(", ")}`,"#/gestion/torrefaction/fournees"]);let y=n.invoices.filter(R=>zn(n,R));y.length&&A.push([`${ie(y.reduce((R,N)=>R+lt(n,N),0))} en retard de paiement`,[...new Set(y.map(R=>$e(n,R.clientId).name))].join(", "),"#/gestion/factures"]),n.clients.filter(R=>R.pro?.status==="pause"||R.pro?.status==="perdu").forEach(R=>A.push([`${R.name} : ${R.pro.status==="pause"?"en pause":"parti"}`,R.pro.lostReason||R.pro.hours,"#/gestion/clients/"+R.id]));let T=c.map(R=>({label:R.label,title:R.title,gained:R.gained,lost:R.lost})),U=()=>wn("activite-marsac.csv",[["Mois","Professionnels HT","Abonnements HT","Boutique HT","Total HT","Kg torréfiés"],...c.map(R=>[R.month,Zt(R.pro),Zt(R.abo),Zt(R.boutique),Zt(R.total),Yt(R.kg/1e3)])]);return x`
    <section class="panel hero-figure">
      <header><p class="money-big">${ie(o(c,"total"))}<span>de ventes HT sur douze mois. Sur les onze mois clos : ${u>=f?"+":"−"}${Math.abs(Math.round((u/f-1)*100))} % par rapport à l’année précédente, ${xe(d)} torréfiés.</span></p><button class="btn sm ghost" onClick=${U}>Exporter en CSV</button></header>
      <${ll} data=${c} series=${wA} format=${(R,N)=>N?AA(R):ie(R)} height=${270} picked=${e} onPick=${t} compareLabel="Même mois, un an avant"/>
    </section>
    <div class="cols wide-left">
      <section class="panel">
        <header><h2>Marge brute par café</h2><div class="seg" role="group" aria-label="Période">${[[30,"30 jours"],[90,"90 jours"],[365,"12 mois"]].map(([R,N])=>x`<button aria-pressed=${i===R} onClick=${()=>s(R)}>${N}</button>`)}</div></header>
        <div class="scroll"><table class="tbl"><thead>${v}</thead><tbody>${g.map(R=>x`<tr key=${R.coffee.id}><td><span class="with-bean"><${Et} coffee=${R.coffee}/>${R.coffee.short}</span></td><td class="num">${xe(R.grams)}</td><td class="num">${ie(R.sales)}</td><td class="num">${ie(R.cost)}</td><td class="num"><strong>${ie(R.margin)}</strong></td><td class="num"><span class="rate"><i style=${`width:${Math.max(0,R.rate)*100}%`}></i></span>${Math.round(R.rate*100)} %</td></tr>`)}</tbody></table></div>
        <p class="muted note">Coût : café vert réellement consommé (achat, transport, perte au feu) et emballage. Hors salaires, loyer et énergie.</p>
      </section>
      <section class="panel">
        <header><h2>${h.title}</h2></header>
        <ul class="ranked">${M.map(([R,N])=>x`<li key=${R}><a href=${"#/gestion/clients/"+R}>${$e(n,R).name}</a><i style=${`width:${N/M[0][1]*100}%`}></i><em>${ie(N)}</em></li>`)}${!M.length&&x`<li class="empty">Rien ce mois-là.</li>`}</ul>
        <p class="muted note">Les six plus gros acheteurs du mois. Touchez une barre du graphique pour changer de mois.</p>
      </section>
    </div>
    <div class="cols">
      <section class="panel">
        <header><h2>Perte au feu</h2><select class="mini" aria-label="Café" value=${r} onChange=${R=>a(R.target.value)}><option value="">Toutes les fournées</option>${gt(n).map(R=>x`<option value=${R.id}>${R.short}</option>`)}</select></header>
        ${m.length>1?x`<${Kv} points=${m.map(R=>[`${R.code}, ${Be(R.date)}`,R.loss])} format=${R=>Yt(R)+" %"} height=${170} onPick=${()=>rt("#/gestion/torrefaction/fournees")}/>`:x`<p class="empty">Pas assez de fournées.</p>`}
        <p class="muted note">Les 60 dernières fournées. Une perte qui monte trahit un café plus humide ou un vidage plus tardif.</p>
      </section>
      <section class="panel">
        <header><h2>Abonnés</h2><span class="muted">${n.subscriptions.filter(R=>!R.paused).length} actifs, ${n.subscriptions.filter(R=>R.paused).length} en pause</span></header>
        <${ll} data=${T} series=${[{key:"gained",name:"Arrivés",color:"#9ac585"},{key:"lost",name:"Partis",color:"#ff8a7a"}]} format=${R=>String(Math.round(R))} height=${160}/>
        <ul class="reasons">${[...n.ended].sort((R,N)=>N.until.localeCompare(R.until)).slice(0,5).map(R=>x`<li key=${R.clientId+R.until}><a href=${"#/gestion/clients/"+R.clientId}>${$e(n,R.clientId).name}</a><span>${Be(R.until)} · ${R.reason}</span></li>`)}</ul>
      </section>
    </div>
    <section class="panel"><header><h2>Par personne, sur ${i===365?"douze mois":i+" jours"}</h2></header>
      <div class="scroll"><table class="tbl"><thead><tr><th>Qui</th><th>Travail</th><th class="num">Volume</th><th>Repère</th></tr></thead><tbody>${Cn.map(R=>{let N=n.roasts.filter(z=>z.by===R.id&&_t(J(),z.date)<=i),I=n.tours.filter(z=>z.driver===R.id&&z.status==="terminee"&&_t(J(),z.date)<=Math.min(i,70)),E=n.orders.filter(z=>z.channel==="site"&&z.status==="livree"&&_t(J(),z.deliveryDate)<=i),[L,B,X]=N.length?["Torréfaction",`${N.length} fournées, ${xe(N.reduce((z,Q)=>z+Q.out,0))}`,`Perte moyenne ${Yt(Math.round(N.reduce((z,Q)=>z+Q.loss,0)/N.length*10)/10)} %`]:R.id==="yanis"?["Tournées à vélo",`${I.length} tournées, ${I.reduce((z,Q)=>z+Q.stops.length,0)} arrêts`,`${Yt(Math.round(I.reduce((z,Q)=>z+(Q.km||0),0)))} km depuis dix semaines`]:["Boutique",`${E.length} commandes`,ie(E.reduce((z,Q)=>z+$i(n,Q),0))+" TTC"];return x`<tr key=${R.id}><td><strong>${R.name}</strong></td><td>${L}</td><td class="num">${B}</td><td>${X}</td></tr>`})}</tbody></table></div></section>
    <section class="panel"><header><h2>Ce qui dérape</h2></header>
      <ul class="drift">${A.map(([R,N,I])=>x`<li key=${R}><a href=${I}><strong>${R}</strong><span>${N}</span></a></li>`)}${!A.length&&x`<li class="empty">Rien à signaler.</li>`}</ul></section>`}var SA,TA,AA,wA,C_=He(()=>{yt();sn();or();ft();$t();ii();SA=n=>hn(n+"-15").toLocaleDateString("fr-FR",{month:"short"}).replace(".",""),TA=n=>hn(n+"-15").toLocaleDateString("fr-FR",{month:"long",year:"numeric"}),AA=n=>n>=1e5?Math.round(n/1e5)+" k€":n>=1e3?(n/1e5).toFixed(1).replace(".",",")+" k€":Math.round(n/100)+" €",wA=[{key:"pro",name:"Professionnels",color:"#ff7a2a"},{key:"abo",name:"Abonnements",color:"#d8ab6c"},{key:"boutique",name:"Boutique",color:"#7b5636"}]});function Vf({st:n,item:e,onClose:t}){let[i,s]=V(()=>e||{date:Lr(n,{count:1})[0]?.date||Ee(J(),1),time:"15:00",kind:"degustation",clientId:"",name:"",by:"nadia",duration:60,prep:""}),[r,a]=V(e?.report||""),l=(o,u)=>s({...i,[o]:u});return e?x`<${ct} title=${e.name} onClose=${t}>
    <div class="stack"><p><strong>${Ke(qe(e.date))} à ${Pt(e.at)}</strong>, ${e.duration} min, ${zf[e.kind].toLowerCase()} avec ${Vt(e.by)}. ${e.place}.</p>
      ${e.prep&&x`<p class="muted">À préparer : ${e.prep}</p>`}
      <${Z} label="Compte rendu"><textarea rows="3" value=${r} onInput=${o=>a(o.target.value)} placeholder="Ce qui a été dit, goûté, décidé"></textarea></${Z}>
      <div class="row end">${e.clientId&&x`<button class="btn ghost" onClick=${()=>{t(),rt("#/gestion/clients/"+e.clientId)}}>Fiche client</button>`}
        ${e.date>=J()&&x`<button class="btn ghost" onClick=${async()=>{await fn({title:"Annuler ce rendez-vous ?",body:"Pensez à prévenir la personne.",ok:"Annuler le rendez-vous"})&&(ce(()=>rr(e.id),"Rendez-vous annulé.",{undoable:!0}),t())}}>Annuler</button>`}
        <button class="btn" onClick=${()=>ce(()=>Rv(e.id,r),"Compte rendu enregistré.")&&t()}>Enregistrer</button></div></div></${ct}>`:x`<${ct} title="Nouveau rendez-vous" onClose=${t}>
    <form onSubmit=${o=>{o.preventDefault();let[u,f]=i.time.split(":").map(Number),d=$e(n,i.clientId);ce(()=>Ga({date:i.date,at:u*60+f,duration:i.duration,kind:i.kind,clientId:i.clientId||null,name:d?.name||i.name,by:i.by,place:d&&i.kind!=="degustation"?"Chez eux":"À la brûlerie",prep:i.prep}),"Rendez-vous ajouté.")&&t()}}>
      <div class="two"><${Z} label="Nature"><select value=${i.kind} onChange=${o=>l("kind",o.target.value)}>${Object.entries(zf).map(([o,u])=>x`<option value=${o}>${u}</option>`)}</select></${Z}>
      <${Z} label="Avec"><select value=${i.by} onChange=${o=>l("by",o.target.value)}>${Cn.map(o=>x`<option value=${o.id}>${o.name}</option>`)}</select></${Z}></div>
      <${Z} label="Client"><select value=${i.clientId} onChange=${o=>l("clientId",o.target.value)}><option value="">Autre personne…</option>${[...n.clients].sort((o,u)=>o.name.localeCompare(u.name,"fr")).map(o=>x`<option value=${o.id}>${o.name}</option>`)}</select></${Z}>
      ${!i.clientId&&x`<${Z} label="Nom"><input value=${i.name} onInput=${o=>l("name",o.target.value)}/></${Z}>`}
      <div class="two"><${Z} label="Jour"><input type="date" min=${J()} value=${i.date} onInput=${o=>l("date",o.target.value)}/></${Z}><${Z} label="Heure"><input type="time" value=${i.time} onInput=${o=>l("time",o.target.value)}/></${Z}></div>
      <${Z} label="Durée"><select value=${String(i.duration)} onChange=${o=>l("duration",+o.target.value)}>${[30,60,90,120].map(o=>x`<option value=${String(o)}>${o} minutes</option>`)}</select></${Z}>
      <${Z} label="À préparer"><textarea rows="2" value=${i.prep} onInput=${o=>l("prep",o.target.value)}></textarea></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Ajouter</button></div>
    </form></${ct}>`}function I_(){let n=st(),[e,t]=V(()=>$_(bn(J())===0?Ee(J(),1):J())),[i,s]=V(null),[r,a]=V(null),l=[0,1,2,3,4,5].map(h=>Ee(e,h)),c=os(n).filter(h=>h.missing>0),o=h=>p=>{p.preventDefault(),a(null);let g=n.planned.find(m=>m.id===p.dataTransfer.getData("text/plain"));if(!g||g.date===h)return;let v=g.at;for(;Nr(n.planned,h,v,g.id);)v+=30;ce(()=>Ef(g.id,h,v),`Fournée déplacée au ${qe(h)}.`,{undoable:!0})},u=h=>(h<J()?n.roasts.filter(p=>p.date===h).map(p=>({...p,done:!0})):n.planned.filter(p=>p.date===h)).sort((p,g)=>p.at-g.at),f=(h,p)=>{let g=Ee(h.date,p);for(;!K0.includes(bn(g))||kn(g);)g=Ee(g,p);let v=h.at;for(;Nr(n.planned,g,v,h.id);)v+=30;ce(()=>Ef(h.id,g,v),`Fournée déplacée au ${qe(g)}.`,{undoable:!0})},d=[["Tambour",h=>x`${u(h).map(p=>x`<div key=${p.id} class=${"ev roast"+(p.done?" done":"")} draggable=${!p.done} onDragStart=${g=>{g.dataTransfer.setData("text/plain",p.id),g.dataTransfer.effectAllowed="move"}}>
      <${Et} coffee=${pe(n,p.coffeeId)} size=${14}/><button class="ev-main" onClick=${()=>rt("#/gestion/torrefaction"+(p.done?"/fournees/"+p.id:""))}><time>${Pt(p.at)}</time>${pe(n,p.coffeeId).short}<em>${xe(p.done?p.out:p.charge)}</em></button>
      ${!p.done&&x`<span class="ev-tools"><button aria-label="Avancer au jour de fournée précédent" onClick=${()=>f(p,-1)}>‹</button><button aria-label="Reporter au jour de fournée suivant" onClick=${()=>f(p,1)}>›</button><button aria-label="Retirer" onClick=${()=>ce(()=>nd(p.id),"Fournée retirée.",{undoable:!0})}>×</button></span>`}</div>`)}`],["Préparation",h=>{let p=n.orders.filter(m=>m.deliveryDate===h&&m.status!=="annulee");if(!p.length)return null;let g=p.reduce((m,_)=>m+Tn(_.lines),0),v=p.filter(m=>m.status!=="a_preparer").length;return x`<button class="ev prep" onClick=${()=>rt("#/gestion/preparation")}><strong>${xt(p.length,"commande")}</strong><span>${xe(g)} · ${v} prête${v>1?"s":""}</span></button>`}],["Tournée",h=>{let p=n.tours.find(g=>g.date===h);return p?x`<button class="ev tour" onClick=${()=>rt("#/gestion/tournees/"+p.id)}><strong>${xt(p.stops.length,"arrêt")}</strong><span>${Vt(p.driver)}, ${Pt(p.start)}${p.status==="terminee"?", faite":""}</span></button>`:null}],["Rendez-vous",h=>x`${n.appointments.filter(p=>p.date===h).sort((p,g)=>p.at-g.at).map(p=>x`<button key=${p.id} class="ev rdv" onClick=${()=>s(p)}><strong>${Pt(p.at)} ${p.name}</strong><span>${zf[p.kind]}, ${Vt(p.by)}</span></button>`)}`],["Équipe",h=>x`<p class="ev-team">${kn(h)||Cn.filter(p=>p.days.includes(bn(h))).map(p=>p.name.split(" ")[0]).join(", ")}</p>`]];return x`
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Semaine"><button onClick=${()=>t(Ee(e,-7))} aria-label="Semaine précédente">‹</button><button aria-pressed=${l.includes(J())} onClick=${()=>t($_(J()))}>Cette semaine</button><button onClick=${()=>t(Ee(e,7))} aria-label="Semaine suivante">›</button></div>
      <p class="grow"><strong>Du ${Be(l[0])} au ${Be(l[5])}</strong> <span class="muted">${c.length?`Il manque ${c.map(h=>`${xe(h.missing)} de ${h.coffee.short}`).join(", ")}.`:"Le rayon couvre les commandes."}</span></p>
      <button class="btn ghost" onClick=${()=>s("new")}>Rendez-vous</button>
      <button class="btn" onClick=${()=>ce(()=>Uv(),h=>h?`${xt(h,"fournée")} ajoutées d’après les commandes.`:"Le planning couvre déjà les commandes.")}>Planifier d’après les commandes</button>
    </div>
    <div class="week" role="table" aria-label="Planning de la semaine">
      <div class="week-row head" role="row"><span></span>${l.map(h=>x`<span key=${h} role="columnheader" class=${h===J()?"now":""}>${Ke(Be(h))}<em>${["dim","lun","mar","mer","jeu","ven","sam"][bn(h)]}.</em></span>`)}</div>
      ${d.map(([h,p])=>x`<div class="week-row" role="row" key=${h}><span role="rowheader">${h}</span>${l.map(g=>x`<div key=${g} role="cell" class=${(g===J()?"now ":"")+(kn(g)?"off ":"")+(r===h+g?"over":"")} data-day=${Ke(Be(g))} onDragOver=${h==="Tambour"?v=>{v.preventDefault(),a(h+g)}:null} onDrop=${h==="Tambour"&&g>=J()?o(g):null}>${p(g)}</div>`)}</div>`)}
    </div>
    ${i&&x`<${Vf} st=${n} item=${i==="new"?null:i} onClose=${()=>s(null)}/>`}`}var zf,$_,Hf=He(()=>{yt();sn();ft();Ka();$t();zt();ii();zf={degustation:"Dégustation",entretien:"Entretien",formation:"Formation",visite:"Visite",installation:"Installation",atelier:"Atelier"},$_=n=>Ee(n,-((bn(n)+6)%7))});function P_({st:n}){let[e,t]=V("huila"),[i,s]=V(null),[r,a]=V(""),l=n.profiles.find(g=>g.coffeeId===e),c=i||{schedule:l.schedule,dropTemp:l.dropTemp},o=hr(c.schedule,c.dropTemp),u=o.fcAt===null?0:o.duration-o.fcAt,f=!!i&&JSON.stringify(i)!==JSON.stringify({schedule:l.schedule,dropTemp:l.dropTemp}),d=(g,v,m)=>s({...c,schedule:c.schedule.map((_,M)=>M===g?v===0?[m,_[1]]:[_[0],m]:_)}),h=r&&n.profiles.find(g=>g.coffeeId===r),p=pe(n,e);return x`
    <div class="toolbar"><div class="seg wrap" role="group" aria-label="Café">${gt(n).map(g=>x`<button key=${g.id} aria-pressed=${e===g.id} onClick=${()=>{t(g.id),s(null)}}>${g.short}</button>`)}</div></div>
    <div class="roast-grid">
      <section class="panel chart-panel">
        <header><h2><span class="with-bean"><${Et} coffee=${p}/>${p.short}, version ${l.version}</span></h2>
          <select class="mini" aria-label="Superposer un autre profil" value=${r} onChange=${g=>a(g.target.value)}><option value="">Superposer un profil…</option>${n.profiles.filter(g=>g.coffeeId!==e).map(g=>x`<option value=${g.coffeeId}>${g.name}</option>`)}</select></header>
        <${Ps} items=${[["Réglage à l’écran","#ff7a2a"],["Air","#d8ab6c"],["Montée °C/min","#7fc4e8"],["Version enregistrée","rgba(246,238,227,.5)"],...h?[[h.name,"#9ac585"]]:[]]}/>
        <${fs} curve=${o.curve} refCurve=${l} extra=${h?[{color:"#9ac585",curve:h.curve}]:[]} marks=${o.fcAt===null?[]:[{s:o.fcAt,label:"1er craquement"},{s:o.duration,label:"Vidage"}]}/>
      </section>
      <section class="panel stack">
        <h2>Paliers de gaz</h2>
        <ul class="steps-gas">${c.schedule.map(([g,v],m)=>x`<li key=${m}><label>À ${Fn(g)}${m>0&&x`<input type="range" min=${c.schedule[m-1][0]+15} max=${(c.schedule[m+1]?.[0]??720)-15} step="15" value=${g} style=${`--p:${(g-c.schedule[m-1][0]-15)/Math.max(1,(c.schedule[m+1]?.[0]??720)-c.schedule[m-1][0]-30)*100}%`} onInput=${_=>d(m,0,+_.target.value)} aria-label=${"Instant du palier "+(m+1)}/>`}</label>
          <label>Gaz ${Math.round(v)} %<input type="range" min="20" max="100" value=${v} style=${`--p:${(v-20)/80*100}%`} onInput=${_=>d(m,1,+_.target.value)} aria-label=${"Gaz du palier "+(m+1)}/></label></li>`)}</ul>
        <label class="field"><span>Vidage à ${c.dropTemp} °C</span><input type="range" min="198" max="226" value=${c.dropTemp} style=${`--p:${(c.dropTemp-198)/28*100}%`} onInput=${g=>s({...c,dropTemp:+g.target.value})}/></label>
        <dl class="facts"><div><dt>Premier craquement</dt><dd>${o.fcAt===null?"jamais atteint":Fn(o.fcAt)}</dd></div><div><dt>Durée</dt><dd>${Fn(o.duration)}</dd></div><div><dt>Développement</dt><dd class=${u&&(u/o.duration<.14||u/o.duration>.3)?"alert":""}>${o.fcAt===null?"—":`${Fn(u)}, soit ${Math.round(u/o.duration*100)} %`}</dd></div><div><dt>Perte estimée</dt><dd>${Yt(Li(c.dropTemp,u))} %</dd></div></dl>
        <div class="row"><button class="btn" disabled=${!f} onClick=${()=>ce(()=>Fv(e,c.schedule,c.dropTemp,o),"Nouvelle version du profil enregistrée.",{undoable:!0})&&s(null)}>Enregistrer la version ${l.version+1}</button>
          ${f&&x`<button class="btn ghost" onClick=${()=>s(null)}>Revenir</button>`}</div>
      </section>
    </div>`}var D_=He(()=>{yt();sn();dd();Rn();ft();$t();zt()});function L_({coffeeId:n,lotId:e,grams:t,profile:i,planId:s}){ot={coffeeId:n,lotId:e,grams:t,profile:i,planId:s,sim:Zp(),curve:[[0,200,232]],gas:i.schedule[0][1],follow:!0,speed:15,marks:[],dropped:!1,carry:0,last:performance.now()},clearInterval(hl),hl=setInterval(EA,100),lr()}function EA(){if(!ot||ot.dropped)return clearInterval(hl);let n=performance.now();for(ot.carry+=Math.min(1,(n-ot.last)/1e3)*ot.speed,ot.last=n;ot.carry>=1&&!ot.dropped;){ot.carry-=1,ot.follow&&(ot.gas=Qp(ot.profile.schedule,ot.sim.s));let e=ot.sim;ot.sim=Kp(e,ot.gas,1);let{sim:t}=ot;t.s%5===0&&ot.curve.push([t.s,+t.tp.toFixed(1),+t.et.toFixed(1)]),e.turn===null&&t.turn&&ot.marks.push({s:t.turn.s,label:"Retournement",key:"turn"}),t.turn&&e.tp<152&&t.tp>=152&&ot.marks.push({s:t.s,label:"Jaunissement",key:"yellow"}),e.fcAt===null&&t.fcAt!==null&&!ot.marks.some(i=>i.key==="fc")&&ot.marks.push({s:t.fcAt,label:"1er craquement",key:"fc"}),t.turn&&(t.tp>=232||t.s>=1080)&&Wf()}lr()}function N_(n){ot&&(ot.follow=!1,ot.gas=n,lr())}function F_(n){ot&&(ot.follow=n,lr())}function U_(n){ot&&(ot.speed=n,lr())}function k_(){!ot||ot.dropped||(ot.sim.fcAt=ot.sim.s,ot.marks=[...ot.marks.filter(n=>n.key!=="fc"),{s:ot.sim.s,label:"1er craquement",key:"fc"}],lr())}function Wf(){if(!ot||ot.dropped)return;let{sim:n}=ot;ot.curve.at(-1)[0]!==n.s&&ot.curve.push([n.s,+n.tp.toFixed(1),+n.et.toFixed(1)]),ot.marks.push({s:n.s,label:"Vidage",key:"drop"}),ot.dropped=!0,clearInterval(hl),lr()}function Xa(){ot=null,clearInterval(hl),lr()}var ot,hl,Gf,lr,qa,fd,O_,qf,pd=He(()=>{Rn();ot=null,hl=0,Gf=new Set,lr=()=>Gf.forEach(n=>n()),qa=()=>ot,fd=n=>(Gf.add(n),()=>Gf.delete(n));O_=n=>n.dropped?"Refroidissement":n.sim.turn?n.sim.fcAt!==null?"Développement":n.sim.tp<152?"Séchage":"Brunissement":"Chargement",qf=n=>{if(!n.sim.turn)return .02;let e=Yp(n.sim.tp);return n.sim.fcAt!==null?Math.max(Ns,e):Math.min(e,Ns-.01)}});function $A({st:n,preset:e}){let t=e||n.planned.slice().sort((m,_)=>m.date.localeCompare(_.date)||m.at-_.at)[0],i=os(n),[s,r]=V(t?.coffeeId||i.find(m=>m.missing>0)?.coffee.id||"huila"),[a,l]=V(t?.id||null),[c,o]=V((t?.charge||1e4)/1e3),u=n.greenLots.filter(m=>m.coffeeId===s&&m.status!=="en route"&&m.gramsLeft>=1e3).sort((m,_)=>m.receivedAt.localeCompare(_.receivedAt)),[f,d]=V(null),h=u.find(m=>m.id===f)||u.find(m=>m.gramsLeft>=c*1e3)||u[0],p=n.profiles.find(m=>m.coffeeId===s),g=i.find(m=>m.coffee.id===s),v=()=>{if(!h)return ks("Plus de café vert pour ce cru. Saisissez une réception.",{error:!0});if(!(c>=1&&c<=12))return ks("Le tambour prend entre 1 et 12 kg.",{error:!0});if(h.gramsLeft<c*1e3)return ks(`Ce lot n’a plus que ${xe(h.gramsLeft)}.`,{error:!0});L_({coffeeId:s,lotId:h.id,grams:Math.round(c*1e3),profile:p,planId:a})};return x`<div class="roast-grid">
    <section class="panel chart-panel">
      <header><h2>Profil ${p.name.replace(", référence","")}</h2><${Ps}/></header>
      <${fs} curve=${[]} refCurve=${p} marks=${[{s:p.fcAt,label:"1er craquement"},{s:p.duration,label:"Vidage"}]}/>
    </section>
    <section class="panel stack setup">
      <h2>Prochaine fournée</h2>
      <${Z} label="Café"><select value=${s} onChange=${m=>{r(m.target.value),l(null),d(null)}}>${gt(n).map(m=>x`<option value=${m.id}>${m.name}</option>`)}</select></${Z}>
      <${Z} label="Lot de café vert"><select value=${h?.id||""} onChange=${m=>d(m.target.value)}>${u.length?u.map(m=>x`<option value=${m.id}>${m.ref}, ${xe(m.gramsLeft)}</option>`):x`<option value="">Aucun sac disponible</option>`}</select></${Z}>
      <${Z} label="Charge en kg"><input type="number" inputmode="decimal" min="1" max="12" step="0.5" value=${c} onInput=${m=>{o(+m.target.value),l(null)}}/></${Z}>
      <dl class="facts">
        <div><dt>Vidage visé</dt><dd>${p.dropTemp} °C à ${Fn(p.duration)}</dd></div>
        <div><dt>Sortie estimée</dt><dd>${xe(Math.round(c*(1-Li(p.dropTemp,p.duration-p.fcAt)/100)*100)*10)}</dd></div>
        <div><dt>Il manque</dt><dd class=${g.missing?"alert":""}>${g.missing?xe(g.missing):"rien"}</dd></div>
      </dl>
      <button class="btn" onClick=${v}>Charger le tambour</button>
    </section>
  </div>`}function IA({st:n,live:e}){let t=pe(n,e.coffeeId),{sim:i,profile:s}=e,r=i.turn?Za(e.curve).at(-1):null,a=s.curve.findIndex(h=>h[0]>=i.s),l=a>=0&&i.turn?i.tp-s.curve[a][1]:null,c=i.fcAt!==null?i.s-i.fcAt:0,o=Li(i.tp,c),u=Math.round(e.grams*(1-o/100)/10)*10,f=()=>ce(()=>dv({coffeeId:e.coffeeId,greenLotId:e.lotId,charge:e.grams,curve:e.curve,duration:i.s,fcAt:i.fcAt,dropTemp:Math.round(i.tp),planId:e.planId}),h=>(Xa(),`Fournée ${h.code} enregistrée : ${xe(h.out)} en rayon.`)),d=async()=>{i.fcAt===null&&!await fn({title:"Vider avant le premier craquement ?",body:"Le café sera sous-développé : herbacé et acide.",ok:"Vider quand même"})||Wf()};return x`<div class="roast-grid">
    <section class="panel chart-panel">
      <header><h2>${t.short}, ${xe(e.grams)}</h2><${Ps}/></header>
      <${fs} curve=${e.curve} refCurve=${s} marks=${e.marks}/>
    </section>
    <section class="panel monitor">
      <div class="big-temp"><output>${Math.round(i.tp)}<small>°C</small></output><span style=${`--c:${Fs(qf(e),1.2)}`}>${O_(e)}</span></div>
      <dl class="gauges">
        <div><dt>Temps</dt><dd>${Fn(i.s)}</dd></div>
        <div><dt>Montée</dt><dd>${r==null?"—":Yt(r)}<small> °C/min</small></dd></div>
        <div><dt>Écart au profil</dt><dd class=${l!=null&&Math.abs(l)>6?"alert":""}>${l==null?"—":(l>0?"+":"")+Yt(l)+" °"}</dd></div>
        <div><dt>Développement</dt><dd>${i.fcAt===null?"—":`${Math.round(c/i.s*100)} %`}</dd></div>
      </dl>
      <div class="witness"><${$s} degree=${qf(e)} count=${26} size=${.11} seed=${3}/><span>Témoin</span></div>
      ${e.dropped?x`<div class="result">
          <dl class="facts">
            <div><dt>Entré</dt><dd>${xe(e.grams)}</dd></div>
            <div><dt>Perte au feu</dt><dd>${Yt(o)} %</dd></div>
            <div><dt>Sorti</dt><dd class="strong">${xe(u)}</dd></div>
          </dl>
          <div class="row actions"><button class="btn" onClick=${f}>Enregistrer le lot</button>
          <button class="btn ghost" onClick=${async()=>{await fn({title:"Jeter cette fournée ?",body:"La courbe est perdue et aucun lot n’est créé.",ok:"Jeter"})&&Xa()}}>Jeter</button></div>
        </div>`:x`
        <div class="gas">
          <label><span>Gaz ${Math.round(e.gas)} %</span><input type="range" min="0" max="100" value=${e.gas} style=${`--p:${e.gas}%`} onInput=${h=>N_(+h.target.value)}/></label>
          <label class="check"><input type="checkbox" checked=${e.follow} onChange=${h=>F_(h.target.checked)}/>Suivre le profil</label>
          <div class="seg" role="group" aria-label="Vitesse de la simulation">${[1,15,60].map(h=>x`<button aria-pressed=${e.speed===h} onClick=${()=>U_(h)}>×${h}</button>`)}</div>
        </div>
        <div class="row actions">
          <button class="btn ghost" onClick=${k_} disabled=${!i.turn||i.tp<180}>Premier craquement</button>
          <button class="btn" onClick=${d} disabled=${i.s<60}>Vider le tambour</button>
        </div>
        <button class="link danger-link" onClick=${async()=>{await fn({title:"Abandonner la fournée ?",body:"Rien ne sera enregistré et le café vert reste compté dans le sac.",ok:"Abandonner"})&&Xa()}}>Abandonner</button>`}
    </section>
  </div>`}function PA({st:n,onPick:e}){let[t,i]=V({date:Mi(),time:"09:00",coffeeId:"marsac",charge:10}),s=n.planned.filter(l=>l.date>=J()).sort((l,c)=>l.date.localeCompare(c.date)||l.at-c.at).slice(0,8),r=l=>{l.preventDefault();let[c,o]=t.time.split(":").map(Number);ce(()=>hv({date:t.date,at:c*60+o,coffeeId:t.coffeeId,charge:t.charge*1e3}),"Fournée ajoutée au planning.")},a=l=>c=>i({...t,[l]:l==="charge"?+c.target.value:c.target.value});return x`<section class="panel">
    <header><h2>Planning du tambour</h2><span class="muted">25 min par fournée</span></header>
    <ul class="plan">${!s.length&&x`<li class="empty">Aucune fournée prévue.</li>`}
      ${s.map(l=>x`<li key=${l.id}><time>${Ke(Ot(l.date))} ${Pt(l.at)}</time><strong>${pe(n,l.coffeeId).short}</strong><span>${xe(l.charge)}</span>
        <button class="btn sm ghost" disabled=${!!qa()} onClick=${()=>e(l)}>Préparer</button>
        <button class="icon-btn" aria-label="Retirer du planning" onClick=${()=>ce(()=>nd(l.id),"Retirée du planning.",{undoable:!0})}>×</button></li>`)}</ul>
    <form class="plan-form" onSubmit=${r}>
      <${Z} label="Jour"><input type="date" value=${t.date} min=${J()} onInput=${a("date")}/></${Z}>
      <${Z} label="Heure"><input type="time" value=${t.time} onInput=${a("time")}/></${Z}>
      <${Z} label="Café"><select value=${t.coffeeId} onChange=${a("coffeeId")}>${gt(n).map(l=>x`<option value=${l.id}>${l.short}</option>`)}</select></${Z}>
      <${Z} label="kg"><input type="number" min="1" max="12" step="0.5" value=${t.charge} onInput=${a("charge")}/></${Z}>
      <button class="btn ghost" type="submit">Planifier</button>
    </form>
  </section>`}function DA({st:n,id:e}){let[t,i]=V(""),[s,r]=V(14),[a,l]=V([]),[c,o]=V(e||null),[u,f]=V({score:"",note:""}),d=n.roasts.filter(b=>!t||b.coffeeId===t),[h,p]=ar(d,[["pick","Comparer"],["code","Lot",b=>b.code],["coffee","Café",b=>pe(n,b.coffeeId).short],["date","Date",b=>b.date+String(b.at).padStart(4,"0")],["by","Par",b=>Vt(b.by)],["charge","Entré",b=>b.charge,"num"],["out","Sorti",b=>b.out,"num"],["loss","Perte",b=>b.loss,"num"],["drop","Vidage",b=>b.dropTemp,"num"],["score","Note",b=>b.cupping?.score||0,"num"]],"date",-1),g=a.map(b=>Ln(n,b)).filter(Boolean),v=b=>l(A=>A.includes(b)?A.filter(S=>S!==b):[...A.slice(-2),b]),m=c&&Ln(n,c),_=n.profiles.find(b=>b.coffeeId===(g[0]?.coffeeId||t||"huila")),M=()=>wn("fournees.csv",[["Lot","Café","Date","Entré (g)","Sorti (g)","Perte %","Vidage °C","Durée s"],...d.map(b=>[b.code,pe(n,b.coffeeId).short,b.date,b.charge,b.out,b.loss,b.dropTemp,b.duration])]);return x`
    ${g.length>0&&x`<section class="panel"><header><h2>Fournées superposées</h2><button class="link" onClick=${()=>l([])}>Vider la comparaison</button></header>
      <${Ps} items=${[...g.map((b,A)=>[`${b.code} ${pe(n,b.coffeeId).short}, ${Tt(b.date)}`,B_[A]]),["Profil de référence","rgba(246,238,227,.5)"]]}/>
      <div class="curve tall"><${fs} curve=${[]} refCurve=${_} extra=${g.map((b,A)=>({color:B_[A],curve:kr(n,b)}))} marks=${[]}/></div></section>`}
    <section class="panel">
      <header><h2>${d.length} fournées</h2><span class="row"><select class="mini" aria-label="Filtrer par café" value=${t} onChange=${b=>i(b.target.value)}><option value="">Tous les cafés</option>${n.coffees.map(b=>x`<option value=${b.id}>${b.short}</option>`)}</select><button class="btn sm ghost" onClick=${M}>CSV</button></span></header>
      <div class="scroll"><table class="tbl rows"><thead>${p}</thead><tbody>${h.slice(0,s).map(b=>x`<tr key=${b.id}>
        <td><input type="checkbox" class="pick" aria-label=${"Comparer "+b.code} checked=${a.includes(b.id)} onChange=${()=>v(b.id)}/></td>
        <td><button class="link" onClick=${()=>{o(b.id),f({score:b.cupping?.score??"",note:b.cupping?.note??""})}}>${b.code}</button></td><td><span class="with-bean"><${Et} coffee=${pe(n,b.coffeeId)} size=${14}/>${pe(n,b.coffeeId).short}</span></td><td>${Tt(b.date)}</td><td>${Vt(b.by)}</td><td class="num">${xe(b.charge)}</td><td class="num">${xe(b.out)}</td><td class="num">${Yt(b.loss)} %</td><td class="num">${b.dropTemp} °C</td><td class="num">${b.cupping?Yt(b.cupping.score):"—"}</td></tr>`)}</tbody></table></div>
      ${d.length>s&&x`<button class="link more" onClick=${()=>r(s+30)}>Voir 30 de plus</button>`}
    </section>
    ${m&&x`<${ct} title=${`Fournée ${m.code}, ${pe(n,m.coffeeId).short}`} onClose=${()=>o(null)} wide>
      <div class="stack"><p class="muted">${Ke(qe(m.date))} à ${Pt(m.at)}, par ${Vt(m.by)}. ${xe(m.charge)} entrés, ${xe(m.out)} sortis, ${Yt(m.loss)} % de perte, vidage à ${m.dropTemp} °C. Sac ${nr(n,m.greenLotId).ref}.</p>
      <${Ps}/><div class="curve"><${fs} curve=${kr(n,m)} refCurve=${n.profiles.find(b=>b.coffeeId===m.coffeeId)} marks=${ud(m)}/></div>
      <form class="inline-form" onSubmit=${b=>{b.preventDefault(),ce(()=>Lv(m.id,u.score===""?NaN:+u.score,u.note),"Dégustation notée.")}}>
        <label>Note sur 10<input type="number" min="0" max="10" step="0.1" value=${u.score} onInput=${b=>f({...u,score:b.target.value})}/></label>
        <label class="grow">Remarque<input value=${u.note} onInput=${b=>f({...u,note:b.target.value})}/></label><button class="btn sm" type="submit">Noter</button></form></div>
    </${ct}>`}`}function z_({route:n}){let e=st(),t=CA(),[i,s]=V(null),r=["profils","fournees"].includes(n[1])?n[1]:"";return x`
    <${rl} value=${r} label="Torréfaction" onChange=${a=>rt("#/gestion/torrefaction"+(a?"/"+a:""))} tabs=${[["",t?"Conduite en cours":"Conduite"],["profils","Profils"],["fournees","Fournées passées"]]}/>
    ${r==="profils"?x`<${P_} st=${e}/>`:r==="fournees"?x`<${DA} st=${e} id=${n[2]}/>`:x`
      ${t?x`<${IA} st=${e} live=${t}/>`:x`<${$A} key=${i?.id||"new"} st=${e} preset=${i}/>`}
      <${PA} st=${e} onPick=${a=>{s(a),scrollTo({top:0,behavior:"smooth"})}}/>`}`}var CA,B_,V_=He(()=>{yt();sn();dd();D_();pd();$t();zt();zt();Rn();ft();CA=()=>{let[,n]=V(0);return vt(()=>fd(()=>n(e=>e+1)),[]),qa()};B_=["#7fc4e8","#9ac585","#e88fb0"]});function H_(){let n=st(),e=n.orders.filter(d=>d.status==="a_preparer"||d.status==="prete").sort((d,h)=>d.deliveryDate.localeCompare(h.deliveryDate)||d.number.localeCompare(h.number)),t=[...new Set(e.map(d=>d.deliveryDate))],[i,s]=V(null),[r,a]=V(null),l=t.includes(i)?i:t[0],c=e.filter(d=>d.deliveryDate===l),o=c.filter(d=>d.status==="a_preparer"),u=new Map;o.forEach(d=>d.lines.forEach(h=>{let p=`${h.coffeeId}|${h.format}|${h.grind}`,g=u.get(p)||{...h,qty:0};g.qty+=h.qty,u.set(p,g)}));let f=new Map;return o.forEach(d=>d.lines.forEach(h=>f.set(h.coffeeId,(f.get(h.coffeeId)||0)+h.format*h.qty))),l?x`
    <div class="toolbar"><div class="seg wrap" role="group" aria-label="Date de départ">${t.map(d=>x`<button key=${d} aria-pressed=${d===l} onClick=${()=>s(d)}>${Ke(qe(d))} · ${e.filter(h=>h.deliveryDate===d).length}</button>`)}</div>
      <button class="btn ghost" onClick=${()=>a({kind:"etiquettes",ids:c.map(d=>d.id)})}>Étiquettes (${c.reduce((d,h)=>d+h.lines.reduce((p,g)=>p+g.qty,0),0)})</button></div>
    <div class="cols prep-cols">
      <section class="panel">
        <header><h2>À peser</h2><span class="muted">${o.length?`pour ${xt(o.length,"commande")}`:"tout est prêt"}</span></header>
        <ul class="scoop">${[...f].map(([d,h])=>{let p=pe(n,d),g=Dr(n,d);return x`<li key=${d}><${Et} coffee=${p} size=${30}/><div><strong>${p.short}</strong><span class=${g<h?"late":""}>${xe(g)} en rayon${g<h?", il en manque":""}</span></div><output>${xe(h)}</output></li>`})}</ul>
        ${u.size>0&&x`<table class="tbl"><thead><tr><th>Café</th><th>Sac</th><th>Mouture</th><th class="num">Nombre</th></tr></thead><tbody>${[...u.values()].sort((d,h)=>d.coffeeId.localeCompare(h.coffeeId)).map(d=>x`<tr key=${d.coffeeId+d.format+d.grind}><td>${pe(n,d.coffeeId).short}</td><td>${xe(d.format)}</td><td>${d.grind}</td><td class="num">× ${d.qty}</td></tr>`)}</tbody></table>`}
        <p class="note"><a href="#/gestion/torrefaction">Torréfier ce qui manque</a></p>
      </section>
      <section class="panel">
        <header><h2>Commandes du ${qe(l).replace(/^\S+ /,"")}</h2>${o.length>1&&x`<button class="btn sm" onClick=${()=>ce(()=>il(o.map(d=>d.id)),d=>d.ko?`${d.ok} prêtes, ${d.ko} sans stock suffisant.`:`${xt(d.ok,"commande")} prêtes.`)}>Tout marquer prêt</button>`}</header>
        <ul class="packs">${c.map(d=>{let h=$e(n,d.clientId),p=d.lines.filter((v,m)=>d.packed?.[m]).length,g=d.status==="prete";return x`<li key=${d.id} class=${g?"ready":""}>
          <header><div><a href=${"#/gestion/clients/"+h.id}><strong>${h.name}</strong></a><span>${d.number} · ${zu(d.mode)}</span></div><${on} s=${d.status}/></header>
          <ul>${d.lines.map((v,m)=>x`<li key=${m}><label><input type="checkbox" disabled=${g} checked=${g||!!d.packed?.[m]} onChange=${_=>ce(()=>kv(d.id,m,_.target.checked))}/><span>${v.qty} × ${Ur(n,v)}</span></label></li>`)}</ul>
          <div class="row">${g?x`<button class="btn sm ghost" onClick=${()=>ce(()=>sr(d.id,"a_preparer"),`${d.number} remise à préparer.`,{undoable:!0})}>Rouvrir</button>`:x`<button class=${"btn sm"+(p===d.lines.length?"":" ghost")} onClick=${()=>ce(()=>sr(d.id,"prete"),`${d.number} prête.`,{undoable:!0})}>Prête${p&&p<d.lines.length?` (${p}/${d.lines.length})`:""}</button>`}
            <button class="link" onClick=${()=>a({kind:"bon",id:d.id})}>Bon de livraison</button></div></li>`})}</ul>
      </section>
    </div>
    ${r&&x`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`}`:x`<p class="empty">Rien à préparer : toutes les commandes sont parties.</p>`}var G_=He(()=>{yt();sn();Ii();ft();$t();zt()});function Xf({st:n,order:e,clientId:t,onClose:i}){let[s,r]=V(()=>e?{clientId:e.clientId,mode:e.mode,deliveryDate:e.deliveryDate,lines:e.lines.map(c=>({...c}))}:{clientId:t||"",mode:"velo",deliveryDate:ci(),lines:[{coffeeId:"marsac",format:1e3,qty:1,grind:"En grains"}]}),a=(c,o,u)=>r({...s,lines:s.lines.map((f,d)=>d===c?{...f,[o]:u}:f)}),l=c=>{c.preventDefault(),ce(()=>td(e?.id,s),e?"Commande modifiée.":"Commande créée.")&&i()};return x`<${ct} title=${e?`Modifier ${e.number}`:"Nouvelle commande"} onClose=${i} wide>
    <form onSubmit=${l} novalidate>
      <${Z} label="Client"><select value=${s.clientId} onChange=${c=>r({...s,clientId:c.target.value})}><option value="">Choisir…</option>${[...n.clients].sort((c,o)=>c.name.localeCompare(o.name)).map(c=>x`<option value=${c.id}>${c.name}${c.type==="pro"?" (pro)":""}</option>`)}</select></${Z}>
      <div class="two"><${Z} label="Réception"><select value=${s.mode} onChange=${c=>r({...s,mode:c.target.value})}>${Object.entries(xi).map(([c,o])=>x`<option value=${c}>${o}</option>`)}</select></${Z}>
      <${Z} label="Date"><input type="date" min=${J()} value=${s.deliveryDate} onInput=${c=>r({...s,deliveryDate:c.target.value})}/></${Z}></div>
      <div class="lines">${s.lines.map((c,o)=>x`<div class="line" key=${o}>
        <select aria-label="Café" value=${c.coffeeId} onChange=${u=>a(o,"coffeeId",u.target.value)}>${gt(n).map(u=>x`<option value=${u.id}>${u.short}</option>`)}</select>
        <select aria-label="Format" value=${c.format} onChange=${u=>a(o,"format",+u.target.value)}>${Vi.map(u=>x`<option value=${u}>${xe(u)}</option>`)}</select>
        <select aria-label="Mouture" value=${c.grind} onChange=${u=>a(o,"grind",u.target.value)}>${Hi.map(u=>x`<option value=${u}>${u}</option>`)}</select>
        <input aria-label="Quantité" type="number" min="1" max="50" value=${c.qty} onInput=${u=>a(o,"qty",+u.target.value)}/>
        <button type="button" class="icon-btn" aria-label="Retirer la ligne" onClick=${()=>r({...s,lines:s.lines.filter((u,f)=>f!==o)})}>×</button>
      </div>`)}</div>
      <button type="button" class="link" onClick=${()=>r({...s,lines:[...s.lines,{coffeeId:"huila",format:1e3,qty:1,grind:"En grains"}]})}>Ajouter un café</button>
      <div class="row end"><button type="button" class="btn ghost" onClick=${i}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  </${ct}>`}function NA({st:n,order:e,onClose:t,onEdit:i}){let s=$e(n,e.clientId),[r,a]=V(null),l=n.invoices.find(u=>u.id===e.invoiceId),c=X_(e);if(r)return x`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`;let o=async()=>{await fn({title:`Annuler ${e.number} ?`,body:"Le café réservé retourne en rayon et la facture est annulée.",ok:"Annuler la commande"})&&ce(()=>sr(e.id,"annulee"),"Commande annulée.",{undoable:!0})};return x`<${ct} title=${`${e.number}, ${s.name}`} onClose=${t}>
    <p><${on} s=${e.status}/> <span class="muted">${xi[e.mode]}, ${Ot(e.deliveryDate)}</span></p>
    <table class="tbl"><tbody>${e.lines.map(u=>x`<tr><td>${u.qty} × ${Ur(n,u)}</td><td class="num">${ie(u.unit*u.qty)}</td></tr>`)}
      ${e.shipping>0&&x`<tr><td>Port</td><td class="num">${ie(e.shipping)}</td></tr>`}
      <tr><td><strong>Total TTC</strong></td><td class="num"><strong>${ie(q_(n,e))}</strong></td></tr></tbody></table>
    <p class="muted">${s.address?`${s.address}, ${s.zip} ${s.city}`:"Pas d’adresse"}<br/>${s.phone} ${s.email}</p>
    ${e.allocations.length>0&&x`<p class="muted">Pris sur ${e.allocations.map(u=>{let f=Ln(n,bi(n,u.batchId)?.roastId);return`${f?f.code:"réserve"} (${xe(u.grams)})`}).join(", ")}.</p>`}
    ${e.note&&x`<p class="quoted">${e.note}</p>`}
    <div class="row">
      ${c&&x`<button class="btn" onClick=${()=>md(e,c[0])}>${c[1]}</button>`}
      ${e.status==="prete"&&x`<button class="btn ghost" onClick=${()=>md(e,"a_preparer")}>Remettre à préparer</button>`}
      ${l&&x`<button class="btn ghost" onClick=${()=>a({kind:"facture",id:l.id})}>Facture</button>`}
      <button class="btn ghost" onClick=${()=>a({kind:"bon",id:e.id})}>Bon de livraison</button>
      ${e.status==="a_preparer"&&!e.invoiceId&&x`<button class="btn ghost" onClick=${()=>i(e)}>Modifier</button>`}
      <button class="btn ghost" onClick=${()=>rt("#/gestion/clients/"+s.id)}>Fiche client</button>
      ${(e.status==="a_preparer"||e.status==="prete")&&x`<button class="link danger-link" onClick=${o}>Annuler la commande</button>`}
    </div>
  </${ct}>`}function j_({route:n}){let e=st(),[t,i]=V(W_),[s,r]=V(""),[a,l]=V(""),[c,o]=V(""),[u,f]=V(30),[d,h]=V(30),[p,g]=V([]),[v,m]=V(null),[_,M]=V(null),b=F=>{W_=F,i(F)},A=Ee(J(),-u),S=nn(s),y=F=>(!a||F.channel===a)&&(!S||nn(`${F.number} ${$e(e,F.clientId).name} ${F.lines.map(Y=>Ur(e,Y)).join(" ")}`).includes(S)),T=e.orders.filter(y),U=T.filter(F=>F.status==="a_preparer"),R=T.filter(F=>(!c||F.status===c)&&(S||!u||F.deliveryDate>=A)),[N,I]=ar(R,[["pick","Choisir"],["number","Numéro",F=>F.number],["client","Client",F=>$e(e,F.clientId).name],["what","Contenu"],["date","Livraison",F=>F.deliveryDate+F.number],["status","Statut",F=>yi[F.status]],["total","TTC",F=>$i(e,F),"num"]],"date",-1),E=F=>Y=>{Y.preventDefault(),M(null);let fe=Ci(e,Y.dataTransfer.getData("text/plain"));fe&&fe.status!==F&&md(fe,F)},L=F=>{let Y=$e(e,F.clientId),fe=X_(F);return x`<li key=${F.id} draggable=${F.status!=="livree"} onDragStart=${me=>{me.dataTransfer.setData("text/plain",F.id),me.dataTransfer.effectAllowed="move"}}>
    <button class="card-open" onClick=${()=>rt("#/gestion/commandes/"+F.id)}><strong>${Y.name}</strong><span>${F.lines.map(me=>`${me.qty} × ${pe(e,me.coffeeId).short} ${xe(me.format)}`).join(", ")}</span>
    <span class="meta">${F.number}<em>${F.status==="livree"?Tt(F.deliveryDate):Ke(Ot(F.deliveryDate))}</em></span></button>
    ${fe&&x`<button class="btn sm ghost" onClick=${()=>md(F,fe[0])}>${fe[1]}</button>`}
  </li>`},B=n[1]&&Ci(e,n[1]),X=()=>rt("#/gestion/commandes"),z=p.filter(F=>Ci(e,F)),Q=()=>wn("commandes.csv",[["Numéro","Client","Commandée","Livraison","Origine","Statut","Poids (g)","TTC"],...(z.length?z.map(F=>Ci(e,F)):N).map(F=>[F.number,$e(e,F.clientId).name,F.date,F.deliveryDate,el[F.channel],yi[F.status],Tn(F.lines),Zt($i(e,F))])]);return x`
    <div class="toolbar">
      <input type="search" placeholder="Client, numéro ou café" aria-label="Chercher une commande" value=${s} onInput=${F=>r(F.target.value)}/>
      <select aria-label="Origine" value=${a} onChange=${F=>l(F.target.value)}><option value="">Toutes origines</option>${Object.entries(el).map(([F,Y])=>x`<option value=${F}>${Y}</option>`)}</select>
      ${t==="list"&&x`<select aria-label="Statut" value=${c} onChange=${F=>o(F.target.value)}><option value="">Tous statuts</option>${Object.entries(yi).map(([F,Y])=>x`<option value=${F}>${Y}</option>`)}</select>
        <select aria-label="Période" value=${String(u)} onChange=${F=>f(+F.target.value)}><option value="30">30 jours</option><option value="90">3 mois</option><option value="365">12 mois</option><option value="0">Depuis toujours</option></select>`}
      <div class="seg" role="group" aria-label="Affichage"><button aria-pressed=${t==="board"} onClick=${()=>b("board")}>Tableau</button><button aria-pressed=${t==="list"} onClick=${()=>b("list")}>Liste</button></div>
      <button class="btn" onClick=${()=>m({})}>Nouvelle commande</button>
    </div>
    ${t==="board"?x`<div class="board">${Vu.map(F=>{let Y=T.filter(me=>me.status===F).sort((me,Le)=>me.deliveryDate.localeCompare(Le.deliveryDate)||me.number.localeCompare(Le.number)),fe=Y.length;return F==="livree"&&(Y=Y.slice(-7).reverse()),x`<section key=${F} class=${_===F?"over":""} onDragOver=${me=>{me.preventDefault(),M(F)}} onDragLeave=${me=>!me.currentTarget.contains(me.relatedTarget)&&M(null)} onDrop=${E(F)}>
        <header><h2>${yi[F]}</h2><span>${fe}</span></header>
        ${F==="a_preparer"&&U.length>1&&x`<button class="btn sm ghost wide" onClick=${()=>ce(()=>il(U.map(me=>me.id)),me=>me.ko?`${me.ok} prêtes, ${me.ko} sans stock suffisant.`:`${xt(me.ok,"commande")} prêtes.`)}>Tout préparer</button>`}
        <ul>${Y.map(L)}${!Y.length&&x`<li class="empty">Rien ici.</li>`}</ul>
        ${fe>Y.length&&x`<button class="link more" onClick=${()=>{o(F),b("list")}}>Voir les ${fe} livrées</button>`}
      </section>`})}</div>`:x`<section class="panel">
      <header><h2>${N.length} commandes · ${ie(N.filter(F=>F.status!=="annulee").reduce((F,Y)=>F+$i(e,Y),0))}</h2><span class="row">
        ${z.length>0&&x`<button class="btn sm" onClick=${()=>{ce(()=>il(z),F=>`${F.ok} prêtes${F.ko?`, ${F.ko} impossibles`:""}.`),g([])}}>Marquer ${z.length} prêtes</button><button class="link" onClick=${()=>g([])}>Désélectionner</button>`}
        <button class="btn sm ghost" onClick=${Q}>CSV</button></span></header>
      <div class="scroll"><table class="tbl rows"><thead>${I}</thead>
      <tbody>${N.slice(0,d).map(F=>x`<tr key=${F.id}><td><input type="checkbox" class="pick" aria-label=${"Choisir "+F.number} checked=${z.includes(F.id)} onChange=${Y=>g(Y.target.checked?[...z,F.id]:z.filter(fe=>fe!==F.id))}/></td><td><a href=${"#/gestion/commandes/"+F.id}>${F.number}</a></td><td>${$e(e,F.clientId).name}</td><td><span class="with-bean"><${Et} coffee=${pe(e,F.lines[0].coffeeId)} size=${14}/>${F.lines.map(Y=>`${Y.qty} × ${pe(e,Y.coffeeId).short}`).join(", ")}</span></td><td>${Tt(F.deliveryDate)}</td><td><${on} s=${F.status}/></td><td class="num">${ie(q_(e,F))}</td></tr>`)}</tbody></table>
      ${!N.length&&x`<p class="empty">Aucune commande ne correspond.</p>`}</div>
      ${N.length>d&&x`<button class="link more" onClick=${()=>h(d+50)}>Voir plus (${N.length-d})</button>`}</section>`}
    ${B&&!v&&x`<${NA} st=${e} order=${B} onClose=${X} onEdit=${F=>m({order:F})}/>`}
    ${v&&x`<${Xf} st=${e} order=${v.order} onClose=${()=>m(null)}/>`}`}var q_,LA,X_,md,W_,jf=He(()=>{yt();sn();Ii();ft();$t();zt();q_=(n,e)=>$i(n,e),LA={a_preparer:["prete","Préparer"],prete:["en_livraison","Expédier"],en_livraison:["livree","Livrée"]},X_=n=>n.status==="prete"&&n.mode==="retrait"?["livree","Retirée"]:LA[n.status],md=(n,e)=>ce(()=>sr(n.id,e),`${n.number} : ${yi[e].toLowerCase()}.`,{undoable:!0});W_="board"});function FA({st:n,sub:e,onClose:t}){let[i,s]=V({coffeeId:e.coffeeId,format:e.format,grind:e.grind,every:e.every,mode:e.mode,nextDate:e.nextDate}),r=(c,o)=>u=>s({...i,[c]:o?+u.target.value:u.target.value}),a=c=>{c.preventDefault(),ce(()=>{if(i.nextDate<J())throw new Error("La prochaine date est passée.");Zu(e.id,{...i,nextDate:An(i.nextDate)})},"Abonnement modifié.")&&t()},l=(c,o,u,f)=>x`<${Z} label=${c}><select value=${i[o]} onChange=${r(o,f)}>${u.map(([d,h])=>x`<option value=${d}>${h}</option>`)}</select></${Z}>`;return x`<${ct} title=${"Abonnement de "+$e(n,e.clientId).name} onClose=${t}>
    <form onSubmit=${a}>
      ${l("Café","coffeeId",gt(n).map(c=>[c.id,c.name]))}
      <div class="two">${l("Poids","format",Vi.map(c=>[c,xe(c)]),!0)}${l("Mouture","grind",Hi.map(c=>[c,c]))}</div>
      <div class="two">${l("Rythme","every",Pr.map(c=>[c,xt(c,"semaine")]),!0)}${l("Réception","mode",Object.entries(xi))}</div>
      <${Z} label="Prochaine livraison" hint="Ramenée au jour de tournée suivant."><input type="date" min=${J()} value=${i.nextDate} onInput=${r("nextDate")}/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  </${ct}>`}function Y_(){let n=st(),[e,t]=V(null),[i,s]=V(""),[r,a]=V(!1),l=Ee(J(),28),c={};n.subscriptions.filter(p=>!p.paused).forEach(p=>ls(p,6).filter(g=>g<=l).forEach(g=>(c[g]||=[]).push(p)));let o=nl(n),u=n.subscriptions.filter(p=>!p.paused),f=Math.round(u.reduce((p,g)=>p+ei(n,g).total*52/12/g.every,0)),d=n.subscriptions.filter(p=>nn($e(n,p.clientId).name).includes(nn(i))).sort((p,g)=>p.nextDate.localeCompare(g.nextDate)),h=e&&n.subscriptions.find(p=>p.id===e);return x`
    <div class="toolbar">
      <p class="grow"><strong>${xt(u.length,"abonnement")}</strong> <span class="muted">actifs, environ ${ie(f)} TTC par mois</span></p>
      <button class="btn ghost" onClick=${()=>wn("abonnes.csv",[["Client","Café","Poids (g)","Mouture","Toutes les n semaines","Prochaine","Par envoi"],...n.subscriptions.map(p=>[$e(n,p.clientId).name,pe(n,p.coffeeId).short,p.format,p.grind,p.every,p.nextDate,Zt(ei(n,p).total)])])}>CSV</button>
      <button class="btn" disabled=${!o.length} onClick=${()=>ce(()=>Qu(),p=>`${xt(p,"colis","colis")} créés dans les commandes.`)}>${o.length?`Préparer ${xt(o.length,"expédition")}`:"Expéditions à jour"}</button>
    </div>
    <div class="cols">
      <section class="panel">
        <header><h2>Quatre prochaines semaines</h2></header>
        <ul class="agenda">${Object.keys(c).sort().slice(0,r?void 0:5).map(p=>{let g=c[p].reduce((v,m)=>v+m.format,0);return x`<li key=${p}>
          <div class="day"><strong>${Ke(Tt(p))}</strong><span>${xe(g)}</span></div>
          <ul>${c[p].map(v=>x`<li key=${v.id}><button onClick=${()=>t(v.id)}><span>${$e(n,v.clientId).name}</span><em><${Et} coffee=${pe(n,Bn(n,v,p))} size=${13}/>${pe(n,Bn(n,v,p)).short}, ${xe(v.format)}</em></button></li>`)}</ul>
        </li>`})}</ul>
        ${Object.keys(c).length>5&&x`<button class="link more" onClick=${()=>a(!r)}>${r?"Réduire":`Voir les ${Object.keys(c).length} dates`}</button>`}
      </section>
      <section class="panel">
        <header><h2>Abonnés</h2><input type="search" class="mini" placeholder="Nom" aria-label="Chercher un abonné" value=${i} onInput=${p=>s(p.target.value)}/></header>
        <ul class="subs">${d.map(p=>{let g=$e(n,p.clientId);return x`<li key=${p.id} class=${p.paused?"paused":""}>
          <div><button class="link" onClick=${()=>rt("#/gestion/clients/"+g.id)}>${g.name}</button><span>${p.plan==="rotation"?"Rotation":p.plan==="surprise"?"Au choix de Nadia":pe(n,p.coffeeId).short}, ${xe(p.format)}, ${p.grind.toLowerCase()}, ${p.every===1?"chaque semaine":`toutes les ${p.every} semaines`}</span>
          <span>${p.paused?"En pause":`Prochaine : ${Tt(p.nextDate)}`}, ${ie(ei(n,p).total)}</span></div>
          <div class="row"><button class="btn sm ghost" onClick=${()=>t(p.id)}>Modifier</button>
          <button class="btn sm ghost" onClick=${()=>ce(()=>Br(p.id,!p.paused),p.paused?"Abonnement repris.":"Abonnement en pause.",{undoable:!0})}>${p.paused?"Reprendre":"Pause"}</button>
          <button class="icon-btn" aria-label=${"Supprimer l’abonnement de "+g.name} onClick=${async()=>{await fn({title:"Supprimer cet abonnement ?",body:`${g.name} ne recevra plus de colis.`})&&ce(()=>Ku(p.id),"Abonnement supprimé.",{undoable:!0})}}>×</button></div>
        </li>`})}</ul>
        ${!d.length&&x`<p class="empty">Aucun abonné à ce nom.</p>`}
      </section>
    </div>
    ${h&&x`<${FA} st=${n} sub=${h} onClose=${()=>t(null)}/>`}
    <section class="panel"><header><h2>Ceux qui sont partis</h2><span class="muted">${n.ended.length} en quatorze mois</span></header>
      <div class="scroll"><table class="tbl"><thead><tr><th>Client</th><th>Abonné</th><th>Café</th><th>Raison</th></tr></thead><tbody>${[...n.ended].sort((p,g)=>g.until.localeCompare(p.until)).map(p=>x`<tr key=${p.clientId+p.until}><td><a href=${"#/gestion/clients/"+p.clientId}>${$e(n,p.clientId).name}</a></td><td>du ${Tt(p.since)} au ${Tt(p.until)}</td><td>${pe(n,p.coffeeId).short}, ${xe(p.format)}</td><td>${p.reason}</td></tr>`)}</tbody></table></div></section>`}var J_=He(()=>{yt();sn();ft();$t();zt()});function kA({st:n,tour:e}){let t=e?e.stops.map(r=>n.orders.find(a=>a.id===r)).map(r=>({o:r,p:UA($e(n,r.clientId))})):[],i=[Yf,...t.map(r=>r.p),Yf],s=i.slice(1).reduce((r,a,l)=>r+Math.hypot(a[0]-i[l][0],a[1]-i[l][1]),0)*.033*1.3;return x`<figure class="map">
    <svg viewBox="30 15 320 265" role="img" aria-label=${e?`Plan de la tournée, ${e.stops.length} arrêts`:"Plan de Paris"}>
      <path class="city" d="M105 45 L175 25 L268 30 L318 62 L332 128 L345 190 L312 215 L282 214 L250 262 L190 258 L150 270 L100 240 L62 212 L40 170 L46 128 L84 100 Z"/>
      <path class="seine" d="M338 214 C300 200 268 190 244 172 S206 146 180 144 S134 128 112 138 S78 166 76 190 S62 218 40 224"/>
      ${t.length>0&&x`<polyline class="route" points=${i.map(r=>r.join(",")).join(" ")}/>`}
      <g transform=${`translate(${Yf})`}><circle r="8" class="home"/><text y="3.5">M</text></g>
      ${t.map(({o:r,p:a},l)=>x`<g key=${r.id} transform=${`translate(${a})`}><circle r="8" class=${"stop "+r.status}/><text y="3.5">${l+1}</text></g>`)}
    </svg>
    <figcaption>${e?`Environ ${s.toFixed(1).replace(".",",")} km depuis la brûlerie (M)`:"Plan schématique"}</figcaption>
  </figure>`}function K_({route:n}){let e=st(),t=[...e.tours].sort((A,S)=>A.date.localeCompare(S.date)),i=t.filter(A=>A.status!=="terminee"),s=t.filter(A=>A.status==="terminee").reverse(),[r,a]=V(n[1]||null),[l,c]=V(null),[o,u]=V(!1),f=t.find(A=>A.id===r)||i[0]||t.at(-1),[d,h]=V(()=>{let A=An();for(;e.tours.some(S=>S.date===A);)A=An(OA(A));return A}),[p,g]=V(null),v=e.orders.filter(A=>A.mode==="velo"&&!A.tourId&&!["livree","annulee"].includes(A.status)),m=f&&f.status==="prevue",_=A=>S=>{S.dataTransfer.setData("text/plain",A),S.dataTransfer.effectAllowed="move"},M=A=>S=>{S.preventDefault(),S.stopPropagation(),g(null);let y=S.dataTransfer.getData("text/plain");y&&m&&ce(()=>Va(y,f.id,A),"Tournée mise à jour.",{undoable:!0})},b=A=>S=>{S.preventDefault(),S.stopPropagation(),g(A)};return x`
    <div class="tour-tabs">${[...t.filter(A=>A.status==="terminee").slice(-2),...i,...f?.status==="terminee"&&!s.slice(0,2).includes(f)?[f]:[]].sort((A,S)=>A.date.localeCompare(S.date)).map(A=>x`<button key=${A.id} aria-pressed=${f?.id===A.id} onClick=${()=>a(A.id)}><strong>${Ke(Tt(A.date))}</strong><span>${xt(A.stops.length,"arrêt")}, ${{prevue:"prévue",en_cours:"en route",terminee:"terminée"}[A.status]}</span></button>`)}
      <form class="new-tour" onSubmit=${A=>{A.preventDefault();let S=ce(()=>fv(d,"yanis"),"Tournée créée.");S&&a(S)}}>
        <input type="date" aria-label="Jour de la nouvelle tournée" min=${J()} value=${d} onInput=${A=>h(A.target.value)}/><button class="btn ghost" type="submit">Nouvelle tournée</button></form>
    </div>
    ${f?x`<div class="cols wide-left">
      <section class="panel" onDragOver=${b("end")} onDrop=${M(void 0)}>
        <header><h2>${Ke(qe(f.date))}</h2><span class="muted">${Vt(f.driver)} en vélo cargo, départ ${Pt(f.start)}</span></header>
        <ol class="stops">${f.stops.map((A,S)=>{let y=e.orders.find(U=>U.id===A),T=$e(e,y.clientId);return x`
          <li key=${A} class=${p===S?"over":""} draggable=${m} onDragStart=${_(A)} onDragOver=${b(S)} onDrop=${M(S)}>
            <span class="rank">${S+1}</span><time>${Pt(f.start+S*30)}</time>
            <div><strong>${T.name}</strong><span>${T.address}, ${T.zip}</span><span><button class="link" onClick=${()=>c({kind:"bon",id:y.id})}>${y.number}</button>, ${xe(Tn(y.lines))}${T.pro?.hours?" · "+T.pro.hours:T.prefs?.note?" · "+T.prefs.note:""}</span></div>
            <div class="row">
              <${on} s=${y.status}/>
              ${m&&x`<button class="icon-btn" aria-label=${"Monter "+T.name} disabled=${S===0} onClick=${()=>ce(()=>Va(A,f.id,S-1))}>↑</button>
                <button class="icon-btn" aria-label=${"Descendre "+T.name} disabled=${S===f.stops.length-1} onClick=${()=>ce(()=>Va(A,f.id,S+1))}>↓</button>
                <button class="icon-btn" aria-label=${"Retirer "+T.name+" de la tournée"} onClick=${()=>ce(()=>Va(A,null),"Arrêt retiré.",{undoable:!0})}>×</button>`}
              ${m&&y.status==="a_preparer"&&x`<button class="btn sm ghost" onClick=${()=>ce(()=>sr(A,"prete"),`${y.number} prête.`,{undoable:!0})}>Préparer</button>`}
              ${f.status==="en_cours"&&y.status==="en_livraison"&&x`<button class="btn sm" onClick=${()=>ce(()=>gv(f.id,A),`${T.name} : livré.`)}>Livré</button>`}
            </div>
          </li>`})}
          ${!f.stops.length&&x`<li class="empty">Glissez ici les commandes à livrer, ou ajoutez-les ci-dessous.</li>`}
        </ol>
        <div class="row">
          ${f.status==="prevue"&&x`<button class="btn" disabled=${!f.stops.length} onClick=${()=>ce(()=>mv(f.id),"Bonne route. Les clients voient leur commande en livraison.")}>Partir en tournée</button>
          <button class="link danger-link" onClick=${async()=>{await fn({title:"Supprimer la tournée ?",body:"Ses commandes redeviennent à planifier."})&&ce(()=>pv(f.id),"Tournée supprimée.",{undoable:!0})}}>Supprimer</button>`}
        </div>
        ${m&&x`<h3 class="sub-h">À planifier</h3>
          <ul class="loose">${v.map(A=>{let S=$e(e,A.clientId);return x`<li key=${A.id} draggable="true" onDragStart=${_(A.id)}><div><strong>${S.name}</strong><span>${A.number}, ${Ot(A.deliveryDate)}, ${S.zip}</span></div><button class="btn sm ghost" onClick=${()=>ce(()=>Va(A.id,f.id),`${S.name} ajouté à la tournée.`,{undoable:!0})}>Ajouter</button></li>`})}
          ${!v.length&&x`<li class="empty">Tout est planifié.</li>`}</ul>`}
      </section>
      <section class="panel map-panel"><${kA} st=${e} tour=${f}/></section>
    </div>`:x`<p class="empty">Aucune tournée. Créez-en une.</p>`}
    <section class="panel"><header><h2>Tournées faites</h2><span class="muted">${s.length} sur les dix dernières semaines</span></header>
      <div class="scroll"><table class="tbl rows"><thead><tr><th>Jour</th><th>Par</th><th class="num">Arrêts</th><th class="num">Poids</th><th class="num">Distance</th></tr></thead><tbody>${s.slice(0,o?void 0:8).map(A=>x`<tr key=${A.id}><td><button class="link" onClick=${()=>{a(A.id),scrollTo({top:0})}}>${Ke(Tt(A.date))}</button></td><td>${Vt(A.driver)}</td><td class="num">${A.stops.length}</td><td class="num">${xe(A.stops.reduce((S,y)=>S+Tn(Ci(e,y).lines),0))}</td><td class="num">${String(A.km||"").replace(".",",")} km</td></tr>`)}</tbody></table></div>
      ${s.length>8&&x`<button class="link more" onClick=${()=>u(!o)}>${o?"Réduire":`Voir les ${s.length} tournées`}</button>`}</section>
    ${l&&x`<${un} st=${e} doc=${l} onClose=${()=>c(null)}/>`}`}var Z_,Yf,UA,OA,Q_=He(()=>{yt();sn();Ii();ft();$t();zt();Z_={1:[186,138],2:[197,119],3:[222,128],4:[220,150],5:[208,185],6:[174,176],7:[132,156],8:[138,105],9:[185,92],10:[228,92],11:[258,138],12:[288,196],13:[226,228],14:[164,224],15:[106,204],16:[62,148],17:[125,65],18:[197,52],19:[272,70],20:[300,128]},Yf=[262,134],UA=(n,e)=>{let t=+String(n.zip).slice(3)||11,[i,s]=Z_[t]||Z_[11],r=[...n.id].reduce((a,l)=>a+l.charCodeAt(0),0);return[i+r%17-8,s+r*7%15-7]};OA=n=>{let e=new Date(n+"T12:00");return e.setDate(e.getDate()+1),e.toISOString().slice(0,10)}});function BA({st:n,quote:e,request:t,onClose:i}){let s=t?Math.round(t.kg):2,[r,a]=V(()=>e?e.lines.map(d=>({...d})):[{coffeeId:"marsac",format:1e3,qty:s,grind:"En grains",unit:pe(n,"marsac").pro}]),[l,c]=V(e?.note??"Livraison à vélo comprise. Réglage de votre moulin à la première livraison."),o=(d,h)=>a(r.map((p,g)=>g===d?{...p,...h}:p)),u=Qn(r,0,"ht"),f=d=>{let h=ce(()=>yv(e?.id,{lines:r,note:l,requestId:t?.id,clientId:t?.clientId}));h&&(d&&ce(()=>Mf(e?.id||h),"Devis envoyé : il est dans l’espace du client."),i())};return x`<${ct} title=${e?"Devis "+e.number:"Devis pour "+t.name} onClose=${i} wide>
    <div class="stack">
      <div class="lines">${r.map((d,h)=>x`<div class="line quote" key=${h}>
        <select aria-label="Café" value=${d.coffeeId} onChange=${p=>o(h,{coffeeId:p.target.value,unit:pe(n,p.target.value).pro})}>${gt(n).map(p=>x`<option value=${p.id}>${p.short}</option>`)}</select>
        <label>kg<input type="number" min="1" value=${d.qty} onInput=${p=>o(h,{qty:+p.target.value})}/></label>
        <label>€ HT/kg<input type="number" min="0" step="0.5" value=${d.unit/100} onInput=${p=>o(h,{unit:Math.round(+p.target.value*100)})}/></label>
        <button type="button" class="icon-btn" aria-label="Retirer la ligne" onClick=${()=>a(r.filter((p,g)=>g!==h))}>×</button>
      </div>`)}</div>
      <button type="button" class="link" onClick=${()=>a([...r,{coffeeId:"huila",format:1e3,qty:1,grind:"En grains",unit:pe(n,"huila").pro}])}>Ajouter un café</button>
      <${Z} label="Mot joint"><textarea rows="2" value=${l} onInput=${d=>c(d.target.value)}></textarea></${Z}>
      <p class="quote-total"><strong>${ie(u.ttc)} TTC</strong><span class="muted">${ie(u.ht)} HT, TVA ${ie(u.tva)}</span></p>
      <div class="row end"><button class="btn ghost" onClick=${()=>f(!1)}>Garder en brouillon</button><button class="btn" onClick=${()=>f(!0)}>Envoyer au client</button></div>
    </div>
  </${ct}>`}function zA({st:n}){let[e,t]=V(null),[i,s]=V(null),r={nouvelle:0,devis:1,gagnee:2,perdue:3},a=[...n.requests].sort((o,u)=>r[o.status]-r[u.status]||u.date.localeCompare(o.date)),l=[...n.quotes].sort((o,u)=>u.date.localeCompare(o.date)),c=o=>(o.clientId?$e(n,o.clientId)?.name:n.requests.find(u=>u.id===o.requestId)?.name)||"Prospect";return x`<div class="cols">
    <section class="panel"><header><h2>Demandes reçues</h2><span class="muted">${a.filter(o=>o.status==="gagnee").length} gagnées, ${a.filter(o=>o.status==="perdue").length} perdues</span></header>
      <ul class="requests">${a.map(o=>{let u=n.appointments.find(d=>d.requestId===o.id),f=n.quotes.find(d=>d.requestId===o.id);return x`<li key=${o.id}>
        <div class="o-head"><strong>${o.name}</strong><${on} s=${o.status}/><span class="muted">${Ke(Ot(o.date))}</span></div>
        <p>${o.contact}, ${o.kg} kg par semaine${o.coffees?`, ${o.coffees.toLowerCase()}`:""}. ${o.phone} ${o.email}</p>
        ${o.message&&x`<p class="quoted">${o.message}</p>`}
        ${u&&x`<p class="muted">Dégustation ${qe(u.date)} à ${Pt(u.at)}.</p>`}${o.lost&&x`<p class="muted">Perdue : ${o.lost}</p>`}
        <div class="row">${f?x`<button class="btn sm ghost" onClick=${()=>t({quote:f.id})}>Devis ${f.number}</button>`:o.status!=="perdue"&&x`<button class="btn sm" onClick=${()=>t({request:o.id})}>Préparer le devis</button>`}
          ${o.clientId&&x`<a class="btn sm ghost" href=${"#/gestion/clients/"+o.clientId}>Fiche</a>`}
          ${o.status!=="perdue"&&o.status!=="gagnee"&&x`<button class="btn sm ghost" onClick=${()=>ce(()=>_v(o.id,"perdue"),"Demande classée.",{undoable:!0})}>Classer</button>`}
          <button class="icon-btn" aria-label=${"Supprimer la demande de "+o.name} onClick=${async()=>{await fn({title:"Supprimer cette demande ?",body:"Son rendez-vous et ses devis non acceptés partent avec."})&&ce(()=>xv(o.id),"Demande supprimée.",{undoable:!0})}}>×</button>
        </div></li>`})}${!a.length&&x`<li class="empty">Aucune demande.</li>`}</ul></section>
    <section class="panel"><header><h2>Devis</h2></header>
      <ul class="quotes">${l.map(o=>x`<li key=${o.id}><button class="link" onClick=${()=>s({kind:"devis",id:o.id})}>${o.number}</button><span>${c(o)}<small>${Be(o.date)}${o.status==="envoye"?`, valable jusqu’au ${Be(o.validUntil)}`:""}</small></span><${on} s=${o.status}/><em>${ie(cs(o).ttc)}</em>
        ${(o.status==="brouillon"||o.status==="envoye")&&x`<button class="btn sm ghost" onClick=${()=>t({quote:o.id})}>Modifier</button>`}
        ${o.status==="brouillon"&&x`<button class="btn sm" onClick=${()=>ce(()=>Mf(o.id),"Devis envoyé.")}>Envoyer</button>`}
        ${o.status!=="accepte"&&x`<button class="icon-btn" aria-label=${"Supprimer le devis "+o.number} onClick=${async()=>{await fn({title:`Supprimer ${o.number} ?`,body:"Le client ne le verra plus."})&&ce(()=>bv(o.id),"Devis supprimé.",{undoable:!0})}}>×</button>`}</li>`)}</ul></section>
  </div>
  ${e&&x`<${BA} st=${n} quote=${n.quotes.find(o=>o.id===e.quote)} request=${n.requests.find(o=>o.id===(e.request||n.quotes.find(u=>u.id===e.quote)?.requestId))} onClose=${()=>t(null)}/>`}
  ${i&&x`<${un} st=${n} doc=${i} onClose=${()=>s(null)}/>`}`}function VA(n,e){let t=[{date:e.since,text:e.pro?"Premier contact et ouverture du compte":"Premier passage",link:null}];return n.appointments.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`${s.date>J()?"À venir : ":""}${s.report||s.prep||"Rendez-vous"}`,link:"#/gestion/planning"})),n.threads.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.messages[0].date,text:`Échange : ${s.subject}`,link:"#/gestion/messages/"+s.id})),n.notes.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`Note de ${Vt(s.by)} : ${s.text}`,link:null})),n.quotes.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`Devis ${s.number} ${s.status==="accepte"?"accepté":s.status==="refuse"?"refusé":"envoyé"}, ${ie(cs(s).ttc)}`,link:null})),n.credits.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`Avoir ${s.number} de ${ie(s.ttc)} : ${s.reason}`,link:"#/gestion/factures/"+s.invoiceId})),n.ended.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.until,text:`Fin d’abonnement : ${s.reason}`,link:null})),n.equipment.filter(s=>s.clientId===e.id).forEach(s=>s.log.forEach(r=>t.push({date:r.date,text:`${s.label} : ${r.text}`,link:"#/gestion/materiel/"+s.id}))),n.orders.filter(s=>s.clientId===e.id).slice(-14).forEach(s=>t.push({date:s.deliveryDate,text:`${s.number}, ${xe(Tn(s.lines))}, ${yi[s.status].toLowerCase()}`,link:"#/gestion/commandes/"+s.id})),t.sort((s,r)=>r.date.localeCompare(s.date))}function HA({st:n,c:e}){let[t,i]=V("resume"),[s,r]=V(!1),[a,l]=V(!1),[c,o]=V(""),[u,f]=V(""),[d,h]=V(null),[p,g]=V(12),v=n.orders.filter(E=>E.clientId===e.id).sort((E,L)=>L.deliveryDate.localeCompare(E.deliveryDate)),m=n.invoices.filter(E=>E.clientId===e.id&&!E.cancelled).sort((E,L)=>L.date.localeCompare(E.date)),_=m.reduce((E,L)=>E+lt(n,L),0),M=m.reduce((E,L)=>E+L.ttc,0)-n.credits.filter(E=>E.clientId===e.id).reduce((E,L)=>E+L.ttc,0),b=n.subscriptions.find(E=>E.clientId===e.id),A=n.equipment.filter(E=>E.clientId===e.id),S=n.threads.filter(E=>E.clientId===e.id),y=n.notes.filter(E=>E.clientId===e.id).sort((E,L)=>L.date.localeCompare(E.date)),T=n.tasks.filter(E=>E.clientId===e.id&&!E.done),U=v.filter(E=>!["livree","annulee"].includes(E.status)).at(-1),R=n.appointments.filter(E=>E.clientId===e.id&&E.date>=J()).sort((E,L)=>E.date.localeCompare(L.date))[0],N=Array.from({length:12},(E,L)=>{let B=Wi(L-11);return{label:hn(B+"-15").toLocaleDateString("fr-FR",{month:"narrow"}),title:oi(B+"-15"),kg:v.filter(X=>X.status==="livree"&&X.deliveryDate.startsWith(B)).reduce((X,z)=>X+Tn(z.lines),0)/1e3}}),I=new Map;return v.forEach(E=>E.lines.forEach(L=>I.set(L.coffeeId,(I.get(L.coffeeId)||0)+L.format*L.qty))),x`<article class="panel md-fiche sheet">
    <header><a class="btn sm ghost back" href="#/gestion/clients">Retour</a><${Vn} name=${e.name} size=${48}/><div><h2>${e.name}</h2><p class="muted">${e.pro?`${e.contact}, ${e.pro.role.toLowerCase()} · ${e.pro.activity}`:`Particulier · client depuis ${oi(e.since)}`}</p></div>${e.pro&&x`<${on} s=${e.pro.status}/>`}</header>
    <div class="row"><button class="btn sm" onClick=${()=>r(!0)}>Nouvelle commande</button><button class="btn sm ghost" onClick=${()=>l(!0)}>Rendez-vous</button>
      <button class="btn sm ghost" onClick=${()=>{rd(e.id),rt("#/client")}}>Voir son espace</button></div>
    <${rl} label="Fiche client" value=${t} onChange=${i} tabs=${[["resume","Résumé"],["commandes","Commandes"],["argent","Factures"],["echanges","Échanges",S.filter(E=>E.messages.some(L=>L.from==="client"&&!L.readAt)).length],...e.pro?[["materiel","Matériel"]]:[],["notes","Notes"],["histoire","Chronologie"]]}/>
    ${t==="resume"&&x`<div class="stack">
      <p class="tally"><strong>${ie(M)}</strong> facturés TTC depuis le début, <strong class=${_?"alert":""}>${ie(_)}</strong> restant dû.</p>
      <div class="two-col">
        <dl class="facts"><div><dt>Adresse</dt><dd>${e.address?`${e.address}, ${e.zip}`:"à compléter"}</dd></div><div><dt>Téléphone</dt><dd>${e.phone||"—"}</dd></div><div><dt>E-mail</dt><dd>${e.email}</dd></div>
          ${e.pro?x`<div><dt>Paiement</dt><dd>${e.pro.delay} jours</dd></div><div><dt>Tournée</dt><dd>${["","","Mardi","","Jeudi","","Samedi"][e.pro.day]}, ${e.pro.every===1?"chaque semaine":`tous les ${e.pro.every*7} jours`}</dd></div><div><dt>Consignes</dt><dd>${e.pro.hours||"—"}</dd></div><div><dt>Machine</dt><dd>${e.pro.machine}</dd></div>`:x`<div><dt>Méthode</dt><dd>${qn.find(E=>E.id===e.prefs.method)?.name}</dd></div><div><dt>Moulin</dt><dd>${e.prefs.grinder}</dd></div><div><dt>Consigne</dt><dd>${e.prefs.note||"—"}</dd></div>`}</dl>
        <div><h3 class="sub-h first">Prochaines étapes</h3><ul class="next-steps">
          ${U&&x`<li><a href=${"#/gestion/commandes/"+U.id}>${U.number} ${Ot(U.deliveryDate)}, ${yi[U.status].toLowerCase()}</a></li>`}
          ${b&&x`<li>${b.paused?"Abonnement en pause":`Abonnement : ${pe(n,Bn(n,b,b.nextDate)).short} ${Ot(b.nextDate)}`}</li>`}
          ${e.pro?.status==="actif"&&x`<li>Commande régulière : ${e.pro.standing.map(E=>`${E.kg} kg ${pe(n,E.coffeeId).short}`).join(", ")}</li>`}
          ${R&&x`<li>Rendez-vous ${Ot(R.date)} à ${Pt(R.at)}</li>`}
          ${T.map(E=>x`<li key=${E.id}><label><input type="checkbox" onChange=${()=>ce(()=>ld(E.id),"Tâche faite.",{})}/>${E.title} <em>${Vt(E.assignee)}, ${Ot(E.due)}</em></label></li>`)}
          ${!U&&!b&&!R&&!T.length&&e.pro?.status!=="actif"&&x`<li class="muted">Rien de prévu.</li>`}</ul>
          <form class="inline-form" onSubmit=${E=>{E.preventDefault(),ce(()=>od({title:u,clientId:e.id}),"Tâche ajoutée.")&&f("")}}><input value=${u} onInput=${E=>f(E.target.value)} placeholder="Ajouter une tâche" aria-label="Nouvelle tâche"/><button class="btn sm ghost" type="submit">Ajouter</button></form></div>
      </div>
      <h3 class="sub-h">Kilos livrés, mois par mois</h3><${ll} data=${N} series=${[{key:"kg",name:"Kilos",color:"#d8ab6c"}]} format=${E=>`${String(Math.round(E*10)/10).replace(".",",")} kg`} height=${150}/>
      <div class="chips">${[...I].sort((E,L)=>L[1]-E[1]).slice(0,5).map(([E,L])=>x`<span key=${E}><${Et} coffee=${pe(n,E)} size=${16}/>${pe(n,E).short} <em>${xe(L)}</em></span>`)}</div>
    </div>`}
    ${t==="commandes"&&x`<div><table class="tbl"><thead><tr><th>Numéro</th><th>Livraison</th><th>Contenu</th><th>Statut</th><th class="num">TTC</th></tr></thead><tbody>${v.slice(0,p).map(E=>x`<tr key=${E.id}><td><a href=${"#/gestion/commandes/"+E.id}>${E.number}</a></td><td>${Be(E.deliveryDate)}</td><td>${E.lines.map(L=>`${L.qty} × ${pe(n,L.coffeeId).short}`).join(", ")}</td><td><${on} s=${E.status}/></td><td class="num">${ie($i(n,E))}</td></tr>`)}</tbody></table>
      ${v.length>p&&x`<button class="link more" onClick=${()=>g(p+30)}>Voir plus (${v.length-p})</button>`}</div>`}
    ${t==="argent"&&x`<div><table class="tbl"><thead><tr><th>Numéro</th><th>Date</th><th>État</th><th class="num">TTC</th><th class="num">Reste</th></tr></thead><tbody>${m.slice(0,p).map(E=>x`<tr key=${E.id}><td><button class="link" onClick=${()=>h({kind:"facture",id:E.id})}>${E.number}</button></td><td>${Be(E.date)}</td><td><${on} s=${ir(n,E)}/></td><td class="num">${ie(E.ttc)}</td><td class="num">${ie(lt(n,E))}</td></tr>`)}</tbody></table>
      ${m.length>p&&x`<button class="link more" onClick=${()=>g(p+30)}>Voir plus (${m.length-p})</button>`}</div>`}
    ${t==="echanges"&&x`<${dl} st=${n} threads=${S} as="marsac" base=${"#/gestion/messages/"} clientId=${e.id}/>`}
    ${t==="materiel"&&x`<div class="stack"><table class="tbl"><thead><tr><th>Matériel</th><th>Depuis</th><th>Entretien</th><th class="num">Valeur</th></tr></thead><tbody>${A.map(E=>x`<tr key=${E.id}><td><a href=${"#/gestion/materiel/"+E.id}>${E.label}</a></td><td>${Be(E.since)}</td><td class=${E.nextService<=J()?"late":""}>${Be(E.nextService)}</td><td class="num">${ie(E.value)}</td></tr>`)}</tbody></table>
      ${A.length?x`<div class="row"><button class="btn sm ghost" onClick=${()=>h({kind:"pret",id:e.id})}>Convention de prêt</button></div>`:x`<p class="empty">Aucun matériel prêté.</p>`}</div>`}
    ${t==="notes"&&x`<div class="stack"><form class="inline-form" onSubmit=${E=>{E.preventDefault(),ce(()=>Iv(e.id,c),"Note ajoutée.")&&o("")}}><input value=${c} onInput=${E=>o(E.target.value)} placeholder="Note interne, invisible pour le client" aria-label="Nouvelle note"/><button class="btn sm" type="submit">Noter</button></form>
      <ul class="notes">${y.map(E=>x`<li key=${E.id}><p>${E.text}</p><span>${Vt(E.by)}, ${qe(E.date)}</span><button class="link" onClick=${()=>ce(()=>Pv(E.id),"Note supprimée.",{undoable:!0})}>Supprimer</button></li>`)}${!y.length&&x`<li class="empty">Pas encore de note.</li>`}</ul></div>`}
    ${t==="histoire"&&x`<ol class="timeline-v">${VA(n,e).slice(0,p+12).map((E,L)=>x`<li key=${L}><time>${Be(E.date)}<small>${E.date.slice(0,4)}</small></time><span>${E.link?x`<a href=${E.link}>${E.text}</a>`:E.text}</span></li>`)}</ol><button class="link more" onClick=${()=>g(p+30)}>Remonter plus loin</button>`}
    ${s&&x`<${Xf} st=${n} clientId=${e.id} onClose=${()=>r(!1)}/>`}
    ${a&&x`<${Vf} st=${n} onClose=${()=>l(!1)}/>`}
    ${d&&x`<${un} st=${n} doc=${d} onClose=${()=>h(null)}/>`}
  </article>`}function ex({route:n}){let e=st(),[t,i]=V(""),[s,r]=V(""),[a,l]=V("name"),c=n[1]==="demandes"?"demandes":"",o=new Map,u=new Map,f=new Map;for(let m of e.invoices)m.cancelled||(_t(J(),m.date)<=365&&o.set(m.clientId,(o.get(m.clientId)||0)+m.ttc),m.paidAt||u.set(m.clientId,(u.get(m.clientId)||0)+lt(e,m)));for(let m of e.orders)m.status==="livree"&&m.deliveryDate>(f.get(m.clientId)||"")&&f.set(m.clientId,m.deliveryDate);let d={name:(m,_)=>m.name.localeCompare(_.name,"fr"),year:(m,_)=>(o.get(_.id)||0)-(o.get(m.id)||0),last:(m,_)=>(f.get(_.id)||"").localeCompare(f.get(m.id)||""),due:(m,_)=>(u.get(_.id)||0)-(u.get(m.id)||0)},h=e.clients.filter(m=>(!s||(s==="abo"?e.subscriptions.some(_=>_.clientId===m.id):m.type===s))&&nn(`${m.name} ${m.contact} ${m.email} ${m.zip}`).includes(nn(t))).sort(d[a]),p=e.clients.find(m=>m.id===n[1])||(innerWidth>1180?h[0]:null),g=e.requests.filter(m=>m.status==="nouvelle").length,v=()=>wn("clients.csv",[["Nom","Type","Contact","E-mail","Téléphone","Code postal","Facturé 12 mois","Reste dû"],...h.map(m=>[m.name,m.type,m.contact,m.email,m.phone,m.zip,Zt(o.get(m.id)||0),Zt(u.get(m.id)||0)])]);return x`
    <${rl} label="Clients" value=${c} onChange=${m=>rt("#/gestion/clients"+(m?"/demandes":""))} tabs=${[["",`${e.clients.length} clients`],["demandes","Demandes et devis",g]]}/>
    ${c==="demandes"?x`<${zA} st=${e}/>`:x`
    <div class=${"md narrow"+(n[1]?" picked":"")}>
      <section class="panel md-list">
        <div class="filters"><input type="search" placeholder="Nom, e-mail, code postal" aria-label="Chercher un client" value=${t} onInput=${m=>i(m.target.value)}/>
          <select aria-label="Type" value=${s} onChange=${m=>r(m.target.value)}><option value="">Tous</option><option value="pro">Professionnels</option><option value="particulier">Particuliers</option><option value="abo">Abonnés</option></select>
          <select aria-label="Trier par" value=${a} onChange=${m=>l(m.target.value)}><option value="name">Par nom</option><option value="year">Par chiffre sur 12 mois</option><option value="last">Par dernière livraison</option><option value="due">Par reste dû</option></select>
          <button class="btn sm ghost" onClick=${v}>CSV</button></div>
        <ul class="people">${h.map(m=>x`<li key=${m.id}><a href=${"#/gestion/clients/"+m.id} aria-current=${p?.id===m.id?"true":null}><${Vn} name=${m.name} size=${36}/><span><strong>${m.name}</strong><em>${m.pro?m.pro.activity:e.subscriptions.some(_=>_.clientId===m.id)?"Abonné":"Boutique"}${f.get(m.id)?` · ${Be(f.get(m.id))}`:""}</em></span>
          <span class="right">${ie(o.get(m.id)||0)}${(u.get(m.id)||0)>0&&x`<em class="alert">${ie(u.get(m.id))} dû</em>`}</span></a></li>`)}</ul>
        ${!h.length&&x`<p class="empty">Personne ne correspond.</p>`}
      </section>
      ${p&&x`<${HA} key=${p.id} st=${e} c=${p}/>`}
    </div>`}`}var tx=He(()=>{yt();sn();or();Ii();hd();jf();Hf();ft();ii();$t();zt()});function GA({st:n,lot:e,onClose:t}){let[i,s]=V(e?{coffeeId:e.coffeeId,supplier:e.supplier,kg:e.kgReceived/1e3,cost:e.costPerKg/100,receivedAt:e.receivedAt}:{coffeeId:"guji",supplier:"",kg:60,cost:"",receivedAt:J()}),r=(l,c)=>o=>s({...i,[l]:c?o.target.value===""?"":+o.target.value:o.target.value}),a=l=>{l.preventDefault(),ce(()=>lv(e?.id,i),e?"Sac modifié.":"Réception enregistrée.")&&t()};return x`<${ct} title=${e?"Sac "+e.ref:"Réception de café vert"} onClose=${t}>
    <form onSubmit=${a} novalidate>
      <${Z} label="Café"><select value=${i.coffeeId} disabled=${!!e} onChange=${r("coffeeId")}>${gt(n).map(l=>x`<option value=${l.id}>${l.name}</option>`)}</select></${Z}>
      <${Z} label="Fournisseur"><input value=${i.supplier} onInput=${r("supplier")}/></${Z}>
      <div class="two"><${Z} label="Poids reçu en kg"><input type="number" min="1" step="1" value=${i.kg} onInput=${r("kg",!0)}/></${Z}>
      <${Z} label="Prix au kg, en euros"><input type="number" min="0" step="0.1" value=${i.cost} onInput=${r("cost",!0)}/></${Z}></div>
      <${Z} label="Reçu le"><input type="date" max=${J()} value=${i.receivedAt} onInput=${r("receivedAt")}/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  </${ct}>`}function WA({st:n,lot:e,onClose:t}){let[i,s]=V(()=>e.cupping?.scores||[7.5,7.5,7.5,7.5,7.5,7.5]),[r,a]=V(e.cupping?.notes||"");return x`<${ct} title=${"Dégustation du sac "+e.ref} onClose=${t} wide>
    <div class="cup-form">
      <${us} axes=${fr} values=${i} max=${10} size="big" label="Notes"/>
      <form class="stack" onSubmit=${l=>{l.preventDefault(),ce(()=>Dv(e.id,i,r),"Dégustation enregistrée.")&&t()}}>
        ${fr.map((l,c)=>x`<label class="field" key=${l}><span>${l} : ${Yt(i[c])}</span><input type="range" min="5" max="10" step="0.1" value=${i[c]} style=${`--p:${(i[c]-5)/5*100}%`} onInput=${o=>s(i.map((u,f)=>f===c?+o.target.value:u))}/></label>`)}
        <${Z} label="Ce qu’on trouve dans le bol"><textarea rows="3" value=${r} onInput=${l=>a(l.target.value)}></textarea></${Z}>
        <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
      </form></div></${ct}>`}function nx({route:n}){let e=st(),[t,i]=V(null),[s,r]=V(!1),[a,l]=V(null),[c,o]=V(""),[u,f]=V("cours"),d=e.greenLots.filter(T=>(u==="tous"||(u==="cours"?T.status!=="épuisé":T.status===u))&&nn(`${T.ref} ${T.supplier} ${pe(e,T.coffeeId).name}`).includes(nn(c))),[h,p]=ar(d,[["ref","Sac",T=>T.ref],["coffee","Café",T=>pe(e,T.coffeeId).short],["received","Arrivée",T=>T.receivedAt],["left","Reste",T=>T.gramsLeft],["score","Note",T=>Jf(T.cupping),"num"]],"received",-1),g=e.greenLots.find(T=>T.id===n[1])||(innerWidth>1180?h[0]:null),v=e.greenLots.filter(T=>T.status==="en stock"||T.status==="épuisé"),m=v.reduce((T,U)=>T+U.gramsLeft,0),_=Math.round(v.reduce((T,U)=>T+U.gramsLeft/1e3*U.costPerKg,0)),M=g&&pe(e,g.coffeeId),b=g&&vf(e,g),A=g?e.roasts.filter(T=>T.greenLotId===g.id).reverse():[],S=g?e.roasts.filter(T=>T.coffeeId===g.coffeeId&&_t(J(),T.date)<60).reduce((T,U)=>T+U.charge,0)/60:0,y=()=>wn("cafe-vert.csv",[["Sac","Café","Fournisseur","Reçu le","Reçu (g)","Reste (g)","Prix/kg","Humidité %"],...e.greenLots.map(T=>[T.ref,pe(e,T.coffeeId).short,T.supplier,T.receivedAt,T.kgReceived,T.gramsLeft,Zt(T.costPerKg),T.moisture??""])]);return x`
    <div class="toolbar"><input type="search" placeholder="Sac, fournisseur, origine" aria-label="Chercher un sac" value=${c} onInput=${T=>o(T.target.value)}/>
      <div class="seg" role="group" aria-label="Sacs">${[["cours","En cours"],["en route","En route"],["épuisé","Épuisés"],["tous","Tous"]].map(([T,U])=>x`<button aria-pressed=${u===T} onClick=${()=>f(T)}>${U}</button>`)}</div>
      <p class="grow muted">${xe(m)} en magasin, ${ie(_)} au prix d’achat</p><button class="btn ghost" onClick=${y}>CSV</button><button class="btn" onClick=${()=>i("new")}>Réception</button></div>
    <div class=${"md"+(n[1]?" picked":"")}>
      <section class="panel md-list"><div class="scroll"><table class="tbl rows"><thead>${p}</thead><tbody>${h.map(T=>x`<tr key=${T.id} class=${g?.id===T.id?"sel":""}>
        <td><a href=${"#/gestion/cafe-vert/"+T.id}>${T.ref}</a></td><td><span class="with-bean"><${Et} coffee=${pe(e,T.coffeeId)} size=${14}/>${pe(e,T.coffeeId).short}</span></td><td>${T.status==="en route"?x`<em class="info">attendu ${Be(T.receivedAt)}</em>`:Be(T.receivedAt)}</td>
        <td class="gauge"><i><b class=${T.gramsLeft<12e3?"low":""} style=${`width:${T.gramsLeft/T.kgReceived*100}%`}></b></i><span>${xe(T.gramsLeft)}</span></td><td class="num">${T.cupping?Yt(Math.round(Jf(T.cupping)*10)/10):"—"}</td></tr>`)}</tbody></table>
        ${!h.length&&x`<p class="empty">Aucun sac ne correspond.</p>`}</div></section>
      ${g&&x`<article class="panel md-fiche" key=${g.id}>
        <header><a class="btn sm ghost back" href="#/gestion/cafe-vert">Retour</a><div><h2>Sac ${g.ref}</h2><p class="muted">${M.name} · ${g.supplier}</p></div><${on} s=${g.status}/></header>
        <div class="row">${g.status==="en route"&&x`<button class="btn sm" onClick=${()=>ce(()=>Nv(g.id),"Sac entré au magasin.",{undoable:!0})}>Marquer arrivé</button>`}
          <button class="btn sm ghost" onClick=${()=>r(!0)}>${g.cupping?"Regoûter":"Déguster"}</button><button class="btn sm ghost" onClick=${()=>l({kind:"lot",id:g.id})}>Fiche à imprimer</button><button class="btn sm ghost" onClick=${()=>i(g.id)}>Modifier</button>
          <button class="link danger-link" onClick=${async()=>{await fn({title:`Supprimer le sac ${g.ref} ?`,body:"Seulement pour une saisie faite par erreur."})&&ce(()=>cv(g.id),"Sac supprimé.",{undoable:!0})&&rt("#/gestion/cafe-vert")}}>Supprimer</button></div>
        <p>${M.farm}, ${M.producer}. ${M.variety}, ${M.altitude} m. ${M.processNote}</p>
        ${g.remarks&&x`<p class="quoted">${g.remarks}</p>`}
        <div class="two-col">
          <dl class="facts"><div><dt>Reçu</dt><dd>${xe(g.kgReceived)}</dd></div><div><dt>Conditionnement</dt><dd>${g.bags}</dd></div><div><dt>Récolte</dt><dd>${g.harvest}</dd></div><div><dt>Humidité</dt><dd class=${g.moisture>11.4?"alert":""}>${g.moisture?Yt(g.moisture)+" %":"à mesurer"}</dd></div><div><dt>Densité</dt><dd>${g.density?g.density+" g/L":"à mesurer"}</dd></div><div><dt>Calibre</dt><dd>${g.screen||"à mesurer"}</dd></div><div><dt>Défauts sur 300 g</dt><dd>${g.defects??"à compter"}</dd></div></dl>
          <dl class="facts"><div><dt>Achat au kg</dt><dd>${ie(g.costPerKg)}</dd></div><div><dt>Transport au kg</dt><dd>${ie(g.transport)}</dd></div><div><dt>Perte au feu</dt><dd>${Yt(Math.round(b.loss*10)/10)} %</dd></div><div><dt>Coût torréfié au kg</dt><dd class="strong">${ie(b.perKg)}</dd></div><div><dt>Marge au détail, par kg</dt><dd>${ie(Math.round(M.price250*3.6/1.055)-b.perKg)}</dd></div><div><dt>Marge pro, par kg</dt><dd>${ie(M.pro-b.perKg)}</dd></div><div><dt>Épuisé vers</dt><dd>${g.gramsLeft>0&&S?Ke(Tt(Ee(J(),Math.round(g.gramsLeft/S)))):"—"}</dd></div></dl>
        </div>
        ${g.cupping?x`<div class="cup-view"><${us} axes=${fr} values=${g.cupping.scores} max=${10} size="big" label="Dégustation"/><div><h3>${Yt(Math.round(Jf(g.cupping)*10)/10)} sur 10</h3><p>${g.cupping.notes}</p><p class="muted">Dégusté le ${qe(g.cupping.date)} par ${Vt(g.cupping.by)}.</p></div></div>`:x`<p class="empty">Pas encore dégusté.</p>`}
        <h3 class="sub-h">Histoire du sac</h3>
        <ol class="timeline-v"><li><time>${Be(g.orderedAt)}</time><span>Commandé à ${g.supplier}</span></li><li><time>${Be(g.receivedAt)}</time><span>${g.status==="en route"?"Arrivée prévue":"Entré au magasin"}</span></li>${A.length>0&&x`<li><time>${Be(A.at(-1).date)}</time><span>Première fournée, ${A.at(-1).code}</span></li><li><time>${Be(A[0].date)}</time><span>Dernière fournée, ${A[0].code}</span></li>`}</ol>
        ${A.length>0&&x`<h3 class="sub-h">${A.length} fournées, ${xe(b.out)} de café torréfié</h3>
          <table class="tbl"><tbody>${A.slice(0,6).map(T=>x`<tr key=${T.id}><td><a href=${"#/gestion/torrefaction/fournees/"+T.id}>${T.code}</a></td><td>${Tt(T.date)}</td><td class="num">${xe(T.charge)}</td><td class="num">${Yt(T.loss)} %</td></tr>`)}</tbody></table>`}
      </article>`}
    </div>
    ${t&&x`<${GA} st=${e} lot=${e.greenLots.find(T=>T.id===t)} onClose=${()=>i(null)}/>`}
    ${s&&g&&x`<${WA} st=${e} lot=${g} onClose=${()=>r(!1)}/>`}
    ${a&&x`<${un} st=${e} doc=${a} onClose=${()=>l(null)}/>`}`}var Jf,ix=He(()=>{yt();sn();or();Ii();ft();ii();$t();zt();Jf=n=>n?n.scores.reduce((e,t)=>e+t,0)/6:0});function qA({st:n,batch:e,onClose:t}){let[i,s]=V(e.remaining),[r,a]=V(""),l=c=>{c.preventDefault(),ce(()=>uv(e.id,i,r),"Stock corrigé.",{})&&t()};return x`<${ct} title=${"Corriger le stock de "+pe(n,e.coffeeId).short} onClose=${t}>
    <form onSubmit=${l}>
      <p class="muted">Fournée du ${Be(e.date)}, ${xe(e.grams)} à la sortie, ${xe(e.remaining)} comptés aujourd’hui.</p>
      <${Z} label="Reste réel en grammes"><input type="number" min="0" step="10" value=${i} onInput=${c=>s(+c.target.value)}/></${Z}>
      <${Z} label="Raison"><input value=${r} onInput=${c=>a(c.target.value)} placeholder="Dégustation, casse, inventaire"/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Corriger</button></div>
    </form>
  </${ct}>`}function sx(){let n=st(),[e,t]=V(null),i=os(n),s=e&&n.batches.find(o=>o.id===e),r=n.batches.filter(o=>o.remaining>0),a=r.reduce((o,u)=>o+u.remaining,0),l=[["Moins d’une semaine",0,7,"#9ac585"],["Une à deux semaines",7,14,"#d8ab6c"],["Deux à trois semaines",14,21,"#ff7a2a"],["À écouler",21,999,"#ff8a7a"]].map(([o,u,f,d])=>[o,r.filter(h=>{let p=_t(J(),h.date);return p>=u&&p<f}).reduce((h,p)=>h+p.remaining,0),d]),c=()=>wn("rayon.csv",[["Café","Fournée","Torréfié le","Reste (g)"],...r.map(o=>[pe(n,o.coffeeId).short,Ln(n,o.roastId)?.code||"réserve",o.date,o.remaining])]);return x`<section class="panel"><header><h2>${xe(a)} en rayon</h2><button class="btn sm ghost" onClick=${c}>CSV</button></header>
    <div class="age-bar" role="img" aria-label=${l.map(([o,u])=>`${o} : ${xe(u)}`).join(", ")}>${l.map(([o,u,f])=>x`<i key=${o} style=${`flex:${u};background:${f}`}></i>`)}</div>
    <ul class="age-legend">${l.map(([o,u,f])=>x`<li key=${o}><i style=${`background:${f}`}></i>${o}<b>${xe(u)}</b></li>`)}</ul></section>
  <div class="shelf">${i.map(o=>{let u=n.batches.filter(f=>f.coffeeId===o.coffee.id&&f.remaining>0).sort((f,d)=>f.date.localeCompare(d.date));return x`<section key=${o.coffee.id} class="panel">
      <header><${$s} degree=${o.coffee.roast} count=${14} size=${.2} seed=${o.coffee.price250} cls="chip"/><div><h2>${o.coffee.short}</h2><span class="muted">${xe(o.reserved)} réservés, ${xe(o.subs)} d’abonnements à venir</span></div>
        <output class=${o.missing?"alert":""}>${xe(o.stock)}</output></header>
      ${o.missing>0&&x`<p class="alert">Il manque ${xe(o.missing)} : ${xe(o.green)} de café vert à torréfier. <a href="#/gestion/torrefaction">Torréfier</a></p>`}
      <ul class="batches">${u.map(f=>{let d=n.roasts.find(p=>p.id===f.roastId),h=_t(J(),f.date);return x`<li key=${f.id}>
        <strong>${d?d.code:"Réserve"}</strong><span>torréfié ${h===0?"aujourd’hui":`il y a ${h} j`}${h>21?", à écouler":""}${f.note?`, ${f.note}`:""}</span><em>${xe(f.remaining)}</em>
        <button class="btn sm ghost" onClick=${()=>t(f.id)}>Corriger</button></li>`})}
        ${!u.length&&x`<li class="empty">Plus rien en rayon.</li>`}</ul>
    </section>`})}</div>
    ${s&&x`<${qA} st=${n} batch=${s} onClose=${()=>t(null)}/>`}
  <section class="panel"><header><h2>Sorties hors vente, 60 derniers jours</h2></header>
    <table class="tbl"><tbody>${n.batches.filter(o=>o.note&&_t(J(),o.date)<60).slice(-10).reverse().map(o=>x`<tr key=${o.id}><td>${Ln(n,o.roastId)?.code}</td><td>${pe(n,o.coffeeId).short}</td><td>torréfié le ${Be(o.date)}</td><td>${o.note}</td></tr>`)}</tbody></table></section>`}var rx=He(()=>{yt();sn();ft();$t();zt()});function ax({route:n}){let e=st(),[t,i]=V(""),[s,r]=V(""),[a,l]=V(()=>Ee(J(),180)),[c,o]=V(null),u=e.equipment.filter(g=>!t||(t==="pret"?g.clientId:t==="maison"?g.own:t==="reserve"?!g.own&&!g.clientId:g.nextService<=Ee(J(),14))).sort((g,v)=>g.nextService.localeCompare(v.nextService)),f=e.equipment.find(g=>g.id===n[1])||(innerWidth>1180?u[0]:null),d=e.equipment.filter(g=>g.clientId),h=g=>{g.preventDefault(),ce(()=>Ov(f.id,s,a),"Entretien consigné.")&&r("")},p=g=>g.own?"À la brûlerie":g.clientId?$e(e,g.clientId).name:"En réserve à l’atelier";return x`
    <div class="toolbar"><div class="seg" role="group" aria-label="Filtre">${[["","Tout"],["pret","Chez les clients"],["maison","À la brûlerie"],["reserve","En réserve"],["bientot","À entretenir"]].map(([g,v])=>x`<button aria-pressed=${t===g} onClick=${()=>i(g)}>${v}</button>`)}</div>
      <p class="grow muted">${d.length} appareils prêtés, ${ie(d.reduce((g,v)=>g+v.value,0))} de matériel chez les clients</p>
      <button class="btn ghost" onClick=${()=>wn("materiel.csv",[["Appareil","Numéro","Où","Valeur","Prochain entretien"],...e.equipment.map(g=>[g.label,g.serial,p(g),Zt(g.value),g.nextService])])}>CSV</button></div>
    <div class=${"md"+(n[1]?" picked":"")}>
      <section class="panel md-list"><div class="scroll"><table class="tbl rows"><thead><tr><th>Appareil</th><th>Où</th><th>Entretien</th></tr></thead><tbody>${u.map(g=>x`<tr key=${g.id} class=${f?.id===g.id?"sel":""}><td><a href=${"#/gestion/materiel/"+g.id}>${g.label}</a><small>${g.serial}</small></td><td>${p(g)}</td><td class=${g.nextService<=J()?"late":""}>${g.nextService<=J()?"en retard":Be(g.nextService)}</td></tr>`)}</tbody></table>${!u.length&&x`<p class="empty">Rien ici.</p>`}</div></section>
      ${f&&x`<article class="panel md-fiche" key=${f.id}>
        <header><a class="btn sm ghost back" href="#/gestion/materiel">Retour</a><div><h2>${f.label}</h2><p class="muted">N° ${f.serial} · ${p(f)} depuis le ${qe(f.since)}</p></div></header>
        <dl class="facts"><div><dt>Valeur</dt><dd>${ie(f.value)}</dd></div><div><dt>Prochain entretien</dt><dd class=${f.nextService<=J()?"late":""}>${Ke(qe(f.nextService))}</dd></div></dl>
        ${!f.own&&x`<div class="row"><${Z} label="Emplacement"><select value=${f.clientId||""} onChange=${g=>ce(()=>Bv(f.id,g.target.value),"Matériel déplacé.",{undoable:!0})}><option value="">En réserve à l’atelier</option>${e.clients.filter(g=>g.pro).map(g=>x`<option value=${g.id}>${g.name}</option>`)}</select></${Z}>
          ${f.clientId&&x`<button class="btn sm ghost" onClick=${()=>o({kind:"pret",id:f.clientId})}>Convention de prêt</button><a class="btn sm ghost" href=${"#/gestion/clients/"+f.clientId}>Fiche client</a>`}</div>`}
        <h3 class="sub-h">Consigner un entretien</h3>
        <form class="stack" onSubmit=${h}><${Z} label="Ce qui a été fait"><input value=${s} onInput=${g=>r(g.target.value)} placeholder="Meules changées, détartrage, réglage…"/></${Z}>
          <div class="row"><${Z} label="Prochain passage"><input type="date" min=${Ee(J(),1)} value=${a} onInput=${g=>l(g.target.value)}/></${Z}><button class="btn" type="submit">Consigner</button></div></form>
        <h3 class="sub-h">Carnet</h3>
        <ol class="timeline-v">${[...f.log].reverse().map((g,v)=>x`<li key=${v}><time>${Be(g.date)}<small>${g.date.slice(0,4)}</small></time><span>${g.text} <em>${Vt(g.by)}</em></span></li>`)}</ol>
      </article>`}
    </div>
    ${c&&x`<${un} st=${e} doc=${c} onClose=${()=>o(null)}/>`}`}var ox=He(()=>{yt();sn();Ii();ft();$t();zt()});function XA({st:n,f:e,onClose:t}){let i=lt(n,e),[s,r]=V(i/100),[a,l]=V("virement");return x`<${ct} title=${"Encaisser "+e.number} onClose=${t}>
    <form onSubmit=${c=>{c.preventDefault(),ce(()=>id(e.id,a,Math.round(s*100)),"Règlement enregistré.",{})&&t()}}>
      <p class="muted">${$e(n,e.clientId).name}, reste ${ie(i)}.</p>
      <div class="two"><${Z} label="Montant reçu, en euros"><input type="number" min="0" step="0.01" value=${s} onInput=${c=>r(+c.target.value)}/></${Z}>
      <${Z} label="Moyen"><select value=${a} onChange=${c=>l(c.target.value)}>${["virement","chèque","carte","espèces","prélèvement"].map(c=>x`<option value=${c}>${Ke(c)}</option>`)}</select></${Z}></div>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div></form></${ct}>`}function jA({st:n,f:e,onClose:t}){let[i,s]=V(""),[r,a]=V("");return x`<${ct} title=${"Avoir sur "+e.number} onClose=${t}>
    <form onSubmit=${l=>{l.preventDefault(),ce(()=>Mv(e.id,Math.round(+i*100),r),"Avoir établi.",{})&&t()}}>
      <p class="muted">${$e(n,e.clientId).name}, facture de ${ie(e.ttc)}. Ce qui a déjà été payé au-delà du reste dû sera remboursé.</p>
      <${Z} label="Montant TTC, en euros"><input type="number" min="0" step="0.01" value=${i} onInput=${l=>s(l.target.value)}/></${Z}>
      <${Z} label="Raison"><input value=${r} onInput=${l=>a(l.target.value)} placeholder="Retour, erreur, geste"/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Établir l’avoir</button></div></form></${ct}>`}function lx({route:n}){let e=st(),[t,i]=V(""),[s,r]=V(""),[a,l]=V(1),[c,o]=V(16),[u,f]=V(null),d=S=>(!t||(t==="due"?lt(e,S)>0&&!S.cancelled:ir(e,S)===t))&&nn(`${S.number} ${$e(e,S.clientId).name}`).includes(nn(s)),h=e.invoices.filter(d).sort((S,y)=>y.date.localeCompare(S.date)||y.number.localeCompare(S.number)),p=e.invoices.filter(S=>zn(e,S)),g=e.invoices.filter(S=>!S.cancelled),v=g.reduce((S,y)=>S+lt(e,y),0),m=[...new Set(h.map(S=>S.date.slice(0,7)))],_=t||s?m:m.slice(0,a),M=e.invoices.find(S=>S.id===n[1])||(innerWidth>1180?h[0]:null),b=[["À échoir",S=>S<0],["0 à 30 jours",S=>S>=0&&S<=30],["31 à 60 jours",S=>S>30&&S<=60],["Au-delà",S=>S>60]].map(([S,y])=>[S,g.filter(T=>!T.paidAt&&y(_t(J(),T.dueDate))).reduce((T,U)=>T+lt(e,U),0)]),A=()=>wn("factures.csv",[["Facture","Date","Échéance","Client","HT","TVA","TTC","Payé","Reste","État"],...h.map(S=>[S.number,S.date,S.dueDate,$e(e,S.clientId).name,Zt(S.ht),Zt(S.tva),Zt(S.ttc),Zt(Gu(S)),Zt(lt(e,S)),ir(e,S)])]);return x`
    <section class="panel money-strip">
      <p class="money-big">${ie(v)}<span>à encaisser, dont <b class="alert">${ie(p.reduce((S,y)=>S+lt(e,y),0))}</b> en retard</span></p>
      <dl class="aging">${b.map(([S,y])=>x`<div key=${S}><dt>${S}</dt><dd>${ie(y)}</dd></div>`)}</dl>
      ${p.length>0&&x`<button class="btn" onClick=${()=>ce(()=>Af(p.map(S=>S.id)),S=>`${xt(S,"rappel")} envoyés dans la messagerie des clients.`)}>Relancer les ${p.length} retards</button>`}
    </section>
    <div class="toolbar"><input type="search" placeholder="Numéro ou client" aria-label="Chercher une facture" value=${s} onInput=${S=>r(S.target.value)}/>
      <div class="seg" role="group" aria-label="État">${[["","Toutes"],["due","À encaisser"],["En retard","En retard"],["Partielle","Partielles"],["Payée","Payées"],["Annulée","Annulées"]].map(([S,y])=>x`<button aria-pressed=${t===S} onClick=${()=>i(S)}>${y}</button>`)}</div>
      <p class="grow"></p><button class="btn ghost" onClick=${A}>CSV (${h.length})</button></div>
    <div class=${"md wide-list"+(n[1]?" picked":"")}>
      <section class="panel md-list">${_.slice(0,t||s?8:a).map(S=>{let y=h.filter(T=>T.date.startsWith(S));return x`<div key=${S} class="month"><h3>${Ke(oi(S+"-15"))}<span>${y.length} factures · ${ie(y.reduce((T,U)=>T+U.ttc,0))} TTC · TVA ${ie(y.reduce((T,U)=>T+(U.cancelled?0:U.tva),0))}</span></h3>
        <table class="tbl rows"><tbody>${y.slice(0,c).map(T=>x`<tr key=${T.id} class=${M?.id===T.id?"sel":""}><td><a href=${"#/gestion/factures/"+T.id}>${T.number}</a></td><td>${$e(e,T.clientId).name}</td><td class="opt">${Be(T.date)}</td><td><${on} s=${ir(e,T)}/></td><td class="num">${ie(T.ttc)}</td></tr>`)}</tbody></table>${y.length>c&&x`<button class="link more" onClick=${()=>o(c+40)}>Voir les ${y.length-c} autres</button>`}</div>`})}
        ${!h.length&&x`<p class="empty">Aucune facture ici.</p>`}
        ${!t&&!s&&m.length>a&&x`<button class="link more" onClick=${()=>l(a+2)}>Voir les mois précédents</button>`}</section>
      ${M&&x`<article class="md-fiche invoice-side" key=${M.id}>
        <div class="row"><a class="btn sm ghost back" href="#/gestion/factures">Retour</a>
          ${lt(e,M)>0&&!M.cancelled&&x`<button class="btn sm" onClick=${()=>f({kind:"cash"})}>Encaisser</button>`}
          ${zn(e,M)&&x`<button class="btn sm ghost" disabled=${M.reminders?.includes(J())} onClick=${()=>ce(()=>Af(M.id),"Rappel envoyé dans la messagerie du client.")}>${M.reminders?.includes(J())?"Relancée":"Relancer"}</button>`}
          ${!M.cancelled&&x`<button class="btn sm ghost" onClick=${()=>f({kind:"credit"})}>Avoir</button>`}
          <button class="btn sm ghost" onClick=${()=>f({kind:"doc",doc:{kind:"facture",id:M.id}})}>Imprimer</button><a class="link" href=${"#/gestion/clients/"+M.clientId}>Fiche client</a></div>
        ${M.reminders?.length>0&&x`<p class="muted">Relancée le ${M.reminders.map(S=>Be(S)).join(", ")}.</p>`}
        ${Fr(e,M).map(S=>x`<p key=${S.id} class="muted"><button class="link" onClick=${()=>f({kind:"doc",doc:{kind:"avoir",id:S.id}})}>Avoir ${S.number}</button> : ${S.reason}</p>`)}
        <${cl} st=${e} f=${M}/>
      </article>`}
    </div>
    ${u?.kind==="cash"&&M&&x`<${XA} st=${e} f=${M} onClose=${()=>f(null)}/>`}
    ${u?.kind==="credit"&&M&&x`<${jA} st=${e} f=${M} onClose=${()=>f(null)}/>`}
    ${u?.kind==="doc"&&x`<${un} st=${e} doc=${u.doc} onClose=${()=>f(null)}/>`}`}var cx=He(()=>{yt();sn();Ii();ft();$t();zt()});function ux(){let n=st(),[e,t]=V(()=>({freeShipping:n.settings.freeShipping/100,shipping:n.settings.shipping/100,subDiscount:n.settings.subDiscount,proDelay:n.settings.proDelay})),[i,s]=V(()=>Object.fromEntries(gt(n).map(d=>[d.id,{price250:d.price250/100,pro:d.pro/100}]))),[r,a]=V(n.templates[0].id),l=n.templates.find(d=>d.id===r),[c,o]=V(null),u=(d,h)=>x`<${Z} label=${h}><input type="number" min="0" step="0.1" value=${e[d]} onInput=${p=>t({...e,[d]:+p.target.value})}/></${Z}>`;return x`
    <div class="cols wide-left">
      <form class="stack" onSubmit=${d=>{d.preventDefault(),ce(()=>zv({freeShipping:Math.round(e.freeShipping*100),shipping:Math.round(e.shipping*100),subDiscount:e.subDiscount,proDelay:e.proDelay},Object.fromEntries(Object.entries(i).map(([h,p])=>[h,{price250:Math.round(p.price250*100),pro:Math.round(p.pro*100)}]))),"Enregistré : le site public affiche les nouveaux tarifs.",{undoable:!0})}}>
        <section class="panel"><header><h2>Tarifs</h2></header>
          <table class="tbl"><thead><tr><th>Café</th><th>250 g, TTC</th><th>1 kg au détail</th><th>Pro, HT au kg</th></tr></thead><tbody>${gt(n).map(d=>x`<tr key=${d.id}><td><span class="with-bean"><${Et} coffee=${d}/>${d.short}</span></td>
            <td><input type="number" min="0" step="0.1" aria-label=${"Prix 250 g "+d.short} value=${i[d.id].price250} onInput=${h=>s({...i,[d.id]:{...i[d.id],price250:+h.target.value}})}/></td>
            <td class="num">${ie(Gi({price250:Math.round(i[d.id].price250*100)},1e3))}</td>
            <td><input type="number" min="0" step="0.5" aria-label=${"Prix pro "+d.short} value=${i[d.id].pro} onInput=${h=>s({...i,[d.id]:{...i[d.id],pro:+h.target.value}})}/></td></tr>`)}</tbody></table></section>
        <section class="panel stack"><h2>Conditions de vente</h2>
          <div class="two">${u("shipping","Port, en euros")}${u("freeShipping","Port offert à partir de, en euros")}</div>
          <div class="two">${u("subDiscount","Remise abonné, en %")}${u("proDelay","Délai de paiement des nouveaux pros, en jours")}</div>
          <div class="row"><button class="btn" type="submit">Enregistrer les tarifs et conditions</button></div></section>
      </form>
      <div class="stack">
        <section class="panel"><header><h2>Équipe</h2></header>
          <ul class="team-list">${Cn.map(d=>x`<li key=${d.id}><${Vn} name=${d.name} team=${d.id}/><div><strong>${d.name}</strong><span>${d.role}</span><span>${["lun","mar","mer","jeu","ven","sam"].filter((h,p)=>d.days.includes(p+1)).join(", ")} · ${d.hours}</span></div></li>`)}</ul></section>
        <section class="panel stack"><h2>Modèles de messages</h2>
          <select aria-label="Modèle" value=${r} onChange=${d=>{a(d.target.value),o(null)}}>${n.templates.map(d=>x`<option value=${d.id}>${d.name}</option>`)}</select>
          <textarea rows="8" aria-label="Texte du modèle" value=${c??l.text} onInput=${d=>o(d.target.value)}></textarea>
          <p class="muted">Repères remplacés à l’envoi : {prenom}, {numero}, {montant}, {echeance}, {cafe}.</p>
          <div class="row"><button class="btn sm" disabled=${c==null||c===l.text} onClick=${()=>ce(()=>Vv(r,{text:c}),"Modèle enregistré.",{undoable:!0})&&o(null)}>Enregistrer le modèle</button></div></section>
        <section class="panel stack"><h2>Démonstration</h2><p class="muted">Remet les données d’exemple comme au premier jour.</p><div class="row"><button class="btn sm ghost" onClick=${async()=>{await bm()&&Xa()}}>Réinitialiser la démonstration</button></div></section>
      </div>
    </div>`}var dx=He(()=>{yt();sn();ft();ii();$t();zt();pd()});function YA(n){let e=t=>$e(n,t).name;return[...n.clients.map(t=>["Client",t.name,`${t.contact!==t.name?t.contact+" · ":""}${t.zip}`,"#/gestion/clients/"+t.id,`${t.email} ${t.phone}`]),...n.orders.map(t=>["Commande",t.number,`${e(t.clientId)} · ${Be(t.deliveryDate)}`,"#/gestion/commandes/"+t.id,""]),...n.invoices.map(t=>["Facture",t.number,`${e(t.clientId)} · ${ie(t.ttc)}`,"#/gestion/factures/"+t.id,""]),...n.greenLots.map(t=>["Sac",t.ref,`${pe(n,t.coffeeId).short} · ${xe(t.gramsLeft)}`,"#/gestion/cafe-vert/"+t.id,t.supplier]),...n.roasts.slice(-200).map(t=>["Fournée",t.code,`${pe(n,t.coffeeId).short} · ${Be(t.date)}`,"#/gestion/torrefaction/fournees/"+t.id,""]),...n.threads.map(t=>["Échange",t.subject,e(t.clientId),"#/gestion/messages/"+t.id,t.messages.map(i=>i.text).join(" ")])]}function hx({onClose:n}){let e=st(),[t,i]=V(""),[s,r]=V(0),[a]=V(()=>YA(e)),l=nn(t).split(/\s+/).filter(Boolean),c=l.length?a.filter(f=>{let d=nn(f.join(" "));return l.every(h=>d.includes(h))}).sort((f,d)=>(nn(d[1]).startsWith(l[0])?1:0)-(nn(f[1]).startsWith(l[0])?1:0)).slice(0,14):[],o=f=>{n(),rt(f[3])};return x`<${ct} title="Chercher" onClose=${n}>
    <input data-autofocus type="search" value=${t} onInput=${f=>{i(f.target.value),r(0)}} onKeyDown=${f=>{f.key==="ArrowDown"&&(f.preventDefault(),r(Math.min(c.length-1,s+1))),f.key==="ArrowUp"&&(f.preventDefault(),r(Math.max(0,s-1))),f.key==="Enter"&&c[s]&&o(c[s])}} placeholder="Un nom, un numéro, un sac, un mot d’un message" aria-label="Chercher partout"/>
    <ul class="results">${c.map((f,d)=>x`<li key=${f[3]}><button class=${d===s?"on":""} onClick=${()=>o(f)}><em>${f[0]}</em><strong>${f[1]}</strong><span>${f[2]}</span></button></li>`)}
      ${l.length>0&&!c.length&&x`<li class="empty">Rien ne correspond.</li>`}</ul>
  </${ct}>`}var fx=He(()=>{yt();sn();ft();$t()});var gx={};_d(gx,{Gestion:()=>ZA});function ZA({route:n}){let e=st(),t=en(null),[i,s]=V(!1),[r,a,l]=px.find(o=>o[0]===(n[0]||""))||px[0],c={preparation:e.orders.filter(o=>o.status==="a_preparer").length,clients:e.requests.filter(o=>o.status==="nouvelle").length,messages:e.threads.filter(o=>o.messages.some(u=>u.from==="client"&&!u.readAt)).length,factures:e.invoices.filter(o=>zn(e,o)).length};return vt(()=>{scrollTo(0,0);let o=t.current.querySelector("[aria-current]");o&&(t.current.scrollLeft=o.offsetLeft-t.current.clientWidth/2+o.clientWidth/2)},[r]),vt(()=>{let o=u=>{(u.metaKey||u.ctrlKey)&&u.key.toLowerCase()==="k"&&(u.preventDefault(),s(!0))};return addEventListener("keydown",o),()=>removeEventListener("keydown",o)},[]),x`<div class="g">
    <aside class="side">
      <a class="brand" href="#/gestion"><${Xr}/><span>Brûlerie <b>Marsac</b></span></a>
      <nav ref=${t} aria-label="Gestion">${mx.map(([o,u])=>x`${o&&x`<span class="group">${o}</span>`}${u.map(([f,d])=>x`<a key=${f} href=${"#/gestion"+(f?"/"+f:"")} aria-current=${f===r?"page":null}>${d}${c[f]>0&&x`<b>${c[f]}</b>`}${f==="torrefaction"&&x`<${KA}/>`}</a>`)}`)}</nav>
    </aside>
    <div class="g-main">
      <header class="g-top"><h1>${a}</h1><button class="search-btn" onClick=${()=>s(!0)}><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.500" cy="8.500" r="5.500" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="1.800"/></svg><span>Chercher</span><kbd>Ctrl K</kbd></button><${qr} face="gestion"/></header>
      <div class="g-view"><${l} key=${r} route=${n}/></div>
      <footer class="foot-static">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
    </div>
    ${i&&x`<${hx} onClose=${()=>s(!1)}/>`}
  </div>`}function KA(){let n=en(null);return vt(()=>{let e=()=>{n.current&&(n.current.hidden=!qa()||qa().dropped)};return e(),fd(e)},[]),x`<i class="live-dot" ref=${n} aria-label="fournée en cours" hidden></i>`}var JA,mx,px,vx=He(()=>{yt();E_();C_();Hf();V_();G_();jf();J_();Q_();tx();ix();rx();ox();cx();dx();fx();hd();pd();$t();JA=({route:n})=>{let e=st();return x`<${dl} st=${e} threads=${e.threads} as="marsac" id=${n[1]} base="#/gestion/messages/"/>`},mx=[["",[["","Aujourd’hui",w_],["pilotage","Pilotage",R_],["planning","Planning",I_]]],["Atelier",[["torrefaction","Torréfaction",z_],["preparation","Préparation",H_],["cafe-vert","Café vert",nx],["stock","Stock torréfié",sx],["materiel","Matériel",ax]]],["Vente",[["commandes","Commandes",j_],["abonnements","Abonnements",Y_],["tournees","Tournées",K_],["clients","Clients",ex],["messages","Messages",JA],["factures","Factures",lx]]],["",[["reglages","Réglages",ux]]]],px=mx.flatMap(n=>n[1])});var dp="venio-demo-",lp="venio-demos-ouvertes",cp=dp+"13-torrefacteur",wx=3e6,up=n=>n.startsWith(dp),xd=n=>n===cp||n.startsWith(`${cp}-`),ml=n=>n.length*(/[^\0-\xff]/.test(n)?2:1);try{let n=()=>Object.keys(localStorage).filter(up),e=Storage.prototype.setItem,t=()=>{try{return JSON.parse(localStorage.getItem(lp))||{}}catch{return{}}},i=a=>{try{e.call(localStorage,lp,JSON.stringify(a))}catch{}},s=a=>{let l=t();i(Object.fromEntries(n().map(c=>[c,a.includes(c)?Date.now():l[c]??0])))},r=(a,l,c)=>{let o=t(),u=new Map(n().filter(h=>h!==a).map(h=>[h,ml(h)+ml(localStorage.getItem(h)??"")])),f=[...u.values()].reduce((h,p)=>h+p,ml(a)+ml(l)),d=[];for(let h of[...u.keys()].filter(p=>!xd(p)).sort((p,g)=>(o[p]??0)-(o[g]??0))){if(f<=c)break;f-=u.get(h),d.push(h),delete o[h]}if(d.length){i(o);for(let h of d)localStorage.removeItem(h)}};s(n().filter(xd)),Storage.prototype.setItem=function(a,l){let c=String(a);if(!up(c)||this!==localStorage)return e.call(this,a,l);let o=String(l);r(c,o,wx);try{e.call(this,c,o)}catch{r(c,o,0),e.call(this,c,o)}s([c])},addEventListener("storage",a=>{a.key&&xd(a.key)&&a.newValue===null&&!(a.key in t())&&a.stopImmediatePropagation()},!0)}catch{}yt();yt();ka();yt();Rn();ft();$t();zt();ka();function Rf({degree:n,size:e="big",ghost:t}){let i=(r,a)=>{let l=r/6*Math.PI*2-Math.PI/2;return`${(Math.cos(l)*a*70).toFixed(1)},${(Math.sin(l)*a*70).toFixed(1)}`},s=Xi(n);return x`<svg class=${"radar "+e} viewBox="-164 -92 328 184" role="img" aria-label=${"Profil d’arômes : "+Us.map((r,a)=>`${r} ${Math.round(s[a]*10)} sur 10`).join(", ")}>
    ${[.33,.66,1].map(r=>x`<polygon class="web" points=${Us.map((a,l)=>i(l,r)).join(" ")}/>`)}
    ${Us.map((r,a)=>x`<line class="web" x1="0" y1="0" x2=${i(a,1).split(",")[0]} y2=${i(a,1).split(",")[1]}/>`)}
    ${t!=null&&x`<polygon class="ghost" points=${Xi(t).map((r,a)=>i(a,r)).join(" ")}/>`}
    <polygon class="shape" points=${s.map((r,a)=>i(a,r)).join(" ")}/>
    ${s.map((r,a)=>x`<circle class="dot" cx=${i(a,r).split(",")[0]} cy=${i(a,r).split(",")[1]} r="2.6"/>`)}
    ${Us.map((r,a)=>{let[l,c]=i(a,1.19).split(",").map(Number);return x`<text x=${l} y=${c+4} text-anchor=${Math.abs(l)<5?"middle":l>0?"start":"end"}>${r}</text>`})}
  </svg>`}var jT=(n,e)=>n.reduce((t,i)=>Math.abs(i.roast-e)<Math.abs(t.roast-e)?i:t);function Hv(){let n=st(),[e,t]=V(Ou()?.66:.3),i=en(null),s=()=>{cancelAnimationFrame(i.current),i.current=null},r=(f=.3,d=.66)=>{if(s(),Ou())return t(d);let h=null,p=0,g=v=>{h??=v;let m=Math.min(1,(v-h)/9e3),_=f+(d-f)*(1-Math.pow(1-m,1.5));(v-p>60||m===1)&&(p=v,t(_)),m<1&&(i.current=requestAnimationFrame(g))};i.current=requestAnimationFrame(g)};vt(()=>(r(),s),[]),vt(()=>Ua("hero",e),[e]);let a=en(null),l=f=>{if(pf(f.clientX/innerWidth*2-1,1-f.clientY/innerHeight*2),f.target.closest(".hero-ui"))return a.current=null;a.current&&j0(f.clientX,f.clientY,f.clientX-a.current[0],f.clientY-a.current[1]),a.current=[f.clientX,f.clientY]},c=jT(gt(n),e),o=e<.5,u=Mi(J());return x`<section class="hero" data-scene="hero" onPointerMove=${l} onPointerLeave=${()=>{a.current=null,pf(0,0)}}>
    <div class="hero-title">
      <h1>Réglez la torréfaction.</h1>
      <p>Brûlerie Marsac, Paris 11<sup>e</sup>. Prochaine fournée ${di(u)}.</p>
    </div>

    <div class="hero-aroma hero-ui">
      <${Rf} degree=${e} />
    </div>

    <div class="hero-match hero-ui" aria-live="polite">
      ${o?x`<h2>Encore trop tôt</h2><p>Sous 196 °C, le grain sent l’herbe et le pain. Poussez la manette.</p>`:x`<h2>${c.name}</h2><p>${c.notes}</p>
        <div class="row"><button class="btn" onClick=${()=>ce(()=>ju(c.id,250,"En grains"),`${c.short}, 250 g, au panier.`,{undoable:!0})}>Ajouter · ${ie(Gi(c,250))}</button>
        <a class="link" href="#/cafes">Toute la carte</a></div>`}
    </div>

    <div class="roaster hero-ui">
      <div class="readout">
        <output class="temp">${Math.round(Si(e))}<small>°C</small></output>
        <div><strong>${wd(e)}</strong><span>${Fn(jp(e))}<i> dans le tambour</i></span></div>
        <button class="btn ghost" onClick=${()=>r(.12,.72)}>Rejouer</button>
      </div>
      <div class="lever">
        <input type="range" min="0" max="1000" step="1" value=${Math.round(e*1e3)} style=${`--p:${e*100}%`} aria-label="Degré de torréfaction" aria-valuetext=${`${wd(e)}, ${Math.round(Si(e))} degrés`}
          onInput=${f=>{s(),t(f.target.value/1e3)}}/>
        <div class="ticks" aria-hidden="true">
          ${[["Vert",0],["Blond",.38],["1er craquement",Ns],["2e craquement",.9]].map(([f,d])=>x`<span style=${`left:${d*100}%`} class=${e>=d?"on":""}>${f}</span>`)}
        </div>
      </div>
    </div>
  </section>`}yt();ft();$t();Rn();zt();ka();function Gv(){let n=st(),[e,t]=V("guji"),[i,s]=V(null),[r,a]=V(250),[l,c]=V("En grains"),o=gt(n).sort((d,h)=>d.roast-h.roast),u=o.find(d=>d.id===(i||e))||o[0];vt(()=>Ua("cafes",u.roast),[u.id]);let f=n.roasts.reduce((d,h)=>h.date>d?h.date:d,"");return x`<section class="band cafes" id="cafes" data-scene="cafes">
    <div class="column">
      <h2>La carte</h2>
      <p class="lead">${o.length} cafés, dernière fournée le ${qe(f)}. Touchez un nom : le tambour prend sa couleur.</p>
      <ul class="crus" onMouseLeave=${()=>s(null)}>
        ${o.map(d=>{let h=e===d.id,p=Dr(n,d.id);return x`<li key=${d.id} class=${h?"on":""} onMouseEnter=${()=>s(d.id)}>
          <button class="cru" aria-expanded=${h} onClick=${()=>{t(d.id),s(null)}}>
            <i class="swatch" style=${`--c:${Fs(d.roast,1.15)}`}></i>
            <span class="who"><strong>${d.name}</strong><span>${d.notes}</span></span>
            <span class="price">${ie(Gi(d,250))}<span>les 250 g</span></span>
          </button>
          ${h&&x`<div class="detail">
            <div>
              <p>${d.blurb}</p>
              <dl>
                <div><dt>Région</dt><dd>${d.region}</dd></div>
                <div><dt>Procédé</dt><dd>${d.process}</dd></div>
                <div><dt>Altitude</dt><dd>${d.altitude.toLocaleString("fr-FR")} m</dd></div>
                <div><dt>Sorti à</dt><dd>${Math.round(Si(d.roast))} °C</dd></div>
              </dl>
            </div>
            <${Rf} degree=${d.roast} size="small" />
            <div class="buy">
              <div class="seg" role="group" aria-label="Poids">${Vi.map(g=>x`<button aria-pressed=${r===g} onClick=${()=>a(g)}>${g===1e3?"1 kg":g+" g"}</button>`)}</div>
              <select aria-label="Mouture" value=${l} onChange=${g=>c(g.target.value)}>${Hi.map(g=>x`<option value=${g}>${g}</option>`)}</select>
              <button class="btn" onClick=${()=>ce(()=>ju(d.id,r,l),`${d.short}, ${xe(r)}, au panier.`,{undoable:!0})}>Ajouter · ${ie(Gi(d,r))}</button>
              <p class="stock">${p>=2e3?"En rayon, torréfié cette semaine.":`Presque épuisé : nouvelle fournée ${di(Mi())}.`}</p>
            </div>
          </div>`}
        </li>`})}
      </ul>
    </div>
  </section>`}yt();ft();$t();zt();ka();function Wv(){let n=st(),[e,t]=V({coffeeId:"huila",format:500,grind:"En grains",every:2,mode:"velo"}),[i,s]=V(1),[r,a]=V({name:"",email:"",address:"",zip:"75011"}),[l,c]=V(""),[o,u]=V(null),f=pe(n,e.coffeeId);vt(()=>Ua("abo",f.roast),[e.coffeeId]);let d=ei(n,e),h=ls({...e,nextDate:ci()}),p=(_,M)=>{t({...e,[_]:M}),u(null)},g=_=>{_.preventDefault(),c("");try{u(Ju(r,e)),s(1)}catch(M){c(M.message)}},v=(_,M)=>x`<input value=${r[_]} onInput=${b=>a({...r,[_]:b.target.value})} ...${M}/>`,m=(_,M,b)=>x`<div class="seg wrap" role="group">${M.map(A=>x`<button type="button" aria-pressed=${e[_]===A} onClick=${()=>p(_,A)}>${b(A)}</button>`)}</div>`;return x`<section class="band abo" id="abonnement" data-scene="abo">
    <div class="column right">
      <h2>Votre café arrive avant la fin du paquet.</h2>
      <p class="lead">Torréfié deux jours avant de partir, ${n.settings.subDiscount} % de moins qu’à la boutique. Sautez, avancez ou arrêtez quand vous voulez.</p>

      ${o?x`<div class="done" role="status">
        <h3>C’est parti.</h3>
        <p>Première livraison ${qe(o.nextDate)}. Elle figure déjà dans votre espace.</p>
        <div class="row"><button class="btn" onClick=${()=>rt("#/client")}>Voir mon espace</button><button class="btn ghost" onClick=${()=>u(null)}>Autre abonnement</button></div>
      </div>`:i===1?x`<div class="config">
        <${Z} label="Café"><select value=${e.coffeeId} onChange=${_=>p("coffeeId",_.target.value)}>${gt(n).map(_=>x`<option value=${_.id}>${_.name}</option>`)}</select></${Z}>
        <div class="field"><span>Poids par envoi</span>${m("format",Vi,_=>_===1e3?"1 kg":_+" g")}</div>
        <div class="field"><span>Mouture</span>${m("grind",Hi,_=>_)}</div>
        <div class="field"><span>Rythme</span>${m("every",Pr,_=>_===1?"Chaque semaine":`Toutes les ${_} semaines`)}</div>
        <div class="field"><span>Réception</span>${m("mode",Object.keys(xi),_=>({velo:"Vélo, Paris",colis:"Colis",retrait:"Retrait"})[_])}</div>
        <ol class="timeline" aria-label="Prochaines livraisons">${h.map(_=>x`<li key=${_}><i></i><span>${Ke(Tt(_))}</span></li>`)}</ol>
        <div class="total"><div><strong>${ie(d.total)}</strong><span>par envoi${d.shipping?`, dont ${ie(d.shipping)} de port`:", port offert"}</span></div>
          <button class="btn" onClick=${()=>s(2)}>Continuer</button></div>
      </div>`:x`<form class="config" onSubmit=${g} novalidate>
        <p class="recap">${f.short} · ${e.format>=1e3?"1 kg":e.format+" g"} · ${e.grind.toLowerCase()} · ${e.every===1?"chaque semaine":`toutes les ${e.every} semaines`} · ${ie(d.total)}</p>
        <div class="two"><${Z} label="Nom">${v("name",{autocomplete:"name"})}</${Z}>
        <${Z} label="E-mail">${v("email",{type:"email",autocomplete:"email",placeholder:"vous@exemple.example"})}</${Z}></div>
        ${e.mode!=="retrait"&&x`<div class="two"><${Z} label="Adresse">${v("address",{autocomplete:"street-address"})}</${Z}>
        <${Z} label="Code postal">${v("zip",{inputmode:"numeric",maxlength:5})}</${Z}></div>`}
        <p class="sim">Paiement simulé : aucune carte n’est demandée.</p>
        ${l&&x`<p class="error" role="alert">${l}</p>`}
        <div class="row"><button type="button" class="btn ghost" onClick=${()=>s(1)}>Modifier</button><button class="btn" type="submit">Commencer l’abonnement</button></div>
      </form>`}
    </div>
  </section>`}yt();ft();$t();zt();var qv={name:"",contact:"",email:"",phone:"",kg:5,coffees:"Espresso",message:""};function Xv(){let n=st(),[e,t]=V(qv),[i,s]=V(null),[r,a]=V(""),[l,c]=V(null),o=ev(n,6),u=h=>p=>t({...e,[h]:h==="kg"?+p.target.value:p.target.value}),f=Math.round(e.kg*4.33*n.coffees.find(h=>h.id==="marsac").pro);return x`<section class="band pros" id="pros" data-scene="pros">
    <div class="column">
      <h2>Le café de votre comptoir, torréfié le matin même.</h2>
      <p class="lead">Cafés, restaurants, bureaux : livraison à vélo les mardis, jeudis et samedis, facture à trente jours, réglage de votre moulin sur place.</p>
      ${l?x`<div class="done" role="status">
        <h3>Demande reçue, ${l.contact}.</h3>
        <p>${l.slot?`Dégustation réservée ${qe(l.slot.date)} à ${Pt(l.slot.at)}.`:"Nous vous rappelons sous deux jours."} Le devis arrivera ensuite dans votre espace client.</p>
        <div class="row"><button class="btn" onClick=${()=>rt("#/gestion/clients")}>Voir côté brûlerie</button><button class="btn ghost" onClick=${()=>c(null)}>Nouvelle demande</button></div>
      </div>`:x`<form class="config" onSubmit=${h=>{h.preventDefault(),a("");try{let p=vv({...e,slot:i&&o.find(g=>g.date===i.date&&g.at===i.at)?i:null});c({...p,slot:i}),t(qv),s(null)}catch(p){a(p.message)}}} novalidate>
        <div class="two"><${Z} label="Établissement"><input value=${e.name} onInput=${u("name")} autocomplete="organization"/></${Z}>
        <${Z} label="Votre nom"><input value=${e.contact} onInput=${u("contact")} autocomplete="name"/></${Z}></div>
        <div class="two"><${Z} label="E-mail"><input type="email" value=${e.email} onInput=${u("email")} autocomplete="email"/></${Z}>
        <${Z} label="Téléphone"><input type="tel" value=${e.phone} onInput=${u("phone")} autocomplete="tel"/></${Z}></div>
        <${Z} label=${`Par semaine : ${e.kg} kg`} hint=${`Environ ${ie(f)} HT par mois en Mélange Marsac.`}>
          <input type="range" min="1" max="30" value=${e.kg} style=${`--p:${(e.kg-1)/29*100}%`} onInput=${u("kg")}/></${Z}>
        <div class="field"><span>Dégustation à la brûlerie (facultatif)</span>
          <div class="seg wrap">${o.map(h=>x`<button type="button" aria-pressed=${!!i&&i.date===h.date&&i.at===h.at} onClick=${()=>s(i&&i.date===h.date&&i.at===h.at?null:h)}>${Ke(Tt(h.date))}, ${Pt(h.at)}</button>`)}</div></div>
        <${Z} label="Votre projet"><textarea rows="2" value=${e.message} onInput=${u("message")} placeholder="Machine, volume, envies"></textarea></${Z}>
        ${r&&x`<p class="error" role="alert">${r}</p>`}
        <button class="btn" type="submit">Demander un devis</button>
      </form>`}
      <table class="tarifs"><caption>Au kilo, hors taxes</caption><tbody>
        ${gt(n).sort((h,p)=>h.pro-p.pro).map(h=>x`<tr><th scope="row">${h.name}</th><td>${ie(h.pro)}</td></tr>`)}
      </tbody></table>
    </div>
  </section>`}function jv(){return x`<section class="band maison" id="brulerie" data-scene="maison">
    <div class="column right">
      <h2>Passez sentir la fournée.</h2>
      <p class="lead">Le tambour de 12 kg tourne derrière le comptoir. Les grains tombent ensuite dans le bac, où l’air et les bras les refroidissent en quatre minutes.</p>
      <dl class="infos">
        <div><dt>Adresse</dt><dd>17 rue des Trois-Tonneliers<br/>75011 Paris</dd></div>
        <div><dt>Boutique</dt><dd>Mardi au samedi<br/>9 h à 19 h</dd></div>
        <div><dt>Fournées</dt><dd>Lundi, mercredi, vendredi<br/>prochaine ${Ot(Mi())}</dd></div>
        <div><dt>Tournée à vélo</dt><dd>Mardi, jeudi, samedi<br/>prochaine ${Ot(An())}</dd></div>
        <div><dt>Téléphone</dt><dd><a href="tel:+33199004280">01 99 00 42 80</a></dd></div>
        <div><dt>Courriel</dt><dd><a href="mailto:bonjour@brulerie-marsac.example">bonjour@brulerie-marsac.example</a></dd></div>
      </dl>
    </div>
    <footer class="foot">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
  </section>`}yt();ft();$t();zt();function Yv({onClose:n}){let e=st(),t=bf(e),[i,s]=V({name:"",email:"",address:"",zip:"75011",mode:"velo"}),[r,a]=V(1),[l,c]=V(""),[o,u]=V(null),f=Qn(t),d=Oa(e,i.mode,f.ttc),h=Qn(t,d),p=v=>{v.preventDefault(),c("");try{u(sv(i))}catch(m){c(m.message)}},g=(v,m)=>x`<input value=${i[v]} onInput=${_=>s({...i,[v]:_.target.value})} ...${m}/>`;return x`<${ct} title=${o?"Merci":"Votre panier"} onClose=${n} side>
    ${o?x`<div class="done">
      <h3>Commande ${o.number}</h3>
      <p>${ie(o.ttc)} réglés (paiement simulé). Arrivée prévue ${qe(o.date)}.</p>
      <div class="row"><button class="btn" onClick=${()=>{n(),rt("#/client/commandes")}}>Suivre ma commande</button><button class="btn ghost" onClick=${n}>Fermer</button></div>
    </div>`:t.length?x`<ul class="cart">${t.map((v,m)=>x`<li key=${v.coffeeId+v.format+v.grind}>
        <div><strong>${pe(e,v.coffeeId).short}</strong><span>${xe(v.format)} · ${v.grind.toLowerCase()}</span></div>
        <div class="qty"><button aria-label="Moins un" onClick=${()=>ce(()=>Yu(m,v.qty-1))}>−</button><output>${v.qty}</output><button aria-label="Plus un" onClick=${()=>ce(()=>Yu(m,v.qty+1))}>+</button></div>
        <span class="amount">${ie(v.unit*v.qty)}</span>
        <button class="link" onClick=${()=>ce(()=>Yu(m,0),"Article retiré.",{undoable:!0})}>Retirer</button>
      </li>`)}</ul>
      <dl class="sum"><div><dt>Cafés</dt><dd>${ie(f.ttc)}</dd></div>
        <div><dt>Port</dt><dd>${d?ie(d):"offert"}</dd></div>
        <div class="big"><dt>Total TTC</dt><dd>${ie(h.ttc)}</dd></div>
        <div><dt>dont TVA 5,5 %</dt><dd>${ie(h.tva)}</dd></div></dl>
      ${d>0&&x`<p class="hint">Encore ${ie(e.settings.freeShipping-f.ttc)} et le port est offert.</p>`}
      ${r===1?x`<button class="btn full" onClick=${()=>a(2)}>Commander</button>`:x`<form onSubmit=${p} novalidate>
        <${Z} label="Réception"><select value=${i.mode} onChange=${v=>s({...i,mode:v.target.value})}>${Object.entries(xi).map(([v,m])=>x`<option value=${v}>${m}</option>`)}</select></${Z}>
        <${Z} label="Nom">${g("name",{autocomplete:"name","data-autofocus":!0})}</${Z}>
        <${Z} label="E-mail">${g("email",{type:"email",autocomplete:"email"})}</${Z}>
        ${i.mode!=="retrait"&&x`<${Z} label="Adresse">${g("address",{autocomplete:"street-address"})}</${Z}>
          <${Z} label="Code postal">${g("zip",{inputmode:"numeric",maxlength:5})}</${Z}>`}
        <p class="sim">Paiement simulé : aucune carte n’est demandée, rien n’est débité.</p>
        ${l&&x`<p class="error" role="alert">${l}</p>`}
        <button class="btn full" type="submit">Payer ${ie(h.ttc)} (simulé)</button>
      </form>`}`:x`<p class="empty">Le panier est vide.</p><button class="btn" onClick=${()=>{n(),rt("#/cafes")}}>Voir la carte</button>`}
  </${ct}>`}var YT={cafes:"cafes",abonnement:"abonnement",pros:"pros",brulerie:"brulerie"};function Jv({route:n}){let e=st(),[t,i]=V(!1),[s,r]=V(!1),a=en(null),l=e.cart.reduce((o,u)=>o+u.qty,0);return vt(()=>{ff(!0);let o=0,u=()=>{o=0;let d=innerHeight,h=[...a.current.querySelectorAll("[data-scene]")],p="hero",g="hero",v=0;for(let m=1;m<h.length;m++){let _=Math.min(1,Math.max(0,(d*.92-h[m].getBoundingClientRect().top)/(d*.72)));_>0&&(p=h[m-1].dataset.scene,g=h[m].dataset.scene,v=_)}X0(p,g,v),r(scrollY>innerHeight*.5)},f=()=>{o||(o=requestAnimationFrame(u))};return addEventListener("scroll",f,{passive:!0}),addEventListener("resize",f),u(),()=>{removeEventListener("scroll",f),removeEventListener("resize",f),cancelAnimationFrame(o),ff(!1)}},[]),vt(()=>{let o=YT[n[0]],u=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";o?document.getElementById(o)?.scrollIntoView({behavior:u}):scrollY>0&&scrollTo({top:0,behavior:u})},[n]),x`<div class="site" ref=${a} onClick=${o=>{let u=o.target.closest('a[href^="#/"]');u&&u.getAttribute("href")===(location.hash||"#/")&&(o.preventDefault(),dispatchEvent(new HashChangeEvent("hashchange")))}}>
    <header class=${"top"+(s?" solid":"")}>
      <a class="brand" href="#/"><${Xr}/><span>Brûlerie <b>Marsac</b></span></a>
      <nav class="menu" aria-label="La brûlerie">
        <a href="#/cafes">Les cafés</a><a href="#/abonnement">Abonnement</a><a href="#/pros">Professionnels</a><a href="#/brulerie">Venir</a>
      </nav>
      <button class="cart-btn" onClick=${()=>i(!0)} aria-label=${`Panier, ${l} article${l>1?"s":""}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2zM9 8V6.500a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        ${l>0&&x`<b>${l}</b>`}
      </button>
      <${qr} face="site"/>
    </header>
    <main><${Hv}/><${Gv}/><${Wv}/><${Xv}/><${jv}/></main>
    ${t&&x`<${Yv} onClose=${()=>i(!1)}/>`}
  </div>`}var _x=()=>location.hash.replace(/^#\/?/,"").split("/").filter(Boolean),QA={site:"Brûlerie Marsac, torréfacteur à Paris",client:"Espace client · Brûlerie Marsac",gestion:"Gestion · Brûlerie Marsac"};function ew(){let[n,e]=V(_x),[t,i]=V({});vt(()=>{let a=()=>e(_x());return addEventListener("hashchange",a),()=>removeEventListener("hashchange",a)},[]);let s=n[0]==="client"?"client":n[0]==="gestion"?"gestion":"site";vt(()=>{document.title=QA[s],document.body.dataset.face=s,s!=="site"&&scrollTo(0,0),s==="client"&&!t.client&&Promise.resolve().then(()=>(A_(),T_)).then(a=>i(l=>({...l,client:a.Client}))),s==="gestion"&&!t.gestion&&Promise.resolve().then(()=>(vx(),gx)).then(a=>i(l=>({...l,gestion:a.Gestion})))},[s]);let r=s==="site"?Jv:t[s];return x`${r?x`<${r} key=${s} route=${s==="site"?n:n.slice(1)}/>`:x`<p class="loading">Ouverture…</p>`}
    <${xm}/><${ym}/>`}var xx=document.getElementById("app");xx.textContent="";Sd(x`<${ew}/>`,xx);
